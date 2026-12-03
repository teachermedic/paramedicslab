export const aemtAirwayReferences = [
  ['https://pubmed.ncbi.nlm.nih.gov/35001826/','NAEMSP: Prehospital Manual Ventilation'],
  ['https://pubmed.ncbi.nlm.nih.gov/35001830/','NAEMSP: Prehospital Supraglottic Airways'],
  ['https://pubmed.ncbi.nlm.nih.gov/35001819/','NAEMSP: Optimizing Physiology During Prehospital Airway Management'],
  ['https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support/','2025 AHA Adult Basic Life Support: airway opening, adjuncts and ventilation'],
  ['https://pmc.ncbi.nlm.nih.gov/articles/PMC7493547/','Prehospital ventilation review: interpreting ETCO₂ and pulmonary blood flow'],
  ['https://www.intersurgicalinc.com/info/igel','Intersurgical: i-gel device and manufacturer resources']
];

export const aemtAirwaySections = [
  ['Decide whether the patient is moving enough air', [
    ['p','Your patient has a pulse, a respiratory rate of six, and shallow chest movement. The pulse oximeter still shows 94% on oxygen. What tells you they need help? Their rate, depth, chest movement, and declining responsiveness tell you that ventilation is inadequate. SpO₂ estimates oxygenation and can remain reassuring for a time, especially on supplemental oxygen. Start indicated ventilation support based on the assessment.'],
    ['ul',[
      ['Airway patency','Can air pass? Snoring, gurgling, and visible secretions point to different problems. Open the airway, suction as needed, and select adjuncts as indicated.'],
      ['Ventilation','Check how often and how effectively the chest moves. With assisted breaths, look for chest rise and check a reliable ETCO₂ waveform when available.'],
      ['Oxygenation and perfusion','Trend SpO₂ and assess pulse quality, blood pressure, skin signs, and mentation. Poor perfusion can affect both the capnogram and the pulse oximeter signal.']
    ]],
    ['callout','If the patient has inadequate respirations and a pulse, support ventilation promptly. If they become pulseless, use the cardiac arrest pathway. This guide’s worked case is an adult with a pulse.']
  ]],
  ['Open and position the airway', [
    ['ul',[
      ['Head tilt–chin lift.','Use when cervical spine injury is not suspected. Tilt the head and lift the bony chin to move the tongue away from the posterior pharynx. Avoid pressing into the soft tissue under the chin.'],
      ['Jaw thrust.','When cervical spine injury is suspected, trained rescuers first use a jaw thrust without head extension. Lift the mandible forward and minimize neck motion. If a jaw thrust and airway adjunct do not open the airway, use head tilt–chin lift as needed to achieve ventilation.'],
      ['Reassess position.','Listen for airflow and watch chest movement. Snoring may improve with jaw lift. Gurgling calls for evaluating and clearing fluid or secretions with suction as indicated. If breathing remains inadequate, assist ventilation.']
    ]],
    ['video',{id:'7NNe_Qje3yg',title:'Head tilt–chin lift and jaw thrust demonstration',creator:'Geeky Medics',watchFor:'Compare where the hands lift the jaw in each maneuver.'}]
  ]],
  ['Troubleshoot a BVM breath that produces little chest rise', [
    ['p','On a two-person crew, the person at the head opens the airway and uses both hands to seal the mask and lift the jaw. The second person squeezes the bag, watches the chest, and calls out what happens. This division makes the next step clearer when the chest barely moves.'],
    ['ol',[
      ['You hear air leaking at the face.','Reposition the mask, check its size, and improve the seal and jaw lift. Try another controlled breath and look at the chest.'],
      ['The seal seems good, but the bag feels hard to squeeze.','Recheck airway position, suction visible material as indicated, evaluate for obstruction, and check the valve and circuit. Consider lower-airway resistance or poor lung compliance if the airway and equipment appear patent.'],
      ['The bag squeezes easily, but little air reaches the patient.','Look for a leak, a loose connection, or an equipment fault. Verify the oxygen supply and reservoir separately. A full reservoir only tells you what is available to the bag.']
    ]],
    ['p','Use a controlled breath sufficient for visible chest rise. For an adult in respiratory arrest with a pulse, the AHA recommends a rescue-breathing rate of one breath every six seconds. Follow the applicable protocol for other circumstances, including pediatric patients and cardiac arrest. Avoid rapid or forceful bagging.'],
    ['video',{id:'3miDnZOhAjU',title:'Two-person bag-valve-mask ventilation demonstration',creator:'Medmastery',watchFor:'Watch one person hold the mask with both hands while the other delivers the breath and checks for visible chest rise.'}]
  ]],
  ['Basic adjuncts: choose an OPA or NPA', [
    ['p','An adjunct can help maintain patency while you hold the airway and deliver BVM breaths. It does not deliver breaths or protect against aspiration. Continue reassessing jaw position, mask seal, chest rise and tolerance.'],
    ['h3','Oropharyngeal airway (OPA)'],
    ['ul',[
      ['Indication and use case.','Consider an OPA for a deeply unresponsive patient without a gag reflex when the tongue contributes to upper-airway obstruction or you need help maintaining patency during BVM. Use your training and the device instructions to choose the size.'],
      ['Contraindications and limitations.','An intact gag reflex or improving responsiveness makes an OPA unsuitable. A clenched jaw or oral trauma can prevent safe insertion. Never force it. If gagging occurs, remove it promptly and reassess.']
    ]],
    ['video',{id:'cF2PZ5NpcLA',title:'Oropharyngeal airway (OPA) insertion demonstration',creator:'Geeky Medics',watchFor:'Watch how the demonstrator checks the size and positions the device. Follow age-specific insertion training in practice.'}],
    ['h3','Nasopharyngeal airway (NPA)'],
    ['ul',[
      ['Indication and use case.','Consider an NPA when upper-airway patency needs support and an OPA is poorly tolerated or access to the mouth is limited, provided the nasal route is suitable. Choose the size per device and local training, use water-soluble lubricant, and follow the floor of the nose.'],
      ['Contraindications and limitations.','Avoid the nasal route with suspected basilar skull fracture or significant facial or nasal trauma. Nasal obstruction or active bleeding can also limit use. Stop if you meet firm resistance and reassess.']
    ]],
    ['video',{id:'_hri0MCSFYM',title:'Nasopharyngeal airway (NPA) insertion demonstration',creator:'Geeky Medics',watchFor:'Watch the direction of insertion and how the device sits at the nostril.'}],
    ['h3','Case 1 · Snoring after a fall'],
    ['p','An adult is difficult to rouse after a fall, has a palpable pulse, and is snoring with shallow breaths. They gag when oral suction touches the posterior mouth. You see blood at the nose and midface swelling.'],
    ['reveal',['How do you open the airway and which adjunct would you choose?','Start with a jaw thrust because cervical injury is possible. Suction as needed and begin assisted ventilation for inadequate respirations. The gag rules out an OPA, and suspected midface trauma makes an NPA unsuitable. Use a two-person seal and jaw lift if available.']],
    ['reveal',['What if jaw thrust still fails to open the airway?','Use head tilt–chin lift as needed to achieve ventilation while minimizing motion as practical. Look for visible chest rise, adjust the mask and airway position, and escalate if you cannot ventilate effectively.']]
  ]],
  ['Read the ETCO₂ waveform before the number', [
    ['p','End-tidal CO₂ is the measured CO₂ at the end of exhalation. On a time capnogram, find the baseline during inspiration, the expiratory upstroke, the plateau, and the drop as the next inspiration starts. Read ETCO₂ at the end of the plateau, just before the drop. Match each waveform to a breath.'],
    ['p','Use the sampling setup designed for how the patient is breathing. A sampling cannula can monitor a spontaneously breathing patient. Use an appropriate in-line adapter with a BVM or an SGA when available and authorized. Try to capture a baseline without delaying ventilation. Compare the capnogram before and after interventions, and note when the sampling setup changed.'],
    ['figure',{
      file:'aemt-capnography-patterns.webp',width:1200,height:1010,
      alt:'Three simulated capnograms on a seconds and mmHg grid. The first has a clear upstroke and plateau near 40 mmHg. The second has a sloped expiratory upstroke and plateau. The third loses a previously visible waveform.',
      caption:'Simulated time capnograms. Compare waveform shape, timing, and continuity before interpreting the ETCO₂ value.'
    }],
    ['p','A value around 35–45 mmHg is a common reference in a stable adult. Interpret trends in context. The reading depends on CO₂ production, blood flow delivering it to the lungs, ventilation clearing it, and how well your equipment samples it. Low perfusion, dead space, leaks, or dilution can make ETCO₂ differ substantially from arterial CO₂.']
  ]],
  ['Turn a waveform change into a bedside check', [
    ['ul',[
      ['Repeatable waveform with a rising ETCO₂','Check actual respiratory or bagging rate, chest rise, and the circuit. Reduced effective ventilation can raise ETCO₂. Improved pulmonary blood flow can also raise it.'],
      ['Slanted expiratory upstroke or “shark fin”','Consider expiratory airflow obstruction. Check for wheeze, prolonged exhalation, and obstruction or a kink in the circuit. One waveform shape alone cannot identify the cause.'],
      ['Lower ETCO₂ with the same waveform and breath rate','Check chest rise and sampling, then compare pulse quality and pressure. A falling pressure and weaker pulses make reduced pulmonary blood flow a concern. Avoid adjusting ventilation on the basis of the value alone.'],
      ['Abrupt waveform loss after moving the patient','Check pulse and chest rise immediately. Look for displacement, a disconnected circuit, or a kinked, blocked, or detached sampling line. If ventilation is ineffective, restore it while your partner checks the equipment.']
    ]]
  ]],
  ['Supraglottic airway: plan and use the i-gel', [
    ['p','A supraglottic airway (SGA) sits above the glottis and can provide a route for ventilation. Consider an authorized SGA when optimized BVM ventilation is ineffective or cannot be sustained, or when your protocol calls for one. If BVM ventilation is effective and can be maintained, an upcoming move is a reason to plan, assign roles, and have a backup ready.'],
    ['ul',[
      ['Check patient suitability.','Confirm your protocol’s indications and contraindications, including responsiveness and airway reflexes. An intact gag reflex or inadequate mouth opening can prevent safe placement. An obstruction at or below the glottis can prevent effective ventilation through an SGA. Active regurgitation needs immediate suction and reassessment of the airway plan. The device does not reliably protect against aspiration.'],
      ['Know your device.','Select the size using its manufacturer’s chart. The i-gel has a noninflatable cuff. Follow its instructions for lubrication, insertion and depth. Do not inflate the cuff or force the device against resistance. Use the device you train on and follow its instructions.'],
      ['Set up before you interrupt ventilation.','Have suction, a working BVM, oxygen, the correct capnography adapter, and a way to secure the device ready. Tell your partner what will end the attempt and who will resume BVM support. Obey local attempt limits and request additional help as needed.']
    ]],
    ['video',{id:'Iwys9x278bk',title:'i-gel tips, tricks and troubleshooting',creator:'BCEHS Professional Practice',watchFor:'Watch how the crew prepares, seats, secures, and troubleshoots the device. Use your local protocol for when to place it and when to abandon an attempt.'}]
  ]],
  ['Confirm, secure, and recheck SGA ventilation', [
    ['ol',[
      ['Check each breath.','Connect waveform capnography using the appropriate adapter and look for a sustained, repeatable exhaled CO₂ waveform. Assess visible chest rise, bilateral air entry when assessable, and whether a large leak is present. Check oxygenation and perfusion alongside ventilation.'],
      ['Act on poor ventilation immediately.','Little chest rise, a substantial leak, or an absent waveform calls for immediate patient, airway, and circuit assessment. Follow your device and local troubleshooting steps. If you cannot promptly restore ventilation through the SGA, return to effective BVM support and escalate per protocol.'],
      ['Secure and reassess after movement.','Note device size, time, and the depth or position reference appropriate to the device. Support the circuit so it cannot pull on the airway. Recheck waveform, chest rise, and device position after a carry, turn, transfer, or unexplained clinical change.']
    ]]
  ]],
  ['Case 2 · A failing mask seal, then a lost waveform', [
    ['p','A 62-year-old is unresponsive with shallow breaths at six per minute and a palpable pulse. SpO₂ is 94% on oxygen. The first BVM breaths produce minimal chest rise and an audible leak.'],
    ['reveal',['What would you do before changing airway devices?','Open and position the airway, check for fluid or obstruction, and switch to a two-person seal and jaw lift if possible. Give a controlled breath and watch for chest rise. If effective ventilation cannot be maintained despite quick corrections, prepare an authorized SGA and keep the BVM ready.']],
    ['p','You briefly improve the seal, but it repeatedly fails. The patient meets your local SGA criteria. After placement you see chest rise, hear bilateral air entry, and have a repeatable waveform with ETCO₂ of 46 mmHg. During a stretcher transfer, the waveform goes flat and chest rise disappears.'],
    ['reveal',['What takes priority when the waveform and chest rise disappear together?','Stop the move when safe. Recheck the pulse, airway position, and circuit immediately. Have your partner look for a disconnect as you restore effective breaths. Return to BVM support if the SGA cannot quickly deliver effective ventilation. Waiting for SpO₂ to fall wastes time.']],
    ['p','You reconnect the circuit and restore chest rise and the waveform. Later, ETCO₂ falls from 40 to 26 mmHg at the same assisted rate. Chest rise is unchanged, but pulses are weaker and BP has fallen from 118/74 to 84/50.'],
    ['reveal',['What does the second ETCO₂ change make you check?','Verify ventilation and the signal. The weaker pulses and lower pressure shift attention toward worsening perfusion. Reassess for shock and coordinate support and transport under local protocol. A low ETCO₂ in this setting does not establish hyperventilation.']]
  ]],
  ['Say what changed at handoff', [
    ['p','Report the initial breathing and pulse findings, what you tried with the BVM, why you changed the airway plan, the SGA type and size, and the time and attempts. Include how you confirmed ventilation, the ETCO₂ waveform and trend, any change during movement, what restored ventilation, and current perfusion.'],
    ['callout','Lab checkpoint: Have your partner call out “pulse, chest rise, waveform” after placement and every transfer. Then introduce a hidden fault, such as a mask leak or disconnected sampling line, and have the team say what they see before naming a cause.']
  ]]
];
