export const scopeModel = [
  'https://rosap.ntl.bts.gov/view/dot/56917',
  'NHTSA National EMS Scope of Practice Model, including 2021 change notices'
];

const manualVentilation = ['https://pubmed.ncbi.nlm.nih.gov/35001826/','NAEMSP position statement on prehospital manual ventilation'];
const supraglotticAirways = ['https://pubmed.ncbi.nlm.nih.gov/35001830/','NAEMSP position statement on prehospital supraglottic airways'];
const fieldGuidelines = ['https://nasemso.org/wp-content/uploads/National-Model-EMS-Clinical-Guidelines_2022.pdf','NASEMSO National Model EMS Clinical Guidelines, Version 3'];
const adultALS = ['https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support','AHA 2025 Adult Advanced Life Support'];
const acuteCoronary = ['https://www.ahajournals.org/doi/10.1161/CIR.0000000000001309','2025 ACC/AHA multisociety guideline on acute coronary syndromes'];

export const studyLevels = [
  {
    id:'emt',
    title:'EMT',
    description:'Build a reliable primary assessment, recognize immediate threats, and practice BLS decisions.',
    objectives:[
      'Use scene findings, primary assessment, and reassessment to decide what needs attention first.',
      'Recognize inadequate breathing or poor perfusion and explain what to do within EMT scope.',
      'Communicate changes, request appropriate resources, and make a plan for transport.'
    ],
    comparison:'Recognize inadequate breathing, start indicated BLS support, request additional help, and reassess the response.',
    featured:{type:'case',slug:'shortness-of-breath'}
  },
  {
    id:'aemt',
    title:'Advanced EMT',
    description:'Build on BLS with airway escalation, vascular access decisions, and reassessment.',
    objectives:[
      'Explain when a basic airway approach is effective and when to consider an authorized supraglottic airway.',
      'Decide when vascular access can support the plan without delaying care or transport.',
      'Reassess the effect of an intervention and communicate when the patient needs a higher level of care.'
    ],
    comparison:'Check whether assisted ventilation is effective. When appropriate and authorized, choose a supraglottic airway and monitor its effect.',
    featured:{type:'case',slug:'aemt-breathing-support'}
  },
  {
    id:'paramedic',
    title:'Paramedic',
    description:'Use pathophysiology, diagnostic findings, and trends to make and revise ALS decisions.',
    objectives:[
      'Interpret a change in rhythm, ECG findings, or waveform capnography in the context of the patient.',
      'Explain how ventilation and perfusion can produce similar monitor changes and how to distinguish them.',
      'Connect evolving findings to a differential, treatment priorities, and destination decisions.'
    ],
    comparison:'Integrate waveform capnography with ventilation, perfusion, and patient findings to refine the differential and change the plan.',
    featured:{type:'case',slug:'paramedic-changing-capnography'}
  }
];

const guide = (levelId, slug, title, subtitle, category, icon, time, practice, scenario, refs, sections) => ({
  levelIds:[levelId],slug,title,subtitle,category,icon,time,practice,scenario,refs:[scopeModel,...refs],sections
});
export const levelGuides = [
  guide('aemt','aemt-airway-and-ventilation','Advanced EMT Airway and Ventilation',
    'Decide whether basic ventilation is working and how to reassess after an airway change.',
    'Airway & Breathing','lungs','7 min read','aemt-airway-review','aemt-breathing-support',[manualVentilation,supraglotticAirways],[
      ['Start with the problem you need to solve','A patient can have a pulse and still move too little air. Observe chest movement and effort, assess responsiveness, and compare your findings across breaths. Oxygen saturation helps assess oxygenation. It does not tell you the volume of each breath. If ventilation is inadequate, address it promptly and reassess.'],
      ['Optimize basic ventilation before escalating','When bag-mask ventilation fails to produce satisfactory chest rise, work through problems you can fix quickly: positioning appropriate to the patient, mask seal, obstruction or secretions, use of appropriate adjuncts, and equipment connection. If staffing allows, one clinician can maintain the seal while the other delivers breaths. Use visible chest rise and the overall response to guide your assessment.'],
      ['Make a reasoned supraglottic airway decision','The national model includes supraglottic airway placement for AEMTs, subject to local authorization. A supraglottic device can provide a route for ventilation in an appropriate patient when the basic strategy is inadequate. Consider device indications, available training, and backup options. Never treat successful insertion as proof that the patient is ventilating.'],
      ['Check the patient and the device after each move','Look for chest rise and clinical response, and use continuous waveform capnography when available and authorized. A waveform can help monitor ventilation and device function. If it suddenly changes, reassess chest movement, patient perfusion, the airway, and the circuit rather than attributing the change to a single cause.'],
      ['Apply it to a call','A drowsy adult with a pulse has ineffective respirations. The first bag-mask attempt produces little chest rise. Say what you will troubleshoot, what finding would show that ventilation improved, and what would make you change the airway plan. Explain each decision to your partner before moving the patient.']
    ]),
  guide('aemt','aemt-perfusion-and-vascular-access','Advanced EMT Perfusion and Vascular Access',
    'Recognize a deteriorating circulation and explain when IV access serves the treatment plan.',
    'Circulation','pulse','7 min read','aemt-perfusion-review','aemt-worsening-perfusion',[fieldGuidelines],[
      ['Recognize a trend before naming a cause','Assess mentation, skin findings, pulse quality, and vital signs together. A patient with early shock may have a preserved blood pressure. Compare values and observations with the prior assessment, and consider whether bleeding, fluid loss, abnormal pump function, or another process could explain the trend.'],
      ['Give access a purpose','Under the national model, AEMTs can initiate peripheral IV access. Authorization and specific patient care vary by system. Before starting, say what you expect access to accomplish under your protocol and how you will reassess. Prioritize immediate threats, including external hemorrhage, and avoid delaying time-sensitive transport for repeated attempts.'],
      ['Treatment depends on the patient and protocol','Recognition of poor perfusion does not establish a single fluid strategy. Signs of bleeding, signs of congestion, the mechanism, and the response to care affect the plan. Use the applicable protocol for whether fluid is indicated, the type and amount, and when to stop or escalate.'],
      ['Assess access and assess the patient separately','Swelling, pain, or leakage at the IV site calls for examination for infiltration or another complication before continued use. Even a patent IV does not show that perfusion has improved. Reassess pulse, mentation, and other relevant findings, and communicate trends and any changes in treatment.'],
      ['Practice your handoff','Include the most concerning trend, suspected contributors, what immediate care was done, whether vascular access was obtained, and the patient’s response. If access was deferred or unsuccessful, explain what priority took precedence.']
    ]),
  guide('paramedic','paramedic-waveform-capnography','Paramedic Waveform Capnography',
    'Interpret an unexpected ETCO₂ change using ventilation, perfusion, and airway findings.',
    'Airway & Breathing','lungs','8 min read','paramedic-capnography-review','paramedic-changing-capnography',[manualVentilation,adultALS],[
      ['Read the waveform before the number','End-tidal CO₂ is the measured CO₂ near the end of exhalation. A reliable waveform and trend provide more information than an isolated displayed number. Relate the signal to each breath, verify sampling and connections, and compare with the patient’s examination.'],
      ['Separate ventilation from perfusion','Exhaled CO₂ depends on CO₂ production, delivery to the lungs by blood flow, and ventilation. An ETCO₂ drop can occur when ventilation increases or pulmonary blood flow decreases. An equipment or airway problem can also change the reading. Describe what else changed before assigning a cause.'],
      ['Troubleshoot an abrupt change promptly','A waveform that disappears after moving an intubated patient warrants immediate patient, airway, and equipment assessment. Check chest rise and ventilation, airway position and security, and the sampling line or circuit. Confirm that effective ventilation continues and follow the service’s airway rescue plan if it does not.'],
      ['Use capnography alongside clinical assessment','In adult cardiac arrest, AHA recommends continuous waveform capnography with clinical assessment to confirm and monitor endotracheal tube placement. During CPR an abrupt rise in ETCO₂ can support suspicion of return of circulation. Confirm perfusion with the rest of the assessment and avoid basing a major decision on ETCO₂ alone.'],
      ['Think aloud before you fix the monitor','Say what changed in the tracing, what changed in the patient, and what you will check first. If ventilation looks unchanged but pulse quality and blood pressure have worsened, consider whether reduced pulmonary blood flow contributes. If the waveform disappeared during transfer, quickly inspect the patient and airway circuit.']
    ]),
  guide('paramedic','paramedic-serial-12-lead-ecg','Paramedic Serial 12-Lead ECG Assessment',
    'Use ECGs, symptom trends, and reassessment to update a prehospital ACS impression.',
    'Cardiology','pulse','8 min read','paramedic-ecg-review','paramedic-evolving-chest-discomfort',[acuteCoronary],[
      ['Acquisition and interpretation are distinct','The national skill model distinguishes acquiring and transmitting a 12-lead tracing from diagnostic interpretation. Here the focus is on the paramedic’s interpretation and clinical integration. Obtain a clean tracing early in suspected acute coronary syndrome, and combine it with the history, exam, and perfusion findings.'],
      ['A nondiagnostic first ECG leaves the question open','A first tracing that does not show diagnostic ST elevation does not exclude acute coronary syndrome. Persistent or changing symptoms, a high suspicion of ischemia, or worsening condition are reasons to reassess and obtain serial ECGs when feasible during transport. Avoid delaying transport to obtain repeat tracings.'],
      ['Compare studies deliberately','Check signal quality, lead placement, time, and symptom status for each tracing. Compare related leads across the studies. A technical change can mimic a physiologic change. Treat automated interpretation as one cue, and review the tracing yourself in the clinical context.'],
      ['Communicate the evidence and the trend','Give the receiving team the relevant symptoms, vital signs, ECG findings, times, and clinical changes. Transmit tracings when possible and use local triage or activation criteria. Escalate your assessment if signs of shock, heart failure, or a significant rhythm change appear.'],
      ['Apply it to a call','An adult reports ongoing pressure with diaphoresis. The first tracing is nondiagnostic. During transport the discomfort intensifies. Explain why a repeat tracing can be useful, what you will reassess at the same time, and how you will report the change.']
    ])
];

const question = (prompt,choices,correct,rationale) => ({prompt,choices,correct,rationale});
function quiz(slug,title,guideSlug,questions){
  const item=levelGuides.find(guide=>guide.slug===guideSlug);
  return {slug,title,questions,guide:guideSlug,levelIds:item.levelIds,category:item.category,icon:item.icon,refs:item.refs};
}
export const levelTests = [
  quiz('aemt-airway-review','Advanced EMT Airway Practice','aemt-airway-and-ventilation',[
    question('Bag-mask ventilation produces poor chest rise. What should your crew evaluate first?', ['Seal, positioning, obstruction, adjuncts, and equipment.', 'The pulse oximeter trend alone.', 'Whether the monitor can display a second blood pressure.'],0,'Correcting a mask seal or airway issue can restore effective ventilation. Confirm by observing the patient and breath delivery.'),
    question('What makes a supraglottic airway an appropriate escalation for an AEMT?', ['A need to replace every functioning bag-mask setup.', 'A patient- and device-appropriate indication within local authorization.', 'Any low oxygen saturation regardless of breathing effort or response.'],1,'Choose an indication-based strategy and reassess it. Local scope, authorization, and device training apply.'),
    question('You ventilate through an authorized supraglottic device. What best helps assess effectiveness?', ['The fact that the device was inserted.', 'An oxygen saturation value by itself.', 'Chest rise, clinical response, and waveform capnography when available and authorized.'],2,'Check the patient and breath delivery. The waveform is an additional source of information.'),
    question('With two people available for bag-mask ventilation, how can you improve the seal?', ['One clinician maintains airway position and a two-handed seal while the other delivers breaths.', 'Both clinicians squeeze the bag at the same time.', 'One clinician holds the mask off the face while the other delivers breaths.'],0,'A two-person technique can help one clinician maintain the seal while the other controls breath delivery.'),
    question('After moving a patient, chest rise and the capnography waveform decrease. What is the priority?', ['Document the earlier waveform and wait.', 'Reassess the patient, device, and equipment, and restore effective ventilation as needed.', 'Assume the change is due to the pulse oximeter sensor.'],1,'Movement can affect an airway device or circuit. Check actual ventilation and the patient alongside the monitor.')
  ]),
  quiz('aemt-perfusion-review','Advanced EMT Perfusion Practice','aemt-perfusion-and-vascular-access',[
    question('A patient grows pale and less responsive. The first blood pressure was normal. How should you interpret this?', ['The first pressure excludes shock.', 'Pallor alone identifies the cause.', 'The trend can indicate worsening perfusion and warrants reassessment.'],2,'Use serial findings and the whole patient rather than an isolated reassuring value.'),
    question('What should you decide before attempting peripheral IV access?', ['What treatment it will support and whether the attempt will delay a higher priority.', 'Whether placing an IV will confirm the cause of shock.', 'Whether access alone is enough to establish the patient is stable.'],0,'Vascular access supports a treatment plan. It is not a measure of perfusion or a substitute for immediate care.'),
    question('A patient’s IV site becomes swollen and painful during an infusion. What should you consider?', ['The swelling confirms good IV flow.', 'A possible access complication such as infiltration.', 'The site change proves the patient is in cardiogenic shock.'],1,'Evaluate the site and patency under your protocol before continued use.'),
    question('Which information helps guide a fluid decision in a patient with poor perfusion?', ['The speed with which an IV was placed.', 'The extent of history obtained before arrival.', 'Likely cause, signs of congestion or bleeding, protocol, and response.'],2,'Poor perfusion can reflect different mechanisms. Reassess and use the relevant protocol rather than treating all shock the same way.'),
    question('A trauma patient has obvious major external bleeding and rapidly worsening perfusion. What should remain the first priority?', ['Control the bleeding and address other immediate threats.', 'Complete multiple IV attempts before controlling bleeding.', 'Wait for a final diagnosis before intervening.'],0,'Treat immediately reversible threats as you identify them. Access can follow or occur in parallel when it does not delay more urgent care.')
  ]),
  quiz('paramedic-capnography-review','Paramedic Capnography Practice','paramedic-waveform-capnography',[
    question('What can contribute to an ETCO₂ decrease when delivered ventilation appears unchanged?', ['A drop in pulmonary blood flow.', 'An automatic improvement in oxygenation.', 'An increase in blood pressure by definition.'],0,'A decrease in pulmonary perfusion can reduce CO₂ delivery to the lungs. Confirm what is happening with the patient and equipment.'),
    question('The waveform disappears while an intubated patient is moved. What comes next?', ['Wait for a repeat blood pressure before looking at the airway.', 'Reassess the patient, airway and circuit, and verify effective ventilation.', 'Treat the previous waveform as proof the tube is still functioning.'],1,'An abrupt signal loss can reflect airway, equipment, or physiologic changes. Reassess and correct immediately.'),
    question('Which approach supports confirmation and ongoing monitoring of endotracheal tube position in adult cardiac arrest?', ['Auscultation alone throughout the call.', 'A single oxygen saturation measurement.', 'Continuous waveform capnography with clinical assessment.'],2,'AHA recommends continuous waveform capnography in addition to the exam.'),
    question('During CPR, ETCO₂ abruptly rises with no change in ventilation. What is reasonable to consider?', ['Possible return of circulation, to be checked with other findings.', 'Proof of return of circulation without any additional assessment.', 'An automatic indication to stop ventilating.'],0,'A marked rise can support suspicion of return of circulation. It is not conclusive by itself.'),
    question('Why examine the tracing as well as the number?', ['The tracing identifies the cause of every episode of shock.', 'It shows breath-by-breath signal quality and helps identify changes that a single value can obscure.', 'It replaces airway reassessment after a move.'],1,'A usable waveform, examination, equipment checks, and a trend together support better interpretation.')
  ]),
  quiz('paramedic-ecg-review','Paramedic ECG Decision Practice','paramedic-serial-12-lead-ecg',[
    question('An adult has persistent suspicious chest discomfort despite a nondiagnostic first ECG. What should you consider?', ['A repeat tracing during transport when feasible, alongside reassessment.', 'Excluding ACS on the initial tracing alone.', 'Waiting on scene until the tracing becomes diagnostic.'],0,'Serial ECGs can identify evolving ischemic changes. Reassessment and transport remain priorities.'),
    question('Which distinction matches the national skill model?', ['Acquisition always includes diagnostic interpretation.', 'Acquiring and transmitting a recording is distinct from independently interpreting it.', 'Only the automated monitor can interpret a tracing.'],1,'The national model lists ECG acquisition/transmission and interpretive ECG as separate skills. Local authorization governs practice.'),
    question('One lead appears quite different after a patient transfer. What should you check as you reassess?', ['The monitor brand alone.', 'Only the age listed in the chart.', 'Signal quality and lead placement, along with symptoms and clinical findings.'],2,'Technical changes can mimic physiologic changes. Compare clinical context, tracing quality, and the lead positions.'),
    question('What is the clinical value of documenting the time and symptoms for each ECG?', ['It allows the receiving team to connect ECG changes with the patient’s changing condition.', 'It removes the need to transmit the tracings when possible.', 'It makes a normal tracing sufficient to exclude ACS.'],0,'Time and symptom correlation help establish whether the patient’s condition and tracing evolved together.'),
    question('A patient with suspected ACS becomes hypotensive and less responsive during transport. What should you prioritize?', ['Finish interpreting all previous tracings before reassessing.', 'Reassess immediate threats and perfusion, and update the receiving team.', 'Assume the change is harmless if the initial ECG was nondiagnostic.'],1,'Shock or a rhythm change can alter treatment and destination priorities. Reassess the patient and communicate the deterioration.')
  ])
];

function levelCase(slug,title,summary,guideSlug,stages){
  const item=levelGuides.find(guide=>guide.slug===guideSlug);
  return {slug,title,summary,stages,guide:guideSlug,levelIds:item.levelIds,category:item.category,icon:item.icon,refs:item.refs};
}
export const levelCases = [
  levelCase('aemt-breathing-support','Advanced EMT: Breathing Support and Airway Escalation',
    'Work through an inadequate mask ventilation attempt, an airway decision, and a change after moving.',
    'aemt-airway-and-ventilation',[
      ['First ventilation attempt','An adult at home has a pulse and ineffective respirations. Your first bag-mask breaths produce little visible chest movement. Your partner is at the patient’s side.','What should you do first?',['Optimize position, seal, adjuncts and equipment, and use a two-person technique if available.','Wait for the oxygen saturation to change.','Assume the chest movement is adequate because the bag is easy to squeeze.'],0,'Use your crew to correct readily reversible problems quickly and verify chest rise and patient response.'],
      ['The basic approach remains ineffective','You corrected the seal and checked position, adjuncts, equipment, and for obstruction. Ventilation remains inadequate. The patient is unresponsive and your protocol permits an appropriate supraglottic airway.','What should guide the next decision?',['Continue ineffective ventilation because the first device must be retained.','Consider authorized supraglottic placement, with immediate checks of ventilation and a backup plan.','Choose diagnostic ECG interpretation before adjusting ventilation.'],1,'Escalate according to indication and authorization, then assess whether the patient is being ventilated effectively.'],
      ['After a move','The device previously supported ventilation, but you see less chest movement as the crew transfers the patient. The waveform becomes less consistent.','What does this change require?',['Finish moving before checking chest movement.','Assume the previous placement check still applies.','Check patient ventilation, device position, and the circuit, and restore effective ventilation.'],2,'Reassess the device and actual ventilation after movement. Report the new findings and work through an airway backup plan if needed.']
    ]),
  levelCase('aemt-worsening-perfusion','Advanced EMT: Worsening Perfusion',
    'Balance immediate care, a time-sensitive transport decision, and the role of IV access.',
    'aemt-perfusion-and-vascular-access',[
      ['Initial findings','An adult has visible bleeding after a fall. Your partner starts bleeding control. The patient is pale and slower to respond than on your initial assessment.','What is the most useful immediate reassessment?',['Ask the patient for a full medication history first.','Reassess immediate threats, confirm bleeding control, and compare current perfusion against baseline.','Use the first blood-pressure reading as the current assessment.'],1,'Reassess current findings and check the effect of interventions. Look beyond the visible wound if poor perfusion persists.'],
      ['Transport decision','Bleeding is controlled and you are preparing to move. IV access could support care under your protocol. A first attempt fails.','What should guide additional attempts?',['Purpose of access, current threats, and whether further attempts would delay time-sensitive transport.','A rule that all attempts must occur before the vehicle moves.','A rule that successful access proves perfusion has improved.'],0,'Pursue access when it serves the plan and can be done without jeopardizing immediate care or transport.'],
      ['Handoff','During transport your patient remains pale. Your partner asks what you will tell the destination.','Which report supports continuity?',['Only that access was unsuccessful.','The first blood pressure with no later comparison.','The trend in responsiveness and perfusion, bleeding control and response, and the access attempt.'],2,'Both the clinical course and the reason for each intervention help the receiving team understand what changed.']
    ]),
  levelCase('paramedic-changing-capnography','Paramedic: A Changing Capnography Waveform',
    'Use the same breathing complaint to work through a waveform change and evolving perfusion.',
    'paramedic-waveform-capnography',[
      ['A change in the waveform','An adult who initially presented with severe breathing difficulty is now receiving assisted ventilation through an endotracheal tube. After a move, the previously consistent waveform disappears.','What should be your first action?',['Wait for a replacement capnography sensor before assessing the patient.','Check the patient, delivered ventilation, airway position, and circuit immediately.','Use the last normal waveform to confirm that the tube still works.'],1,'An abrupt signal loss can reflect a problem with ventilation, the airway, or monitoring. Verify what the patient is actually receiving.'],
      ['A new finding','The tracing returns after correcting a disconnected sampling line. Shortly afterward, ETCO₂ trends lower while delivered ventilation appears unchanged. The patient’s pulse weakens and pressure declines.','Which explanation should you consider?',['Poor perfusion may be reducing pulmonary CO₂ delivery.','The number proves the patient is being overventilated.','The result proves the problem is isolated to the sampling line.'],0,'Ventilation, perfusion, and equipment can influence the signal. The new clinical evidence supports evaluating for a circulatory cause while continuing reassessment.'],
      ['Handoff','Your partner asks what to report about the trend.','Which wording is most useful?',['“The capnography number stayed abnormal.”','“The patient always had low blood pressure.”','“The waveform returned after reconnecting the sampler. ETCO₂ then fell with no apparent change in delivered breaths as pulse and pressure declined.”'],2,'Report the sequence and the observations that support your evolving interpretation.']
    ]),
  levelCase('paramedic-evolving-chest-discomfort','Paramedic: Evolving Chest Discomfort',
    'Reassess suspected ACS when an initially nondiagnostic ECG is followed by clinical change.',
    'paramedic-serial-12-lead-ecg',[
      ['First contact','An adult reports ongoing chest pressure with diaphoresis. The first 12-lead does not meet your criteria for diagnostic ST elevation.','What can you conclude?', ['The ECG has excluded ACS.','The symptoms are unlikely to need reassessment.','The first tracing is nondiagnostic, and the history and presentation still warrant evaluation for ACS.'],2,'A first nondiagnostic ECG does not rule out an acute coronary syndrome.'],
      ['During transport','The pressure intensifies. Your partner can continue monitoring while you reassess.','What can help update the impression?',['A repeat 12-lead when feasible, with reassessment and comparison to the first tracing.','An extended scene stop to wait for a diagnostic ECG.','Ignoring the symptom trend because the first ECG was already obtained.'],0,'Serial recordings can reveal evolving changes. Assess the patient while arranging continued transport.'],
      ['The patient changes','A new tracing and a decrease in blood pressure prompt a receiving-facility update.','What should the notification contain?',['An ECG machine label without reported symptoms or times.','The symptoms, times and changes in tracings, and the change in perfusion.','The first tracing only because it was recorded before treatment.'],1,'The receiving team needs the ECG sequence and how it relates to clinical deterioration.']
    ])
];

const allLevels = studyLevels.map(level=>level.id);
export function levelsFor(resource, type){
  if(resource.levelIds) return resource.levelIds;
  if(resource.group==='acls'||resource.group==='pals') return ['paramedic'];
  if(type==='test'&&resource.group!=='bls'&&resource.group!=='nrp') return ['emt'];
  return allLevels;
}
