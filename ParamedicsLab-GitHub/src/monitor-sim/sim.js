import {rhythms,presets,energies,makeSession,operate,allowed,finishDue,project} from './engine.mjs';
import {randomId,pack,unpack,makePeer,gather,inviteURL,watchPeer,safeSend} from './peer.mjs';

const $=id=>document.getElementById(id),clone=v=>JSON.parse(JSON.stringify(v)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const params=new URLSearchParams(location.search);
let state=makeSession(),learnerView=false,remote=null,mirror=null,pending=null,savedSolo=null,localStatus='',statusError=false,pairBusy=false;
let revision=0,clockOffset=0,freeze=false,frozenTime=0,sound=false,audioCtx=null,lastBeep=-1,lastFrame=0,focusMode=false;
const peers=new Map(),signalHistory=[];
const nowMs=()=>Date.now()+clockOffset;
const elapsed=()=>Math.max(0,state.elapsed+(state.paused?0:(nowMs()-state.started)/1000));
const timecode=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0');
const hosting=()=>!!mirror||peers.size>0||!!pending;
const connected=()=>remote?.ready===true;
const signal=()=>state.derived?state:project(state,'learner');
function recordSignal(reset=false){
 const t=elapsed(),p=signal();
 const sample={patient:{...p.patient},derived:{...p.derived},cpr:p.cpr,pacing:p.pacing,pads:p.pads,paceRate:p.paceRate,paceOutput:p.paceOutput,therapy:p.therapy,shockAt:p.shockAt};
 const sig=JSON.stringify(sample),last=signalHistory.at(-1);
 if(reset||last&&t<last.time-.2)signalHistory.length=0;
 if(signalHistory.at(-1)?.sig!==sig)signalHistory.push({time:t,signal:sample,sig});
 while(signalHistory.length>1&&(signalHistory[1].time<t-14||signalHistory.length>50))signalHistory.shift()
}
function at(t){for(let i=signalHistory.length-1;i>=0;i--)if(signalHistory[i].time<=t)return signalHistory[i].signal;return signalHistory[0]?.signal||signal()}
function receiveSnapshot(data){
 if(data.type!=='snapshot'||data.version!==1||!data.state?.patient||!data.state.derived||!Number.isFinite(data.serverNow)||!Number.isFinite(data.rev))return;
 if(remote?.lastRev!=null&&data.rev<remote.lastRev)return;
 remote.lastRev=data.rev;const first=!remote.ready;
 state=data.state;clockOffset=data.serverNow-Date.now();remote.ready=true;remote.lastSeen=Date.now();recordSignal(first);if(first){showPair(false);notice('Direct monitor connection established.');$('joinPrompt').textContent='Connected to your instructor.'}render()
}
function snapshot(role){return {type:'snapshot',version:1,serverNow:Date.now(),rev:revision,state:project(state,role)}}
function sendTo(slot,data){if(slot.kind==='local'){try{slot.bc.postMessage(data);return true}catch{return false}}return safeSend(slot.dc,data)}
function push(){revision++;if(mirror?.joined)sendTo(mirror,snapshot(mirror.role));for(const slot of peers.values())if(slot.dc?.readyState==='open')sendTo(slot,snapshot(slot.role))}
function apply(action,value,role='host',origin=null){
 if(!allowed(role,action)){if(origin)sendTo(origin,{type:'error',error:'Action not permitted for this device.'});return}
 const due=finishDue(state);
 const result=operate(state,action,value,role,Date.now(),!hosting()&&!remote);
 if(!result.ok){if(origin)sendTo(origin,{type:'error',error:result.error});else notice(result.error,true);if(due){recordSignal();push();render()}return}
 if(action==='load'||action==='reset'){freeze=false;$('freeze').textContent='Freeze ECG';recordSignal(true)}else recordSignal();
 push();render()
}
function dispatch(action,value){
 if(remote){if(!connected()){notice('Connection interrupted. Controls are locked.',true);return}if(remote.role!=='learner')return;
  if(!allowed('learner',action)){notice('Instructor-only control.',true);return}
  sendTo(remote,{type:'action',action,value});return
 }
 apply(action,value,learnerView?'learner':'host')
}
function handleStudent(slot,message){
 if(typeof message!=='string'||message.length>4096)return;
 let data;try{data=JSON.parse(message)}catch{return}
 if(data.type==='hello'){sendTo(slot,snapshot(slot.role));return}
 if(data.type==='action'&&typeof data.action==='string'){
  const t=Date.now();if(!slot.rateStart||t-slot.rateStart>1000){slot.rateStart=t;slot.rateCount=0}
  if(++slot.rateCount>12)return;
  apply(data.action,data.value,slot.role,slot)
 }
}
function notice(message,error=false){localStatus=message;statusError=error;$('pairNotice').textContent=message;$('pairNotice').classList.toggle('error',error)}
function showPair(open){$('pairBody').hidden=!open;$('pairToggle').setAttribute('aria-expanded',String(open));$('pairToggle').textContent=open?'Hide pairing':'Pair a device'}
$('pairToggle').addEventListener('click',()=>showPair($('pairBody').hidden));
const setOptions=(id,entries)=>{$(id).replaceChildren(...entries.map(([v,l])=>{const o=document.createElement('option');o.value=v;o.textContent=l;return o}))};
setOptions('rhythm',Object.entries(rhythms).map(([k,v])=>[k,v[0]]));
setOptions('preset',Object.entries(presets).map(([k,v])=>[k,v[0]]));
setOptions('energy',energies.map(v=>[v,v+' J']));
function mode(){
 const student=!!remote||learnerView;document.body.classList.toggle('learner',student);document.body.classList.toggle('remote',!!remote);document.body.classList.toggle('observer',remote?.role==='observer');
 $('mode').textContent=learnerView?'Instructor view':'Learner view';
 $('subtitle').textContent=remote?(remote.role==='observer'?'Observer screen · read-only':'Learner monitor · assess and treat'):(learnerView?'Independent learner practice':'Instructor station · configure and run the patient');
}
function connUI(){
 const n=[...peers.values()].filter(p=>p.dc?.readyState==='open').length+(mirror?.joined?1:0);
 const peerPending=peers.size>n-(mirror?.joined?1:0);
 const live=remote?connected():n>0;
 $('connectionDot').classList.toggle('live',!!live);
 $('connectionDot').classList.toggle('pending',!live&&(!!remote||hosting()));
 $('connectionTitle').textContent=remote?(connected()?(remote.role==='observer'?'Connected display':'Connected learner'):'Awaiting instructor connection'):hosting()?'Instructor direct session':'Standalone practice';
 $('connectionStatus').textContent=remote?(connected()?'Direct browser connection · no relay':remote.status||'Waiting for the instructor. Controls are locked.'):hosting()?(n+' connected device'+(n===1?'':'s')+(peerPending||pending?' · pairing in progress':'')+' · local only'):'No server or external connection required.';
 $('leavePeer').hidden=!remote&&!hosting();$('leavePeer').textContent=remote?'Leave connection':'End connections';
 $('hostPair').hidden=!!remote;$('joinPair').hidden=!remote||remote.kind==='local';$('pairToggle').hidden=remote?.kind==='local'&&!connected();
 $('createInvite').disabled=pairBusy||peers.size>=4||!!pending;$('joinInvite').disabled=pairBusy||hosting();$('acceptAnswer').disabled=pairBusy||!pending;
 $('offerBox').hidden=!pending;
 document.body.classList.toggle('disconnected',!!remote&&!connected());
 const list=$('peerList');list.replaceChildren();list.hidden=!!remote||peers.size===0&&!mirror;
 if(!remote){
  const entries=[...peers.values(),...(mirror?[mirror]:[])];
  entries.forEach((p,i)=>{const row=document.createElement('div');row.className='peer-chip';const label=document.createElement('span');label.textContent=(p.kind==='local'?'Display tab':p.role==='observer'?'Observer':'Learner')+' · '+(p.kind==='local'?(p.joined?'connected':'waiting'):p.dc?.readyState==='open'?'connected':p.status||'pairing');const btn=document.createElement('button');btn.textContent='Remove';btn.onclick=()=>{removeSlot(p);render()};row.append(label,btn);list.append(row)})
 }
}
function removeSlot(slot){
 sendTo(slot,{type:'ended'});try{slot.dc?.close();slot.pc?.close();slot.bc?.close()}catch{}
 if(slot===mirror){mirror=null}else{peers.delete(slot.id);if(pending===slot)pending=null}
}
function endAll(){
 for(const slot of [...peers.values()])removeSlot(slot);if(mirror)removeSlot(mirror);pending=null;notice('All direct connections ended.');render()
}
function leaveRemote(message='Connection ended. Returned to independent practice.'){
 const r=remote;remote=null;try{r?.dc?.close();r?.pc?.close();r?.bc?.close()}catch{}
 state=savedSolo||makeSession();savedSolo=null;clockOffset=0;learnerView=false;freeze=false;$('freeze').textContent='Freeze ECG';recordSignal(true);notice(message);showPair(false);mode();render()
}
$('leavePeer').addEventListener('click',()=>{if(remote)leaveRemote();else if(confirm('Disconnect all connected learner screens?'))endAll()});
function beginHost(){
 if(!hosting()){state.patient.response='manual';state.finding='Reassess patient.';recordSignal()}
 learnerView=false;mode()
}
function installHostChannel(slot,dc){
 slot.dc=dc;
 dc.onopen=()=>{slot.status='connected';if(pending===slot)pending=null;sendTo(slot,snapshot(slot.role));notice('Learner connected directly. You can now change the patient.');render()};
 dc.onmessage=e=>handleStudent(slot,e.data);
 dc.onclose=()=>{if(!peers.has(slot.id))return;slot.status='disconnected';peers.delete(slot.id);if(pending===slot)pending=null;notice('A linked device disconnected. Create a new invitation if needed.');render()};
 dc.onerror=()=>{slot.status='connection error';notice('Connection error. Try another invitation on the same network.',true);render()}
}
$('createInvite').addEventListener('click',async()=>{
 if(pairBusy||remote||pending||peers.size>=4)return;
 const role=$('pairRole').value;
 if(role==='learner'&&[...peers.values(),...(mirror?[mirror]:[])].some(p=>p.role==='learner')){notice('Only one operator per monitor. Choose Observer for other screens.',true);return}
 pairBusy=true;beginHost();notice('Gathering a direct local connection…');render();
 let slot;
 try{
  const pc=makePeer();slot={id:randomId(),role,pc,kind:'rtc',status:'gathering'};peers.set(slot.id,slot);pending=slot;
  installHostChannel(slot,pc.createDataChannel('paramedicslab-monitor',{ordered:true}));
  watchPeer(pc,status=>{if(!peers.has(slot.id))return;slot.status=status;if(['failed','closed'].includes(status)){removeSlot(slot);notice('Direct pairing failed. Check local Wi-Fi, then create a new invite. No relay was used.',true)}render()});
  const description=await gather(pc,await pc.createOffer());
  if(!peers.has(slot.id))throw Error('Invitation was cancelled.');
  const code=await pack({version:1,kind:'offer',id:slot.id,role,description});
  if(!peers.has(slot.id))throw Error('Invitation was cancelled.');
  $('offerLink').value=inviteURL(code);$('answerInput').value='';slot.status='invite ready';notice('Share the invite link; paste the learner’s returned code here.');
 }catch(e){if(slot)removeSlot(slot);notice(e.message||'Could not create a direct invitation.',true)}finally{pairBusy=false;render()}
});
$('acceptAnswer').addEventListener('click',async()=>{
 if(pairBusy||!pending)return;const slot=pending;pairBusy=true;render();notice('Connecting directly…');
 try{
  const data=await unpack($('answerInput').value,'answer');
  if(data.id!==slot.id||data.role!==slot.role)throw Error('This answer belongs to a different invitation.');
  if(!peers.has(slot.id))throw Error('This invitation was removed.');
  await slot.pc.setRemoteDescription(data.description);
  pending=null;slot.status='connecting';$('answerInput').value='';
  notice('Negotiating the direct connection. Both devices should stay on the same network.');
  setTimeout(()=>{if(peers.has(slot.id)&&slot.dc?.readyState!=='open'){notice('Still waiting for a direct connection. If the network blocks device-to-device traffic, remove this device and use a display tab.',true);render()}},15000)
 }catch(e){notice(e.message||'The answer could not be applied.',true)}finally{pairBusy=false;render()}
});
function setRemote(r){
 savedSolo=clone(state);remote=r;learnerView=true;mode();showPair(true);render()
}
function installStudentChannel(r,dc){
 if(dc.label!=='paramedicslab-monitor'){dc.close();return}
 r.dc=dc;dc.onopen=()=>{if(remote!==r)return;r.status='Waiting for instructor monitor…';safeSend(dc,{type:'hello'});render()};
 dc.onmessage=e=>{if(remote!==r||typeof e.data!=='string'||e.data.length>100000)return;let data;try{data=JSON.parse(e.data)}catch{return}handleHostMessage(data)};
 dc.onclose=()=>{if(remote===r){r.ready=false;r.status='Direct connection closed. Ask for a new invitation.';notice(r.status,true);render()}};
 dc.onerror=()=>{if(remote===r){r.ready=false;r.status='Connection error. Rejoin with a new invite.';notice(r.status,true);render()}}
}
function handleHostMessage(data){
 if(!remote)return;
 if(data.type==='ended'){leaveRemote('Your instructor ended the simulation connection.');return}
 if(data.type==='error'){notice(data.error,true);return}
 if(data.type==='snapshot'){receiveSnapshot(data);return}
 if(data.type==='ping'){remote.lastSeen=Date.now()}
}
async function joinInvite(raw){
 if(pairBusy||remote||hosting())return;
 pairBusy=true;render();notice('Reading the instructor invitation…');
 let r;
 try{
  const data=await unpack(raw,'offer');
  const pc=makePeer();r={id:data.id,role:data.role,kind:'rtc',pc,ready:false,status:'Preparing local answer…'};setRemote(r);
  $('answerBox').hidden=true;$('joinPrompt').textContent='Preparing your connection code…';
  pc.ondatachannel=e=>installStudentChannel(r,e.channel);
  watchPeer(pc,status=>{if(remote!==r)return;if(status==='connected'){r.status='Waiting for monitor state…';safeSend(r.dc,{type:'hello'})}else if(['disconnected','failed','closed'].includes(status)){r.ready=false;r.status='Direct connection interrupted. Check local Wi-Fi or ask for a new invite.';notice(r.status,true)}render()});
  await pc.setRemoteDescription(data.description);const description=await gather(pc,await pc.createAnswer());
  if(remote!==r)throw Error('Pairing cancelled.');
  $('answerCode').value=await pack({version:1,kind:'answer',id:r.id,role:r.role,description});
  if(remote!==r)return;$('answerBox').hidden=false;$('joinPrompt').textContent='Return this code to your instructor. Leave this tab open.';r.status='Return the connection code to your instructor.';
  notice('Pairing code ready. Your instructor must paste it to finish.');
 }catch(e){if(r&&remote===r){leaveRemote('Pairing could not be completed.');showPair(true)}notice(e.message||'Could not join the instructor.',true)}finally{pairBusy=false;render()}
}
$('joinInvite').addEventListener('click',()=>joinInvite($('inviteInput').value));
async function copyField(id,name){const el=$(id),value=el.value;if(!value)return;try{await navigator.clipboard.writeText(value);notice(name+' copied.')}catch{el.focus();el.select();notice('Select and copy the highlighted '+name.toLowerCase()+'.')}}
$('copyInvite').addEventListener('click',()=>copyField('offerLink','Invite link'));
$('copyAnswer').addEventListener('click',()=>copyField('answerCode','Connection code'));

// A projected tab in the same browser profile is also fully client-side and needs no WebRTC.
$('popout').addEventListener('click',()=>{
 if(remote)return;if(!globalThis.BroadcastChannel){notice('This browser does not support local display tabs. Try direct pairing.',true);showPair(true);return}
 if(mirror){notice('A display tab is already open. End it before opening another.',true);return}
 beginHost();const id=randomId(),bc=new BroadcastChannel('pl-monitor-'+id),role=[...peers.values()].some(p=>p.role==='learner')?'observer':'learner';
 mirror={id,role,bc,kind:'local',joined:false,lastSeen:Date.now()};const slot=mirror;
 bc.onmessage=e=>{if(mirror!==slot)return;const d=e.data;if(d?.type==='join'){slot.joined=true;slot.lastSeen=Date.now();sendTo(slot,snapshot(role));render()}else if(d?.type==='leave'){removeSlot(slot);render()}else if(d?.type==='pong'){slot.lastSeen=Date.now()}else handleStudent(slot,JSON.stringify(d))};
 const url=new URL(location.href);url.hash='';url.search='';url.searchParams.set('display',id);url.searchParams.set('role',role);window.open(url.href,'_blank','noopener');
 notice('Display tab opened. Move it to your second screen.');render()
});
function joinDisplay(id){
 if(!/^[a-f0-9]{32}$/.test(id)||!globalThis.BroadcastChannel)return;
 const role=params.get('role')==='observer'?'observer':'learner';
 const bc=new BroadcastChannel('pl-monitor-'+id),r={id,role,bc,kind:'local',ready:false,lastSeen:Date.now(),status:'Waiting for the instructor tab…'};
 setRemote(r);showPair(false);
 bc.onmessage=e=>{if(remote!==r)return;const d=e.data;if(d?.type==='ping'){r.lastSeen=Date.now();sendTo(r,{type:'pong'});if(!r.ready)sendTo(r,{type:'join'})}else if(d?.type==='snapshot'&&d.state){handleHostMessage(d)}else if(d?.type==='ended'||d?.type==='error')handleHostMessage(d)};
 sendTo(r,{type:'join'})
}
setInterval(()=>{
 if(!remote&&finishDue(state)){recordSignal();push();render()}
 if(mirror){if(mirror.joined&&Date.now()-mirror.lastSeen>18000){removeSlot(mirror);render()}else sendTo(mirror,{type:'ping'})}
 if(remote?.kind==='local'&&Date.now()-remote.lastSeen>12000&&remote.ready){remote.ready=false;remote.status='Instructor tab disconnected. Controls locked.';notice(remote.status,true);render()}
},1500);
window.addEventListener('pagehide',()=>{if(remote?.kind==='local')sendTo(remote,{type:'leave'});else if(!remote){if(mirror)sendTo(mirror,{type:'ended'});for(const p of peers.values())sendTo(p,{type:'ended'})}});

function value(id,v){const el=$(id);if(document.activeElement!==el&&v!=null)el.value=v}
function render(){
 const p=state.patient,d=signal().derived,has=d.pulse,hr=d.hr,bp=state.lastBP;
 $('hr').textContent=['vf','asystole'].includes(p.rhythm)&&!d.electrical?(p.rhythm==='vf'?'—':'0'):hr;$('spo2').textContent=has&&p.oxygen>0?p.oxygen:'—';$('pr').textContent=has?hr:'—';$('etco2').textContent=p.co2;$('rr').textContent=p.resp;
 $('bp').textContent=state.bpUntil?'…':bp?bp.join('/'):'—/—';$('map').textContent=bp?Math.round((bp[0]+2*bp[1])/3):'—';
 $('padstatus').textContent=state.pads?'PADS ON':'PADS OFF';$('padstatus').style.color=state.pads?'#84ed9d':'';
 $('syncstatus').textContent=state.therapy==='cardio'?'SYNC ON':'SYNC OFF';$('syncstatus').style.color=state.therapy==='cardio'?'#ffd06f':'';
 $('pads').textContent=state.pads?'Pads connected · Remove':'Apply therapy pads';$('pads').classList.toggle('active',state.pads);
 for(const id of ['defib','cardio','pace']){$(id).classList.toggle('active',state.therapy===id);$(id).setAttribute('aria-pressed',String(state.therapy===id))}
 $('shockpanel').hidden=state.therapy==='pace';$('pacepanel').hidden=state.therapy!=='pace';
 $('joules').textContent=state.energy;value('energy',state.energy);
 $('syncinfo').textContent=state.therapy==='cardio'?'Synchronized · inspect R-wave markers':'Unsynchronized shock mode';
 $('charge').textContent=state.charged?'Charged · '+state.energy+' J':state.chargeUntil?'Charging…':'Charge';
 $('clear').textContent=state.cleared?'✓ All clear':'Confirm all clear';$('clear').classList.toggle('active',state.cleared);
 $('paceStart').textContent=state.pacing?'Stop pacing':'Start pacing';$('rateDisplay').textContent=state.paceRate+' bpm';$('outputDisplay').textContent=state.paceOutput+' mA';value('paceRate',state.paceRate);value('paceOutput',state.paceOutput);
 $('pacingStatus').textContent=state.pacing?'Demand pacing ON · '+state.paceRate+' bpm · '+state.paceOutput+' mA':'Demand pacing · standby';
 $('monitorNote').textContent=remote&&!connected()?'Link interrupted · last known state':state.paused?'Simulation paused':state.cpr?'CPR in progress · artifact present':state.pacing?'Pacer active':state.therapy==='cardio'?'SYNC active':'Monitoring';
 let alert=!has?'PULSE SIGNAL UNAVAILABLE':p.oxygen>0&&p.oxygen<90?'SpO₂ LOW':hr<50?'HR LOW':hr>130?'HR HIGH':'MONITORING';
 if(remote&&!connected())alert='CONNECTION INTERRUPTED';$('alarmText').textContent=alert;$('alarmText').classList.toggle('alert',alert!=='MONITORING');
 $('cpr').textContent=state.cpr?'Stop CPR':'Start CPR';$('cpr').classList.toggle('active',state.cpr);$('pause').textContent=state.paused?'Resume':'Pause';$('finding').textContent=state.finding;$('therapyMessage').textContent=state.message;
 const locked=!!remote&&(!connected()||remote.role==='observer');
 for(const el of document.querySelectorAll('.console button:not(#freeze),.console input,.console select'))el.disabled=locked;
 $('charge').disabled=locked||!state.pads||state.charged||!!state.chargeUntil;
 $('clear').disabled=locked||!state.charged;
 $('shock').disabled=locked||!state.pads||!state.charged||!state.cleared||state.paused||!!state.syncDue;
 $('disarm').disabled=locked||!state.chargeUntil&&!state.charged;
 $('paceStart').disabled=locked||!state.pads;$('nibp').disabled=locked||!!state.bpUntil;
 if(!remote&&!learnerView){
  for(const id of ['rhythm','heartRate','oxygen','co2','resp','sys','dia','hasPulse','stable','presentation','response','target','threshold','minShock'])value(id,p[id]);$('mechanical').checked=p.mechanical;
  const container=$('log');container.replaceChildren();const row=(values,header=false,warn=false)=>{const el=document.createElement('div');el.className='log-row'+(header?' head':'');values.forEach((v,i)=>{const c=document.createElement('span');c.className=i===0?'time':i===1?'event'+(warn?' warn':''):'';c.textContent=v;el.appendChild(c)});container.appendChild(el)};row(['TIME','ACTION','DETAIL'],true);
  if(!state.log?.length)row(['—','No events','Start an assessment or change a patient parameter.']);else for(const l of state.log)row([l.time,l.event,(l.actor?'['+l.actor+'] ':'')+l.detail],false,l.warn)
 }
 connUI()
}
const binds=['pulse','assess','nibp','cpr','pads','defib','cardio','pace','energyDown','energyUp','charge','clear','disarm','shock','paceStart','pause','convert'];
for(const id of binds)$(id).addEventListener('click',()=>dispatch(id));
$('load').addEventListener('click',()=>dispatch('load',$('preset').value));
$('reset').addEventListener('click',()=>{if(confirm('Reset the patient and monitor controls?'))dispatch('reset')});
$('clearLog').addEventListener('click',()=>{if(confirm('Clear the event log?'))dispatch('clearLog')});
for(const id of ['heartRate','oxygen','co2','resp','sys','dia','threshold','minShock','energy','paceRate','paceOutput'])$(id).addEventListener('change',()=>{const el=$(id);if(el.value!=='')dispatch(id,Number(el.value))});
for(const id of ['rhythm','presentation','response','target'])$(id).addEventListener('change',()=>dispatch(id,$(id).value));
for(const id of ['hasPulse','stable'])$(id).addEventListener('change',()=>dispatch(id,$(id).value==='true'));
$('mechanical').addEventListener('change',()=>dispatch('mechanical',$('mechanical').checked));
for(const id of ['paceRate','paceOutput'])$(id).addEventListener('input',()=>$(id==='paceRate'?'rateDisplay':'outputDisplay').textContent=$(id).value+(id==='paceRate'?' bpm':' mA'));
$('freeze').addEventListener('click',()=>{freeze=!freeze;if(freeze)frozenTime=elapsed();$('freeze').textContent=freeze?'Unfreeze ECG':'Freeze ECG'});
$('mode').addEventListener('click',()=>{if(remote)return;learnerView=!learnerView;mode();render()});
$('fullscreen').addEventListener('click',async()=>{focusMode=!focusMode;document.body.classList.toggle('focusmode',focusMode);$('fullscreen').textContent=focusMode?'Exit full screen':'Full screen';try{if(focusMode&&document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else if(!focusMode&&document.fullscreenElement)await document.exitFullscreen()}catch{}});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&focusMode){focusMode=false;document.body.classList.remove('focusmode');$('fullscreen').textContent='Full screen'}});
$('sound').addEventListener('click',async()=>{sound=!sound;$('sound').textContent=sound?'Sound on':'Sound off';$('sound').setAttribute('aria-pressed',String(sound));if(sound){try{audioCtx??=new (window.AudioContext||window.webkitAudioContext)();await audioCtx.resume()}catch{sound=false;$('sound').textContent='Sound unavailable'}}});
$('export').addEventListener('click',()=>{if(!state.log)return;const line=v=>v.map(s=>'"'+String(s).replaceAll('"','""')+'"').join(',');const content=[line(['Time','Action','Actor','Detail','Debrief Flag']),...state.log.slice().reverse().map(l=>line([l.time,l.event,l.actor||'local',l.detail,l.warn?'Yes':'No']))].join('\n');const url=URL.createObjectURL(new Blob([content],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='monitor-simulation-log.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});

const G=(x,c,w)=>Math.exp(-(((x-c)/w)**2)),mod=(a,b)=>((a%b)+b)%b;
function timing(t,rate,irregular=false){const period=60/Math.max(rate,1);if(!irregular)return mod(t,period);const seq=[.78,1.2,.91,1.37,.72,1.02];let x=mod(t,period*6);for(const f of seq){if(x<period*f)return x;x-=period*f}return x}
function qrs(t,wide=false){return wide?-.24*G(t,.04,.025)+1.18*G(t,.105,.054)-.73*G(t,.19,.054)+.25*G(t,.28,.065):-.14*G(t,.075,.012)+1.22*G(t,.105,.013)-.31*G(t,.135,.016)}
function waveform(t,s){
 const p=s.patient,r=p.rhythm,rate=Math.max(1,p.heartRate),paced=s.derived.electrical,pacer=s.pacing&&s.pads&&s.paceOutput>0&&s.paceRate>p.heartRate,pPhase=timing(t,s.paceRate);
 if(paced)return 1.8*G(pPhase,.025,.003)+qrs(pPhase-.025,true)-.27*G(pPhase,.37,.075);
 let y=0;
 if(r==='vf')y=.22*Math.sin(2*Math.PI*5.9*t+.6*Math.sin(t*8))+.17*Math.sin(t*49)+.09*Math.sin(t*73)+.13*Math.sin(t*15);
 else if(r==='asystole'||p.heartRate===0)y=.009*Math.sin(t*23)+.009*Math.sin(t*2);
 else if(r==='pvt')y=(.62+.49*Math.sin(t*3.1))*Math.sin(t*2*Math.PI*rate/60)*Math.cos(t*2.3);
 else if(r==='vt'){const ph=timing(t,rate);y=qrs(ph,true)-.18*G(ph,.28,.07)}
 else{let waveRate=r==='mobitz'?rate*1.5:rate,ph=timing(t,waveRate,r==='af'),period=60/waveRate,pWave=!['af','flutter','svt','complete','mobitz'].includes(r);const pv=r==='pvc'&&mod(Math.floor(t/period),4)===3,blocked=r==='mobitz'&&mod(Math.floor(t/period)+1,3)===0;
  if(!blocked)y=qrs(ph,pv)+.30*G(ph,Math.min(.32,period*.79),.07);
  if(pWave)y+=.18*G(ph,.025,.025);
  if(r==='af')y+=.04*Math.sin(t*43)+.025*Math.sin(t*61);
  if(r==='flutter')y+=.13*(2*mod(t,30/rate)/(30/rate)-1);
  if(r==='complete')y+=.18*G(timing(t,84),.03,.023);
  if(r==='mobitz')y+=.18*G(ph,.025,.025);
  if(r==='svt')y-=.09*G(ph,.16,.018);
 }
 if(pacer)y+=1.65*G(pPhase,.025,.003);if(s.cpr)y+=.19*Math.sin(2*Math.PI*1.85*t)+.12*Math.sin(2*Math.PI*3.7*t);return y
}
function pleth(t,s){if(!s.derived.pulse)return .012*Math.sin(t*18);const phase=timing(t-.12,s.derived.hr,!s.derived.electrical&&s.patient.rhythm==='af');return .84*G(phase,.19,.105)+.23*G(phase,.39,.09)}
function capno(t,s){const rr=s.patient.resp;if(rr<=0)return 0;const z=mod(t,60/rr)/(60/rr),amp=s.patient.co2/50;if(z<.08||z>.62)return 0;if(z<.20)return amp*((z-.08)/.12);if(z<.55)return amp*(.87+.13*(z-.20)/.35);return amp*(1-(z-.55)/.07)}
function draw(id,color,t,fn,scale,baseY,windowSize){
 const c=$(id),rect=c.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);if(!rect.width||!rect.height)return;
 const w=Math.round(rect.width*dpr),h=Math.round(rect.height*dpr);if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 const ctx=c.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);const W=rect.width,H=rect.height;ctx.clearRect(0,0,W,H);
 const gx=W/windowSize/5;ctx.lineWidth=.6;ctx.strokeStyle='#112325';for(let x=0;x<W;x+=gx){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let y=0;y<H;y+=H/8){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
 const phase=mod(t,windowSize)/windowSize,head=phase*W,cycle=t-mod(t,windowSize);
 ctx.strokeStyle=color;ctx.lineWidth=1.8;ctx.lineJoin='round';ctx.shadowBlur=3;ctx.shadowColor=color;ctx.beginPath();let prev=0,started=false;
 const samples=Math.ceil(W*2);for(let i=0;i<=samples;i++){
  const x=i/samples*W,distance=mod(x-head,W);if(distance<16&&distance>0){started=false;prev=0;continue}
  let tt=cycle+x/W*windowSize;if(x>head)tt-=windowSize;
  const s=at(tt),v=fn(tt,s),y=clamp(H*baseY-v*H*scale,5,H-4);
  if(!started){ctx.moveTo(x,y);started=true}else ctx.lineTo(x,y);
  if(id==='ecg'&&s.therapy==='cardio'&&v>.86&&prev<=.86&&!['vf','pvt','asystole'].includes(s.patient.rhythm)){ctx.save();ctx.shadowBlur=0;ctx.fillStyle='#ffd06f';ctx.fillRect(x-1,22,3,10);ctx.restore()}prev=v
 }
 ctx.stroke();ctx.shadowBlur=0;ctx.fillStyle=color;ctx.globalAlpha=.55;ctx.fillRect(head,5,1,Math.max(10,H-10));ctx.globalAlpha=1;
 if(id==='ecg'&&nowMs()-state.shockAt<400){ctx.fillStyle='#eaf5ef';ctx.globalAlpha=.12;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}
}
function tick(now){
 if(now-lastFrame>33){lastFrame=now;if(!remote&&finishDue(state)){recordSignal();push();render()}
 const t=elapsed();draw('ecg','#8ef9a4',freeze?frozenTime:t,waveform,.34,.59,6);draw('pleth','#78d8ff',t,pleth,.63,.82,6);draw('capno','#ffcf6a',t,capno,.55,.82,12);$('timer').textContent=timecode(t);$('screenClock').textContent=timecode(t);
 const d=signal().derived;if(sound&&!state.paused&&(!remote||connected())&&d.pulse&&audioCtx){const n=Math.floor(t*Math.max(d.hr,1)/60);if(n!==lastBeep){lastBeep=n;const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=500+state.patient.oxygen*4;g.gain.setValueAtTime(.035,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.08);o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.09)}}
 }requestAnimationFrame(tick)
}
recordSignal(true);mode();render();requestAnimationFrame(tick);
const fragment=location.hash;
if(params.has('display'))joinDisplay(params.get('display'));
else if(fragment.startsWith('#pl-invite=')){const incoming=location.href;history.replaceState(null,'',location.pathname+location.search);showPair(true);joinInvite(incoming)}
