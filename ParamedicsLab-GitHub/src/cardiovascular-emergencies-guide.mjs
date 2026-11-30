export const cardiovascularEmergenciesGuide = {
  slug: 'emt-cardiovascular-emergencies',
  title: 'Cardiovascular Emergencies: An Interactive EMT Study Guide',
  searchTitle: 'EMT Cardiovascular Emergencies: Chest Pain, Heart Failure & Cardiac Arrest',
  subtitle: 'Work through chest discomfort, dyspnea, and sudden collapse. Practice using patient findings to decide what comes first and what to report.',
  category: 'Medical Emergencies',
  group: 'medical-emergencies',
  icon: 'pulse',
  time: '15 min read + practice',
  practice: 'emt-practice-test',
  scenario: 'shortness-of-breath',
  refs: [
    ['https://www.ahajournals.org/doi/10.1161/CIR.0000000000001309', '2025 ACC/AHA/ACEP/NAEMSP/SCAI Acute Coronary Syndromes Guideline'],
    ['https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support', '2025 AHA Adult Basic Life Support'],
    ['https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-and-pediatric-special-circumstances-of%20resuscitation', '2025 AHA Special Circumstances of Resuscitation'],
    ['https://www.ahajournals.org/doi/10.1161/CIR.0000000000001106', '2022 ACC/AHA Aortic Disease Guideline'],
    ['https://www.jacc.org/doi/10.1016/j.jacc.2025.05.007', '2025 AHA/ACC High Blood Pressure Guideline'],
    ['https://www.merckmanuals.com/professional/cardiovascular-disorders/heart-failure/pulmonary-edema', 'Merck Manual Professional: Pulmonary Edema'],
    ['https://www.cdc.gov/blood-clots/signs-symptoms/index.html', 'CDC: Signs and Symptoms of Blood Clots']
  ],
  sections: [
    ['Start with breathing and perfusion', [
      ['p', 'On a cardiac call, an EMT’s first question is whether the patient can move air and maintain circulation. Form a general impression as you approach. Can they speak? Are their breaths effective? Are they alert? Pair the pulse with skin signs, mental status, and a trend in vital signs. A patient can look poorly perfused before the first blood pressure reading drops.'],
      ['ul', [
        ['Trace the blood.', 'The right heart pumps blood to the lungs. The left heart pumps it out through the aorta to the body. The coronary arteries supply the heart muscle itself. Trouble in each part of this circuit produces a different set of clues.'],
        ['Connect rate to flow.', 'Cardiac output is heart rate multiplied by stroke volume, the amount the ventricle ejects per beat. An extremely fast rhythm can shorten filling time. A damaged ventricle can eject less blood per beat. In either case, look at what the patient is doing as well as what the monitor displays.'],
        ['Separate congestion from poor perfusion.', 'Congestion can show up as difficulty breathing and crackles from fluid in the lungs. Poor forward flow can show up as cool, clammy skin, a weak pulse, or a change in alertness. A patient can have both at once.']
      ]],
      ['p', 'The sinoatrial node normally starts the electrical impulse. The atrioventricular node briefly delays conduction before the impulse travels through the ventricles, which then contract. An ECG records electrical activity. Assess a pulse and other signs of perfusion to find out whether that activity produces effective circulation.'],
      ['reveal', ['Think it through: Why can a fast pulse coexist with poor perfusion?', 'If the ventricles have too little time to fill or the heart cannot eject effectively, stroke volume can fall. A fast rate alone cannot tell you whether the brain and other organs are getting enough blood.']]
    ]],
    ['Recognize possible acute coronary syndrome', [
      ['p', 'Ischemia means a tissue is receiving too little blood and oxygen for its needs. A predictable episode of exertional discomfort that resolves with rest may fit stable angina. New discomfort, episodes that are more frequent or severe than usual, and symptoms at rest should raise concern for acute coronary syndrome (ACS). Myocardial infarction involves injury and death of heart muscle from ischemia. The field history helps identify risk before hospital testing can distinguish the causes.'],
      ['p', 'Patients may describe pressure, tightness, heaviness, or burning, sometimes with discomfort in the jaw, arm, back, or upper abdomen. Ask about dyspnea, sweating, nausea, and unusual fatigue even when the patient denies chest pain. Compare this episode with prior symptoms, get an onset time, and ask what changed. Symptoms can fluctuate, so retain the original history even if the patient feels better when you arrive.'],
      ['reveal', ['Think it through: Why does discomfort that has resolved still matter?', 'A transient improvement is only one point in the timeline. A new episode at rest with sweating and shortness of breath remains concerning. Report how the symptoms started, their duration, and when they changed. Continue the assessment and transport plan.']]
    ]],
    ['Use the history, ECG, and protocol together', [
      ['ol', [
        ['Start with the primary assessment.', 'Address immediate threats, obtain baseline vital signs, and plan transport early. Ask your partner to gather focused information or prepare the monitor while you assess the patient.'],
        ['Make the history useful.', 'Use OPQRST for onset, location, radiation, and changes. Use SAMPLE to ask about prior events, medications taken today, allergies, and relevant bleeding history. Tie symptom changes to times when possible.'],
        ['Acquire and transmit the ECG when trained and authorized.', 'Ask for an early 12-lead ECG without delaying urgent care. Prepare the skin, check cable labels and placement, ask the patient to stay still if they can, and report the acquisition time. An initial nondiagnostic tracing leaves ACS possible. Report persistent or recurrent symptoms so the receiving team or ALS can consider repeat ECGs.'],
        ['Screen before giving or assisting with medication.', 'Aspirin limits platelet aggregation. For suspected ACS, use it under your protocol and check relevant exclusions such as allergy or active bleeding. For nitroglycerin, confirm your role, the current blood pressure, recent use of erectile dysfunction or pulmonary hypertension drugs such as sildenafil or tadalafil, and any other local exclusions. Document what the patient took before arrival.'],
        ['Match oxygen and ventilation support to the assessment.', 'Routine oxygen is generally unnecessary in suspected ACS when oxygenation is adequate. Evaluate oxygen saturation alongside the quality of the reading and the patient’s work of breathing. Use oxygen for hypoxemia and support ineffective ventilation per protocol.']
      ]],
      ['reveal', ['Think it through: Why ask about sildenafil before assisting with nitroglycerin?', 'Some medications, including sildenafil and tadalafil, can interact with nitroglycerin and cause a dangerous drop in blood pressure. Ask when the medication was taken, use the current blood pressure, and follow your protocol’s exclusion windows.']]
    ]],
    ['Recognize heart failure, pulmonary edema, and cardiogenic shock', [
      ['p', 'In acute left-sided heart failure, rising pressure behind the left ventricle can push fluid into the lungs. Listen for crackles, ask whether the patient can lie flat, and observe how much work it takes to speak or breathe. Leg swelling and a history of heart failure add context. A patient can have acute pulmonary edema without obvious leg swelling.'],
      ['p', 'Cardiogenic shock is inadequate tissue perfusion due to pump failure. After a large myocardial infarction, for example, a weakened ventricle may fail to maintain forward flow. Watch for a weak pulse, cool skin, decreasing blood pressure, and a change in alertness. Crackles can coexist with shock and should be reported alongside the signs of poor perfusion.'],
      ['callout', 'Reassess breathing support after you start it. CPAP may fit selected patients who are breathing spontaneously and can tolerate it under local protocol. Declining alertness, ineffective breaths, or worsening perfusion require an immediate reassessment of the airway, ventilation, and treatment plan.'],
      ['reveal', ['Think it through: A patient on CPAP becomes drowsy and is breathing shallowly. What changes?', 'Return to the primary assessment and check whether breaths are effective and the patient can protect their airway. If ventilation is inadequate, assist ventilations per protocol. Communicate the change in alertness, breathing, and blood pressure, and expedite transport and ALS support as available.']]
    ]],
    ['Keep other time-sensitive causes in the differential', [
      ['ul', [
        ['Acute aortic syndrome.', 'An aneurysm is an abnormal dilation. In a dissection, blood enters and separates layers of the aortic wall. Either can present with life-threatening complications. Abrupt severe chest, back, or abdominal pain that is maximal at the start raises concern. Syncope, a new neurologic finding, or a pulse discrepancy adds urgency. In a suspected dissection, report the pattern and follow the appropriate pathway before giving medications intended for routine suspected ACS.'],
        ['Pulmonary embolism.', 'Consider PE when unexplained shortness of breath or pain with inspiration occurs with recent surgery, immobilization, prior clots, or unilateral leg swelling. These are clues to communicate. A single reassuring vital sign cannot rule out a clot.'],
        ['Hypertensive emergency.', 'A markedly elevated pressure paired with findings concerning for acute organ injury, such as new neurologic changes or acute pulmonary edema, increases urgency. Verify the measurement, assess associated symptoms and perfusion, and handle the suspected emergency according to protocol.']
      ]],
      ['reveal', ['Think it through: Which deserves more urgency, two equal blood pressure readings or new confusion with the second reading?', 'New confusion matters even if the cuff records the same pressure. A sustained high reading plus new symptoms changes the assessment. Check airway, breathing, and perfusion, consider neurologic causes, and tell the receiving team what changed and when.']]
    ]],
    ['Respond to collapse and recognize implanted devices', [
      ['p', 'In an adult who is unresponsive and is not breathing normally or is only gasping, check for a pulse for no more than 10 seconds. If you cannot definitely feel a pulse, begin CPR and use the AED as soon as it is available. Resume compressions promptly after a shock or a no-shock instruction in ongoing arrest. Follow the device and local resuscitation protocol.'],
      ['ul', [
        ['Pacemaker or implantable defibrillator.', 'Ask about the device, any reported shocks, and symptoms just before the call. If external pads are indicated, avoid placing a pad directly over the implant and follow your protocol.'],
        ['Left ventricular assist device (LVAD).', 'Continuous-flow devices can support an awake, perfusing patient without a palpable pulse. Look at alertness, breathing, skin signs, and device alarms. Use the device-specific emergency pathway and involve the caregiver, LVAD coordinator, or medical control as available.']
      ]],
      ['reveal', ['Think it through: Does “no shock advised” mean the patient has a pulse?', 'No-shock advice means the AED has not identified a shockable rhythm. If the patient remains in arrest, resume CPR promptly. The AED’s rhythm analysis cannot replace your clinical assessment of circulation.']]
    ]],
    ['Work the case: “I think it’s indigestion”', [
      ['p', 'This is a fictional adult EMT scenario. At 07:18, you find a 61-year-old seated at the kitchen table. He is alert, answers in full sentences, and says he has indigestion. He describes central pressure that began while carrying groceries 20 minutes earlier and spread into his lower jaw. It eased when he sat down but returned while he was waiting. His skin is cool and sweaty. Initial readings are BP 138/84, pulse 96, respirations 22, and SpO₂ 96% on room air.'],
      ['h3', 'Decision 1 · At the kitchen table'],
      ['p', 'Would you finish a full history before planning transport, work a focused chest discomfort assessment while your partner prepares to move, or wait to see whether the pressure goes away again? Say which finding most influenced you.'],
      ['reveal', ['Reveal the reasoning for decision 1', 'Plan transport while you work the focused assessment. Exertional pressure that recurs at rest, jaw discomfort, and sweating keep suspected ACS high on the list. Establish onset and medications taken, arrange an early ECG within scope, and communicate the transport plan. SpO₂ of 96% with adequate ventilation does not itself call for routine oxygen.']],
      ['unfold', ['Decision 2 · Reveal the findings in the ambulance', [
        ['p', 'The initial ECG is reported as nondiagnostic. The patient now rates the pressure 7/10, up from 3/10. He is noticeably paler, his radial pulse feels weaker, and his blood pressure is 94/60. His spouse hands you a bottle of his prescribed nitroglycerin. What is your first move and why?'],
        ['reveal', ['Reveal the reasoning for decision 2', 'Return to the primary assessment and reassess breathing and perfusion. Report the blood pressure drop, weaker pulse, and worsening symptoms promptly, and update ALS or the receiving facility. Hold nitroglycerin at this point and follow your protocol. A nondiagnostic first ECG does not resolve the concern raised by the worsening patient.']],
        ['unfold', ['Decision 3 · Reveal the next change', [
          ['p', 'He stops responding, gives an occasional gasp, and you cannot definitely feel a pulse during a check of no more than 10 seconds. Say what you and your partner do immediately.'],
          ['reveal', ['Reveal the reasoning for decision 3', 'Start chest compressions promptly. Direct your partner to get the AED on, assist ventilation, and update incoming resources according to assigned roles. Treat occasional gasps as abnormal breathing. Resume compressions promptly after rhythm analysis and any shock per protocol.']],
          ['h3', 'Handoff after the change'],
          ['p', 'Give a 20-second update using only the findings provided. Include what changed, what you did, and when.'],
          ['reveal', ['Reveal a sample handoff', '“61-year-old with exertional central pressure radiating to the jaw, recurring at rest. Initial pressure 138/84, fell to 94/60 as discomfort increased and the radial pulse weakened. Initial ECG was reported nondiagnostic. He then became unresponsive with gasping and no definite pulse within 10 seconds. Compressions began and the AED was brought into use.” Use the actual arrest, CPR, and AED times if available.']]
        ]]]
      ]]]
    ]],
    ['Compare three alternate presentations', [
      ['p', 'Treat each prompt as an alternate presentation at the kitchen table. Explain what it moves up your list and what you would tell your partner.'],
      ['reveal', ['The pain was instantaneous and maximal at onset, with new weakness in one arm.', 'Acute aortic syndrome becomes a priority concern alongside other time-sensitive causes. Tell your partner about the exact onset pattern and new neurologic change. Prioritize rapid assessment, transport, and early notification per protocol.']],
      ['reveal', ['There is no chest pressure. The patient awoke breathless, cannot lie flat, and has bilateral crackles.', 'Acute heart failure with pulmonary edema becomes a priority concern. Full-sentence speech, mental status, breathing effort, and perfusion help determine which respiratory support is appropriate under protocol. Continue to assess for ischemia as a possible trigger.']],
      ['reveal', ['The main symptom is sudden dyspnea with pain on inspiration three days after knee surgery.', 'Raise concern for pulmonary embolism. Report the surgery and symptom onset along with vital signs and any signs of poor perfusion. Continue to assess breathing and treat immediate threats as you arrange transport.']]
    ]],
    ['Chapter alignment', [
      ['p', 'This guide follows the EMT learning objectives from Chapter 17, Cardiovascular Emergencies, in Emergency Care and Transportation of the Sick and Injured, 13th edition (Jones & Bartlett Learning). The practice scenario and answer explanations were written for this guide.']
    ]]
  ]
};
