export function gradeAnswer(question, responses){
  if(question.type==='text'){
    const normalize = text => text.normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ').replace(/[.!?]+$/,'')
      .replace('haem','hem').replace('dyspnoea','dyspnea').replace('apnoea','apnea')
      .replace('bradypnoea','bradypnea').replace('tachypnoea','tachypnea').replace('orthopnoea','orthopnea');
    return question.answer.some(answer=>normalize(answer)===normalize(responses[0] ?? ''));
  }
  const chosen = responses.map(index=>question.options[Number(index)]);
  if(question.type==='order'){
    return chosen.length===question.answer.length && chosen.every((answer,index)=>answer===question.answer[index]);
  }
  const unique = new Set(chosen);
  return unique.size===question.answer.length && question.answer.every(answer=>unique.has(answer));
}

export function mountBank(root,questions){
  const forms = root.querySelectorAll('form[data-bank-question]');
  const progress = root.querySelector('[data-bank-progress]');
  const results = new Map();
  function updateProgress(){
    const correct = [...results.values()].filter(Boolean).length;
    progress.textContent = 'Checked '+results.size+' of '+forms.length+' scored questions. '+correct+' correct.';
  }
  if(forms.length){
    progress.hidden = false;
    updateProgress();
  }
  for(const form of forms){
    form.hidden = false;
    const index = Number(form.dataset.bankQuestion);
    const question = questions[index];
    const feedback = form.querySelector('[role="status"]');
    const next = form.querySelector('.bank-next');
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const selected = new FormData(form).getAll('answer').map(answer=>String(answer).trim()).filter(Boolean);
      if(question.type==='order' && (selected.length!==question.options.length || new Set(selected).size!==selected.length)){
        feedback.textContent = 'Use each choice once to complete the sequence.';
        return;
      }
      if(!selected.length){
        feedback.textContent = 'Enter or select an answer first.';
        return;
      }
      const correct = gradeAnswer(question,selected);
      results.set(index,correct);
      const solution = question.answer.join(question.type==='order' ? ' → ' : ', ');
      feedback.textContent = (correct ? 'Correct. ' : 'Review this one. Best answer: '+solution+'. ')+question.rationale;
      if(next) next.hidden = false;
      updateProgress();
    });
    if(next) form.addEventListener('input',()=>{
      if(next.hidden) return;
      next.hidden = true;
      feedback.textContent = '';
      results.delete(index);
      updateProgress();
    });
    next?.addEventListener('click',()=>{
      const step = form.closest('[data-bank-step]').nextElementSibling;
      form.querySelector('fieldset').disabled = true;
      form.querySelector('button[type="submit"]').disabled = true;
      next.hidden = true;
      step.hidden = false;
      step.querySelector('h3').focus();
    });
  }
}

const bankPage = typeof document!=='undefined' && document.querySelector('[data-question-bank]');
if(bankPage){
  const {questions} = JSON.parse(document.querySelector('#page-data').textContent);
  mountBank(bankPage,questions);
}
