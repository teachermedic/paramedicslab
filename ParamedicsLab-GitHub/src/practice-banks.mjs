import {readFile,readdir,mkdir,copyFile,lstat} from 'node:fs/promises';
import {levelLabels as labels,validateBank,bankMediaFiles,maxMediaBytes,validateTestLength} from './question-authoring.mjs';
import {renderBankQuestions} from './bank-markup.mjs';

const data = JSON.parse(await readFile(new URL('./practice-banks.json',import.meta.url),'utf8'));
const ems = ['https://nasemso.org/wp-content/uploads/National-Model-EMS-Clinical-Guidelines_2022.pdf','NASEMSO National Model EMS Clinical Guidelines'];
const scope = ['https://www.nremt.org/getmedia/d82edd97-1425-423f-954c-fdd63cf1daa3/National_EMS_Scope_of_Practice_Model_2019_Change_Notices_1_and-_2_August_2021','National EMS Scope of Practice Model with change notices'];
const bls = ['https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-basic-life-support/','AHA/AAP 2025 Pediatric Basic Life Support'];
const pals = ['https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-advanced-life-support/','AHA/AAP 2025 Pediatric Advanced Life Support'];
const obstetric = ['https://www.cdc.gov/hearher/maternal-warning-signs/index.html','CDC Urgent Maternal Warning Signs'];
const hemorrhage = ['https://www.merckmanuals.com/professional/gynecology-and-obstetrics/intrapartum-complications/postpartum-hemorrhage','Merck Manual Professional · Postpartum hemorrhage'];
const neonatal = ['https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/neonatal-resuscitation/','AHA/AAP 2025 Neonatal Resuscitation'];

export const banksURL = '/practice-tests/question-banks/';
const banks = [
  ['ems-foundations','EMS Foundations','emt','Review EMS systems, communications, crew safety, and medical oversight.','scene-size-up',[scope]],
  ['medical-terminology','Medical Terminology','emt','Type the medical term from its definition. Use the flashcards to review unfamiliar word parts.','',[scope]],
  ['medical-emergencies','Medical Emergencies','emt','Work through recognition and early decisions for medical complaints.','primary-assessment',[ems]],
  ['trauma-and-environment','Trauma and Environmental Emergencies','emt','Review injury recognition, bleeding, heat illness, and selected trauma physiology.','trauma-primary-survey',[ems]],
  ['obstetric-emergencies','Obstetric and Gynecologic Emergencies','emt','Recognize time-sensitive presentations, prepare for delivery, and reassess after birth.','pregnancy-gynecologic-emergencies',[ems,obstetric,hemorrhage]],
  ['pediatric-emergencies','Pediatric Emergencies','emt','Practice the pediatric assessment triangle, BLS, and recognition of deterioration.','pediatric-assessment-triangle',[ems,bls,['https://www.poison.org/battery/guideline','National Capital Poison Center · Button battery ingestion guideline']]],
  ['newborn-resuscitation','Neonatal Resuscitation','emt','Review care at birth, effective ventilation, and when the team adds compressions.','neonatal-resuscitation-review',[neonatal]],
  ['advanced-emt-physiology','Advanced EMT Physiology','aemt','Connect ventilation, shock, and acid–base physiology to assessment findings.','aemt-perfusion-and-vascular-access',[scope,ems]],
  ['paramedic-medical-reasoning','Paramedic Medical Reasoning','paramedic','Interpret complex respiratory, cardiovascular, neurologic, and metabolic findings.','paramedic-waveform-capnography',[ems,pals]],
  ['paramedic-obstetrics','Paramedic Obstetric Emergencies','paramedic','Explain decisions in severe hypertension, eclampsia, hemorrhage, and complicated delivery.','pregnancy-gynecologic-emergencies',[ems,obstetric,hemorrhage]]
].map(([slug,title,level,description,guide,refs])=>({slug,title,level,description,guide,refs,questions:data[slug] ?? []}));
const authorDirectory = new URL('./question-banks/',import.meta.url);
for(const file of (await readdir(authorDirectory)).filter(name=>name.endsWith('.json')).sort()){
  try {
    const bank = validateBank(JSON.parse(await readFile(new URL(encodeURIComponent(file),authorDirectory),'utf8')));
    validateTestLength(bank.questions.length);
    if(file!==bank.slug+'.json') throw new Error('The filename must match the bank URL name.');
    if(banks.some(item=>item.slug===bank.slug)) throw new Error('This URL name is already in use.');
    banks.push({...bank,refs:[]});
  }catch(error){
    throw new Error('Question bank '+file+'. '+error.message,{cause:error});
  }
}
const bankURL = slug => banksURL+slug+'/';
async function copyBankMedia(bank){
  const files = bankMediaFiles(bank);
  if(!files.length) return;
  const directory = 'dist/assets/question-banks/'+bank.slug+'/';
  await mkdir(directory,{recursive:true});
  for(const file of files){
    const localFile = new URL(bank.slug+'/'+encodeURIComponent(file),authorDirectory);
    const info = await lstat(localFile).catch(error=>{
      if(error.code==='ENOENT') throw new Error('Question bank '+bank.slug+' is missing media file '+file+' in src/question-banks/'+bank.slug+'/');
      throw error;
    });
    if(!info.isFile() || info.size===0 || info.size>maxMediaBytes){
      throw new Error('Question bank '+bank.slug+' requires a nonempty media file up to 25 MiB for '+file+'.');
    }
    await copyFile(localFile,directory+file);
  }
}
export const bankSearch = [
  {url:banksURL,title:'EMS Question Banks',category:'Practice tests',description:'Browse practice questions by study level and subject.',type:'Practice collection'},
  ...banks.map(bank=>({url:bankURL(bank.slug),title:bank.title+' Question Bank',category:labels[bank.level],description:bank.description,type:'Question bank',keywords:bank.level}))
];

export async function buildPracticeBanks({page, heading, breadcrumb, escape, sources}){
  const cards = level => '<div class="resource-grid">'+banks.filter(bank=>bank.level===level).map(bank=>
    '<a class="resource-card" href="'+bankURL(bank.slug)+'"><span class="tag">'+bank.questions.length+' questions</span><h3>'+escape(bank.title)+'</h3><p>'+escape(bank.description)+'</p></a>').join('')+'</div>';
  const subtitles={emt:'EMT and shared foundations',aemt:'Advanced EMT',paramedic:'Paramedic'};
  await page(banksURL,'EMS Question Banks','Practice by subject at the EMT, Advanced EMT, or Paramedic level.',
    '<div class="wrap inner">'+breadcrumb('Practice Tests','/practice-tests/')+heading('EMS Question Banks','Review questions by topic, check your answers as you go, and compare your reasoning on open responses.')
      +Object.keys(labels).map(level=>'<section class="home-resources" id="'+level+'"><div class="section-bar"><h2>'+subtitles[level]+'</h2></div>'+cards(level)+'</section>').join('')+'</div>');

  for(const bank of banks){
    await copyBankMedia(bank);
    const mediaURL = file => '/assets/question-banks/'+bank.slug+'/'+encodeURIComponent(file);
    const relatedGuide = bank.guide
      ? '<a class="inline-link" href="/study-guides/'+bank.guide+'/">Read the related study guide</a>'
      : bank.slug==='medical-terminology' ? '<a class="inline-link" href="/study-tools/terminology/">Review the terminology flashcards</a>' : '';
    const body = '<div class="wrap inner"><article class="quiz-column" data-question-bank>'+breadcrumb('Question Banks',banksURL)
      +heading(bank.title+' Question Bank',bank.description)+'<p class="fine-print">'+labels[bank.level]+' · '+bank.questions.length+' questions</p>'
      +relatedGuide+renderBankQuestions(bank.questions,escape,mediaURL)+sources(bank.refs)+'</article></div>';
    const questions = bank.questions.map(({type,options,answer,rationale})=>({type,options,answer,rationale}));
    await page(bankURL(bank.slug),bank.title+' Question Bank',bank.description,body,{data:{questions},script:'bank-player.js'});
  }
}
