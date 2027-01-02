/* The language on screen. English is the default and costs nothing: the Hindi files load only after a learner chooses Hindi.
 *
 * The app is written in English. In Hindi, every piece of text that reaches the page is looked up here:
 *   1. as a whole sentence in the word lists (hi/*.js);
 *   2. as a pattern: 'Question {0} of {1}' -> '{1} में से प्रश्न {0}'. The parts in braces are looked up too. {#} takes only a number. In a pattern with a {#}, the Hindi calls every part by its place: {0}, {1}.
 * Anything not found stays in English, so a missing line never breaks a page. hindi-test.mjs lists what is missing.
 * Text inside translate="no" is left alone: English-language questions, names and word puzzles. */
const KEY = 'mindfinity.lang';
export const LANGUAGES = [['en', 'English'], ['hi', 'हिन्दी']];

const read = () => { try { return globalThis.localStorage?.getItem(KEY) === 'hi' ? 'hi' : 'en'; } catch { return 'en'; } };
let lang = read();
export const language = () => lang;
export const isHindi = () => lang === 'hi';
/* Saves the choice. The page is loaded again by the caller, so every screen starts in the new language. */
export function setLanguage(next) {
  const value = next === 'hi' ? 'hi' : 'en';
  try { globalThis.localStorage?.setItem(KEY, value); } catch {}
  return value !== lang;
}

const exact = new Map(), starts = new Map(), ends = new Map(), loose = [], memo = new Map();
export const missing = new Set();
let taught = 0;
/* The longest pattern first. The newest of two equal ones wins, so hi/extra.js can correct the other files. */
const best = (a, b) => b.weight - a.weight || a.holes - b.holes || b.age - a.age;
const norm = s => s.replace(/\s+/g, ' ').trim();
// A word of two letters, or a length in metres ('15 m²').
const WORDS = /[A-Za-z]{2,}|\d m(?![A-Za-z])/, HOLES = /\{(?:#|\d+)\}/g;
const safe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* There are thousands of patterns and a screen needs a few, so teaching only files a pattern; `compile` reads it when it is first tried. */
export function teach(en, hi) {
  if (!en || !hi) return;
  const key = norm(en), holes = key.includes('{') ? [...key.matchAll(HOLES)] : [];
  if (!holes.length) { exact.set(key, hi); return; }
  const last = holes.at(-1), head = key.slice(0, holes[0].index), tail = key.slice(last.index + last[0].length);
  const rule = {key, hi, head, tail, holes: holes.length, weight: key.length - holes.reduce((n, m) => n + m[0].length, 0), age: taught++, re: null};
  if (!rule.weight) return;
  const shelf = head.length > 2 ? [starts, head.slice(0, 3)] : tail.length > 2 ? [ends, tail.slice(-3)] : null;
  if (!shelf) loose.push(rule); else if (shelf[0].has(shelf[1])) shelf[0].get(shelf[1]).push(rule); else shelf[0].set(shelf[1], [rule]);
}
function compile(rule) {
  let {key, hi} = rule;
  // Two holes side by side in both languages are one piece of text, so they are read as one ('60 min · 4 sections').
  for (let m; (m = [...key.matchAll(/\{\d+\}(?=(\{\d+\}))/g)].find(m => hi.split(m[0] + m[1]).length === 2 && hi.split(m[1]).length === 2 && key.split(m[1]).length === 2));) { key = key.replace(m[0] + m[1], m[1]); hi = hi.replace(m[0] + m[1], m[1]); }
  const parts = key.split(/\{(#|\d+)\}/), names = [], quoted = new Set(), end = parts.length - 2;
  let src = '^';
  // A hole may be empty only as an English ending ('lesson{1}'), next to another hole, or at the end. A number is never split between two holes.
  parts.forEach((p, i) => {
    if (i % 2 === 0) { src += safe(p); return; }
    const before = parts[i - 1], after = parts[i + 1], spare = /[A-Za-z]$/.test(before) || (i > 1 && !before) || (i === end && /^[.?!]?$/.test(after)) || /^[xyn](?![a-z])/.test(after);
    if (/[“"]$/.test(before) && /^[”"]/.test(after)) quoted.add(names.length);
    names.push(p);
    src += p === '#' ? '([₹−+-]?\\d[\\d,.]*(?:/\\d+)?)' : !after && i < end ? '([₹−+-]?\\d[\\d,]*(?![\\d,])|.+?)' : spare ? '(.*?)' : '(.+?)';
  });
  return Object.assign(rule, {hi, names, quoted, byPlace: names.includes('#'), re: new RegExp(src + '$', 's')});
}
export const teachAll = list => { for (const [en, hi] of list) teach(en, hi); };

const MONTHS = {January: 'जनवरी', February: 'फ़रवरी', March: 'मार्च', April: 'अप्रैल', May: 'मई', June: 'जून', July: 'जुलाई', August: 'अगस्त', September: 'सितंबर', October: 'अक्टूबर', November: 'नवंबर', December: 'दिसंबर'};
const WEEK = {Sunday: 'रविवार', Monday: 'सोमवार', Tuesday: 'मंगलवार', Wednesday: 'बुधवार', Thursday: 'गुरुवार', Friday: 'शुक्रवार', Saturday: 'शनिवार'};
const SHORT = {...Object.fromEntries(Object.entries(MONTHS).map(([k, v]) => [k.slice(0, 3), v])), Sept: 'सितंबर', Sun: 'रवि', Mon: 'सोम', Tue: 'मंगल', Wed: 'बुध', Thu: 'गुरु', Fri: 'शुक्र', Sat: 'शनि', am: 'सुबह', pm: 'शाम'};
const DATE = {...SHORT, ...MONTHS, ...WEEK}, DATE_WORD = /[A-Za-z]+/g;
/* A date or a day on its own: '5 January', 'Mon, 3 Feb'. */
function dateText(s) {
  const words = s.match(DATE_WORD);
  return words && words.every(w => DATE[w]) && !/[?!]/.test(s) ? s.replace(DATE_WORD, w => DATE[w]) : null;
}

/* English letters left in a text. Capitals alone (SSC, HCF), single letters (x, A), units and a name on its own (Aarav Shah) do not count. */
const SIGNS = /^(km|cm|mm|kg|mg|ml|mL|dm|kmph|sin|cos|tan|cot|sec|cosec|log|mod|div|nPr|nCr|ax|bx|cx)$/;
const leftover = s => /^[A-Z][a-z]+( [A-Z][a-z]+)?$/.test(s) ? 0 : (s.replace(/“[^”]*”/g, '').match(/[A-Za-z]*[a-z][A-Za-z]+/g) || []).filter(w => !SIGNS.test(w)).join('').length;
/* The Hindi for a text, or null. A half-translated sentence reads worse than an English one, so a rule is used only when its parts
 * are known in Hindi too, or are a name. */
function find(text, depth = 0) {
  const key = norm(text);
  if (exact.has(key)) return exact.get(key);
  if (depth) for (const other of [key[0].toUpperCase() + key.slice(1), key[0].toLowerCase() + key.slice(1)]) if (exact.has(other)) return exact.get(other);
  if (memo.has(key)) return memo.get(key);
  let out = null;
  const fits = rule => key.length >= rule.weight && key.startsWith(rule.head) && key.endsWith(rule.tail);
  for (const rule of [...(starts.get(key.slice(0, 3)) || []).filter(fits), ...(ends.get(key.slice(-3)) || []).filter(fits), ...loose.filter(fits)].sort(best)) {
    const m = (rule.re ? rule : compile(rule)).re.exec(key);
    if (!m) continue;
    const got = new Map(rule.names.flatMap((n, i) => { const v = part(m[i + 1], depth); return rule.byPlace ? [[String(i), v], ...(n === '#' ? [['#', v]] : [])] : [[n, v]]; })), made = rule.hi.replace(/\{(#|\d+)\}/g, (all, n) => got.get(n) ?? '').replace(/ {2,}/g, ' ');
    // Words in quotation marks, such as those of a code puzzle, may stay in English.
    if (!rule.names.some((n, i) => !rule.quoted.has(i) && leftover(got.get(rule.byPlace ? String(i) : n)))) { out = made; break; }
  }
  // '1 hour' uses the pattern written for '{0} hours'.
  const many = out === null ? key.replace(/(?<![\d.,/])1 (day|hour|minute|second|week|month|year|mark|book|student|question)\b/g, '1 $1s') : key;
  if (many !== key) out = find(many, depth);
  out ??= dateText(key);
  if (memo.size > 6000) memo.clear();
  memo.set(key, out);
  return out;
}
const JOIN = {' and ': ' और ', ' or ': ' या ', ', and ': ' और ', ', or ': ' या '};
/* Several sentences, each in Hindi, or null. The longest run that has its own Hindi is taken first. */
function sentences(lines, depth) {
  const all = [];
  for (let i = 0, n; i < lines.length; i += n) {
    let made = null;
    for (n = lines.length - i; n > 1 && made === null; n -= made === null) made = n < lines.length ? find(lines.slice(i, i + n).join(' '), depth + 1) : null;
    if ((made ??= find(lines[i], depth + 1)) === null && leftover(made = part(lines[i], depth + 1))) return null;
    all.push(made);
  }
  return all.join(' ');
}
/* A part of a sentence: a word, a smaller sentence, or a list such as '4, 6 and 8'. */
function part(text, depth) {
  if (!WORDS.test(text) || depth > 4) return text;
  const whole = find(text, depth + 1);
  if (whole !== null) return whole;
  const end = /^(.*?)([.,;:!?]+)$/s.exec(text);
  if (end) { const inner = find(end[1], depth + 1); if (inner !== null) return inner + end[2].replace('.', '।'); }
  // A hint made of several sentences: in Hindi only when every sentence is.
  const lines = text.split(/(?<=[.?!]) (?=[A-Z0-9“(])/);
  if (lines.length > 1) { const all = sentences(lines, depth); if (all || !/ · |\n/.test(text)) return all ?? text; }
  // Facts set side by side can be in two languages; a list inside a sentence cannot.
  const rows = text.split(/( · |\n)/);
  if (rows.length > 1) return rows.map((b, i) => i % 2 ? b : part(b, depth + 1)).join('');
  // 'Surat 75' or 'Maths (80, 160)': a name with its numbers.
  const label = /^(\D*[A-Za-z]\D*?)( [₹\d][\d,.%]*| \([\d, ]+\))$/.exec(text);
  if (label) { const name = find(label[1], depth + 1); if (name !== null) return name + label[2]; }
  const bits = text.split(text.includes('; ') ? /(; )/ : /, (?!and |or )/.test(text) ? /(, and |, or |, )/ : /(,? and |,? or )/);
  if (bits.length < 2) return text;
  const made = bits.map((b, i) => i % 2 ? JOIN[b] ?? b : part(b, depth + 1)).join('');
  return leftover(made) ? text : made;
}

/* Text for the learner in the chosen language. */
export function tr(text) {
  if (lang === 'en' || typeof text !== 'string' || !WORDS.test(text)) return text;
  const found = find(text);
  if (found !== null) return text.match(/^\s*/)[0] + found + text.match(/\s*$/)[0];
  const made = part(text, 0);
  if (made === text || WORDS.test(made.replace(/[A-Z]{2,}|[a-z]?[A-Z]\w*/g, ''))) missing.add(norm(text));
  return made;
}

const LEAVE = '[translate="no"],.brandWordmark,script,style', KEEP = LEAVE + ',textarea';
const ATTRS = ['aria-label', 'placeholder', 'title', 'alt'];
let written = new WeakMap();
function word(node) {
  const now = node.nodeValue;
  if (!now || written.get(node) === now || !WORDS.test(now) || node.parentElement?.closest(KEEP)) return;
  const next = tr(now);
  written.set(node, next);
  if (next !== now) node.nodeValue = next;
}
function labels(el) {
  if (el.closest?.(LEAVE)) return;
  for (const name of ATTRS) { const now = el.getAttribute?.(name); if (now && WORDS.test(now)) { const next = tr(now); if (next !== now) el.setAttribute(name, next); } }
}
export function translateTree(root) {
  if (root.nodeType === 3) return word(root);
  if (root.nodeType !== 1) return;
  labels(root);
  root.querySelectorAll('[aria-label],[placeholder],[title],[alt]').forEach(labels);
  const walk = document.createTreeWalker(root, 4);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) word(n);
}
/* Goes over the page once more after new words were taught. */
export function retranslate() {
  memo.clear(); written = new WeakMap();
  if (typeof document !== 'undefined' && document.body && typeof MutationObserver !== 'undefined') translateTree(document.body);
}
/* Mutation callbacks run before the screen is painted, so English never flashes. */
function watch() {
  new MutationObserver(list => {
    for (const m of list) {
      if (m.type === 'childList') m.addedNodes.forEach(translateTree);
      else if (m.type === 'characterData') word(m.target);
      else labels(m.target);
    }
  }).observe(document.documentElement, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS});
  translateTree(document.body);
}

/* app.js waits for this before it draws the first page. Without the files (an old cache, no network) the app carries on in English. */
export async function loadLanguage(next = lang) {
  lang = next;
  if (lang !== 'hi') return false;
  try {
    const packs = await import('./hi/index.js');
    packs.default.forEach(teachAll);
  } catch { lang = 'en'; return false; }
  if (typeof document !== 'undefined' && typeof MutationObserver !== 'undefined') { document.documentElement.lang = 'hi'; watch(); }
  return true;
}
