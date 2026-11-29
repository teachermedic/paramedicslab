export const ecgLabURL = '/study-tools/ecg/';
export const ecgLabTitle = 'ECG Interpretation Lab';
export const ecgLabDescription = 'Work through a 12-lead ECG checklist and practice identifying rhythms on calibrated six-second strips.';

const regular = (interval,start=.42) => Array.from({length:Math.ceil(6/interval)}, (_,i)=>start+i*interval).filter(t=>t<5.97);
const sinus = (name,interval,rate) => ({
  name, complexes:regular(interval), sinus:true,
  findings:rate+' bpm by R–R interval. Regular rhythm, a P wave before every QRS, a constant PR interval, and narrow QRS complexes.'
});

export const strips = [
  sinus('Normal sinus rhythm',.8,75),
  sinus('Sinus bradycardia',1.25,48),
  sinus('Sinus tachycardia',.48,125),
  {
    name:'Atrial fibrillation', complexes:[.31,.78,1.54,2.1,2.49,3.36,3.87,4.68,5.04,5.83], baseline:'fibrillation',
    findings:'About 100 bpm by the six-second count. The R–R intervals are irregularly irregular, there are no discrete P waves, and the QRS complexes are narrow in this example.'
  },
  {
    name:'Atrial flutter with 2:1 conduction', complexes:regular(.4,.26), baseline:'flutter',
    findings:'The ventricular rate is about 150 bpm. The repeating flutter waves occur about 300 times per minute, with two atrial cycles for each ventricular complex. One flutter wave can be hard to distinguish within the QRS or T wave.'
  },
  {
    name:'Sinus rhythm with first-degree AV block', complexes:regular(.88), sinus:true, pr:.28,
    findings:'Every P wave conducts to a QRS. The PR interval is constant but longer than 0.20 seconds (approximately 0.28 seconds in this strip). Compare with the normal sinus strip at the same scale.'
  },
  {
    name:'Second-degree AV block, Mobitz II', complexes:[.62,1.47,3.17,4.02,5.72], atrialWaves:[.46,1.31,2.16,3.01,3.86,4.71,5.56], wide:true,
    findings:'Regular P waves march through, but two P waves have no following QRS. The PR interval of the conducted beats stays constant. This example has a wide QRS.'
  },
  {
    name:'Third-degree AV block', complexes:[.57,2.03,3.49,4.95], atrialWaves:[.2,1,1.8,2.6,3.4,4.2,5,5.8], wide:true,
    findings:'The P waves and QRS complexes each have their own regular rate, but there is no fixed PR relationship. The atrial rate is about 75 bpm and the ventricular escape rate about 41 bpm.'
  },
  {
    name:'Monomorphic ventricular tachycardia', complexes:regular(.36,.25), ventricular:true,
    findings:'A regular wide-complex rhythm at about 167 bpm with a consistent QRS shape and no clear P-to-QRS relationship. This is a teaching example of VT. In the field, assess the patient and pulse before assigning a clinical pathway.'
  },
  {
    name:'Ventricular fibrillation', complexes:[], baseline:'vf',
    findings:'Chaotic activity with varying amplitude and no organized P waves or QRS complexes. Always correlate the tracing with the patient and exclude artifact.'
  }
];

const checklist = [
  ['Recording and context','Confirm the patient, symptoms, time, lead placement, and artifact. Check speed and gain before measuring.','Recording quality or symptom context'],
  ['Rate and regularity','At 25 mm/s, divide 300 by the large squares between R waves for a regular rhythm. For a six-second strip, count the QRS complexes and multiply by 10 to estimate the rate.','Rate and R–R pattern'],
  ['P waves and PR interval','Look for P waves before each QRS, QRS complexes after each P, and a consistent PR. Measure from the beginning of the P wave to the beginning of the QRS.','P-to-QRS relationship and PR duration'],
  ['QRS and axis','Measure the QRS. In a 12-lead, use leads I and aVF to screen frontal axis. Check lead II if I is positive and aVF is negative.','QRS duration and axis'],
  ['ST segment and T waves','Locate the J point, compare anatomically neighboring leads, and look for reciprocal changes. Compare a prior or repeat ECG if available.','Lead-specific ST and T findings'],
  ['QT and impression','Measure QT from QRS onset to the end of the T wave and account for rate when assessing QTc. State your impression and what changed from prior tracings.','QT/QTc and working impression']
];

export async function buildECGLab({page,heading,breadcrumb,escape,sources}) {
  const fields = checklist.map(([label,tip,placeholder],i)=>`<details class="ecg-step"${i===0?' open':''}><summary>${escape(label)}</summary><p>${escape(tip)}</p><label for="ecg-note-${i}">Your findings</label><input id="ecg-note-${i}" name="${escape(label)}" placeholder="${escape(placeholder)}" maxlength="240"></details>`).join('');
  const body = `<div class="wrap inner ecg-lab">
    ${breadcrumb('Study Tools','/study-tools/')}
    ${heading(ecgLabTitle,ecgLabDescription)}
    <nav class="ecg-jumps" aria-label="ECG lab sections"><a href="#rhythm-practice">Rhythm practice</a><a href="#read-a-12-lead">12-lead checklist</a></nav>
    <section class="ecg-panel" id="rhythm-practice" aria-labelledby="ecg-practice-heading">
      <h2 id="ecg-practice-heading">Read a rhythm strip</h2>
      <p>Estimate the rate, check regularity, and look at P waves and QRS width before you choose a rhythm.</p>
      <div id="ecg-interactive" hidden>
        <div class="ecg-toolbar"><p id="ecg-progress" aria-live="polite"></p><button class="button secondary" type="button" id="ecg-zoom" aria-pressed="false">Zoom strip</button></div>
        <figure class="ecg-figure">
          <div class="ecg-strip-scroll" tabindex="0" aria-label="ECG strip, scroll when zoomed">
            <canvas id="ecg-strip" role="img" aria-label="Simulated six-second ECG strip. Use Describe the strip for a text equivalent."></canvas>
          </div>
          <figcaption>6 seconds · 25 mm/s · 10 mm/mV · Simulated single-lead rhythm</figcaption>
        </figure>
        <details class="ecg-step" id="ecg-description"><summary>Describe the strip</summary><p id="ecg-observations"></p></details>
        <form id="ecg-practice-form"><label for="ecg-answer">Best rhythm interpretation</label><div class="ecg-actions"><select id="ecg-answer" required></select><button class="button primary" type="submit" id="ecg-check">Check answer</button><button class="button secondary" id="ecg-next" type="button">Next strip</button></div></form>
        <div class="ecg-feedback" id="ecg-feedback" role="status" hidden></div>
      </div>
      <noscript><p>Enable JavaScript to practice the rhythm strips. The 12-lead checklist is available below.</p></noscript>
    </section>
    <section class="ecg-panel" id="read-a-12-lead" aria-labelledby="ecg-checklist-heading">
      <h2 id="ecg-checklist-heading">Work through a 12-lead ECG</h2>
      <p>Work through the sample 12-lead below or use a tracing from class. The single-lead strips above are for rhythm practice.</p>
      <details class="ecg-step">
        <summary>Open a recorded 12-lead example</summary>
        <figure class="guide-figure">
          <img src="/assets/ecg-ptb-healthy.webp" width="2160" height="1155" loading="lazy" alt="Twelve labeled leads on a calibrated ECG grid from the PhysioNet PTB database. All panels show the same 2.5-second interval.">
          <figcaption>PTB Diagnostic ECG Database, record patient104/s0306lre. <a href="/assets/ecg-ptb-healthy.webp">Open full size</a></figcaption>
        </figure>
      </details>
      <form id="ecg-worksheet">${fields}<div class="ecg-actions" id="ecg-worksheet-actions" hidden><button class="button primary" type="submit">Build summary</button><button class="button secondary" type="reset">Clear notes</button></div></form>
      <div class="ecg-feedback" id="ecg-summary" aria-live="polite" hidden></div>
      <p class="ecg-guide-link"><a href="/study-guides/paramedic-serial-12-lead-ecg/">Open the serial 12-lead guide for real recordings and a worked STEMI case</a></p>
    </section>
    ${sources([
      ['https://www.merckmanuals.com/professional/cardiovascular-disorders/overview-of-arrhythmias-and-conduction-disorders/overview-of-arrhythmias','Merck Manual: ECG features of arrhythmias'],
      ['https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrioventricular-block','Merck Manual: atrioventricular block'],
      ['https://doi.org/10.1016/j.jacc.2007.01.024','AHA/ACCF/HRS ECG standardization'],
      ['https://doi.org/10.13026/C28C71','Bousseljot, Kreiseler, and Schnabel: PTB Diagnostic ECG Database, PhysioNet'],
      ['https://opendatacommons.org/licenses/by/1-0/','ECG recording data license: Open Data Commons Attribution 1.0']
    ])}
  </div>`;
  await page(ecgLabURL,ecgLabTitle,ecgLabDescription,body,{script:'ecg-lab.js',data:strips});
}
