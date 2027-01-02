// Takes the app pictures used on the site from the app in ../dist as it is now. Run again after the app changes: npm run shots
// Needs Google Chrome. Set CHROME_PATH if it is somewhere else. Part of the list only: npm run shots -- home hindi
import { spawn } from 'node:child_process';
import http from 'node:http';
import { mkdtemp, rm, writeFile, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../../dist/', import.meta.url));
const OUT = fileURLToPath(new URL('../assets/images/', import.meta.url));
const { buildDefaultState } = await import(new URL('../../dist/profiles.js', import.meta.url).href);
const { enqueueMissedQuestion, resolveReviewedQuestion } = await import(new URL('../../dist/learning-engine.js', import.meta.url).href);
const { originalQuestions } = await import(new URL('../../dist/original-bank.js', import.meta.url).href);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const day = (back) => new Date(Date.now() - back * 864e5).toLocaleDateString('en-CA');

// A sample learner. The name is made up and the progress is for the picture only.
function sample({ appearance = 'light', goal = 'competitive', track = 'government', age = 21, schoolClass = '' } = {}) {
  const s = buildDefaultState(day(0), true);
  s.experience = 'Beginner';
  Object.assign(s.player, { name: 'Asha', age, schoolClass, prepGoal: goal, prepTrack: track, onboardingDone: true, tourDone: true });
  for (let i = 1; i <= 46; i++) s.stars[i] = i % 4 ? 3 : 2;
  s.last = 47;
  for (let i = 0; i < 6; i++) s.playedDays[day(i)] = true;
  s.dna.skills = { math: 72, logic: 64, memory: 58, spatial: 51, verbal: 67, focus: 60 };
  s.settings.appearance = appearance;
  s.settings.tutorial = false;
  // Some missed questions: three are due now, the others were answered right once or more and wait for their day.
  const missed = originalQuestions.filter((q) => /percent|profit|average|ratio|interest/i.test(q.topic || '') && !q.passage && !q.table && q.q.length < 130).filter((_, i) => i % 9 === 0).slice(0, 12);
  missed.forEach((q, i) => {
    const now = Date.now() - 5 * 36e5;
    enqueueMissedQuestion(s, q, { topic: q.topic, wrongIdx: (q.ans + 1) % q.choices.length, now });
    for (let step = 0; step < (i < 3 ? 0 : i < 7 ? 1 : i < 10 ? 2 : 3); step++) resolveReviewedQuestion(s, q, true, now);
  });
  return s;
}

// Each picture: who is using the app, and what is tapped first. 'right' answers the open question correctly.
const SHOTS = {
  home: { tap: [] },
  question: { tap: ['continue', 'right'] },
  mocks: { tap: ['practiceHub', 'placementHub', 'to:Full mocks'] },
  hindi: { lang: 'hi', tap: ['continue'] },
  lessons: { tap: ['learn'] },
  review: { tap: ['learn', 'learnTab:review'] },
  progress: { appearance: 'dark', tap: ['achievements'] },
  class: { age: 11, schoolClass: 6, goal: 'general', track: '', tap: ['learn'] },
  puzzle: { age: 62, goal: 'general', track: '', tap: ['worlds'] }
};
const only = process.argv.slice(2);
const list = Object.entries(SHOTS).filter(([name]) => !only.length || only.includes(name));

const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.css': 'text/css', '.woff2': 'font/woff2' };
const server = http.createServer(async (req, res) => {
  try {
    const file = path.join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
    if (!file.startsWith(DIST)) throw 0;
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': (types[path.extname(file)] || 'application/octet-stream') + '; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(data);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
// Not 127.0.0.1: on a local address the app shows trial limits that the real release does not have.
const base = `http://app.test:${server.address().port}/`;
const profile = await mkdtemp(path.join(tmpdir(), 'dailyreasoning-shots-'));
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars', '--host-resolver-rules=MAP app.test 127.0.0.1', '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'], windowsHide: true });
const giveUp = setTimeout(() => { chrome.kill(); console.error('Pictures timed out.'); process.exit(1); }, 55000);
let failed = 0;
const SMALL = new URL('./app-small.json', import.meta.url), small = JSON.parse(await readFile(SMALL, 'utf8').catch(() => '{}'));
try {
  const ws = await new Promise((ok) => { let log = ''; chrome.stderr.on('data', (c) => { log += c; const m = log.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); });
  const socket = new WebSocket(ws);
  await new Promise((r) => { socket.onopen = r; });
  let id = 0;
  const waiting = new Map();
  socket.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { waiting.get(m.id)?.(m.result || m); waiting.delete(m.id); } };
  const send = (method, params = {}, sessionId) => new Promise((r) => { waiting.set(++id, r); socket.send(JSON.stringify({ id, method, params, sessionId })); });
  // Each picture has its own browser context, so saved progress cannot mix.
  await Promise.all(list.map(async ([name, shot]) => {
    const { browserContextId } = await send('Target.createBrowserContext');
    const { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const S = (method, params) => send(method, params, sessionId);
    const run = async (expression) => (await S('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result?.value;
    await S('Page.enable');
    await S('Emulation.setDeviceMetricsOverride', { width: 390, height: 800, deviceScaleFactor: 2, mobile: true });
    await S('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await S('Page.navigate', { url: base + 'privacy.html' });
    await wait(900);
    await run(`localStorage.setItem('mindfinity.v1',${JSON.stringify(JSON.stringify(sample(shot)))});localStorage.setItem('mindfinity.lang','${shot.lang || 'en'}')`);
    await S('Page.navigate', { url: base });
    await wait(4500);
    for (const act of shot.tap) {
      const code = act === 'right'
        ? `(async()=>{const m=await import('./level-books.js'),s=JSON.parse(localStorage.getItem('mindfinity.v1')),q=m.bookQuestion(47,s);const all=[...document.querySelectorAll('main [data-act^="choice:"]')];(all[q?.ans]||all[1])?.click();return !!all.length})()`
        : act.startsWith('to:')
        ? `(()=>{const h=[...document.querySelectorAll('h2')].find(x=>x.textContent.includes(${JSON.stringify(act.slice(3))}));if(h)scrollTo(0,h.getBoundingClientRect().top+scrollY-76);window.__stay=true;return !!h})()`
        : `(()=>{const b=document.querySelector('[data-act="${act}"],[data-act^="${act}:"]');b?.click();return !!b})()`;
      if (!(await run(code))) { console.error(`${name}: no "${act}" button. Buttons: ` + (await run(`[...document.querySelectorAll('[data-act]')].map(b=>b.dataset.act).join(' ')`))); failed++; }
      await wait(1600);
    }
    await run('window.__stay||scrollTo(0,0)');
    await wait(200);
    const { data } = await S('Page.captureScreenshot', { format: 'webp', quality: 84 });
    await writeFile(`${OUT}app-${name}.webp`, Buffer.from(data, 'base64'));
    // A stand-in of a few hundred bytes, shown in the frame until the picture has loaded.
    const { data: tiny } = await S('Page.captureScreenshot', { format: 'webp', quality: 30, clip: { x: 0, y: 0, width: 390, height: 800, scale: 0.03 } });
    small[name] = `data:image/webp;base64,${tiny}`;
    console.log('Saved', `app-${name}.webp`);
  }));
  await writeFile(SMALL, JSON.stringify(small, null, 1) + '\n');
} finally {
  clearTimeout(giveUp);
  chrome.kill();
  server.close();
  await wait(400);
  await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
}
process.exit(failed ? 1 : 0);
