import {readFile} from 'node:fs/promises';

const data = JSON.parse(await readFile(new URL('./practice-banks.json',import.meta.url),'utf8'));
const ems = ['https://nasemso.org/wp-content/uploads/National-Model-EMS-Clinical-Guidelines_2022.pdf','NASEMSO National Model EMS Clinical Guidelines'];
const scope = ['https://www.nremt.org/getmedia/d82edd97-1425-423f-954c-fdd63cf1daa3/National_EMS_Scope_of_Practice_Model_2019_Change_Notices_1_and-_2_August_2021','National EMS Scope of Practice Model with change notices'];
const bls = ['https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-basic-life-support/','AHA/AAP 2025 Pediatric Basic Life Support'];
const pals = ['https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-advanced-life-support/','AHA/AAP 2025 Pediatric Advanced Life Support'];
const obstetric = ['https://www.cdc.gov/hearher/maternal-warning-signs/index.html','CDC Urgent Maternal Warning Signs'];
const hemorrhage = ['https://www.merckmanuals.com/professional/gynecology-and-obstetrics/intrapartum-complications/postpartum-hemorrhage','Merck Manual Professional · Postpartum hemorrhage'];
const neonatal = ['https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/neonatal-resuscitation/','AHA/AAP 2025 Neonatal Resuscitation'];

export const banksURL = '/practice-tests/question-banks/';
const labels = {emt:'EMT',aemt:'Advanced EMT',paramedic:'Paramedic'};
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
const bankURL = slug => banksURL+slug+'/';
export const bankSearch = [
  {url:banksURL,title:'EMS Question Banks',category:'Practice tests',description:'Browse practice questions by study level and subject.',type:'Practice collection'},
  ...banks.map(bank=>({url:bankURL(bank.slug),title:bank.title+' Question Bank',category:labels[bank.level],description:bank.description,type:'Question bank',keywords:bank.level}))
];

export async function buildPracticeBanks({page, heading, breadcrumb, escape, sources}){
  const cards = level => '<div class="resource-grid">'+banks.filter(bank=>bank.level===level).map(bank=>
    '<a class="resource-card" href="'+bankURL(bank.slug)+'"><span class="tag">'+bank.questions.length+' questions</span><h3>'+escape(bank.title)+'</h3><p>'+escape(bank.description)+'</p></a>').join('')+'</div>';
  const subtitles={emt:'EMT and shared foundations',aemt:'Advanced EMT',paramedic:'Paramedic'};
  await page(banksURL,'EMS Question Banks','Practice by subject at the EMT, Advanced EMT, or Paramedic level.',
    '<div class="wrap inner">'+breadcrumb('Practice Tests','/practice-tests/')+heading('EMS Question Banks','Choose a subject. Check scored answers as you go and compare your reasoning on open-response questions.')
      +Object.keys(labels).map(level=>'<section class="home-resources" id="'+level+'"><div class="section-bar"><h2>'+subtitles[level]+'</h2></div>'+cards(level)+'</section>').join('')+'</div>');

  for(const bank of banks){
    const gradedCount = bank.questions.filter(question=>question.type!=='open-review').length;
    const revealed = question => '<p><strong>'+escape(Array.isArray(question.answer)?question.answer.join(', '):question.answer)+'</strong></p><p>'+escape(question.rationale)+'</p>';
    const reveal = question => '<details class="study-reveal"><summary>Reveal the answer and rationale</summary>'+revealed(question)+'</details>';
    const questions = bank.questions.map((question,index)=>{
      const number = index+1;
      const title = '<h2 id="question-'+number+'">Question '+number+'</h2>';
      const prompt = '<p>'+escape(question.q)+'</p>';
      if(question.type==='open-review') return '<section class="article-section bank-question">'+title+prompt+reveal(question)+'</section>';

      const controlType = question.type==='multiple' ? 'checkbox' : 'radio';
      const controls = question.type==='text'
        ? '<label for="response-'+number+'">Your answer</label><input id="response-'+number+'" type="text" name="answer" autocomplete="off" required>'
        : question.options.map((answer,choice)=>'<label><input type="'+controlType+'" name="answer" value="'+choice+'"> '+escape(answer)+'</label>').join('');
      const choicesFallback = question.options ? '<ol class="study-list">'+question.options.map(answer=>'<li>'+escape(answer)+'</li>').join('')+'</ol>' : '';
      return '<section class="article-section bank-question">'+title+prompt
        +'<form hidden data-bank-question="'+index+'" aria-labelledby="question-'+number+'"><fieldset><legend>'+({multiple:'Select all that apply',text:'Type the term',single:'Choose one answer'}[question.type])+'</legend>'
        +controls+'</fieldset><button type="submit" class="button secondary">Check answer</button><p class="bank-feedback" role="status"></p></form>'
        +'<noscript>'+choicesFallback+reveal(question)+'</noscript></section>';
    }).join('');
    const relatedGuide = bank.guide
      ? '<a class="inline-link" href="/study-guides/'+bank.guide+'/">Read the related study guide</a>'
      : '<a class="inline-link" href="/study-tools/terminology/">Review the terminology flashcards</a>';
    const progress = gradedCount ? '<p id="bank-progress" class="fine-print" hidden aria-live="polite"></p>' : '';
    const body = '<div class="wrap inner"><article class="quiz-column">'+breadcrumb('Question Banks',banksURL)
      +heading(bank.title+' Question Bank',bank.description)+'<p class="fine-print">'+labels[bank.level]+' · '+bank.questions.length+' questions</p>'
      +relatedGuide+progress+questions+sources(bank.refs)+'</article></div>';
    const answers = bank.questions.map(question=>({type:question.type,options:question.options,answer:question.answer,rationale:question.rationale}));
    await page(bankURL(bank.slug),bank.title+' Question Bank',bank.description,body,{data:{answers,gradedCount},script:'bank-player.js'});
  }
}
