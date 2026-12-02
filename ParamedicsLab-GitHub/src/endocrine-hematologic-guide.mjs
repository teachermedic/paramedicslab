const hypoglycemia = ['https://nasemso.org/wp-content/uploads/National-Model-EMS-Clinical-Guidelines_2022.pdf#page=84', 'NASEMSO model EMS guidelines: Hypoglycemia'];
const injectableGlucagon = ['https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c5c431b4-5618-4ff4-954e-4c0fbfed67b6', 'DailyMed: Glucagon for Injection prescribing information'];
const nasalGlucagon = ['https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f1f5df9b-872f-44e5-a18f-f0b68e7e9254', 'DailyMed: Baqsimi nasal glucagon prescribing information'];
const dextroseLabel = ['https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/019445s043s049lbl.pdf', 'FDA: Dextrose 50% prescribing information'];
const hyperglycemicCrises = ['https://diabetesjournals.org/care/article/47/8/1257/156750/Hyperglycemic-Crises-in-Adults-With-Diabetes-A', 'ADA and partner societies: Hyperglycemic crises in adults with diabetes (2024 consensus)'];
const empagliflozin = ['https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/204629s063lbl.pdf', 'FDA: Jardiance (empagliflozin) prescribing information'];
const acuteChest = ['https://www.cdc.gov/sickle-cell/complications/acute-chest-syndrome.html', 'CDC: Acute chest syndrome in sickle cell disease'];
const sicklePain = ['https://doi.org/10.1182/bloodadvances.2020001851', 'American Society of Hematology: Acute and chronic pain in sickle cell disease'];
const analgesia = ['https://nasemso.org/wp-content/uploads/National-Model-EMS-Clinical-Guidelines_2022.pdf#page=93', 'NASEMSO model EMS guidelines: Pain management'];
const hemophilia = ['https://www.hemophilia.org/sites/default/files/document/files/257.pdf', 'NBDF MASAC Document 257: Emergency management of hemophilia and other bleeding disorders'];

export const endocrineHematologicGuide = {
  slug: 'endocrine-hematologic-emergencies',
  title: 'Endocrine and Hematologic Emergencies: An Interactive Study Guide',
  searchTitle: 'Endocrine & Hematologic Emergencies | EMS Study Guide',
  subtitle: 'Work five calls involving hypoglycemia, diabetic ketoacidosis, hyperosmolar hyperglycemic state, sickle cell disease, and hemophilia. Compare what EMTs, Advanced EMTs, and paramedics can do as the patient changes.',
  metaDescription: 'Practice EMS decisions for hypoglycemia, DKA, HHS, sickle cell disease, and hemophilia. Includes oral glucose, dextrose, glucagon, and medication safety.',
  category: 'Medical Emergencies',
  group: 'medical-emergencies',
  icon: 'clipboard',
  time: '20 min read + practice',
  practice: 'emt-practice-test',
  scenario: 'dizziness-after-fall',
  refs: [hypoglycemia, injectableGlucagon, nasalGlucagon, dextroseLabel, hyperglycemicCrises, empagliflozin, acuteChest, sicklePain, analgesia, hemophilia],
  sections: [
    ['Start with the patient, then interpret the number', [
      ['p', 'Chapter reading: “Endocrine and Hematologic Emergencies,” Chapter 20 of Emergency Care and Transportation of the Sick and Injured, 13th edition (Jones & Bartlett Learning). This guide uses original EMS scenarios to apply the chapter’s assessment concepts.'],
      ['p', 'After a meal, pancreatic beta cells release insulin. Insulin helps tissues take up glucose and limits glucose release from the liver. Between meals, glucagon from pancreatic alpha cells helps the liver release glucose. In type 1 diabetes, the body makes little or no insulin. In type 2, tissues respond less effectively to insulin and the pancreas may eventually be unable to meet demand. Either type can present with a high or low glucose emergency.'],
      ['ul', [
        ['Start with airway, breathing, and perfusion.', 'Check point-of-care glucose within scope in patients with unexplained altered mental status, seizure, or stroke-like symptoms. A history of diabetes can guide your questions while you still look for trauma, infection, stroke, and medication effects.'],
        ['Interpret the result with the exam.', 'If the glucose reading conflicts with the patient’s condition, check sampling technique and repeat it as appropriate without delaying urgent care. Poor peripheral perfusion can affect a fingerstick, and interstitial glucose from a continuous monitor can lag during rapid change.'],
        ['Ask what changed.', 'Get the last meal, medication and dose timing, illness, vomiting, access to fluids, and pump or monitor alarms. Obtain a weight in kilograms for pediatric medication decisions.']
      ]],
      ['callout', 'Make a decision before opening each answer. All calls are simulated. Use local protocols, medical direction, and the exact medication product carried by your service for clinical decisions.']
    ]],
    ['Case 1 — Diaphoresis, slurred speech, and an unsafe swallow', [
      ['p', 'A 58-year-old took rapid-acting insulin before work and then missed breakfast. They are sweaty and initially answer with short, slurred words. Their fingerstick is 43 mg/dL. While your partner opens the glucose gel, the patient stops following commands and cannot manage their saliva.'],
      ['reveal', ['Decision 1 — Would you give the glucose gel now?', 'Hold oral glucose. The patient cannot protect the airway or reliably swallow. Position to manage secretions, have suction ready, assist ventilation if needed, request appropriate ALS support, and prepare to move. Do not put gel into the mouth of an unresponsive patient or one with an unsafe swallow.']],
      ['unfold', ['Decision 2 — Choose a route at your certification level', [
        ['ul', [
          ['EMT.', 'Continue airway support and monitor the patient. Oral glucose may be appropriate under protocol if a symptomatic patient is alert enough to follow directions and swallow safely. In some systems, EMTs can administer or assist with a specific glucagon product under protocol.'],
          ['Advanced EMT.', 'Use authorized IV dextrose for severe symptomatic hypoglycemia if you have suitable access. If access cannot be obtained promptly, give approved glucagon if carried and within scope. Recheck mental status and glucose under protocol, and watch for vomiting.'],
          ['Paramedic.', 'Manage persistent airway compromise and reassess for causes beyond glucose, especially trauma or a focal neurologic deficit. Confirm glucose recovery and consider recurrence with long-acting insulin or sulfonylureas.']
        ]],
        ['reference', hypoglycemia]
      ]]],
      ['unfold', ['Decision 3 — The repeat glucose is 104 mg/dL, but one arm still drifts', [
        ['p', 'The patient is now answering questions. Their right arm drifts and they still struggle to find words. A coworker saw them normal at 07:35.'],
        ['reveal', ['What belongs in the radio report now?', 'Activate the applicable stroke pathway. Give the last known well, the initial and repeat glucose with times, the treatment, and the specific deficits that persisted after glucose correction. If the medication bottle instead shows a sulfonylurea such as glipizide, communicate that too, because hypoglycemia can recur even after a reassuring response.']
        ]
      ]]]
    ]],
    ['Pharmacology — Glucose by mouth, dextrose by IV, or glucagon', [
      ['h3', 'Oral glucose: the patient needs a safe swallow'],
      ['p', 'Oral glucose provides absorbable carbohydrate. Check mental status and ability to swallow before giving the protocol-specified dose. Read the grams on the product label. The tube’s total weight or volume does not tell you how many grams of glucose it contains. Reassess the airway and response after administration.'],
      ['reference', hypoglycemia],
      ['h3', 'IV dextrose: calculate grams and verify the line'],
      ['p', 'IV dextrose delivers glucose directly to the bloodstream. NASEMSO favors D10 when available and describes incremental administration guided by response and protocol limits. D10 contains 0.1 g/mL. D50 contains 0.5 g/mL and is much more concentrated. Verify patency and stop administration if extravasation is suspected. D50 outside the vein can injure tissue.'],
      ['reveal', ['Medication math — An exercise order specifies 12.5 g. How much D10 or D50 contains that amount?', 'Divide the ordered grams by grams per mL. With D10, 12.5 ÷ 0.1 = 125 mL. With D50, 12.5 ÷ 0.5 = 25 mL. This tests concentration math. Follow the concentration, access, and dose specified for the patient by protocol.']],
      ['reference', dextroseLabel],
      ['h3', 'Glucagon: choose the product before the route'],
      ['p', 'Glucagon raises glucose by prompting the liver to release stored glucose. Its effect can be limited when liver glycogen is depleted, such as after prolonged fasting. Nausea and vomiting can occur. Keep managing the airway and reassessing while arranging definitive care.'],
      ['p', 'For adults, one labeled emergency kit gives 1 mg of reconstituted glucagon intramuscularly or subcutaneously, while Baqsimi is a single prefilled 3 mg dose given intranasally. These are formulation examples. Use the approved product, route, and dose for your protocol and age group. Product labels also address contraindications such as pheochromocytoma, insulinoma, and known hypersensitivity.'],
      ['reveal', ['Why can a patient with an empty glucose reserve respond poorly to glucagon?', 'Glucagon depends on a liver supply it can mobilize. IV dextrose supplies glucose directly, which matters if glycogen is depleted and IV treatment is feasible and authorized.']],
      ['syringePractice', { exercise:'glucagon' }],
      ['reference', injectableGlucagon],
      ['reference', nasalGlucagon]
    ]],
    ['Case 2 — Deep breathing with a glucose of 178', [
      ['p', 'A 42-year-old with type 2 diabetes has vomited since yesterday and has diffuse abdominal discomfort. Their respirations are deep and regular at 30/min, lungs clear, SpO₂ 98% on room air, pulse 118, BP 102/64. Glucose is 178 mg/dL. You find empagliflozin on the medication list.'],
      ['reveal', ['Decision 1 — What makes diabetic ketoacidosis (DKA) plausible anyway?', 'Empagliflozin is an SGLT2 inhibitor. During illness or reduced intake, people using this class can develop ketoacidosis at glucose levels below those traditionally associated with DKA. Vomiting, dehydration, and deep breathing should prompt concern. Ketones and evidence of metabolic acidosis are needed to establish DKA. Keep other causes of tachypnea and abdominal pain in view.']],
      ['unfold', ['Decision 2 — The rate falls and the breaths get shallow', [
        ['p', 'During transport the patient becomes harder to wake. Respirations fall from 30 deep breaths per minute to 14 shallow breaths per minute. The pulse oximeter still reads 97%.'],
        ['ul', [
          ['EMT.', 'Reassess airway and ventilation immediately, assist inadequate breathing within scope, and communicate the change. Pulse oximetry does not measure ventilation.'],
          ['Advanced EMT.', 'Support ventilation and treat poor perfusion with authorized vascular access and protocol-directed isotonic fluids when indicated. Recheck BP, perfusion, and lung findings after treatment.'],
          ['Paramedic.', 'Watch for loss of respiratory compensation. When feasible, trend waveform capnography with the respiratory exam. If an advanced airway is required, anticipate the consequences of apnea or inadequate minute ventilation in severe metabolic acidosis. Follow your airway protocol and obtain help early.']
        ]],
        ['reveal', ['Why could a falling respiratory rate signal deterioration?', 'Deep, rapid breathing can be an attempt to compensate for metabolic acidosis. Shallow breaths with worsening alertness suggest the patient may be losing that compensation. Evaluate breathing effectiveness, not just the number.']]
      ]]],
      ['reference', hyperglycemicCrises],
      ['reference', empagliflozin]
    ]],
    ['Case 3 — A glucose meter reads HI in an older patient', [
      ['p', 'A 76-year-old with type 2 diabetes and heart failure has been drinking and urinating more for several days. Today they are confused. The meter reads HI, pulse 118, BP 88/54, and respirations are 24/min. Their mouth is dry and a caregiver reports a new cough and fever.'],
      ['reveal', ['Decision 1 — What does HI establish, and what still needs investigation?', 'HI means the result exceeds this meter’s reportable upper limit. HHS is plausible with severe hyperglycemia, progressive dehydration, and altered mental status. It takes labs to distinguish HHS, DKA, and overlap. Look for infection and other triggers, and manage shock and airway threats while moving toward definitive care.']],
      ['unfold', ['Decision 2 — What changes across the crew?', [
        ['ul', [
          ['EMT.', 'Identify poor perfusion, obtain a medication and illness timeline, request ALS as appropriate, and expedite transport. Report the HI reading as displayed.'],
          ['Advanced EMT.', 'Establish authorized access and give isotonic fluid according to protocol and perfusion needs. Heart failure makes small increments with reassessment especially important. Report the total given and the response.'],
          ['Paramedic.', 'Reassess shock, lung findings, ECG and oxygenation. Consider sepsis and other causes of hypotension. If new crackles or worsening dyspnea appear during fluids, reassess before giving more and follow your shock and respiratory protocols.']
        ]],
        ['reveal', ['Would you give a correction dose of insulin based on HI?', 'Routine 911 field care does not use a meter reading alone to start insulin. Hospital DKA and HHS treatment uses lab-guided fluids, insulin, and electrolyte management. Insulin lowers serum potassium by shifting it into cells. Giving it when potassium is already low can precipitate dangerous dysrhythmias. Any specialty transport insulin infusion follows its own orders and monitoring protocol.']]
      ]]],
      ['reference', hyperglycemicCrises]
    ]],
    ['Case 4 — Sickle cell pain with a falling oxygen saturation', [
      ['p', 'A 24-year-old with sickle cell disease has familiar severe leg pain after two days of feeling ill. On the way to the ambulance they develop pleuritic chest pain and cough. Temperature is 38.6°C, RR 30/min, and a good-quality SpO₂ reading falls from 96% to 90% on room air.'],
      ['reveal', ['Decision 1 — What makes this more urgent than an isolated pain episode?', 'Chest pain, fever, respiratory symptoms, and falling oxygenation raise concern for acute chest syndrome. Hospital evaluation is needed. Keep other dangerous causes in mind, including pneumonia and pulmonary embolism. Report the respiratory change and continued pain.']],
      ['unfold', ['Decision 2 — What can each clinician do during transport?', [
        ['ul', [
          ['EMT.', 'Give oxygen for hypoxemia per protocol, monitor work of breathing, and help the patient into a position they tolerate. Ask about prior acute chest syndrome, home analgesics taken, and baseline oxygen saturation if known.'],
          ['Advanced EMT.', 'Establish access as authorized when useful. Treat perfusion findings per protocol and avoid giving a large fluid load solely because of pain. Some systems authorize specific analgesics at this level. Reassess ventilation and perfusion after medication or fluid.'],
          ['Paramedic.', 'Treat severe pain per protocol while supporting breathing. An opioid such as fentanyl may be appropriate in authorized settings. Reassess pain, sedation, respiratory rate and depth, and use capnography when available. Escalate respiratory support if the patient deteriorates.']
        ]],
        ['reveal', ['The pain improves after analgesia, but the patient begins breathing shallowly. What now?', 'Reassess and support ventilation. Consider an opioid effect as well as progression of the underlying respiratory problem. Communicate the medication, time, exact change in breathing, and response to support.']]
      ]]],
      ['reference', acuteChest],
      ['reference', sicklePain],
      ['reference', analgesia]
    ]],
    ['Case 5 — A minor head strike in a patient with hemophilia', [
      ['p', 'A 19-year-old with hemophilia A hit their head on a cabinet. They deny loss of consciousness, have no visible bleeding, and initially answer normally. They carry a treatment card and say they use emicizumab. Ten minutes later, they report a worsening headache and vomit.'],
      ['reveal', ['Decision 1 — Which details should change your transport and notification priority?', 'The bleeding disorder and evolving symptoms after head trauma raise concern for intracranial bleeding even with a normal early exam. Note time and mechanism, serial neurologic findings, prophylaxis, history of inhibitors if known, and any factor or rescue medication already used. Bring the card and notify the receiving team early.']],
      ['unfold', ['Decision 2 — The patient asks whether their regular medication covers the bleed', [
        ['ul', [
          ['EMT.', 'Repeat neurologic and airway checks, prepare for further vomiting, and transport promptly. Relay the bleeding disorder and keep the treatment card with the patient.'],
          ['Advanced EMT.', 'Obtain authorized access if useful and feasible en route. Apply pressure and observe puncture sites for bleeding. Follow applicable head injury and shock protocols.'],
          ['Paramedic.', 'Coordinate with medical control and the receiving team about the patient’s emergency plan. MASAC recommends early indicated bleed treatment before diagnostic imaging for suspected serious hemorrhage. Factor and bypassing-agent selection depends on hemophilia type, inhibitor status, and medications such as emicizumab. Field administration or assistance depends on local authorization.']
        ]],
        ['reveal', ['Does emicizumab on the medication list mean the suspected bleed is treated?', 'Emicizumab is preventive therapy. A suspected serious bleed still needs urgent evaluation and a treatment plan informed by the patient’s factor and inhibitor history. Do not improvise a factor or bypassing-agent regimen.']]
      ]]],
      ['reference', hemophilia]
    ]],
    ['Handoff drill — Report the change and what you did about it', [
      ['p', 'Practice a 20-second notification for one case. State the first and latest values with times, one finding that changed your priority, the medication name and route if given, and how the patient responded.'],
      ['reveal', ['Example — Deliver the first lines of the hypoglycemia and stroke handoff', 'Glucose was 43 at 07:49 and 104 at 07:56 after protocol-directed IV dextrose. Alertness improved but right arm drift and difficulty finding words persist. Last known well was 07:35 per a coworker. Give treatment details, current airway status, and ETA next.']]
    ]]
  ]
};
