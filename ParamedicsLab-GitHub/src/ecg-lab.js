const sets = JSON.parse(document.querySelector('#page-data').textContent);
const canvas = document.querySelector('#ecg-strip');
const context = canvas.getContext('2d');
const practice = document.querySelector('#ecg-practice-form');
const answer = document.querySelector('#ecg-answer');
const check = document.querySelector('#ecg-check');
const next = document.querySelector('#ecg-next');
const zoom = document.querySelector('#ecg-zoom');
const progress = document.querySelector('#ecg-progress');
const feedback = document.querySelector('#ecg-feedback');
const observations = document.querySelector('#ecg-observations');
const description = document.querySelector('#ecg-description');
const worksheet = document.querySelector('#ecg-worksheet');
const summary = document.querySelector('#ecg-summary');
const stripArea = canvas.parentElement;

const narrowQRS = [[0,0],[.02,-.12],[.043,.96],[.066,-.24],[.091,0]];
const wideQRS = [[0,0],[.035,.16],[.08,.83],[.123,-.48],[.172,0]];
const vtQRS = [[0,0],[.036,-.14],[.082,1.14],[.13,.46],[.18,-.18],[.198,0]];

function trace(points,time) {
  if (time<points[0][0] || time>points.at(-1)[0]) return 0;
  const end = points.findIndex(([offset])=>offset>=time);
  if (end===0) return points[0][1];
  const [startTime,startValue] = points[end-1];
  const [endTime,endValue] = points[end];
  const fraction = (time-startTime)/(endTime-startTime);
  return startValue+(endValue-startValue)*fraction;
}

function pulse(time,start,duration,height) {
  const phase = (time-start)/duration;
  if (phase<=0 || phase>=1) return 0;
  return height*Math.sin(Math.PI*phase)**2;
}

function sample(strip,time) {
  if (strip.baseline==='vf') {
    return (.33+.16*Math.sin(2*Math.PI*.64*time))*Math.sin(2*Math.PI*(3.1*time+.16*Math.sin(4*time)))
      + .14*Math.sin(2*Math.PI*5.78*time+.45)+.06*Math.sin(2*Math.PI*8.2*time);
  }
  let value = 0;
  if (strip.baseline==='flutter') {
    const phase = (time% .2)/.2;
    value = trace([[0,.065],[.8,-.17],[1,.065]],phase);
  }
  if (strip.baseline==='fibrillation') {
    value = .04*Math.sin(2*Math.PI*6.2*time)+.022*Math.sin(2*Math.PI*8.1*time+.7);
  }
  for (const beat of strip.complexes) {
    const offset = time-beat;
    value += trace(strip.ventricular?vtQRS:strip.wide?wideQRS:narrowQRS,offset);
    value += pulse(offset,strip.ventricular?.201:.132,strip.ventricular?.13:.19,strip.ventricular?-.23:.22);
    if (strip.sinus) value += pulse(offset,-(strip.pr??.16),.09,.14);
  }
  for (const p of strip.atrialWaves??[]) value += pulse(time,p,.09,.14);
  return value;
}

function draw(strip) {
  // 150 small squares horizontally represent six seconds at 25 mm/s.
  const step = 6;
  canvas.width = 150*step;
  canvas.height = 34*step;
  context.fillStyle = '#fffafb';
  context.fillRect(0,0,canvas.width,canvas.height);
  for (const [major,color] of [[false,'#f1d5da'],[true,'#dba3ae']]) {
    context.beginPath();
    context.strokeStyle = color;
    context.lineWidth = 1;
    for (let n=0;n<=150;n++) {
      if ((n%5===0)!==major) continue;
      context.moveTo(n*step+.5,0);
      context.lineTo(n*step+.5,canvas.height);
    }
    for (let n=0;n<=34;n++) {
      if ((n%5===0)!==major) continue;
      context.moveTo(0,n*step+.5);
      context.lineTo(canvas.width,n*step+.5);
    }
    context.stroke();
  }
  context.beginPath();
  context.strokeStyle = '#123a32';
  context.lineWidth = 2.25;
  context.lineJoin = 'round';
  context.moveTo(0,step*(18-10*sample(strip,0)));
  for (let x=1;x<=canvas.width*2;x++) {
    context.lineTo(x/2,step*(18-10*sample(strip,3*x/canvas.width)));
  }
  context.stroke();
}

function shuffle(items) {
  const ordered = [...items];
  for (let i=ordered.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [ordered[i],ordered[j]] = [ordered[j],ordered[i]];
  }
  return ordered;
}

const descriptiveClues = [
  'Regular R–R intervals, a P wave before each narrow QRS, and about 75 beats per minute.',
  'Regular R–R intervals, a P wave before each narrow QRS, and about 48 beats per minute.',
  'Regular R–R intervals, a P wave before each narrow QRS, and about 125 beats per minute.',
  'Irregularly irregular R–R intervals, narrow QRS complexes, and no discrete P waves.',
  'Regular narrow QRS complexes near 150 beats per minute with repeating sawtooth atrial activity near 300 per minute.',
  'Every P wave has a following QRS. The PR interval is fixed at approximately 0.28 seconds.',
  'Regular P waves with some missing QRS complexes. The PR interval stays the same in conducted beats.',
  'Regular P waves and regular wide QRS complexes at different rates, with no consistent timing between them.',
  'Regular wide complexes with a consistent shape and a rate of about 167 beats per minute.',
  'Chaotic activity with variable amplitude and no organized QRS complexes.'
];
const numbered = sets.map((strip,index)=>({...strip,index}));
for (const {name,index} of numbered) answer.add(new Option(name,String(index)));
answer.add(new Option('Choose a rhythm','',true,true),0);

let pool = shuffle(numbered);
let position = 0;
let correct = 0;
let checked = false;

function showStrip() {
  const strip = pool[position];
  progress.textContent = `Strip ${position+1} of ${pool.length} · ${correct} correct`;
  observations.textContent = descriptiveClues[strip.index];
  description.open = false;
  answer.selectedIndex = 0;
  answer.disabled = false;
  check.disabled = false;
  next.textContent = 'Next strip';
  feedback.hidden = true;
  checked = false;
  draw(strip);
}

practice.addEventListener('submit',event=>{
  event.preventDefault();
  if (checked || answer.value==='') return;
  const strip = pool[position];
  const isCorrect = Number(answer.value)===strip.index;
  if (isCorrect) correct++;
  checked = true;
  check.disabled = true;
  answer.disabled = true;
  feedback.textContent = (isCorrect?'Correct. ':'Best interpretation: ')+strip.name+'. '+strip.findings;
  feedback.hidden = false;
  progress.textContent = `Strip ${position+1} of ${pool.length} · ${correct} correct`;
});

next.addEventListener('click',()=>{
  if (position+1===pool.length && next.textContent==='Start again') {
    pool = shuffle(numbered);
    position = 0;
    correct = 0;
  } else if (position+1===pool.length) {
    feedback.textContent = `Round complete. You got ${correct} of ${pool.length} correct. Unanswered strips count as missed.`;
    feedback.hidden = false;
    answer.disabled = true;
    check.disabled = true;
    next.textContent = 'Start again';
    return;
  } else {
    position++;
  }
  showStrip();
  answer.focus();
});

zoom.addEventListener('click',()=>{
  const enabled = zoom.getAttribute('aria-pressed')==='false';
  zoom.setAttribute('aria-pressed',String(enabled));
  zoom.textContent = enabled?'Fit strip':'Zoom strip';
  stripArea.classList.toggle('is-zoomed',enabled);
  if (!enabled) stripArea.scrollLeft = 0;
});

worksheet.addEventListener('submit',event=>{
  event.preventDefault();
  const notes = [...new FormData(worksheet)].filter(([,value])=>value.trim());
  summary.textContent = notes.length
    ? notes.map(([label,value])=>label+': '+value.trim()).join('\n')
    : 'Enter at least one finding to build your summary.';
  summary.hidden = false;
});
worksheet.addEventListener('reset',()=>{
  summary.hidden = true;
  summary.textContent = '';
});

showStrip();
document.querySelector('#ecg-interactive').hidden = false;
document.querySelector('#ecg-worksheet-actions').hidden = false;
