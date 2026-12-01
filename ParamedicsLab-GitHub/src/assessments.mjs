import {tests as foundations, registry} from './content.mjs';
import {expandedTests} from './expanded-content.mjs';
import {levelCases,levelTests} from './level-content.mjs';
import {
  basicResuscitation,adultResuscitation,pediatricResuscitation,newbornResuscitation,
  emtDecisions,advancedEmtDecisions,paramedicMonitoring
} from './assessment-items.mjs';
import {validateTestLength} from './question-authoring.mjs';

const emtTopics = [
  ['scene-size-up','Scene size-up'],
  ['primary-assessment','Primary assessment'],
  ['airway-breathing','Airway and breathing'],
  ['trauma-review','Trauma'],
  ['ob-gyn-review','OB/GYN'],
  ['pediatrics-review','Pediatrics']
];
const originals = [...foundations,...expandedTests,...levelTests];
const bySlug = slug => originals.find(test=>test.slug===slug);
const refsFor = slugs => [...new Map(slugs.flatMap(slug=>bySlug(slug).refs ?? []).map(ref=>[ref[0],ref])).values()];
const questionsFor = slugs => slugs.flatMap(slug=>bySlug(slug).questions.map(question=>({...question,guide:bySlug(slug).guide})));
const emtQuestions = emtTopics.flatMap(([slug,topic])=>
  bySlug(slug).questions.map(question=>({...question,topic,guide:bySlug(slug).guide})));
const emtFieldTopics = [0,0,1,1,2,1,3,3,1,2,1,1,4,4,5,1,2,2];
const emtField = emtDecisions.map((question,index)=>{
  const [slug,topic] = emtTopics[emtFieldTopics[index]];
  return {...question,topic,guide:bySlug(slug).guide};
});
const resuscitationTracks = [
  ['bls-review',basicResuscitation],
  ['acls-review',adultResuscitation],
  ['pals-review',pediatricResuscitation],
  ['nrp-review',newbornResuscitation]
];
const advancedEmt = ['aemt-airway-review','aemt-perfusion-review'];
const paramedic = ['paramedic-capnography-review','paramedic-ecg-review'];

const domains = {
  airway:'Airway, respiration and ventilation',
  cardiac:'Cardiology and resuscitation',
  trauma:'Trauma',
  medical:'Medical, obstetrics and gynecology',
  operations:'EMS operations',
  judgment:'Clinical judgment'
};
const tagged = (topic,questions,guide) => questions.map(question=>({...question,topic,guide:guide??question.guide}));
const caseItems = (topic,slugs) => slugs.flatMap(slug=>{
  const item = levelCases.find(candidate=>candidate.slug===slug);
  return item.stages.map(([stage,context,prompt,choices,correct,rationale])=>({
    stage,context,prompt,choices,correct,rationale,guide:item.guide,topic
  }));
});
const mixedReview = (levelId,title,airway,cardiac,cases,refs) => ({
  slug:levelId+'-mixed-practice-test',
  title,
  category:'Mixed review',
  icon:'clipboard',
  levelIds:[levelId],
  guide:airway[0].guide,
  timedMinutes:55,
  topicResults:true,
  subjects:Object.values(domains),
  intro:'Work through 36 questions that span six National Registry content areas, including two cases that unfold one finding at a time. Choose immediate explanations or a timed attempt.',
  metaDescription:'Practice '+title.replace(' Mixed Practice Test','')+' decisions across six exam content areas with 36 questions, timed review, unfolding cases, and answer explanations.',
  preview:airway[0],
  refs:[[registry,'National Registry examination content'],...refs],
  questions:[
    ...tagged(domains.airway,airway.slice(1,7)),
    ...tagged(domains.cardiac,cardiac.slice(0,6)),
    ...tagged(domains.trauma,questionsFor(['trauma-review'])),
    ...tagged(domains.medical,questionsFor(['ob-gyn-review','pediatrics-review']).filter((_,index)=>index<3 || (index>=6 && index<9))),
    ...tagged(domains.operations,questionsFor(['scene-size-up']).slice(0,6)),
    ...caseItems(domains.judgment,cases)
  ]
});
const aemtAirwayItems = [
  ...questionsFor(['aemt-airway-review']),
  ...tagged(domains.airway,advancedEmtDecisions.slice(0,3),'aemt-airway-and-ventilation')
];
const paramedicAirwayItems = [
  ...questionsFor(['paramedic-capnography-review']),
  ...tagged(domains.airway,paramedicMonitoring.slice(0,3),'paramedic-waveform-capnography')
];

export const assessments = [
  {
    slug:'emt-practice-test',
    title:'EMT Practice Test',
    searchTitle:'60-Question EMT Practice Test',
    metaDescription:'Practice 60 EMT questions in timed or review mode. Get answer explanations, see your scores by topic, and find study guides for what you missed.',
    subjects:emtTopics.map(([,label])=>label),
    preview:bySlug('bls-review').questions[0],
    category:'Mixed review',
    icon:'clipboard',
    guide:'primary-assessment',
    timedMinutes:80,
    topicResults:true,
    coverage:['trauma','ob-gyn','pediatrics'],
    intro:'Work through 60 questions on scene safety, primary assessment, breathing, trauma, OB/GYN, and pediatrics. Review explanations or take a timed attempt with a subject breakdown.',
    refs:[[registry,'National Registry examination content'],...refsFor(emtTopics.map(([slug])=>slug))],
    questions:[...emtQuestions,...emtField]
  },
  {
    slug:'aemt-practice-test',
    title:'Advanced EMT Airway and Perfusion Practice Test',
    category:'Advanced EMT decision-making',
    icon:'lungs',
    guide:'aemt-airway-and-ventilation',
    levelIds:['aemt'],
    timedMinutes:45,
    intro:'Make 30 Advanced EMT decisions about assisted ventilation, airway escalation, circulation, vascular access, and the response to treatment.',
    refs:refsFor(advancedEmt),
    questions:[...questionsFor(advancedEmt),...advancedEmtDecisions.map((question,index)=>({...question,guide:index<8?'aemt-airway-and-ventilation':'bleeding-and-shock'}))]
  },
  {
    slug:'paramedic-practice-test',
    title:'Paramedic Capnography and ECG Practice Test',
    category:'Paramedic monitoring',
    icon:'pulse',
    guide:'paramedic-waveform-capnography',
    levelIds:['paramedic'],
    timedMinutes:45,
    intro:'Make 30 Paramedic decisions about capnography, changes in perfusion, serial ECGs, and communicating time-sensitive findings.',
    refs:refsFor(paramedic),
    questions:[...questionsFor(paramedic),...paramedicMonitoring.map((question,index)=>({...question,guide:index<10?'paramedic-waveform-capnography':'paramedic-serial-12-lead-ecg'}))]
  },
  mixedReview('aemt','Advanced EMT Mixed Practice Test',aemtAirwayItems,
    tagged(domains.cardiac,basicResuscitation,'aha-bls-review'),
    ['aemt-breathing-support','aemt-worsening-perfusion'],
    refsFor([...advancedEmt,'bls-review','trauma-review','ob-gyn-review','pediatrics-review'])),
  mixedReview('paramedic','Paramedic Mixed Practice Test',paramedicAirwayItems,
    tagged(domains.cardiac,adultResuscitation,'aha-acls-review'),
    ['paramedic-changing-capnography','paramedic-evolving-chest-discomfort'],
    refsFor([...paramedic,'acls-review','trauma-review','ob-gyn-review','pediatrics-review'])),
  ...resuscitationTracks.map(([slug,questions])=>{
    const test=bySlug(slug);
    return {...test,title:test.title.replace('Practice Questions','Practice Test'),timedMinutes:45,
      questions:[...test.questions,...questions]};
  })
];

for(const assessment of assessments){
  validateTestLength(assessment.questions.length);
  if(new Set(assessment.questions.map(({prompt})=>prompt.trim().toLowerCase())).size!==assessment.questions.length){
    throw new Error('Repeated question in '+assessment.slug);
  }
}

export const assessmentAliases = new Map([
  ...emtTopics.map(([slug])=>[slug,'emt-practice-test']),
  ['emt-mixed-review','emt-practice-test'],
  ...advancedEmt.map(slug=>[slug,'aemt-practice-test']),
  ...paramedic.map(slug=>[slug,'paramedic-practice-test'])
]);
