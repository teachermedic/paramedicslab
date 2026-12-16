import { DurableObject } from 'cloudflare:workers';
import { makeSession, operate, allowed, project, finishDue, dueAt } from './monitor-engine.mjs';

const PREFIX='/api/monitor/rooms', ROOM_MS=4*60*60*1000, MAX_ROOMS_DAY=50, MAX_ACTIONS=1000, MAX_CLIENTS=8, MAX_TOKENS=24;
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789', codeRE=/^[A-HJ-NP-Z2-9]{6}$/;
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const fail=(error,status=400)=>json({error},status);
const randomCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>alphabet[n&31]).join('');
const token=()=>crypto.randomUUID().replaceAll('-','')+crypto.randomUUID().replaceAll('-','');
const digest=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),n=>n.toString(16).padStart(2,'0')).join('');
const internal=(path,method,body)=>new Request('https://room.internal'+path,{method,headers:{'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});
function roomStub(env,name){return env.MONITOR_ROOMS.get(env.MONITOR_ROOMS.idFromName(name))}
function sameOrigin(req){const origin=req.headers.get('Origin');return !origin||origin===new URL(req.url).origin}
async function readSmall(req){const raw=await req.text();if(raw.length>4096)throw Error('Request too large');return raw?JSON.parse(raw):{}}

export default {
 async fetch(request,env){
  const url=new URL(request.url),path=url.pathname.replace(/\/$/,'');
  if(!path.startsWith(PREFIX))return env.ASSETS.fetch(request);
  if(!sameOrigin(request))return fail('Open the simulator on ParamedicsLab.',403);
  try{
   if(path===PREFIX&&request.method==='POST'){
    // One small global free-use allowance; rooms expire automatically. No external paid services.
    const reserve=await roomStub(env,'daily-admissions').fetch(internal('/reserve','POST'));
    if(!reserve.ok)return reserve;
    for(let i=0;i<4;i++){
     const code=randomCode(),hostToken=token();
     const created=await roomStub(env,code).fetch(internal('/create','POST',{code,tokenHash:await digest(hostToken)}));
     if(created.status===409)continue;
     if(!created.ok)return created;
     return json({code,token:hostToken,role:'host'},201);
    }
    return fail('Unable to allocate a room. Try again.',503);
   }
   const m=path.match(/^\/api\/monitor\/rooms\/([A-HJ-NP-Z2-9]{6})\/(join|connect)$/);
   if(!m||!codeRE.test(m[1]))return fail('Room not found.',404);
   const stub=roomStub(env,m[1]);
   if(m[2]==='join'&&request.method==='POST'){
    const body=await readSmall(request);
    const role=body.role==='observer'?'observer':'learner',credential=token();
    const issued=await stub.fetch(internal('/join','POST',{role,tokenHash:await digest(credential)}));
    if(!issued.ok)return issued;
    return json({code:m[1],token:credential,role});
   }
   if(m[2]==='connect'&&request.headers.get('Upgrade')?.toLowerCase()==='websocket'){
    // Authentication is carried in the WebSocket subprotocol header, not a URL query string.
    return stub.fetch(new Request('https://room.internal/connect',{headers:request.headers}));
   }
   return fail('Method not allowed.',405);
  }catch{return fail('Live rooms are temporarily unavailable. Solo mode still works.',503)}
 }
};

export class MonitorRoom extends DurableObject {
 constructor(ctx,env){super(ctx,env);this.ctx=ctx;this.queue=Promise.resolve()}
 serial(fn){const next=this.queue.then(fn);this.queue=next.catch(()=>{});return next}
 fetch(req){return this.serial(()=>this.handle(req))}
 async handle(req){
  const path=new URL(req.url).pathname,now=Date.now();
  if(path==='/reserve'&&req.method==='POST'){
   const day=new Date(now).toISOString().slice(0,10),old=await this.ctx.storage.get('admissions'),count=old?.day===day?old.count:0;
   if(count>=MAX_ROOMS_DAY)return fail('Daily free room allowance reached. Try again tomorrow or use solo mode.',429);
   await this.ctx.storage.put('admissions',{day,count:count+1});return json({ok:true});
  }
  let room=await this.ctx.storage.get('room');
  if(path==='/create'&&req.method==='POST'){
   if(room&&room.expires>now)return fail('Room already exists.',409);
   const body=await readSmall(req);
   if(!codeRE.test(body.code)||!/^[a-f0-9]{64}$/.test(body.tokenHash))return fail('Invalid room.');
   room={code:body.code,expires:now+ROOM_MS,state:makeSession(),tokens:{[body.tokenHash]:'host'},actions:0,revision:0};
   await this.save(room);return json({ok:true},201);
  }
  if(!room||room.expires<=now)return fail('Room not found or expired.',404);
  if(path==='/join'&&req.method==='POST'){
   const body=await readSmall(req);
   if(!['learner','observer'].includes(body.role)||!/^[a-f0-9]{64}$/.test(body.tokenHash))return fail('Invalid role.');
   if(Object.keys(room.tokens).length>=MAX_TOKENS)return fail('Room join limit reached. Ask your instructor to open a new room.',429);
   if(body.role==='learner'&&this.active().some(ws=>ws.deserializeAttachment()?.role==='learner'))return fail('A learner is already operating this monitor. Join as an observer instead.',409);
   room.tokens[body.tokenHash]=body.role;await this.ctx.storage.put('room',room);return json({ok:true});
  }
  if(path==='/connect'&&req.headers.get('Upgrade')?.toLowerCase()==='websocket'){
   const protocols=(req.headers.get('Sec-WebSocket-Protocol')||'').split(',').map(s=>s.trim()),raw=protocols[1];
   if(protocols[0]!=='pl-monitor-v1'||!/^[a-f0-9]{64}$/.test(raw||''))return fail('Room credential missing.',401);
   const tokenHash=await digest(raw),role=room.tokens[tokenHash];if(!role)return fail('Room credential invalid.',401);
   const sockets=this.active();
   for(const ws of sockets){const a=ws.deserializeAttachment();if(a?.tokenHash===tokenHash)try{ws.close(4003,'Reconnected elsewhere')}catch{}}
   const others=this.active().filter(ws=>ws.deserializeAttachment()?.tokenHash!==tokenHash);
   if(others.length>=MAX_CLIENTS)return fail('Room is full.',429);
   if(role==='learner'&&others.some(ws=>ws.deserializeAttachment()?.role==='learner'))return fail('A learner is already operating this monitor.',409);
   if(role==='host'&&others.some(ws=>ws.deserializeAttachment()?.role==='host'))return fail('Instructor already connected.',409);
   if(finishDue(room.state,now)){room.revision++;await this.save(room)}
   const [client,server]=Object.values(new WebSocketPair());
   this.ctx.acceptWebSocket(server);
   server.serializeAttachment({role,tokenHash,rateStart:now,rateCount:0});
   this.broadcast(room);
   return new Response(null,{status:101,webSocket:client,headers:{'Sec-WebSocket-Protocol':'pl-monitor-v1'}});
  }
  return fail('No room operation found.',404);
 }
 active(){return this.ctx.getWebSockets().filter(ws=>ws.readyState===1)}
 send(ws,data){try{ws.send(JSON.stringify(data))}catch{}}
 broadcast(room){
  const sockets=this.active(),roles=sockets.map(ws=>ws.deserializeAttachment()?.role);
  const meta={code:room.code,expires:room.expires,revision:room.revision,serverNow:Date.now(),connections:roles.length,hasHost:roles.includes('host'),hasLearner:roles.includes('learner'),actionsRemaining:Math.max(0,MAX_ACTIONS-room.actions)};
  for(const ws of sockets){const role=ws.deserializeAttachment()?.role;if(role)this.send(ws,{type:'snapshot',role,meta,state:project(room.state,role)})}
 }
 async save(room){await this.ctx.storage.put('room',room);await this.ctx.storage.setAlarm(dueAt(room.state,room.expires))}
 webSocketMessage(ws,message){return this.serial(async()=>{
  const a=ws.deserializeAttachment(),now=Date.now();
  if(!a||typeof message!=='string'||message.length>4096){ws.close(4005,'Invalid message');return}
  if(now-a.rateStart>=1000){a.rateStart=now;a.rateCount=0}
  if(++a.rateCount>12){ws.close(4006,'Too many actions');return}
  ws.serializeAttachment(a);
  let data;try{data=JSON.parse(message)}catch{this.send(ws,{type:'error',error:'Invalid command.'});return}
  const room=await this.ctx.storage.get('room');if(!room||room.expires<=now){ws.close(4001,'Room expired');return}
  if(room.tokens[a.tokenHash]!==a.role){ws.close(4005,'Credential revoked');return}
  if(data.type==='end'&&a.role==='host'){await this.end();return}
  if(data.type!=='action'||typeof data.action!=='string'||!allowed(a.role,data.action)){this.send(ws,{type:'error',error:'Action not permitted for this role.'});return}
  if(room.actions>=MAX_ACTIONS){this.send(ws,{type:'error',error:'Free room action limit reached. Host may open a new room.'});return}
  const didFinish=finishDue(room.state,now);
  const result=operate(room.state,data.action,data.value,a.role,now);
  if(!result.ok){if(didFinish){room.revision++;await this.save(room);this.broadcast(room)}this.send(ws,{type:'error',error:result.error});return}
  room.actions++;room.revision++;await this.save(room);this.broadcast(room);
 })}
 webSocketClose(ws,code,reason,wasClean){return this.serial(async()=>{try{ws.close(code,reason)}catch{}const room=await this.ctx.storage.get('room');if(room&&room.expires>Date.now())this.broadcast(room)})}
 webSocketError(ws){try{ws.close(1011,'Connection error')}catch{}}
 alarm(){return this.serial(async()=>{const room=await this.ctx.storage.get('room');if(!room)return;if(room.expires<=Date.now()){await this.end();return}if(finishDue(room.state)){room.revision++;await this.save(room);this.broadcast(room)}else await this.ctx.storage.setAlarm(dueAt(room.state,room.expires))})}
 async end(){for(const ws of this.active()){this.send(ws,{type:'ended'});try{ws.close(4001,'Room ended')}catch{}}await this.ctx.storage.deleteAll();await this.ctx.storage.deleteAlarm()}
}
