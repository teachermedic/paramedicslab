'use strict';
const $=id=>document.getElementById(id), clone=v=>JSON.parse(JSON.stringify(v)), clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const rhythms={nsr:['Normal sinus rhythm',80],brady:['Sinus bradycardia',38],tachy:['Sinus tachycardia',125],af:['Atrial fibrillation',160],flutter:['Atrial flutter (2:1)',150],svt:['Regular narrow-complex tachycardia',190],vt:['Monomorphic ventricular tachycardia',180],pvt:['Polymorphic ventricular tachycardia',220],vf:['Ventricular fibrillation',0],asystole:['Asystole',0],pea:['Organized rhythm (PEA)',45],mobitz:['Second-degree AV block, Mobitz II',40],complete:['Third-degree AV block',32],pvc:['Sinus rhythm with PVCs',80]};
const base={rhythm:'nsr',heartRate:80,oxygen:98,co2:36,resp:16,sys:124,dia:78,hasPulse:true,stable:true,presentation:'Alert, speaking clearly. Skin warm and dry.',response:'manual',minShock:200,target:'nsr',threshold:70,mechanical:true};
const presets={
 normal:['Normal sinus rhythm',{}],
 vf:['VF arrest',{rhythm:'vf',heartRate:0,hasPulse:false,stable:false,oxygen:0,co2:10,resp:0,sys:0,dia:0,presentation:'Unresponsive and not breathing normally.',response:'convert'}],
 pvt:['Pulseless VT arrest',{rhythm:'vt',heartRate:210,hasPulse:false,stable:false,oxygen:0,co2:12,resp:0,sys:0,dia:0,presentation:'Unresponsive, apneic.',response:'convert'}],
 svt:['Unstable narrow-complex tachycardia',{rhythm:'svt',heartRate:190,oxygen:94,co2:31,resp:26,sys:72,dia:46,stable:false,presentation:'Dia­phoretic, dizzy and confused; reports palpitations.',response:'convert',minShock:100}],
 af:['Unstable atrial fibrillation',{rhythm:'af',heartRate:165,oxygen:93,co2:30,resp:28,sys:78,dia:50,stable:false,presentation:'Confused, cool and diaphoretic. Reports chest pressure.',response:'convert'}],
 vt:['Unstable VT with a pulse',{rhythm:'vt',heartRate:175,oxygen:91,co2:29,resp:24,sys:68,dia:40,stable:false,presentation:'Pale, weak and diaphoretic; altered mentation.',response:'convert',minShock:100}],
 block:['Symptomatic complete heart block',{rhythm:'complete',heartRate:32,oxygen:94,co2:28,resp:24,sys:68,dia:38,stable:false,presentation:'Lethargic, pale and clammy; near syncope.',threshold:75}],
 brady:['Symptomatic sinus bradycardia',{rhythm:'brady',heartRate:38,oxygen:95,co2:30,resp:22,sys:74,dia:42,stable:false,presentation:'Lightheaded, cool and confused.',threshold:65}],
 pea:['PEA arrest',{rhythm:'pea',heartRate:45,hasPulse:false,stable:false,oxygen:0,co2:12,resp:0,sys:0,dia:0,presentation:'Unresponsive and apneic.'}],
 asystole:['Asystolic arrest',{rhythm:'asystole',heartRate:0,hasPulse:false,stable:false,oxygen:0,co2:8,resp:0,sys:0,dia:0,presentation:'Unresponsive and apneic.'}],
 poly:['Polymorphic VT',{rhythm:'pvt',heartRate:220,hasPulse:false,stable:false,oxygen:0,co2:10,resp:0,sys:0,dia:0,presentation:'Unresponsive and not breathing normally.',response:'convert'}]
};
const initial=()=>({patient:clone(base),therapy:'defib',energy:200,pads:false,chargeUntil:0,charged:false,cleared:false,syncDue:0,pacing:false,paceRate:70,paceOutput:0,cpr:false,paused:false,started:Date.now(),elapsed:0,lastBP:null,bpUntil:0,log:[],finding:'Check the patient to obtain clinical findings.',message:'Apply pads to begin electrical therapy.',shockAt:0});
const key='pl-monitor-session-v1', stored=()=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
let state=stored()||initial(), channel=typeof BroadcastChannel==='function'?new BroadcastChannel(key):null, learner=new URLSearchParams(location.search).get('view')==='learner', freeze=false,frozenTime=0,sound=false,audioCtx,lastBeep=-1, lastRender=0;
const SESSION_KEY='pl-live-room-v1';
let remote=null,savedSolo=null,roomNotice='',roomError=false,retryTimer=null,roomBusy=false;
const nowMs=()=>Date.now()+(remote?.offset||0);
const elapsed=()=>Math.max(0,state.elapsed+(state.paused?0:(nowMs()-state.started)/1000));
const remoteConnected=()=>remote?.ready&&remote.ws?.readyState===WebSocket.OPEN;
function notice(message,error=false){roomNotice=message;roomError=error;$('roomNotice').textContent=message;$('roomNotice').classList.toggle('error',error)}
function roomUI(){
 const active=!!remote,connected=remoteConnected();
 $('roomLobby').hidden=active;$('roomActive').hidden=!active;
 $('hostRoom').disabled=roomBusy;$('joinRoom').querySelector('button').disabled=roomBusy;
 document.body.classList.toggle('remote',active);document.body.classList.toggle('disconnected',active&&!connected);document.body.classList.toggle('observer',remote?.role==='observer');
 if(!active)return;
 const role=remote.role;
 $('roomRole').textContent=role==='host'?'INSTRUCTOR ROOM':role==='learner'?'LEARNER ROOM':'OBSERVER ROOM';$('activeCode').textContent=remote.code;
 $('roomPill').textContent=connected?'LIVE':remote.connecting?'CONNECTING':'OFFLINE';$('roomPill').classList.toggle('connected',!!connected);
 $('roomMeta').textContent=connected?(role==='host'?((remote.meta?.connections||1)+' connected · '+(remote.meta?.hasLearner?'Learner ready':'Waiting for learner')+' · '+(remote.meta?.actionsRemaining??1000)+' actions remaining'):role==='observer'?'Watch only · no equipment controls':remote.meta?.hasHost?'Instructor connected':'Instructor temporarily disconnected'):'Waiting for server connection';
 $('copyRoom').hidden=role!=='host';$('endRoom').hidden=role!=='host';$('endRoom').disabled=!connected;$('reconnectRoom').hidden=!!connected||remote.connecting;
}
function sendRemote(action,value){if(!remoteConnected()){notice('Connection interrupted. No action was sent; reconnect to continue.',true);return}if(remote.role==='observer'){notice('Observer mode is read-only.',true);return}remote.ws.send(JSON.stringify({type:'action',action,value}))}
function detachRemote(message='Returned to solo mode.',error=false){
 clearTimeout(retryTimer);const old=remote;remote=null;if(old?.ws)try{old.ws.close()}catch{}
 try{sessionStorage.removeItem(SESSION_KEY)}catch{}
 state=savedSolo||stored()||initial();savedSolo=null;learner=new URLSearchParams(location.search).get('view')==='learner';freeze=false;$('freeze').textContent='Freeze ECG';mode();roomUI();notice(message,error);render()
}
function connectRoom(credentials){
 clearTimeout(retryTimer);if(!remote){savedSolo=clone(state);remote={...credentials,ready:false,offset:0,retries:0,meta:null};learner=remote.role!=='host';mode();roomUI()}
 const r=remote;if(r.ws)try{r.ws.close()}catch{}r.ready=false;r.connecting=true;roomUI();render();
 const scheme=location.protocol==='https:'?'wss:':'ws:',url=scheme+'//'+location.host+'/api/monitor/rooms/'+r.code+'/connect';
 const ws=new WebSocket(url,['pl-monitor-v1',r.token]);r.ws=ws;notice('Connecting to room '+r.code+'…');
 ws.onmessage=e=>{if(remote!==r||r.ws!==ws)return;let data;try{data=JSON.parse(e.data)}catch{return}
  if(data.type==='ended'){detachRemote('The instructor ended this live room.');return}
  if(data.type==='error'){notice(data.error,true);return}
  if(data.type==='snapshot'&&data.state?.patient){
   r.ready=true;r.connecting=false;r.retries=0;r.meta=data.meta;r.offset=data.meta.serverNow-Date.now();state=data.state;
   if(data.role!==r.role){detachRemote('Unexpected room role. Please rejoin.',true);return}
   try{sessionStorage.setItem(SESSION_KEY,JSON.stringify({code:r.code,token:r.token,role:r.role}))}catch{}
   notice(r.role==='host'?'Students can enter this code on any device. Room expires after four hours.':r.role==='observer'?'Connected as an observer.':'Connected to instructor room.');roomUI();render()
  }
 };
 ws.onclose=e=>{if(remote!==r||r.ws!==ws)return;r.ready=false;r.connecting=false;roomUI();render();
  if(e.code===4001){detachRemote('Room ended or expired. Rejoin a new room.');return}
  if(e.code===4003){detachRemote('This session was reconnected elsewhere.');return}
  notice('Live connection interrupted. Equipment and patient controls are locked until reconnection.',true);
  if(r.retries<3){const delay=1000*2**r.retries++;retryTimer=setTimeout(()=>{if(remote===r)connectRoom(r)},delay)}
 };
 ws.onerror=()=>{if(remote===r)notice('Unable to connect. Check your network or ask the instructor to confirm the code.',true)};
}
async function startRoom(role,code){
 if(roomBusy||remote)return;roomBusy=true;roomUI();notice(role==='host'?'Creating classroom room…':'Joining classroom room…');
 try{
  const path='/api/monitor/rooms'+(role==='host'?'':'/'+code+'/join');
  const res=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role}),cache:'no-store'});
  let data;try{data=await res.json()}catch{throw Error('Live rooms are not available on this deployment. Solo mode still works.')}
  if(!res.ok)throw Error(data.error||'Could not open the room.');
  if(!data.token||!data.code)throw Error('Invalid room response.');
  connectRoom(data)
 }catch(e){notice(e.message||'Room unavailable. Solo mode is still available.',true)}finally{roomBusy=false;roomUI()}
}
$('hostRoom').addEventListener('click',()=>startRoom('host'));
$('roomCode').addEventListener('input',e=>{e.target.value=e.target.value.toUpperCase().replace(/[^A-HJ-NP-Z2-9]/g,'')});
$('joinRoom').addEventListener('submit',e=>{e.preventDefault();const code=$('roomCode').value.trim().toUpperCase();if(!/^[A-HJ-NP-Z2-9]{6}$/.test(code)){notice('Enter the six-character code from your instructor.',true);return}startRoom($('joinRole').value,code)});
$('copyRoom').addEventListener('click',async()=>{if(!remote)return;const u=new URL(location.pathname,location.origin);u.searchParams.set('room',remote.code);try{await navigator.clipboard.writeText(u.href);notice('Invite link copied. Only the room code is included.')}catch{notice('Share room code '+remote.code+' with students.')}});
$('leaveRoom').addEventListener('click',()=>detachRemote('Left room. Solo mode restored.'));
$('endRoom').addEventListener('click',()=>{if(remoteConnected()&&remote.role==='host'&&confirm('End this room for all connected learners? Export the log first if needed.'))remote.ws.send(JSON.stringify({type:'end'}))});
$('reconnectRoom').addEventListener('click',()=>{if(remote){remote.retries=0;connectRoom(remote)}});
const invite=new URLSearchParams(location.search).get('room');if(invite&&/^[A-HJ-NP-Z2-9]{6}$/.test(invite.toUpperCase()))$('roomCode').value=invite.toUpperCase();
function lockRoomControls(){
 for(const el of document.querySelectorAll('[data-room-locked]')){el.disabled=false;delete el.dataset.roomLocked}
 if(!remote)return;
 const lock=!remoteConnected()||remote.role==='observer';
 if(lock)for(const el of document.querySelectorAll('.console button:not(#freeze),.console input,.console select,#instructor button,#instructor input,#instructor select,#instructor textarea,#pause,#clearLog')){if(!el.disabled){el.disabled=true;el.dataset.roomLocked='1'}}
}

const timecode=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0');
function log(event,detail,warn=false){state.log.unshift({time:timecode(elapsed()),event,detail,warn});state.log=state.log.slice(0,250)}
function sync(){if(remote){render();return}try{localStorage.setItem(key,JSON.stringify(state))}catch{}channel?.postMessage(state);render()}
function receive(next){if(remote||!next?.patient)return;state=next;render()}
if(channel)channel.onmessage=e=>receive(e.data);window.addEventListener('storage',e=>{if(e.key===key&&e.newValue){try{receive(JSON.parse(e.newValue))}catch{}}});
const getP=()=>{if(state.patient.minShock==null)state.patient.minShock=200;return state.patient};
function deliveredPacing(){const p=getP();return state.pacing&&state.pads&&state.paceOutput>0&&state.paceRate>p.heartRate}
function electrical(){if(remote&&state.derived)return state.derived.electrical;return deliveredPacing()&&state.paceOutput>=getP().threshold}
function mechanical(){if(remote&&state.derived)return state.derived.mechanical;return electrical()&&getP().mechanical}
function pulsePresent(){if(remote&&state.derived)return state.derived.pulse;const p=getP();return electrical()?mechanical():p.hasPulse&&p.rhythm!=='vf'&&p.rhythm!=='asystole'&&p.rhythm!=='pea'&&p.rhythm!=='pvt'}
function effectiveHR(){if(remote&&state.derived)return state.derived.hr;return electrical()?state.paceRate:getP().heartRate}
function effectiveBP(){const p=getP();if(!pulsePresent())return null;if(mechanical())return [Math.max(p.sys,92),Math.max(p.dia,54)];return [p.sys,p.dia]}
function disarm(){state.chargeUntil=0;state.charged=false;state.cleared=false;state.syncDue=0}
const energies=[2,3,4,5,6,7,8,9,10,15,20,30,50,70,100,120,150,200,250,300,360];
const setOptions=(id,entries)=>{$(id).replaceChildren(...entries.map(([v,l])=>{const o=document.createElement('option');o.value=v;o.textContent=l;return o}))};
setOptions('rhythm',Object.entries(rhythms).map(([k,v])=>[k,v[0]]));setOptions('preset',Object.entries(presets).map(([k,v])=>[k,v[0]]));setOptions('energy',energies.map(v=>[v,v+' J']));
function value(id,v){const e=$(id);if(document.activeElement!==e)e.value=v}
function mode(){document.body.classList.toggle('learner',learner);$('mode').textContent=learner?'Instructor view':'Learner view';$('subtitle').textContent=learner?(remote?.role==='observer'?'Observer station · Watch the simulation.':'Learner station · Assess, interpret and treat.'):'Instructor station · Configure a patient, then run the scenario.'}
function render(){
 for(const el of document.querySelectorAll('[data-room-locked]')){el.disabled=false;delete el.dataset.roomLocked}
 const p=getP(),has=pulsePresent(),hr=effectiveHR(),bp=state.lastBP;
 $('hr').textContent=(['vf','asystole'].includes(p.rhythm)&&!electrical()?(p.rhythm==='vf'?'—':'0'):hr);
 $('spo2').textContent=has&&p.oxygen>0?p.oxygen:'—';$('pr').textContent=has?hr:'—';$('etco2').textContent=p.co2;$('rr').textContent=p.resp;
 $('bp').textContent=state.bpUntil>nowMs()?'…':bp?bp.join('/'):'—/—';$('map').textContent=bp?Math.round((bp[0]+2*bp[1])/3):'—';
 $('padstatus').textContent=state.pads?'PADS ON':'PADS OFF';$('padstatus').style.color=state.pads?'#84ed9d':'';
 $('syncstatus').textContent=state.therapy==='cardio'?'SYNC ON':'SYNC OFF';$('syncstatus').style.color=state.therapy==='cardio'?'#ffd06f':'';
 $('pads').textContent=state.pads?'Pads applied · Remove':'Apply therapy pads';$('pads').classList.toggle('active',state.pads);
 for(const id of ['defib','cardio','pace']){$(id).classList.toggle('active',state.therapy===id);$(id).setAttribute('aria-pressed',String(state.therapy===id))}
 $('shockpanel').hidden=state.therapy==='pace';$('pacepanel').hidden=state.therapy!=='pace';
 $('joules').textContent=state.energy;value('energy',state.energy);
 $('syncinfo').textContent=state.therapy==='cardio'?'Synchronized mode · inspect R-wave markers':'Unsynchronized shock mode';
 const charging=state.chargeUntil>nowMs()&&!state.charged;
 $('charge').textContent=state.charged?'Charged · '+state.energy+' J':charging?'Charging…':'Charge';$('charge').disabled=!state.pads||state.charged||charging;
 $('clear').textContent=state.cleared?'✓ All clear':'Confirm all clear';$('clear').classList.toggle('active',state.cleared);$('clear').disabled=!state.charged;
 $('shock').disabled=!state.pads||!state.charged||!state.cleared||state.paused||Boolean(state.syncDue);
 $('disarm').disabled=!state.chargeUntil&&!state.charged;
 $('paceStart').textContent=state.pacing?'Stop pacing':'Start pacing';$('paceStart').disabled=!state.pads;
 $('rateDisplay').textContent=state.paceRate+' bpm';$('outputDisplay').textContent=state.paceOutput+' mA';value('paceRate',state.paceRate);value('paceOutput',state.paceOutput);
 $('pacingStatus').textContent=state.pacing?'Demand pacing ON · '+state.paceRate+' bpm · '+state.paceOutput+' mA':'Demand pacing · standby';
 $('monitorNote').textContent=state.paused?'Simulation paused':state.cpr?'CPR in progress · artifact present':state.pacing?'Pacer active':state.therapy==='cardio'?'SYNC active':'Monitoring';
 $('cpr').textContent=state.cpr?'Stop CPR':'Start CPR';$('cpr').classList.toggle('active',state.cpr);$('pause').textContent=state.paused?'Resume':'Pause';
 $('finding').textContent=state.finding;$('therapyMessage').textContent=state.message;
 if(!remote||remote.role==='host'){for(const id of ['rhythm','heartRate','oxygen','co2','resp','sys','dia','hasPulse','stable','presentation','response','target','threshold','minShock'])value(id,p[id]);$('mechanical').checked=p.mechanical;}
 if(!learner){const container=$('log');container.replaceChildren();const row=(values,header=false,warn=false)=>{const el=document.createElement('div');el.className='log-row'+(header?' head':'');values.forEach((v,i)=>{const c=document.createElement('span');c.className=i===0?'time':i===1?'event'+(warn?' warn':''):'';c.textContent=v;el.appendChild(c)});container.appendChild(el)};row(['TIME','ACTION','DETAIL'],true);if(!state.log.length)row(['—','No events','Start an assessment or change a patient parameter.']);for(const l of state.log)row([l.time,l.event,(l.actor?'['+l.actor+'] ':'')+l.detail],false,l.warn)}
 lockRoomControls();
}
function update(id,fn){$(id).addEventListener('click',()=>{if(remote){if(id==='reset'&&!confirm('Reset room patient and monitor controls?'))return;if(id==='clearLog'&&!confirm('Clear this room’s event log?'))return;sendRemote(id,id==='load'?$('preset').value:undefined);return}fn();sync()})}
function onInput(id,fn,event='input'){$(id).addEventListener(event,e=>{if(remote){const el=e.target;if(id==='paceRate'||id==='paceOutput'){if(event==='input'){$(id==='paceRate'?'rateDisplay':'outputDisplay').textContent=el.value+(id==='paceRate'?' bpm':' mA');return}}let v=el.value;if(el.type==='number'||id==='energy'){if(v==='')return;v=Number(v)}if(id==='mechanical')v=el.checked;if(id==='hasPulse'||id==='stable')v=v==='true';sendRemote(id,v);return}fn(e.target);sync()})}
function resetAll(patient=base){state=initial();state.patient=clone(patient);state.lastBP=effectiveBP();log('Scenario loaded',rhythms[state.patient.rhythm][0]);freeze=false;$('freeze').textContent='Freeze ECG'}
update('mode',()=>{learner=!learner;mode()});
$('popout').addEventListener('click',()=>{const u=new URL(location.href);u.searchParams.set('view','learner');window.open(u,'_blank','noopener')});
$('sound').addEventListener('click',async()=>{sound=!sound;$('sound').textContent=sound?'Sound on':'Sound off';$('sound').setAttribute('aria-pressed',String(sound));if(sound){try{audioCtx??=new (window.AudioContext||window.webkitAudioContext)();await audioCtx.resume()}catch{sound=false;$('sound').textContent='Sound unavailable'}}});
update('pause',()=>{if(state.paused){state.paused=false;state.started=Date.now();log('Resumed','Simulation resumed')}else{state.elapsed=elapsed();state.paused=true;if(state.syncDue){disarm();state.message='Synchronized shock cancelled while paused.'}log('Paused','Simulation paused')}});
update('load',()=>{const v=presets[$('preset').value];resetAll({...base,...v[1]})});
update('reset',()=>{if(confirm('Reset patient, controls and event log?'))resetAll()});
onInput('rhythm',e=>{const id=e.value,p=getP();p.rhythm=id;p.heartRate=rhythms[id][1];if(['vf','asystole','pea','pvt'].includes(id)){p.hasPulse=false;p.stable=false}if(id==='vf'||id==='asystole')p.heartRate=0;disarm();log('Rhythm changed',rhythms[id][0]);state.finding='Reassess patient after a state change.'},'change');
for(const [id,min,max] of [['heartRate',0,300],['oxygen',0,100],['co2',0,100],['resp',0,80],['sys',0,300],['dia',0,200],['threshold',5,200],['minShock',2,360]])onInput(id,e=>{if(e.value==='')return;const v=clamp(Number(e.value),min,max);state.patient[id]=v;e.value=v;log('Patient parameter',id+' → '+v)},'change');
for(const id of ['hasPulse','stable'])onInput(id,e=>{getP()[id]=e.value==='true';log('Patient parameter',id+' → '+e.value)},'change');
for(const id of ['presentation','response','target'])onInput(id,e=>{state.patient[id]=e.value;log('Instructor setting',id+' updated')},'change');
onInput('mechanical',e=>{getP().mechanical=e.checked;log('Instructor setting','Mechanical capture '+(e.checked?'enabled':'disabled'))},'change');
function conversion(){const p=getP();p.rhythm=p.target;p.heartRate=rhythms[p.target][1];if(['pea','vf','asystole','pvt'].includes(p.rhythm)){p.hasPulse=false;p.stable=false;p.sys=0;p.dia=0}else{p.hasPulse=true;p.stable=p.rhythm==='nsr';p.sys=p.stable?112:78;p.dia=p.stable?70:46;p.oxygen=p.oxygen||94;p.resp=p.resp||16;p.co2=Math.max(p.co2,25);p.presentation='Rhythm changed. Reassess patient.'}state.finding='Reassess patient after conversion.';log('Rhythm response',rhythms[p.rhythm][0])}
update('convert',conversion);
update('pulse',()=>{const h=pulsePresent();state.finding=h?'Palpable central pulse present, approximately '+effectiveHR()+' bpm.':'No palpable central pulse.';log('Pulse check',state.finding)});
update('assess',()=>{const p=getP();state.finding=p.presentation+' '+(pulsePresent()?'Central pulse present.':'No central pulse.');log('Patient reassessment',state.finding)});
update('nibp',()=>{state.bpUntil=Date.now()+2300;state.lastBP=null;log('NIBP','Measurement started')});
update('cpr',()=>{state.cpr=!state.cpr;log(state.cpr?'CPR started':'CPR stopped','Simulated chest compressions '+(state.cpr?'in progress':'stopped'))});
$('freeze').addEventListener('click',()=>{freeze=!freeze;if(freeze)frozenTime=elapsed();$('freeze').textContent=freeze?'Unfreeze ECG':'Freeze ECG'});
update('pads',()=>{state.pads=!state.pads;if(!state.pads){disarm();state.pacing=false}state.message=state.pads?'Therapy pads connected. Select the appropriate therapy.':'Therapy pads disconnected.';log('Pads '+(state.pads?'applied':'removed'),'Simulated therapy electrodes')});
for(const id of ['defib','cardio','pace'])update(id,()=>{if(state.therapy===id)return;disarm();state.pacing=false;state.therapy=id;state.message=id==='pace'?'Set pacing rate and output.':id==='cardio'?'Inspect synchronization markers before delivery.':'Select energy and charge.';log('Mode selected',id==='cardio'?'Synchronized cardioversion':id==='defib'?'Defibrillation':'Demand pacing')});
function energy(v){state.energy=v;disarm();log('Energy selected',v+' J')}
onInput('energy',e=>energy(Number(e.value)),'change');update('energyDown',()=>energy(energies[Math.max(0,energies.indexOf(state.energy)-1)]));update('energyUp',()=>energy(energies[Math.min(energies.length-1,energies.indexOf(state.energy)+1)]));
update('charge',()=>{if(!state.pads)return;state.chargeUntil=Date.now()+1500;state.message='Charging selected energy…';log('Charge',state.energy+' J')});
update('clear',()=>{if(!state.charged)return;state.cleared=true;log('Safety check','All clear confirmed')});
update('disarm',()=>{disarm();state.message='Energy discharged internally.';log('Disarmed','Stored energy released internally')});
function appropriateShock(mode,p){
 const arrestShock=['vf','pvt'].includes(p.rhythm)||(p.rhythm==='vt'&&!p.hasPulse);
 if(mode==='defib')return arrestShock;
 return p.hasPulse&&!p.stable&&['svt','af','flutter','vt'].includes(p.rhythm);
}
function deliverShock(){const p=getP(),therapy=state.therapy,good=appropriateShock(therapy,p);state.shockAt=Date.now();log(therapy==='cardio'?'Synchronized shock':'Defibrillation',state.energy+' J · '+(good?'scenario rhythm compatible with selected mode':'review indication and patient condition'),!good);disarm();if(good&&p.response==='convert'&&state.energy>=p.minShock){conversion();state.message='Simulated shock delivered. Reassess patient.'}else{state.message='Simulated shock delivered. Reassess rhythm and pulse.';if(!good)log('Debrief flag','Selected mode is not appropriate for this simulated patient state. Review clinical indication.',true);else log('Therapy response',p.response==='refractory'?'No conversion (refractory setting)':p.response==='convert'?'No conversion (below configured scenario threshold)':'Awaiting instructor response')}if(therapy==='cardio')state.therapy='defib'}
update('shock',()=>{if(!state.pads||!state.charged||!state.cleared||state.paused||state.syncDue)return;const p=getP();if(state.therapy!=='cardio'){deliverShock();return}if(['vf','pvt','asystole'].includes(p.rhythm)||p.heartRate===0){state.message='No reliable R wave detected; synchronized shock not delivered.';log('Sync unavailable','No reliable R-wave marker',true);return}const start=elapsed();let prev=waveform(start);for(let offset=.004;offset<=2.1;offset+=.004){let y=waveform(start+offset);if(y>.86&&prev<=.86){state.syncDue=Date.now()+offset*1000;state.message='Awaiting next detected R wave…';return}prev=y}state.message='No reliable R wave detected. Reassess synchronization.';log('Sync unavailable','No reliable R-wave marker',true)});
onInput('paceRate',e=>{state.paceRate=Number(e.value)},'input');onInput('paceOutput',e=>{state.paceOutput=Number(e.value)},'input');
for(const id of ['paceRate','paceOutput'])$(id).addEventListener('change',()=>{if(remote){sendRemote(id,Number($(id).value));return}log('Pacer adjusted',state.paceRate+' bpm / '+state.paceOutput+' mA');sync()});
update('paceStart',()=>{if(!state.pads)return;state.pacing=!state.pacing;log(state.pacing?'Pacing started':'Pacing stopped',state.paceRate+' bpm / '+state.paceOutput+' mA');state.message=state.pacing?'Pacing active. Inspect ECG and assess mechanical capture.':'Pacer stopped.'});
update('clearLog',()=>{if(confirm('Clear session event log?'))state.log=[]});
$('export').addEventListener('click',()=>{const line=v=>v.map(s=>'"'+String(s).replaceAll('"','""')+'"').join(',');const content=[line(['Time','Action','Actor','Detail','Debrief Flag']),...state.log.slice().reverse().map(l=>line([l.time,l.event,l.actor||'local',l.detail,l.warn?'Yes':'No']))].join('\n');const url=URL.createObjectURL(new Blob([content],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='monitor-simulation-log.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
const G=(x,c,w)=>Math.exp(-(((x-c)/w)**2)), mod=(a,b)=>((a%b)+b)%b;
function timing(t,rate,irregular=false){const period=60/Math.max(rate,1);if(!irregular)return mod(t,period);const seq=[.78,1.2,.91,1.37,.72,1.02];let x=mod(t,period*6);for(const f of seq){if(x<period*f)return x;x-=period*f}return x}
function qrs(t,wide=false){return wide?-.24*G(t,.04,.025)+1.18*G(t,.105,.054)-.73*G(t,.19,.054)+.25*G(t,.28,.065):-.14*G(t,.075,.012)+1.22*G(t,.105,.013)-.31*G(t,.135,.016)}
function waveform(t){
 const p=getP(),r=p.rhythm,rate=Math.max(1,p.heartRate),paced=electrical(),pacer=deliveredPacing(),pPhase=timing(t,state.paceRate);
 if(paced)return 1.8*G(pPhase,.025,.003)+qrs(pPhase-.025,true)-.27*G(pPhase,.37,.075);
 let y=0;
 if(r==='vf')y=.22*Math.sin(2*Math.PI*5.9*t+.6*Math.sin(t*8))+.17*Math.sin(t*49)+.09*Math.sin(t*73)+.13*Math.sin(t*15);
 else if(r==='asystole'||rate===0)y=.009*Math.sin(t*23)+.009*Math.sin(t*2);
 else if(r==='pvt')y=(.62+.49*Math.sin(t*3.1))*Math.sin(t*2*Math.PI*rate/60)*Math.cos(t*2.3);
 else if(r==='vt'){const ph=timing(t,rate);y=qrs(ph,true)-.18*G(ph,.28,.07)}
 else{let waveRate=r==='mobitz'?rate*1.5:rate,ph=timing(t,waveRate,r==='af'),period=60/waveRate,pWave= !['af','flutter','svt','complete','mobitz'].includes(r);const pv=r==='pvc'&&mod(Math.floor(t/period),4)===3;const blocked=r==='mobitz'&&mod(Math.floor(t/period)+1,3)===0;
 if(!blocked)y=qrs(ph,pv)+.30*G(ph,Math.min(.32,period*.79),.07);
 if(pWave)y+=.18*G(ph,.025,.025);
 if(r==='af')y+=.04*Math.sin(t*43)+.025*Math.sin(t*61);
 if(r==='flutter')y+=.13*(2*mod(t,30/rate)/(30/rate)-1);
 if(r==='complete')y+=.18*G(timing(t,84),.03,.023);
 if(r==='mobitz')y+=.18*G(ph,.025,.025);
 if(r==='svt')y-=.09*G(ph,.16,.018);
 }
 if(pacer)y+=1.65*G(pPhase,.025,.003);
 if(state.cpr)y+=.19*Math.sin(2*Math.PI*1.85*t)+.12*Math.sin(2*Math.PI*3.7*t);
 return y;
}
function beatPhase(t){return timing(t,effectiveHR(),!electrical()&&getP().rhythm==='af')}
function pleth(t){if(!pulsePresent())return .012*Math.sin(t*18);const phase=beatPhase(t-.12);return .84*G(phase,.19,.105)+.23*G(phase,.39,.09)}
function capno(t){const rr=getP().resp;if(rr<=0)return 0;const z=mod(t,60/rr)/(60/rr),amp=getP().co2/50;if(z<.08||z>.62)return 0;if(z<.20)return amp*((z-.08)/.12);if(z<.55)return amp*(.87+.13*(z-.20)/.35);return amp*(1-(z-.55)/.07)}
function draw(id,color,t,fn,scale,baseY,windowSize){
 const c=$(id),rect=c.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
 if(!rect.width||!rect.height)return;const w=Math.round(rect.width*dpr),h=Math.round(rect.height*dpr);if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 const ctx=c.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);const W=rect.width,H=rect.height;ctx.clearRect(0,0,W,H);
 const gx=W/windowSize/5;ctx.lineWidth=.6;for(let x=0;x<W;x+=gx){ctx.strokeStyle='#142327';ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let y=0;y<H;y+=H/8){ctx.strokeStyle='#142327';ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
 ctx.strokeStyle=color;ctx.lineWidth=1.65;ctx.lineJoin='round';ctx.beginPath();let prev=0;
 const samples=Math.ceil(W*2);for(let i=0;i<=samples;i++){const x=i/samples*W,tt=t-windowSize+x/W*windowSize;let v=fn(tt);if(nowMs()-state.shockAt<270&&id==='ecg'&&x/W>.92)v+=.8*Math.sin(i*2);const y=clamp(H*baseY-v*H*scale,5,H-4);i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);if(id==='ecg'&&state.therapy==='cardio'&&i>0&&v>0.86&&prev<=.86&&!['vf','pvt','asystole'].includes(getP().rhythm)){ctx.save();ctx.fillStyle='#ffd06f';ctx.fillRect(x-1,24,2,10);ctx.restore()}prev=v}ctx.stroke();
}
function tick(now){
 if(now-lastRender>32){lastRender=now;const t=freeze?frozenTime:elapsed();draw('ecg','#84ed9d',t,waveform,.34,.58,6);draw('pleth','#79d3f7',elapsed(),pleth,.62,.81,6);draw('capno','#ffd06f',elapsed(),capno,.53,.81,12);$('timer').textContent=timecode(elapsed());if(!remote&&state.chargeUntil&&!state.charged&&Date.now()>=state.chargeUntil){if(!state.charged){state.charged=true;state.message='Charged. Confirm all clear before delivery.';log('Charge complete',state.energy+' J');sync()}}if(!remote&&state.syncDue&&!state.paused&&Date.now()>=state.syncDue){const other=stored();if(other&&!other.syncDue){receive(other)}else{deliverShock();sync()}}if(!remote&&state.bpUntil&&Date.now()>=state.bpUntil){state.bpUntil=0;state.lastBP=effectiveBP();log('NIBP result',state.lastBP?state.lastBP.join('/')+' mmHg':'No reading');sync()}if(sound&&!state.paused&&pulsePresent()&&audioCtx){const n=Math.floor(elapsed()*Math.max(effectiveHR(),1)/60);if(n!==lastBeep){lastBeep=n;const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=500+getP().oxygen*4;g.gain.setValueAtTime(.035,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.08);o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.09)}}}requestAnimationFrame(tick)
}
mode();if(!stored()){state.lastBP=effectiveBP();log('Scenario loaded','Normal sinus rhythm');sync()}else render();requestAnimationFrame(tick);
try{const saved=JSON.parse(sessionStorage.getItem(SESSION_KEY));if(saved?.code&&saved?.token&&['host','learner','observer'].includes(saved.role))connectRoom(saved)}catch{}
