// Drives the real app in headless Chrome: setup, today's plan, practice sets, saving, Back, offline use, then layout and contrast on every main page.
// Run with: node browser-test.mjs   (set CHROME_PATH if Chrome is somewhere else)
import {spawn} from 'node:child_process';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {install} from './fake-play-store.mjs';
import {badgeList} from './dist/badges.js';

// A port of its own each time, so that two copies can run side by side.
const PORT = 4200 + Math.floor(Math.random() * 700), origin = `http://127.0.0.1:${PORT}/`, wait = ms => new Promise(r => setTimeout(r, ms));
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
  const S = (m, p) => send(m, p, sessionId), errors = [], held = {};
  listeners.set(sessionId, m => { if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); if (m.method === 'Fetch.requestPaused') held[new URL(m.params.request.url).pathname.split('/').pop()] = m.params.requestId; });
  await S('Runtime.enable'); await S('Page.enable'); await S('Network.enable');
  if (!serviceWorker) await S('Network.setBypassServiceWorker', {bypass: true});
  const size = (width, height) => S('Emulation.setDeviceMetricsOverride', {width, height, screenWidth: width, screenHeight: height, deviceScaleFactor: 1, mobile: width < 700});
  await size(w, h);
  await S('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value: 'reduce'}]});
  if (seed) await S('Page.addScriptToEvaluateOnNewDocument', {source: `if(!localStorage.getItem('mindfinity.v1')){localStorage.setItem('mindfinity.v1',${JSON.stringify(JSON.stringify(seed))});localStorage.setItem('mindfinity.launchDay',new Date().toDateString())}`});
  const ev = async x => { const r = await S('Runtime.evaluate', {expression: x, awaitPromise: true, returnByValue: true}); if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const until = async x => { for (let i = 0; i < 130; i++) { try { if (await ev(x)) return; } catch {} await wait(60); } throw Error('Timed out: ' + x + ' | ' + await ev('document.body.innerText.slice(0,500)')); };
  const start = async () => { await S('Page.navigate', {url: origin}); await until(`document.querySelector('#main')?.children.length>0`); await ev(`document.querySelector('#appSplash')?.remove()`); };
  // A page that loads its file first can take a moment when the computer is busy, so the button is waited for.
  const click = async act => { const sel = JSON.stringify(`[data-act="${act}"]`); for (let i = 0; i < 80 && !await ev(`!!document.querySelector(${sel})`); i++) await wait(60); await ev(`(()=>{const e=document.querySelector(${JSON.stringify(`[data-act="${act}"]`)});if(!e)throw Error('Nothing to tap: ${act}');e.click()})()`); await wait(70); };
  // A slow network: these files are asked for and do not come until letIn.
  const holdBack = files => S('Fetch.enable', {patterns: files.map(f => ({urlPattern: '*/' + f}))});
  const letIn = async file => { for (let i = 0; i < 80 && !held[file]; i++) await wait(60); assert(held[file], file + ' was never asked for'); await S('Fetch.continueRequest', {requestId: held[file]}); await wait(400); };
  await start();
  return {S, holdBack, letIn, ev, until, click, size, errors, start, text: () => ev(`document.querySelector('#main').innerText`), close: () => send('Target.disposeBrowserContext', {browserContextId})};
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
 // On a phone the page zooms out to fit what sticks out, and innerWidth grows with it, so the screen is the measure.
 const wide=Math.min(innerWidth,screen.width);if(document.documentElement.scrollWidth>wide)bad.push('page scrolls sideways by '+(document.documentElement.scrollWidth-wide));
 if(document.querySelectorAll('main h1').length!==1)bad.push(document.querySelectorAll('main h1').length+' h1 headings');
 for(const b of document.querySelectorAll('button,a[href],select,input,summary')){if(!seen(b))continue;const r=b.getBoundingClientRect();
  if((b.tagName==='BUTTON')&&!(b.getAttribute('aria-label')||b.innerText.trim()))bad.push('button without a name: '+b.outerHTML.slice(0,90));
  if(!b.closest('label')&&(r.height<24||r.width<24))bad.push('small target '+Math.round(r.width)+'x'+Math.round(r.height)+': '+(b.innerText||b.id).slice(0,40))}
 const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let t;t=walk.nextNode();){const e=t.parentElement;if(!t.data.trim()||!e||!seen(e)||e.closest('svg,script,style,dialog:not([open])'))continue;const c=getComputedStyle(e),size=parseFloat(c.fontSize);
  if(size<12)bad.push('text '+size+'px: '+t.data.trim().slice(0,40));
  const bg=back(e);if(!bg)continue;const f=rgb(c.color),fg=f.slice(0,3).map((v,i)=>v*f[3]+bg[i]*(1-f[3])),a=lum(fg),b=lum(bg),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
  if(ratio<4.45)bad.push('contrast '+ratio.toFixed(2)+': '+t.data.trim().slice(0,40)+' ['+(e.className||e.tagName)+']')}
 for(const t of document.querySelectorAll('.lessonDiagram text')){if(!t.getBoundingClientRect().width)continue;const size=parseFloat(getComputedStyle(t).fontSize)*t.getScreenCTM().a;if(size<11.9)bad.push('drawing text '+size.toFixed(1)+'px: '+t.textContent.slice(0,40))}
 for(const t of document.querySelectorAll('.medalNo')){const r=t.getBoundingClientRect(),m=t.ownerSVGElement.getBoundingClientRect();if(!r.width)continue;const size=parseFloat(getComputedStyle(t).fontSize)*t.getScreenCTM().a;if(size<11.9)bad.push('badge number '+size.toFixed(1)+'px: '+t.textContent);if(r.width>m.width*.8)bad.push('badge number wider than its medal: '+t.textContent)}
 for(const s of document.querySelectorAll('.seg')){const last=s.lastElementChild;if(!last||!seen(s))continue;const gap=s.getBoundingClientRect().right-last.getBoundingClientRect().right;if(gap>12)bad.push('options bunched to one side, '+Math.round(gap)+'px empty: '+s.innerText.replace(/\\s+/g,' ').slice(0,40))}
 return [...new Set(bad)]})()`;

const RAIL = {prepGoal: 'competitive', prepTrack: 'railways'};
const PAGES = [['home', []], ['lessons', ['learn']], ['formulas', ['learn', 'learnTab:formulas']], ['review', ['learn', 'learnTab:review']], ['practice', ['practiceHub']], ['mocks', ['practiceHub', 'placementHub']], ['levels', ['worlds']], ['progress', ['achievements']], ['settings', ['openAccountMenu']], ['profile', ['setSub:profile']], ['appearance', ['settingsBack', 'setSub:preferences']], ['daily', ['home', 'daily']], ['endless', ['home', 'endless']], ['chapter', ['learn', 'learnTab:chapters', 'chapter:percentages']], ['quiz', ['home', 'startMixedQuiz']], ['answer', ['drillAns:1']],
  ['lesson step', ['home', 'learn', 'chapter:percentages', 'lesson:percentages']], ['saved', ['home', 'learn', 'learnTab:saved']], ['search', ['search']], ['badges', ['home', 'achievements', 'badges']], ['plans', ['home', 'openAccountMenu', 'setSub:account']], ['sign in', ['accountTab:auth']], ['section', ['home', 'worlds', 'world:0']], ['expert puzzle', ['home', 'practiceHub', 'expert', 'resume']], ['puzzle section', ['home', 'worlds', 'levelBook:puzzles', 'world:3']]];
const jobs = {
  async 'a new learner sets up and gets a plan'() {
    const p = await open({w: 360, h: 780});
    await p.until(`!!document.querySelector('#onboardWizard')`);
    await typeIn(p, 'playerName', 'Asha'); await typeIn(p, 'learnerAge', '22'); await p.click('onbNext');
    await p.ev(`document.querySelector('input[name=prepGoal][value=placement]').click()`); await wait(80);
    await p.ev(`document.querySelector('input[name=prepTrack][value=campus]').click()`); await wait(80);
    await p.click('onbNext'); await p.until(`/Set your pace/.test(document.body.innerText)`); await p.click('onbNext'); await p.until(`/plan is ready/.test(document.body.innerText)`); await p.click('onbGoHome');
    await p.until(`!!document.querySelector('.homePlan .planStep.now')`);
    assert.equal(await p.ev(`document.querySelectorAll('.planStep').length`), 3);
    await p.click('startTour'); for (let i = 0; i < 3; i++) await p.click('tourNext'); await p.click('tourFinish');
    return p;
  },
  async 'the setup form keeps to one column, whole words and equal controls'() {
    // Left and right edges of every control, words that are cut or broken over two lines, and a small language switch.
    const untidy = `(()=>{const c=document.querySelector('.wizardStepPane').getBoundingClientRect(),bad=[];
      for(const e of document.querySelectorAll('.wizardStepPane :is(.pickGrid,.partHead,.pathChoices,.appInput,.planResult,.planList),.pathChoices.exams label,.wizardActions')){const r=e.getBoundingClientRect();if(Math.abs(r.left-c.left)>1||Math.abs(r.right-c.right)>1)bad.push('edge '+e.className)}
      for(const e of document.querySelectorAll('.pickChip,.pathChoices :is(strong,small.choiceSub),.langSeg button')){const g=document.createRange();g.selectNodeContents(e);const t=g.getBoundingClientRect(),r=e.closest('button,label').getBoundingClientRect();if(t.width>r.width+1||t.height>parseFloat(getComputedStyle(e).fontSize)*2)bad.push('words '+e.textContent)}
      const s=document.querySelector('.langSeg');if(s&&s.getBoundingClientRect().height>40)bad.push('language switch too big');if(document.documentElement.scrollWidth>innerWidth)bad.push('sideways');if(document.querySelector('nav.tabBar')?.getClientRects().length)bad.push('the menu lies over the form');return bad})()`;
    let p; for (const [w, prepGoal, prepTrack] of [[1280, 'placement', 'campus'], [320, 'placement', 'wipro'], [375, 'competitive', 'government']]) {
      p = await open({w, seed: learner({prepGoal, prepTrack}, {experience: '', stars: {}, playedDays: {}, last: 1})}); await p.until(`!!document.querySelector('#onboardWizard')`);
      for (let n = 1; n <= 4; n++) { await p.until(`document.querySelector('.wizardHead .meta').textContent==='Step ${n} of 4'`); assert.deepEqual(await p.ev(untidy), [], prepTrack + ' step ' + n + ' at ' + w); if (n < 4) { await wait(360); await p.click('onbNext'); } }
      if (w !== 375) await p.close();
    }
    assert.match(await p.text(), /4\s+Full mocks\s+SSC CGL Tier 1/); return p;
  },
  async 'each exam and class keeps its own levels and progress'() {
    const p = await open({seed: learner({}, {stars: {}, last: 1})}), head = () => p.ev(`document.querySelector('.aptHead').innerText.replace(/\\s+/g,' ')`), first = () => p.ev(`document.querySelector('.aptPreview').textContent`);
    await p.click('worlds'); assert.match(await head(), /0 \/ 3,600 levels/); const campus = await first();
    await p.click('level:1'); await p.until(`!!document.querySelector('.examOption')`);
    // Taps answers until one is right. Three misses end a level, and it starts again with a new question.
    for (let i = 0; i < 40 && !(await p.ev(`!!document.querySelector('.qResult.ok')`)); i++) { await p.ev(`(document.querySelector('[data-act="retryFresh"]') || document.querySelector('.examOption:enabled:not(.wrong)')).click()`); await wait(120); }
    await p.click('worlds'); assert.match(await head(), /1 \/ 3,600 levels/);
    await p.click('levelBook:puzzles'); assert.match(await head(), /0 \/ 6,000 levels/); await p.click('levelBook:questions'); assert.match(await head(), /1 \/ 3,600 levels/);
    await p.click('world:0'); await p.click('mapStage:2'); assert.equal(await p.ev(`document.querySelector('.setHead h2').textContent`), 'Levels 201–220'); assert.equal(await p.ev(`document.querySelectorAll('.stopDot:enabled').length`), 20);
    await p.click('home'); await p.click('openAccountMenu'); await p.click('setSub:profile'); await p.ev(`document.querySelector('input[name=prepGoal][value=competitive]').click()`); await wait(150); await p.ev(`document.querySelector('input[name=prepTrack][value=government]').click()`); await wait(150);
    await p.click('worlds'); assert.match(await head(), /0 \/ 3,600 levels/); assert.match(await head(), /SSC/); assert.notEqual(await first(), campus);
    return p;
  },
  async 'a practice set is new every time and ticks off the plan'() {
    const p = await open({seed: learner()});
    await p.click('practiceHub'); await p.click('setPick:count:5'); await p.click('setPick:subject:logic'); await p.click('setPick:level:3');
    assert.match(await p.ev(`document.querySelector('.startBar').textContent`), /5 questions/);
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
    await p.click('setSub:profile');
    return p;
  },
  async 'levels, mocks and lessons open and answer'() {
    // With Pro, because on localhost Free has its limits and every mock but the first is a preview.
    const p = await open({seed: learner({}, {pro: {active: true, plan: 'yearly'}})});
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
Object.assign(jobs, {
  async 'the launch screen greets a returning learner and then leaves'() {
    const p = await open({seed: learner({examDate: day(-58)}, {playedDays: {[day(1)]: true, [day(2)]: true, [day(3)]: true}})});
    await p.S('Page.navigate', {url: origin}); await p.until(`!!document.querySelector('#appSplash')`);
    assert.match(await p.ev(`getComputedStyle(document.documentElement).getPropertyValue('--hello')`), /^"Good (morning|afternoon|evening), Aarav"$/);
    assert.match(await p.ev(`getComputedStyle(document.documentElement).getPropertyValue('--note')`), /3 days in a row.*58 days to your exam/);
    await p.until(`getComputedStyle(document.querySelector('#appSplash')).visibility==='hidden'`);
    return p;
  },
  async 'an app that cannot start says so, and opens on the next try'() {
    const p = await open({seed: learner()}), said = () => p.ev(`document.querySelector('.bootError')?.innerText`);
    // One file is missing.
    await p.S('Network.setBlockedURLs', {urls: ['*/engine.js']}); await p.S('Page.navigate', {url: origin});
    await p.until(`!!document.querySelector('.bootError')`); assert.match(await said(), /could not open[\s\S]*progress is safe/);
    assert.equal(await p.ev(`document.querySelectorAll('h1').length`), 1); assert.equal(await p.ev(`!!document.querySelector('.bootError').closest('[aria-hidden]')`), false);
    await p.S('Network.setBlockedURLs', {urls: []}); await p.ev(`document.querySelector('.bootError button').click()`);
    await p.until(`document.querySelector('#main')?.children.length>0&&!document.querySelector('.bootError')`);
    assert.equal(await p.ev(`JSON.parse(localStorage.getItem('mindfinity.v1')).player.name`), 'Aarav', 'progress is still there');
    // A browser that cannot read the code.
    const {identifier} = await p.S('Page.addScriptToEvaluateOnNewDocument', {source: `addEventListener('DOMContentLoaded',()=>{const e=new SyntaxError('Unexpected token');dispatchEvent(new ErrorEvent('error',{message:'Uncaught '+e,error:e}))})`});
    await p.S('Network.setBlockedURLs', {urls: ['*/app.js']}); await p.S('Page.navigate', {url: origin}); await p.until(`!!document.querySelector('.bootError')`);
    await p.S('Page.removeScriptToEvaluateOnNewDocument', {identifier}); await p.S('Network.setBlockedURLs', {urls: []});
    p.errors.length = 0; await p.start(); return p;
  },
  async 'the progress page names every exam a learner has started'() {
    const stars = {1: 3, 2: 3}, p = await open({seed: learner({}, {book: 'campus', stars, books: {puzzles: {stars, clean: {}, last: 3}, bank: {stars, clean: {}, last: 3}, 'class-9': {stars, clean: {}, last: 3}}})});
    await p.click('achievements'); assert.match(await p.text(), /Banking|IBPS/); assert.match(await p.text(), /Class 9/);
    return p;
  },
  async 'Free stops at its limit, and the free days open everything'() {
    const p = await open({seed: learner({}, {planUse: {day: day(0), levels: 6, questions: 30, full: []}})});
    await p.click('practiceHub'); await p.click('startSet'); assert.match(await p.ev(`document.querySelector('#dialog').innerText`), /today’s 30 questions/);
    await p.click('resume'); await p.click('worlds'); await p.click('level:15'); assert.match(await p.ev(`document.querySelector('#dialog').innerText`), /today’s 6 new levels/);
    await p.click('startTrial'); await p.until(`document.querySelector('#momentBox').open&&!!document.querySelector('#momentBox .memberCard')`);
    assert.match(await p.ev(`document.querySelector('#momentBox').innerText`), /Pro is on for 3 days/); await p.click('momentNext');
    await p.click('level:15'); await p.until(`document.querySelectorAll('.examOption').length===4`);
    return p;
  },
  async 'Pro with a stand-in for Google Play: the price, the payment, the way back, and the end'() {
    const p = await open({seed: learner({}, {planUse: {day: day(0), levels: 6, questions: 0, full: []}})}), dialog = () => p.ev(`document.querySelector('#dialog').innerText`), found = [];
    const look = async name => { await wait(60); for (const x of await p.ev(audit)) found.push(name + ': ' + x); };
    await p.ev(`(${install})(window);import('./config.js').then(m=>{m.appConfig.proOnSale=true;dispatchEvent(new Event('focus'))})`); await wait(150);
    await p.click('worlds'); await p.click('level:15'); await p.click('openPlans'); await p.until(`/₹499.00 every year/.test(document.querySelector('#main').innerText)`); await look('offer');
    await p.ev(`fakePlay.next='pending'`); await p.click('planCheckout:yearly'); await p.until(`/Your payment is on its way/.test(document.querySelector('#main h2').innerText)`); await look('waiting');
    await p.ev(`fakePlay.settle()`); await p.until(`!!document.querySelector('#momentBox[open] .memberCard')`); await p.click('momentNext'); await p.until(`!!document.querySelector('.memberPlan')`); await look('member');
    // Auto pay is stopped in Google Play, then the next payment fails, then it is fixed.
    assert.match(await p.text(), /Auto pay is on/); await p.ev(`fakePlay.owned[0].renews=false`); await p.click('managePlan'); await p.ev(`dispatchEvent(new Event('focus'))`); await p.until(`/Auto pay is off/.test(document.querySelector('#main').innerText)`); await look('auto pay off');
    await p.ev(`fakePlay.owned[0].onHold=true;fakePlay.listeners[0]({})`); await p.until(`document.querySelector('#dialog').open`); assert.match(await dialog(), /Your last payment did not go through/); await look('payment failed'); await p.click('resume'); assert.match(await p.text(), /Fix the payment/); assert.doesNotMatch(await p.text(), /Get Pro/); await look('on hold');
    await p.ev(`fakePlay.owned[0].onHold=false;fakePlay.listeners[0]({})`); await p.until(`!!document.querySelector('#momentBox[open] .memberCard')`); await p.click('momentNext');
    await p.click('level:15'); await p.until(`document.querySelectorAll('.examOption').length===4`);
    await p.ev(`fakePlay.owned=[]`); await p.click('home'); await p.click('openAccountMenu'); await p.click('setSub:account'); await p.ev(`import('./ads.js').then(()=>fakePlay.listeners[0]({}))`);
    await p.until(`document.querySelector('#dialog').open`); assert.match(await dialog(), /Your Pro plan has ended/); await p.click('resume'); assert.match(await p.text(), /Get Pro/); assert.doesNotMatch(await p.text(), /Try free/); await look('ended');
    assert.deepEqual(found, []);
    return p;
  },
  async 'the top bar: nothing lies on anything else, in any plan, at any size'() {
    const gold = {active: true, plan: 'yearly', since: Date.now(), autoPay: 'on'}, stars = Object.fromEntries(Array.from({length: 2400}, (_, i) => [i + 1, 3])), playedDays = Object.fromEntries(Array.from({length: 400}, (_, i) => [day(i), true])), found = [];
    const touching = `(()=>{const at=s=>{const e=document.querySelector(s),r=e?.getBoundingClientRect();return r&&r.width>1?r:null},parts=Object.entries({name:at('.topBar .brandWordmark')||at('.hiName'),plan:at('.topBar .planTag'),counters:at('.topBar .tools'),tabs:at('nav.tabBar')}).filter(x=>x[1]),out=[];
      parts.forEach(([a,r],i)=>parts.slice(i+1).forEach(([b,q])=>{if(Math.max(r.left-q.right,q.left-r.right)<2&&Math.max(r.top-q.bottom,q.top-r.bottom)<0)out.push(a+' and '+b)}));return out})()`;
    const pages = await Promise.all([['Free', null], ['free days', {trialEnds: Date.now() + 3 * 864e5 - 5000}], ['Pro', gold]].map(async ([plan, pro]) => {
      const p = await open({seed: learner({name: 'Venkatanarasimharaju'}, {pro, stars, playedDays})});
      assert.equal(await p.ev(`document.querySelector('.topBar .planTag').innerText`), plan === 'Free' ? 'Free' : 'Pro');
      for (const act of ['home', 'practiceHub', 'openAccountMenu']) { await p.click(act); for (const [w, h] of [[320, 640], [360, 740], [375, 812], [412, 915], [600, 900], [720, 420], [844, 390], [900, 800], [980, 800], [1080, 800], [1280, 800]]) { await p.size(w, h); await wait(15); for (const x of await p.ev(touching)) found.push([plan, act, w, x].join(' ')); } }
      return p;
    }));
    assert.deepEqual(found, []);
    for (const p of pages.slice(1)) await p.close?.();
    return pages[0];
  },
  async 'mocks are grouped, one lesson has one Start, and the tab is the page that Back names'() {
    const p = await open({seed: learner()}), tab = () => p.ev(`document.querySelector('nav .active').innerText.trim()`), back = () => p.ev(`document.querySelector('.backLink span').innerText`);
    for (const from of ['home', 'practiceHub']) for (const act of ['daily', 'endless']) { await p.click(from); if (!await p.ev(`!!document.querySelector('#main [data-act="${act}"]')`)) continue; await p.click(act); assert.equal(await tab(), await back(), act + ' from ' + from); }
    await p.click('home'); await p.click('learn'); await p.click('chapter:percentages'); assert.deepEqual(await p.ev(`[document.querySelectorAll('.hero .primary').length,document.querySelectorAll('.planGo').length,document.querySelectorAll('.lessonPath .now').length]`), [1, 0, 1]);
    await p.click('home'); await p.click('practiceHub'); await p.click('placementHub');
    const folds = () => p.ev(`[...document.querySelectorAll('.mockFold')].map(d=>[d.querySelector('summary strong').innerText,d.querySelectorAll('.mockInner>li').length,d.open])`), first = await folds();
    assert.deepEqual(first[0], ['TCS NQT', 2, true]); assert(first.slice(1).every(([, n, on]) => n > 1 && !on), JSON.stringify(first)); assert.deepEqual(['Accenture', 'Banks', 'Quantitative Math'].map(x => first.some(f => f[0] === x)), [true, true, true]);
    const rows = await p.ev(`[...document.querySelectorAll('.mockRow')].filter(e=>e.checkVisibility()).length`); assert(rows <= 30, rows + ' rows before anything is opened');
    // What was opened stays open when the page is drawn again.
    await p.ev(`[...document.querySelectorAll('.mockFold')].find(d=>d.innerText.startsWith('6')||/Accenture/.test(d.innerText)).querySelector('summary').click()`); await wait(80); await p.click('setPlacementMode:study'); assert.equal((await folds()).find(f => f[0] === 'Accenture')[2], true);
    return p;
  },
  async 'a child sees the names that a school uses'() {
    const p = await open({seed: learner({age: 9, schoolClass: '4', ageGroup: 'kids', prepGoal: '', prepTrack: '', learningGoal: 'balanced'}, {profile: 'kids', stars: {}, last: 1})}), adult = /Quant|Verbal|Logical Reasoning|Exam Standard|exam-style|\\bHard\\b/;
    for (const acts of [['home'], ['learn'], ['chapter:class-4'], ['home', 'practiceHub'], ['home', 'daily'], ['home', 'endless']]) { for (const a of acts) await p.click(a); assert.doesNotMatch(await p.text(), adult, acts.join(' ')); }
    await p.click('home'); await p.click('learn'); assert.match(await p.text(), /Maths[^]*Logic[^]*English/); await p.click('home'); await p.click('practiceHub'); assert.match(await p.text(), /Tricky/);
    return p;
  },
  async 'a locked mock says that it is a preview: 2 questions and no clock'() {
    const p = await open({seed: learner()}); await p.click('practiceHub'); await p.click('placementHub');
    assert.match(await p.text(), /A mock with a lock first shows 2 questions, without the clock/);
    await p.click('startPlacement:orig-ch-percentages');
    for (const n of [1, 2]) { await p.until(`document.querySelector('.qWhere')?.innerText.startsWith('Preview question ${n} of 2')`); assert.doesNotMatch(await p.text(), /\\d+:\\d\\d|of 20/); await p.click('drillAns:0'); if (n === 2) assert.match(await p.ev(`document.querySelector('[data-act="drillNext"]').innerText`), /Finish the preview/); await p.click('drillNext'); }
    await p.until(`!!document.querySelector('.previewEnd')`); assert((await p.ev(`document.querySelector('.previewEnd h1').getBoundingClientRect().top`)) < 120, 'the title stands at the top of the page');
    return p;
  },
  async 'small screens keep whole words, the Start button and the answer in view'() {
    const p = await open({w: 320, h: 640, seed: learner()}), lines = s => `[...document.querySelectorAll(${JSON.stringify(s)})].map(e=>{const r=document.createRange();r.selectNodeContents(e);return [e.innerText,new Set([...r.getClientRects()].map(x=>Math.round(x.top))).size]}).filter(x=>x[1]>1)`;
    for (const w of [320, 360, 375]) {
      await p.size(w, 740); await p.click('home'); assert.equal(await p.ev(`(()=>{const now=document.querySelector('.planStep.now');return !!now.querySelector('.ico')&&!now.querySelector('.planGo')&&document.querySelectorAll('.hero .primary').length===1})()`), true, 'one Start for the next step at ' + w);
      await p.click('openAccountMenu'); await p.click('setSub:profile'); assert.deepEqual(await p.ev(lines('.pathChoices.goals strong')), [], 'goals at ' + w);
      assert.equal(await p.ev(`new Set([...document.querySelectorAll('.pathChoices.goals label')].map(e=>Math.round(e.getBoundingClientRect().top))).size`), 1, 'goals in one row at ' + w);
      await p.click('home'); await p.click('worlds'); assert.deepEqual(await p.ev(lines('.hero .primary')), [], 'level button at ' + w);
      await p.click('home'); await p.click('startMixedQuiz'); await p.click('toggleRoughSheet'); assert.equal(await p.ev(`(()=>{const d=[...document.querySelectorAll('.roughToolbar button')].find(b=>b.innerText==='Done').getBoundingClientRect(),t=document.querySelector('.roughTools').getBoundingClientRect();return d.bottom<=t.top+1})()`), true, 'Done stands beside the title at ' + w); await p.click('toggleRoughSheet');
    }
    // Five badges fit beside each other.
    const m = await open({w: 320, h: 640, seed: learner({}, {badges: Object.fromEntries(badgeList(() => ({})).slice(0, 7).map(x => [x[0], day(1)]))})}); await m.click('achievements');
    assert.deepEqual(await m.ev(`[document.querySelectorAll('.progCard .medalShelf .medal').length,document.documentElement.scrollWidth<=320]`), [5, true], 'five badges at 320'); await m.close();
    // At 200% zoom the answer opens with its heading below the top bar.
    const z = await open({w: 640, h: 400, seed: learner()}); await z.click('startMixedQuiz'); await z.click('drillAns:0'); await wait(150);
    assert.equal(await z.ev(`document.querySelector('.qResult h2,.qResult strong').getBoundingClientRect().top>=document.querySelector('.topBar').getBoundingClientRect().bottom-1`), true, 'the answer heading is not under the top bar'); await z.close();
    // What is not open yet is said before the offer and the form.
    await p.click('home'); await p.click('openAccountMenu'); await p.click('setSub:account'); for (const act of ['', 'accountTab:auth']) { if (act) await p.click(act); assert.equal(await p.ev(`(()=>{const n=document.querySelector('.accNote'),b=document.querySelector('#main .primary');return !!n&&!!b&&n.getBoundingClientRect().bottom<=b.getBoundingClientRect().top})()`), true, 'the note comes first ' + act); }
    return p;
  },
  async 'signing in and a new plan each have their scene, and say that they are a preview'() {
    const p = await open({seed: learner()});
    await p.click('openAccountMenu'); await p.click('setSub:account'); await p.click('planCheckout:yearly'); await p.click('previewPro:yearly');
    await p.until(`!!document.querySelector('#momentBox[open] .memberCard')`); assert.match(await p.ev(`document.querySelector('#momentBox').innerText`), /Preview. Nothing was bought/); await p.click('momentNext'); assert.match(await p.text(), /This is a preview[^]*Auto pay is on/); await p.click('managePlan'); assert.match(await p.text(), /Auto pay is on/);
    assert.equal(await p.ev(`JSON.parse(localStorage.getItem('mindfinity.v1')).pro?.active||false`), false, 'a preview opens nothing');
    await p.click('accountTab:auth'); await typeIn(p, 'authEmail', 'asha@example.com'); await typeIn(p, 'authPassword', 'eight-letters'); await p.click('demoAuthSubmit:login');
    await p.until(`/Welcome back, asha/.test(document.querySelector('#momentBox[open]')?.innerText)`); assert.match(await p.ev(`document.querySelector('#momentBox').innerText`), /14\s*levels/); await p.click('momentNext');
    assert.equal(await p.ev(`JSON.stringify(localStorage).includes('asha@example.com')`), false, 'nothing typed in the preview is kept');
    return p;
  },
  async 'current affairs are seen where the exam asks them, and nowhere else'() {
    const has = async player => { const q = await open({seed: learner(player)}); await q.click('practiceHub'); const shown = await q.ev(`!!document.querySelector('[data-act="tool:news"]')`), speed = await q.ev(`!!document.querySelector('[data-act="tool:speed"]')`); await q.close(); assert.equal(speed, true); return shown; };
    assert.deepEqual(await Promise.all([{}, {prepGoal: 'competitive', prepTrack: 'engineering'}, {age: 10, schoolClass: '5', prepGoal: '', prepTrack: '', ageGroup: 'kids'}, {prepGoal: 'competitive', prepTrack: 'government'}].map(has)), [false, false, false, true]);
    const p = await open({seed: learner(RAIL)}); await p.click('practiceHub'); await p.click('tool:news'); await p.until(`document.querySelectorAll('.newsItem').length >= 15`);
    await p.click('toolDo:quiz'); await p.until(`/Question 1 of 10/.test(document.querySelector('.qWhere')?.innerText)`); await answerSet(p, 10); await p.until(`!!document.querySelector('.resPage')`);
    assert.match(await p.ev(`JSON.stringify(JSON.parse(localStorage.getItem('mindfinity.v1')).news.best)`), /^\{"20\d\d-\d\d":\[\d+,10\]\}$/, 'the best result is kept');
    return p;
  },
  async 'with slow files, the page that was tapped last is the one that opens'() {
    const title = p => p.ev(`document.querySelector('main h1').textContent`), p = await open({seed: learner(RAIL)});
    await p.click('practiceHub'); await p.holdBack(['current-affairs.js', 'speed-maths.js']);
    await p.click('tool:news'); await p.click('tool:speed');
    await p.letIn('current-affairs.js'); assert.equal(await title(p), 'Practice', 'a page that is not wanted any more opened');
    await p.letIn('speed-maths.js'); assert.equal(await title(p), 'Speed maths');
    const q = await open({seed: learner(RAIL)});
    await q.click('practiceHub'); await q.holdBack(['current-affairs.js']);
    await q.click('tool:news'); await q.click('practiceHub'); await q.letIn('current-affairs.js');
    assert.equal(await title(q), 'Practice', 'a tap on the tab did not count'); await q.click('tool:news'); await q.until(`document.querySelector('main h1').textContent==='Current affairs'`); await q.close();
    const m = await open({seed: learner(RAIL)});
    await m.click('practiceHub'); await m.holdBack(['ga-science.js']); await m.click('placementHub');
    for (const id of ['official-rrb-ntpc-cbt1', 'official-rrb-group-d-cbt']) await m.click('startPlacement:' + id);
    await m.letIn('ga-science.js'); await m.until(`/Group D/.test(document.querySelector('.topTitle')?.textContent)`); await m.close();
    return p;
  },
  async 'speed maths, word cards and a quiz with a friend work from start to end'() {
    const p = await open({seed: learner(RAIL)}), saved = () => p.ev(`JSON.parse(localStorage.getItem('mindfinity.v1'))`);
    await p.click('practiceHub'); await p.click('tool:speed'); await p.click('toolDo:start');
    for (let i = 0; i < 3; i++) { const ans = await p.ev(`(()=>{const [a,b]=document.querySelector('.speedAsk').innerText.match(/\\d+/g).map(Number);return String(a*b)})()`); for (const d of ans) await p.click('toolDo:key:' + d); await p.until(`/${i + 1} right/.test(document.querySelector('.toolPage').innerText)`); await wait(350); }
    await p.click('practiceHub'); await p.click('tool:words'); await p.click('toolDo:start'); await p.click('toolDo:show'); await p.click('toolDo:knew'); await p.click('toolDo:show'); await p.click('toolDo:again');
    assert.deepEqual(Object.values((await saved()).words.c).map(x => x[0]), [1, 0], 'one word known, one to repeat');
    await p.click('practiceHub'); await p.click('tool:friend'); await p.click('toolDo:make'); await answerSet(p, 10); await p.until(`!!document.querySelector('.resPage')`); await p.click('sendQuiz');
    await p.ev(`Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>{window.__copied=t},readText:async()=>window.__copied}})`); await p.click('sendFriend:copy'); await p.until(`/DRQ1-/.test(window.__copied)`);
    assert.match(await p.ev('__copied'), /^Can you beat me\?/); const first = await p.ev(`document.querySelector('.resPage').innerText.match(/\\d+ of 10 right/)[0]`);
    await p.click('practiceHub'); await p.click('tool:friend'); await p.click('toolDo:paste'); await p.until(`/Aarav’s quiz/.test(document.querySelector('main').innerText)`); assert.match(await p.text(), new RegExp('got ' + first.split(' ')[0] + ' right'));
    await p.click('toolDo:take'); await answerSet(p, 10); await p.until(`/You and Aarav/.test(document.querySelector('main').innerText)`);
    return p;
  },
  async 'a wrong answer takes a reason, a note and a report, and each can be found later'() {
    const p = await open({seed: learner(RAIL)}); await p.click('startMixedQuiz');
    for (let i = 0; i < 12 && !(await p.ev(`!!document.querySelector('.whyRow')`)); i++) { await p.click('drillAns:' + i % 4); await wait(60); if (!(await p.ev(`!!document.querySelector('.whyRow')`))) { await p.click('drillNext'); await wait(60); } }
    await p.click('whyQ:guess'); assert.equal(await p.ev(`document.querySelector('[data-act="whyQ:guess"]').getAttribute('aria-pressed')`), 'true');
    await p.click('noteQ'); await typeIn(p, 'qNoteText', 'Check the unit first'); await p.click('noteSave'); assert.match(await p.ev(`document.querySelector('.ownNote').innerText`), /Check the unit first/);
    await p.click('reportQ'); await p.ev(`document.querySelector('input[name=reportKind][value=unclear]').click()`); await p.click('reportSend'); await p.until(`/It is kept in the app/.test(document.querySelector('#dialog').innerText)`); await p.click('closeDialog');
    const s = await p.ev(`JSON.parse(localStorage.getItem('mindfinity.v1'))`); assert.deepEqual([Object.values(s.whyWrong)[0].r, Object.values(s.qNotes)[0].t, s.reports[0].kind], ['guess', 'Check the unit first', 'unclear']);
    return p;
  }
});
const looks = {phone: [375, 812, {}], 'small phone': [320, 640, {}], 'dark phone': [375, 812, {appearance: 'dark'}], '200% zoom': [640, 400, {}], desktop: [1280, 800, {}], iPad: [820, 1180, {}], 'iPad, sideways': [1180, 820, {}], 'dark desktop': [1280, 800, {appearance: 'dark'}], 'high contrast': [375, 812, {high: true}]};
const missed = {topicStats: {'ch:percentages': {attempts: 12, correct: 6, totalMs: 4e5, lastAt: Date.now(), category: 'aptitude', label: 'Percentages'}}, dailySolved: {[day(0)]: 1}, dayDone: {day: day(0), done: ['practice']}};
for (const [name, [w, h, settings]] of Object.entries(looks)) jobs['every page reads well: ' + name] = async () => {
  const p = await open({w, h, seed: learner({}, {settings, ...missed})}), found = [];
  for (const [page, acts] of PAGES) { for (const a of acts) await p.click(a); await wait(60); for (const x of await p.ev(audit)) found.push(page + ': ' + x); }
  assert.deepEqual(found, []);
  return p;
};
/* The study tools with something in each of them. */
const mock = (at, id, title, marks, lost) => ({id, at, day: day(5 - at), title, exam: true, n: 25, right: 15, wrong: 6, marks, full: 50, lost, sec: 1220, par: 1500, parts: [['Maths', 8, 3, 1, 14.5, 700, 0], ['Reasoning', 7, 3, 3, 12.5, 520, 0]], topics: [['HCF and LCM', 1, 4, 300], ['Percentages', 3, 4, 200]], slow: [[23, 'Ratio, proportion and partnership', 100, 1], [15, 'Number system and divisibility', 93, 0]], waste: 344, rush: 2});
const USED = {mockLog: [mock(1, 'official-ssc-cgl-t1', 'SSC CGL Tier 1', 24.5, 3.5), mock(2, 'official-rrb-ntpc-cbt1', 'RRB NTPC CBT 1', 13, 2), mock(3, 'official-ssc-cgl-t1', 'SSC CGL Tier 1', 27, 3)], whyWrong: {a: {r: 'calc', t: 'Number system and divisibility', c: 'number-system', m: 7.5, at: Date.now()}, b: {r: 'concept', t: 'HCF and LCM', c: 'hcf-lcm', m: 2.5, at: Date.now()}}, qNotes: {a: {t: 'Take the LCM first, then add one day of work.', q: 'How long do they take together?', a: '6 days', topic: 'Time and work', at: 1}}, words: {c: {'w:abate': [1, day(1)], 'w:candid': [5, day(1)]}, day: '', fresh: 0}, speed: {best: {tables: 24}, runs: 6, miss: {'17x8': 2}}, news: {best: {}}};
const TOOLS = [['current affairs', ['practiceHub', 'tool:news']], ['speed maths', ['practiceHub', 'tool:speed']], ['speed round', ['toolDo:start']], ['word cards', ['practiceHub', 'tool:words']], ['open word card', ['toolDo:start', 'toolDo:show']], ['friend quiz', ['practiceHub', 'tool:friend']], ['mock history', ['home', 'achievements', 'tool:mocklog']], ['where marks go', ['home', 'achievements', 'tool:why']], ['my notes', ['home', 'learn', 'learnTab:saved', 'tool:notes']]];
for (const name of ['phone', 'small phone', 'dark phone', '200% zoom', 'iPad', 'iPad, sideways', 'dark desktop']) jobs['the study tools read well: ' + name] = async () => {
  const [w, h, settings] = looks[name], p = await open({w, h, seed: learner(RAIL, {settings, ...USED})}), found = [];
  for (const [page, acts] of TOOLS) { for (const a of acts) await p.click(a); await wait(60); for (const x of await p.ev(audit)) found.push(page + ': ' + x); }
  assert.deepEqual(found, []);
  return p;
};
jobs['every page reads well: school'] = async () => {
  const p = await open({seed: learner({age: 10, schoolClass: '5', prepGoal: '', prepTrack: '', learningGoal: 'balanced'}, {profile: 'kids', stars: {}, last: 1})}), found = [];
  for (const [page, acts] of PAGES.filter(x => !['chapter', 'lesson step'].includes(x[0]))) { for (const a of acts) await p.click(a); await wait(60); for (const x of await p.ev(audit)) found.push(page + ': ' + x); }
  assert.deepEqual(found, []);
  return p;
};

const only = process.argv[2], list = Object.entries(jobs).filter(([n]) => !only || n.includes(only)); let next = 0, failed = 0;
await Promise.all(Array.from({length: 6}, async () => { while (next < list.length) { const [name, run] = list[next++]; try { const p = await run(); assert.deepEqual(p.errors, [], 'script errors'); await p.close(); console.log('ok   ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + String(e.message).slice(0, 2500)); } } }));
clearTimeout(limit); console.log(failed ? failed + ' browser checks failed' : 'All browser checks passed.'); await stop(failed ? 1 : 0);
