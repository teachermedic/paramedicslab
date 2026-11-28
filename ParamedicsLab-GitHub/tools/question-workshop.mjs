import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {sampleCSV} from '../src/question-authoring.mjs';

const port = 4174;
const host = '127.0.0.1';
const javascript = 'text/javascript; charset=utf-8';
const css = 'text/css; charset=utf-8';
const routes = new Map([
  ['/', ['question-workshop.html','text/html; charset=utf-8']],
  ['/question-workshop.js', ['question-workshop.js',javascript]],
  ['/question-authoring.mjs', ['../src/question-authoring.mjs',javascript]],
  ['/bank-markup.mjs', ['../src/bank-markup.mjs',javascript]],
  ['/bank-player.js', ['../src/bank-player.js',javascript]],
  ['/site.css', ['../src/site.css',css]],
  ['/workshop.css', ['workshop.css',css]]
]);
const assets = new Map(await Promise.all([...routes].map(async ([route,[file,type]])=>{
  const source = await readFile(new URL(file,import.meta.url),'utf8');
  const body = route === '/site.css' ? source.replace(/^@import[^\n]*\n/,'') : source;
  return [route,{type,body}];
})));
assets.set('/question-bank-template.csv',{type:'text/csv; charset=utf-8',body:sampleCSV});

const server = createServer((request,response)=>{
  if(request.method!=='GET' && request.method!=='HEAD'){
    response.writeHead(405,{'Allow':'GET, HEAD'}).end();
    return;
  }
  const asset = assets.get(request.url?.split('?')[0]);
  if(!asset){
    response.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'}).end('Not found.');
    return;
  }
  response.writeHead(200,{
    'Content-Type':asset.type,
    'Cache-Control':'no-store',
    'X-Content-Type-Options':'nosniff',
    'Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; img-src blob:; media-src blob:; form-action 'none'; base-uri 'none'"
  });
  response.end(request.method==='HEAD' ? undefined : asset.body);
});
server.on('error',error=>{
  console.error(error.code==='EADDRINUSE' ? 'Port 4174 is in use. Close the other local server and try again.' : error.message);
  process.exitCode = 1;
});
server.listen(port,host,()=>console.log('Open the Question Workshop at http://'+host+':'+port+'/'));
