const syringes = [
  { size: 1, capacity: 100, step: 1, labeledEvery: 10 },
  { size: 3, capacity: 300, step: 10, labeledEvery: 50 },
  { size: 10, capacity: 1000, step: 20, labeledEvery: 100 }
];

const tip = 510;
const length = 226;
const volume = hundredths => (hundredths / 100).toFixed(2).replace(/\.?0+$/, '');
const fits = (syringe, amount) => amount <= syringe.capacity && amount % syringe.step === 0;

// Convert decimal strings to exact fractions so a volume between marks never snaps into a solution.
function decimal(value) {
  const normalized = value.trim();
  if (!/^\d+(?:\.\d*)?$|^\.\d+$/.test(normalized)) return null;
  const [whole, fraction = ''] = normalized.split('.');
  const numerator = BigInt(whole + fraction);
  return numerator > 0n ? [numerator, 10n ** BigInt(fraction.length)] : null;
}

function customProblem(fields) {
  const dose = decimal(fields.dose.value);
  const amount = decimal(fields.amount.value);
  const liquid = decimal(fields.labelVolume.value);
  if (!dose || !amount || !liquid) return null;
  const grams = { g: 1000000n, mg: 1000n, mcg: 1n };
  const [dn, dd] = dose, [an, ad] = amount, [ln, ld] = liquid;
  const unit = fields.doseUnit.value;
  const labelUnit = fields.labelUnit.value;
  const n = dn * grams[unit] * ln * ad;
  const d = dd * an * grams[labelUnit] * ld;
  const hundredths = n * 100n;
  const target = hundredths % d === 0n && n <= 10n * d ? Number(hundredths / d) : null;
  const best = syringes.find(syringe => target !== null && fits(syringe, target));
  const order = fields.dose.value.trim()+' '+unit;
  const label = fields.amount.value.trim()+' '+labelUnit+' in '+fields.labelVolume.value.trim()+' mL';
  const approx = Number(n) / Number(d);
  const formula = 'Match the mass units, then multiply the ordered dose by the label volume and divide by the label amount. '
    + order+' × ('+fields.labelVolume.value.trim()+' mL ÷ '+fields.amount.value.trim()+' '+labelUnit+') '+(target === null ? '≈ '+approx.toPrecision(8) : '= '+volume(target))+' mL.';
  return { order, label, target, best, formula, exceeds: n > 10n * d };
}

function mountSyringePractice(lab) {
  const problems = JSON.parse(lab.dataset.syringePractice);
  const custom = lab.querySelector('[data-custom]');
  let activeProblem;
  const find = selector => lab.querySelector(selector);
  const svg = find('[data-controls] svg');
  const readout = find('output');
  const feedback = find('[data-dose-feedback]');
  const check = find('[data-check]');
  const next = find('[data-next]');
  const retry = find('[data-retry]');
  const guided = find('[data-guided]');
  let index = 0;
  let selected = 0;
  let drawn = 0;
  let dragStart = null;
  let locked = false;

  function drawScale() {
    const { capacity, step, labeledEvery } = syringes[selected];
    const marks = [];
    for (let amount = 0; amount <= capacity; amount += step) {
      const x = tip - amount / capacity * length;
      const labeled = amount % labeledEvery === 0;
      const middle = amount % (labeledEvery / 2) === 0;
      marks.push('<path d="M'+x+' 43v'+(labeled ? 15 : middle ? 11 : 7)+'"/>');
      if (labeled) marks.push('<text x="'+x+'" y="34">'+volume(amount)+'</text>');
    }
    svg.querySelector('[data-scale]').innerHTML = marks.join('');
    svg.setAttribute('aria-valuemax', capacity / 100);
  }

  function move(amount) {
    const { capacity, step } = syringes[selected];
    drawn = Math.max(0, Math.min(capacity, Math.round(amount / step) * step));
    const width = drawn / capacity * length;
    svg.querySelector('[data-fluid]').setAttribute('x', tip - width);
    svg.querySelector('[data-fluid]').setAttribute('width', width);
    for (const part of svg.querySelectorAll('[data-plunger]')) {
      part.setAttribute('transform', 'translate('+(-width)+',0)');
    }
    svg.setAttribute('aria-valuenow', volume(drawn));
    readout.value = volume(drawn)+' mL drawn';
    readout.hidden = !guided.checked && !locked;
    find('[data-minus]').disabled = locked || drawn === 0;
    find('[data-plus]').disabled = locked || drawn === capacity;
    check.disabled = locked || drawn === 0;
  }

  function loadProblem() {
    const { dose, concentration, unit, route } = problems[index];
    const order = activeProblem?.order ?? (dose+' '+unit+(route ? ' '+route : ''));
    const label = activeProblem?.label ?? concentration+' '+unit+'/mL';
    find('[data-progress]').textContent = problems.length > 1 ? 'Exercise '+(index + 1)+' of '+problems.length : '';
    find('[data-order]').textContent = order;
    find('[data-label]').textContent = label;
    selected = 0;
    locked = false;
    lab.querySelectorAll('input[type="radio"]').forEach((radio, i) => {
      radio.checked = i === 0;
      radio.disabled = false;
    });
    svg.removeAttribute('aria-disabled');
    feedback.textContent = '';
    feedback.removeAttribute('data-correct');
    next.hidden = true;
    retry.hidden = true;
    drawScale();
    move(0);
  }

  function pointerX(event) {
    return new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse()).x;
  }

  lab.querySelectorAll('input[type="radio"]').forEach((radio, i) => {
    radio.addEventListener('change', () => {
      selected = i;
      drawScale();
      move(0);
    });
  });
  guided.addEventListener('change', () => move(drawn));
  find('[data-minus]').addEventListener('click', () => move(drawn - syringes[selected].step));
  find('[data-plus]').addEventListener('click', () => move(drawn + syringes[selected].step));
  svg.addEventListener('pointerdown', event => {
    if (locked || !event.isPrimary || event.button !== 0) return;
    dragStart = { x: pointerX(event), amount: drawn };
    svg.setPointerCapture(event.pointerId);
    svg.focus();
  });
  svg.addEventListener('pointermove', event => {
    if (!dragStart || !event.isPrimary || locked) return;
    const change = (dragStart.x - pointerX(event)) / length * syringes[selected].capacity;
    move(dragStart.amount + change);
  });
  svg.addEventListener('lostpointercapture', () => { dragStart = null; });
  svg.addEventListener('keydown', event => {
    const { capacity, step } = syringes[selected];
    const amounts = { ArrowLeft: drawn + step, ArrowDown: drawn - step,
      ArrowRight: drawn - step, ArrowUp: drawn + step, Home: 0, End: capacity };
    if (locked || !Object.hasOwn(amounts, event.key)) return;
    event.preventDefault();
    move(amounts[event.key]);
  });
  check.addEventListener('click', () => {
    const { dose, concentration, unit } = problems[index];
    const target = activeProblem?.target ?? Math.round(dose / concentration * 100);
    const best = syringes.find(syringe => fits(syringe, target));
    const current = syringes[selected];
    const correct = drawn === target && current === best;
    feedback.toggleAttribute('data-correct', correct);
    const result = correct ? 'Correct! '
      : 'You drew '+volume(drawn)+' mL with the '+current.size+' mL syringe. ';
    const explanation = !fits(current, target) ? ' The selected scale cannot measure that exact volume.'
      : current !== best ? ' Your scale can measure the dose. The '+best.size+' mL syringe is the smallest option that can.' : '';
    feedback.textContent = result+(activeProblem?.formula ?? (dose+' '+unit+' ÷ '+concentration+' '+unit+'/mL = '+volume(target)+' mL.'))+' Use the '+best.size+' mL syringe for this exercise.'+explanation;
    locked = true;
    svg.setAttribute('aria-disabled', 'true');
    lab.querySelectorAll('input[type="radio"]').forEach(radio => { radio.disabled = true; });
    move(drawn);
    retry.textContent = correct ? 'Practice this dose again' : 'Try again';
    retry.hidden = false;
    next.textContent = index === problems.length - 1 ? 'Start over' : 'Next exercise';
    next.hidden = custom || problems.length < 2;
    feedback.focus();
  });
  function restartProblem() {
    loadProblem();
    find('input[type="radio"]:checked').focus();
  }
  retry.addEventListener('click', restartProblem);
  next.addEventListener('click', () => {
    index = (index + 1) % problems.length;
    restartProblem();
  });

  const controls = find('[data-controls]');
  if (!custom) {
    loadProblem();
    controls.hidden = false;
    return;
  }

  const setupFeedback = find('[data-setup-feedback]');
  const preview = find('[data-syringe-preview]');
  custom.hidden = false;
  custom.addEventListener('input', () => {
    controls.hidden = true;
    if (preview) preview.hidden = false;
    setupFeedback.textContent = '';
  });
  custom.addEventListener('submit', event => {
    event.preventDefault();
    controls.hidden = true;
    if (preview) preview.hidden = false;
    activeProblem = customProblem(custom.elements);
    if (!activeProblem) {
      setupFeedback.textContent = 'Enter a positive decimal for each amount and the label volume.';
      return;
    }
    if (!activeProblem.best) {
      setupFeedback.textContent = 'Worked example. '+activeProblem.formula+(activeProblem.exceeds
        ? ' This exceeds the largest simulated syringe (10 mL).'
        : ' None of these syringe scales has an exact mark for this volume.');
      return;
    }
    setupFeedback.textContent = '';
    guided.checked = false;
    loadProblem();
    controls.hidden = false;
    if (preview) preview.hidden = true;
    const demonstration = (event.submitter?.value ?? custom.elements.mode?.value) === 'demonstrate';
    controls.classList.toggle('syringe-demonstration', demonstration);
    if (demonstration) {
      selected = syringes.indexOf(activeProblem.best);
      lab.querySelectorAll('input[type="radio"]').forEach((radio, i) => {
        radio.checked = i === selected;
        radio.disabled = true;
      });
      locked = true;
      guided.disabled = true;
      svg.setAttribute('aria-disabled', 'true');
      drawScale();
      move(activeProblem.target);
      setupFeedback.textContent = 'Worked example. '+activeProblem.formula+' The '+activeProblem.best.size+' mL syringe is the smallest simulated syringe with an exact mark.';
    } else {
      guided.disabled = false;
      setupFeedback.textContent = 'Practice. Your syringe is empty. Draw up your answer, then select Check dose.';
    }
  });
}

for (const lab of document.querySelectorAll('[data-syringe-practice]')) {
  if (lab.tagName === 'DETAILS' && !lab.open) {
    function mountOnOpen() {
      if (!lab.open) return;
      lab.removeEventListener('toggle', mountOnOpen);
      mountSyringePractice(lab);
    }
    lab.addEventListener('toggle', mountOnOpen);
  } else {
    mountSyringePractice(lab);
  }
}
