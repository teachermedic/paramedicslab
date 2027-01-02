import {learningModule} from './src/learning-module.mjs';
import {stemiAssets} from './src/stemi-localization.mjs';
import {mkdir,writeFile,copyFile,readdir,readFile,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {guides as foundations, scenarios as foundationalCases, standards, guidelines, registry} from './src/content.mjs';
import {topics, tracks, expandedGuides, expandedScenarios} from './src/expanded-content.mjs';

import {guideDetails} from './src/guide-details.mjs';
import {guideDepth} from './src/guide-depth.mjs';
import {banksURL,bankSearch,buildPracticeBanks} from './src/practice-banks.mjs';
import {buildStudyLibrary, studyLibrarySearch, studyTools, labURL, labActivities, trailHub, trailURL, trailsForGuide, findingHub, orderHub} from './src/study-library.mjs';
import {posts} from './src/posts.mjs';
import {buildECGLab, ecgLabURL} from './src/ecg-lab-content.mjs';
import {createKeywordLinker} from './src/keyword-links.mjs';
import {studyLevels,levelsFor,levelGuides,levelCases} from './src/level-content.mjs';

import {assessments as tests,assessmentAliases} from './src/assessments.mjs';
import {expandFeaturedCases} from './src/featured-cases.mjs';
import {buildSiteInformation} from './src/site-information.mjs';
import {renderSyringePractice} from './src/syringe-practice.mjs';
import {articleDates,articleMetadata} from './src/article-metadata.mjs';

const guides = [...foundations, ...expandedGuides, ...levelGuides];
const guidesBySlug = new Map(guides.map(guide=>[guide.slug,guide]));
const scenarios = expandFeaturedCases([...foundationalCases, ...expandedScenarios, ...levelCases]);

const defaultOrigin = process.env.WORKERS_CI === '1' ? 'https://paramedicslab.com' : 'http://localhost:4173';
const origin = (process.env.PARAMEDICSLAB_ORIGIN || defaultOrigin).replace(/\/$/,'');
const escape = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const author = {name:'Eric McCullough', credentials:'Paramedic, M.Ed.', url:'/about/#eric-mccullough'};
const authorName = author.name+', '+author.credentials;
const authorByline = '<p class="article-byline">By <a rel="author" href="'+author.url+'">'+escape(authorName)+'</a></p>';
const paths = {guides:'/study-guides/',tests:'/practice-tests/',scenarios:'/case-lab/',topics:'/topics/',resuscitation:'/resuscitation/',posts:'/posts/'};
const guideURL = slug => paths.guides + slug + '/';
const testURL = slug => {
  const target = assessmentAliases.get(slug) ?? slug;
  return target==='emt-practice-test' ? '/emt-practice-test/' : paths.tests+target+'/';
};
const caseURL = slug => paths.scenarios + slug + '/';
const postURL = slug => paths.posts + slug + '/';
const studySkills = {
  slug:'study-skills',
  url:'/study-skills/',
  title:'Study Skills',
  description:'Study strategies, practical habits, and exam prep tactics for EMT, AEMT, and paramedic students.'
};
const studySkillsPosts = posts.filter(post=>post.categories?.includes(studySkills.slug));
const keywordLinker = createKeywordLinker({
  guide: new Map(guides.map(({slug})=>[slug,guideURL(slug)])),
  post: new Map(posts.map(({slug})=>[slug,postURL(slug)]))
}, escape);
const levelLabel = id => studyLevels.find(level=>level.id===id).title;
const learnerLabel = (item,type) => {
  const levels=levelsFor(item,type);
  if(item.group==='nrp') return 'Shared · includes neonatal ALS concepts';
  return levels.length===studyLevels.length?'Shared across levels':levels.map(levelLabel).join(' · ');
};
const learnerKeywords = (item,type) => levelsFor(item,type).map(id=>id+' '+levelLabel(id)).join(' ');
const groupURL = group => (topics.some(topic=>topic.slug===group) ? paths.topics : paths.resuscitation) + group + '/';
const postCategories = [studySkills,...topics.map(topic=>({...topic,url:groupURL(topic.slug)}))];
const categoriesForPost = post => postCategories.filter(category=>post.categories?.includes(category.slug));
const groupName = group => [...topics,...tracks].find(item=>item.slug===group).title;
const resourceParent = (item, fallback, href) => item.group
  ? [groupName(item.group),groupURL(item.group)]
  : [fallback,href];
const resourceBreadcrumb = (item, fallback, href) => breadcrumb(...resourceParent(item,fallback,href));
const educationNote = 'Independent study material for EMS learners. Use the official course for certification and your local protocols and scope for patient care.';
const icons = {
  pulse:'<path d="M2 12h5l3-7 4 14 3-7h5"/>',
  clipboard:'<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="2" width="6" height="5" rx="1"/><path d="M9 12h6M9 16h6"/>',
  book:'<path d="M12 7c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V6c-3-1-6-1-9 1zm0 0v14"/>',
  lungs:'<path d="M12 3v8m0 0-3 3m3-3 3 3M8 6c-2 0-5 5-6 10-.5 3 1 4 3.5 4 3 0 4.5-2 4.5-4V8c0-2-.5-2-2-2zm8 0c2 0 5 5 6 10 .5 3-1 4-3.5 4-3 0-4.5-2-4.5-4V8c0-2 .5-2 2-2z"/>',
  map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zm6-3v15m6-12v15"/>',
  repeat:'<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H3"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>'
};
const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
const logo = '<a class="brand" href="/" aria-label="ParamedicsLab home"><span class="brand-mark">'+icon('pulse')+'</span><span>Paramedics<span class="brand-lab">Lab</span></span></a>';
const educatorsEnabled = false;
const educatorsURL = '/for-educators/';
const navItems = [[paths.tests,'Practice Tests'],[paths.guides,'Study Guides'],[paths.scenarios,'Cases & Simulations'],[studyTools,'Study Tools'],[labURL,'The Lab'],[paths.posts,'Posts']];
if (educatorsEnabled) navItems.push([educatorsURL,'For Educators']);
const footerItems = [...navItems,[paths.resuscitation,'Resuscitation'],[studySkills.url,studySkills.title],['/about/','About'],['/contact/','Contact & Corrections'],['/privacy/','Privacy']];
const active = (href,url) => href==='/' ? url===href : url.startsWith(href) || (href===paths.tests && url==='/emt-practice-test/');
const nav = url => navItems.map(([href,label])=>'<a href="'+href+'"'+(active(href,url)?' class="active" aria-current="page"':'')+'>'+escape(label)+'</a>').join('');
const metaIcon = (name,label)=>'<span>'+icon(name)+escape(label)+'</span>';
const homeTitle = 'EMT, AEMT & Paramedic Exam Prep';
const homeHeading = 'EMT, AEMT & Paramedic Practice Tests and Study Guides';
const homeDescription = 'Prepare for EMT, AEMT, and paramedic exams with practice tests and answer explanations, EMS study guides, ECG drills, and interactive patient cases.';
const breadcrumb = (section,href) => '<nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span>'+(href?'<a href="'+href+'">'+escape(section)+'</a>':escape(section))+'</nav>';
const search = (id='query',autofocus=false) => '<form class="search-box" action="/search/" role="search"><label class="sr-only" for="'+id+'">Search ParamedicsLab</label>'+icon('search')+'<input id="'+id+'" name="q" placeholder="Try trauma or PALS" type="search" maxlength="160" required'+(autofocus?' autofocus':'')+'><button type="submit">Search</button></form>';
const headerActions = '<div class="header-actions"><a href="/search/" class="button header-search" id="header-search" aria-label="Search ParamedicsLab">'+icon('search')+'<span>Search</span></a><a href="/practice-tests/" class="button header-cta">Start practice</a></div>';
const searchDialog = '<dialog class="search-dialog" id="search-dialog" aria-labelledby="search-dialog-title"><div class="search-dialog-heading"><h2 id="search-dialog-title">Search ParamedicsLab</h2><form method="dialog"><button type="submit" class="button secondary">Close</button></form></div>'+search('header-query',true)+'</dialog>';
const sources = (extra=[]) => {
  const refs = [...extra,[standards,'National EMS Education Standards'],[guidelines,'NHTSA EMT Instructional Guidelines']];
  return '<aside class="sources"><h2>Sources</h2><ul>'+refs.map(([url,label])=>'<li><a href="'+escape(url)+'">'+escape(label)+'</a></li>').join('')+'</ul></aside>';
};
const fda = ['https://www.fda.gov/medical-devices/products-and-medical-procedures/pulse-oximeters','FDA Pulse Oximeters'];
const manualVentilation = ['https://pubmed.ncbi.nlm.nih.gov/35001826/','NAEMSP Position Statement on Prehospital Manual Ventilation'];
const dataJson = v=>JSON.stringify(v).replace(/</g,'\\u003c');
const written = [];
const defaultShareImage = '/assets/ambulance-training.webp';
const assetURL = file => '/assets/'+encodeURIComponent(file);
const shareImages = {
  '/study-guides/gastrointestinal-urologic-emergencies/': assetURL('gi-obstructing-ureteral-stone.webp'),
  '/study-guides/paramedic-waveform-capnography/': assetURL('aemt-capnography-patterns.webp'),
  '/study-guides/paramedic-serial-12-lead-ecg/': assetURL('ecg-serial-inferior.webp'),
  [ecgLabURL]: assetURL('ecg-j-point.webp'),
  [labURL+'stemi-localization/']: assetURL('stemi-inferior-recording.webp')
};
async function page(url,title,description,main,{index=true,script='',data,headline,parent,shareImage=shareImages[url]}={}){
  const pageTitle = title+' | ParamedicsLab';
  const canonical = origin+url;
  const socialImage = new URL(shareImage??defaultShareImage,origin).href;
  const graph = [];
  if(index && parent){
    const trail = [['Home','/'],parent,[headline??title,url]];
    graph.push({'@type':'BreadcrumbList',itemListElement:trail.map(([name,path],i)=>({
      '@type':'ListItem',position:i+1,name,item:origin+path
    }))});
  }
  if(index && headline){
    graph.push({'@type':'Article',headline,description,mainEntityOfPage:canonical,
      author:{'@type':'Person',name:author.name,url:origin+author.url},
      ...articleDates(url),image:shareImage ? [socialImage] : undefined
    });
  }
  const structuredData = graph.length ? '<script type="application/ld+json">'+dataJson({'@context':'https://schema.org','@graph':graph})+'</script>' : '';
  const document = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+escape(pageTitle)+'</title><meta name="description" content="'+escape(description)+'">'+(url==='/'?'<meta name="google-site-verification" content="09lUS3NGnhi35aEfpvOTt8iG1oTpZqgXtlqPTJVdM9I">':'')+'<meta name="theme-color" content="#f8f9f3"><link rel="canonical" href="'+escape(canonical)+'">'+(!index?'<meta name="robots" content="noindex,follow">':'')+'<meta property="og:title" content="'+escape(pageTitle)+'"><meta property="og:description" content="'+escape(description)+'"><meta property="og:url" content="'+escape(canonical)+'"><meta property="og:image" content="'+escape(socialImage)+'"><meta property="og:type" content="'+(headline?'article':'website')+'"><meta name="twitter:card" content="summary_large_image">'+structuredData+'<link rel="icon" href="/assets/mark.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/site.css">'+(script==='learning-module.js'?'<link rel="stylesheet" href="/assets/learning-module.css">':'')+'</head><body><a href="#main" class="skip">Skip to content</a><header class="site-header"><div class="wrap nav-row">'+logo+'<nav class="main-nav" aria-label="Main navigation">'+nav(url)+'</nav>'+headerActions+'</div></header>'+searchDialog+'<main id="main">'+main+'</main><footer class="site-footer"><div class="wrap footer-grid"><div>'+logo+'<p>Study resources for EMS learners.</p></div><nav aria-label="Footer navigation">'+footerItems.map(([href,label])=>'<a href="'+href+'">'+escape(label)+'</a>').join('')+'</nav><p class="fine-print footer-disclaimer"><strong>Medical disclaimer.</strong> ParamedicsLab is for educational purposes only. Its content is not medical advice. For patient care, follow your local protocols, scope of practice, and medical direction.</p></div></footer>'+(data!==undefined?'<script type="application/json" id="page-data">'+dataJson(data)+'</script>':'')+(script?'<script type="module" src="/assets/'+script+'"></script>':'')+(main.includes(' data-syringe-practice="')?'<script type="module" src="/assets/syringe-practice.js?v=3"></script>':'')+'<script type="module" src="/assets/header-search.js"></script></body></html>';
  const dir = join('dist',url.slice(1));
  await mkdir(dir,{recursive:true});
  await writeFile(join(dir,'index.html'),document);
  if(index) written.push(url);
}
const destinations = [
  {href:paths.tests,title:'Practice Tests',desc:'Get immediate explanations or take a timed mixed review.',icon:'clipboard'},
  {href:paths.guides,title:'Study Guides',desc:'Get clear explanations of the concepts you’ll use on calls.',icon:'book'},
  {href:paths.scenarios,title:'Case Lab',desc:'Work through a call one finding at a time.',icon:'pulse'},
  {href:studyTools,title:'Study Tools',desc:'Use flashcards, short practice sets, and clinical reasoning drills.',icon:'layers'}
];
function card(item,type){
  const url = type==='test'?testURL(item.slug):type==='case'?caseURL(item.slug):guideURL(item.slug);
  const details = item.subtitle??item.summary??item.intro??item.questions.length+' questions with explanations';
  const meta = type==='test'?item.questions.length+' questions':type==='case'?item.stages.length+' decisions':item.time;
  const levelTag = type==='guide' ? '' : '<span class="level-tag">'+escape(learnerLabel(item,type))+'</span>';
  return '<a class="resource-card" href="'+url+'"><span class="resource-icon">'+icon(item.icon)+'</span><span class="tag">'+escape(item.category)+'</span>'+levelTag+'<h3>'+escape(item.title)+'</h3><p>'+escape(details)+'</p><span class="resource-meta">'+escape(meta)+'</span></a>';
}
const groupCards = list => '<div class="destination-grid'+(list===tracks?' track-grid':' home-tile-grid')+'">'+list.map(item=>'<a class="destination" href="'+groupURL(item.slug)+'"><span class="resource-icon">'+icon(item.icon)+'</span><div><h3>'+escape(item.title)+'</h3><p>'+escape(item.description)+'</p></div></a>').join('')+'</div>';
const resourceSummary = (url,title,description)=>'<a class="resource-card" href="'+url+'"><h3>'+escape(title)+'</h3><p>'+escape(description)+'</p></a>';
const postCard = (post)=>resourceSummary(postURL(post.slug),post.title,post.summary);
const certificationPractice = [
  ['emt-practice-test','EMT Practice Test','Mixed review'],
  ['aemt-mixed-practice-test','Advanced EMT Practice Test','Mixed review'],
  ['paramedic-mixed-practice-test','Paramedic Practice Test','Mixed review']
];
const strokeGuideURL = guideURL('neurologic-emergencies');
const strokeLinks = '<nav class="activity-links" aria-label="Stroke simulations"><a class="button secondary" href="'+strokeGuideURL+'#practice-befast">BE FAST stroke screening</a><a class="button secondary" href="'+strokeGuideURL+'#practice-nihss">NIH Stroke Scale practice</a></nav>';
const airwayGuideSlug = 'oxygenation-vs-ventilation';
const breathingCaseSlug = 'shortness-of-breath';
const emtPracticeURL = testURL('emt-practice-test');
const aemtPracticeURL = testURL('aemt-practice-test');
const airwayGuideLink = '<a class="inline-link" href="'+guideURL(airwayGuideSlug)+'">Review oxygenation vs. ventilation</a>';
const breathingCaseLink = '<a class="inline-link" href="'+caseURL(breathingCaseSlug)+'">Work the shortness-of-breath case</a>';
const aemtPracticeLink = '<a class="inline-link" href="'+aemtPracticeURL+'">Practice AEMT airway and perfusion decisions</a>';
const abdominalGuideSlug = 'gastrointestinal-urologic-emergencies';
const acuteAbdomenVideo = posts.find(post=>post.slug==='acute-abdomen-ems-case').blocks.find(block=>block.type==='video');
const anaphylaxisVideoPost = posts.find(post=>post.slug==='anaphylaxis-emt-mini-lecture');
const anaphylaxisVideo = anaphylaxisVideoPost.blocks.find(block=>block.type==='video');
const videoThumbnail = video => 'https://i.ytimg.com/vi/'+video.id+'/hqdefault.jpg';
function featuredVideoCard(url,video,title,description) {
  return `<a class="resource-card home-featured-card" href="${escape(url)}">
    <img src="${escape(videoThumbnail(video))}" width="480" height="360" alt="">
    <h3>${escape(title)}</h3><p>${escape(description)}</p>
  </a>`;
}
const acuteAbdomenAnchor = 'acute-abdomen-video';
const acuteAbdomenGuideLink = guideURL(abdominalGuideSlug)+'#'+acuteAbdomenAnchor;
const abdominalResources = [
  [postURL('acute-abdomen-ems-case'),'Work the EMS abdominal pain case'],
  [postURL('the-acute-abdomen'),'Review acute abdominal pain assessment and red flags'],
  [guideURL(abdominalGuideSlug),'Explore the interactive GI and urologic emergencies guide']
];
const abdominalCaseURL = postURL('acute-abdomen-ems-case');
const anaphylaxisVideoURL = postURL(anaphylaxisVideoPost.slug);
const relatedAssessmentPractice = new Map([
  [anaphylaxisVideoURL, [abdominalCaseURL,'Work the EMS abdominal pain case and decide what changes transport urgency']],
  [abdominalCaseURL, [anaphylaxisVideoURL,'Review anaphylaxis recognition and first decisions in EMS']],
  [guideURL(abdominalGuideSlug), [anaphylaxisVideoURL,'Review how EMS recognizes and assesses anaphylaxis']]
]);
function relatedAssessmentLink(url){
  const related = relatedAssessmentPractice.get(url);
  if(!related) return '';
  const [href,label] = related;
  return '<section class="article-section"><h2>Related assessment practice</h2><p><a href="'+escape(href)+'">'+escape(label)+'</a></p></section>';
}
function abdominalReading(url){
  if(!abdominalResources.some(([href])=>href===url)) return '';
  const links = abdominalResources.filter(([href])=>href!==url).map(([href,label])=>
    '<li><a href="'+escape(href)+'">'+escape(label)+'</a></li>').join('');
  return '<section class="article-section"><h2>Continue studying abdominal emergencies</h2><ul class="study-list">'+links+'</ul></section>';
}
const [featuredPost,...recentPosts] = posts.slice(0,3);
const homeLab = `<section class="home-resources" aria-labelledby="home-lab-title">
  <div class="section-bar"><h2 id="home-lab-title">The Lab</h2><a class="inline-link" href="${labURL}">Open The Lab</a></div>
  <div class="resource-grid home-tile-grid">
    ${labActivities.map(item=>resourceSummary(item.url,item.title,item.description)).join('')}
  </div>
</section>`;
function featuredPostCard(post) {
  const image = post.blocks.find(block=>block.type==='image');
  const file = image ? encodeURIComponent(image.file) : 'ambulance-training-640.webp';
  return `<article class="featured-post">
    <img src="/assets/${file}" alt="${escape(image?.alt ?? '')}" loading="lazy">
    <div><h3><a href="${postURL(post.slug)}">${escape(post.title)}</a></h3><p>${escape(post.summary)}</p></div>
  </article>`;
}
const latestArticles = featuredPost ? `<section class="browse" aria-labelledby="latest-articles-title">
  <div class="section-bar"><h2 id="latest-articles-title">Latest Posts</h2><a class="inline-link" href="/posts/">View all posts</a></div>
  ${featuredPostCard(featuredPost)}
  <div class="resource-grid latest-articles">${recentPosts.map(postCard).join('')}</div>
</section>` : '';
const browseTopics = topics.filter(topic=>topic.slug!=='abdominal-emergencies')
  .sort((first,second)=>first.title.localeCompare(second.title));
const homeTopics = `<section class="home-resources" aria-labelledby="home-topics-title">
  <div class="section-bar"><h2 id="home-topics-title">Browse by Topic</h2><a class="inline-link" href="${paths.guides}">All topics</a></div>
  ${groupCards(browseTopics)}
</section>`;
const home = `<section class="hero"><div class="wrap hero-grid">
  <div class="hero-content">
    <h1>${escape(homeHeading)}</h1>
    <p class="hero-tagline">Study for the exam. Think through the call.</p>
    <p class="hero-summary">Answer exam-style questions, see why each answer is right, and apply what you learned to an unfolding EMS call.</p>
    <div class="hero-actions"><a class="button primary" href="${emtPracticeURL}">Start the 60-Question EMT Test</a><a class="button secondary" href="${strokeGuideURL}#practice-befast">Try a stroke simulation</a></div>
    <p class="hero-credit">Instructor <a rel="author" href="${author.url}">${escape(authorName)}</a></p>
    ${search('home-query')}
  </div>
  <figure class="hero-photo"><img src="/assets/ambulance-training.webp" srcset="/assets/ambulance-training-640.webp 640w, /assets/ambulance-training.webp 1100w" sizes="(max-width: 700px) calc(100vw - 32px), 46vw" alt="Two EMS trainees reviewing a checklist beside a stretcher in an ambulance" width="1100" height="734" fetchpriority="high"></figure>
</div>
<section class="wrap browse" aria-labelledby="home-featured-title">
  <div class="section-bar"><h2 id="home-featured-title">FEATURED</h2></div>
  <div class="home-featured-grid">
    ${featuredVideoCard(acuteAbdomenGuideLink,acuteAbdomenVideo,'The Acute Abdomen','Watch in the abdominal emergencies study guide.')}
    ${featuredVideoCard(postURL(anaphylaxisVideoPost.slug),anaphylaxisVideo,anaphylaxisVideoPost.title,'Watch the anaphylaxis video and review recognition, shock, and epinephrine.')}
  </div>
</section>
</section>
<div class="wrap home-body">
  ${latestArticles}
  ${homeTopics}
  <section class="home-resources" aria-labelledby="home-practice-title">
    <h2 id="home-practice-title">Practice by Certification</h2>
    <div class="resource-grid">
    ${certificationPractice.map(([slug,title,description])=>{
      const {questions} = tests.find(test=>test.slug===slug);
      return resourceSummary(testURL(slug),title,description+' · '+questions.length+' questions');
    }).join('')}
    </div>
  </section>
  ${homeLab}
  <section class="browse" aria-labelledby="browse-title"><div class="section-bar"><h2 id="browse-title">Explore the library</h2></div><div class="destination-grid">${destinations.map(d=>'<a class="destination" href="'+d.href+'"><span class="resource-icon">'+icon(d.icon)+'</span><div><h3>'+d.title+'</h3><p>'+d.desc+'</p></div></a>').join('')}</div></section>
  <section class="home-resources"><div class="section-bar"><h2>Resuscitation Review</h2><a class="inline-link" href="/resuscitation/">All review tracks</a></div>${groupCards(tracks)}</section>
  <section class="home-resources" aria-labelledby="start-title"><div class="section-bar"><h2 id="start-title">Start with the fundamentals</h2><a class="inline-link" href="/study-guides/">All study guides</a></div><div class="resource-grid">${['scene-size-up','primary-assessment','sample-opqrst'].map(slug=>card(guidesBySlug.get(slug),'guide')).join('')}</div></section>
</div>`;
await page('/',homeTitle,homeDescription,home);
function heading(title,description,{byline=false,metadata=''}={}){
  return '<div class="page-heading"><h1>'+escape(title)+'</h1>'+(byline?authorByline:'')+metadata+(description?'<p>'+escape(description)+'</p>':'')+'</div>';
}
function cards(list,type){
  return '<div class="resource-grid">'+list.map(item=>card(item,type)).join('')+'</div>';
}
function resourceSection(title,list,type){
  if(!list.length) return '';
  return '<section class="home-resources"><div class="section-bar"><h2>'+escape(title)+'</h2></div>'+cards(list,type)+'</section>';
}
function hub(title,description,list,type){
  const links = type === 'case' ? '<nav class="activity-links" aria-label="Clinical reasoning activities"><a class="button secondary" href="'+findingHub+'">Change One Finding</a><a class="button secondary" href="'+orderHub+'">What Comes First?</a></nav>' : '<p><a class="button secondary" href="'+banksURL+'">Browse question banks</a></p>';
  const content = type==='case'
    ? resourceSection('Unfolding cases',list.filter(item=>item.briefing),'case')
      +resourceSection('Focused case drills',list.filter(item=>!item.briefing),'case')
    : resourceSection('Mixed practice by certification',list.filter(item=>item.topicResults),'test')
      +resourceSection('Focused Advanced EMT and Paramedic tests',list.filter(item=>!item.group&&!item.topicResults),'test')
      +resourceSection('Resuscitation practice tests',list.filter(item=>item.group),'test');
  return '<div class="wrap inner">'+breadcrumb(title)+heading(title,description)+links+content+'</div>';
}
await page(paths.tests,'EMS Practice Tests','EMS practice tests for EMT assessment, trauma, OB/GYN, pediatrics, BLS, ACLS, PALS, and neonatal resuscitation.',hub('Practice Tests','Choose a 30–80 question practice test. Review explanations as you go or take a timed attempt.',tests,'test'));
const specialtyGuideSections = [...new Set(levelGuides.map(guide=>guide.category))]
  .map(category=>resourceSection(category,levelGuides.filter(guide=>guide.category===category),'guide')).join('');
await page(paths.guides,'EMS Study Guides','Read original EMS guides for fundamentals, trauma, OB/GYN, pediatrics, and resuscitation.',
  '<div class="wrap inner">'+breadcrumb('Study Guides')+heading('Study Guides','Browse by clinical topic or start with an EMS fundamentals guide.')+'<p><a class="button secondary" href="'+trailHub+'">Explore Connection Trails</a></p>'+'<section class="home-resources"><h2>Clinical topics</h2>'+groupCards(browseTopics)+'</section>'+resourceSection('EMS fundamentals',foundations,'guide')+specialtyGuideSections+'<section class="home-resources"><div class="section-bar"><h2>Resuscitation Review</h2></div>'+groupCards(tracks)+'</section></div>');
await page(paths.scenarios,'Interactive EMS Case Lab','Work through original EMS cases with staged findings and feedback.',hub('Case Lab','Work through a fictional call, one decision at a time. Get feedback before you see the next finding.',scenarios,'case'));

const comparison = '<div class="comparison"><table><caption>Which pathway fits the patient?</caption><thead><tr><th scope="col">Pathway</th><th scope="col">Practice focus</th></tr></thead><tbody><tr><th scope="row">BLS</th><td>Basic CPR, ventilation, AED use, and choking. Pediatric BLS covers infants and children after the newborn transition.</td></tr><tr><th scope="row">ACLS</th><td>Advanced adult resuscitation and peri-arrest rhythms.</td></tr><tr><th scope="row">PALS</th><td>Advanced pediatric resuscitation, including respiratory failure, shock, bradycardia, and arrest.</td></tr><tr><th scope="row">Neonatal resuscitation</th><td>The newly born infant’s transition at delivery. The pathway starts with effective ventilation when indicated.</td></tr></tbody></table></div>';
const guidelinesNote = 'Original EMS study guides, scenario drills, and practice questions based on the 2025 AHA and AHA/AAP resuscitation guidelines.';
await page(paths.resuscitation,'AHA Guideline Review for EMS',guidelinesNote,
  '<div class="wrap inner">'+breadcrumb('Resuscitation')+heading('Resuscitation Review',guidelinesNote)+'<section class="home-resources"><h2>Review tracks</h2>'+groupCards(tracks)+'</section>'+comparison+'<p class="fine-print">'+educationNote+'</p></div>');
for(const group of [...topics,...tracks]){
  const isTrack=tracks.includes(group);
  const topicPosts=posts.filter(post=>post.categories?.includes(group.slug));
  const body='<div class="wrap inner">'+breadcrumb(isTrack?'Resuscitation':'Study Guides',isTrack?paths.resuscitation:paths.guides)+heading(isTrack?group.title+' Review':group.title,group.description)
    +(group.slug==='medical-emergencies'?groupCards(topics.filter(topic=>topic.slug==='abdominal-emergencies'))+strokeLinks:'')
    +resourceSection('Study guides',guides.filter(item=>item.group===group.slug || group.guideSlugs?.includes(item.slug)),'guide')
    +(topicPosts.length?'<section class="home-resources"><div class="section-bar"><h2>Articles</h2></div><div class="resource-grid">'+topicPosts.map(postCard).join('')+'</div></section>':'')
    +(group.practiceBank?'<p><a class="button secondary" href="'+banksURL+group.practiceBank+'/">Practice '+escape(group.title)+' questions</a></p>':'')
    +resourceSection('Practice tests',tests.filter(item=>item.group===group.slug || item.coverage?.includes(group.slug)),'test')
    +resourceSection('Focused case drills',scenarios.filter(item=>item.group===group.slug || group.caseSlugs?.includes(item.slug)),'case')
    +(isTrack?'<p class="fine-print group-note">'+educationNote+'</p>':'')+'</div>';
  await page(groupURL(group.slug),isTrack?group.title+' Review Tracks':group.title+' for EMS',group.description,body);
}

const relatedTracks = {
  'out-of-hospital-birth':['nrp','Review newborn resuscitation'],
  'pediatric-respiratory-and-shock':['pals','Review pediatric advanced life support'],
  'aha-bls-review':['pals','Review pediatric advanced life support'],
  'aha-pals-review':['bls','Review pediatric basic life support'],
  'neonatal-resuscitation-review':['ob-gyn','Review out-of-hospital birth']
};
function guideEnrichment(details, prose){
  if(!details) return '';
  const table=details.comparison;
  const practice=details.practice;
  return '<section class="article-section"><div class="comparison"><table><caption>'+escape(table.title)+'</caption><thead><tr>'
    +table.columns.map(column=>'<th scope="col">'+escape(column)+'</th>').join('')
    +'</tr></thead><tbody>'+table.rows.map(([first,...rest])=>'<tr><th scope="row">'+prose(first)+'</th>'+rest.map(cell=>'<td>'+prose(cell)+'</td>').join('')+'</tr>').join('')
    +'</tbody></table></div></section><section class="article-section example" id="worked-example"><h2>'+escape(practice.title)+'</h2><p>'+prose(practice.observe)+'</p><p class="exercise-prompt">'+prose(practice.prompt)+'</p><details><summary>Reveal the reasoning</summary><p>'+prose(practice.answer)+'</p></details></section>'
    +'<section class="article-section" id="common-mistakes"><h2>Common mistakes</h2><ul class="study-list">'+details.pitfalls.map(item=>'<li>'+prose(item)+'</li>').join('')+'</ul></section>';
}
await page(paths.posts,'EMS Teaching Posts','Classroom drills and practical study ideas for EMS learners and instructors.',
  '<div class="wrap inner">'+breadcrumb('Posts')+heading('Posts','Classroom drills and practical study ideas for EMS learners and instructors.')
  +'<nav class="activity-links" aria-label="Post categories">'+postCategories.filter(category=>posts.some(post=>post.categories?.includes(category.slug))).map(category=>'<a class="button secondary" href="'+category.url+'">Browse '+escape(category.title)+'</a>').join('')+'</nav>'
  +'<section class="home-resources"><h2>All articles</h2><div class="resource-grid">'+posts.map(postCard).join('')+'</div></section></div>');
await page(studySkills.url,'EMS Study Skills and Exam Prep Strategies',studySkills.description,
  '<div class="wrap inner">'+breadcrumb(studySkills.title)+heading(studySkills.title,studySkills.description)
  +'<section class="home-resources"><h2>Study skills articles</h2><div class="resource-grid">'+studySkillsPosts.map(postCard).join('')+'</div></section>'
  +'<section class="article-section"><h2>Put your study plan to work</h2><p>Pick one topic you keep missing. Explain it from memory, work a case, and check the reasoning behind your answer.</p><ul class="study-list"><li><a href="'+paths.tests+'">Choose an EMS practice test</a></li><li><a href="'+paths.scenarios+'">Apply what you studied in Case Lab</a></li><li><a href="'+paths.posts+'">Browse all posts</a></li></ul></section></div>');
const renderStudyAnswer = (prompt,answer,prose)=>'<details class="guide-reveal"><summary>'+escape(prompt)+'</summary><p>'+prose(answer)+'</p></details>';
const renderPostBlock = {
  quote:(block,prose)=>'<blockquote><p>'+prose(block.text)+'</p></blockquote>',
  video:({id,title})=>{
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) throw new Error('Invalid YouTube video ID: '+id);
    return '<figure class="guide-video"><iframe src="https://www.youtube-nocookie.com/embed/'+id
      +'" title="'+escape(title)+'" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
      +'<figcaption><a href="https://www.youtube.com/watch?v='+id+'">Watch '+escape(title)+' on YouTube</a></figcaption></figure>';
  },
  syringePractice:block=>renderSyringePractice(block,escape),
  reveal:(block,prose)=>renderStudyAnswer(block.prompt,block.answer,prose),
  paragraph:(block,prose)=>'<p>'+prose(block.text)+'</p>',
  heading:block=>'<h2>'+escape(block.text)+'</h2>',
  subheading:block=>'<h3>'+escape(block.text)+'</h3>',
  link:block=>'<p><a class="inline-link" href="'+escape(block.href)+'">'+escape(block.label)+'</a></p>',
  image:(block,prose)=>'<figure><img src="/assets/'+encodeURIComponent(block.file)+'" alt="'+escape(block.alt)+'"'+(block.width&&block.height?' width="'+block.width+'" height="'+block.height+'"':'')+' loading="lazy">'+(block.caption?'<figcaption>'+prose(block.caption)+'</figcaption>':'')+'</figure>',
  audio:block=>'<figure class="post-audio"><audio controls preload="none" aria-label="'+escape(block.label)+'" src="/assets/'+encodeURIComponent(block.file)+'"></audio><figcaption><a href="/assets/'+encodeURIComponent(block.file)+'" download>Download the lecture audio (MP3)</a></figcaption></figure>',
  transcript:(block,prose)=>'<details class="guide-reveal" id="lecture-transcript"><summary>Read the edited lecture transcript</summary><p>Condensed for reading, with clinical terminology and protocol details clarified. Times mark the corresponding parts of the recording.</p>'+block.sections.map(([title,paragraphs])=>'<h3>'+escape(title)+'</h3>'+paragraphs.map(text=>'<p>'+prose(text)+'</p>').join('')).join('')+'</details>',
  download:block=>'<p><a class="inline-link" href="/assets/'+encodeURIComponent(block.file)+'" download>'+escape(block.label)+'</a></p>',
  list:(block,prose)=>{
    const tag = block.ordered ? 'ol' : 'ul';
    return '<'+tag+' class="study-list">'+block.items.map(item=>'<li>'+prose(item)+'</li>').join('')+'</'+tag+'>';
  }
};
for(const post of posts){
  const url = postURL(post.slug);
  const prose = keywordLinker(url);
  const categories = categoriesForPost(post).map(category=>'<a href="'+category.url+'">'+escape(category.title)+'</a>');
  const categoryLinks = categories.length?'<p class="article-byline">Browse '+categories.join(' · ')+'</p>':'';
  const related=(post.related??[]).map(slug=>guidesBySlug.get(slug));
  const relatedSection=related.length ? '<section class="article-section"><h2>Related study guides</h2><ul class="study-list">'+related.map(guide=>'<li><a href="'+guideURL(guide.slug)+'">'+escape(guide.title)+'</a></li>').join('')+'</ul></section>' : '';
  const render=block=>renderPostBlock[block.type](block,prose);
  const blocks=post.blocks.map(render);
  const article=blocks.join('');
  const title=heading(post.title,post.showSummary===false?'':post.summary,{byline:true,metadata:articleMetadata(url,article)});
  const content=post.module
    ? learningModule(post,title,blocks,escape)+categoryLinks
    : '<article class="quiz-column">'+title+categoryLinks+'<div class="post-content">'+article+'</div>';
  const body='<div class="wrap inner">'+breadcrumb('Posts',paths.posts)+content+abdominalReading(url)+relatedAssessmentLink(url)+relatedSection+(post.refs?.length?sources(post.refs):'')+(post.module?'':'</article>')+'</div>';
  const postImage = post.blocks.find(block=>block.type==='image');
  const postVideo = post.blocks.find(block=>block.type==='video');
  const shareImage = postVideo ? videoThumbnail(postVideo) : postImage ? assetURL(postImage.file) : undefined;
  await page(url,post.title,post.summary,body,{headline:post.title,parent:['Posts',paths.posts],shareImage,...(post.module?{script:'learning-module.js'}:{})});
}
function guideContents(chapters, details, hasTrails, hasRecall){
  const links = chapters.map(([title],index) => ['section-'+(index+1),title]);
  if(hasRecall) links.push(['test-your-reasoning','Test your reasoning']);
  if(details) links.push(['worked-example','Worked example'],['common-mistakes','Common mistakes']);
  if(hasTrails) links.push(['related-trails','Related Connection Trails']);
  return '<nav class="guide-contents" aria-label="On this page"><h2>On this page</h2><ul class="study-list">'+links.map(([id,title])=>'<li><a href="#'+id+'">'+escape(title)+'</a></li>').join('')+'</ul></nav>';
}
const guideImages = new Set();
const renderGuideBlock = {
  video: ({id,title,creator,watchFor})=>{
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) throw new Error('Invalid YouTube video ID: '+id);
    const watch = 'https://www.youtube.com/watch?v='+id;
    return '<figure class="guide-video"><iframe src="https://www.youtube-nocookie.com/embed/'+id
      +'" title="'+escape(title)+'" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
      +'<figcaption><a href="'+watch+'">'+escape(title)+' on YouTube</a> · '+escape(creator)
      +'. '+escape(watchFor)+'</figcaption></figure>';
  },
  syringePractice:block=>renderSyringePractice(block,escape),
  p: (text,prose)=>'<p>'+prose(text)+'</p>',
  reference: ([href,label])=>'<p><small>Source · <a href="'+escape(href)+'">'+escape(label)+'</a></small></p>',
  h3: (text,prose)=>'<h3>'+prose(text)+'</h3>',
  callout: (text,prose)=>'<p class="guide-callout">'+prose(text)+'</p>',
  ul: (items,prose)=>renderGuideList('ul',items,prose),
  ol: (items,prose)=>renderGuideList('ol',items,prose),
  figure: ({file,alt,caption,width,height,credit})=>{
    guideImages.add(file);
    const url = '/assets/'+encodeURIComponent(file);
    const attribution = credit
      ? ' <small>Source: <a href="'+escape(credit[1])+'">'+escape(credit[0])+'</a>. <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Converted to WebP and resized where needed.</small>'
      : '';
    return '<figure class="guide-figure"><img src="'+url+'" width="'+width+'" height="'+height+'" loading="lazy" alt="'+escape(alt)+'"><figcaption>'+escape(caption)+attribution+' <a href="'+url+'">Open full size</a></figcaption></figure>';
  },
  reveal: ([prompt,answer],prose)=>renderStudyAnswer(prompt,answer,prose),
  strokeExam: ([id,label])=>'<div class="player" id="practice-'+escape(id)+'" data-stroke-exam="'+escape(id)+'" role="region" aria-label="'+escape(label)+'"></div><noscript><p>Enable JavaScript to practice this exam. The assessment notes and references are available below.</p></noscript>',
  unfold: ([label,blocks],prose)=>'<details class="guide-reveal"><summary>'+escape(label)+'</summary>'+renderGuideBlocks(blocks,prose)+'</details>'
};
function renderGuideList(tag,items,prose){
  return '<'+tag+' class="study-list">'+items.map(([label,text])=>'<li><strong>'+prose(label)+'</strong> '+prose(text)+'</li>').join('')+'</'+tag+'>';
}
function renderGuideBlocks(blocks,prose){
  return blocks.map(([type,value])=>renderGuideBlock[type](value,prose)).join('');
}
function guideLesson([title,body],index,prose){
  const content = Array.isArray(body) ? renderGuideBlocks(body,prose) : '<p>'+prose(body)+'</p>';
  return '<section class="article-section guide-lesson" id="section-'+(index+1)+'"><h2>'+escape(title)+'</h2>'+content+'</section>';
}
for(const guide of guides){
  const url = guideURL(guide.slug);
  const prose = keywordLinker(url);
  const related = relatedTracks[guide.slug];
  const labLink = guide.slug==='paramedic-serial-12-lead-ecg' ? '<a class="inline-link" href="'+ecgLabURL+'">Practice in the ECG Lab</a>' : '';
  const practiceURL = testURL(guide.practice);
  const practiceLabel = practiceURL===emtPracticeURL ? 'Take the mixed EMT practice test' : 'Take a practice test';
  const caseLink = guide.slug===airwayGuideSlug ? breathingCaseLink+aemtPracticeLink
    : '<a class="inline-link" href="'+caseURL(guide.scenario)+'">Work a related case</a>';
  const nextGuide = guide.nextGuide && guidesBySlug.get(guide.nextGuide);
  if (guide.nextGuide && !nextGuide) throw new Error('Unknown next guide: '+guide.nextGuide);
  const continueReading = nextGuide
    ? '<nav class="article-section" aria-label="Continue the EMT assessment sequence"><h2>Read next</h2><a class="inline-link" href="'+guideURL(nextGuide.slug)+'">'+escape(nextGuide.title)+'</a></nav>' : '';
  const details = guideDetails[guide.slug];
  const depth = guideDepth[guide.slug];
  const trails = trailsForGuide(guide.slug);
  const chapters = [...guide.sections,...(depth?.chapters ?? [])];
  const relatedTrails = trails.length
    ? '<section class="article-section" id="related-trails"><h2>Related Connection Trails</h2><ul class="study-list">'+trails.map(trail=>'<li><a href="'+trailURL(trail.slug)+'">'+escape(trail.title)+'</a><br>'+escape(trail.subtitle)+'</li>').join('')+'</ul></section>' : '';
  const takeaways = details ? '<section class="article-section takeaways"><h2>What you should be able to do</h2><ul class="study-list">'+details.takeaways.map(item=>'<li>'+prose(item)+'</li>').join('')+'</ul></section>' : '';
  const contents = guideContents(chapters,details,trails.length,Boolean(depth?.check));
  const lessons = chapters.map((chapter,index)=>guideLesson(chapter,index,prose)).join('');
  const [prompt,answer] = depth?.check ?? [];
  const recall = prompt ? '<section class="article-section example" id="test-your-reasoning"><h2>Test your reasoning</h2><p>'+prose(prompt)+'</p><details><summary>Reveal the reasoning</summary><p>'+prose(answer)+'</p></details></section>' : '';
  const enrichment = guideEnrichment(details,prose);
  const featuredVideo = guide.slug===abdominalGuideSlug
    ? '<section class="article-section" id="'+acuteAbdomenAnchor+'"><h2>'+escape(acuteAbdomenVideo.title)+'</h2>'+renderPostBlock.video(acuteAbdomenVideo)+'<p><a class="button primary" href="/posts/the-acute-abdomen/">Start the abdominal pain module</a></p></section>' : '';
  const metadata = articleMetadata(url,featuredVideo+takeaways+lessons+recall+enrichment);
  const body = '<div class="wrap inner">'+resourceBreadcrumb(guide,'Study Guides',paths.guides)+'<div class="article-layout"><article><div class="page-heading"><span class="tag">'+escape(guide.category)+'</span><h1>'+escape(guide.title)+'</h1>'+authorByline+metadata+'<p>'+escape(guide.subtitle)+'</p></div>'+featuredVideo+takeaways+contents+lessons+recall+enrichment+continueReading+abdominalReading(url)+relatedAssessmentLink(url)+relatedTrails+sources(guide.refs??(guide.slug==='oxygenation-vs-ventilation'?[fda]:[]))+'</article><aside class="related"><h2>Put it into practice</h2><a class="button primary" href="'+practiceURL+'">'+practiceLabel+'</a>'+caseLink+labLink+(related?'<a class="inline-link" href="'+groupURL(related[0])+'">'+related[1]+'</a>':'')+'</aside></div></div>';
  await page(url,guide.searchTitle??guide.title,guide.metaDescription??guide.subtitle,body,{
    ...guide.interactive,headline:guide.title,parent:resourceParent(guide,'Study Guides',paths.guides)
  });
}
for(const test of tests){
  const {timedMinutes,subjects,preview} = test;
  const coverage = subjects ? '<details class="guide-reveal"><summary>Topics covered</summary><ul class="study-list">'+subjects.map(subject=>'<li>'+escape(subject)+'</li>').join('')+'</ul></details>' : '';
  const sample = preview ? '<details class="guide-reveal"><summary>Sample question</summary><p>'+escape(preview.prompt)+'</p><ul class="study-list">'+preview.choices.map(choice=>'<li>'+escape(choice)+'</li>').join('')+'</ul>'+renderStudyAnswer('Show the answer and reasoning',preview.choices[preview.correct]+' '+preview.rationale,escape)+'</details>' : '';
  const airwayReview = testURL(test.slug)===aemtPracticeURL
    ? '<section class="article-section"><h2>Review airway concepts</h2><ul class="study-list"><li>'+airwayGuideLink+'</li><li>'+breathingCaseLink+'</li></ul></section>' : '';
  const intro=test.intro??('Practice '+test.questions.length+' questions on '+test.category.toLowerCase()+' and get an explanation for every answer.');
  const examOptions=timedMinutes?'<fieldset class="mode-select"><legend>Choose practice mode</legend><label><input name="mode" type="radio" value="review" checked> Review with feedback</label><label><input name="mode" type="radio" value="timed"> Timed · '+timedMinutes+' minutes</label></fieldset>':'';
  const body='<div class="wrap inner">'+resourceBreadcrumb(test,'Practice Tests',paths.tests)+'<div class="quiz-column"><div class="page-heading"><span class="tag">'+escape(test.category)+'</span><h1>'+escape(test.title)+'</h1><p>'+intro+'</p>'+'<div class="hero-meta">'+metaIcon('layers',learnerLabel(test,'test'))+'</div></div>'+coverage+sample+'<section class="player" id="player"><div class="player-start"><p>'+ (timedMinutes?'Review mode explains each answer as you go. Timed mode shows explanations when you finish.':'See the explanation after each answer, then compare your results at the end.')+'</p>'+examOptions+'<button type="button" id="start" class="button primary">Start practice</button></div></section><noscript><p>Enable JavaScript to take the interactive quiz. You can still read the <a href="'+guideURL(test.guide)+'">related study guide</a>.</p></noscript><p class="fine-print">Original practice questions for self-study. Scores show performance on this set.</p><a class="inline-link" href="'+guideURL(test.guide)+'">Read the related study guide</a>'+airwayReview+sources(test.refs)+'</div></div>';
  const questions=test.questions.map(q=>({...q,guide:guideURL(q.guide??test.guide)}));
  await page(testURL(test.slug),test.searchTitle??test.title,test.metaDescription??intro,body,{parent:resourceParent(test,'Practice Tests',paths.tests),script:'player.js',data:{kind:'quiz',questions,timedMinutes,topicResults:test.topicResults}});
}
for(const [slug,assessment] of assessmentAliases){
  const target = testURL(assessment);
  await page(paths.tests+slug+'/','Practice Test','Continue to the full practice test.',
    '<div class="wrap inner">'+heading('Continue to the practice test','This topic is covered in a longer assessment.')
    +'<a class="button primary" href="'+target+'">Open the practice test</a></div>',{index:false});
}
for(const item of scenarios){
  const briefing = item.briefing
    ? '<section class="article-section case-briefing"><h2>Briefing</h2>'+item.briefing.map(paragraph=>'<p>'+escape(paragraph)+'</p>').join('')
      +'<h3>What to practice</h3><ul class="study-list">'+item.objectives.map(objective=>'<li>'+escape(objective)+'</li>').join('')+'</ul></section>' : '';
  const caseReview = item.slug===breathingCaseSlug
    ? '<section class="article-section"><h2>Review the airway decisions</h2><ul class="study-list"><li>'+airwayGuideLink+'</li><li>'+aemtPracticeLink+'</li></ul></section>'
    : '<a class="inline-link" href="'+guideURL(item.guide)+'">Read the related study guide</a>';
  const introduction = item.stages.length+' decisions with new findings between steps.'+(item.debrief ? ' A debrief follows the last decision.' : '');
  const main='<div class="wrap inner">'+resourceBreadcrumb(item,'Case Lab',paths.scenarios)+'<div class="quiz-column"><div class="page-heading"><span class="tag">'+escape(item.category)+'</span><h1>'+escape(item.title)+'</h1><p>'+escape(item.summary)+'</p>'+'<div class="hero-meta">'+metaIcon('layers',learnerLabel(item,'case'))+'</div></div>'+briefing+'<section class="player" id="player"><div class="player-start"><p>'+escape(introduction)+'</p><button type="button" id="start" class="button primary">'+(item.briefing?'Start case':'Start drill')+'</button></div></section><noscript><p>Enable JavaScript to work the interactive case, or read the <a href="'+guideURL(item.guide)+'">related study guide</a>.</p></noscript><p class="fine-print">Fictional case for EMS case discussion and self-study.</p>'+caseReview+sources(item.refs??(item.slug==='shortness-of-breath'?[fda,manualVentilation]:[]))+'</div></div>';
  const questions=item.stages.map(([stage,context,prompt,choices,correct,rationale])=>({stage,context,prompt,choices,correct,rationale,guide:guideURL(item.guide)}));
  await page(caseURL(item.slug),item.title,item.summary,main,{parent:resourceParent(item,'Case Lab',paths.scenarios),script:'player.js',data:{kind:'case',questions,debrief:item.debrief}});
}
await buildStudyLibrary({page,heading,breadcrumb,escape,sources});
// Monitor simulator is temporarily unpublished; retain its source for refinement.
// Remove stale built files so the direct URL and simulator assets are unavailable.
for(const retired of ['monitor-simulator','review-wheel']){
  await rm(join('dist',labURL.slice(1),retired),{recursive:true,force:true});
}

await buildECGLab({page,heading,breadcrumb,escape,sources});
await buildPracticeBanks({page,heading,breadcrumb,escape,sources});
const guideAliases = {
  'endocrine-hematologic-emergencies':'diabetes diabetic emergencies glucose DKA HHS hyperglycemia hypoglycemia dextrose D10 D50 glucagon sickle cell hemophilia',
  'gastrointestinal-urologic-emergencies':'acute abdomen abdominal pain GI bleed hematemesis melena AAA kidney stone renal colic urinary catheter dialysis hyperkalemia',
  'neurologic-emergencies':'NIHSS NIH Stroke Scale BE FAST BEFAST last known well',
  'oxygenation-vs-ventilation':'CPAP BiPAP positive pressure',
  'emt-patient-reassessment':'PCR ePCR narrative patient care report example',
  'paramedic-waveform-capnography':'EtCO2 ETCO₂ capnography waveform troubleshooting'
};
const catalog=[
  ...studyLibrarySearch,
  ...bankSearch,
  {url:strokeGuideURL+'#practice-befast',title:'BE FAST Stroke Simulation',category:'Neurologic emergencies',description:'Practice stroke screening and last known well in two simulated calls.',type:'Simulation',keywords:'BEFAST BE-FAST'},
  {url:strokeGuideURL+'#practice-nihss',title:'NIH Stroke Scale Practice',category:'Neurologic emergencies',description:'Score all 15 NIHSS entries using simulated exam findings.',type:'Simulation',keywords:'NIHSS stroke'},

  {url:studySkills.url,title:studySkills.title,category:'EMS education',description:studySkills.description,type:'Article collection',keywords:'academic skills study habits learning NREMT registry'},
  ...posts.map(post=>({url:postURL(post.slug),title:post.title,category:categoriesForPost(post).map(category=>category.title).join(' · ')||'EMS teaching',description:post.summary,type:'Post'})),
  {url:paths.resuscitation,title:'Resuscitation Review',category:'AHA guideline review',description:guidelinesNote,type:'Review hub',keywords:'BLS ACLS PALS NRP neonatal'},
  ...[...topics,...tracks].map(item=>({url:groupURL(item.slug),title:item.title,category:tracks.includes(item)?'Resuscitation':'Clinical topics',description:item.description,type:'Topic',keywords:item.slug==='nrp'?'NRP newborn AHA AAP':item.slug==='ob-gyn'?'OB/GYN obstetrics postpartum':' '})),
  ...guides.map(x=>({url:guideURL(x.slug),title:x.title,category:x.category,description:x.subtitle,type:'Study guide',keywords:[x.group,guideAliases[x.slug]].join(' '),headings:[...x.sections,...(guideDepth[x.slug]?.chapters??[])].map(([title])=>title).join(' ')})),
  ...tests.map(x=>({url:testURL(x.slug),title:x.title,category:x.category,description:x.intro??x.questions.length+' practice questions with explanations',type:'Practice test',keywords:[x.group,learnerKeywords(x,'test'),x.topicResults?'NREMT national registry exam mixed review':''].join(' ')})),
  ...scenarios.map(x=>({url:caseURL(x.slug),title:x.title,category:x.category,description:x.summary,type:x.briefing?'Unfolding case':'Case drill',keywords:[x.group,learnerKeywords(x,'case')].join(' ')}))
];
if (educatorsEnabled) {
  catalog.unshift({url:educatorsURL,title:'EMS Instructor Resources',category:'Classroom activities',description:'Assign a BE FAST stroke case or run an ECG rhythm discussion with your class.',type:'Teaching resource',keywords:'lesson plan training educator worksheets'});
}
await page('/search/','Search','Search ParamedicsLab’s EMT study guides, practice tests, and cases.','<div class="wrap inner"><div class="page-heading"><h1>Search ParamedicsLab</h1><p>Find a guide, quiz, case, or post by topic.</p></div><div class="search-page">'+search()+'<p id="search-status" aria-live="polite"></p><div id="search-results" class="search-results"></div><noscript><p>Browse <a href="/study-guides/">study guides</a>, <a href="/practice-tests/">practice tests</a>, or <a href="/case-lab/">cases</a>.</p></noscript></div></div>',{index:false,data:catalog,script:'search.js'});
await page('/about/','About ParamedicsLab and Eric McCullough','Meet Eric McCullough, Paramedic, M.Ed., and learn about the EMS education resources on ParamedicsLab.','<div class="wrap inner"><div class="quiz-column"><div class="page-heading"><h1>About ParamedicsLab</h1><p>EMS education for EMT, AEMT, and paramedic learners.</p></div><section class="article-section" id="eric-mccullough"><h2>'+escape(authorName)+'</h2><p>I’ve spent 23 years in EMS and have taught at all levels for 15 years. I currently work as an EMS instructor, preceptor, and field paramedic.</p></section><section class="article-section"><h2>How to use the library</h2><p>Start with a study guide, practice with feedback, and apply what you learned to a worked call. Instructors can share individual resources directly with a class.</p></section><section class="article-section"><h2>How the material is built</h2><p>Practice questions and fictional cases are original. Study guides link to educational standards and related sources so you can follow the reasoning.</p></section>'+sources([[registry,'National Registry examination content']])+'</div></div>');
await buildSiteInformation({page,heading,educatorsURL:educatorsEnabled ? educatorsURL : null});
await mkdir('dist/assets',{recursive:true});
for(const file of ['learning-module.js','learning-module.css','site.css','review-wheel.js','missed-question.js','stemi-localization.js','syringe-practice.js','player.js','order-practice.js','bank-player.js','ecg-lab.js','stroke-exam.js','search.js','header-search.js','mark.svg','ambulance-training.webp','ambulance-training-640.webp']) await copyFile('src/'+file,'dist/assets/'+file);
const postImages=new Set(posts.flatMap(post=>post.blocks.filter(block=>block.type==='image').map(block=>block.file)));
postImages.delete('ambulance-training.webp');
if(postImages.size){
  const available=await readdir('src/post-images');
  for(const file of postImages){
    if(!available.includes(file)) throw new Error('Missing post image '+file);
    await copyFile(join('src/post-images',file),join('dist/assets',file));
  }
}
const postMedia = new Set(posts.flatMap(post=>post.blocks.filter(block=>block.type==='audio'||block.type==='download').map(block=>block.file)));
for (const file of postMedia) await copyFile(join('src/post-media',file),join('dist/assets',file));
for (const file of [...guideImages,...stemiAssets]) await copyFile(join('src/guide-images',file),join('dist/assets',file));
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+written.map(url=>{
  const {dateModified} = articleDates(url);
  return '  <url><loc>'+escape(origin+url)+'</loc>'+(dateModified?'<lastmod>'+escape(dateModified)+'</lastmod>':'')+'</url>';
}).join('\n')+'\n</urlset>\n');
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
await rm(join('dist','posts','anaphylaxis-ems-video'),{recursive:true,force:true});
const redirects = await readFile('src/_redirects','utf8');
const educatorsRedirect = educatorsEnabled ? '' : `${educatorsURL.slice(0,-1)} ${paths.guides} 302
${educatorsURL} ${paths.guides} 302
`;
if (!educatorsEnabled) await rm(join('dist',educatorsURL.slice(1)),{recursive:true,force:true});
await writeFile('dist/_redirects',redirects+educatorsRedirect);
