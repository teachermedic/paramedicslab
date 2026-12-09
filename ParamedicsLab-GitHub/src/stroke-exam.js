const exams = JSON.parse(document.querySelector('#page-data').textContent);

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function button(label, action, style = 'primary') {
  const control = element('button', label, 'button ' + style);
  control.type = 'button';
  control.addEventListener('click', action);
  return control;
}

function mountExam(root) {
  const id = root.dataset.strokeExam;
  const exam = exams[id];
  let activeCase;
  let responses;

  function show(heading, ...content) {
    const title = element('h3', heading);
    title.tabIndex = -1;
    root.replaceChildren(title, ...content);
    return title;
  }

  function chooseCase(focus = true) {
    const label = element('label', 'Choose a case');
    const select = element('select', '', 'stroke-case-select');
    select.id = id + '-case';
    label.htmlFor = select.id;
    exam.cases.forEach(({name}, index) => {
      const option = element('option', name);
      option.value = index;
      select.append(option);
    });
    const start = button('Start exam', () => {
      activeCase = exam.cases[Number(select.value)];
      responses = [];
      show(activeCase.name, element('p', activeCase.intro), button('Begin assessment', showItem)).focus();
    });
    const controls = element('div', '', 'player-actions');
    controls.append(start);
    const title = show(exam.scored ? 'Choose an NIHSS case' : 'Choose a BE FAST case', label, select, controls);
    if (focus) title.focus();
  }

  function showItem() {
    const index = responses.length;
    if (index === activeCase.steps.length) {
      showResults();
      return;
    }
    const step = activeCase.steps[index];
    const progress = element('p', activeCase.name + ' · ' + (index + 1) + ' of ' + activeCase.steps.length, 'fine-print');
    const action = element('p', step.action);
    const inspect = button('Perform check and view finding', () => revealFinding(step, inspect));
    const controls = element('div', '', 'player-actions');
    controls.append(inspect, button('Choose another case', chooseCase, 'secondary'));
    show(step.label, progress, action, controls).focus();
  }

  function revealFinding(step, inspect) {
    const finding = element('p', step.observation, 'guide-callout');
    finding.tabIndex = -1;
    const form = element('form');
    const fieldset = element('fieldset', '', 'stroke-choices');
    fieldset.append(element('legend', exam.scored ? 'Select the score' : 'Interpret this finding'));
    step.options.forEach((option, index) => {
      const label = element('label');
      const input = element('input');
      input.type = 'radio';
      input.name = id + '-response';
      input.required = true;
      input.value = index;
      label.append(input, document.createTextNode(option));
      fieldset.append(label);
    });
    const submit = element('button', 'Check answer', 'button primary');
    submit.type = 'submit';
    form.append(fieldset, submit);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const selected = Number(new FormData(form).get(id + '-response'));
      responses.push(selected);
      const correct = selected === step.answer;
      const feedback = element('div', '', 'guide-callout');
      const message = element('h4', correct ? 'Correct' : 'Review this finding');
      message.tabIndex = -1;
      feedback.append(message, element('p', 'Expected answer: ' + step.options[step.answer]), element('p', step.feedback));
      const next = button(responses.length === activeCase.steps.length ? 'See case results' : 'Next item', showItem);
      form.replaceWith(feedback, next);
      message.focus();
    });
    const controls = inspect.parentElement;
    inspect.remove();
    controls.before(finding, form);
    finding.focus();
  }

  function showResults() {
    const steps = activeCase.steps;
    const correct = steps.filter(({answer}, index) => answer === responses[index]).length;
    const summary = element('p', correct + ' of ' + steps.length + ' items correct on the first pass.');
    const interpretation = exam.scored
      ? element('p', 'Expected case NIHSS: ' + steps.reduce((total, step) => total + step.answer, 0) + '. Your assigned total: ' + responses.reduce((total, score) => total + score, 0) + '.')
      : element('p', 'Expected positive findings: ' + steps.slice(0, 5).filter(step => step.answer === 0).map(step => step.label.split(' · ')[1]).join(', ') + '. Use the Time item to review last known well.');
    const review = element('ol', '', 'study-list');
    steps.forEach((step, index) => {
      const row = element('li');
      row.append(
        element('strong', step.label),
        document.createTextNode(' — Your answer: ' + step.options[responses[index]] + '.'),
        element('p', 'Expected: ' + step.options[step.answer] + '. ' + step.feedback)
      );
      review.append(row);
    });
    const actions = element('div', '', 'player-actions');
    actions.append(button('Try another case', chooseCase));
    show('Case results', summary, interpretation, review, actions).focus();
  }

  chooseCase(false);
}

document.querySelectorAll('[data-stroke-exam]').forEach(mountExam);

function mountEntry(root) {
  const form = element('form');
  const status = element('p');
  status.setAttribute('role', 'status');
  const fields = exams.entry.map(({label, action, options, untestableReason}, index) => {
    const group = element('fieldset');
    const select = element('select', '', 'stroke-case-select');
    select.id = 'nihss-entry-' + index;
    const prompt = element('label', 'Observed finding');
    prompt.htmlFor = select.id;
    select.append(new Option('Select a finding', ''));
    options.forEach((finding, score) => select.append(new Option(finding, String(score))));
    if (untestableReason) select.append(new Option('UN · ' + untestableReason, 'UN'));
    group.append(element('legend', label), element('p', action), prompt, select);
    form.append(group);
    return select;
  });

  function updateScore() {
    const findings = fields.map(field => field.value);
    const unanswered = findings.filter(value => value === '').length;
    const untestable = findings.filter(value => value === 'UN').length;
    if (unanswered || untestable) {
      status.textContent = 'Total unavailable. Unanswered: ' + unanswered + '. Untestable: ' + untestable + '.';
      return;
    }
    status.textContent = 'NIHSS practice total: ' + findings.reduce((sum, value) => sum + Number(value), 0) + ' / 42';
  }

  form.addEventListener('change', updateScore);
  form.addEventListener('submit', event => event.preventDefault());
  form.append(button('Clear findings', () => {
    form.reset();
    updateScore();
    fields[0].focus();
  }, 'secondary'));
  root.append(status, form);
  updateScore();
}

document.querySelectorAll('[data-nihss-entry]').forEach(mountEntry);
