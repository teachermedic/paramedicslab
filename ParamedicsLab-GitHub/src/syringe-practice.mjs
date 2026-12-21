// Calculations use the explicit order and product concentration in the surrounding lesson.
const medicationExercises = {
  epinephrine: { title:'Draw up epinephrine for the simulated IM order', dose:0.3, concentration:1, unit:'mg', route:'IM' },
  diltiazem: { title:'Draw up the ordered diltiazem dose', dose:10, concentration:5, unit:'mg' },
  ketamine: { title:'Calculate the volume to withdraw from the ketamine stock vial', dose:20, concentration:50, unit:'mg' },
  fentanyl: { title:'Draw up the calculated fentanyl dose', dose:80, concentration:50, unit:'mcg' },
  glucagon: { title:'Draw up glucagon after reconstitution', dose:1, concentration:1, unit:'mg', route:'IM' },
  'adult-arrest': { title:'Measure the simulated adult arrest epinephrine dose', dose:1, concentration:0.1, unit:'mg', route:'IV/IO' },
  'pediatric-arrest': { title:'Measure the simulated pediatric arrest epinephrine dose', dose:0.2, concentration:0.1, unit:'mg', route:'IV/IO' },
  'neonatal-arrest': { title:'Measure the simulated neonatal intravascular epinephrine dose', dose:0.06, concentration:0.1, unit:'mg', route:'Intravascular' }
};

// Doses and concentrations use the units printed on the simulated label.
const generalPractice = [
  { dose: 4, concentration: 10, unit: 'mg' },
  { dose: 85, concentration: 50, unit: 'mcg' },
  { dose: 32, concentration: 5, unit: 'mg' },
  { dose: 37, concentration: 100, unit: 'mg' },
  { dose: 60, concentration: 25, unit: 'mcg' },
  { dose: 100, concentration: 12.5, unit: 'mg' }
];

const syringeArtwork = `<rect x="509" y="58" width="22" height="13" rx="3" fill="#e0eae8" stroke="#375955"/>
      <g data-plunger pointer-events="none">
        <rect x="266" y="61" width="239" height="14" rx="2" fill="#b9c8c4" stroke="#375955"/>
        <rect x="265" y="46" width="9" height="43" rx="2" fill="#375955"/>
      </g>
      <rect x="274" y="43" width="242" height="42" rx="5" fill="#fff" fill-opacity=".58" stroke="#375955"/>
      <rect data-fluid x="510" y="45" width="0" height="38" fill="#85d6cd"/>
      <path d="M275 39v55" stroke="#375955" stroke-width="3" stroke-linecap="round"/>
      <g data-scale></g>
      <g data-plunger pointer-events="none">
        <rect x="503" y="45" width="7" height="38" rx="2" fill="#163532"/>
      </g>
      <text x="396" y="15" text-anchor="middle">mL</text>`;

export function renderSyringePractice({ exercise, custom = false, preview = false, id = exercise ?? 'draw-up-the-dose' } = {}, escape) {
  const problem = exercise ? medicationExercises[exercise] : null;
  if (exercise && !problem) throw new Error('Unknown syringe exercise: '+exercise);
  const problems = problem ? [problem] : generalPractice;
  const attrs = 'id="'+escape(id)+'" class="syringe-practice" data-syringe-practice="'+escape(JSON.stringify(problems))+'"';
  const heading = custom ? '' : problem ? '<summary>'+escape(problem.title)+'</summary>' : '<h2>Draw Up the Dose</h2>';
  const tag = problem ? 'details' : 'section';
  return `<${tag} ${attrs}>
  ${heading}
  <p>Calculate the volume from the simulated order and label. Choose the smallest syringe here that can measure it exactly, then line up the tip-side edge of the black stopper with your answer.</p>
  ${preview ? `<div data-syringe-preview><svg viewBox="245 28 295 76" width="440" height="114" role="img" aria-label="Empty practice syringe">${syringeArtwork}<path d="M280 43v13m23-13v8m23-8v13m23-13v8m23-8v13m23-13v8m23-8v13m23-13v8m23-8v13m23-13v8m23-8v13" stroke="#375955"/></svg></div>` : ''}
  <noscript><p>Enable JavaScript to use the syringe practice.</p></noscript>
  ${custom ? `<form class="syringe-custom" data-custom hidden>
    <div class="syringe-label">
      <label>Ordered dose <input name="dose" value="4" inputmode="decimal" maxlength="24" required></label>
      <label>Dose unit <select name="doseUnit"><option>mg</option><option>mcg</option><option>g</option></select></label>
      <label>Amount on vial label <input name="amount" value="20" inputmode="decimal" maxlength="24" required></label>
      <label>Vial amount unit <select name="labelUnit"><option>mg</option><option>mcg</option><option>g</option></select></label>
      <label>Volume on vial label (mL) <input name="labelVolume" value="2" inputmode="decimal" maxlength="24" required></label>
    </div>
    <p>Practice starts with an empty syringe and hides the answer. Demonstrate shows the calculation and fills the syringe for you.</p>
    <div class="syringe-actions">
      <button class="button primary" type="submit" value="practice">Start practice</button>
      <button class="button secondary" type="submit" value="demonstrate">Show worked example</button>
    </div>
    <p data-setup-feedback role="status"></p>
  </form>` : ''}
  <div data-controls hidden>
    <p class="syringe-progress" data-progress${problem ? ' hidden' : ''}></p>
    <dl class="syringe-label"><div><dt>Simulated order</dt><dd data-order></dd></div><div><dt>Vial concentration</dt><dd data-label></dd></div></dl>
    <fieldset class="syringe-options"><legend>Syringe size</legend>
      <label><input type="radio" name="${escape(id)}-size" value="1"> 1 mL</label>
      <label><input type="radio" name="${escape(id)}-size" value="3"> 3 mL</label>
      <label><input type="radio" name="${escape(id)}-size" value="10"> 10 mL</label>
    </fieldset>
    <p id="${escape(id)}-help" class="syringe-hint">Pull the plunger left to draw up and push right to return. Use the left and right arrow keys or the − and + buttons to move one mark at a time.</p>
    <svg viewBox="0 0 540 103" role="slider" tabindex="0" aria-label="Plunger volume in milliliters" aria-describedby="${escape(id)}-help" aria-valuemin="0" aria-valuemax="1" aria-valuenow="0">
      ${syringeArtwork}
    </svg>
    <div class="syringe-actions">
      <button type="button" class="button secondary" data-minus aria-label="Decrease by one mark">−</button>
      <button type="button" class="button secondary" data-plus aria-label="Increase by one mark">+</button>
      <label><input type="checkbox" data-guided> Show live mL</label>
      <output hidden></output>
    </div>
    <p class="syringe-feedback" data-dose-feedback role="status" tabindex="-1"></p>
    <div class="syringe-actions">
      <button type="button" class="button primary" data-check>Check dose</button>
      <button type="button" class="button secondary" data-retry hidden>Try again</button>
      <button type="button" class="button secondary" data-next hidden>Next exercise</button>
    </div>
  </div>
  <p class="syringe-hint">Simulated orders and scales for practice. Check the markings on the actual syringe in clinical use. <a href="https://www.ncbi.nlm.nih.gov/books/NBK593214/">Open RN syringe reference</a></p>
</${tag}>`;
}
