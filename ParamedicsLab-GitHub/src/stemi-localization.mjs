export const stemiTitle = '12-Lead STEMI Localization';
export const stemiDescription = 'Select the leads with ST elevation and name the territory in 24 simulated 12-leads. Then compare two recorded ECGs.';
export const stemiAssets = ['stemi-anterior-recording.webp','stemi-inferior-recording.webp'];
const leads = ['I','aVR','V1','V4','II','aVL','V2','V5','III','aVF','V3','V6'];
const commons = 'https://commons.wikimedia.org/wiki/File:';

export const stemiMarkup = `
<section class="stemi-lab" data-stemi-lab aria-labelledby="stemi-exercise">
  <h2 id="stemi-exercise">Find the primary ST elevation</h2>
  <p>Tap the ECG panels or use the lead checkboxes. Select the leads with primary ST elevation, then choose the territory. Leave reciprocal leads unselected.</p>
  <p data-stemi-count tabindex="-1"></p>
  <div class="stemi-paper" data-ecg-paper role="region" aria-label="Simulated ECG tracing. Use the lead checkboxes to select leads with a keyboard." tabindex="0">
    <svg viewBox="0 0 1020 404" aria-label="12-lead ECG with lead II rhythm strip" role="img">
      <defs>
        <pattern id="stemi-small" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0H0V4" fill="none" stroke="#efc5c7" stroke-width=".55"/></pattern>
        <pattern id="stemi-large" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="url(#stemi-small)"/><path d="M20 0H0V20" fill="none" stroke="#d9787c" stroke-width=".8"/></pattern>
      </defs>
      <rect width="1020" height="404" fill="#fff9f8"/><rect width="1020" height="404" fill="url(#stemi-large)"/>
      <path d="M260 1V302M510 1V302M760 1V302M0 304H1020" stroke="#b38080" stroke-dasharray="4 3" opacity=".6"/>
      <g data-traces></g>
      <text x="10" y="392">Simulation · 25 mm/s · 10 mm/mV · Sequential 2.5 s panels</text>
    </svg>
  </div>
  <noscript><p>Enable JavaScript for the interactive tracings. The recorded ECG examples below are still available.</p></noscript>
  <form hidden>
    <fieldset class="stemi-leads"><legend>Leads with primary ST elevation</legend>
      ${leads.map(lead=>'<label><input type="checkbox" name="lead" value="'+lead+'"> '+lead+'</label>').join('')}
    </fieldset>
    <div class="stemi-actions">
      <label>Territory <select name="territory" required><option value="">Choose a territory</option><option>Inferior</option><option>Septal</option><option>Anterior</option><option>Anteroseptal</option></select></label>
      <button class="button primary" type="submit">Check answer</button>
      <button class="button secondary" type="button" data-next-case hidden>Next tracing</button>
    </div>
    <p data-stemi-result role="status" tabindex="-1"></p>
  </form>
</section>
<section class="article-section">
  <h2>Compare two recorded ECGs</h2>
  <p>The scored tracings are simulated variations of four patterns. These recordings let you apply the same lead-by-lead method to real morphology.</p>
  <figure class="stemi-recording">
    <a href="/assets/${stemiAssets[0]}"><img src="/assets/${stemiAssets[0]}" width="1200" height="705" loading="lazy" alt="Recorded 12-lead ECG with a lead II rhythm strip. Review the precordial leads for the pattern."></a>
    <figcaption><a href="${commons}12_Lead_EKG_ST_Elevation_tracing_only.jpg">Original tracing by Displaced, public domain</a>. Converted to grayscale and resized.</figcaption>
  </figure>
  <details class="guide-reveal"><summary>Which chest leads have the conspicuous ST changes?</summary><p>Compare V2 through V4. The anterior changes are prominent, with inferior reciprocal changes. This recording also has a fascicular block, so compare the ST segment with the preceding baseline and consider the QRS morphology.</p></details>
  <figure class="stemi-recording">
    <a href="/assets/${stemiAssets[1]}"><img src="/assets/${stemiAssets[1]}" width="1200" height="655" loading="lazy" alt="Recorded 12-lead ECG with a lead II rhythm strip. Review the limb leads for the pattern."></a>
    <figcaption><a href="${commons}Inferior_and_RtV_MI_12_lead.jpg">Original tracing by James Heilman, MD</a>. The grayscale, resized adaptation is licensed <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</figcaption>
  </figure>
  <details class="guide-reveal"><summary>Where is the primary elevation, and where is the reciprocal change?</summary><p>Look at II, III and aVF for the inferior pattern, then compare aVL for reciprocal depression. In a patient with a suspected inferior infarct, right-sided leads can help assess right ventricular involvement.</p></details>
  <p>In patient care, interpret the ECG alongside symptoms, prior or serial tracings when available, and the clinical context. See the <a href="https://www.ahajournals.org/doi/10.1161/CIR.0000000000001309">2025 acute coronary syndromes guideline</a>, <a href="https://www.heart.org/-/media/data-import/downloadables/d/c/7/ekg-in-stemi-ucm_497584.pdf">AHA teaching material on lead territories</a>, and the <a href="/study-guides/paramedic-serial-12-lead-ecg/">Serial 12-Lead ECG guide</a>.</p>
</section>`;
