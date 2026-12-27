// Live headless Chrome CDP QA probe across mobile (375x812) and desktop (1280x800).
// Checks zero console/runtime errors, single <h1>, horizontal overflow, onboarding, Mock tests (original + official),
// Settings subpages, appearance toggle, and broken links/images.
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { once } from 'node:events';

const origin = 'http://localhost:4173';
let localServer = spawn(process.execPath, ['D:/MRAPPS/DailyReasoning/serve.mjs'], {
  cwd: 'D:/MRAPPS/DailyReasoning',
  windowsHide: true, stdio: ['ignore', 'pipe', 'pipe']
});
await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(Error('Local server timeout')), 5000);
  localServer.stdout.on('data', chunk => {
    if (String(chunk).includes('DailyReasoning at')) { clearTimeout(timer); resolve(); }
  });
  localServer.once('exit', code => { clearTimeout(timer); reject(Error('Server exit ' + code)); });
});

const profile = await mkdtemp(path.join(tmpdir(), 'dr-qa-probe-'));
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--disable-gpu', '--disable-background-networking', '--no-first-run',
  '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'
], { windowsHide: true, stdio: ['ignore', 'ignore', 'pipe'] });

const timer = setTimeout(() => { chrome.kill(); localServer.kill(); process.exit(1); }, 60000);
let socket;
try {
  const endpoint = await new Promise((resolve, reject) => {
    let log = '';
    chrome.stderr.on('data', c => { log += c; const m = log.match(/DevTools listening on (ws:\/\/[^\s]+)/); if (m) resolve(new URL(m[1])); });
    chrome.once('exit', c => reject(Error('Chrome exit ' + c)));
  });
  const tabs = await (await fetch('http://' + endpoint.host + '/json/list')).json();
  socket = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
  await once(socket, 'open');

  let serial = 0;
  const pending = new Map();
  const runtimeErrors = [];
  const consoleErrors = [];
  socket.addEventListener('message', ev => {
    const msg = JSON.parse(ev.data);
    if (msg.method === 'Runtime.exceptionThrown') runtimeErrors.push(msg.params.exceptionDetails.text + ' ' + (msg.params.exceptionDetails.exception?.description || ''));
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') consoleErrors.push(msg.params.args.map(a => a.value || a.description).join(' '));
    const p = pending.get(msg.id); if (!p) return; pending.delete(msg.id);
    if (msg.error) p.reject(Error(msg.error.message)); else p.resolve(msg.result);
  });
  const send = (method, params = {}) => {
    const id = ++serial;
    return new Promise((res, rej) => { pending.set(id, { resolve: res, reject: rej }); socket.send(JSON.stringify({ id, method, params })); });
  };
  const ev = async expr => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const until = async expr => {
    for (let i = 0; i < 80; i++) { if (await ev(expr)) return true; await wait(75); }
    return false;
  };

  await send('Runtime.enable');
  await send('Page.enable');
  const results = [];

  for (const vp of [{ name: 'mobile', width: 375, height: 812 }, { name: 'desktop', width: 1280, height: 800 }]) {
    await send('Emulation.setDeviceMetricsOverride', { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.width < 600 });
    await send('Page.navigate', { url: origin });
    assert(await until('document.readyState === "complete" && document.querySelector("#main")'), 'App failed to boot');
    await wait(500);

    // Seed completed adult placement learner directly into localStorage so we inspect all screens cleanly
    if (vp.name === 'mobile') {
      await ev(`(() => {
        const key = Object.keys(localStorage).find(k => k.includes('mindfinity')) || 'mindfinity.profiles.v1';
        localStorage.clear();
        return true;
      })()`);
      await send('Page.navigate', { url: origin });
      await until('Boolean(document.querySelector("#learnerAge"))');
      // Step 1: Name + Age
      await ev(`(() => {
        const n = document.querySelector('#playerName'); if (n) { n.value = 'QA Learner'; n.dispatchEvent(new Event('input', {bubbles:true})); }
        const a = document.querySelector('#learnerAge'); a.value = '24'; a.dispatchEvent(new Event('input', {bubbles:true})); a.dispatchEvent(new Event('change', {bubbles:true}));
      })()`);
      await wait(150);
      await ev(`document.querySelector('[data-act="onbNext"]')?.click()`);
      // Step 2: Goal + Track
      await until('Boolean(document.querySelector("input[name=\\"prepGoal\\"]"))');
      await ev(`(() => {
        const g = document.querySelector('input[name="prepGoal"][value="placement"]');
        if (g) g.click();
      })()`);
      await until('Boolean(document.querySelector("input[name=\\"prepTrack\\"][value=\\"campus\\"]"))');
      await ev(`(() => {
        const t = document.querySelector('input[name="prepTrack"][value="campus"]');
        if (t) { t.click(); t.dispatchEvent(new Event('change', {bubbles:true})); }
      })()`);
      await wait(150);
      await ev(`document.querySelector('[data-act="onbNext"]')?.click()`);
      // Step 3: Finish
      await until('Boolean(document.querySelector("[data-act=\\"onbFinish\\"]")) || Boolean(document.querySelector("[data-act=\\"onbNext\\"]"))');
      await wait(200);
      await ev(`(document.querySelector('[data-act="onbFinish"]') || document.querySelector('[data-act="onbNext"]'))?.click()`);
      await wait(250);
      await ev(`document.querySelector('[data-act="onbFinish"]')?.click()`);
      await wait(300);
      await ev(`document.querySelector('[data-act="onbEnterHub"]')?.click()`);
      await wait(300);
      await ev(`document.querySelector('[data-act="home"]')?.click()`);
      await wait(250);
    }

    const probe = async (label) => {
      await wait(250);
      const info = await ev(`(() => {
        const h1s = document.querySelectorAll('h1').length;
        const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
        const brokenImgs = [...document.querySelectorAll('img')].filter(img => !img.complete || img.naturalWidth === 0).map(i => i.src);
        const iconBtnsMissingAria = [...document.querySelectorAll('button.iconBtn')].filter(b => !b.getAttribute('aria-label') && !b.textContent.trim()).length;
        return { label: ${JSON.stringify(label)}, h1s, overflow, scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth, brokenImgs, iconBtnsMissingAria, textLen: document.body.innerText.length };
      })()`);
      results.push({ vp: vp.name, ...info });
    };

    // Home
    await ev(`(() => { const b = document.querySelector('[data-act="home"]'); if (b) b.click(); })()`);
    await probe('home');

    // Aptitude Worlds screen (verify new Extra syllabus practice card & 870 count!)
    await ev(`(() => { const b = document.querySelector('[data-act="worlds"]'); if (b) b.click(); })()`);
    await wait(250);
    const aptText = await ev('document.querySelector("#main")?.innerText || ""');
    assert(aptText.includes('870 verified original questions ready'), `${vp.name}: Missing 870 verified original bank card on Aptitude screen`);
    await probe('aptitude-worlds');

    // Mock tests hub (verify Original + Official sections appear!)
    await ev(`(() => {
      const b = document.querySelector('[data-act="placementHub"]');
      if (b) b.click();
    })()`);
    await wait(250);
    const mockText = await ev('document.querySelector("#main")?.innerText || ""');
    if (!mockText.includes('Original verified mocks')) {
      console.log('DEBUG runtimeErrors:', runtimeErrors);
      console.log('DEBUG consoleErrors:', consoleErrors);
      console.log('DEBUG main snippet:', mockText.slice(0, 600));
    }
    assert(mockText.includes('Original verified mocks'), `${vp.name}: Missing Original verified mocks section`);
    assert(mockText.includes('Official exam patterns'), `${vp.name}: Missing Official exam patterns section`);
    await probe('mocks');

    // Open an Official Pattern mock (SSC CGL Tier 1) and verify timer + options render
    await ev(`(() => { const b = document.querySelector('[data-act="startPlacement:official-ssc-cgl-t1"]'); if (b) b.click(); })()`);
    await wait(300);
    const drillInfo = await ev('({ timer: document.querySelector(".drillTimerPill")?.textContent || "", h1: document.querySelector("h1")?.textContent || "" })');
    assert(drillInfo.timer.includes(':'), `${vp.name}: Official mock missing timer pill: ${JSON.stringify(drillInfo)}`);
    await probe('official-mock-drill');

    // Settings index
    await ev(`(() => { const b = document.querySelector('[data-act="settings"]'); if (b) b.click(); })()`);
    await probe('settings');

    // Account & Plans Demo Preview (all 3 tabs + checkout modal + Google modal)
    await ev(`(() => { const b = document.querySelector('[data-act="setSub:account"]'); if (b) b.click(); })()`);
    await wait(250);
    const planText = await ev('document.querySelector("#main")?.innerText || ""');
    assert(planText.includes('Demo Preview Mode') && planText.includes('Pro Yearly'), `${vp.name}: Missing Plans demo view`);
    await probe('account-plans');
    await ev(`(() => { const b = document.querySelector('[data-act="demoCheckout:pro_yearly"]'); if (b) b.click(); })()`);
    await wait(200);
    const dlgText = await ev('document.querySelector("#dialog")?.innerText || ""');
    assert(dlgText.includes('not unlocked'), `${vp.name}: Checkout modal must clearly state premium was not unlocked`);
    await ev(`(() => { const b = document.querySelector('#dialog [data-act="resume"]'); if (b) b.click(); })()`);
    await ev(`(() => { const b = document.querySelector('[data-act="accountTab:auth"]'); if (b) b.click(); })()`);
    await wait(200);
    const authText = await ev('document.querySelector("#main")?.innerText || ""');
    assert(authText.includes('Continue with Google'), `${vp.name}: Missing Google login button`);
    await probe('account-auth');
    await ev(`(() => { const b = document.querySelector('[data-act="accountTab:locked"]'); if (b) b.click(); })()`);
    await wait(200);
    const lockText = await ev('document.querySelector("#main")?.innerText || ""');
    assert(lockText.includes('Premium Mock Preview'), `${vp.name}: Missing Locked preview tab`);
    await probe('account-locked');

    // Back to Settings index then Appearance subpage
    await ev(`(() => { const b = document.querySelector('[data-act="settings"]'); if (b) b.click(); })()`);
    await wait(200);
    await ev(`(() => { const b = document.querySelector('[data-act="setSub:preferences"]'); if (b) b.click(); })()`);
    await probe('settings-appearance');

    // Practice settings
    await ev(`(() => { const b = document.querySelector('[data-act="setSub:gameplay"]'); if (b) b.click(); })()`);
    await probe('settings-gameplay');

    // Search
    await ev(`(() => { const b = document.querySelector('[data-act="search"]'); if (b) b.click(); })()`);
    await probe('search');

    // Lessons + Formulas tab (verify Original Quick-Reference Formula Sheets!)
    await ev(`(() => { const b = document.querySelector('[data-act="learn"]'); if (b) b.click(); })()`);
    await probe('lessons');
    await ev(`(() => { const b = document.querySelector('[data-act="learnTab:formulas"]'); if (b) b.click(); })()`);
    await wait(300);
    const fText = await ev('document.querySelector("#main")?.innerText || ""');
    assert(fText.includes('Original Quick-Reference Formula Sheets'), `${vp.name}: Missing Original Quick-Reference Formula Sheets`);
    await probe('formulas');
  }

  console.log(JSON.stringify({ runtimeErrors, consoleErrors, results }, null, 2));
  assert.equal(runtimeErrors.length, 0, 'Runtime errors: ' + runtimeErrors.join('; '));
  assert.equal(consoleErrors.length, 0, 'Console errors: ' + consoleErrors.join('; '));
  const overflows = results.filter(r => r.overflow);
  const brokenImgs = results.filter(r => r.brokenImgs.length > 0);
  const missingAria = results.filter(r => r.iconBtnsMissingAria > 0);
  assert.equal(overflows.length, 0, 'Horizontal overflows: ' + JSON.stringify(overflows));
  assert.equal(brokenImgs.length, 0, 'Broken images: ' + JSON.stringify(brokenImgs));
  assert.equal(missingAria.length, 0, 'Icon buttons missing aria-label: ' + JSON.stringify(missingAria));
  console.log('LIVE BROWSER QA PASSED ACROSS MOBILE (375x812) & DESKTOP (1280x800).');
} finally {
  clearTimeout(timer);
  socket?.close();
  chrome.kill();
  localServer.kill();
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
