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

const today = new Date();
const christmas = today.getFullYear() === 2026 && today.getMonth() === 11
  && (today.getDate() === 24 || today.getDate() === 25);

if (christmas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    && typeof Element.prototype.animate === 'function') {
  const header = document.querySelector('.site-header');
  if (header) {
    const snow = document.createElement('div');
    snow.setAttribute('aria-hidden', 'true');
    Object.assign(snow.style, {
      position: 'absolute', inset: '0', overflow: 'hidden', pointerEvents: 'none', zIndex: '-1'
    });
    const {position, isolation} = header.style;
    header.style.position = 'relative';
    header.style.isolation = 'isolate';
    header.prepend(snow);

    const height = header.clientHeight;
    const flakeCount = Math.max(8, Math.min(24, Math.floor(header.clientWidth / 56)));
    for (let i = 0; i < flakeCount; i++) {
      const flake = document.createElement('span');
      flake.textContent = i % 3 === 0 ? '❄' : '•';
      Object.assign(flake.style, {
        position: 'absolute', left: (i + Math.random()) / flakeCount * 100 + '%', top: '0',
        color: '#355b6c', fontSize: (9 + Math.random() * 9) + 'px', lineHeight: '1'
      });
      snow.append(flake);
      const drift = (Math.random() - .5) * 36;
      const start = Math.random() * height - 18;
      flake.animate([
        {transform: 'translate(0,' + start + 'px)', opacity: 0},
        {opacity: .42, offset: .22},
        {opacity: .42, offset: .65},
        {transform: 'translate(' + drift + 'px,' + (height + 12) + 'px)', opacity: 0}
      ], {duration: 4200, delay: Math.random() * 700, fill: 'both'});
    }
    window.setTimeout(() => {
      snow.remove();
      header.style.position = position;
      header.style.isolation = isolation;
    }, 4900);
  }
}
