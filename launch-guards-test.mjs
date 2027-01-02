/* What keeps the app light and able to start. Each rule here stands for a fault that was found before the first release. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const dist = new URL('./dist/', import.meta.url), read = f => fs.readFileSync(new URL(f, dist), 'utf8');

/* Every module that is read before the first screen, from app.js down. */
const first = new Map(), queue = ['app.js'];
while (queue.length) {
  const file = queue.pop();
  if (first.has(file)) continue;
  const code = read(file); // A module that does not exist stops here.
  first.set(file, Buffer.byteLength(code));
  for (const m of code.matchAll(/(?:^|[;\n])\s*(?:import|export)\s*(?:[^'"();]*?from\s*)?['"](\.[^'"]+)['"]/g)) queue.push(path.posix.join(path.posix.dirname(file), m[1]));
}

// 1. Weight. A cheap phone reads all of this before it can show anything.
{
  const kb = Math.round([...first.values()].reduce((a, b) => a + b, 0) / 1024), LIMIT = 2750;
  const largest = [...first].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([f, n]) => `${f} ${Math.round(n / 1024)} KB`).join(', ');
  assert.ok(kb <= LIMIT, `The app reads ${kb} KB before its first screen, over the limit of ${LIMIT}. Load what Home does not need with import() when it is opened. Largest: ${largest}`);
  assert.ok(![...first.keys()].some(f => f.startsWith('hi/')), 'Hindi loads only for a learner who chose it');
  console.log(`Before the first screen: ${first.size} modules, ${kb} KB of at most ${LIMIT}.`);
}

// 2. Offline. The first list is taken whole or not at all, so everything needed at the start belongs in it.
{
  const sw = read('sw.js'), list = name => [...sw.match(new RegExp(name + ' = \\[([\\s\\S]*?)\\];'))[1].matchAll(/'\.\/([^']*)'/g)].map(m => m[1]);
  const core = list('CORE_ASSETS'), later = list('DEFERRED_ASSETS');
  assert.deepEqual([...first.keys()].filter(f => !core.includes(f)), [], 'app.js needs these to start, so they belong in CORE_ASSETS of sw.js');
  assert.deepEqual(core.filter(f => later.includes(f)), [], 'in both lists of sw.js');
  for (const f of [...core, ...later].filter(Boolean)) assert.ok(fs.existsSync(new URL(f, dist)), f + ' is in sw.js and not in dist/');
}

// 3. Speed. These two held a cheap phone for most of a second at every start.
{
  const made = []; const Real = Intl.NumberFormat, slow = Number.prototype.toLocaleString; let calls = 0;
  Intl.NumberFormat = function (...a) { made.push(a); return new Real(...a); };
  Number.prototype.toLocaleString = function (...a) { calls++; return slow.apply(this, a); };
  await import('./dist/aptitude.js');
  Intl.NumberFormat = Real; Number.prototype.toLocaleString = slow;
  assert.ok(calls < 200, `${calls} numbers were written with toLocaleString() while the questions loaded. Each call makes a new formatter: use the shared one in gen-tools.js`);
  assert.ok(made.length < 30, `${made.length} number formatters were made while the questions loaded`);
}

// 4. Android ends the whole app when the page's process is lost, unless the app says that it has dealt with it.
{
  const activity = fs.readFileSync(new URL('./android/app/src/main/java/com/mrapps/mindfinity/MainActivity.java', import.meta.url), 'utf8');
  assert.match(activity, /onCreate[\s\S]*surviveLostPage\(\);[\s\S]*onRenderProcessGone[\s\S]*recreate\(\);[\s\S]*return true;/, 'MainActivity must open the page again when Android ends its process');
}

// 5. Every button that is drawn does something.
{
  const app = read('app.js'), from = app.indexOf('function action(action)'), body = app.slice(from, app.indexOf('const tapSound', from));
  assert.ok(from > 0 && body.length > 10000, 'action() was not found in app.js: update this check');
  const handled = new Set([...body.matchAll(/case '(\w+)'/g)].map(m => m[1])), drawn = new Map();
  for (const file of [...first.keys(), 'index.html']) for (const m of read(file).matchAll(/data-act="([a-zA-Z]\w+)|\b(?:btn|action)\('([a-zA-Z]\w+)/g)) drawn.set(m[1] || m[2], file);
  assert.deepEqual([...drawn].filter(([act]) => !handled.has(act) && !body.includes("'" + act + "'")), [], 'these buttons have no case in action()');
}

// 6. No name is used that was never declared or imported. Such a line works until the day a learner reaches it.
{
  let compiler = '';
  try { compiler = createRequire(import.meta.url).resolve('typescript/lib/tsc.js'); } catch { console.log('Skipped the check of names: run npm ci first.'); }
  if (compiler) {
    const dir = fs.mkdtempSync(path.join(tmpdir(), 'dr-names-')), file = path.join(dir, 'tsconfig.json');
    fs.writeFileSync(file, JSON.stringify({compilerOptions: {allowJs: true, checkJs: true, noEmit: true, target: 'esnext', module: 'esnext', moduleResolution: 'node', lib: ['esnext', 'dom', 'dom.iterable'], skipLibCheck: true, types: [], typeRoots: [dir]}, files: ['app.js', 'boot.js'].map(f => fileURLToPath(new URL(f, dist)))}));
    const {stdout} = spawnSync(process.execPath, [compiler, '-p', file], {encoding: 'utf8', maxBuffer: 1e8});
    fs.rmSync(dir, {recursive: true, force: true});
    assert.ok(stdout.includes('error TS'), 'the compiler said nothing at all, so it did not read the files: ' + stdout.slice(0, 200));
    // In every browser the app supports, but newer than this compiler.
    const known = /'(structuredClone|requestIdleCallback|cancelIdleCallback)'/;
    const wrong = stdout.split(/\r?\n/).filter(l => /error TS(2304|2305|2307|2448|2552|2588|1\d{3}):/.test(l) && !known.test(l)).map(l => l.replace(/^.*dist[\\/]/, ''));
    assert.deepEqual(wrong, [], 'names that do not exist');
  }
}

// 7. A level number that does not exist, in a damaged save, is passed over.
{
  const {analyzeDna} = await import('./dist/dna.js'), save = stars => ({book: 'campus', books: {puzzles: {stars, clean: {}, last: 1}}, dna: {skills: {}, history: []}, aptitude: {}});
  assert.equal(JSON.stringify(analyzeDna(save({1: 3, 0: 2, 17600: 3, x: 1}))), JSON.stringify(analyzeDna(save({1: 3}))));
}
console.log('Launch guards passed: weight, offline list, speed at the start, low memory, buttons and names.');
