const form = document.querySelector('#order-practice');
const status = form.querySelector('[role="status"]');
const {dependencies} = JSON.parse(document.querySelector('#page-data').textContent);

form.hidden = false;
form.addEventListener('input', () => { status.textContent = ''; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const actions = new FormData(form).getAll('action');
  if (new Set(actions).size !== actions.length) {
    status.textContent = 'Use each action once.';
    return;
  }
  const positions = new Map(actions.map((action, index) => [action, index]));
  const prerequisitesMet = dependencies.every(([first, second]) => positions.get(first) < positions.get(second));
  status.textContent = prerequisitesMet
    ? 'Your sequence respects the priorities. Review the reasoning and parallel actions below.'
    : 'Some actions are out of order. Look for a step that has to happen before another, then try again.';
});
