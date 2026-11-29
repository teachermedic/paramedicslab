export const oxygenationVentilationGuide = {
  slug:'oxygenation-vs-ventilation',
  title:'Oxygenation vs. Ventilation',
  subtitle:'Tell whether the problem is getting oxygen into blood, moving air, or matching air with blood flow. Then choose and reassess airway support.',
  category:'Airway & Breathing', icon:'lungs', time:'14 min read',
  practice:'airway-breathing', scenario:'shortness-of-breath',
  sections:[
    ['Start with two separate questions', [
      ['p','You put oxygen on a drowsy patient. The saturation climbs to 98%, but their breaths are getting smaller. Would you call that improvement? The number tells you about oxygenation at that moment. The shrinking breaths tell you to assess ventilation now.'],
      ['ul',[
        ['Oxygenation','How well is oxygen getting into the blood? Pulse oximetry estimates the percentage of hemoglobin carrying oxygen. Use it alongside the exam and verify the signal when the reading and patient disagree.'],
        ['Ventilation','How much air is getting into and out of the gas-exchanging parts of the lungs? Assess rate, depth, chest rise, effort, air entry, and alertness. Use a reliable waveform capnogram when available. An apparently normal rate can accompany inadequate tidal volume.'],
        ['Perfusion','Is there enough blood flow to pick up oxygen, deliver it to tissues, and carry CO₂ back to the lungs? Check pulses, blood pressure, skin findings, and mental status. A normal saturation can coexist with poor oxygen delivery in shock.']
      ]],
      ['callout','Check airway patency, ventilation, oxygenation, and perfusion separately. A patient can have a problem in several of those areas at the same time.']
    ]],
    ['Understand what SpO₂ can tell you', [
      ['p','Pulse oximetry can help you follow oxygenation over time. It gives you no direct measure of tidal volume or arterial CO₂. Supplemental oxygen can maintain SpO₂ while hypoventilation worsens. Weak pulses, motion, a cold extremity, skin pigmentation, and other factors can affect accuracy. Compare the displayed pulse with the patient’s pulse and look for a credible signal.'],
      ['p','When breathing is inadequate, use the primary assessment to identify an open-airway problem, an air-movement problem, or both. Open the airway, clear obstructing secretions as indicated, and assist ventilation when needed. If breathing is effective and oxygenation is inadequate, address oxygenation under the applicable protocol and reassess the trend.']
    ]],
    ['Read the patient before reaching for another device', [
      ['p','Look at the patient’s position and responsiveness. Listen for snoring, gurgling, stridor, or wheeze. Compare the sound with chest rise and air entry. Snoring can suggest soft-tissue obstruction. Gurgling can point to fluid in the airway. Wheeze can accompany narrowed lower airways. A quiet patient with shrinking chest movement can be deteriorating.'],
      ['p','Here’s why shallow, fast breaths can fool you. In a simplified example with 150 mL of dead space, 12 breaths per minute at 500 mL each deliver about 4.2 L/min of fresh air to the alveoli. At 24 breaths per minute and 250 mL per breath, the total volume moved is still 6 L/min, but only about 2.4 L/min reaches the alveoli as fresh air. These are teaching values. Use the exam and capnogram to assess your patient.'],
      ['p','With bag-valve-mask ventilation, look for visible chest rise and reassess after each adjustment. Use a two-person technique when feasible. One person holds the airway position and mask seal while the other squeezes the bag and watches the chest. If rise is poor, check position, seal, suction needs, obstruction, and equipment connections before assuming the patient needs a different airway.']
    ]],
    ['Choose an OPA or NPA for the problem you can fix', [
      ['p','Simple adjuncts help keep the upper airway open. The patient’s own breathing or the bag provides ventilation. If the tongue is obstructing the airway, an adjunct can help. If the mask is leaking or the patient is apneic, you still have those problems to solve.'],
      ['ul',[
        ['Oropharyngeal airway (OPA)','Consider it in an unresponsive patient without a gag reflex. Size it using your training and device instructions. If the patient starts gagging, remove it and reassess. Incorrect sizing or placement can worsen obstruction. Oral trauma or limited mouth opening can make it impractical.'],
        ['Nasopharyngeal airway (NPA)','Consider it when an OPA is poorly tolerated or the mouth cannot open adequately, provided the nasal route is suitable. Avoid it with suspected basilar skull fracture and check local restrictions for significant facial or nasal trauma. Use the correct size and water-soluble lubricant. If you meet resistance, stop and reassess rather than forcing it.'],
        ['Reassess after placement','Check air movement, chest rise, and tolerance. Keep suction available. A better airway sound is useful only if it comes with better air movement.']
      ]]
    ]],
    ['Use a supraglottic airway such as the i-gel', [
      ['p','A supraglottic airway (SGA) sits above the vocal cords. The i-gel uses a shaped, noninflatable seal. Use the manufacturer’s size chart and instructions for the device your service carries. Consider an authorized SGA when basic ventilation cannot be maintained, or when indicated by protocol. An SGA offers limited protection against aspiration.'],
      ['p','Prepare suction, waveform capnography, and a BVM backup before interrupting ventilation. After placement, check for chest rise, bilateral air entry as assessable, major leaks, and a sustained exhaled CO₂ waveform. Secure the device and recheck after transfers. If effective ventilation cannot be restored promptly through the SGA, return to effective BVM support and follow the airway rescue plan.'],
      ['p','In lab, have one person call out the findings that confirm ventilation while a partner watches the circuit. Then move the manikin and check again. Practice saying what would make you stop troubleshooting the device and switch to backup ventilation.']
    ]],
    ['Endotracheal intubation: confirm location and keep checking', [
      ['p','An endotracheal tube passes through the vocal cords into the trachea. A cuffed tube can support positive-pressure ventilation and improve the seal. It reduces some aspiration risk after correct placement, and aspiration can still occur. Intubation is an advanced skill for authorized clinicians with a rescue plan, training, and monitoring. Preparation includes managing oxygenation and perfusion and planning how to resume ventilation if an attempt fails.'],
      ['p','Confirm tracheal placement with sustained waveform capnography alongside clinical assessment. A transient CO₂ signal, fogging, or apparent chest rise cannot establish correct location. If sustained exhaled CO₂ is absent, treat placement as unconfirmed, rapidly check the equipment and reversible causes, and act under the airway rescue protocol. Re-establish effective ventilation promptly when placement cannot be confirmed.'],
      ['p','A sustained waveform supports tracheal placement. Also check bilateral ventilation and the tube depth reference, because a tube can be in the trachea and still be too deep. Document the depth, secure the tube, and reassess after movement or any waveform change.']
    ]],
    ['Interpret end-tidal CO₂ in context', [
      ['p','End-tidal CO₂ (ETCO₂) is the CO₂ measured near the end of exhalation. With waveform capnography, find the expiratory rise and plateau, then read the value just before the waveform falls with inspiration. Match the waveform to the breaths you see. The number reflects CO₂ production, blood flow carrying it to the lungs, ventilation, and the quality of sampling.'],
      ['figure',{
        file:'aemt-capnography-patterns.webp', width:1200, height:1010,
        alt:'Three simulated capnograms showing a regular plateau, a sloping expiratory upstroke, and abrupt waveform loss during a transfer.',
        caption:'Simulated capnograms. Compare shape and breath timing, then check the patient and equipment before interpreting a change in the number.'
      }],
      ['ul',[
        ['Rising ETCO₂ with shallow, slowing breaths','Check whether effective ventilation is falling. Also consider changes in perfusion, metabolism, or sampling.'],
        ['Falling ETCO₂ despite unchanged assisted breaths','Verify chest rise, actual breath rate, and the circuit. Compare pulse quality and pressure. Falling pulmonary blood flow can lower measured ETCO₂.'],
        ['Waveform disappears after movement','Check the patient, chest rise, airway position, bag or ventilator connection, and sampling line immediately. If ventilation is ineffective, restore it while your partner checks the circuit.']
      ]],
      ['p','ETCO₂ can differ from arterial CO₂, especially with poor perfusion or increased dead space. Use the waveform and trend to guide reassessment alongside your exam.']
    ]],
    ['V/Q mismatch: air and blood have to meet', [
      ['p','V is alveolar ventilation. Q is pulmonary perfusion. Think about a single patch of lung. How much fresh air reaches it? How much blood flows past it? Even if the chest is moving, the matching can be poor in individual lung regions.'],
      ['ul',[
        ['Low V/Q','Blood flow exceeds the ventilation available to that region. In pneumonia or pulmonary edema, affected units may receive less air while blood keeps passing them. If ventilation falls to zero and perfusion continues, the extreme is a shunt.'],
        ['High V/Q','There is relatively more ventilation than blood flow. A pulmonary embolism can reduce flow to a ventilated region. If perfusion falls to zero while ventilation continues, that unit contributes to alveolar dead space. Pulmonary embolism can also cause low V/Q elsewhere through redistribution of blood flow.'],
        ['What you notice in the field','A patient can have good chest rise and remain hypoxemic when regional gas exchange is impaired. Supplemental oxygen often helps low V/Q, while a large true shunt may respond less. A single SpO₂ or ETCO₂ value gives no direct measurement of V/Q and cannot establish the cause.']
      ]]
    ]],
    ['Work through three calls', [
      ['reveal',['SpO₂ is 98% on oxygen. The patient is drowsier and chest rise is getting smaller. What matters now?','Recheck airway patency, rate, and depth immediately. Assist ventilation if inadequate and follow chest rise, clinical response, and capnography when available. The saturation can stay high while CO₂ clearance worsens.']],
      ['reveal',['After an i-gel placement, the waveform was steady. During a carry it disappears, and so does chest rise. What do you do first?','Pause the move if safe. Check the patient, device position, and connections. Restore effective ventilation immediately and use the BVM backup if ventilation through the SGA cannot be restored promptly.']],
      ['reveal',['A patient with suspected pneumonia is breathing quickly with visible chest rise but remains hypoxemic. How could V/Q explain it?','Some perfused units may be poorly ventilated or shunting. Reassess oxygen delivery, work of breathing, mentation, and perfusion. Watch for fatigue and increasing need for support. Chest rise alone tells you little about how well each region exchanges gas.']]
    ]]
  ],
  refs:[
    ['https://www.fda.gov/medical-devices/products-and-medical-procedures/pulse-oximeters','FDA: pulse oximeter limitations'],
    ['https://www.merckmanuals.com/en-ca/professional/critical-care-medicine/how-to-do-basic-airway-procedures/how-to-insert-an-oropharyngeal-airway','Merck Manual: oropharyngeal airway'],
    ['https://www.merckmanuals.com/professional/critical-care-medicine/how-to-do-basic-airway-procedures/how-to-insert-a-nasopharyngeal-airway','Merck Manual: nasopharyngeal airway'],
    ['https://pubmed.ncbi.nlm.nih.gov/35001826/','NAEMSP: prehospital manual ventilation'],
    ['https://pubmed.ncbi.nlm.nih.gov/35001830/','NAEMSP: prehospital supraglottic airways'],
    ['https://www.intersurgicalinc.com/info/igel','Intersurgical: i-gel device information'],
    ['https://pubmed.ncbi.nlm.nih.gov/35001819/','NAEMSP: optimizing physiology during prehospital airway management'],
    ['https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support','AHA: adult advanced life support and airway confirmation'],
    ['https://pmc.ncbi.nlm.nih.gov/articles/PMC9804892/','PUMA consensus guideline: preventing unrecognized esophageal intubation'],
    ['https://pmc.ncbi.nlm.nih.gov/articles/PMC5234199/','Mechanisms of hypoxemia: V/Q mismatch, shunt, and dead space']
  ]
};
