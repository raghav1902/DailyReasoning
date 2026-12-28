// Drives the real app in headless Chrome: setup, today's plan, practice sets, saving, Back, offline use, then layout and contrast on every main page.
// Run with: node browser-test.mjs   (set CHROME_PATH if Chrome is somewhere else)
import {spawn} from 'node:child_process';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const PORT = 4187, origin = `http://127.0.0.1:${PORT}/`, wait = ms => new Promise(r => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), 'dailyreasoning-qa-'));
const server = spawn(process.execPath, [fileURLToPath(new URL('./serve.mjs', import.meta.url)), '127.0.0.1', String(PORT)], {windowsHide: true, stdio: ['ignore', 'pipe', 'pipe']});
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--disable-background-networking', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'], {windowsHide: true, stdio: ['ignore', 'ignore', 'pipe']});
const stop = async code => { chrome.kill(); server.kill(); await wait(400); await rm(profile, {recursive: true, force: true}).catch(() => {}); process.exit(code); };
const limit = setTimeout(() => { console.error('Browser test timed out'); stop(1); }, 100000);

await new Promise((ok, no) => { server.stdout.on('data', d => String(d).includes('DailyReasoning at') && ok()); server.once('exit', c => no(Error('server exited: ' + c))); });
const endpoint = await new Promise((ok, no) => { let log = ''; chrome.stderr.on('data', d => { log += d; const m = log.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); chrome.once('error', no); });
const socket = new WebSocket(endpoint); await new Promise(r => { socket.onopen = r; });
let serial = 0; const pending = new Map(), listeners = new Map();
socket.onmessage = e => { const m = JSON.parse(e.data); if (!m.id) return listeners.get(m.sessionId)?.(m); const p = pending.get(m.id); pending.delete(m.id); m.error ? p[1](Error(m.error.message)) : p[0](m.result); };
const send = (method, params = {}, sessionId) => new Promise((ok, no) => { const id = ++serial; pending.set(id, [ok, no]); socket.send(JSON.stringify({id, method, params, sessionId})); });

const day = n => { const d = new Date(Date.now() - n * 864e5); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); };
const learner = (player = {}, extra = {}) => ({schemaVersion: 2, experience: 'Intermediate', profile: 'adult', homeView: 'all', player: {name: 'Aarav', age: 22, prepGoal: 'placement', prepTrack: 'campus', learningGoal: 'aptitude', ageGroup: 'adult', dailyGoal: 3, onboardingDone: true, tourDone: true, joinedAt: day(20), ...player}, playedDays: {[day(1)]: true}, stars: Object.fromEntries(Array.from({length: 14}, (_, i) => [i + 1, 1 + i % 3])), last: 15, ...extra});

async function open({w = 375, h = 812, seed = null, serviceWorker = false} = {}) {
  const {browserContextId} = await send('Target.createBrowserContext'), {targetId} = await send('Target.createTarget', {url: 'about:blank', browserContextId}), {sessionId} = await send('Target.attachToTarget', {targetId, flatten: true});
  const S = (m, p) => send(m, p, sessionId), errors = [];
  listeners.set(sessionId, m => { if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); });
  await S('Runtime.enable'); await S('Page.enable'); await S('Network.enable');
  if (!serviceWorker) await S('Network.setBypassServiceWorker', {bypass: true});
  const size = (width, height) => S('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile: width < 700});
  await size(w, h);
  await S('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value: 'reduce'}]});
  if (seed) await S('Page.addScriptToEvaluateOnNewDocument', {source: `if(!localStorage.getItem('mindfinity.v1')){localStorage.setItem('mindfinity.v1',${JSON.stringify(JSON.stringify(seed))});localStorage.setItem('mindfinity.launchDay',new Date().toDateString())}`});
  const ev = async x => { const r = await S('Runtime.evaluate', {expression: x, awaitPromise: true, returnByValue: true}); if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const until = async x => { for (let i = 0; i < 130; i++) { try { if (await ev(x)) return; } catch {} await wait(60); } throw Error('Timed out: ' + x + ' | ' + await ev('document.body.innerText.slice(0,500)')); };
  const start = async () => { await S('Page.navigate', {url: origin}); await until(`document.querySelector('#main')?.children.length>0`); await ev(`document.querySelector('#appSplash')?.remove()`); };
  const click = async act => { await ev(`(()=>{const e=document.querySelector(${JSON.stringify(`[data-act="${act}"]`)});if(!e)throw Error('Nothing to tap: ${act}');e.click()})()`); await wait(70); };
  await start();
  return {S, ev, until, click, size, errors, start, text: () => ev(`document.querySelector('#main').innerText`), close: () => send('Target.disposeBrowserContext', {browserContextId})};
}
const typeIn = (p, id, value) => p.ev(`(()=>{const e=document.getElementById('${id}');e.value='${value}';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))})()`);
const question = p => p.ev(`document.querySelector('#drillPrompt').textContent+[...document.querySelectorAll('.examOption')].map(b=>b.textContent).sort().join('|')+(document.querySelector('.drillPassage')?.textContent||'')`);
async function answerSet(p, n) { const seen = []; for (let i = 0; i < n; i++) { await p.until(`document.querySelector('.qWhere')?.textContent.startsWith('Question ${i + 1} of')`); seen.push(await question(p)); await p.click('drillAns:0'); await p.click('drillNext'); } await p.until(`!!document.querySelector('.resPage')`); return seen; }

/* What a person with low vision, a keyboard or a small phone would trip over. */
const audit = `(()=>{
 const bad=[],seen=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>0&&r.height>0&&c.visibility!=='hidden'&&e.checkVisibility({contentVisibilityAuto:true})&&!e.closest('.srOnly,#toast,[aria-hidden="true"]')};
 const lum=c=>{const f=c.map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*f[0]+.7152*f[1]+.0722*f[2]};
 const rgb=s=>{const m=s.match(/[\\d.]+/g)?.map(Number)||[0,0,0,0];return s.startsWith('color(')?[m[0]*255,m[1]*255,m[2]*255,m[3]??1]:[m[0],m[1],m[2],m[3]??1]};
 const back=e=>{const layers=[];for(let n=e;n;n=n.parentElement){const c=getComputedStyle(n);if(c.backgroundImage!=='none')return null;const b=rgb(c.backgroundColor);if(b[3]>0){layers.push(b);if(b[3]===1)break}}let out=[255,255,255];for(const l of layers.reverse())out=out.map((v,i)=>v*(1-l[3])+l[i]*l[3]);return out};
 if(document.documentElement.scrollWidth>innerWidth)bad.push('page scrolls sideways by '+(document.documentElement.scrollWidth-innerWidth));
 if(document.querySelectorAll('main h1').length!==1)bad.push(document.querySelectorAll('main h1').length+' h1 headings');
 for(const b of document.querySelectorAll('button,a[href],select,input,summary')){if(!seen(b))continue;const r=b.getBoundingClientRect();
  if((b.tagName==='BUTTON')&&!(b.getAttribute('aria-label')||b.innerText.trim()))bad.push('button without a name: '+b.outerHTML.slice(0,90));
  if(!b.closest('label')&&(r.height<24||r.width<24))bad.push('small target '+Math.round(r.width)+'x'+Math.round(r.height)+': '+(b.innerText||b.id).slice(0,40))}
 const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let t;t=walk.nextNode();){const e=t.parentElement;if(!t.data.trim()||!e||!seen(e)||e.closest('svg,script,style,dialog:not([open])'))continue;const c=getComputedStyle(e),size=parseFloat(c.fontSize);
  if(size<12)bad.push('text '+size+'px: '+t.data.trim().slice(0,40));
  const bg=back(e);if(!bg)continue;const f=rgb(c.color),fg=f.slice(0,3).map((v,i)=>v*f[3]+bg[i]*(1-f[3])),a=lum(fg),b=lum(bg),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
  if(ratio<4.45)bad.push('contrast '+ratio.toFixed(2)+': '+t.data.trim().slice(0,40)+' ['+(e.className||e.tagName)+']')}
 return [...new Set(bad)]})()`;

const PAGES = [['home', []], ['lessons', ['learn']], ['formulas', ['learn', 'learnTab:formulas']], ['review', ['learn', 'learnTab:review']], ['practice', ['practiceHub']], ['mocks', ['practiceHub', 'placementHub']], ['levels', ['worlds']], ['progress', ['achievements']], ['settings', ['openAccountMenu']], ['profile', ['setSub:profile']], ['appearance', ['settingsBack', 'setSub:preferences']], ['daily', ['home', 'daily']], ['endless', ['home', 'endless']], ['chapter', ['learn', 'learnTab:chapters', 'chapter:percentages']], ['quiz', ['home', 'startMixedQuiz']], ['answer', ['drillAns:1']]];
const jobs = {
  async 'a new learner sets up and gets a plan'() {
    const p = await open({w: 360, h: 780});
    await p.until(`!!document.querySelector('#onboardWizard')`);
    await typeIn(p, 'playerName', 'Asha'); await typeIn(p, 'learnerAge', '22'); await p.click('onbNext');
    await p.ev(`document.querySelector('input[name=prepGoal][value=placement]').click()`); await wait(80);
    await p.ev(`document.querySelector('input[name=prepTrack][value=campus]').click()`); await wait(80);
    await p.click('onbNext'); await p.until(`/plan is ready/.test(document.body.innerText)`); await p.click('onbGoHome');
    await p.until(`!!document.querySelector('.homePlan .planStep.now')`);
    assert.equal(await p.ev(`document.querySelectorAll('.planStep').length`), 3);
    await p.click('startTour'); for (let i = 0; i < 3; i++) await p.click('tourNext'); await p.click('tourFinish');
    return p;
  },
  async 'each exam and class keeps its own levels and progress'() {
    const p = await open({seed: learner({}, {stars: {}, last: 1})}), head = () => p.ev(`document.querySelector('.aptHead').innerText.replace(/\\s+/g,' ')`), first = () => p.ev(`document.querySelector('.aptPreview').textContent`);
    await p.click('worlds'); assert.match(await head(), /0 \/ 3,600 levels/); const campus = await first();
    await p.ev(`document.querySelector('.aptLevel.current').click()`); await p.until(`!!document.querySelector('.examOption')`);
    // Taps answers until one is right. Three misses end a level, and it starts again with a new question.
    for (let i = 0; i < 40 && !(await p.ev(`!!document.querySelector('.qResult.ok')`)); i++) { await p.ev(`(document.querySelector('[data-act="retryFresh"]') || document.querySelector('.examOption:enabled:not(.wrong)')).click()`); await wait(120); }
    await p.click('worlds'); assert.match(await head(), /1 \/ 3,600 levels/);
    await p.click('levelBook:puzzles'); assert.match(await head(), /0 \/ 1,200 levels/); await p.click('levelBook:questions'); assert.match(await head(), /1 \/ 3,600 levels/);
    await p.click('mapStage:2'); assert.equal(await p.ev(`document.querySelector('.aptRange h3').textContent`), 'Levels 201–220'); assert.equal(await p.ev(`document.querySelectorAll('.aptLevel:enabled').length`), 20);
    await p.click('openAccountMenu'); await p.click('setSub:profile'); await p.ev(`document.querySelector('input[name=prepGoal][value=competitive]').click()`); await wait(150); await p.ev(`document.querySelector('input[name=prepTrack][value=government]').click()`); await wait(150);
    await p.click('worlds'); assert.match(await head(), /0 \/ 3,600 levels/); assert.match(await head(), /SSC/); assert.notEqual(await first(), campus);
    return p;
  },
  async 'a practice set is new every time and ticks off the plan'() {
    const p = await open({seed: learner()});
    await p.click('practiceHub'); await p.click('setPick:count:5'); await p.click('setPick:subject:logic'); await p.click('setPick:level:3');
    assert.match(await p.ev(`document.querySelector('[data-act="startSet"]').textContent`), /Start 5/);
    const all = []; await p.click('startSet'); all.push(...await answerSet(p, 5));
    for (let i = 0; i < 5; i++) { await p.click('startSet'); all.push(...await answerSet(p, 5)); }
    assert.equal(new Set(all).size, 30, 'a question came back');
    await p.click('practiceHub'); assert.match(await p.text(), /30 different questions answered/); assert.match(await p.text(), /Questions you missed/);
    await p.click('home'); await p.until(`!!document.querySelector('.homePlan')`);
    assert.match(await p.ev(`[...document.querySelectorAll('.planStep.done')].map(x=>x.innerText).join()`), /Practice\s*· Done/);
    return p;
  },
  async 'an unfinished set is kept, and Back returns to the page before'() {
    const p = await open({seed: learner()});
    await p.click('practiceHub'); await p.click('setPick:timed:1'); await p.click('startSet');
    await p.until(`!!document.querySelector('.drillTimerPill')`); await p.click('drillAns:0'); await p.click('drillNext'); const second = await question(p);
    await p.click('practiceHub'); await p.until(`document.querySelector('dialog').open`); await p.click('leaveDrill');
    await p.until(`!!document.querySelector('.practicePage .savedQuiz')`); await p.click('resumeQuiz:quiz'); assert.equal(await question(p), second, 'the saved set reopens at the same question');
    await p.click('practiceHub'); await p.click('leaveDrill'); await p.until(`!!document.querySelector('.practicePage')`);
    await p.click('worlds'); await p.click('achievements'); await p.ev('history.back()'); await p.until(`!!document.querySelector('.aptPage')`);
    await p.ev('history.back()'); await p.until(`!!document.querySelector('.practicePage')`);
    await p.click('openAccountMenu'); await p.until(`/settings/.test(document.querySelector('main h1').textContent)`); assert.equal(await p.ev(`document.querySelectorAll('.meFacts strong').length`), 3);
    await p.click('setSub:profile'); await p.click('avatar:crown'); assert(await p.ev(`!!document.querySelector('.accountAvatar.face-crown, .setBannerCard .face-crown')`), 'the picture changes');
    return p;
  },
  async 'levels, mocks and lessons open and answer'() {
    const p = await open({seed: learner()});
    await p.click('continue'); await p.until(`document.querySelector('.topTitle')?.textContent.includes('Level 15')`); assert.equal(await p.ev(`document.querySelectorAll('.examOption').length`), 4);
    await p.click('back'); if (await p.ev(`document.querySelector('dialog').open`)) await p.ev(`document.querySelector('dialog [data-act]:not([data-act="resume"])').click()`);
    await p.start(); await p.click('practiceHub'); await p.click('placementHub'); await p.click('startPlacement:orig-ch-percentages'); await p.until(`document.querySelectorAll('.examOption').length===4`);
    await p.click('drillAns:2'); await p.click('paperNext'); await p.click('paperList'); assert.equal(await p.ev(`document.querySelectorAll('.paperCell').length`), 20);
    await p.start(); await p.click('learn'); await p.click('chapter:percentages'); await p.click('startTopicLevel:percentages:1'); await answerSet(p, 5);
    return p;
  },
  async 'it opens and makes new questions with no network'() {
    const p = await open({seed: learner(), serviceWorker: true});
    await p.ev(`navigator.serviceWorker.ready.then(()=>true)`); await p.until('!!navigator.serviceWorker.controller');
    await p.S('Network.emulateNetworkConditions', {offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0});
    await p.start(); await p.click('practiceHub'); await p.click('startSet'); await p.until(`document.querySelectorAll('.examOption').length===4`);
    return p;
  }
};
const looks = {phone: [375, 812, {}], 'small phone': [320, 640, {}], 'dark phone': [375, 812, {appearance: 'dark'}], '200% zoom': [640, 400, {}], desktop: [1280, 800, {}], 'dark desktop': [1280, 800, {appearance: 'dark'}], 'high contrast': [375, 812, {high: true}]};
const missed = {topicStats: {'ch:percentages': {attempts: 12, correct: 6, totalMs: 4e5, lastAt: Date.now(), category: 'aptitude', label: 'Percentages'}}, dailySolved: {[day(0)]: 1}};
for (const [name, [w, h, settings]] of Object.entries(looks)) jobs['every page reads well: ' + name] = async () => {
  const p = await open({w, h, seed: learner({}, {settings, ...missed})}), found = [];
  for (const [page, acts] of PAGES) { for (const a of acts) await p.click(a); await wait(60); for (const x of await p.ev(audit)) found.push(page + ': ' + x); }
  assert.deepEqual(found, []);
  return p;
};
jobs['every page reads well: school'] = async () => {
  const p = await open({seed: learner({age: 10, schoolClass: '5', prepGoal: '', prepTrack: '', learningGoal: 'balanced'}, {profile: 'kids', stars: {}, last: 1})}), found = [];
  for (const [page, acts] of PAGES.filter(x => x[0] !== 'chapter')) { for (const a of acts) await p.click(a); await wait(60); for (const x of await p.ev(audit)) found.push(page + ': ' + x); }
  assert.deepEqual(found, []);
  return p;
};

const only = process.argv[2], list = Object.entries(jobs).filter(([n]) => !only || n.includes(only)); let next = 0, failed = 0;
await Promise.all(Array.from({length: 6}, async () => { while (next < list.length) { const [name, run] = list[next++]; try { const p = await run(); assert.deepEqual(p.errors, [], 'script errors'); await p.close(); console.log('ok   ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + String(e.message).slice(0, 2500)); } } }));
clearTimeout(limit); console.log(failed ? failed + ' browser checks failed' : 'All browser checks passed.'); await stop(failed ? 1 : 0);
