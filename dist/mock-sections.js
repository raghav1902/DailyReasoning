/* The parts of a long mock. Two kinds of paper:
 *  - open: one clock for the whole paper, and the learner moves between parts freely (SSC pattern before sectional timing, RRB, GATE);
 *  - locked: every part has its own clock, and a finished part stays closed (TCS, Infosys, Wipro, bank prelims, CAT).
 * In a locked paper `startTime` and `parSec` of the session belong to the part that is running; `spent` holds the time of the finished parts. */
import {esc, textTabs} from './ui.js';

/* [{name, from, to, minutes}] from the questions, which already come part by part. */
export function partsOf(pack, questions) {
  if (!pack?.sections?.length) return [];
  let at = 0;
  return pack.sections.map(s => { const from = at; at += s.count; const plus = s.marks ? s.marks / s.count : pack.positiveMarks ?? 1;
    // A penalty is a share of the question's marks when the sections carry different marks.
    return {name: s.name, from, to: Math.min(at, questions.length), minutes: s.minutes || 0, plus, minus: s.minus ?? (pack.negativeMarks || 0) * (s.marks ? plus : 1)}; }).filter(p => p.to > p.from);
}
/* Adds what the session needs to run a paper in parts. */
export function setUpParts(ds, pack) {
  const parts = partsOf(pack, ds.questions);
  if (!parts.length) return ds;
  if (!ds.examMode) parts.forEach(p => { p.minus = 0; });
  ds.parts = parts;
  if (ds.examMode && pack.locked && parts.length > 1) Object.assign(ds, {locked: true, part: 0, spent: 0, parSec: parts[0].minutes * 60});
  return ds;
}
export const partAt = (ds, i = ds.index) => ds.parts?.findIndex(p => i >= p.from && i < p.to) ?? -1;
export const isLockedPaper = ds => !!(ds?.locked && ds.parts?.length > 1);
export const canOpen = (ds, i) => !isLockedPaper(ds) || partAt(ds, i) === ds.part;
export const lastPart = ds => !isLockedPaper(ds) || ds.part === ds.parts.length - 1;
/* The last question the learner can go on to without leaving the part. */
export const endOfRun = (ds, i = ds.index) => i + 1 >= (isLockedPaper(ds) ? ds.parts[ds.part].to : ds.questions.length);

/* Closes the running part and starts the clock of the next one. False when there is no next part. */
export function nextPart(ds, now = Date.now()) {
  if (lastPart(ds)) return false;
  ds.spent = (ds.spent || 0) + Math.min(ds.parSec, Math.max(0, Math.round((now - ds.startTime) / 1000)));
  ds.part++;
  const p = ds.parts[ds.part];
  Object.assign(ds, {index: p.from, parSec: p.minutes * 60, startTime: now, qStart: now, lowCalled: false, listOpen: false});
  return true;
}

/* Right, wrong, left, marks and seconds for each part. */
export function partReport(ds) {
  return (ds.parts || []).map(p => {
    const r = {name: p.name, total: p.to - p.from, right: 0, wrong: 0, left: 0, sec: 0, minutes: p.minutes};
    for (let i = p.from; i < p.to; i++) {
      const a = ds.answers[i];
      if (!Number.isInteger(a)) r.left++; else if (a === ds.questions[i].ans) r.right++; else r.wrong++;
      r.sec += ds.qTimes?.[i] || 0;
    }
    r.marks = Math.round((r.right * p.plus - r.wrong * p.minus) * 100) / 100;
    r.full = Math.round((p.to - p.from) * p.plus * 100) / 100;
    return r;
  });
}

export const paperMarks = ds => partReport(ds).reduce((t, r) => ({marks: Math.round((t.marks + r.marks) * 100) / 100, full: Math.round((t.full + r.full) * 100) / 100}), {marks: 0, full: 0});

/* ---------- On screen ---------- */
const SHORT = {'General Intelligence and Reasoning': 'Reasoning', 'Mental Ability': 'Reasoning', 'General Awareness': 'GA', 'General Knowledge': 'GK', 'Elementary Mathematics': 'Maths', Mathematics: 'Maths', 'General Science': 'Science',
  'Pseudocode and Programming': 'Code', 'Networking, Security and Cloud': 'Networks', 'Code and Data': 'Code'};
/* Up to four sections fit as tabs. A locked paper, or a longer list, gets a quiet line that says where the learner is; all sections are under the "All" button. */
export function partTabs(ds) {
  if (!(ds.parts?.length > 1)) return '';
  const here = partAt(ds);
  if (isLockedPaper(ds) || ds.parts.length > 4) return '<p class="paperPart"><strong>' + esc(ds.parts[here].name) + '</strong><span>Section ' + (here + 1) + ' of ' + ds.parts.length + '</span></p>';
  return '<div class="paperParts">' + textTabs('Sections', ds.parts.map((p, i) => ['paperPart:' + i, SHORT[p.name] || p.name, i === here])) + '</div>';
}
/* What a long paper holds, shown before the clock starts. */
export function paperPlan(pack) {
  const total = Math.round(pack.parSec / 60) + ' min', timed = pack.sections?.some(s => s.minutes);
  const rows = (pack.sections || []).map(s => '<tr><th scope="row">' + esc(s.name) + '</th><td>' + s.count + '</td>' + (timed ? '<td>' + (s.minutes ? s.minutes + ' min' : '') + '</td>' : '') + '</tr>').join('');
  const open = !pack.locked && pack.sections?.length > 1;
  const rules = [pack.locked ? 'Each section has its own clock. A finished section stays closed.' : open ? total + ' for the whole paper. Move between sections as you like.' : timed ? '' : total + ' for the whole paper.', pack.markingLabel || 'No negative marking', pack.note || pack.officialNote || ''].filter(Boolean);
  return '<div class="refTableWrap"><table class="refTable paperPlan"><thead><tr><th>Section</th><th>Questions</th>' + (timed ? '<th>Time</th>' : '') + '</tr></thead><tbody>' + rows + '<tr class="sum"><th scope="row">Total</th><td>' + pack.questionCount + '</td>' + (timed ? '<td>' + total + '</td>' : '') + '</tr></tbody></table></div><ul class="paperRules">' + rules.map(r => '<li>' + esc(r) + '</li>').join('') + '</ul>';
}
const clock = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
export function partResults(ds) {
  const list = partReport(ds);
  if (list.length < 2) return '';
  return '<section class="resBlock"><h2>By section</h2><div class="refTableWrap"><table class="refTable paperPlan"><thead><tr><th>Section</th><th>Right</th><th>Wrong</th><th>Skipped</th><th>Marks</th></tr></thead><tbody>'
    + list.map(r => '<tr><th scope="row">' + esc(r.name) + '<small>' + clock(r.sec) + (r.minutes ? ' of ' + r.minutes + ' min' : ' min') + '</small></th><td>' + r.right + '</td><td>' + r.wrong + '</td><td>' + r.left + '</td><td>' + String(r.marks).replace('-', '−') + '</td></tr>').join('') + '</tbody></table></div></section>';
}
