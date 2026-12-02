export const syringePractice = `<section id="draw-up-the-dose" class="syringe-practice">
  <h2>Draw Up the Dose</h2>
  <p>Calculate the volume from the simulated order and label. Choose the smallest syringe here that can measure it exactly, then line up the tip-side edge of the black stopper with your answer.</p>
  <noscript><p>Enable JavaScript to use the syringe practice.</p></noscript>
  <div data-controls hidden>
    <p class="syringe-progress" data-progress></p>
    <dl class="syringe-label"><div><dt>Simulated order</dt><dd data-order></dd></div><div><dt>Vial concentration</dt><dd data-label></dd></div></dl>
    <fieldset class="syringe-options"><legend>Syringe size</legend>
      <label><input type="radio" name="syringe-size" value="1"> 1 mL</label>
      <label><input type="radio" name="syringe-size" value="3"> 3 mL</label>
      <label><input type="radio" name="syringe-size" value="10"> 10 mL</label>
    </fieldset>
    <p id="syringe-plunger-help" class="syringe-hint">Pull the plunger left to draw up and push right to return. Use the left and right arrow keys or the − and + buttons to move one mark at a time.</p>
    <svg viewBox="0 0 540 103" role="slider" tabindex="0" aria-label="Plunger volume in milliliters" aria-describedby="syringe-plunger-help" aria-valuemin="0" aria-valuemax="1" aria-valuenow="0">
      <rect x="509" y="58" width="22" height="13" rx="3" fill="#e0eae8" stroke="#375955"/>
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
      <text x="396" y="15" text-anchor="middle">mL</text>
    </svg>
    <div class="syringe-actions">
      <button type="button" class="button secondary" data-minus aria-label="Decrease by one mark">−</button>
      <button type="button" class="button secondary" data-plus aria-label="Increase by one mark">+</button>
      <label><input type="checkbox" data-guided> Show live mL</label>
      <output hidden></output>
    </div>
    <div class="syringe-actions">
      <button type="button" class="button primary" data-check>Check dose</button>
      <button type="button" class="button secondary" data-next hidden>Next exercise</button>
    </div>
    <p class="syringe-feedback" role="status"></p>
  </div>
  <p class="syringe-hint">Simulated orders and scales for practice. Check the markings on the actual syringe in clinical use. <a href="https://www.ncbi.nlm.nih.gov/books/NBK593214/">Open RN syringe reference</a></p>
</section>`;
