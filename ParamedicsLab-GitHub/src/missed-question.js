const drills = {
  recall: {
    title:'Recall it without your notes',
    now:'Close the rationale. Explain the missing concept in two sentences and give one example. Reopen the guide and fix the part you could not explain.',
    later:'Explain it from a blank page before opening your notes, then apply it to an unfamiliar question.',
    link:'/study-guides/', label:'Find the topic in Study Guides'
  },
  clue: {
    title:'Find the detail that changes the answer',
    now:'Point to the exact finding you missed. Change only that finding and predict whether you would choose a different answer.',
    later:'Work a new case and name the deciding finding before looking at the choices.',
    link:'/case-lab/change-one-finding/', label:'Work a Change One Finding case'
  },
  task: {
    title:'Restate what the question is asking',
    now:'Cover the choices and rewrite the task in your own words. Circle the qualifier that matters, such as first, most likely, or new.',
    later:'Restate the task on three unfamiliar questions before reading the choices. Check whether your answer matches that task.',
    link:'/practice-tests/', label:'Find a fresh practice set'
  },
  sequence: {
    title:'Explain the order of actions',
    now:'Put the actions in order. Say what has to happen first, what can wait, and what a partner can do in parallel.',
    later:'Work a new sequencing case and explain what would make you change the order.',
    link:'/case-lab/what-comes-first/', label:'Work a What Comes First? case'
  },
  guess: {
    title:'Make your reasoning visible',
    now:'Explain why the correct answer fits this patient and why your most tempting alternative fails. If you cannot, reread the rationale for that distinction.',
    later:'Try a different question on the same concept and commit to a reason before checking the answer.',
    link:'/practice-tests/', label:'Find more practice questions'
  }
};
const tool = document.querySelector('[data-missed-question]');
if (tool) {
  const form = tool.querySelector('form');
  const plan = tool.querySelector('[data-miss-plan]');
  form.addEventListener('change', () => { plan.hidden = true; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const drill = drills[form.elements.reason.value];
    if (!drill) return;
    const title = plan.querySelector('[data-miss-title]');
    const link = plan.querySelector('[data-miss-link]');
    title.textContent = drill.title;
    plan.querySelector('[data-miss-now]').textContent = drill.now;
    plan.querySelector('[data-miss-later]').textContent = drill.later;
    link.href = drill.link;
    link.textContent = drill.label;
    plan.hidden = false;
    title.focus();
  });
}
