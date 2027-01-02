/* Runs every check at once and reports all failures, where `npm test` stops at the first.

   node .agents/skills/app-testing/scripts/run-tests.mjs               everything, without the browser
   node .agents/skills/app-testing/scripts/run-tests.mjs offline noti  only the files whose names contain these
   node .agents/skills/app-testing/scripts/run-tests.mjs --browser     browser-test.mjs too (needs Chrome, about a minute)
   --in folder  runs the files of another copy of the project, to compare with and without an edit

   The list is read from `npm test` in package.json, plus any *-test.mjs beside it that was not added there. */
import {spawn} from 'node:child_process';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {availableParallelism} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const args = process.argv.slice(2), at = args.indexOf('--in');
const root = at >= 0 ? path.resolve(args.splice(at, 2)[1] || '.') : fileURLToPath(new URL('../../../../', import.meta.url));
const browser = args.includes('--browser'), only = args.filter(a => !a.startsWith('--'));
const inSuite = [...JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')).scripts.test.matchAll(/node (\S+\.mjs)/g)].map(m => m[1]);
const beside = readdirSync(root).filter(f => f.endsWith('-test.mjs') && f !== 'browser-test.mjs' && !inSuite.includes(f));
const files = [...inSuite, ...beside, ...(browser ? ['browser-test.mjs'] : [])].filter(f => existsSync(path.join(root, f)) && (!only.length || only.some(o => f.includes(o))));
if (!files.length) { console.error('No test file matches ' + only.join(', ')); process.exit(1); }

const run = file => new Promise(done => {
  const start = Date.now(), child = spawn(process.execPath, [file], {cwd: root, windowsHide: true}); let log = '';
  child.stdout.on('data', d => { log += d; }); child.stderr.on('data', d => { log += d; });
  const timer = setTimeout(() => { log += '\nStopped after 2 minutes'; child.kill(); }, 120000);
  child.on('close', code => { clearTimeout(timer); done({file, code, seconds: ((Date.now() - start) / 1000).toFixed(1), log}); });
});
/* The line that says what went wrong, and where in the test it was. */
const reason = (log, file) => {
  const lines = log.split(/\r?\n/), name = path.basename(file);
  const wrong = lines.filter(l => /^FAIL |^\w*Error\b.*:|Stopped after|checks failed|timed out/i.test(l)).slice(0, 6);
  // Two places: where the check is, and who called it when the check is in a helper.
  const where = [...new Set([...log.matchAll(new RegExp(name.replace('.', '\\.') + ':(\\d+)', 'g'))].map(m => +m[1]))].slice(0, 2), code = readFileSync(path.join(root, file), 'utf8').split('\n');
  return [...(wrong.length ? wrong : lines.filter(l => l.trim()).slice(-3)), ...where.map(n => `${name}:${n}  ${code[n - 1]?.trim() || ''}`)].map(l => '       ' + l.trim().slice(0, 220)).join('\n');
};
const queue = [...files], results = [];
await Promise.all(Array.from({length: Math.max(2, Math.min(5, availableParallelism() >> 1))}, async () => {
  while (queue.length) { const r = await run(queue.shift()); results.push(r); console.log(r.code === 0 ? `ok   ${r.file} (${r.seconds} s)` : `FAIL ${r.file} (${r.seconds} s)\n${reason(r.log, r.file)}`); }
}));
const failed = results.filter(r => r.code !== 0);
console.log(failed.length ? `\n${failed.length} of ${files.length} failed: ${failed.map(r => r.file).join(', ')}` : `\nAll ${files.length} passed.`);
if (beside.length && !only.length) console.log('Not in `npm test` yet: ' + beside.join(', '));
process.exit(failed.length ? 1 : 0);
