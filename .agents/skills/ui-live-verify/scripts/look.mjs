/* Opens the app as it is now in headless Chrome, goes to a screen, saves pictures and says what is wrong with it.

   node .agents/skills/ui-live-verify/scripts/look.mjs --open openAccountMenu,setSub:notifications --looks phone,dark,desktop

   --open a,b       what to tap, in order: values of data-act. Without it, Home
   --looks a,b      phone, small, dark, zoom, desktop, desktop-dark, contrast, ipad, ipad-wide, ipad-mini, ipad-dark, or all.
                    Without it: phone,dark,desktop
   --set k=v,..     settings of the learner, such as notifDaily=true,notifTime=19:00
   --player k=v,..  the learner, such as examDate=2027-03-01
   --child          a ten-year-old in Class 5 in place of an adult preparing for placements
   --new            a first visit, with nothing saved
   --lang hi        the app in Hindi
   --acts           also lists what can be tapped on the screen
   --state file     a JSON file with more saved progress, laid over the learner, to show a full or odd history
   --motion         keeps animations on, and takes five pictures right after the last tap
   --wait ms        waits before the pictures. A scene that celebrates starts about a second after its cause
   --slow           six times slower, like a cheap phone: opens the app three times and gives the middle time to the
                    first screen and the longest freeze, and with --open also the longest freeze after the taps.
                    Ask for one look at a time
   --phone          a stand-in for the phone's notifications: prints what would be scheduled. Something must set it
                    off, so end --open with notifTest (105 is that test message) or a change of time
   --out folder     where the pictures go. Without it, a new temporary folder

   The learner and the checks (headings, names, tap size, text size, contrast, sideways scroll) are the ones in
   browser-test.mjs, read from there so that there is one copy. CHROME_PATH says where Chrome is, if it is not found. */
import {spawn} from 'node:child_process';
import {existsSync, readFileSync} from 'node:fs';
import {mkdir, mkdtemp, rm, writeFile} from 'node:fs/promises';
import net from 'node:net';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = new URL('../../../../', import.meta.url), wait = ms => new Promise(r => setTimeout(r, ms));
const args = process.argv.slice(2), has = name => args.includes('--' + name), value = name => has(name) ? args[args.indexOf('--' + name) + 1] || '' : '';
const typed = v => v === 'true' ? true : v === 'false' ? false : v !== '' && !isNaN(v) ? Number(v) : v;
const pairs = text => Object.fromEntries(text.split(',').filter(Boolean).map(p => { const i = p.indexOf('='); return [p.slice(0, i), typed(p.slice(i + 1))]; }));
const fail = text => { console.error(text); process.exit(1); };
if (has('help')) fail(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0]);

const LOOKS = {phone: [375, 812, {}], small: [320, 640, {}], dark: [375, 812, {appearance: 'dark'}], zoom: [640, 400, {}], desktop: [1280, 800, {}], 'desktop-dark': [1280, 800, {appearance: 'dark'}], contrast: [375, 812, {high: true}], ipad: [820, 1180, {}], 'ipad-wide': [1180, 820, {}], 'ipad-mini': [744, 1133, {}], 'ipad-dark': [820, 1180, {appearance: 'dark'}]};
const acts = value('open').split(',').filter(Boolean);
const chosen = value('looks') === 'all' ? Object.keys(LOOKS) : (value('looks') || 'phone,dark,desktop').split(',');
for (const l of chosen) if (!LOOKS[l]) fail(`No look called "${l}". There are: ${Object.keys(LOOKS).join(', ')}, all`);

const source = readFileSync(new URL('browser-test.mjs', root), 'utf8').replace(/\r/g, '');
const piece = (name, pattern) => source.match(pattern)?.[0] || fail(`browser-test.mjs no longer has "const ${name} =" where look.mjs reads it. Update the pattern in look.mjs.`);
const {learner, audit} = new Function([piece('day', /^const day = .*$/m), piece('learner', /^const learner = .*$/m), piece('audit', /^const audit = `[\s\S]*?\n return .*`;$/m)].join('\n') + '\nreturn {learner, audit}')();

const chromePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', (process.env.LOCALAPPDATA || '') + '/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p => p && existsSync(p)) || fail('Chrome was not found. Install it, or set CHROME_PATH.');
const port = await new Promise(ok => { const s = net.createServer().listen(0, '127.0.0.1', () => { const {port} = s.address(); s.close(() => ok(port)); }); }), origin = `http://127.0.0.1:${port}/`;
const out = value('out') ? path.resolve(value('out')) : await mkdtemp(path.join(tmpdir(), 'dailyreasoning-look-')); await mkdir(out, {recursive: true});
const profile = await mkdtemp(path.join(tmpdir(), 'dailyreasoning-chrome-'));
const server = spawn(process.execPath, [fileURLToPath(new URL('serve.mjs', root)), '127.0.0.1', String(port)], {windowsHide: true, stdio: ['ignore', 'pipe', 'inherit']});
const chrome = spawn(chromePath, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--disable-background-networking', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'], {windowsHide: true, stdio: ['ignore', 'ignore', 'pipe']});
const stop = async code => { chrome.kill(); server.kill(); await wait(400); await rm(profile, {recursive: true, force: true}).catch(() => {}); process.exit(code); };
setTimeout(() => { console.error('Stopped after 55 seconds. Ask for fewer looks at a time.'); stop(1); }, 55000);

await new Promise(ok => server.stdout.once('data', ok));
const endpoint = await new Promise(ok => { let log = ''; chrome.stderr.on('data', d => { log += d; const m = log.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); });
const socket = new WebSocket(endpoint); await new Promise(ok => { socket.onopen = ok; });
let serial = 0; const pending = new Map(), listeners = new Map();
socket.onmessage = e => { const m = JSON.parse(e.data); if (!m.id) return listeners.get(m.sessionId)?.(m); const [ok, no] = pending.get(m.id); pending.delete(m.id); m.error ? no(Error(m.error.message)) : ok(m.result); };
const send = (method, params = {}, sessionId) => new Promise((ok, no) => { const id = ++serial; pending.set(id, [ok, no]); socket.send(JSON.stringify({id, method, params, sessionId})); });

const PHONE = `window.__sent=[];window.Capacitor={isNativePlatform:()=>true,getPlatform:()=>'android',Plugins:{LocalNotifications:{cancel:async()=>{__sent=[]},checkPermissions:async()=>({display:'granted'}),requestPermissions:async()=>({display:'granted'}),createChannel:async()=>{},schedule:async x=>{__sent.push(...x.notifications)},addListener:()=>{}}}};`;
const TIMES = `window.__long=0;new PerformanceObserver(l=>{for(const e of l.getEntries())__long=Math.max(__long,e.duration)}).observe({type:'longtask',buffered:true});const __w=setInterval(()=>{if(document.querySelector('#main')?.children.length){window.__first=performance.now();clearInterval(__w)}},10);`;

const saved = value('state') ? JSON.parse(readFileSync(value('state'), 'utf8')) : {}, pause = Number(value('wait')) || 0;

async function look(name) {
  const [w, h, settings] = LOOKS[name], {browserContextId} = await send('Target.createBrowserContext'), {targetId} = await send('Target.createTarget', {url: 'about:blank', browserContextId}), {sessionId} = await send('Target.attachToTarget', {targetId, flatten: true});
  const S = (m, p) => send(m, p, sessionId), errors = [], size = height => S('Emulation.setDeviceMetricsOverride', {width: w, height, screenWidth: w, screenHeight: height, deviceScaleFactor: 1, mobile: w < 700}), first = source => S('Page.addScriptToEvaluateOnNewDocument', {source});
  listeners.set(sessionId, m => { if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); });
  const ev = async x => { const r = await S('Runtime.evaluate', {expression: x, awaitPromise: true, returnByValue: true}); if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description?.split('\n')[0] || r.exceptionDetails.text); return r.result.value; };
  const shot = async file => { const {data} = await S('Page.captureScreenshot', {format: 'png'}); await writeFile(path.join(out, file + '.png'), Buffer.from(data, 'base64')); return path.join(out, file + '.png'); };
  await S('Runtime.enable'); await S('Page.enable'); await S('Network.enable'); await S('Network.setBypassServiceWorker', {bypass: true}); await size(h);
  if (!has('motion')) await S('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value: 'reduce'}]});
  const person = has('child') ? [{age: 10, schoolClass: '5', prepGoal: '', prepTrack: '', learningGoal: 'balanced', ageGroup: 'kids'}, {profile: 'kids', stars: {}, last: 1}] : [{}, {}];
  if (!has('new')) await first(`if(!localStorage.getItem('mindfinity.v1')){localStorage.setItem('mindfinity.v1',${JSON.stringify(JSON.stringify(learner({...person[0], ...pairs(value('player'))}, {...person[1], ...saved, settings: {...settings, ...saved.settings, ...pairs(value('set'))}})))});localStorage.setItem('mindfinity.launchDay',new Date().toDateString())}`);
  if (value('lang')) await first(`localStorage.setItem('mindfinity.lang',${JSON.stringify(value('lang'))})`);
  if (has('phone')) await first(PHONE);
  if (has('slow')) { await first(TIMES); await S('Emulation.setCPUThrottlingRate', {rate: 6}); }
  const times = {first: [], freeze: [], tapped: []}, middle = list => Math.round(list.sort((a, b) => a - b)[list.length >> 1]);
  for (let round = has('slow') ? 3 : 1; round; round--) {
  await S('Page.navigate', {url: origin}); await wait(round > 1 || times.first.length ? 300 : 0);
  for (let i = 0; !(await ev(`document.querySelector('#main')?.children.length>0`).catch(() => false)); i++) { if (i > 250) throw Error('The app did not open. ' + (errors[0] || '')); await wait(60); }
  if (has('slow')) { await wait(1800); times.first.push(await ev('__first')); times.freeze.push(await ev('__long')); await ev('__long=0'); }
  await ev(`document.querySelector('#appSplash')?.remove()`);
  for (const act of acts) {
    const tap = `(()=>{const e=document.querySelector(${JSON.stringify(`[data-act="${act}"]`)});if(!e)return [...new Set([...document.querySelectorAll('[data-act]')].map(b=>b.dataset.act))];e.click();return ''})()`;
    let missing; for (let i = 0; i < 20 && (missing = await ev(tap)); i++) await wait(60);
    if (missing) throw Error(`Nothing to tap called "${act}" here. There is: ${missing.join('  ')}`);
    await wait(has('motion') ? 0 : 90);
  }
  if (has('slow') && acts.length) { await wait(1500); times.tapped.push(await ev('__long')); }
  }
  const lines = has('slow') ? [`first screen after ${middle(times.first)} ms, longest freeze ${middle(times.freeze)} ms (middle of three, processor slowed six times; first screens: ${times.first.map(x => Math.round(x)).join(', ')})`, ...(acts.length ? [`longest freeze after the taps ${middle(times.tapped)} ms`] : [])] : [];
  const files = []; await wait(pause);
  if (has('motion')) for (let i = 0; i < 5; i++) { files.push(await shot(`${name}-${i + 1}`)); await wait(60); }
  await wait(450);
  const heading = await ev(`document.querySelector('main h1')?.textContent||'(no h1)'`), found = await ev(audit);
  // The whole page in one picture. Boards fill the height they get, so they are taken as they are.
  const full = await ev(`document.body.classList.contains('inGame')?0:Math.min(6000,document.documentElement.scrollHeight)`);
  if (full > h) { await size(full); await wait(250); }
  files.push(await shot(name));
  lines.push(...found.map(x => 'PROBLEM ' + x), ...errors.map(e => 'SCRIPT ERROR ' + e.split('\n').slice(0, 2).join(' ')), ...(found.length || errors.length ? [] : ['no problems found']));
  if (has('acts')) lines.push('can be tapped: ' + (await ev(`[...new Set([...document.querySelectorAll('[data-act]')].map(b=>b.dataset.act))].join('  ')`)));
  if (has('phone') && name === chosen[0]) { const sent = await ev(`__sent.map(n=>new Date(n.schedule.at).toLocaleString('en-GB',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+'  ['+n.id+', '+n.channelId+', '+n.smallIcon+', opens '+n.extra.open+']  '+n.title+' | '+(n.largeBody||n.body).replace(/\\n/g,' / '))`); lines.push(...(sent.length ? sent : ['nothing was scheduled: end --open with notifTest, and switch reminders on with --set notifDaily=true'])); }
  // In one go, because several looks finish at the same time.
  console.log([`\n${name} ${w}x${h}  "${heading}"`, ...lines, ...files].join('\n  '));
  await send('Target.disposeBrowserContext', {browserContextId});
  return found.length + errors.length;
}
let problems = 0;
// Times are only fair one at a time.
if (has('slow')) for (const name of chosen) problems += await look(name).catch(e => { console.log(`\n${name}\n  STOPPED ${e.message}`); return 1; });
else problems = (await Promise.all(chosen.map(name => look(name).catch(e => { console.log(`\n${name}\n  STOPPED ${e.message}`); return 1; })))).reduce((a, b) => a + b, 0);
console.log(problems ? `\n${problems} to look at. Open the pictures too: the checks cannot see whether it looks right.` : '\nNo problems found by the checks. Open the pictures: they cannot see whether it looks right.');
await stop(problems ? 1 : 0);
