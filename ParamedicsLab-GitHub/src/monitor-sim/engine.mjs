export const rhythms={nsr:['Normal sinus rhythm',80],brady:['Sinus bradycardia',38],tachy:['Sinus tachycardia',125],af:['Atrial fibrillation',160],flutter:['Atrial flutter (2:1)',150],svt:['Regular narrow-complex tachycardia',190],vt:['Monomorphic ventricular tachycardia',180],pvt:['Polymorphic ventricular tachycardia',220],vf:['Ventricular fibrillation',0],asystole:['Asystole',0],pea:['Organized rhythm (PEA)',45],mobitz:['Second-degree AV block, Mobitz II',40],complete:['Third-degree AV block',32],pvc:['Sinus rhythm with PVCs',80]};
const base={rhythm:'nsr',heartRate:80,oxygen:98,co2:36,resp:16,sys:124,dia:78,hasPulse:true,stable:true,presentation:'Alert, speaking clearly. Skin warm and dry.',response:'manual',minShock:200,target:'nsr',threshold:70,mechanical:true};
export const presets={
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
export const energies=[2,3,4,5,6,7,8,9,10,15,20,30,50,70,100,120,150,200,250,300,360];

export const makeSession=()=>{const s=initial();s.patient.response='manual';s.lastBP=[s.patient.sys,s.patient.dia];s.log=[{time:'00:00',event:'Scenario loaded',detail:'Normal sinus rhythm',warn:false}];return s};
export const learnerActions=new Set(['pulse','assess','nibp','cpr','pads','defib','cardio','pace','energy','energyDown','energyUp','charge','clear','disarm','shock','paceRate','paceOutput','paceStart']);
const hostActions=new Set(['pause','load','reset','rhythm','heartRate','oxygen','co2','resp','sys','dia','threshold','minShock','hasPulse','stable','presentation','response','target','mechanical','convert','clearLog']);
export function allowed(role,action){return role==='host'?(hostActions.has(action)||learnerActions.has(action)):role==='learner'&&learnerActions.has(action)}
const clone=v=>JSON.parse(JSON.stringify(v)), clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export function operate(state,action,value,role='host',now=Date.now(),solo=false){
 if(!allowed(role,action))return {ok:false,error:'Action is not permitted for this role.'};
 const getP=()=>state.patient;
 const elapsed=()=>state.elapsed+(state.paused?0:(now-state.started)/1000);
 const timecode=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0');
 function log(event,detail,warn=false){state.log.unshift({time:timecode(Math.max(0,elapsed())),event,detail,warn,actor:role});state.log=state.log.slice(0,250)}
 function deliveredPacing(){const p=getP();return state.pacing&&state.pads&&state.paceOutput>0&&state.paceRate>p.heartRate}
function electrical(){return deliveredPacing()&&state.paceOutput>=getP().threshold}
function mechanical(){return electrical()&&getP().mechanical}
function pulsePresent(){const p=getP();return electrical()?mechanical():p.hasPulse&&p.rhythm!=='vf'&&p.rhythm!=='asystole'&&p.rhythm!=='pea'&&p.rhythm!=='pvt'}
function effectiveHR(){return electrical()?state.paceRate:getP().heartRate}
function effectiveBP(){const p=getP();if(!pulsePresent())return null;if(mechanical())return [Math.max(p.sys,92),Math.max(p.dia,54)];return [p.sys,p.dia]}
function disarm(){state.chargeUntil=0;state.charged=false;state.cleared=false;state.syncDue=0}
function conversion(){const p=getP();p.rhythm=p.target;p.heartRate=rhythms[p.target][1];if(['pea','vf','asystole','pvt'].includes(p.rhythm)){p.hasPulse=false;p.stable=false;p.sys=0;p.dia=0}else{p.hasPulse=true;p.stable=p.rhythm==='nsr';p.sys=p.stable?112:78;p.dia=p.stable?70:46;p.oxygen=p.oxygen||94;p.resp=p.resp||16;p.co2=Math.max(p.co2,25);p.presentation='Rhythm changed. Reassess patient.'}state.finding='Reassess patient after conversion.';log('Rhythm response',rhythms[p.rhythm][0])}
function appropriateShock(mode,p){
 const arrestShock=['vf','pvt'].includes(p.rhythm)||(p.rhythm==='vt'&&!p.hasPulse);
 if(mode==='defib')return arrestShock;
 return p.hasPulse&&!p.stable&&['svt','af','flutter','vt'].includes(p.rhythm);
}
function deliverShock(){const p=getP(),therapy=state.therapy,good=appropriateShock(therapy,p);state.shockAt=now;log(therapy==='cardio'?'Synchronized shock':'Defibrillation',state.energy+' J · '+(good?'scenario rhythm compatible with selected mode':'review indication and patient condition'),!good);disarm();if(good&&p.response==='convert'&&state.energy>=p.minShock){conversion();state.message='Simulated shock delivered. Reassess patient.'}else{state.message='Simulated shock delivered. Reassess rhythm and pulse.';if(!good)log('Debrief flag','Selected mode is not appropriate for this simulated patient state. Review clinical indication.',true);else log('Therapy response',p.response==='refractory'?'No conversion (refractory setting)':p.response==='convert'?'No conversion (below configured scenario threshold)':'Awaiting instructor response')}if(therapy==='cardio')state.therapy='defib'}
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

 const p=getP();
 const numeric={heartRate:[0,300],oxygen:[0,100],co2:[0,100],resp:[0,80],sys:[0,300],dia:[0,200],threshold:[5,200],minShock:[2,360]};
 const reject=error=>({ok:false,error});
 const yes=()=>({ok:true,state});
 // The server validates and applies every clinical or equipment action; never accepts client state.
 if(Object.hasOwn(numeric,action)){
  if(typeof value!=='number'||!Number.isFinite(value))return reject('Invalid number.');
  p[action]=Math.round(clamp(value,...numeric[action]));log('Patient parameter',action+' → '+p[action]);return yes();
 }
 switch(action){
 case 'pause':if(state.paused){state.paused=false;state.started=now;log('Resumed','Simulation resumed')}else{state.elapsed=elapsed();state.paused=true;if(state.syncDue){disarm();state.message='Synchronized shock cancelled while paused.'}log('Paused','Simulation paused')}break;
 case 'load':case 'reset':{if(action==='load'&&!Object.hasOwn(presets,value))return reject('Unknown scenario.');const oldLog=state.log;Object.assign(state,initial());state.started=now;state.patient={...base,...(action==='load'?presets[value][1]:{}),response:solo&&action==='load'?(presets[value][1].response||'manual'):'manual'};state.lastBP=effectiveBP();state.log=oldLog;log('Scenario loaded',rhythms[state.patient.rhythm][0]+(state.patient.response==='manual'?' · Instructor controlled':' · Scenario response'));break;}
 case 'rhythm':if(!Object.hasOwn(rhythms,value))return reject('Unknown rhythm.');p.rhythm=value;p.heartRate=rhythms[value][1];if(['vf','asystole','pea','pvt'].includes(value)){p.hasPulse=false;p.stable=false}disarm();log('Rhythm changed',rhythms[value][0]);state.finding='Reassess patient after a state change.';break;
 case 'hasPulse':case 'stable':case 'mechanical':if(typeof value!=='boolean')return reject('Invalid boolean.');p[action]=value;log('Instructor setting',action+' → '+value);break;
 case 'response':if(!['manual','convert','refractory'].includes(value))return reject('Unknown shock response.');p.response=value;log('Instructor setting','Shock outcome updated');break;
 case 'target':if(!['nsr','brady','vf','pea'].includes(value))return reject('Unknown conversion target.');p.target=value;log('Instructor setting','Conversion rhythm updated');break;
 case 'presentation':if(typeof value!=='string')return reject('Invalid presentation.');p.presentation=value.slice(0,600);log('Instructor setting','Presentation updated');break;
 case 'convert':conversion();break;
 case 'pulse':state.finding=pulsePresent()?'Palpable central pulse present, approximately '+effectiveHR()+' bpm.':'No palpable central pulse.';log('Pulse check',state.finding);break;
 case 'assess':state.finding=p.presentation+' '+(pulsePresent()?'Central pulse present.':'No central pulse.');log('Patient reassessment',state.finding);break;
 case 'nibp':if(state.bpUntil)return reject('NIBP measurement in progress.');state.bpUntil=now+2300;state.lastBP=null;log('NIBP','Measurement started');break;
 case 'cpr':state.cpr=!state.cpr;log(state.cpr?'CPR started':'CPR stopped','Simulated chest compressions '+(state.cpr?'in progress':'stopped'));break;
 case 'pads':state.pads=!state.pads;if(!state.pads){disarm();state.pacing=false}state.message=state.pads?'Therapy pads connected. Select the appropriate therapy.':'Therapy pads disconnected.';log('Pads '+(state.pads?'applied':'removed'),'Simulated therapy electrodes');break;
 case 'defib':case 'cardio':case 'pace':if(state.therapy===action)break;disarm();state.pacing=false;state.therapy=action;state.message=action==='pace'?'Set pacing rate and output.':action==='cardio'?'Inspect synchronization markers before delivery.':'Select energy and charge.';log('Mode selected',action==='cardio'?'Synchronized cardioversion':action==='defib'?'Defibrillation':'Demand pacing');break;
 case 'energy':case 'energyUp':case 'energyDown':if(state.therapy==='pace')return reject('Select a shock mode.');if(action==='energy'){if(!energies.includes(value))return reject('Invalid energy.');state.energy=value}else state.energy=energies[clamp(energies.indexOf(state.energy)+(action==='energyUp'?1:-1),0,energies.length-1)];disarm();log('Energy selected',state.energy+' J');break;
 case 'charge':if(!state.pads||state.therapy==='pace'||state.charged||state.chargeUntil)return reject('Not ready to charge.');state.chargeUntil=now+1500;state.message='Charging selected energy…';log('Charge',state.energy+' J');break;
 case 'clear':if(!state.charged)return reject('Charge first.');state.cleared=true;log('Safety check','All clear confirmed');break;
 case 'disarm':disarm();state.message='Energy discharged internally.';log('Disarmed','Stored energy released internally');break;
 case 'shock':{
  if(!state.pads||!state.charged||!state.cleared||state.paused||state.syncDue||state.therapy==='pace')return reject('Not ready to deliver a shock.');
  if(state.therapy!=='cardio'){deliverShock();break}
  if(['vf','pvt','asystole'].includes(p.rhythm)||p.heartRate===0){state.message='No reliable R wave detected; synchronized shock not delivered.';log('Sync unavailable','No reliable R-wave marker',true);break}
  const start=elapsed();let prev=waveform(start);for(let offset=.004;offset<=2.1;offset+=.004){const y=waveform(start+offset);if(y>.86&&prev<=.86){state.syncDue=now+Math.ceil(offset*1000);state.message='Awaiting next detected R wave…';break}prev=y}
  if(!state.syncDue){state.message='No reliable R wave detected. Reassess synchronization.';log('Sync unavailable','No reliable R-wave marker',true)}break;
 }
 case 'paceRate':case 'paceOutput':if(typeof value!=='number'||!Number.isFinite(value))return reject('Invalid pacing setting.');state[action]=clamp(Math.round(value/5)*5,action==='paceRate'?30:0,action==='paceRate'?180:200);log('Pacer adjusted',state.paceRate+' bpm / '+state.paceOutput+' mA');break;
 case 'paceStart':if(!state.pads||state.therapy!=='pace')return reject('Apply pads and select pacing.');state.pacing=!state.pacing;log(state.pacing?'Pacing started':'Pacing stopped',state.paceRate+' bpm / '+state.paceOutput+' mA');state.message=state.pacing?'Pacing active. Inspect ECG and assess mechanical capture.':'Pacer stopped.';break;
 case 'clearLog':state.log=[];break;
 default:return reject('Unknown action.');
 }
 return yes();
}
export function dueAt(state,expires){return Math.min(expires,...[state.chargeUntil&&!state.charged?state.chargeUntil:0,state.syncDue&&!state.paused?state.syncDue:0,state.bpUntil].filter(Boolean))}
export function finishDue(state,now=Date.now()){
 const getP=()=>state.patient;
 const elapsed=()=>state.elapsed+(state.paused?0:(now-state.started)/1000);
 const timecode=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0');
 function log(event,detail,warn=false){state.log.unshift({time:timecode(Math.max(0,elapsed())),event,detail,warn,actor:'monitor'});state.log=state.log.slice(0,250)}
 function deliveredPacing(){const p=getP();return state.pacing&&state.pads&&state.paceOutput>0&&state.paceRate>p.heartRate}
function electrical(){return deliveredPacing()&&state.paceOutput>=getP().threshold}
function mechanical(){return electrical()&&getP().mechanical}
function pulsePresent(){const p=getP();return electrical()?mechanical():p.hasPulse&&p.rhythm!=='vf'&&p.rhythm!=='asystole'&&p.rhythm!=='pea'&&p.rhythm!=='pvt'}
function effectiveHR(){return electrical()?state.paceRate:getP().heartRate}
function effectiveBP(){const p=getP();if(!pulsePresent())return null;if(mechanical())return [Math.max(p.sys,92),Math.max(p.dia,54)];return [p.sys,p.dia]}
function disarm(){state.chargeUntil=0;state.charged=false;state.cleared=false;state.syncDue=0}
function conversion(){const p=getP();p.rhythm=p.target;p.heartRate=rhythms[p.target][1];if(['pea','vf','asystole','pvt'].includes(p.rhythm)){p.hasPulse=false;p.stable=false;p.sys=0;p.dia=0}else{p.hasPulse=true;p.stable=p.rhythm==='nsr';p.sys=p.stable?112:78;p.dia=p.stable?70:46;p.oxygen=p.oxygen||94;p.resp=p.resp||16;p.co2=Math.max(p.co2,25);p.presentation='Rhythm changed. Reassess patient.'}state.finding='Reassess patient after conversion.';log('Rhythm response',rhythms[p.rhythm][0])}
function appropriateShock(mode,p){
 const arrestShock=['vf','pvt'].includes(p.rhythm)||(p.rhythm==='vt'&&!p.hasPulse);
 if(mode==='defib')return arrestShock;
 return p.hasPulse&&!p.stable&&['svt','af','flutter','vt'].includes(p.rhythm);
}
function deliverShock(){const p=getP(),therapy=state.therapy,good=appropriateShock(therapy,p);state.shockAt=now;log(therapy==='cardio'?'Synchronized shock':'Defibrillation',state.energy+' J · '+(good?'scenario rhythm compatible with selected mode':'review indication and patient condition'),!good);disarm();if(good&&p.response==='convert'&&state.energy>=p.minShock){conversion();state.message='Simulated shock delivered. Reassess patient.'}else{state.message='Simulated shock delivered. Reassess rhythm and pulse.';if(!good)log('Debrief flag','Selected mode is not appropriate for this simulated patient state. Review clinical indication.',true);else log('Therapy response',p.response==='refractory'?'No conversion (refractory setting)':p.response==='convert'?'No conversion (below configured scenario threshold)':'Awaiting instructor response')}if(therapy==='cardio')state.therapy='defib'}

 let changed=false;
 if(state.chargeUntil&&!state.charged&&now>=state.chargeUntil){state.charged=true;state.chargeUntil=0;state.message='Charged. Confirm all clear before delivery.';log('Charge complete',state.energy+' J');changed=true}
 if(state.syncDue&&!state.paused&&now>=state.syncDue){deliverShock();changed=true}
 if(state.bpUntil&&now>=state.bpUntil){state.bpUntil=0;state.lastBP=effectiveBP();log('NIBP result',state.lastBP?state.lastBP.join('/')+' mmHg':'No reading');changed=true}
 return changed;
}
export function project(state,role){
 if(role==='host')return state;
 const getP=()=>state.patient;
 function deliveredPacing(){const p=getP();return state.pacing&&state.pads&&state.paceOutput>0&&state.paceRate>p.heartRate}
function electrical(){return deliveredPacing()&&state.paceOutput>=getP().threshold}
function mechanical(){return electrical()&&getP().mechanical}
function pulsePresent(){const p=getP();return electrical()?mechanical():p.hasPulse&&p.rhythm!=='vf'&&p.rhythm!=='asystole'&&p.rhythm!=='pea'&&p.rhythm!=='pvt'}
function effectiveHR(){return electrical()?state.paceRate:getP().heartRate}
function effectiveBP(){const p=getP();if(!pulsePresent())return null;if(mechanical())return [Math.max(p.sys,92),Math.max(p.dia,54)];return [p.sys,p.dia]}
function disarm(){state.chargeUntil=0;state.charged=false;state.cleared=false;state.syncDue=0}

 const p=getP();
 const {patient,log,...monitor}=state;
 return {...monitor,patient:{rhythm:p.rhythm,heartRate:p.heartRate,oxygen:p.oxygen,resp:p.resp,co2:p.co2},derived:{electrical:electrical(),mechanical:mechanical(),pulse:pulsePresent(),hr:effectiveHR()}};
}

