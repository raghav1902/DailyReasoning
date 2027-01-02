/* Runs every program that the pseudocode generator can show, line by line, and compares the printed value with the marked answer.
 * The programs are read from the text the learner sees, so a wrong line on screen fails here too. */
import assert from 'node:assert/strict';
import {PSEUDO} from './dist/pseudo-generators.js';
import {seededRandom, tools} from './dist/gen-tools.js';
import {generateQuestion} from './dist/exam-generators.js';

// Turns the shown notation into JavaScript, by indentation.
function run(text) {
  const lines = text.replace(/^CODE\n/, '').split('\n').filter(l => l.trim());
  const ex = s => s.replace(/"[^"]*"|\bmod\b|\bdiv\b|\bAND\b|\bOR\b|\bXOR\b/g, w => ({mod: '%', div: '\\', AND: '&', OR: '|', XOR: '^'})[w] || w)
    .replace(/([A-Za-z_]\w*|\d+)\s*\\\s*([A-Za-z_]\w*|\d+)/g, 'Math.floor($1/$2)');
  const out = [], open = [];
  const body = ['let out=[];'], names = new Set();
  for (const line of lines) for (const m of line.matchAll(/^\s*([a-z])\s*=/g)) names.add(m[1]);
  for (const line of lines) for (const m of line.matchAll(/for ([a-z]) =/g)) names.add(m[1]);
  for (const line of lines) {
    const depth = line.match(/^ */)[0].length / 4, t = line.trim();
    while (open.length > depth) { open.pop(); body.push('}'); }
    let m;
    if ((m = t.match(/^function (\w)\((\w)\)$/))) { body.push(`function ${m[1]}(${m[2]}){`); open.push(1); }
    else if ((m = t.match(/^for (\w) = (\S+) to (\S+)$/))) { body.push(`for(${m[1]}=${ex(m[2])};${m[1]}<=${ex(m[3])};${m[1]}++){`); open.push(1); }
    else if ((m = t.match(/^while (.+)$/))) { body.push(`while(${ex(m[1])}){`); open.push(1); }
    else if ((m = t.match(/^if (.+)$/))) { body.push(`if(${ex(m[1])}){`); open.push(1); }
    else if ((m = t.match(/^else if (.+)$/))) { body.push(`else if(${ex(m[1])}){`); open.push(1); }
    else if (t === 'else') { body.push('else{'); open.push(1); }
    else if (t === 'break' || t === 'continue') body.push(t + ';');
    else if ((m = t.match(/^return (.+)$/))) body.push(`return ${ex(m[1])};`);
    else if ((m = t.match(/^swap (.+), (.+)$/))) body.push(`[${m[1]},${m[2]}]=[${m[2]},${m[1]}];`);
    else if ((m = t.match(/^push (.+)$/))) body.push(`s.push(${m[1]});`);
    else if (t === 'pop') body.push('s.pop();');
    else if ((m = t.match(/^(\w) = pop$/))) body.push(`${m[1]}=s.pop();`);
    else if ((m = t.match(/^(\w) = empty stack$/))) body.push(`${m[1]}=[];`);
    else if ((m = t.match(/^print (.+?)(?:\s{2,}\(.*\))?$/))) body.push(`out.push([${ex(m[1])}]);`);
    else if ((m = t.match(/^(\w) = (.+)$/))) body.push(`${m[1]}=${ex(m[2])};`);
    else throw new Error('Line not understood: ' + t);
  }
  open.forEach(() => body.push('}'));
  body.splice(1, 0, names.size ? 'let ' + [...names].join(',') + ';' : '');
  body.push('return out;');
  return new Function(body.join('\n'))().map(row => row.map(v => Array.isArray(v) ? '[' + v.join(', ') + ']' : String(v)).join(', ')).join('\n');
}

let made = 0;
for (const [i, [level, make]] of PSEUDO.pseudo.entries()) {
  let ok = 0;
  for (let seed = 1; seed <= 400; seed++) {
    const q = make(tools(seededRandom(seed * 31 + i), .5));
    if (!q) continue;
    const label = `pseudo ${i} seed ${seed}\n${q.passage}`;
    assert.equal(run(q.passage), String(q.a), label);
    // generateQuestion drops repeated wrong options and asks again when fewer than three are left.
    const options = [...new Set([q.a, ...q.w].map(String))];
    if (options.length < 4) continue;
    assert(q.e.length > 20 && q.topic && [0, 1, 2].includes(level), label);
    assert(q.passage.split('\n').every(l => l.length <= 44), label + '\na line is too long for a phone');
    ok++; made++;
  }
  assert(ok > 100, `pseudo ${i} gave only ${ok} questions`);
}
console.log(`Pseudocode: ${PSEUDO.pseudo.length} program shapes, ${made} programs run, every answer right.`);
