// Shared helpers for every question generator: seeded randomness, number formatting and answer options.
export function seededRandom(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const BOYS = ['Aarav','Rohan','Kabir','Arjun','Vikram','Nikhil','Imran','Rahul','Sameer','Dev'];
export const GIRLS = ['Diya','Isha','Meera','Sana','Priya','Kavya','Neha','Anjali','Pooja','Ritu'];
export const NAMES = ['Aarav','Diya','Rohan','Isha','Kabir','Meera','Arjun','Sana','Vikram','Priya','Nikhil','Kavya','Imran','Neha','Rahul','Anjali','Sameer','Pooja','Dev','Ritu'];
export const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
export const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return Math.abs(a); };
export const lcm = (a, b) => a * b / gcd(a, b);
export const round = (n, d = 2) => Math.round(n * 10 ** d) / 10 ** d;
/* toLocaleString() makes a new formatter on every call, which froze a cheap phone while the question banks loaded. One is kept for each style. */
const styles = new Map();
const indian = (n, least = 0, most = 3) => {
  const key = least * 32 + most;
  if (!styles.has(key)) styles.set(key, new Intl.NumberFormat('en-IN', {minimumFractionDigits: least, maximumFractionDigits: most}));
  return styles.get(key).format(n);
};
export const fmt = n => typeof n === 'number' ? (n < 0 ? '−' : '') + indian(Math.abs(round(n))) : String(n);
// Money shows two decimals or none: ₹1,947.50, never ₹1,947.5.
export const rs = n => '₹' + (typeof n === 'number' && !Number.isInteger(round(n)) ? (n < 0 ? '−' : '') + indian(Math.abs(n), 2, 2) : fmt(n));
export const frac = (a, b) => { const g = gcd(a, b) || 1; return b / g === 1 ? String(a / g) : a / g + '/' + b / g; };
export const mixed = (a, b) => { const whole = Math.floor(a / b), rest = a % b; return rest ? (whole ? whole + ' ' : '') + frac(rest, b) : String(whole); };
export const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
export const ord = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th','st','nd','rd'][n % 10] || 'th');
export const An = n => /^(8|11|18)(\d{3})*$|^8\d$/.test(String(n)) ? 'An' : 'A';
export const cap = s => s[0].toUpperCase() + s.slice(1);
/* '1x' is written x, and one day is not '1 days'. */
const neat = s => typeof s !== 'string' ? s : s.replace(/(?<![\d.,/])1([xyn])(?![a-z\d])/g, '$1').replace(/(?<![\d.,/])1 (day|hour|minute|second|week|month|year|mark|book|student|question)s\b/g, '1 $1');

// d runs from 0 (start of a section) to 1 (end), so later levels use larger or less friendly numbers.
export function tools(rand, d) {
  const int = (lo, hi) => lo + Math.floor(rand() * (hi - lo + 1));
  const pick = list => list[Math.floor(rand() * list.length)];
  const shuffle = list => { const out = [...list]; for (let i = out.length - 1; i > 0; i--) { const j = int(0, i); [out[i], out[j]] = [out[j], out[i]]; } return out; };
  return {rand, d, int, pick, shuffle, some: (list, n) => shuffle(list).slice(0, n), grow: (lo, hi) => int(lo, Math.round(lo + (hi - lo) * (0.45 + 0.55 * d)))};
}
// Numeric result: likely mistakes first, then nearby values, never negative unless the answer is.
export function num(t, value, mistakes = [], show = fmt) {
  const a = show(value), step = Math.max(1, Math.round(Math.abs(value) * 0.1));
  const near = [value + step, value - step, value + 2 * step, value - 2 * step, value + 3 * step, value + 4 * step];
  const out = [];
  for (const m of [...mistakes, ...near]) {
    if (typeof m === 'number' && (!Number.isFinite(m) || (value >= 0 && m < 0) || (Number.isInteger(value) && !Number.isInteger(m)))) continue;
    const s = typeof m === 'number' ? show(m) : m;
    if (s !== a && !out.includes(s)) out.push(s);
    if (out.length === 3) break;
  }
  return {a, w: out};
}
export const pct = n => fmt(n) + '%';

/* A made question as the learner reads it. */
export function finish(q, keepOptions = false) {
  if (!keepOptions) evenOut(q);
  return Object.assign(q, {q: neat(q.q), choices: q.choices.map(neat), explain: neat(q.explain)});
}

/* When every option is a number, the right one should be the smallest, second, third or largest equally often.
 * Otherwise “pick a middle number” scores well without any working. Wrong options that come from real mistakes are kept
 * where they fit, and the rest mirror a mistake on the other side of the answer, so they look just as likely.
 * The place of the answer in the list and its text do not change. */
const NUMERIC = /^([^\d−-]*)([−-]?)(\d[\d,]*(?:\.\d+)?)(\D*)$/;
const LIMITED = /last digit|unit digit|remainder|\bdie\b|\bdice\b|\bwhich\b(?! single)|leap|nearest|closest/i;
const mix = text => { let h = 2166136261; for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); return (h ^ h >>> 13) >>> 0; };
export function evenOut(q) {
  if (!q?.choices || q.choices.length !== 4 || LIMITED.test(q.q) || /option \(?[A-D]\b/i.test(q.explain || '')) return q;
  const parts = q.choices.map(c => NUMERIC.exec(String(c)));
  if (parts.some(m => !m || m[1] !== parts[0][1] || m[4] !== parts[0][4])) return q;
  const values = parts.map(m => (m[2] ? -1 : 1) * Number(m[3].replace(/,/g, ''))), a = values[q.ans];
  if (new Set(values).size < 4) return q;
  const places = Math.max(...parts.map(m => (m[3].split('.')[1] || '').length)), commas = parts.some(m => m[3].includes(',')) || !values.some(v => Math.abs(v) >= 1000), money = parts[0][1].includes('₹');
  const lowest = values.some(v => v < 0) ? -Infinity : values.includes(0) || a === 0 ? 0 : Number.MIN_VALUE;
  const suffix = parts[0][4].trim(), top = suffix.startsWith('%') && Math.max(...values) <= 100 ? 100 : suffix.startsWith('°') ? 360 : places && Math.max(...values) <= 1 ? 1 : Infinity;
  const tidy = v => round(v, places), fits = v => v !== a && v >= lowest && v <= top;
  const wrong = values.filter((_, i) => i !== q.ans), gaps = [...new Set(wrong.map(w => tidy(Math.abs(w - a))))].sort((x, y) => x - y);
  const side = up => {
    const out = wrong.filter(w => up ? w > a : w < a), add = v => { if (out.length < 3 && fits(v) && !out.includes(v)) out.push(v); };
    for (const g of gaps) add(tidy(up ? a + g : a - g));
    for (let k = 1; k <= 6; k++) for (const g of gaps) { add(tidy(up ? a + g * (k + 1) : a - g * (k + 1))); if (!up) add(tidy(a - g / (k + 1))); }
    return out;
  };
  const low = side(false), high = side(true), roll = mix(q.q + q.choices[q.ans]), first = roll % 4;
  for (let i = 0; i < 4; i++) {
    const below = (first + i) % 4;
    if (low.length < below || high.length < 3 - below) continue;
    const next = [...low.slice(0, below), ...high.slice(0, 3 - below)], write = v => {
      const n = Math.abs(v), t = commas ? indian(n, money && !Number.isInteger(n) ? Math.min(2, places) : 0, places) : String(n);
      return parts[0][1] + (v < 0 ? '−' : '') + t + parts[0][4];
    };
    // Keep the order the options came in: each slot takes the next wrong value, starting from a slot the question decides.
    const turn = (roll >>> 4) % 3, order = [0, 1, 2].map(k => next[(k + turn) % 3]);
    const texts = order.map(v => { const at = values.indexOf(v); return at >= 0 ? q.choices[at] : write(v); });
    if (new Set([...texts, q.choices[q.ans]]).size < 4) return q;
    q.choices = q.choices.map((c, i) => i === q.ans ? c : texts.shift());
    return q;
  }
  return q;
}
