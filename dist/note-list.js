/* Every note the learner wrote, in one place: notes on questions, then notes on lessons. */
import { esc } from './ui.js';
import { listNotes } from './study-log.js';

export function start(kit, view) { view.find = ''; }
let seen = null;
if (typeof document !== 'undefined') document.addEventListener('input', ev => {
  if (ev.target?.id !== 'noteFind' || !seen?.kit.here('notes')) return;
  seen.view.find = ev.target.value;
  const words = ev.target.value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const li of document.querySelectorAll('.noteList>li')) { li.hidden = !words.every(w => li.dataset.find.includes(w)); if (!li.hidden) shown++; }
  document.querySelector('.findNone').hidden = shown > 0;
});
export function act(kit, view, what, param) {
  if (what !== 'remove') return;
  const notes = { ...kit.state.qNotes };
  delete notes[param];
  kit.state.qNotes = notes; kit.save('question_note'); kit.redraw(); kit.toast('Note removed.');
}
export function draw(kit, view) {
  seen = { kit, view };
  const own = listNotes(kit.state), lessons = Object.entries(kit.state.aptitude?.notes || {}).filter(([, t]) => t?.trim()).map(([id, text]) => [kit.chapterById(id), text]).filter(([ch]) => ch), head = '<div class="aptHead"><h1 class="pageTitle">My notes</h1><span class="meta">' + (own.length + lessons.length || '') + '</span></div>';
  if (!own.length && !lessons.length) return '<div class="toolPage">' + head + '<section class="emptyStudy"><h2>No notes yet</h2><p class="muted">Tap Add a note under any question you have answered, or write in My notes on a lesson.</p>' + kit.btn('learn', 'Open the lessons', '', 'primary') + '</section></div>';
  const low = (...t) => esc(t.join(' ').toLowerCase());
  return '<div class="toolPage">' + head + (own.length + lessons.length > 5 ? '<label class="searchBox"><span class="srOnly">Find a note</span><input id="noteFind" type="search" autocomplete="off" placeholder="Find a note" value="' + esc(view.find) + '"></label><p class="muted findNone" hidden>No note has those words.</p>' : '')
    + (own.length ? '<section><h2 class="homeH2">On questions</h2><ul class="noteList">' + own.map(n => '<li data-find="' + low(n.t, n.q, n.topic) + '"><p class="noteText" translate="no">' + esc(n.t) + '</p><details><summary>' + esc(n.topic || 'The question') + '</summary><p>' + esc(n.q) + '</p><p><strong>Answer: ' + esc(n.a) + '</strong></p></details><button class="subtle compactBtn" data-act="toolDo:remove:' + n.key + '" aria-label="Remove the note on ' + esc(n.topic || 'this question') + '">Remove</button></li>').join('') + '</ul></section>' : '')
    + (lessons.length ? '<section><h2 class="homeH2">On lessons</h2><ul class="noteList">' + lessons.map(([ch, text]) => '<li data-find="' + low(text, ch.title) + '"><p class="noteText" translate="no">' + esc(text) + '</p>' + kit.btn('chapter:' + ch.id, 'Open ' + esc(ch.title), '', 'subtle compactBtn') + '</li>').join('') + '</ul></section>' : '') + '</div>';
}
