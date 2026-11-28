export function gradeAnswer(question, responses){
  if(question.type==='text'){
    const normalize = text => text.normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ').replace(/[.!?]+$/,'')
      .replace('haem','hem').replace('dyspnoea','dyspnea').replace('apnoea','apnea')
      .replace('bradypnoea','bradypnea').replace('tachypnoea','tachypnea').replace('orthopnoea','orthopnea');
    return question.answer.some(answer=>normalize(answer)===normalize(responses[0] ?? ''));
  }
  const chosen = new Set(responses.map(index=>question.options[Number(index)]));
  return chosen.size===question.answer.length && question.answer.every(answer=>chosen.has(answer));
}

if(typeof document!=='undefined'){
  const {answers,gradedCount} = JSON.parse(document.querySelector('#page-data').textContent);
  const forms = document.querySelectorAll('form[data-bank-question]');
  const progress = document.querySelector('#bank-progress');
  const results = new Map();
  function updateProgress(){
    const correct = [...results.values()].filter(Boolean).length;
    progress.textContent = 'Checked '+results.size+' of '+gradedCount+' scored questions. '+correct+' correct.';
  }
  if(progress){
    progress.hidden = false;
    updateProgress();
  }
  for(const form of forms){
    form.hidden = false;
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const feedback = form.querySelector('[role="status"]');
      const selected = new FormData(form).getAll('answer').map(answer=>String(answer).trim()).filter(Boolean);
      if(!selected.length){
        feedback.textContent = 'Enter or select an answer first.';
        return;
      }
      const index = Number(form.dataset.bankQuestion);
      const question = answers[index];
      const correct = gradeAnswer(question,selected);
      results.set(index,correct);
      feedback.textContent = (correct ? 'Correct. ' : 'Review this one. Best answer: '+question.answer.join(', ')+'. ')+question.rationale;
      updateProgress();
    });
  }
}
