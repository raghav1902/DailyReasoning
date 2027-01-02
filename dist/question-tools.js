/* What a learner can do with one question after answering it: say why it went wrong, keep a note, or report a mistake in it.
 * The same row stands under a question, in a level, in a lesson and in the list of answers. `at` is the place in that list. */
import { esc, icon } from './ui.js';
import { NOTE_LENGTH, REASONS, REPORT_KINDS, noteFor, reasonFor } from './study-log.js';

const chip = (act, label, on) => '<button class="pickChip' + (on ? ' on' : '') + '" data-act="' + act + '" aria-pressed="' + on + '">' + label + '</button>';

/* A question without a number in it has no sum to slip on. */
const hasNumbers = q => /\d/.test([q.q, q.passage, ...(q.choices || [])].join(' ')) || Boolean(q.table);
const reasonsFor = (q, chosen) => REASONS.filter(([id]) => id !== 'calc' || id === chosen || hasNumbers(q));

export function questionTools(state, q, { wrong = false, at = '' } = {}) {
  const why = reasonFor(state, q), note = noteFor(state, q), end = at === '' ? '' : ':' + at;
  return '<div class="qTools" data-tools="' + at + '">'
    + (wrong ? '<div class="whyRow"><span class="whyAsk" aria-hidden="true">Why did it go wrong?</span><div class="pickRow" role="group" aria-label="Why did it go wrong?">' + reasonsFor(q, why).map(([id, name]) => chip('whyQ:' + id + end, name, why === id)).join('') + '</div></div>' : '')
    + (note ? '<p class="ownNote"><strong>Your note</strong><span translate="no">' + esc(note) + '</span></p>' : '')
    + '<div class="qToolRow"><button class="subtle compactBtn" data-act="noteQ' + end + '">' + icon('pen') + (note ? 'Change note' : 'Add a note') + '</button><button class="subtle compactBtn" data-act="reportQ' + end + '">' + icon('flag') + 'Report</button></div></div>';
}

/* Reads the question, or a step of a lesson, aloud. A second tap stops it. */
export const listenButton = () => '<button class="iconBtn miniIconBtn listenBtn" data-act="listen" aria-pressed="false" aria-label="Read aloud" title="Read aloud">' + icon('sound') + '</button>';

export const noteForm = (q, note) => '<div class="modalBody"><p class="quotedQ">' + esc(q.q) + '</p><label class="field">Your note<textarea id="qNoteText" class="appInput" rows="4" maxlength="' + NOTE_LENGTH + '" placeholder="A trick, a rule, or what to watch for">' + esc(note) + '</textarea></label></div>';

/* `sendsTo` is the support address. Without one the report stays on the phone, and the words say so. */
export const reportForm = (q, sendsTo) => '<div class="modalBody"><p class="quotedQ">' + esc(q.q) + '</p><fieldset class="reportKinds"><legend>What is wrong?</legend>' + REPORT_KINDS.map(([id, name], i) => '<label class="pickLine"><input type="radio" name="reportKind" value="' + id + '"' + (i ? '' : ' checked') + '><span>' + name + '</span></label>').join('') + '</fieldset><label class="field">Anything to add<textarea id="qReportText" class="appInput" rows="3" maxlength="500" placeholder="Optional"></textarea></label><p class="muted">' + (sendsTo ? 'This opens an email to ' + esc(sendsTo) + '. Nothing is sent until you press send.' : 'This version has no support email yet. The report is kept in the app, and you can copy it.') + '</p></div>';
