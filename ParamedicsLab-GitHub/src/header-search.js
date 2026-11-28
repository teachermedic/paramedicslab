const trigger = document.querySelector('#header-search');
const dialog = document.querySelector('#search-dialog');

if (typeof dialog?.showModal === 'function') {
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', dialog.id);
  trigger.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    dialog.showModal();
    event.preventDefault();
  });
  dialog.addEventListener('close', () => trigger.focus());
}
