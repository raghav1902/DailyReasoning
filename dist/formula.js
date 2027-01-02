import { tr } from './i18n.js';
/* Formulas as they are written on paper: a line between top and bottom, brackets as tall as what they hold, and raised
   powers. Anything that is not clearly mathematics is left exactly as it was. */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const PAIRS = { '(': ')', '[': ']', '{': '}', '⌊': '⌋' }, CLOSERS = new Set(Object.values(PAIRS));
const OPERATORS = new Set('=×+−-±·<>≤≥≠≈⇒→↔,;:∴∵…'), UNITS = /^(?:km\/h|m\/s²?|g\/cm³|kg\/m³|km\/hr)(?![\w(])/;
/* A slash between words means "or", and these words mean a sentence. */
const PROSE = /\b(?:unless|except|before|after|match|use|for|with|when|if|and|or|by|to|as|well|from|like)\b/i;
const isWord = t => t.kind === 'atom' && !t.group && /^\p{L}[\p{L}\p{M}.]*$/u.test(t.text);

function read(s, i, close, depth) {
  const out = [];
  const join = t => { t.near = out.at(-1)?.kind === 'atom'; out.push(t); };
  while (i < s.length) {
    const c = s[i], unit = s.slice(i).match(UNITS);
    if (c === close) return { out, i: i + 1, shut: true };
    if (unit) { join({ kind: 'atom', text: unit[0], html: esc(unit[0]), group: true }); i += unit[0].length; continue; }
    if (PAIRS[c]) {
      const inner = read(s, i + 1, PAIRS[c], depth + 1);
      if (!inner.shut) return { out, i, broken: true };
      const parts = fold(inner.out, depth + 1);
      join({ kind: 'atom', text: '', group: true, open: c, parts, html: wrap(c, parts) });
      i = inner.i; if (inner.broken) return { out, i, broken: true };
      continue;
    }
    if (CLOSERS.has(c)) return { out, i, broken: true };
    if (/\s/.test(c)) { out.push({ kind: 'space', html: ' ' }); i++; continue; }
    if (c === '/' || c === '÷') { out.push({ kind: 'over', tight: c === '/' && s[i - 1] !== ' ', html: c }); i++; continue; }
    if (c === '^') {
      const from = i + 1, group = PAIRS[s[from]] && read(s, from + 1, PAIRS[s[from]], depth + 1);
      const word = group ? '' : s.slice(from).match(/^[\p{L}\p{M}\p{N}]+/u)?.[0] || '';
      if (!out.length || !(group?.shut || word)) return { out, i, broken: true };
      join({ kind: 'atom', text: '', group: true, html: '<sup>' + (group ? fold(group.out, depth + 1).map(t => t.html).join('') : esc(word)) + '</sup>' });
      i = group ? group.i : from + word.length; continue;
    }
    // A dot with nothing around it multiplies, so it belongs to the factors on both sides.
    if (c === '·' && /\S/.test(s[i - 1] || ' ') && /\S/.test(s[i + 1] || ' ')) { join({ kind: 'atom', text: c, html: c }); i++; continue; }
    if (OPERATORS.has(c)) { out.push({ kind: 'sign', html: esc(c) }); i++; continue; }
    let j = i + 1;
    while (j < s.length && !/[\s/÷^]/.test(s[j]) && !PAIRS[s[j]] && !CLOSERS.has(s[j]) && !(OPERATORS.has(s[j]) && !(s[j] === ',' && /\d/.test(s[j - 1]) && /\d/.test(s[j + 1] || '')))) j++;
    const text = s.slice(i, j);
    join({ kind: 'atom', text, html: esc(text) }); i = j;
  }
  return { out, i, shut: !close };
}
const wrap = (open, parts) => {
  const html = parts.map(t => t.html).join('');
  return html.includes('class="fx"') && open !== '⌊' ? '<span class="fxTall' + (open === '(' ? '' : ' sq') + '">' + html + '</span>' : esc(open) + html + esc(PAIRS[open]);
};
/* Top and bottom are the factors that touch the line: "n(n + 1)", "2ab", or a name of several words. */
function fold(list, depth) {
  const out = [...list], sum = depth || out.some(t => t.html === '=');
  for (let k = 0; k < out.length; k++) {
    if (out[k].kind !== 'over' || (out[k].tight && depth)) continue;
    let a = k - 1, b = k + 1;
    if (out[a]?.kind === 'space') a--;
    if (out[b]?.kind === 'space') b++;
    if (out[a]?.kind !== 'atom' || out[b]?.kind !== 'atom') continue;
    // Two words with a slash and nothing to work out mean "or".
    if (!sum && isWord(out[a]) && isWord(out[b])) continue;
    const endA = a + 1, startB = b;
    while (out[a - 1]?.kind === 'atom' || (isWord(out[a]) && out[a - 1]?.kind === 'space' && out[a - 2] && isWord(out[a - 2]))) a -= out[a - 1].kind === 'atom' ? 1 : 2;
    while (out[b + 1]?.kind === 'atom' || (isWord(out[b]) && out[b + 1]?.kind === 'space' && out[b + 2] && isWord(out[b + 2]))) b += out[b + 1].kind === 'atom' ? 1 : 2;
    const part = from => from.length === 1 && from[0].parts && from[0].open !== '⌊' ? from[0].parts.map(t => t.html).join('') : from.map(t => t.html).join('');
    const html = '<span class="fx"><span>' + part(out.slice(a, endA)) + '</span><span>' + part(out.slice(startB, b + 1)) + '</span></span>';
    out.splice(a, b - a + 1, { kind: 'atom', text: '', group: true, fraction: true, html });
    k = a;
  }
  // Brackets round nothing but a fraction are not needed, unless something is attached to them.
  return out.map((t, i) => t.parts?.length === 1 && t.parts[0].fraction && out[i - 1]?.kind !== 'atom' && out[i + 1]?.kind !== 'atom' ? t.parts[0] : t);
}
/* `math` is false for grammar and reasoning rules, where "/" only ever means "or". */
export function typeset(expr, math = true) {
  const lines = String(expr).split(/\s+\|\s+|,\s{2,}/);
  return lines.map(line => {
    // In Hindi the words are changed first: once the formula is in pieces, each word stands alone.
    const english = line.trim(), text = tr(english);
    if (!math || PROSE.test(english) || !/[/÷^]/.test(text)) return '<span class="fxLine">' + esc(text) + '</span>';
    const got = read(text, 0, '', 0);
    return '<span class="fxLine">' + (got.broken || !got.shut ? esc(text) : fold(got.out, 0).map(t => t.html).join('')) + '</span>';
  }).join('');
}
