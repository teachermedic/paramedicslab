// Each post can place image blocks between paragraphs or headings.
export const posts = [
  {
    slug:'10-things-to-know-about-emt-school',
    title:'10 Things to Know About EMT School',
    summary:'Ten field habits to practice in EMT school, from scene safety and assessment to the patient handoff.',
    blocks:[
      {type:'paragraph', text:'EMT school gives you a lot to learn. These ten habits give you a place to start. Practice them in lab, use them during scenarios, and pay attention to what changes as the call unfolds.'},
      {type:'heading', text:'1. Scene safety comes first'},
      {type:'paragraph', text:'Scenes are dynamic. Make sure it’s safe for you and your partner to approach, and keep checking as the call unfolds. Body substance isolation (BSI) is part of that assessment. The personal protective equipment you need may change with the situation.'},
      {type:'heading', text:'2. Form your general impression quickly'},
      {type:'paragraph', text:'Note the patient’s apparent age, chief complaint, general appearance, and level of distress. Establish urgency within seconds of making contact. You’ll get quicker at this with time and exposure.'},
      {type:'heading', text:'3. Address life threats as you find them'},
      {type:'paragraph', text:'Airway, breathing, and circulation are part of the primary assessment. Identify and address immediate threats as you find them, including life-threatening external bleeding. Then reassess to see whether what you did helped.'},
      {type:'heading', text:'4. Control severe bleeding promptly'},
      {type:'paragraph', text:'Apply direct pressure promptly. When indicated, use a tourniquet for life-threatening bleeding from an extremity or pack a suitable junctional wound according to your training and protocol. Severe bleeding is a preventable cause of death in trauma. Be aggressive. B-E aggressive.'},
      {type:'heading', text:'5. Vital signs tell the story'},
      {type:'paragraph', text:'Pulse, respirations, blood pressure, oxygen saturation (SpO₂), and skin signs each tell you something about the patient’s condition. One reading gives you a snapshot. Two points form a line. Three begin to show a trend. Reassess and compare your findings, especially when the patient’s condition changes or after an intervention.'},
      {type:'heading', text:'6. Consider spinal motion restriction when trauma is suspected'},
      {type:'paragraph', text:'An unresponsive patient can’t give you a history or participate in the exam. Look for evidence of trauma. If blunt trauma is known or suspected, limit unnecessary spinal movement as indicated by local protocol while managing the airway and breathing.'},
      {type:'heading', text:'7. Shock is inadequate tissue perfusion'},
      {type:'paragraph', text:'Whether the cause is cardiogenic, hypovolemic, distributive, or obstructive, focus on the immediate threats you can address. Give oxygen when indicated, position the patient as their condition allows, prevent heat loss, and arrange prompt transport to appropriate care. Reassess as you go.'},
      {type:'heading', text:'8. Recognize time-sensitive medical emergencies'},
      {type:'paragraph', text:'Stroke, seizures, anaphylaxis, diabetic emergencies, and cardiac arrest each have their own presentation and protocol. Learn what puts each one on your radar and which findings change what you need to do next. Recognizing a time-sensitive emergency gets the patient to the right care sooner.'},
      {type:'heading', text:'9. Quality chest compressions buy time until defibrillation'},
      {type:'paragraph', text:'Push hard and fast, allow full chest recoil, and keep interruptions short. Use the AED as soon as it’s available and deliver a shock promptly if advised. Resume compressions immediately afterward.'},
      {type:'heading', text:'10. Documentation, communication, and handoff matter'},
      {type:'paragraph', text:'A precise verbal report and an accurate patient care record help the next team continue care. Tell them what you found, what changed, what you did, and how the patient responded. Organize your thoughts and think before you speak.'}
    ],
    related:['scene-size-up','primary-assessment','emt-patient-reassessment','bleeding-and-shock','aha-bls-review'],
    refs:[
      ['https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support-','AHA 2025 Adult Basic Life Support'],
      ['https://cpr.heart.org/en/resuscitation%20science/2024%20first%20aid%20guidelines','AHA and American Red Cross 2024 First Aid Guidelines'],
      ['https://naemsp.org/wp-content/uploads/2023/10/Spinal-Motion-Restriction-in-the-Trauma-Patient-A-Joint-Position-Statement.pdf','ACS-COT, ACEP, and NAEMSP Joint Position Statement on Spinal Motion Restriction'],
      ['https://nasemso.org/wp-content/uploads/National-Model-EMS-Clinical-Guidelines_2022.pdf','NASEMSO National Model EMS Clinical Guidelines']
    ]
  },
  {
    slug:'five-minute-assessment-drill',
    title:'A Five-Minute EMT Assessment Drill',
    summary:'Practice a first impression, a change in findings, and a concise handoff with a partner.',
    blocks:[
      {type:'paragraph', text:'This short exercise gives students a chance to say what they see and defend a priority before they receive the next finding. It works with pairs, small groups, or one student talking through the call aloud.'},
      {type:'image', file:'ambulance-training.webp', alt:'Two EMS trainees reviewing a checklist beside an ambulance stretcher', caption:'Practice the drill with a partner so one person can introduce the change in findings.'},
      {type:'heading', text:'One minute for a first impression'},
      {type:'paragraph', text:'Read this prompt aloud: You are sent to a home for an adult who is short of breath. They are seated upright and pause every few words. Ask the student to give two observations, name the first thing they want to assess, and say what they need from their partner.'},
      {type:'heading', text:'Two minutes for the change'},
      {type:'paragraph', text:'Add one finding: The patient is now harder to engage and chest movement looks smaller. Ask what changed, what the student wants to reassess, and what they would say to their partner. Give them time to commit before discussing the answer.'},
      {type:'heading', text:'Two minutes for the debrief'},
      {type:'paragraph', text:'Ask which observation changed the priority, what information would change it again, and how the student would communicate the trend at handoff. Compare the initial description with the reassessment. Keep the focus on the evidence for the decision.'}
    ],
    related:['primary-assessment','emt-patient-reassessment']
  }
];
