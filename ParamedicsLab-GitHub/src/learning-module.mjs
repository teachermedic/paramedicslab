const stages=['learn','watch','practice','apply','evaluate'];
const label=s=>s[0].toUpperCase()+s.slice(1);
export function learningModule(post,heading,blocks,esc){
  const {hook,answer,steps,questions,version}=post.module;
  const groups=Object.fromEntries(stages.map(s=>[s,[]]));
  const image=post.blocks.find(b=>b.type==='image' && (!b.stage||b.stage==='learn'));
  post.blocks.forEach((block,i)=>{
    const parts=groups[block.stage||'learn'];
    if(block===image)parts.push('<span id="study-graphic"></span>');
    parts.push(block.type==='syringePractice'?blocks[i].replace('<details ','<details open '):blocks[i]);
  });
  if(!steps.length || steps.at(-1)[1] || !questions.length)throw Error('Module needs a final debrief and questions');
  for(const q of questions){
    if(!stages.includes(q.review)||!q.options[q.correct])throw Error('Check quiz answer and review stage');
  }
  const content={
    learn:`<h2>${esc(post.module.intro)}</h2>${image?'<a class="lm-art" href="#study-graphic"><img src="/assets/'+encodeURIComponent(image.file)+'" alt="Jump to the illustrated study sheet"></a>':''}
      <div class="lm-note">${esc(hook)}<details><summary>Check your reasoning</summary>${esc(answer)}</details></div>`,
    apply:steps.map(([text,prompt],i)=>`<div data-step>
      <p>${esc(text)}</p>${prompt?`<label>${esc(prompt)}<textarea rows="3" placeholder="Write your reasoning or discuss aloud"></textarea></label>
      <button type="button" class="button primary" data-reveal>Reveal ${i===steps.length-2?'debrief':'next findings'}</button>`:
      '<button type="button" class="button secondary" data-repeat>Repeat case</button>'}</div>`).join(''),
    evaluate:`<form data-test>${questions.map(({prompt,options,correct,why,review},i)=>`
      <fieldset class="lm-note" data-key="${correct}"><legend>${esc(prompt)}</legend>
      ${options.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}" required> ${esc(o)}</label>`).join('')}
      <label>Confidence <select required><option value="">Choose</option><option>Low</option><option>Medium</option><option>High</option></select></label>
      <div data-feedback hidden><strong></strong> ${esc(why)} <a href="#${review}">Revisit ${label(review)}</a></div></fieldset>`).join('')}
      <p role="status"></p><button class="button primary">See my results</button></form>`
  };
  return `<article class="lm" data-version="${esc(String(version))}">
    <div class="lm-hero"><b>EMS learning module</b>${heading}</div>
    <div class="lm-row" hidden><span><progress max="5" value="0"></progress> <span role="status"></span></span><button data-reset>Reset</button></div>
    <nav aria-label="Learning stages">${stages.map((s,i)=>`<a href="#${s}"><span>0${i+1}</span> ${label(s)}</a>`).join('')}</nav>
    ${stages.map((s,i)=>`<section class="post-content lm-page" id="${s}" tabindex="-1"><b>0${i+1} / ${label(s)}</b>
      ${s==='learn'?content.learn:''}${groups[s].join('')}${s==='learn'?'':content[s]||''}</section>`).join('')}
    <div class="lm-row" hidden><small></small><button class="button primary" data-next></button></div></article>`;
}
