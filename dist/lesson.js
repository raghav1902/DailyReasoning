/* A lesson in short steps: the idea, the rule, examples the learner tries before reading, the usual mistake, then two
   new questions. One thing is on the screen at a time. This file says what the steps are and how each one looks;
   app.js keeps the place, records the answers and turns the pages. */
import { esc, icon } from './ui.js';
import { typeset } from './formula.js';

export const plainText = t => String(t || '').toLowerCase().replace(/[\s.]+/g, '');
const ruleRow = (name, expr, note, math = true) => '<div class="formulaRuleRow">' + (name ? '<strong>' + esc(name) + '</strong>' : '') + '<code>' + typeset(expr, math) + '</code>' + (note ? '<small>' + esc(note) + '</small>' : '') + '</div>';
export const formulaRow = (e, pillar = '') => ruleRow(e.name, e.expr, e.tip, pillar !== 'verbal');
/* Inside a lesson the title and the opening text have been read, so a name or note that repeats them is left out. */
function rules(ch, inLesson) {
  const told = inLesson ? plainText(ch.concept.join('')) : '';
  return ch.formulas.map(f => ruleRow(inLesson && plainText(f.name) === plainText(ch.title) ? '' : f.name, f.expr, told && told.includes(plainText(f.note)) ? '' : f.note, ch.pillar !== 'verbal'));
}
export const formulaList = (ch, inLesson = false) => '<div class="formulaRuleList">' + rules(ch, inLesson).join('') + '</div>';
/* A step copied from the opening text into several examples adds nothing. One used in a single example says which rule applies, so it stays. */
export function exampleSteps(ch, ex) {
  const told = plainText(ch.concept.join('')), same = s => x => plainText(x) === plainText(s);
  const own = ex.steps.filter(s => !(told.includes(plainText(s)) && ch.examples.filter(e => e.steps.some(same(s))).length > 1));
  return own.length ? own : ex.steps;
}
export const exampleHtml = (ch, ex) => { const s = exampleSteps(ch, ex); return s.length === 1 ? '<p class="exStep">' + esc(s[0]) + '</p>' : '<ol class="exSteps">' + s.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>'; };
/* Some lessons repeat a formula or the opening text as the key idea. It is shown once. */
const keyIsNew = ch => ch.keyIdea && !ch.formulas.some(f => plainText(f.expr) === plainText(ch.keyIdea)) && !plainText(ch.concept.join('')).includes(plainText(ch.keyIdea));

export const LESSON_CHECKS = 2, RULES_A_STEP = 3;
export function lessonSteps(ch) {
  const steps = [{ kind: 'idea', name: 'The idea' }], [first, ...rest] = ch.examples;
  for (let i = 0; i < ch.formulas.length; i += RULES_A_STEP) steps.push({ kind: 'rule', name: i ? 'More rules' : ch.formulas.length > 1 ? 'The rules' : 'The rule', from: i });
  if (first) steps.push({ kind: 'example', name: 'Try it first', ex: first });
  if (ch.trap) steps.push({ kind: 'trap', name: 'Common mistake' });
  for (const ex of rest) steps.push({ kind: 'example', name: 'Another one', ex });
  for (let i = 0; i < LESSON_CHECKS; i++) steps.push({ kind: 'check', name: 'Your turn', at: i });
  return steps;
}
/* A rough time: reading, with the examples worked out first. */
export const lessonMinutes = ch => Math.max(3, Math.round(lessonSteps(ch).reduce((s, x) => s + ({ idea: 35, rule: 35, example: 60, trap: 15, check: 45 })[x.kind], 0) / 60));

/* The body of one step. `open` is how many lines of an example have been shown; the last one is the answer. */
export function stepHtml(ch, step, { open = 0, diagram = '', table = '', question = null, options = '', result = '' } = {}) {
  const head = '<p class="stepName">' + step.name + '</p>';
  if (step.kind === 'idea') return head + '<h1 tabindex="-1">' + esc(ch.title) + '</h1><div class="stepText">' + ch.concept.map(p => '<p>' + esc(p) + '</p>').join('') + '</div>' + (diagram ? '<figure class="lessonDiagram">' + diagram + '</figure>' : '');
  if (step.kind === 'rule') {
    const last = step.from + RULES_A_STEP >= ch.formulas.length;
    return head + '<h1 class="srOnly" tabindex="-1">' + step.name + '</h1><div class="formulaRuleList">' + rules(ch, true).slice(step.from, step.from + RULES_A_STEP).join('') + '</div>' + (last && keyIsNew(ch) ? '<div class="stepNote"><strong>' + esc(ch.noteTitle) + '</strong><p>' + esc(ch.keyIdea) + '</p></div>' : '') + (last ? table : '');
  }
  if (step.kind === 'trap') return head + '<div class="stepTrap">' + icon('info') + '<h1 tabindex="-1">' + esc(ch.trap) + '</h1></div>';
  if (step.kind === 'example') {
    const lines = exampleSteps(ch, step.ex), shown = lines.slice(0, open), whole = open > lines.length;
    return head + '<h1 class="stepAsk" tabindex="-1">' + esc(step.ex.q) + '</h1>' + (open ? '<ol class="stepLines" aria-live="polite">' + shown.map((s, i) => '<li' + (i === open - 1 ? ' class="fresh"' : '') + '>' + esc(s) + '</li>').join('') + '</ol>' : '<p class="stepHint">Work it out on your own first, then check your steps.</p>') + (whole ? '<p class="stepAnswer">Answer<strong>' + esc(step.ex.ans) + '</strong></p>' : '');
  }
  return head + (question ? '<h1 class="stepAsk" id="lessonAsk" tabindex="-1">' + esc(question.q) + '</h1><div class="examOptions" role="group" aria-labelledby="lessonAsk">' + options + '</div>' + result : '<h1 tabindex="-1">That was the lesson</h1><p class="stepHint">Level 1 is next.</p>');
}
/* How many taps an example takes: one for each line, and one for the answer. */
export const exampleTaps = (ch, step) => exampleSteps(ch, step.ex).length + 1;
