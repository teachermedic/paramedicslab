// Each post can place image blocks between paragraphs or headings.
export const posts = [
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
