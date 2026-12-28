/* The numbered practice bank: more than 5,000 original questions, made from fixed seeds so that
 * question 212 is the same for everybody. It is built one skill at a time, when first needed.
 * It replaces the question lists that came from outside collections. */
import {generateQuestion} from './exam-generators.js';
import {hash} from './engine.js';
import {askedKey} from './question-supply.js';

export const SKILL_GROUP = {num:'quant', simplify:'quant', percent:'quant', profit:'quant', interest:'quant', ratio:'quant', average:'quant', mixture:'quant', timework:'quant', tsd:'quant', algebra:'quant', geometry:'quant', trig:'quant', prob:'quant', stats:'quant',
  coordinate:'quant', calculus:'quant', highermath:'quant', vectors:'quant', di:'visual', spatial:'visual', series:'logic', coding:'logic', direction:'logic', blood:'logic', calendar:'logic', syllogism:'logic', inequality:'logic', ranking:'logic', ds:'logic',
  vocab:'verbal', usage:'verbal', grammar:'verbal', jumble:'verbal', reading:'verbal', computing:'computing', accounts:'accounts', geography:'geography'};
// Stories and passages are few, so they get fewer numbered questions than the rest.
const SIZE = {jumble: 60, reading: 90, vectors: 100, calculus: 120, spatial: 120, geography: 150};
export const bankSize = skill => SKILL_GROUP[skill] ? SIZE[skill] || 160 : 0;
export const BANK_TOTAL = Object.keys(SKILL_GROUP).reduce((n, s) => n + bankSize(s), 0);

const cache = new Map();
export function bankFor(skill) {
  if (cache.has(skill)) return cache.get(skill);
  const out = [], used = new Set(), size = bankSize(skill);
  let seed = hash('bank:' + skill);
  for (let tries = 0; out.length < size && tries < size * 80; tries++) {
    seed = (seed + 0x9E3779B1) >>> 0;
    const at = out.length / size, q = generateQuestion(skill, seed, at, tries > size * 40);
    if (!q || used.has(askedKey(q))) continue;
    used.add(askedKey(q));
    out.push({...q, id: 'dr-' + skill + '-' + String(out.length + 1).padStart(3, '0'), group: SKILL_GROUP[skill], difficulty: 1 + Math.min(2, Math.floor(at * 3))});
  }
  cache.set(skill, out);
  return out;
}
export const fullBank = () => Object.keys(SKILL_GROUP).flatMap(bankFor);
