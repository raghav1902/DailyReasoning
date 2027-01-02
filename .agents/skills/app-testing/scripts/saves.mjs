/* Opens the app with about 300 kinds of damaged saves, and one from years of use, visits the main pages and lists what breaks.

   node .agents/skills/app-testing/scripts/saves.mjs            everything, eight damaged things in each save
   node .agents/skills/app-testing/scripts/saves.mjs dna=junk   only the ones whose names contain this, one by one */
import {spawn} from 'node:child_process';import {existsSync,readFileSync} from 'node:fs';import {mkdtemp,rm} from 'node:fs/promises';import net from 'node:net';import {tmpdir} from 'node:os';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
const root=fileURLToPath(new URL('../../../../',import.meta.url)),only=process.argv[2]||'',wait=ms=>new Promise(r=>setTimeout(r,ms));
const P=await import(pathToFileURL(path.join(root,'dist/profiles.js')));
const source=readFileSync(path.join(root,'browser-test.mjs'),'utf8').replace(/\r/g,'');
const {learner}=new Function([source.match(/^const day = .*$/m)[0],source.match(/^const learner = .*$/m)[0]].join('\n')+'\nreturn {learner}')();
const today=new Date().toISOString().slice(0,10),base=P.migrateState(learner({},{settings:{}}),today);
const full=()=>structuredClone(base),cases=[];
for(const k of Object.keys(base)){if(k==='schemaVersion')continue;for(const [n,v] of [['null',null],['text','x'],['junk',{a:null,b:{c:1},2:'z'}],['list',[null,1,'q']]]){const s=full();s[k]=v;cases.push([k+'='+n,s])}}
for(const k of ['dna','aptitude','player','settings','workout','stats','practiceSet','savedQuiz'])if(base[k]&&typeof base[k]==='object')for(const j of Object.keys(base[k])){const s=full();s[k]={...s[k],[j]:{a:null}};cases.push([k+'.'+j+'=junk',s])}
{const s=full();s.dna={skills:{math:null,logic:'x',words:{attempts:'a'}},baseline:{math:null},history:[null,5,{}]};cases.push(['dna inner junk',s])}
{const s=full();s.workout={day:today,step:99,results:[null]};s.mistakes={'0:0':null,'99:99':5,x:{}};cases.push(['workout+mistakes junk',s])}
const keep=cases.filter(c=>c[0].includes(only));
const picked=[];if(only)picked.push(...keep);else{const lanes=Array.from({length:Math.ceil(keep.length/8)},()=>[]);keep.forEach((c,i)=>lanes[i%lanes.length].push(c));for(const l of lanes){const s=full();for(const [n,v] of l){const [k,sub]=n.split('=')[0].split('.');if(n.includes(' '))Object.assign(s,Object.fromEntries(Object.entries(v).filter(([q,x])=>JSON.stringify(x)!==JSON.stringify(base[q]))));else s[k]=v[k]}picked.push([l.map(c=>c[0]).join(' + '),s])}
 // A learner who has done everything for years.
 const days={},big=full();for(let i=0;i<1200;i++)days[new Date(Date.now()-i*864e5).toISOString().slice(0,10)]=true;big.playedDays=days;big.asked=Array.from({length:6000},(_,i)=>(i*2654435761>>>0).toString(36));for(let i=1;i<=3600;i++)big.stars[i]=1+i%3;
 for(const book of ['puzzles','ssc-cgl','bank-po','cat'])big.books={...(big.books||{}),[book]:{stars:{...big.stars},clean:{},last:900}};big.book='campus';big.puzzleSize=500;
 for(let i=0;i<400;i++){const q={q:'Saved question '+i,choices:['1','2','3','4'],ans:1,explain:'Because '+'x'.repeat(200),topic:'Percentages'};(big.questionBookmarks??={})['k'+i]={...q,savedAt:Date.now()-i*1e6};(big.reviewQueue??={})['r'+i]={...q,dueAt:Date.now()-i*1e6}}
 picked.push(['years of use ('+Math.round(JSON.stringify(big).length/1024)+' KB)',big]);}
const chromePath=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',(process.env.LOCALAPPDATA||'')+'/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
const port=await new Promise(ok=>{const s=net.createServer().listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>ok(p))})}),prof=await mkdtemp(path.join(tmpdir(),'dr-fuzz-'));
const server=spawn(process.execPath,[path.join(root,'serve.mjs'),'127.0.0.1',String(port)],{cwd:root,windowsHide:true,stdio:['ignore','pipe','inherit']});
const chrome=spawn(chromePath,['--headless=new','--disable-gpu','--no-first-run','--disable-background-networking','--remote-debugging-port=0','--user-data-dir='+prof,'about:blank'],{windowsHide:true,stdio:['ignore','ignore','pipe']});
let done=0;const bad=new Map();
const report=()=>{console.log(`${done} of ${picked.length} saves opened. Broken: ${[...bad.values()].reduce((n,l)=>n+l.length,0)}`);for(const [e,l] of bad)console.log('  '+e+'\n     '+l.slice(0,8).join(', ')+(l.length>8?' +'+(l.length-8):''))};
const stop=async c=>{report();chrome.kill();server.kill();await wait(300);await rm(prof,{recursive:true,force:true}).catch(()=>{});process.exit(c)};
setTimeout(()=>{console.error('time is up');stop(1)},57000);
await new Promise(ok=>server.stdout.once('data',ok));
const ep=await new Promise(ok=>{let l='';chrome.stderr.on('data',d=>{l+=d;const m=l.match(/ws:\/\/\S+/);if(m)ok(m[0])})});
const sock=new WebSocket(ep);await new Promise(ok=>{sock.onopen=ok});let n=0;const pend=new Map(),errs=new Map();
sock.onmessage=e=>{const m=JSON.parse(e.data);if(!m.id){if(m.method==='Runtime.exceptionThrown')errs.get(m.sessionId)?.push((m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text).split('\n').slice(0,2).join(' ').replace(/http:\S+\//,''));return}const [ok,no]=pend.get(m.id);pend.delete(m.id);m.error?no(Error(m.error.message)):ok(m.result)};
const send=(method,params={},sessionId)=>new Promise((ok,no)=>{const id=++n;pend.set(id,[ok,no]);sock.send(JSON.stringify({id,method,params,sessionId}))});
async function worker(){
 const {browserContextId}=await send('Target.createBrowserContext'),{targetId}=await send('Target.createTarget',{url:'about:blank',browserContextId}),{sessionId}=await send('Target.attachToTarget',{targetId,flatten:true}),S=(m,p)=>send(m,p,sessionId);
 errs.set(sessionId,[]);const ev=async x=>{const r=await S('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});return r.exceptionDetails?'ERR '+r.exceptionDetails.exception?.description?.slice(0,200):r.result?.value};
 await S('Runtime.enable');await S('Page.enable');await S('Network.enable');await S('Network.setBypassServiceWorker',{bypass:true});await S('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 let last;
 while(picked.length>queued){const [name,save]=picked[queued++];
  if(last)await S('Page.removeScriptToEvaluateOnNewDocument',{identifier:last});
  last=(await S('Page.addScriptToEvaluateOnNewDocument',{source:`localStorage.clear();localStorage.setItem('mindfinity.v1',${JSON.stringify(JSON.stringify(save))});localStorage.setItem('mindfinity.launchDay',new Date().toDateString())`})).identifier;
  errs.get(sessionId).length=0;await S('Page.navigate',{url:`http://127.0.0.1:${port}/`});let ok=false;
  for(let i=0;i<120&&!ok;i++){await wait(25);ok=await ev(`document.querySelector('#main')?.children.length>0`)===true}
  const fail=m=>{if(!bad.has(m))bad.set(m,[]);bad.get(m).push(name)};
  if(!ok)fail('APP DID NOT OPEN: '+(errs.get(sessionId)[0]||'no error'));
  else{const dead=await ev(`(()=>{document.querySelector('#appSplash')?.remove();const out=[];for(const a of ['practiceHub','home','learn','home','achievements','home','worlds','home','placement','home','openAccountMenu']){const b=document.querySelector('[data-act="'+a+'"]');if(!b)continue;b.click();document.querySelectorAll('dialog[open]').forEach(d=>d.close());if(!document.querySelector('#main').children.length)out.push(a)}return out.join()})()`);
   await wait(30);if(dead)fail('EMPTY PAGE '+dead);for(const e of new Set(errs.get(sessionId)))fail(e)}
  done++;}
}
let queued=0;await Promise.all([worker(),worker(),worker(),worker()]);await stop(0);
