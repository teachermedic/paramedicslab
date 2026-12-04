const player = document.querySelector('#player');
const {kind,questions,timedMinutes,topicResults,debrief} = JSON.parse(document.querySelector('#page-data').textContent);
const startMarkup = player.innerHTML;
let mode = 'review';
let indexes = [];
let position = 0;
let responses = new Map();
let checked = false;
let timer;
let deadline;

const el=(tag, text, css)=> {
  const node=document.createElement(tag);
  if (text) node.textContent=text;
  if (css) node.className=css;
  return node;
};
function button(label, css, click) {
  const node=el('button',label,css);
  node.type='button';
  node.addEventListener('click',click);
  return node;
}
function begin(selectedMode='review', subset=questions.map((_,i)=>i)) {
  clearInterval(timer);
  mode=selectedMode;
  indexes=subset;
  position=0;
  responses=new Map();
  checked=false;
  deadline=Date.now()+timedMinutes*60*1000;
  render();
  if(mode==='timed' && document.querySelector('#practice-timer')) timer=setInterval(updateTimer,500);
}
function focusHeading(heading) {
  heading.tabIndex=-1;
  heading.focus({preventScroll:true});
}
function updateTimer() {
  const output=document.querySelector('#practice-timer');
  if(!output) return;
  const seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));
  output.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  if(seconds===0) finish(true);
}
function advance() {
  if(position===indexes.length-1){finish();return;}
  position++;
  checked=false;
  render();
}
function render() {
  const current=indexes[position];
  const item=questions[current];
  const progress=el('div',null,'quiz-progress');
  progress.append(el('span',(kind==='case'?'Decision ':'Question ')+(position+1)+' of '+indexes.length));
  if(mode==='timed'){
    const counter=el('span',null,'timer');
    counter.id='practice-timer';
    counter.setAttribute('role','timer');
    progress.append(counter);
  }
  const bar=el('progress',null,'quiz-bar');
  bar.max=indexes.length;
  bar.value=position+1;
  bar.setAttribute('aria-label','Practice progress');
  const box=el('fieldset',null,'choices');
  const heading=el('legend',item.prompt);
  box.append(heading);
  const actions=el('div',null,'player-actions');
  const check=button(mode==='timed'?'Save and continue':'Check answer','button primary',()=>{
    const selected=box.querySelector('input:checked');
    if(!selected) return;
    responses.set(current,Number(selected.value));
    if(mode==='timed'){advance();return;}
    checked=true;
    render();
  });
  check.disabled=true;
  for(const [i,choice] of item.choices.entries()){
    const row=el('label',null,'choice');
    const input=el('input');
    input.type='radio';
    input.name='choice';
    input.value=i;
    input.checked=responses.get(current)===i;
    input.disabled=checked;
    input.addEventListener('change',()=>{check.disabled=false;});
    if(checked && i===item.correct) row.classList.add('is-correct');
    if(checked && i===responses.get(current) && i!==item.correct) row.classList.add('is-incorrect');
    row.append(input,el('span',choice));
    box.append(row);
  }
  const result=el('div',null,'feedback');
  if(checked){
    const heading=el('strong',responses.get(current)===item.correct?'Correct':'Review this answer');
    result.append(heading,el('p',item.rationale));
    actions.append(button(position===indexes.length-1?'See results':'Continue','button primary',advance));
  }else{
    actions.append(check);
    if(mode==='timed') actions.append(button(position===indexes.length-1?'Finish without answering':'Skip question','button secondary',advance));
  }
  player.replaceChildren(progress,bar);
  if(item.context) player.append(el('h2',item.stage,'stage'),el('p',item.context,'case-context'));
  player.append(box);
  if(checked) player.append(result);
  player.append(actions);
  if(checked) focusHeading(result.firstElementChild);
  else focusHeading(heading);
  if(mode==='timed') updateTimer();
}
function showTopicResults() {
  const scores = new Map();
  for (const index of indexes) {
    const q = questions[index];
    if (!scores.has(q.topic)) scores.set(q.topic, {correct:0,total:0,guide:q.guide});
    const score = scores.get(q.topic);
    score.total++;
    if (responses.get(index) === q.correct) score.correct++;
    else if (!score.missedGuide) score.missedGuide=q.guide;
  }
  const section = el('section',null,'topic-results');
  section.append(el('h3','Results by subject'));
  const list = el('ul');
  const needsReview = [...scores].filter(([,score])=>score.correct<score.total)
    .sort(([,a],[,b])=>a.correct/a.total-b.correct/b.total || (b.total-b.correct)-(a.total-a.correct));
  if (needsReview.length) {
    const [topic,score] = needsReview[0];
    const next = el('p',null,'topic-next');
    const link = el('a','Review '+topic,'button secondary');
    link.href=score.missedGuide??score.guide;
    next.append(el('strong','Suggested next step '),link);
    section.append(next);
  }
  for (const [topic,score] of scores) {
    const row = el('li');
    row.append(el('strong',topic),el('span',score.correct+' of '+score.total+' correct'));
    if (score.correct < score.total) {
      const link = el('a','Study '+topic,'inline-link');
      link.href = score.guide;
      row.append(link);
    }
    list.append(row);
  }
  section.append(list);
  return section;
}
function finish(expired=false) {
  clearInterval(timer);
  const missed=indexes.filter(i=>responses.get(i)!==questions[i].correct);
  const score=indexes.length-missed.length;
  const heading=el('h2',expired?'Time is up':kind==='case'?'Case debrief':'Practice results');
  const summary=el('p',score+' of '+indexes.length+' correct','score');
  const details=el('div',null,'review-list');
  for(const i of (mode==='timed'||debrief?indexes:missed)){
    const q=questions[i];
    const review=el('details');
    review.open=responses.get(i)!==q.correct;
    const answer=responses.has(i)?q.choices[responses.get(i)]:'Unanswered';
    review.append(el('summary',q.prompt),el('p','Your answer: '+answer),el('p','Best answer: '+q.choices[q.correct]),el('p',q.rationale));
    if(q.guide){
      const link=el('a','Review the study guide','inline-link');
      link.href=q.guide;
      review.append(link);
    }
    details.append(review);
  }
  const footer=el('div',null,'player-actions');
  if(missed.length && !debrief) footer.append(button('Retry missed questions','button primary',()=>begin('review',missed)));
  if(missed.length && kind !== 'case'){
    const analyze = el('a','Why did I miss it?','button secondary');
    analyze.href='/study-tools/why-did-i-miss-it/';
    footer.append(analyze);
  }
  footer.append(button('Start over','button secondary',reset));
  player.replaceChildren(heading,summary);
  if(expired) player.append(el('p','Unanswered questions are included in the review.'));
  if(topicResults) player.append(showTopicResults());
  if(debrief){
    const section=el('section',null,'case-debrief');
    section.append(el('h3','Review the call'),...debrief.map(paragraph=>el('p',paragraph)));
    player.append(section);
  }
  player.append(details,footer);
  focusHeading(heading);
}
function reset(){
  clearInterval(timer);
  player.innerHTML=startMarkup;
  const start=player.querySelector('#start');
  start.addEventListener('click',()=>begin(player.querySelector('input[name="mode"]:checked')?.value));
  if(player.contains(document.activeElement)) return;
}
reset();
