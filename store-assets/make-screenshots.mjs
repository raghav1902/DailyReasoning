/* Takes the five Play Store phone screenshots (1080x1920) from the app as it is now.
 * Run again after any design change: node store-assets/make-screenshots.mjs
 * Needs Google Chrome; set CHROME_PATH if it is somewhere else. */
import { spawn } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDefaultState } from '../dist/profiles.js';

const PORT = 4387, base = `http://127.0.0.1:${PORT}/`;
const at = rel => fileURLToPath(new URL(rel, import.meta.url));
const wait = ms => new Promise(r => setTimeout(r, ms));
const day = back => new Date(Date.now() - back * 864e5).toLocaleDateString('en-CA');

/* A sample learner part-way through a placement plan. */
function sample(appearance) {
  const s = buildDefaultState(day(0), true);
  s.experience = 'Beginner';
  Object.assign(s.player, { name: 'Asha', age: 21, prepGoal: 'placement', prepTrack: 'campus', onboardingDone: true, tourDone: true });
  for (let i = 1; i <= 46; i++) s.stars[i] = i % 4 ? 3 : 2;
  s.last = 47;
  for (let i = 0; i < 6; i++) s.playedDays[day(i)] = true;
  s.dailySolved[day(0)] = 2;
  s.dna.skills = { math: 72, logic: 64, memory: 58, spatial: 51, verbal: 67, focus: 60 };
  s.settings.appearance = appearance;
  s.settings.tutorial = false;
  return s;
}

const SHOTS = [
  ['01-home', 'light', []],
  ['02-question', 'light', ['continue']],
  ['03-lessons', 'light', ['learn']],
  ['04-practice-dark', 'dark', ['worlds']],
  ['05-progress', 'light', ['achievements']]
];

const profile = await mkdtemp(path.join(tmpdir(), 'dailyreasoning-shots-'));
const server = spawn(process.execPath, [at('../serve.mjs'), '127.0.0.1', String(PORT)], { stdio: 'ignore', windowsHide: true });
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  ['--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars', '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'],
  { stdio: ['ignore', 'ignore', 'pipe'], windowsHide: true });
const giveUp = setTimeout(() => { chrome.kill(); server.kill(); console.error('Screenshots timed out.'); process.exit(1); }, 60000);
try {
  const host = await new Promise((resolve, reject) => {
    let log = '';
    chrome.stderr.on('data', c => { log += c; const m = log.match(/ws:\/\/([^/\s]+)/); if (m) resolve(m[1]); });
    chrome.once('error', reject);
  });
  const tab = (await (await fetch(`http://${host}/json/list`)).json()).find(t => t.type === 'page');
  const socket = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise(r => socket.addEventListener('open', r, { once: true }));
  let id = 0;
  const waiting = new Map();
  socket.addEventListener('message', e => { const m = JSON.parse(e.data); waiting.get(m.id)?.(m.result); waiting.delete(m.id); });
  const send = (method, params = {}) => new Promise(r => { waiting.set(++id, r); socket.send(JSON.stringify({ id, method, params })); });
  const run = async expression => (await send('Runtime.evaluate', { expression, returnByValue: true })).result?.value;
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 432, height: 768, deviceScaleFactor: 2.5, mobile: true });
  await send('Page.navigate', { url: base + 'privacy.html' });
  await wait(900);
  for (const [name, appearance, taps] of SHOTS) {
    await run(`localStorage.clear();localStorage.setItem('mindfinity.v1',${JSON.stringify(JSON.stringify(sample(appearance)))})`);
    await send('Page.navigate', { url: base + '?shot=' + name });
    await wait(2300);
    for (const act of taps) {
      if (!await run(`(()=>{const b=document.querySelector('nav [data-act="${act}"], main [data-act="${act}"]');b?.click();return !!b})()`)) throw Error(`${name}: no "${act}" button`);
      await wait(1200);
    }
    await run('scrollTo(0,0)');
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    await writeFile(at(`./screenshots/${name}.png`), Buffer.from(data, 'base64'));
    console.log('Saved', name);
    // Leave the app before the next profile is written, so its last save cannot replace it.
    await send('Page.navigate', { url: base + 'privacy.html' });
    await wait(500);
  }
} finally {
  clearTimeout(giveUp);
  chrome.kill();
  server.kill();
  await wait(400);
  await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
}
process.exit(0);
