/* How much work the app does to open, as processor time of its own thread. Other programs on the computer hardly change it,
   where the times of look.mjs --slow can double. Use it to compare a change with a copy from before it:

   node .agents/skills/app-speed/scripts/cpu.mjs <folder before> <folder after> [rounds]

   A folder needs dist/, serve.mjs, browser-test.mjs and package.json. They take turns. Under each: where the time goes. */
import {spawn} from 'node:child_process';import {existsSync,readFileSync} from 'node:fs';import {mkdtemp,rm} from 'node:fs/promises';import net from 'node:net';import {tmpdir} from 'node:os';import path from 'node:path';
const dirs=process.argv.slice(2,4).map(d=>path.resolve(d)),rounds=+process.argv[4]||8,wait=ms=>new Promise(r=>setTimeout(r,ms));
const source=readFileSync(path.join(dirs[0],'browser-test.mjs'),'utf8').replace(/\r/g,'');
const {learner}=new Function([source.match(/^const day = .*$/m)[0],source.match(/^const learner = .*$/m)[0]].join('\n')+'\nreturn {learner}')();
const chromePath=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',(process.env.LOCALAPPDATA||'')+'/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
const free=()=>new Promise(ok=>{const s=net.createServer().listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>ok(p))})});
const ports=[await free(),await free()],prof=await mkdtemp(path.join(tmpdir(),'dr-cpu-'));
const servers=dirs.map((d,i)=>spawn(process.execPath,[path.join(d,'serve.mjs'),'127.0.0.1',String(ports[i])],{cwd:d,windowsHide:true,stdio:['ignore','pipe','inherit']}));
const chrome=spawn(chromePath,['--headless=new','--disable-gpu','--no-first-run','--disable-background-networking','--remote-debugging-port=0','--user-data-dir='+prof,'about:blank'],{windowsHide:true,stdio:['ignore','ignore','pipe']});
const stop=async c=>{chrome.kill();servers.forEach(s=>s.kill());await wait(400);await rm(prof,{recursive:true,force:true}).catch(()=>{});process.exit(c)};
setTimeout(()=>{console.error('timeout');stop(1)},58000);
await Promise.all(servers.map(s=>new Promise(ok=>s.stdout.once('data',ok))));
const ep=await new Promise(ok=>{let l='';chrome.stderr.on('data',d=>{l+=d;const m=l.match(/ws:\/\/\S+/);if(m)ok(m[0])})});
const sock=new WebSocket(ep);await new Promise(ok=>{sock.onopen=ok});let n=0;const pend=new Map();
sock.onmessage=e=>{const m=JSON.parse(e.data);if(!m.id)return;const [ok,no]=pend.get(m.id);pend.delete(m.id);m.error?no(Error(m.error.message)):ok(m.result)};
const send=(method,params={},sessionId)=>new Promise((ok,no)=>{const id=++n;pend.set(id,[ok,no]);sock.send(JSON.stringify({id,method,params,sessionId}))});
const saved=JSON.stringify(JSON.stringify(learner({},{settings:{}}))),script=[[],[]],task=[[],[]];let hot=[new Map(),new Map()];
async function once(i,profile){
 const {browserContextId}=await send('Target.createBrowserContext'),{targetId}=await send('Target.createTarget',{url:'about:blank',browserContextId}),{sessionId}=await send('Target.attachToTarget',{targetId,flatten:true}),S=(m,p)=>send(m,p,sessionId);
 await S('Page.enable');await S('Performance.setTimeDomain',{timeDomain:'threadTicks'}).catch(()=>{});await S('Performance.enable',{timeDomain:'threadTicks'});
 await S('Emulation.setDeviceMetricsOverride',{width:375,height:812,deviceScaleFactor:1,mobile:true});await S('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 await S('Page.addScriptToEvaluateOnNewDocument',{source:`localStorage.setItem('mindfinity.v1',${saved});localStorage.setItem('mindfinity.launchDay',new Date().toDateString())`});
 if(profile){await S('Profiler.enable');await S('Profiler.setSamplingInterval',{interval:200});await S('Profiler.start')}
 await S('Page.navigate',{url:`http://127.0.0.1:${ports[i]}/`});
 for(let k=0;k<200;k++){await wait(40);const r=await S('Runtime.evaluate',{expression:`document.querySelector('#main')?.children.length>0`,returnByValue:true}).catch(()=>null);if(r?.result?.value)break}
 await wait(250);
 const m=Object.fromEntries((await S('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));
 if(profile){const {profile:p}=await S('Profiler.stop'),by=new Map(p.nodes.map(x=>[x.id,x]));p.samples.forEach((id,k)=>{const c=by.get(id).callFrame,f=c.url.split('/').pop()||'(native)';if(c.functionName==='(idle)')return;const key=c.functionName+' '+f+':'+(c.lineNumber+1);hot[i].set(key,(hot[i].get(key)||0)+p.timeDeltas[k]/1000)})}
 else{script[i].push(m.ScriptDuration*1000);task[i].push(m.TaskDuration*1000)}
 await send('Target.disposeBrowserContext',{browserContextId});
}
for(let r=0;r<rounds;r++)for(const i of r%2?[1,0]:[0,1])await once(i);
for(const i of [0,1])await once(i,true);
const mid=l=>[...l].sort((a,b)=>a-b)[l.length>>1],r=x=>Math.round(x);
dirs.forEach((d,i)=>{console.log(`\n${d}\n  script ${r(mid(script[i]))} ms (${script[i].map(r)})  all work ${r(mid(task[i]))} ms (${task[i].map(r)})`);console.log('  '+[...hot[i]].sort((a,b)=>b[1]-a[1]).slice(0,i?18:8).map(([k,v])=>r(v)+' '+k).join('\n  '))});
await stop(0);
