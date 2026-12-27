import {scrollTitle,scrollDescription,scrollEdition} from './ems-scroll.mjs';
import {strokeExams, nihssItems} from './stroke-exam-cases.mjs';
import {missedQuestionURL, missedQuestionTitle, missedQuestionDescription, missedQuestionMarkup} from './missed-question.mjs';
import {stemiDescription,stemiMarkup,stemiTitle} from './stemi-localization.mjs';
import {renderSyringePractice} from './syringe-practice.mjs';
import {readFile,rm} from 'node:fs/promises';
import {studyLevels, scopeModel} from './level-content.mjs';
import {ecgLabURL, ecgLabTitle, ecgLabDescription} from './ecg-lab-content.mjs';
import {banksURL} from './practice-banks.mjs';

const readData = async name => JSON.parse(await readFile(new URL(name, import.meta.url), 'utf8'));
const trails = await readData('./connection-trails.json');
const {changeFinding, whatFirst, quickStudy, terms} = await readData('./study-exercises.json');

export const trailHub = '/study-guides/connection-trails/';
export const studyTools = '/study-tools/';
export const labURL = '/the-lab/';
export const findingHub = '/case-lab/change-one-finding/';
export const orderHub = '/case-lab/what-comes-first/';
export const trailURL = slug => trailHub + slug + '/';
const quickURL = studyTools + 'quick-study/';
const scrollEnabled = false;
const scrollURL = labURL + 'the-scroll/';
const drawDoseURL = studyTools + 'draw-a-dose/';
const drawDoseDescription = 'Enter a simulated order and vial label, then practice or demonstrate measuring the dose.';
const termsURL = studyTools + 'terminology/';
const specialistLevels = [...studyLevels, {id:'ccp', title:'Critical Care Paramedic'}];
const sourceLevel = {EMT:'emt', AEMT:'aemt', Paramedic:'paramedic', CCP:'ccp'};
const levelName = raw => specialistLevels.find(level => level.id === sourceLevel[raw])?.title ?? 'EMT and above';
const refPair = ({url,label}) => [url,label];
const record = (url,title,description,type,keywords='') => ({url,title,description,type,keywords,category:'Study library'});
const deckLevel = id => quickURL + id + '/';
const drillRefs = item => [...new Map([item.source, ...(item.sources ?? []), item.scope, item.scopeSource]
  .filter(source => source?.url).map(source => [source.url,refPair(source)])).values()];

const relatedTrails = {
  'primary-assessment':['opioid-receptors-respiratory-depression','mast-cells-anaphylaxis'],
  'sample-opqrst':['pulmonary-circulation-embolism','cellular-energy-ischemic-stroke'],
  'oxygenation-vs-ventilation':['airway-resistance-asthma','hemoglobin-carbon-monoxide','alveolar-cells-surfactant-ards','pulmonary-circulation-embolism'],
  'emt-patient-reassessment':['airway-resistance-asthma','glucose-hypoglycemia-brain'],
  'bleeding-and-shock':['cytoplasm-sepsis','cell-membrane-rhabdomyolysis'],
  'pediatric-respiratory-and-shock':['airway-resistance-asthma','golgi-cystic-fibrosis'],
  'aemt-airway-and-ventilation':['opioid-receptors-respiratory-depression','airway-resistance-asthma'],
  'paramedic-waveform-capnography':['pulmonary-circulation-embolism','alveolar-cells-surfactant-ards'],
  'paramedic-serial-12-lead-ecg':['endoplasmic-reticulum-heart-injury','mitochondria-heart-failure']
};
export const trailsForGuide = slug => (relatedTrails[slug] ?? []).map(id => trails.find(trail => trail.slug === id));

const stemiURL = labURL + 'stemi-localization/';
const strokeURL = labURL + 'neurology-stroke/';
const strokeTitle = 'Neurology & Stroke Lab';
const strokeDescription = 'Enter simulated findings in a blank NIH Stroke Scale or score a guided stroke case.';
const reviewWheelTitle = 'Review Topic Wheel';
const reviewWheelDescription = 'Enter your own EMS topics or questions and spin to choose what to review next.';
const reviewWheelMarkup = `<section class="review-wheel" data-review-wheel aria-label="Review topic spinner">
  <div class="review-wheel-stage">
    <div class="review-wheel-disc" aria-hidden="true"><canvas width="720" height="720"></canvas></div>
    <p class="review-wheel-result" data-result role="status" aria-atomic="true">Ready to spin</p>
    <div class="review-wheel-actions">
      <button class="button primary" type="button" data-spin disabled>Spin the wheel</button>
      <button class="button secondary" type="button" data-remove disabled>Remove selected topic</button>
    </div>
  </div>
  <div class="review-wheel-editor">
    <label for="review-wheel-topics">Review topics</label>
    <p id="review-wheel-help">Type or paste one topic or question per line. Your list is saved in this browser.</p>
    <textarea id="review-wheel-topics" rows="11" aria-describedby="review-wheel-help review-wheel-count" spellcheck="false">Scene size-up
Primary assessment
Airway and ventilation
Shock
Anaphylaxis
Stroke
Abdominal pain
Medication math</textarea>
    <p id="review-wheel-count" data-wheel-status aria-live="polite"></p>
    <button class="button secondary" type="button" data-example>Load sample topics</button>
    <noscript><p>Enable JavaScript to use the review wheel.</p></noscript>
  </div>
</section>`;
export const labActivities = [...(scrollEnabled ? [record(scrollURL,scrollTitle,scrollDescription,'Assessment review','doomscroll patient interview SAMPLE OPQRST')] : []), record(strokeURL, strokeTitle, strokeDescription, 'Stroke practice', 'NIHSS neurology NIH Stroke Scale'), record(stemiURL, stemiTitle, stemiDescription, 'ECG practice', 'STEMI EKG 12 lead inferior anterior septal anteroseptal'), record(ecgLabURL,ecgLabTitle,ecgLabDescription,'Interactive practice','EKG ECG telemetry rhythm strips PR QRS QT QTc axis ST segment'), record('/posts/ems-medication-math/','EMS Medication Math','Convert weights, calculate doses, and work out infusion pump rates.','Medication math')];
const labDescription = 'Manipulate equipment and work through simulated field tasks.';

const tools = [
  record(missedQuestionURL, missedQuestionTitle, missedQuestionDescription, 'Study skills', 'exam mistakes missed questions active recall study plan'),
  record(trailHub, 'Connection Trails', 'Connect physiology to a chief complaint through original lessons at all three EMS levels.', 'Study guide collection', 'physiology pathophysiology'),
  record(findingHub, 'Change One Finding', 'Compare two versions of the same call and decide whether the new finding changes care.', 'Case collection'),
  record(orderHub, 'What Comes First?', 'Arrange clinical priorities and identify actions your crew can perform in parallel.', 'Case collection'),
  record(quickURL, 'Quick Study', 'Work a short, level-specific set of questions with immediate explanations.', 'Practice collection'),
  ...labActivities,
  record(termsURL, 'EMS Terminology Flashcards', 'Practice word roots, prefixes, suffixes, and their meanings.', 'Flashcard deck')
];

export const studyLibrarySearch = [
  record(labURL+'#draw-a-dose', 'Draw a Dose', drawDoseDescription, 'Medication math', 'syringe concentration injectable dose mL'),
  record(labURL+'#review-wheel', reviewWheelTitle, reviewWheelDescription, 'Review', 'spinner random topic classroom EMT AEMT paramedic group review'),
  record(labURL, 'The Lab', labDescription, 'Interactive tools'),
  record(studyTools, 'Study Tools', 'Find flashcards, short practice sets, and clinical reasoning activities.', 'Study hub'),
  ...tools,
  ...trails.map(trail => record(trailURL(trail.slug), trail.title, trail.subtitle, 'Connection Trail', trail.complaints.join(' ') + ' EMT AEMT Paramedic')),
  ...changeFinding.map(item => record(findingHub + item.id + '/', item.title, item.scene, 'Change One Finding', item.level ?? 'EMT AEMT Paramedic')),
  ...whatFirst.map(item => record(orderHub + item.id + '/', item.title, item.scene, 'What Comes First?', levelName(item.level))),
  ...specialistLevels.map(level => record(deckLevel(level.id), level.title + ' Quick Study', 'Short practice questions and rationales.', 'Practice set', level.id))
];

export async function buildStudyLibrary({page, heading, breadcrumb, escape, sources}) {
  const p = value => '<p>'+escape(value)+'</p>';
  const link = (url, value) => '<a href="'+url+'">'+escape(value)+'</a>';
  const section = (title, body, id) => '<section class="article-section"'+(id ? ' id="'+id+'"' : '')+'><h2>'+escape(title)+'</h2>'+body+'</section>';
  const list = (items, tag='ul') => '<'+tag+' class="study-list">'+items.map(item => '<li>'+item+'</li>').join('')+'</'+tag+'>';
  const reveal = (label, body) => '<details class="study-reveal"><summary>'+escape(label)+'</summary>'+body+'</details>';
  const intro = (parent, title, description) => breadcrumb(parent.title,parent.url)+heading(title,description);
  const column = contents => '<div class="wrap inner"><article class="quiz-column">'+contents+'</article></div>';
  const wide = contents => '<div class="wrap inner">'+contents+'</div>';
  const cards = (items,level=3) => '<div class="resource-grid">'+items.map(item => '<a class="resource-card" href="'+item.url+'"><span class="tag">'+escape(item.tag ?? item.type)+'</span><h'+level+'>'+escape(item.title)+'</h'+level+'><p>'+escape(item.description)+'</p></a>').join('')+'</div>';
  const pack = (url, title) => ({url,title});
  const lab = pack('/case-lab/','Case Lab');
  const guideIndex = pack('/study-guides/','Study Guides');
  const toolsIndex = pack(studyTools,'Study Tools');
  const labIndex = pack(labURL,'The Lab');
  const chapterList = items => '<nav class="guide-contents" aria-label="On this page">'+list(items)+'</nav>';
  const numberedRefs = references => references?.length
    ? '<p class="fine-print">Sources '+references.map(number => link('#source-'+number,number)).join(', ')+'</p>' : '';
  const quizCard = (item) => {
    const choices = item.answers ?? item.choices;
    const correct = choices[item.correct];
    const feedback = item.feedback ?? item.note;
    return '<div class="study-question"><p><strong>'+escape(item.question ?? item.front)+'</strong></p>'
      +list(choices.map(escape), 'ol')+reveal('Check your answer',p(correct)+p(feedback))+'</div>';
  };

  await page(studyTools,'EMS Study Tools','Short practice sets, flashcards, and clinical reasoning exercises.',
    wide(intro(pack('/','Home'),'Study Tools','Review terminology, work a short study set, or practice clinical decisions.')+cards(tools,2)));
  await page(missedQuestionURL,missedQuestionTitle,missedQuestionDescription,
    column(intro(toolsIndex,missedQuestionTitle,missedQuestionDescription)+missedQuestionMarkup),{script:'missed-question.js'});
  if(scrollEnabled){
    await page(scrollURL,scrollTitle+' | EMS Patient Assessment',scrollDescription,
      wide(intro(labIndex,scrollTitle,scrollDescription)+scrollEdition(escape)),{parent:['The Lab',labURL]});
  } else {
    await rm('dist'+scrollURL,{recursive:true,force:true});
  }
  await page(labURL,'The Lab',labDescription,
    wide(intro(pack('/','Home'),'The Lab',labDescription)
      +cards(labActivities,2)
      +`<section class="home-resources" id="draw-a-dose" aria-labelledby="lab-draw-dose-title">
        <div class="section-bar"><h2 id="lab-draw-dose-title">Draw a Dose</h2></div>
        ${renderSyringePractice({custom:true,preview:true,id:'lab-syringe-practice'},escape)}
      </section>`
      +`<section class="home-resources" id="review-wheel" aria-labelledby="review-wheel-title">
        <div class="section-bar"><h2 id="review-wheel-title">${reviewWheelTitle}</h2></div>
        ${reviewWheelMarkup}
      </section>`),{script:'review-wheel.js'});
  await page(strokeURL, strokeTitle, strokeDescription,
    column(intro(labIndex, strokeTitle, strokeDescription)
      + '<section class="player" aria-labelledby="nihss-heading"><h2 id="nihss-heading">Enter NIH Stroke Scale findings</h2>'
      + p('Score the observed performance in order. Use the official instructions and visual materials for the full examination and special scoring rules.')
      + p('For simulation and education. Follow local stroke protocols in the field and do not delay transport to complete a score.')
      + '<p>' + link('https://www.ninds.nih.gov/health-information/stroke/assess-and-treat/nih-stroke-scale','Official NINDS NIH Stroke Scale instructions and materials') + '</p>'
      + '<div data-nihss-entry></div><noscript><p>Enable JavaScript to enter findings or practice a case.</p></noscript></section>'
      + '<section><h2>Practice with a guided case</h2><div class="player" data-stroke-exam="nihss"></div></section>'),
    {script:'stroke-exam.js', data:{nihss:strokeExams.nihss, entry:nihssItems}});
  await page(stemiURL,stemiTitle,stemiDescription,
    wide(intro(labIndex,stemiTitle,stemiDescription)+stemiMarkup),{script:'stemi-localization.js'});
  await page(drawDoseURL,'Draw a Dose | EMS Syringe Practice',drawDoseDescription,
    column(intro(labIndex,'Draw a Dose',drawDoseDescription)
      +renderSyringePractice({custom:true,id:'draw-a-dose'},escape)
      +p('Classroom simulation for practicing volume calculations and reading syringe graduations.')
      +link('/posts/ems-medication-math/','Review Medication Math')));
  const trailGroups = [...new Set(trails.map(trail => trail.group))];
  await page(trailHub,'EMS Connection Trails','Follow physiology from cell function to EMS assessment and care.',
    wide(intro(guideIndex,'Connection Trails','Start with a mechanism, follow it to the patient’s findings, then explain what you would assess or do.')
      +trailGroups.map(group => section(group,cards(trails.filter(trail => trail.group === group)
        .map(trail => record(trailURL(trail.slug),trail.title,trail.subtitle,'All study levels'))))).join('')));
  for(const trail of trails){
    const url = trailURL(trail.slug);
    const modules = studyLevels.map(level => {
      const steps = level.id === 'emt'
        ? trail.steps.filter((_,index) => (trail.emtStops ?? [1,3,6]).includes(index+1)) : trail.steps;
      return section(level.title, steps.map(step => '<div class="trail-step"><h3>'+escape(step.title)+'</h3>'
        +p(step.lead)+p(step.levels.emt)+(level.id !== 'emt' ? p(step.levels.aemt) : '')
        +(level.id === 'paramedic' ? p(step.levels.paramedic) : '')+numberedRefs(step.refs)+quizCard(step)+'</div>').join('')
        +'<h3>Apply it to the call</h3>'+trail.treatment[level.id].split('\n').map(p).join('')
        +numberedRefs(trail.treatmentRefs)+(level.id === 'paramedic' ? quizCard(trail.advanced) : ''),level.id);
    }).join('');
    const references = '<ol class="study-list">'+trail.sources.map(({url,label},index) => '<li id="source-'+(index+1)+'">'+link(url,label)+'</li>').join('')+'</ol>';
    await page(url,trail.title,trail.subtitle,column(intro(pack(trailHub,'Connection Trails'),trail.title,trail.subtitle)
      +p(trail.intro)+trail.sketch+chapterList(studyLevels.map(level => link('#'+level.id,level.title)))
      +section('The call',p(trail.case)+p(trail.caution),'the-call')+modules
      +section('Sources',references,'sources')));
  }

  const caseRecords = (items, path) => items.map(item => ({
    ...record(path+item.id+'/',item.title,item.scene,'Case'),tag:levelName(item.level)
  }));
  await page(findingHub,'Change One Finding','Review two versions of each EMS call and decide how a change in findings affects care.',
    wide(intro(lab,'Change One Finding','Choose a response for each version of a call. The second version is a separate scenario with one changed finding.')+cards(caseRecords(changeFinding,findingHub),2)));
  for(const item of changeFinding){
    const questions = item.variants.map((variant,index) => ({
      stage:'Version '+(index+1),context:item.scene+' '+variant.finding,prompt:item.prompt,choices:item.choices,correct:variant.correct,rationale:variant.note
    }));
    const questionsFallback = '<noscript>'+item.variants.map((variant,index) => section('Version '+(index+1),p(variant.finding)
      +quizCard({question:item.prompt,choices:item.choices,correct:variant.correct,note:variant.note}))).join('')+'</noscript>';
    await page(findingHub+item.id+'/',item.title,item.scene,column(intro(pack(findingHub,'Change One Finding'),item.title,item.scene)
      +p(levelName(item.level))+'<section class="player" id="player"><div class="player-start"><p>Work through two separate versions of this call and compare your reasoning.</p>'
      +'<button type="button" id="start" class="button primary">Start case</button></div></section>'
      +questionsFallback+sources(drillRefs(item))),{data:{kind:'case',title:item.title,questions},script:'player.js'});
  }

  await page(orderHub,'What Comes First?','Practice sequencing actions and coordinating care on an EMS call.',
    wide(intro(lab,'What Comes First?','Put the actions in order, then compare your sequence with the priorities and parallel tasks for that call.')+cards(caseRecords(whatFirst,orderHub),2)));
  for(const item of whatFirst){
    const options = [...item.steps].reverse().map(step => '<option value="'+escape(step.id)+'">'+escape(step.text)+'</option>').join('');
    const fields = item.steps.map((_,index) => '<label>Action '+(index+1)+'<select name="action" required><option value="">Choose an action</option>'+options+'</select></label>').join('');
    const explanation = list(item.steps.map(step => '<strong>'+escape(step.text)+'</strong> '+escape(step.note)));
    await page(orderHub+item.id+'/',item.title,item.scene,column(intro(pack(orderHub,'What Comes First?'),item.title,item.scene)
      +p(levelName(item.level))+'<form id="order-practice" class="order-practice" hidden>'+fields
      +'<button type="submit" class="button primary">Check sequence</button><p role="status"></p></form>'
      +reveal('Review the priorities and reasoning',explanation+p(item.parallel))
      +sources(drillRefs(item))),{data:{dependencies:item.dependencies},script:'order-practice.js'});
  }

  await page(quickURL,'Quick Study','Short EMS practice sessions with answers and explanations.',
    wide(intro(toolsIndex,'Quick Study','Choose a level and check each answer as you go.')+cards(specialistLevels
      .map(level => record(deckLevel(level.id),level.title,quickStudy.filter(item => sourceLevel[item.minLevel] === level.id).length+' questions','Quick Study')),2)));
  for(const level of specialistLevels){
    const items = quickStudy.filter(item => sourceLevel[item.minLevel] === level.id);
    const references = [...new Map(items.flatMap(item => item.sources).map(source => [source.url,refPair(source)])).values()];
    const note = level.id === 'ccp' ? 'Critical care is a specialty study track. Follow the scope and protocols of your system.' : 'Review state scope and local protocols before applying these concepts in the field.';
    await page(deckLevel(level.id),level.title+' Quick Study',items.length+' short '+level.title+' practice questions with explanations.',
      column(intro(pack(quickURL,'Quick Study'),level.title+' Quick Study',note)
      +items.map(item => section(item.topic,quizCard(item))).join('')+sources([scopeModel,...references])));
  }
  const categories = [
    ['prefix','Prefixes'],
    ['suffix','Suffixes'],
    ['root','Roots and combining forms']
  ];
  const categoryNotes = categories.map(([id,label]) => {
    const cards = terms.filter(term => term.cat === id);
    return cards.length ? section(label,cards.map(term => reveal(term.term,p(term.def)+p(term.breakdown))).join(''),id) : '';
  }).join('');
  await page(termsURL,'EMS Terminology Flashcards','Practice medical prefixes, suffixes, and roots with reveal cards.',
    column(intro(toolsIndex,'EMS Terminology Flashcards','Say the meaning of the term out loud, then reveal the definition and word parts.')
      +'<p><a class="button secondary" href="'+banksURL+'medical-terminology/">Practice typing the terms</a></p>'+categoryNotes));
}
