// Opens Chrome without a window for the picture and check scripts, and closes it again. Set CHROME_PATH if Chrome is somewhere else.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const PLACES = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'];

export async function withChrome(work, { seconds = 55, flags = [] } = {}) {
  const exe = PLACES.find((p) => p && existsSync(p));
  if (!exe) throw new Error('Google Chrome was not found. Set CHROME_PATH to chrome.exe.');
  const profile = await mkdtemp(path.join(tmpdir(), 'dailyreasoning-web-'));
  const chrome = spawn(exe, ['--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars', ...flags, '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'], windowsHide: true });
  const giveUp = setTimeout(() => { chrome.kill(); console.error('Chrome took too long.'); process.exit(1); }, seconds * 1000);
  try {
    const address = await new Promise((ok) => { let log = ''; chrome.stderr.on('data', (c) => { log += c; const m = log.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); });
    const socket = new WebSocket(address), waiting = new Map(), events = new Set();
    await new Promise((r) => { socket.onopen = r; });
    let id = 0;
    socket.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { waiting.get(m.id)?.(m.result || m); waiting.delete(m.id); } else for (const f of events) f(m); };
    const send = (method, params = {}, sessionId) => new Promise((r) => { waiting.set(++id, r); socket.send(JSON.stringify({ id, method, params, sessionId })); });
    // A new tab with its own saved data. Its helpers: S (a raw command), run (code in the page), open (go to an address and wait for it).
    const tab = async ({ width, height, scale = 1, mobile = false }) => {
      const { browserContextId } = await send('Target.createBrowserContext'), { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId }), { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
      const S = (method, params) => send(method, params, sessionId), run = async (expression) => (await S('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result?.value, errors = [];
      events.add((m) => { if (m.sessionId !== sessionId) return; if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push(`${m.params.entry.text} ${m.params.entry.url || ''}`); });
      await Promise.all([S('Page.enable'), S('Runtime.enable'), S('Log.enable')]);
      await S('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile });
      const open = async (url) => { const loaded = new Promise((r) => { const f = (m) => { if (m.sessionId === sessionId && m.method === 'Page.loadEventFired') { events.delete(f); r(); } }; events.add(f); }); await S('Page.navigate', { url }); await Promise.race([loaded, wait(9000)]); };
      return { S, run, open, errors };
    };
    return await work({ send, tab });
  } finally {
    clearTimeout(giveUp);
    chrome.kill();
    await wait(400);
    await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
  }
}
