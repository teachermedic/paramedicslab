const syringes = [
  { size: 1, capacity: 100, step: 1, labeledEvery: 10 },
  { size: 3, capacity: 300, step: 10, labeledEvery: 50 },
  { size: 10, capacity: 1000, step: 20, labeledEvery: 100 }
];

const tip = 510;
const length = 226;
const volume = hundredths => (hundredths / 100).toFixed(2).replace(/\.?0+$/, '');
const fits = (syringe, amount) => amount <= syringe.capacity && amount % syringe.step === 0;

function mountSyringePractice(lab) {
  const problems = JSON.parse(lab.dataset.syringePractice);
  const find = selector => lab.querySelector(selector);
  const svg = find('svg');
  const readout = find('output');
  const feedback = find('[role="status"]');
  const check = find('[data-check]');
  const next = find('[data-next]');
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
    find('[data-scale]').innerHTML = marks.join('');
    svg.setAttribute('aria-valuemax', capacity / 100);
  }

  function move(amount) {
    const { capacity, step } = syringes[selected];
    drawn = Math.max(0, Math.min(capacity, Math.round(amount / step) * step));
    const width = drawn / capacity * length;
    find('[data-fluid]').setAttribute('x', tip - width);
    find('[data-fluid]').setAttribute('width', width);
    for (const part of lab.querySelectorAll('[data-plunger]')) {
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
    find('[data-progress]').textContent = problems.length > 1 ? 'Exercise '+(index + 1)+' of '+problems.length : '';
    find('[data-order]').textContent = dose+' '+unit+(route ? ' '+route : '');
    find('[data-label]').textContent = concentration+' '+unit+'/mL';
    selected = 0;
    locked = false;
    lab.querySelectorAll('input[type="radio"]').forEach((radio, i) => {
      radio.checked = i === 0;
      radio.disabled = false;
    });
    svg.removeAttribute('aria-disabled');
    feedback.textContent = '';
    next.hidden = true;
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
    const target = Math.round(dose / concentration * 100);
    const best = syringes.find(syringe => fits(syringe, target));
    const current = syringes[selected];
    const result = drawn === target && current === best ? 'Correct. '
      : 'You drew '+volume(drawn)+' mL with the '+current.size+' mL syringe. ';
    const explanation = !fits(current, target) ? ' The selected scale cannot measure that exact volume.'
      : current !== best ? ' Your scale can measure the dose. The '+best.size+' mL syringe is the smallest option that can.' : '';
    feedback.textContent = result+dose+' '+unit+' ÷ '+concentration+' '+unit+'/mL = '+volume(target)+' mL. Use the '+best.size+' mL syringe for this exercise.'+explanation;
    locked = true;
    svg.setAttribute('aria-disabled', 'true');
    lab.querySelectorAll('input[type="radio"]').forEach(radio => { radio.disabled = true; });
    move(drawn);
    next.textContent = index === problems.length - 1 ? (problems.length === 1 ? 'Try again' : 'Start over') : 'Next exercise';
    next.hidden = false;
    next.focus();
  });
  next.addEventListener('click', () => {
    index = (index + 1) % problems.length;
    loadProblem();
    find('input[type="radio"]:checked').focus();
  });

  loadProblem();
  find('[data-controls]').hidden = false;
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
