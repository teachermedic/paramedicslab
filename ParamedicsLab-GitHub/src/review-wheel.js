const wheel = document.querySelector('[data-review-wheel]');
const topics = wheel.querySelector('textarea');
const canvas = wheel.querySelector('canvas');
const ctx = canvas.getContext('2d');
const spin = wheel.querySelector('[data-spin]');
const remove = wheel.querySelector('[data-remove]');
const example = wheel.querySelector('[data-example]');
const result = wheel.querySelector('[data-result]');
const status = wheel.querySelector('[data-wheel-status]');
const storageKey = 'paramedicslab.review-wheel.topics';
const colors = ['#194d3b', '#dceadb', '#285d70', '#ead8bd', '#693b2b', '#c7e1e7'];
const ink = ['#fff', '#18332b', '#fff', '#33281e', '#fff', '#18332b'];
const maxTopics = 60;
const center = canvas.width / 2;
const radius = center - 5;
const turn = 2 * Math.PI;
const pointer = -Math.PI / 2;
const initialTopics = topics.value;
let entries = [];
let selected;
let rotation = 0;

try {
  topics.value = localStorage.getItem(storageKey) ?? initialTopics;
} catch {
  // The wheel also works when browser storage is unavailable.
}

function drawWheel() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const labels = entries.length && entries.length <= maxTopics ? entries : ['Add review topics'];
  const slice = turn / labels.length;
  labels.forEach((label, index) => {
    const start = pointer + (index - 0.5) * slice;
    const middle = start + slice / 2;
    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.arc(center, center, radius, start, start + slice);
    ctx.closePath();
    ctx.fillStyle = colors[index % colors.length];
    ctx.fill();
    ctx.strokeStyle = '#f8f9f3';
    ctx.lineWidth = labels.length === 1 ? 0.5 : 2;
    ctx.stroke();

    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(middle);
    const flipped = Math.cos(middle) < -0.001;
    if (flipped) ctx.rotate(Math.PI);
    const size = Math.max(13, Math.min(34, 880 / labels.length));
    ctx.font = '600 ' + size + 'px system-ui, sans-serif';
    ctx.textAlign = flipped ? 'left' : 'right';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = ink[index % colors.length];
    const limit = radius - 95;
    const characters = Array.from(label);
    while (characters.length > 1 && ctx.measureText(characters.join('') + (characters.join('') === label ? '' : '…')).width > limit) {
      characters.pop();
    }
    const shortened = characters.join('');
    ctx.fillText(shortened + (shortened === label ? '' : '…'), (radius - 22) * (flipped ? -1 : 1), 0);
    ctx.restore();
  });
}

function updateTopics() {
  entries = [...new Set(topics.value.split(/\r?\n/).map(line => line.trim()).filter(Boolean))];
  selected = undefined;
  rotation = 0;
  canvas.style.transform = '';
  spin.disabled = entries.length === 0 || entries.length > maxTopics;
  remove.disabled = true;
  result.textContent = 'Ready to spin';
  status.textContent = entries.length > maxTopics
    ? 'Use up to ' + maxTopics + ' unique topics.'
    : entries.length + (entries.length === 1 ? ' topic' : ' topics');
  drawWheel();
  try {
    localStorage.setItem(storageKey, topics.value);
  } catch {
    // Keep the current list in memory.
  }
}

topics.addEventListener('input', updateTopics);
example.addEventListener('click', () => {
  topics.value = initialTopics;
  updateTopics();
  topics.focus();
});
remove.addEventListener('click', () => {
  const picked = entries[selected];
  if (picked === undefined) return;
  topics.value = topics.value.split(/\r?\n/).filter(line => line.trim() !== picked).join('\n');
  updateTopics();
  (spin.disabled ? topics : spin).focus();
});

spin.addEventListener('click', async () => {
  if (spin.disabled) return;
  selected = Math.floor(Math.random() * entries.length);
  const wasFocused = document.activeElement === spin;
  spin.disabled = topics.readOnly = example.disabled = remove.disabled = true;
  result.textContent = 'Spinning…';

  const current = rotation % 360;
  const target = (360 - selected * 360 / entries.length) % 360;
  const finish = current + 360 * 4 + (target - current + 360) % 360;
  const transform = angle => 'rotate(' + angle + 'deg)';
  if (canvas.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const animation = canvas.animate(
      [{transform: transform(current)}, {transform: transform(finish)}],
      {duration: 3000, easing: 'cubic-bezier(.15,.7,.18,1)', fill: 'forwards'}
    );
    await animation.finished.catch(() => {});
    animation.cancel();
  }
  rotation = target;
  canvas.style.transform = transform(target);
  result.textContent = 'Selected topic: ' + entries[selected];
  spin.disabled = topics.readOnly = example.disabled = remove.disabled = false;
  if (wasFocused && document.activeElement === document.body) spin.focus();
});

updateTopics();
