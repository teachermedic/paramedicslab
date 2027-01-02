const root=document.querySelector('.lm');
const one=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)];
const pages=all('.lm-page'),tabs=all('nav a'),steps=all('[data-step]'),test=one('form[data-test]');
const key='pl:'+location.pathname+':'+root.dataset.version;
let done=[],index=0;
try{done=JSON.parse(localStorage.getItem(key)||'[]')}catch{}
if(!Array.isArray(done))done=[];
function progress(){
  const count=pages.filter(p=>done.includes(p.id)).length;
  one('progress').value=count;
  one('progress').nextElementSibling.textContent=count+' of 5 complete';
  tabs.forEach((a,i)=>a.firstChild.textContent=done.includes(pages[i].id)?'✓':'0'+(i+1));
  one('[data-next]').textContent=index<4?'Mark complete · '+tabs[index+1].lastChild.textContent.trim()+' →':count===5?'Review module':'Finish & review progress';
  one('small').textContent='Completion saved on this device. Written responses stay on this page.';
  try{localStorage.setItem(key,JSON.stringify(done))}catch{one('small').textContent='Progress available for this session only.'}
}
function route(){
  const target=document.getElementById(location.hash.slice(1));
  index=Math.max(0,pages.findIndex(p=>p.contains(target)));
  pages.forEach((p,i)=>{
    if(i!==index&&!p.hidden){
      p.querySelectorAll('audio').forEach(a=>a.pause());
      if(p.dataset.visited)p.querySelectorAll('iframe').forEach(f=>f.src=f.src);
    }
    p.hidden=i!==index;
    if(!p.hidden)p.dataset.visited='yes';
    if(p.hidden)tabs[i].removeAttribute('aria-current');else tabs[i].setAttribute('aria-current','step');
  });
  if(target&&root.contains(target)){
    if(target.matches('details'))target.open=true;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  }
  progress();
}
function step(n){
  steps.forEach((s,i)=>{
    s.hidden=i>n;
    const button=s.querySelector('[data-reveal]');
    if(button)button.hidden=i!==n;
  });
  if(n)steps[n].scrollIntoView({block:'center'});
}
steps.forEach((s,i)=>s.querySelector('[data-reveal]')?.addEventListener('click',()=>step(i+1)));
one('[data-repeat]').onclick=()=>{
  all('[data-step] textarea').forEach(t=>t.value='');
  step(0);pages[3].scrollIntoView();
};
test.onsubmit=e=>{
  e.preventDefault();
  const status=test.querySelector('[role=status]');
  const retry=test.dataset.scored==='yes';
  let score=0;
  for(const f of test.querySelectorAll('fieldset')){
    const feedback=f.querySelector('[data-feedback]');
    const right=f.querySelector('input:checked')?.value===f.dataset.key;
    if(right)score++;
    feedback.hidden=retry;
    feedback.firstChild.textContent=right?'Correct':f.querySelector('select').value==='High'?'Review this confident miss':'Review this answer';
    f.querySelectorAll('input,select').forEach(c=>c.disabled=!retry);
  }
  if(retry)test.reset();
  test.dataset.scored=retry?'no':'yes';
  status.textContent=retry?'':score+' of '+test.querySelectorAll('fieldset').length+' correct';
  test.querySelector('button').textContent=retry?'See my results':'Try again';
  (retry?test:status).scrollIntoView({block:'center'});
};
one('[data-next]').onclick=()=>{
  if(index===4&&test.dataset.scored!=='yes'){test.requestSubmit();return}
  if(index===3&&steps.at(-1).hidden){steps.find(s=>!s.hidden&&s.querySelector('[data-reveal]:not([hidden])'))?.scrollIntoView({block:'center'});return}
  if(!done.includes(pages[index].id))done.push(pages[index].id);
  progress();
  location.hash=(pages[index+1]||pages.find(p=>!done.includes(p.id))||pages[0]).id;
};
one('[data-reset]').onclick=()=>{
  if(!confirm('Clear module progress and responses?'))return;
  done=[];progress();location.replace(location.pathname+location.search+'#learn');location.reload();
};
all('.lm-row').forEach(row=>row.hidden=false);
step(0);route();window.addEventListener('hashchange',route);
