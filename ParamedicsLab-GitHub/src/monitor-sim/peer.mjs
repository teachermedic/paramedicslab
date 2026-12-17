// Direct, static-site signaling: offer/answer is exchanged by users; no network signaling,
// STUN service, TURN service, account, API, database, or relay is used.
const PREFIX='PLMON1.';
const MAX_CODE=24000;
export const randomId=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
const bytesToB64=bytes=>btoa(Array.from(bytes,x=>String.fromCharCode(x)).join('')).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
const b64ToBytes=s=>{s=s.replaceAll('-','+').replaceAll('_','/');s+='='.repeat((4-s.length%4)%4);return Uint8Array.from(atob(s),x=>x.charCodeAt(0))};
async function transform(bytes,kind){
 const ctor=kind==='compress'?globalThis.CompressionStream:globalThis.DecompressionStream;
 if(!ctor)throw Error('This browser does not support compressed pairing codes.');
 const stream=new Blob([bytes]).stream().pipeThrough(new ctor('deflate'));
 return new Uint8Array(await new Response(stream).arrayBuffer());
}
export async function pack(data){
 const bytes=new TextEncoder().encode(JSON.stringify(data));
 let result=bytes,format='u';
 if(globalThis.CompressionStream){try{const compressed=await transform(bytes,'compress');if(compressed.length<bytes.length){result=compressed;format='z'}}catch{}}
 return PREFIX+format+'.'+bytesToB64(result);
}
export async function unpack(input,type){
 let raw=String(input||'').trim();
 if(raw.includes('#')){const hash=raw.slice(raw.indexOf('#')+1);if(hash.startsWith('pl-invite='))raw=decodeURIComponent(hash.slice(10))}
 if(raw.length>MAX_CODE||!raw.startsWith(PREFIX))throw Error('Use the complete ParamedicsLab pairing code or invite link.');
 const parts=raw.split('.');if(parts.length!==3||!['u','z'].includes(parts[1])||! /^[A-Za-z0-9_-]+$/.test(parts[2]))throw Error('Invalid pairing code.');
 let bytes=b64ToBytes(parts[2]);if(parts[1]==='z')bytes=await transform(bytes,'decompress');
 if(bytes.length>50000)throw Error('Pairing code is too large.');
 let data;try{data=JSON.parse(new TextDecoder().decode(bytes))}catch{throw Error('Invalid pairing code.')}
 if(!data||data.version!==1||data.kind!==type||! /^[a-f0-9]{32}$/.test(data.id)||!['learner','observer'].includes(data.role))throw Error('This is not the requested pairing code.');
 validateSDP(data.description,type==='offer'?'offer':'answer');
 return data;
}
function validateSDP(d,type){
 if(!d||d.type!==type||typeof d.sdp!=='string'||d.sdp.length>40000||!d.sdp.startsWith('v=0'))throw Error('Invalid connection description.');
 const candidates=d.sdp.split(/\r?\n/).filter(l=>l.startsWith('a=candidate:'));
 if(!candidates.length)throw Error('No local network address was available. Check Wi-Fi or browser permissions.');
 // Only host candidates are permitted; this application never negotiates a relay.
 if(candidates.some(l=>! /\btyp host\b/.test(l)))throw Error('Only direct local-network pairing is supported.');
}
export function makePeer(){
 if(!globalThis.RTCPeerConnection)throw Error('Direct pairing is not supported by this browser. Use a recent Safari, Chrome, Edge or Firefox.');
 return new RTCPeerConnection({iceServers:[],iceCandidatePoolSize:0,bundlePolicy:'max-bundle'});
}
export async function gather(pc,desc,timeout=12000){
 await pc.setLocalDescription(desc);
 if(pc.iceGatheringState!=='complete')await new Promise((resolve,reject)=>{
  const clean=()=>{clearTimeout(timer);pc.removeEventListener('icegatheringstatechange',changed)};
  const changed=()=>{if(pc.iceGatheringState==='complete'){clean();resolve()}};
  const timer=setTimeout(()=>{clean();resolve()},timeout);
  pc.addEventListener('icegatheringstatechange',changed);changed();
 });
 const d={type:pc.localDescription.type,sdp:pc.localDescription.sdp};
 validateSDP(d,d.type);
 return d;
}
export function inviteURL(code,loc=location){
 const url=new URL(loc.href);url.search='';url.hash='pl-invite='+encodeURIComponent(code);return url.href;
}
export function watchPeer(pc,cb){
 const check=()=>{const s=pc.connectionState||pc.iceConnectionState;cb(s)};
 pc.addEventListener('connectionstatechange',check);pc.addEventListener('iceconnectionstatechange',check);
}
export function safeSend(dc,data){
 if(dc?.readyState!=='open'||dc.bufferedAmount>512000)return false;
 try{dc.send(JSON.stringify(data));return true}catch{return false}
}
