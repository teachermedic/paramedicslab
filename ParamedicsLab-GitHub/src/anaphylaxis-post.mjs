import {anaphylaxisTranscript} from './anaphylaxis-transcript.mjs';

export const anaphylaxisPost = {
  slug: 'anaphylaxis-emt-mini-lecture',
  categories: ['medical-emergencies'],
  title: 'Anaphylaxis and EMS: Recognition, Shock, and Epinephrine',
  summary: 'Review anaphylaxis in EMS with two lectures, an illustrated worksheet, syringe practice, a patient case and a self-assessment.',
  showSummary: false,
  module: {
    version:1,
    intro:'Where did the volume go?',
    hook:'Two people have been stung. One has a painful, swollen hand. The other feels faint. How could blood pressure fall without bleeding?',
    answer:'Blood vessels dilate and fluid can move out of the circulation. Both changes can reduce venous return.',
    steps:[
      ['A 34-year-old woman at a restaurant says, “Something’s wrong with my throat.” Her friend thinks she’s panicking.','What will you assess first, and why?'],
      ['She speaks in short phrases. Her voice is hoarse. You hear wheezing. Her pulse is rapid and weak. BP 88/54. No visible hives. She ate dessert minutes ago and has a known nut allergy.','What is your working impression? What will you do immediately?'],
      ['After initial treatment her voice improves, but she is still lightheaded and her pulse remains weak.','Which findings will you reassess? What would change your plan?'],
      ['Paramedic extension — En route, she has received two appropriate IM doses of epinephrine at protocol intervals. Her voice is clearer, but she is becoming confused. BP 78/46, pulse 132 and weak.','What has improved? What has deteriorated? Assign your partner a task and state what you will request from medical control.'],
      ['Debrief — The friend’s explanation could distract you from airway and circulatory compromise. A rash is not required. Prioritize prompt IM epinephrine for suspected anaphylaxis within scope and protocol, support airway and breathing, request appropriate help and arrange urgent transport. A stronger voice alone does not establish recovery. Reassess ventilation, mental status, pulse and blood pressure. Persistent shock after two appropriate IM doses raises concern for refractory anaphylaxis. Have a partner reassess airway and ventilation while you verify treatment times, monitor circulation and give isotonic crystalloid per protocol. Request additional critical care support early and discuss authorized escalation with medical control during urgent transport.']
    ],
    questions:[
      {prompt:'Why can blood pressure fall without bleeding?',options:['Vasodilation and fluid leaving the circulation','An increase in circulating volume'],correct:0,why:'Dilation and capillary leakage can reduce venous return.',review:'learn'},
      {prompt:'After a known allergen exposure, a patient develops hoarseness and hypotension without a rash. What takes priority?',options:['Wait for skin changes','Treat suspected anaphylaxis promptly per protocol'],correct:1,why:'Airway and circulation findings can occur without hives.',review:'apply'},
      {prompt:'A simulated order specifies 0.3 mg at 1 mg/mL. Which volume matches?',options:['0.03 mL','0.30 mL'],correct:1,why:'Divide dose by concentration. Check units and the decimal.',review:'practice'},
      {prompt:'Paramedic reasoning — Wheezing improves after epinephrine, but the patient becomes confused and BP drops. Which finding best describes the response?',options:['The lungs sound better, so perfusion has recovered','The blood pressure change can wait until arrival','Airflow may have improved while shock worsened'],correct:2,why:'Assess ventilation and circulation separately. A falling pressure with altered mentation demands immediate reassessment.',review:'apply'},
      {prompt:'Paramedic reasoning — Why can a patient with anaphylactic shock need crystalloid as well as epinephrine?',options:['Fluid directly reverses bronchospasm','Leakage reduces circulating volume while vasodilation increases vascular capacity','Fluid prevents recurrent reactions'],correct:1,why:'Crystalloid supports venous return. Epinephrine remains first-line treatment.',review:'learn'}
    ]
  },
  blocks: [
    {stage:'practice',type:'heading',text:'Draw a Dose'},
    {stage:'practice',type:'paragraph',text:'For this simulation, the IM order is 0.3 mg and the vial contains 1 mg/mL. Predict the volume before trying the syringe. Follow local protocols and scope of practice in the field.'},
    {stage:'apply',type:'heading',text:'Table seven — fictional case'},
    {stage:'evaluate',type:'heading',text:'How sure are you?'},
    {stage:'watch',type:'heading', text:'Anaphylaxis Video, Part 1'},
    {stage:'watch',type:'paragraph',text:'Which findings would make you look beyond a local reaction?'},
    {stage:'watch',type:'video', id:'VuoulC3pYZI', title:'Now What? — Anaphylaxis, Part 1'},
    {stage:'watch',type:'heading', text:'Anaphylaxis Video, Part 2'},
    {stage:'watch',type:'paragraph',text:'Explain the difference between the dose ordered and the concentration on the label.'},
    {stage:'watch',type:'video', id:'vu8YM_XftKY', title:'Anaphylaxis, Part 2'},
    {type:'paragraph', text:'Anaphylaxis is a scary, life-threatening emergency that calls for a quick assessment and early decisions. The lecture walks through what happens to the airways and circulation, which findings to look for, and how to distinguish epinephrine dose from concentration.'},
    {stage:'watch',type:'heading', text:'Listen to the mini-lecture'},
    {stage:'watch',type:'audio', file:'anaphylaxis-emt-lecture.mp3', label:'Anaphylaxis EMT mini-lecture'},
    {stage:'watch',type:'transcript', sections:anaphylaxisTranscript},
    {type:'heading', text:'Start with the four types of shock'},
    {type:'list', items:[
      'Hypovolemic shock: Circulating volume falls because of hemorrhage or nonhemorrhagic fluid loss.',
      'Cardiogenic shock: The heart cannot pump effectively enough to maintain perfusion.',
      'Obstructive shock: A physical obstruction limits blood flow through the circulation.',
      'Distributive shock: Blood vessels dilate and blood flow is poorly distributed. In anaphylaxis, fluid can also leak out of the bloodstream.'
    ]},
    {type:'paragraph', text:'In compensated shock, the body can temporarily preserve blood pressure even as perfusion worsens. In decompensated shock, those responses can no longer sustain adequate perfusion and blood pressure may fall. Follow changes in mental status, pulse, and respiratory effort alongside blood pressure.'},
    {type:'heading', text:'Follow the allergic response'},
    {type:'paragraph', text:'Mast cells and basophils can release mediators such as histamine and leukotrienes during an allergic response. Those mediators help explain several findings at once. Leaky capillaries contribute to swelling and loss of circulating volume. Vasodilation can lower blood pressure. Bronchoconstriction can produce wheezing, while swelling higher in the airway can change the voice or cause stridor.'},
    {type:'paragraph', text:'Ask about recent foods such as peanuts or shellfish, medications such as antibiotics or NSAIDs, insect stings, latex, and exposures such as radiographic contrast. The lecture also discusses plants and seasonal allergies in Tennessee. Focus your history on what the patient encountered and how quickly their symptoms followed.'},
    {type:'heading', text:'Recognize anaphylaxis during the assessment'},
    {type:'list', items:[
      'Airway and breathing: Look for swelling of the lips or tongue, hoarseness, stridor, wheezing, tachypnea, and accessory muscle use. In a young child, head bobbing can signal increased work of breathing.',
      'Circulation: Look for tachycardia, weak pulses, hypotension, or a change in responsiveness.',
      'Skin: Look for flushing, rash, and raised wheals (urticaria or hives). Anaphylaxis can occur without skin findings.',
      'GI: Ask about nausea, vomiting, abdominal cramps, or diarrhea and interpret them alongside the exposure and other findings.'
    ]},
    {type:'paragraph', text:'Compare two patients after a likely allergen exposure. One has localized itching and is speaking comfortably. The other develops a hoarse voice, labored breathing, and lightheadedness. The second patient’s airway and circulation findings make this time-critical even if the skin looks normal. Use your primary assessment to recognize the threat and reassess as you provide care.'},
    {type:'heading', text:'Epinephrine: separate the dose from the concentration'},
    {type:'paragraph', text:'Intramuscular epinephrine is the first-line treatment for anaphylaxis. In EMS, check the indication, device or concentration, dose, and route against your local protocol and scope of practice.'},
    {type:'list', items:[
      'EpiPen delivers 0.3 mg and is labeled for patients weighing 30 kg or more.',
      'EpiPen Jr delivers 0.15 mg and is labeled for patients weighing 15 kg to less than 30 kg. For patients below 15 kg, follow your protocol and the labeling of the device available to you.',
      'The older labels 1:1,000 and 1:10,000 mean 1 mg/mL and 0.1 mg/mL, respectively. The first is ten times as concentrated. Read the concentration in mg/mL and confirm the intended route before preparing or administering a dose.'
    ]},
    {type:'heading',text:'Paramedic reasoning — A clearer voice and a weaker pulse'},
    {type:'paragraph',text:'Your partner says, “She sounds better.” Ask what got better. Her voice tells you something about the upper airway. Air movement and work of breathing tell you more about ventilation. Neither tells you whether she is adequately perfusing her brain.'},
    {type:'paragraph',text:'Think about the trip back to the heart. Vasodilation increases vascular capacity while capillary leak moves fluid into the tissues. Less blood returns to the heart, so stroke volume can fall despite a fast pulse. Epinephrine supports vascular tone and cardiac function and relaxes bronchial smooth muscle. In shock, establish access and give isotonic crystalloid per protocol without delaying IM epinephrine. Recheck mentation, pulse quality, blood pressure and lung findings after each intervention.'},
    {type:'reveal',prompt:'When should the crew escalate for refractory anaphylaxis?',answer:'Resuscitation Council UK uses persistent respiratory or cardiovascular compromise after two appropriate IM doses as a warning for refractory anaphylaxis. Call for advanced support early. Continue IM treatment as indicated by your EMS protocol. An IV epinephrine infusion requires specific authorization, a trained team, controlled delivery and close ECG, oxygen saturation and blood pressure monitoring. Never push the IM preparation IV. Follow local medical direction.'},
    {stage:'watch',type:'reveal',prompt:'Paramedic viewing question — What would you trend separately?',answer:'Compare voice and airway sounds with air movement and effort. Then compare pulse quality, mental status and serial pressures. Be ready to describe improvement in one system and deterioration in another.'},
    {stage:'practice',type:'syringePractice',exercise:'epinephrine'},
    {stage:'practice',type:'heading',text:'Paramedic safety check'},
    {stage:'practice',type:'reveal',prompt:'Your partner reads back “0.3” without units. The kit holds two epinephrine concentrations. What needs to be said aloud?',answer:'Stop and verify the indication, order, route, concentration and units together. For this simulated order, read back “Epinephrine 0.3 milligrams IM, using 1 milligram per milliliter, drawing 0.30 milliliters.” Check the label and syringe together before proceeding.'},
    {type:'link', href:'/posts/ems-medication-math/', label:'Practice converting doses and concentrations to mL'},
    {type:'heading', text:'Review the graphic and test your reasoning'},
    {type:'paragraph', text:'When reading the graphic, treat the handwritten 0.3 mg and 0.15 mg amounts as examples of fixed auto-injector doses. Use the weight ranges and protocol notes above to interpret them.'},
    {type:'image', file:'anaphylaxis-study-graphic.webp', alt:'Hand-drawn anaphylaxis study graphic showing capillary leak and falling blood pressure, upper-airway swelling and stridor, lower-airway wheezing, and hives. Epinephrine labels are explained in the text above.', width:889, height:1150},
    {type:'download', file:'anaphylaxis-emt-handout.pdf', label:'Download the illustrated handout and worksheet (PDF)'},
    {type:'list', ordered:true, items:[
      'How can you distinguish a mild allergic reaction from anaphylaxis during your initial assessment?',
      'Why is epinephrine the first-line treatment for anaphylaxis?',
      'What changes in airway, breathing, or circulation would make you most concerned?',
      'How would you explain to the patient or family why transport matters even after symptoms improve?',
      'What would you reassess if symptoms return after the first auto-injector dose, and what does your local protocol say to do next?'
    ]}
  ],
  related: ['primary-assessment','oxygenation-vs-ventilation','emt-patient-reassessment'],
  refs: [
    ['https://www.resus.org.uk/sites/default/files/2021-05/Emergency%20Treatment%20of%20Anaphylaxis%20May%202021_0.pdf','Resuscitation Council UK — Emergency treatment of anaphylaxis, section 6'], 
    ['https://nasemso.org/wp-content/uploads/National-Model-EMS-Clinical-Guidelines_2022.pdf','NASEMSO National Model EMS Clinical Guidelines'],
    ['https://www.worldallergyorganizationjournal.org/article/S1939-4551%2820%2930375-6/fulltext','World Allergy Organization Anaphylaxis Guidance'],
    ['https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019430s120lbl.pdf','FDA prescribing information for EpiPen and EpiPen Jr']
  ]
};
