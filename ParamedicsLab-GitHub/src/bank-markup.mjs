const reveal = (question,escape) => '<details class="study-reveal"><summary>Reveal the answer and rationale</summary><p><strong>'
  +escape(Array.isArray(question.answer)?question.answer.join(question.type==='order'?' → ':', '):question.answer)
  +'</strong></p><p>'+escape(question.rationale)+'</p></details>';

function questionMarkup(question,index,escape,mediaURL,step){
  const number = index+1;
  const isCase = Boolean(step);
  const title = isCase ? 'Step '+step.number+' of '+step.total : 'Question '+number;
  const heading = isCase ? 'h3' : 'h2';
  const label = '<'+heading+' id="question-'+number+'" tabindex="-1">'+title+'</'+heading+'>';
  const prompt = '<p id="prompt-'+number+'">'+escape(question.q)+'</p>';
  const image = question.image
    ? '<img class="bank-media-image" loading="lazy" src="'+escape(mediaURL(question.image))+'" alt="'+escape(question.imageAlt)+'">' : '';
  const audio = question.audio
    ? '<audio class="bank-media-audio" controls preload="none" aria-label="Audio for '+title.toLowerCase()+'" src="'+escape(mediaURL(question.audio))+'"></audio>' : '';
  const media = image || audio ? '<div class="bank-media">'+image+audio+'</div>' : '';
  if(question.type==='open-review') return '<section class="article-section bank-question">'+label+prompt+media+reveal(question,escape)+'</section>';

  let controls;
  const controlType = question.type==='multiple'?'checkbox':'radio';
  if(question.type==='order'){
    const options = question.options.map((answer,choice)=>'<option value="'+choice+'">'+escape(answer)+'</option>').join('');
    controls = question.options.map((_,choice)=>'<label><span>Position '+(choice+1)+'</span><select name="answer" required><option value="">Choose an action</option>'+options+'</select></label>').join('');
  }else if(question.type==='text'){
    controls = '<label for="response-'+number+'">Your answer</label><input id="response-'+number+'" type="text" name="answer" autocomplete="off" required>';
  }else{
    controls = question.options.map((answer,choice)=>'<label><input type="'+controlType+'" name="answer" value="'+choice+'"> '+escape(answer)+'</label>').join('');
  }
  const fallback = question.options ? '<ol class="study-list">'+question.options.map(answer=>'<li>'+escape(answer)+'</li>').join('')+'</ol>' : '';
  const findings = question.findings ? '<p class="bank-findings">'+escape(question.findings)+'</p>' : '';
  const opening = '<section class="article-section bank-question"'+(isCase?' data-bank-step'+(step.number>1?' hidden':''):'')+'>';
  const next = isCase && step.number<step.total ? '<button type="button" class="button primary bank-next" hidden>Next step</button>' : '';
  return opening+label+findings+prompt+media
    +'<form hidden data-bank-question="'+index+'" aria-labelledby="question-'+number+' prompt-'+number+'"><fieldset><legend>'
    +({multiple:'Select all that apply',text:'Type the term',single:'Choose one answer',order:'Choose an action for each position'}[question.type])
    +'</legend>'+controls+'</fieldset><button type="submit" class="button secondary">Check answer</button><p class="bank-feedback" role="status"></p>'+next+'</form>'
    +'<noscript>'+fallback+reveal(question,escape)+'</noscript></section>';
}

export function renderBankQuestions(questions,escape,mediaURL){
  const chunks = [];
  for(let index=0;index<questions.length;){
    const first = questions[index];
    if(!first.scenario){
      chunks.push(questionMarkup(first,index,escape,mediaURL));
      index++;
      continue;
    }
    let end = index+1;
    while(questions[end]?.scenario === first.scenario) end++;
    const steps = questions.slice(index,end).map((question,offset)=>
      questionMarkup(question,index+offset,escape,mediaURL,{number:offset+1,total:end-index})).join('');
    chunks.push('<section class="bank-scenario"><h2>'+escape(first.scenario)+'</h2><noscript><p>Enable JavaScript to reveal the later steps.</p></noscript>'+steps+'</section>');
    index=end;
  }
  return '<p class="fine-print" data-bank-progress hidden aria-live="polite"></p>'+chunks.join('');
}
