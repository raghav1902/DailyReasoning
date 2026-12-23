import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const root=new URL('./dist/',import.meta.url);
const handlers={}, files=new Map(), removed=[];
let network=true;
const cache={async addAll(paths){for(const url of paths){const key=new URL(url,'https://puzzle.test/').pathname;const body=fs.readFileSync(new URL(url==='./'?'index.html':url,root));files.set(key,body)}},async match(req){return files.get(new URL(typeof req==='string'?req:req.url,'https://puzzle.test/').pathname)}};
const context={URL,caches:{open:async()=>cache,keys:async()=>['mindfinity-older','unrelated'],delete:async key=>removed.push(key)},location:{origin:'https://puzzle.test'},fetch:async()=>{if(!network)throw Error('Offline')},self:{addEventListener:(name,fn)=>handlers[name]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}}};
vm.runInNewContext(fs.readFileSync(new URL('sw.js',root),'utf8'),context);
let work;const lifecycle={waitUntil:p=>work=p};
handlers.install(lifecycle);await work;handlers.activate(lifecycle);await work;
assert.deepEqual(removed,['mindfinity-older']);network=false;
for(const key of files.keys()){handlers.fetch({request:{method:'GET',url:'https://puzzle.test'+key},respondWith:p=>work=p});assert((await work).length>0)}
handlers.fetch({request:{method:'GET',mode:'navigate',url:'https://puzzle.test/offline'},respondWith:p=>work=p});assert.match((await work).toString(),/DailyReasoning/);
for(const file of fs.readdirSync(root).filter(f=>f.endsWith('.js')&&f!=='sw.js'))assert(files.has('/'+file));
assert.equal(JSON.parse(files.get('/campaign.json')).length,1200);
console.log('Offline install and activation handlers passed. All '+files.size+' cached resources and navigation fallback served with network disabled.');
// A local refresh should see edits and cache the newest successful response.
context.location.origin='http://localhost:4173';
const request={method:'GET',url:'http://localhost:4173/app.js'};
const old=files.get('/app.js');
context.fetch=async(req,options)=>{assert.equal(options.cache,'no-store');return new Response('updated module')};
cache.put=async(req,response)=>files.set(new URL(req.url).pathname,await response.text());
handlers.fetch({request,respondWith:p=>work=p});
assert.equal(await (await work).text(),'updated module');
context.fetch=async()=>{throw Error('Offline')};
handlers.fetch({request,respondWith:p=>work=p});
assert.equal(await work,'updated module');
files.set('/app.js',old);
console.log('Localhost refresh and offline fallback passed.');

// The launch screen and manifest load before config.js, so their copy of the tagline and logo colours is checked here.
{
 const text=name=>fs.readFileSync(new URL(name,root),'utf8');
 const {appConfig}=await import('./dist/config.js');
 const page=text('index.html'),colours=svg=>[...new Set(svg.match(/#[0-9a-f]{6}/gi))].sort().join();
 assert(page.includes('<span class="splashTag">'+appConfig.tagline+'</span>'),'Launch tagline must match config.js');
 assert(JSON.parse(text('manifest.webmanifest')).description.startsWith(appConfig.tagline),'Manifest tagline must match config.js');
 assert.equal(colours(page.match(/<div class="splashBadge">.*?<\/svg>/s)[0]),colours(text('icon.svg')),'Launch logo and icon.svg must use the same colours');
 assert(page.indexOf('boot.js')<page.indexOf('style.css'),'boot.js must run before the first paint');
 for(const file of ['boot.js','launch.js'])assert(files.has('/'+file),file+' must be available offline');
 console.log('Launch screen, logo colours and tagline agree.');
}
