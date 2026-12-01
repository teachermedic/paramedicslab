import {strokeExams} from './stroke-exam-cases.mjs';

const nihssInstructions = 'https://www.ninds.nih.gov/sites/default/files/documents/NIH-Stroke-Scale_updatedFeb2024_508.pdf';

export const neurologicEmergenciesGuide = {
  slug: 'neurologic-emergencies',
  title: 'Neurologic Emergencies: An Interactive Study Guide',
  searchTitle: 'Neurologic Emergencies: BE FAST and NIHSS Practice',
  metaDescription: 'Run a BE FAST stroke screen, score all 15 NIHSS entries, and compare EMT, AEMT, and paramedic field decisions in realistic EMS cases.',
  subtitle: 'Work through two interactive stroke exams and practice field decisions for stroke, seizure, headache, syncope, and altered mental status.',
  group: 'medical-emergencies',
  category: 'Medical Emergencies',
  icon: 'pulse',
  time: '18 min read + simulations',
  practice: 'emt-practice-test',
  scenario: 'dizziness-after-fall',
  interactive: {script:'stroke-exam.js', data:strokeExams},
  refs: [
    ['https://www.stroke.org/en/about-stroke/stroke-symptoms', 'American Stroke Association: BE FAST Stroke Symptoms'],
    [nihssInstructions, 'NINDS: Official NIH Stroke Scale Instructions and Stimulus Materials'],
    ['https://professional.heart.org/en/science-news/2026-guideline-for-the-early-management-of-patients-with-acute-ischemic-stroke/top-things-to-know', '2026 AHA/ASA Guideline for Early Management of Acute Ischemic Stroke'],
    ['https://nasemso.org/wp-content/uploads/National-Model-EMS-Clinical-Guidelines_2022.pdf', 'NASEMSO: National Model EMS Clinical Guidelines (Stroke, Seizures, and Altered Mental Status)'],
    ['https://www.acep.org/siteassets/uploads/uploaded-files/acep/clinical-and-practice-management/clinical-policies/aesconvulsivestatusepilepticus.pdf', 'American Epilepsy Society: Treatment of Convulsive Status Epilepticus'],
    ['https://www.ems.gov/assets/EMS_Education_Standards_2021_Updated2_24_25forEO.pdf', 'National EMS Education Standards: Neurologic Emergencies and Provider Competencies']
  ],
  sections: [
    ['Start with the change from baseline', [
      ['p', 'On a neurologic call, figure out what the patient could normally do, what they can do now, and when the gap appeared. Ask the witness to describe a specific task. “She was making coffee and talking normally at 07:15” gives the receiving team more than “She seemed fine earlier.” This matters in patients with dementia, old strokes, developmental differences, or language barriers.'],
      ['ol', [
        ['Check what threatens life.', 'Start with the primary assessment. Look for airway obstruction, inadequate ventilation, hypoxemia, poor perfusion, or ongoing seizure. Address immediate threats while another clinician gathers the timeline.'],
        ['Check glucose early.', 'Hypoglycemia can cause confusion, seizure, or focal findings. Obtain a blood glucose when trained and authorized. Recheck the exam and glucose after treatment, and report what changed. Persistent or recurrent focal deficits still require stroke evaluation.'],
        ['Separate a focal deficit from a global change.', 'New speech difficulty, unilateral weakness, or loss of part of the visual field points toward a focal process. Diffuse confusion or drowsiness widens the search to systemic, toxic, and metabolic causes. Either pattern can occur in a seriously ill patient.']
      ]],
      ['reveal', ['What would you ask if the caregiver says “He’s confused at baseline”?', 'Ask what he could normally say, follow, and do for himself. Find out when the caregiver last observed that baseline and which specific ability is different today.']]
    ]],
    ['Connect the findings to the nervous system', [
      ['p', 'The cerebral hemispheres support language, attention, vision, sensation, and voluntary movement. A left hemispheric stroke can cause right-sided weakness and aphasia if language is left-dominant. A right hemispheric stroke can cause left-sided weakness and difficulty attending to the left. The cerebellum and brainstem help coordinate balance, gaze, swallowing, breathing, and other vital functions. Sudden double vision or severe new imbalance deserves attention even with a symmetric smile.'],
      ['p', 'An ischemic stroke begins when blood flow to part of the brain is blocked. In a hemorrhagic stroke, bleeding injures brain tissue or increases pressure in the skull. Their presentations overlap. Report what you observed and use the regional stroke pathway so imaging can distinguish them. A transient focal deficit can represent a TIA or a stroke with symptoms that improved. Seek urgent evaluation even if the exam improves during transport.'],
      ['reveal', ['A patient walks into a door on the left and ignores your touch on that side during simultaneous testing. What would you report?', 'Describe the left-sided inattention and which tests elicited it. Neglect can point toward a right hemispheric process. Visual field loss and neglect should be tested and documented separately.']]
    ]],
    ['Practice the BE FAST stroke screen', [
      ['p', 'BE FAST prompts a quick check for new balance problems, eye or vision changes, facial droop, arm weakness, and speech difficulty. For Time, establish the last known well, note when symptoms were discovered, and activate the stroke pathway as indicated. Use the stroke recognition and severity tools required by your system.'],
      ['p', 'Pick a call, perform each check, then classify the finding. The simulator gives immediate feedback and keeps a running record of the screen.'],
      ['strokeExam', ['befast', 'BE FAST practice']]
    ]],
    ['Practice the NIH Stroke Scale', [
      ['p', 'The NIH Stroke Scale (NIHSS) measures the severity of selected deficits. It has 11 numbered items and 15 scored entries because consciousness and limb testing have subitems. This simulation gives you the exam finding and asks you to score it in order. Use the official NINDS instructions and stimulus materials to learn administration, special scoring rules, and untestable situations.'],
      ['p', 'A low NIHSS can coexist with a disabling stroke, especially when posterior circulation deficits such as severe truncal instability or double vision dominate. Field crews should use their local stroke severity and destination protocol and avoid delaying transport to complete a full scale.'],
      ['strokeExam', ['nihss', 'NIH Stroke Scale practice']],
      ['reveal', ['How can two patients with different NIHSS totals both need an urgent stroke alert?', 'The scale rates selected deficits. A patient whose main problem is sudden inability to sit or walk safely may have a lower score than a patient with obvious arm weakness and aphasia. Report the specific disabling signs alongside the score and follow the regional pathway.']]
    ]],
    ['Build a field plan at your level', [
      ['ul', [
        ['EMT interventions.', 'Protect the airway, suction as needed, support inadequate ventilation, and address hypoxemia per protocol. Use the authorized stroke screen, obtain glucose if permitted, and keep suspected stroke patients from taking food, liquids, or oral medications when swallowing safety is uncertain. Treat low glucose through an authorized route appropriate to the patient’s ability to swallow. Send an early stroke alert and trend deficits in transit.'],
        ['Advanced EMT interventions.', 'Add vascular access when indicated and feasible without delaying transport. Treat confirmed hypoglycemia with IV dextrose where authorized, then recheck glucose and neurologic findings. Give isotonic fluid for clinically significant hypotension when indicated under protocol, reassessing the response. Use approved airway adjuncts or a supraglottic airway when needed and within local scope.'],
        ['Paramedic interventions.', 'Add ECG monitoring or a 12-lead when indicated and without delaying stroke transport. Treat ongoing convulsive status epilepticus with a protocol-approved benzodiazepine and route, preparing for respiratory depression and assisted ventilation. Use waveform capnography when indicated, including confirmation and ongoing monitoring of a placed endotracheal tube. Manage a failing airway or ventilation within local protocol and continue reassessment.']
      ]],
      ['callout', 'Use your local scope, protocols, and medical direction for medication, airway, and destination decisions. Routine blood pressure reduction and empiric aspirin are inappropriate for undifferentiated suspected stroke. Report the blood pressure trend, anticoagulant use, and time of the last dose if known.'],
      ['reveal', ['The stroke screen is positive and transport is ready, but you have not placed an IV. What guides your decision?', 'Prioritize time-sensitive transport and immediate stabilization. If access is indicated, obtain it en route when safe and practical. Follow local destination and prenotification procedures.']]
    ]],
    ['Seizure: time the event and reassess recovery', [
      ['p', 'Generalized convulsions are easy to spot compared with focal seizures. Focal activity can show up as rhythmic movement of one limb, a fixed gaze, repetitive movements, or impaired awareness. Ask what changed first, when it started, and whether the patient ever returned to baseline between episodes. Continuous convulsions for five minutes or repeated seizures without recovery call for the status epilepticus pathway.'],
      ['p', 'Protect the patient from injury, avoid restraining the movements, and keep objects out of the mouth. Prepare suction and ventilation as soon as you can use them safely. After movements stop, trend alertness and breathing, check glucose, and look for trauma or persistent focal findings. Postictal weakness can mimic stroke. Persistent or unexplained focal deficits deserve a stroke assessment and notification.'],
      ['reveal', ['A patient convulses for three minutes, never wakes up, and starts convulsing again. What changes?', 'The lack of recovery between seizures is critical. Activate the status pathway, support airway and ventilation as needed, check glucose when feasible, and arrange rapid transport and ALS support. Authorized clinicians should give protocol-directed seizure medication.']]
    ]],
    ['Headache, syncope, and altered mental status', [
      ['ul', [
        ['Headache.', 'Ask how quickly the pain reached its worst point, whether it resembles prior headaches, and whether there was trauma, fever, neck stiffness, or new neurologic change. A sudden maximal-at-onset headache, especially with collapse or a focal deficit, requires urgent evaluation. Ask about pregnancy or recent delivery when relevant.'],
        ['Syncope.', 'Ask whether the loss of consciousness and posture was brief and followed by a rapid return to baseline. Exertional collapse, palpitations, chest discomfort, dyspnea, persistent confusion, or an abnormal rhythm broadens the concern. Assess for trauma from the fall and obtain ECG monitoring within scope when indicated.'],
        ['Altered mental status.', 'Review oxygenation, ventilation, perfusion, glucose, temperature, and evidence of injury, infection, intoxication, or medications. Use serial mental-status assessments and ask witnesses for a baseline. In children, involve caregivers early and use age-appropriate behavior and vital signs. In older adults, a sudden change from baseline raises concern for delirium and an underlying acute illness.']
      ]],
      ['reveal', ['A patient fell after briefly blacking out and now feels fine. What history still matters?', 'Ask what they were doing, which symptoms came before the collapse, whether a witness saw abnormal movements, how quickly they recovered, and whether they struck their head or take anticoagulants. Recovery does not remove the need to evaluate the cause or injury.']]
    ]],
    ['Give a stroke alert the receiving team can act on', [
      ['p', 'Report the last known well and who observed it, discovery time if different, baseline function, deficits and side, the field screen or severity result, glucose, vital signs, relevant anticoagulants, changes after treatment, and ETA. If the witness can be contacted, provide the callback number using your agency’s workflow.'],
      ['reveal', ['Practice a 20-second report for the breakfast case.', '“67-year-old with sudden binocular double vision and severe imbalance, unable to sit unsupported. Last known well 08:05 per spouse, found symptomatic at 08:20. Face, arm, and speech checks were symmetric or unchanged. Suspected stroke.” Add measured glucose, vital signs, and ETA once available.']],
      ['p', 'Chapter alignment: Chapter 18, Neurologic Emergencies, in Emergency Care and Transportation of the Sick and Injured, 13th edition (Jones & Bartlett Learning). The two stroke simulators use original fictional patient findings.']
    ]]
  ]
};
