import {levelLabels,sampleCSV} from './question-authoring.mjs';

const aboutDescription = 'Meet Eric, the paramedic and EMS instructor behind ParamedicsLab.';
export const aboutSearch = {url:'/about/',title:'About Eric and ParamedicsLab',description:aboutDescription,type:'About',category:'ParamedicsLab'};

export async function buildAuthorPages({page,breadcrumb,heading,escape,writeFile,mkdir}){
  const about = '<div class="wrap inner">'+breadcrumb('About')+'<article class="quiz-column about-eric">'
    +heading('Hi, I’m Eric', 'I’m a paramedic and EMS instructor. I built ParamedicsLab for students learning to think through a call.')
    +'<div class="about-background"><p>I’ve worked in medicine for about 23 years and taught for about 16. I teach EMT, Advanced EMT, and Paramedic students. I have a bachelor’s degree in English and a master’s degree in education.</p></div>'
    +'<section class="article-section"><h2>How I teach</h2><p>In a scenario, I give students time to work through the call before we debrief. We talk through what they noticed, what they assumed, and which finding should have changed the plan. If they got stuck, we go back to the moment they got stuck and work it again.</p><p>The lesson I most want students to remember is responsibility. Take responsibility for what you know, recognize the gaps, and ask the next question that will help you make a better decision.</p></section>'
    +'<section class="article-section"><h2>Why I built ParamedicsLab</h2><p>I wanted one place for students to read a guide, practice what they learned, and then apply it to a call with changing findings. The study paths let EMT, Advanced EMT, and Paramedic students work at the right depth for their training.</p><p>The scenarios and practice questions are teaching material. When you review an answer, ask yourself why it fits the findings and what new information would make you choose differently.</p></section>'
    +'<div class="hero-actions"><a class="button primary" href="/levels/">Find your study level</a><a class="button secondary" href="/case-lab/">Work a case</a></div></article></div>';
  await page('/about/','About Eric and ParamedicsLab',aboutDescription,about);

  const options = Object.entries(levelLabels).map(([id,title])=>'<option value="'+id+'">'+escape(title)+'</option>').join('');
  const examples = [
    ['single','One correct choice','B'],
    ['multiple','Two or more correct choices','A,C'],
    ['order','All choices in the correct sequence','C>A>B']
  ];
  const types = '<ul class="study-list">'+examples.map(([type,meaning,answer])=>'<li><code>'+type+'</code> · '+meaning+' · <code>'+escape(answer)+'</code></li>').join('')+'</ul>';
  const intro = 'Draft questions in a spreadsheet, then paste or import them as a batch to preview and export a bank.';
  const workshop = '<div class="wrap inner">'+breadcrumb('Study Tools','/study-tools/')+'<div class="quiz-column">'+heading('Question Workshop',intro)
    +'<section class="article-section"><h2>Spreadsheet template</h2><p>Use one row per question. Separate choices with a vertical bar and put the correct letters in the answer column.</p>'+types
    +'<p>For an unfolding scenario, put the same scenario name on consecutive rows. Add the new information in the findings column for each step.</p>'
    +'<div class="hero-actions"><a class="button secondary" href="/assets/question-bank-template.csv" download>Download CSV template</a>'
    +'<button class="button secondary" type="button" id="use-example">Load example</button></div></section>'
    +'<form id="question-workshop" class="workshop-form"><div class="workshop-fields">'
    +'<label>Bank title<input name="title" required maxlength="120"></label>'
    +'<label>URL name <span class="fine-print">Optional for a new bank</span><input name="slug" maxlength="80" placeholder="trauma-review"></label>'
    +'<label>Study level<select name="level">'+options+'</select></label>'
    +'<label>Short description<input name="description" required maxlength="280"></label></div>'
    +'<label>Paste spreadsheet rows with headers<textarea name="rows" rows="12" required spellcheck="false" placeholder="type, prompt, choices, answer, rationale, scenario, findings"></textarea></label>'
    +'<label>Or import a CSV or TSV file<input id="question-file" type="file" accept=".csv,.tsv,text/csv,text/tab-separated-values"></label>'
    +'<p class="fine-print">Drafts stay in this browser. Save your spreadsheet and use fictional scenarios.</p>'
    +'<div class="hero-actions"><button type="submit" class="button primary">Preview bank</button>'
    +'<button type="button" class="button secondary" id="download-bank" disabled>Download bank JSON</button></div>'
    +'<p id="workshop-status" role="status"></p></form>'
    +'<section id="workshop-preview" aria-label="Student preview" hidden></section>'
    +'<section class="article-section"><h2>Publish a bank</h2><p>Upload the exported JSON to the <a href="https://github.com/teachermedic/paramedicslab/tree/main/ParamedicsLab-GitHub/src/question-banks">question-banks folder in GitHub</a> on a branch, then open a pull request. Once merged and deployed, the bank appears under its study level and in search. Keep the same URL name when updating an existing bank.</p></section>'
    +'<noscript><p>Enable JavaScript to preview and export question banks.</p></noscript></div></div>';
  await page('/study-tools/question-workshop/','Question Workshop',intro,workshop,
    {index:false,data:{sampleCSV},script:'question-workshop.js'});
  await mkdir('dist/assets',{recursive:true});
  await writeFile('dist/assets/question-bank-template.csv',sampleCSV);
}
