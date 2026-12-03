const leadRows = [
  ['I', 'aVR', 'V1', 'V4'],
  ['II', 'aVL', 'V2', 'V5'],
  ['III', 'aVF', 'V3', 'V6']
];

const territories = [
  {name:'Inferior', leads:['II','III','aVF'], limb:[-.12,.22], chest:[.01,.03,.03,.02,.01,0],
    note:'Inferior ST elevation is seen in II, III and aVF. Reciprocal depression in I or aVL can support the pattern.'},
  {name:'Septal', leads:['V1','V2'], limb:[.01,0], chest:[.22,.34,.05,.02,0,0],
    note:'The ST elevation is centered in V1 and V2. Septal describes the lead pattern in this exercise. It does not prove injury is confined to the septum.'},
  {name:'Anterior', leads:['V3','V4'], limb:[.02,.01], chest:[.02,.06,.34,.24,.04,.01],
    note:'The ST elevation is centered in V3 and V4. Compare V1 and V2 to check whether the elevation extends into the septal leads.'},
  {name:'Anteroseptal', leads:['V1','V2','V3','V4'], limb:[.015,-.06], chest:[.19,.35,.38,.23,.05,0],
    note:'The elevation extends across both V1–V2 and V3–V4. Anteroseptal is a better fit for this exercise than a pattern isolated to either pair.'}
];

const variations = [
  {rate:68, gain:1, slope:0, axis:0},
  {rate:86, gain:.87, slope:.025, axis:.1},
  {rate:54, gain:1.19, slope:-.044, axis:-.13},
  {rate:77, gain:.91, slope:-.04, axis:.18},
  {rate:102, gain:1.12, slope:.043, axis:-.16},
  {rate:61, gain:.84, slope:.01, axis:.04}
];
const cases = variations.flatMap((variant, i) =>
  territories.map((_, j) => ({...variant, ...territories[(i+j)%territories.length]})));

function caseLeads({limb, chest, gain, axis}) {
  const [i, ii] = limb;
  const frontal = (a,b) => [a,b,b-a,-(a+b)/2,a-b/2,b-a/2];
  const names = ['I','II','III','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6'];
  const st = [...frontal(i,ii), ...chest];
  const r = [...frontal(.66+axis,1.13),.19,.34,.56,.93,1.12,.85];
  const s = [.13,.12,.15,.05,.14,.14,.96,1.04,.75,.36,.19,.13];
  return Object.fromEntries(names.map((name,index)=>[name,{st:st[index]*gain,r:r[index],s:s[index]}]));
}

function gaussian(t,center,width) {
  return Math.exp(-(((t-center)/width)**2));
}

function drawTrace(lead, settings, start, duration, x, baseline) {
  const cycle = 60/settings.rate;
  const steps = Math.round(duration*200);
  const points = [];
  for (let i=0;i<=steps;i++) {
    const time=i/200;
    const beat=((start+time+.46*cycle)%cycle)-.46*cycle;
    const rSign=Math.sign(lead.r);
    const j=.046;
    const p=.085*rSign*gaussian(beat,-.141,.03);
    const qrs=-.08*rSign*gaussian(beat,-.016,.008)+lead.r*gaussian(beat,0,.011)-lead.s*rSign*gaussian(beat,.024,.009);
    const stGate=(1/(1+Math.exp(-(beat-(j-.013))/.004)))*(1/(1+Math.exp((beat-.28)/.027)));
    const st=(lead.st+settings.slope*Math.max(0,beat-j)*5)*stGate;
    const t=.185*rSign*gaussian(beat,.235,.063);
    const y=baseline-40*(p+qrs+st+t);
    points.push((i===0?'M':'L')+(x+100*time).toFixed(2)+' '+y.toFixed(2));
  }
  return points.join('');
}

function renderECG(paper, settings) {
  const leads = caseLeads(settings);
  const svg = paper.querySelector('svg');
  const paths = [];
  leadRows.forEach((row,rowIndex)=>{
    row.forEach((lead,colIndex)=>{
      const x=10+250*colIndex;
      const y=55+100*rowIndex;
      paths.push('<rect data-lead-panel="'+lead+'" x="'+x+'" y="'+(y-48)+'" width="250" height="98"/>');
      paths.push('<text x="'+(x+8)+'" y="'+(y-33)+'">'+lead+'</text>');
      paths.push('<path class="stemi-wave" d="'+drawTrace(leads[lead],settings,colIndex*2.5,2.5,x,y)+'"/>');
    });
  });
  paths.push('<text x="18" y="327">II · 10 seconds</text>');
  paths.push('<path class="stemi-wave" d="'+drawTrace(leads.II,settings,0,10,10,359)+'"/>');
  svg.querySelector('[data-traces]').innerHTML=paths.join('');
}

const root=document.querySelector('[data-stemi-lab]');
if (root) {
  const paper=root.querySelector('[data-ecg-paper]');
  const form=root.querySelector('form');
  const next=root.querySelector('[data-next-case]');
  const result=root.querySelector('[data-stemi-result]');
  const leads=[...form.querySelectorAll('input[name="lead"]')];
  let index=0, correct=0;
  function showSelections(){
    for (const input of leads) {
      paper.querySelector('[data-lead-panel="'+input.value+'"]').classList.toggle('stemi-selected',input.checked);
    }
  }
  form.addEventListener('change',showSelections);
  paper.addEventListener('click',event=>{
    const panel=event.target.closest('[data-lead-panel]');
    const input=leads.find(lead=>lead.value===panel?.dataset.leadPanel);
    if(!input || input.matches(':disabled'))return;
    input.checked=!input.checked;
    showSelections();
  });
  function showCase(){
    form.reset();
    form.querySelector('fieldset').disabled=false;
    form.querySelector('select').disabled=false;
    form.querySelector('button').hidden=false;
    leads.forEach(input=>input.closest('label').removeAttribute('data-key-lead'));
    root.querySelector('[data-stemi-count]').textContent='Tracing '+(index+1)+' of '+cases.length;
    result.textContent='';
    next.hidden=true;
    renderECG(paper,cases[index]);
  }
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if (form.querySelector('fieldset').disabled) return;
    const selected=leads.filter(input=>input.checked).map(input=>input.value);
    if (!selected.length) {
      result.textContent='Select the leads with primary ST elevation before checking your answer.';
      result.focus();
      return;
    }
    const expected=cases[index];
    const territoryCorrect=form.elements.territory.value===expected.name;
    const leadsCorrect=selected.length===expected.leads.length && selected.every(lead=>expected.leads.includes(lead));
    if(territoryCorrect && leadsCorrect)correct++;
    result.textContent=(territoryCorrect && leadsCorrect ? 'Correct! ' : territoryCorrect ? 'Territory correct. Recheck the lead selection. ' : 'Review this one. ')+
      expected.name+' pattern. Key leads: '+expected.leads.join(', ')+'. '+expected.note+' Score: '+correct+'/'+(index+1)+'.';
    for (const lead of expected.leads) {
      leads.find(input=>input.value===lead).closest('label').setAttribute('data-key-lead','');
      paper.querySelector('[data-lead-panel="'+lead+'"]').classList.add('stemi-key');
    }
    form.querySelector('fieldset').disabled=true;
    form.querySelector('select').disabled=true;
    form.querySelector('button').hidden=true;
    next.textContent=index===cases.length-1?'Start over':'Next tracing';
    next.hidden=false;
    result.focus();
  });
  next.addEventListener('click',()=>{
    index=(index+1)%cases.length;
    if(index===0)correct=0;
    showCase();
    root.querySelector('[data-stemi-count]').focus();
  });
  showCase();
  form.hidden=false;
}
