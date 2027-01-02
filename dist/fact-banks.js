/* The fact tables by use: general awareness for government exams, with the news of the last months, and technical basics for campus tests.
 * They are large, so they are read on demand and not with the first screen. Call `loadFacts()` before a paper that `needsFacts`. */
import { teachFacts } from './fact-quiz.js';
import { isHindi, retranslate } from './i18n.js';

export let GA = [], TECH = [];
let loading = null;
export const factsReady = () => GA.length > 0;
export const needsFacts = pack => pack?.kind === 'awareness' || !!pack?.sections?.some(s => s.parts?.some(p => p.facts));
export function loadFacts() {
  loading ??= Promise.all([import('./ga-society.js'), import('./ga-science.js'), import('./tech-bank.js'), import('./news.js')]).then(([society, science, tech, news]) => {
    GA = [...society.GA_SOCIETY, ...science.GA_SCIENCE, ...news.newsFacts()]; TECH = tech.TECH;
    // Company papers stay in English, so only general awareness is taught. The screen may already show a saved question.
    if (isHindi()) { teachFacts(GA); retranslate(); }
  }).catch(e => { loading = null; throw e; });
  return loading;
}
