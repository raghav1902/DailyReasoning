// Hindi: every pattern is well formed, numbers survive, and the main screens and maths have Hindi text.
import assert from 'node:assert/strict';
globalThis.localStorage = {getItem: key => key === 'mindfinity.lang' ? 'hi' : null, setItem() {}};
const {language, loadLanguage, tr} = await import('./dist/i18n.js');
assert.equal(language(), 'hi'); assert.equal(await loadLanguage(), true);
const packs = (await import('./dist/hi/index.js')).default;

// 1. The tables: Hindi on the right, and every hole of the Hindi exists in the English.
const problems = [];
let pairs = 0;
for (const pack of packs) for (const [en, hi] of pack) {
  pairs++;
  if (typeof en !== 'string' || typeof hi !== 'string' || !en.trim() || !hi.trim()) { problems.push('empty: ' + en); continue; }
  const holes = [...en.matchAll(/\{(#|\d+)\}/g)], names = new Set(en.includes('{#}') ? ['#', ...holes.map((_, i) => String(i))] : holes.map(m => m[1]));
  for (const m of hi.matchAll(/\{(#|\d+)\}/g)) if (!names.has(m[1])) problems.push('unknown hole ' + m[0] + ': ' + en.slice(0, 90));
  if (/undefined|\[object|NaN/.test(hi)) problems.push('broken: ' + en.slice(0, 90));
}
assert.deepEqual(problems.slice(0, 10), []);
assert(pairs > 9000, 'Only ' + pairs + ' texts');

// 2. Texts that went wrong before.
const same = {
  '0 of 3 done': '3 में से 0 पूरे', '12 of 40 lessons done': '40 में से 12 पाठ पूरे', '100 questions · 60 min · 4 sections': '100 प्रश्न · 60 मिनट · 4 खंड', 'Question 12 of 100': '100 में से प्रश्न 12',
  'Step 1 of 3': '3 में से चरण 1', '7 days': '7 दिन', '1 mistake': '1 ग़लती', 'Mon, 3 January': 'सोम, 3 जनवरी', 'SSC': 'SSC', '42': '42', '': ''
};
for (const [en, hi] of Object.entries(same)) assert.equal(tr(en), hi, en);
// A reminder puts the question and its options in one text, on lines of their own.
assert(!/[a-z]{3}/.test(tr('₹22,000 is left in an account that adds 20% compound interest every year. How much interest has it earned after 2 years?\nA) ₹9,680   B) ₹8,800   C) ₹4,400   D) ₹9,240')));
assert.equal(tr(tr('Start the test')), tr('Start the test'), 'Hindi text must stay as it is');

// 3. Maths, reasoning and awareness questions: no number is lost, and nearly all are in Hindi.
const {GENERATORS, generateQuestion} = await import('./dist/exam-generators.js');
const {ENGLISH_SKILLS, isEnglish, makeQuestion} = await import('./dist/question-supply.js');
const {SCHOOL} = await import('./dist/school-generators.js');
const {loadFacts, GA} = await import('./dist/fact-banks.js'), {factIndex, factQuestion} = await import('./dist/fact-quiz.js');
await loadFacts();
const numbers = s => new Set((String(s).match(/\d[\d,]*(?:\.\d+)?/g) || []).map(x => x.replace(/,+$/, '')));
// Hindi may say 'all four sides' in words, so a single digit can go; nothing may be new, and no larger number may go.
const changed = (en, hi) => { const a = numbers(en), b = numbers(hi); return [...b].some(x => !a.has(x) && x.length > 1) || [...a].some(x => x.length > 1 && !b.has(x)); };
// English words that are left. Units, codes in capitals, letters of algebra the quoted words of a code puzzle and lines of code do not count.
const UNITS = /^(km|cm|mm|kg|mg|ml|mL|kmph|min|sin|cos|tan|cot|sec|cosec|log|mod|div|hr)$/;
const english = s => (s.replace(/[“"][^”"]*[”"]|\w+ = [^;]+;.*/gs, '').match(/[A-Za-z]*[a-z][A-Za-z]+/g) || []).filter(w => !UNITS.test(w)).join('').length > 5;
const tally = {}, lost = [];
const look = (kind, text) => {
  if (!/[a-z]{3}/.test(text || '')) return;
  const hi = tr(text), t = tally[kind] ??= {all: 0, left: 0, sample: []};
  t.all++;
  if (english(hi)) { t.left++; if (t.sample.length < 4) t.sample.push(text.slice(0, 110)); }
  else if (changed(text, hi)) lost.push(text.slice(0, 120) + ' → ' + hi.slice(0, 120));
};
for (const [skill, list] of Object.entries(GENERATORS)) if (!ENGLISH_SKILLS.includes(skill) && skill !== 'pseudo') for (let i = 0; i < list.length * 12; i++) {
  const q = generateQuestion(skill, i * 2654435761 % 4294967296, i % 11 / 10, true);
  if (q) { look('exam questions', q.q); look('exam solutions', q.explain); }
}
for (const [id, makers] of Object.entries(SCHOOL)) for (const [m, maker] of makers.entries()) for (let i = 0; i < 6; i++) {
  const q = makeQuestion(maker, i * 7919 + m, i % 3);
  if (q && !isEnglish(q) && !/verbal|english/.test(id)) { look('school questions', q.q); look('school solutions', q.explain); }
}
for (const x of factIndex(GA)) { const q = factQuestion(GA, x, 5); look('awareness questions', q.q); look('awareness solutions', q.explain); q.choices.forEach(c => look('awareness options', c)); }
// 4. Every kind of puzzle: its rules, its clue and each step of its hint. English words of the word puzzles may stay.
const {mechanics, fresh} = await import('./dist/engine.js'), {newBoard, nextHole} = await import('./dist/controller.js'), {nextIndex, ruleText, stepHintText} = await import('./dist/rules.js');
const seen = new Set();
const {exampleFigure, roundFacts} = await import('./dist/guide.js'), guideLeft = new Set();
const ENTITIES = {amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", '#039': "'"}, lines = html => html.replace(/<[^>]+>/g, '\n').replace(/&(#?\w+);/g, (all, name) => ENTITIES[name] ?? all).split('\n').map(s => s.trim()).filter(s => /[a-z]{3}/.test(s));
const puzzleText = (p, text) => { if (!text || seen.has(text)) return; seen.add(text); assert(!/undefined|NaN|could be  /.test(text), p.title + ': ' + text); look('puzzle texts', text.replace(/Place [A-Z][a-z]+ here\.$/, '')); };
for (const [world, types] of mechanics.entries()) for (const type of types.keys()) for (const level of [1, 2, 3]) {
  const p = fresh(world, type, level, 'hindi' + level);
  if (!p) continue;
  const b = newBoard(p);
  // The guide of a puzzle: what its picture shows, and its tries, stars and hints.
  const round = more => roundFacts({puzzle: p, board: b, errors: 0, ...more}, {maxTries: 3, hints: 1, notes: true});
  for (const text of lines([exampleFigure(p).replace(/.*<figcaption>/s, ''), round({mode: 'adventure'}), round({mode: 'practice'}), round({mode: 'adventure', inRun: true})].join('\n'))) if (/[a-z]{3,}.*[a-z]{3,}/.test(tr(text).replace(/“[^”]*”/g, ''))) guideLeft.add(p.title + ': ' + text);
  for (const text of [p.title, p.objective, p.clue, ...ruleText({puzzle: p, board: b, mode: 'campaign', hints: 0, errors: 0})]) puzzleText(p, text);
  for (let step = 0; step < 6; step++) {
    for (const stage of [1, 2, 3]) { const i = nextIndex(p, b); if (Number.isInteger(i) && i >= 0) puzzleText(p, stepHintText(p, b, i, stage)); }
    const hole = p.kind === 'fill' ? nextHole(p, b) : -1;
    if (hole < 0) break;
    b.filled[hole] = p.answer[hole];
  }
}
assert.deepEqual([...guideLeft], [], 'the guide of a puzzle is partly in English');
for (const text of ['You get 1 hint every day. A new one comes tomorrow.', 'You get 5 hints every day. New ones come tomorrow.', ...['', '1 finished level and ', '14 finished levels and '].map(x => `This deletes ${x}all stars, notes and settings from this device. You cannot undo it.`)]) {
  const hi = tr(text); assert(!/[a-z]{3}/.test(hi) && !/[\u0900-\u097f]स्टार/.test(hi) && !changed(text, hi), text + ' → ' + hi);
}
// 5. Levels: the options of one question are all in Hindi or all in English.
const {questionLevel} = await import('./dist/world-data.js'), mixed = [];
let levels = 0;
for (const [schoolClass, age] of [['3', 8], ['5', 10], ['8', 13], ['10', 15], ['', 21]]) for (let id = 1; id < 6000; id += 41) {
  const p = questionLevel(id, {player: {schoolClass, age, prepGoal: schoolClass ? '' : 'competitive', prepTrack: schoolClass ? '' : 'government'}, asked: []})?.puzzle;
  if (!p || p.english) continue;
  levels++;
  const said = p.optionText.map(t => tr(String(t)));
  if (said.some(t => /[\u0900-\u097f]/.test(t)) && said.some(t => !/[\u0900-\u097f]/.test(t) && /[a-z]{3}/.test(t))) mixed.push(schoolClass + ' ' + id + ': ' + said.join(' | '));
}
assert(levels > 150, 'Only ' + levels + ' levels');
assert.deepEqual(mixed.slice(0, 8), [], mixed.length + ' levels mix two languages');
const share = Object.entries(tally).map(([k, t]) => [k, t.left / t.all, t]);
if (process.argv.includes('--show')) { for (const [k, r, t] of share) console.log(k, t.all, (r * 100).toFixed(1) + '% English', t.sample); console.log(lost.length, 'with other numbers', lost.slice(0, 20)); }
assert.deepEqual(share.filter(([k, r]) => r > (/awareness/.test(k) ? .005 : .03)).map(([k, r, t]) => k + ' ' + (r * 100).toFixed(1) + '% left in English: ' + t.sample.join(' | ')), []);
assert.deepEqual(lost.slice(0, 10), [], lost.length + ' texts lost or changed a number');
console.log(`Hindi: ${pairs} texts, ${Object.values(tally).reduce((n, t) => n + t.all, 0)} question texts checked.`);
