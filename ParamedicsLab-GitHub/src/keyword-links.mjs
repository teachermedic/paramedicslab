// Each entry names an existing guide or post and the phrases that can link to it.
export const keywordLinks = [
  ['guide', 'primary-assessment', ['primary assessment', 'initial assessment', 'secondary assessment', 'EMT assessment', 'immediate life threats']],
  ['guide', 'sample-opqrst', ['SAMPLE and OPQRST', 'SAMPLE history', 'SAMPLE', 'OPQRST']],
  ['guide', 'scene-size-up', ['scene size-up', 'scene size up', 'scene safety', 'body substance isolation', 'BSI']],
  ['guide', 'emt-patient-reassessment', ['patient reassessment', 'reassessment', 'reassess']],
  ['guide', 'oxygenation-vs-ventilation', ['oxygenation and ventilation', 'oxygenation vs. ventilation', 'V/Q mismatch', 'oropharyngeal airway', 'nasopharyngeal airway', 'pulse oximetry', 'pulse oximeters', 'pulse oximeter', 'oxygen saturation', 'SpO₂', 'SpO2']],
  ['guide', 'trauma-primary-survey', ['trauma primary survey', 'trauma triage', 'field triage', 'spinal motion restriction']],
  ['guide', 'bleeding-and-shock', ['life-threatening external bleeding', 'life-threatening bleeding', 'external bleeding', 'hemorrhage control', 'tourniquets', 'tourniquet', 'wound packing', 'hypovolemic shock']],
  ['guide', 'pregnancy-gynecologic-emergencies', ['ectopic pregnancy', 'eclampsia', 'gynecologic emergencies']],
  ['guide', 'out-of-hospital-birth', ['out-of-hospital birth', 'shoulder dystocia', 'prolapsed cord']],
  ['guide', 'pediatric-assessment-triangle', ['pediatric assessment triangle']],
  ['guide', 'pediatric-respiratory-and-shock', ['pediatric respiratory failure', 'pediatric respiratory distress', 'pediatric shock']],
  ['guide', 'aha-bls-review', ['high-quality CPR', 'chest compressions', 'CPR', 'AED']],
  ['guide', 'aha-acls-review', ['adult cardiac arrest', 'post-arrest care', 'ACLS']],
  ['guide', 'aha-pals-review', ['pediatric cardiac arrest', 'pediatric advanced life support', 'PALS']],
  ['guide', 'neonatal-resuscitation-review', ['neonatal resuscitation', 'newborn resuscitation', 'NRP']],
  ['guide', 'neurologic-emergencies', ['neurologic emergencies', 'NIH Stroke Scale', 'NIHSS', 'BE FAST', 'BE-FAST']],
  ['guide', 'emt-cardiovascular-emergencies', ['cardiovascular emergencies', 'acute coronary syndrome', 'cardiogenic shock']],
  ['guide', 'endocrine-hematologic-emergencies', ['diabetic emergencies', 'hypoglycemia', 'diabetic ketoacidosis', 'sickle cell disease', 'hemophilia']],
  ['post', 'ems-medication-math', ['medication math']],
  ['guide', 'gastrointestinal-urologic-emergencies', ['gastrointestinal and urologic emergencies', 'GI bleeding', 'GI hemorrhage', 'hematemesis', 'melena', 'kidney stones']],
  ['post', 'the-acute-abdomen', ['acute abdomen']],
  ['guide', 'aemt-airway-and-ventilation', ['bag-valve-mask ventilation', 'bag-valve-mask', 'BVM', 'supraglottic airway', 'supraglottic airways']],
  ['guide', 'paramedic-waveform-capnography', ['waveform capnography', 'capnography', 'ETCO₂', 'ETCO2']],
  ['guide', 'paramedic-serial-12-lead-ecg', ['serial 12-lead ECGs', 'serial 12-lead ECG', '12-lead ECGs', '12-lead ECG']],
  ['post', '10-things-to-know-about-emt-school', ['10 Things to Know About EMT School']],
  ['post', 'anaphylaxis-emt-mini-lecture', ['anaphylaxis']]
];

export function createKeywordLinker(destinations, escape) {
  const terms = new Map();
  for (const [kind, slug, phrases] of keywordLinks) {
    const href = destinations[kind].get(slug);
    if (!href) throw new Error('Unknown keyword link destination: '+slug);
    for (const phrase of phrases) {
      const key = phrase.toLowerCase();
      if (terms.has(key)) throw new Error('Duplicate keyword link phrase: '+phrase);
      terms.set(key, {href, phrase, exactCase: phrase === phrase.toUpperCase()});
    }
  }

  const alternatives = [...terms.keys()].sort((a,b)=>b.length-a.length)
    .map(term=>term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
  const pattern = new RegExp('(?<![\\p{L}\\p{N}_])(?:'+alternatives+')(?![\\p{L}\\p{N}_])','giu');

  return pageURL => {
    const linked = new Set([pageURL]);
    return text => {
      let html = '';
      let offset = 0;
      for (const match of text.matchAll(pattern)) {
        const [label] = match;
        const term = terms.get(label.toLowerCase());
        if (!term || linked.has(term.href) || (term.exactCase && label !== term.phrase)) continue;

        html += escape(text.slice(offset,match.index))+'<a class="keyword-link" href="'+escape(term.href)+'">'+escape(label)+'</a>';
        offset = match.index+label.length;
        linked.add(term.href);
      }
      return html+escape(text.slice(offset));
    };
  };
}
