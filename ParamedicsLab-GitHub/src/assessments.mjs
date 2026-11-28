import {tests as foundations, registry} from './content.mjs';
import {expandedTests} from './expanded-content.mjs';
import {levelTests} from './level-content.mjs';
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

export const assessments = [
  {
    slug:'emt-practice-test',
    title:'EMT Practice Test',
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
    questions:[...questionsFor(advancedEmt),...advancedEmtDecisions.map((question,index)=>({...question,guide:index<8?'aemt-airway-and-ventilation':'aemt-perfusion-and-vascular-access'}))]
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
