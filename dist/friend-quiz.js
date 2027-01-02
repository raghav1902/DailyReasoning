/* The same quiz for a friend. A quiz goes out as a code inside an ordinary message: who sent it, how it went, and where
 * each question comes from. The friend pastes the message, the app builds the same questions again, and both results can
 * be compared. Nothing goes through a server.
 *
 * A code is DRQ1-, then [title, name, seconds, right or wrong as 1 and 0, questions, check] as JSON in URL-safe base64.
 * A question is "m:<from>" when it was made (see remake() in question-supply.js) or "w:<askedKey>" when it was written. */
import { esc, icon } from './ui.js';
import { askedKey, canGenerate, freshMix, remake } from './question-supply.js';
import { originalQuestions } from './original-bank.js';
import { allChapters } from './aptitude.js';
import { isHindi, tr } from './i18n.js';

const MARK = 'DRQ1-', LEAST = 5, MOST = 40, SIZE = 10;
/* Every written question by its key, with its lesson. Built on first use. */
let shelf = null;
function written(key) {
  if (!shelf) {
    shelf = new Map();
    for (const ch of allChapters()) for (const q of [...Object.values(ch.levels || {}).flat(), ...(ch.originals || ch.bank || [])]) if (!shelf.has(askedKey(q))) shelf.set(askedKey(q), { q, ch });
    for (const q of originalQuestions) if (!shelf.has(askedKey(q))) shelf.set(askedKey(q), { q, ch: null });
  }
  return shelf.get(key) || null;
}
/* Where a question comes from, or '' when a friend's app could not build it. */
export function addressOf(q) {
  if (q.from) { const same = remake(q.from); if (same && askedKey(same) === askedKey(q)) return 'm:' + q.from; }
  return written(askedKey(q)) ? 'w:' + askedKey(q) : '';
}
const checkOf = list => { let h = 7; for (const c of list.join()) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(36); };
const pack = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '.').replace(/=+$/, '');
const unpack = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/\./g, '/')), c => c.charCodeAt(0)));
const clean = (s, max) => String(s ?? '').replace(/[\u0000-\u001f<>*_~`]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);

export function makeCode({ title, name = '', sec = 0, bits, addresses, keys }) {
  return MARK + pack(JSON.stringify([clean(title, 50), clean(name, 24), Math.max(0, Math.round(sec)), bits, addresses, checkOf(keys)]));
}
/* Reads a code out of a whole message. Gives {error} with a sentence for the learner when it cannot be used. */
export function readCode(text) {
  const found = String(text || '').match(/DRQ1-([A-Za-z0-9.\-]{20,8000})/);
  if (!found) return { error: 'There is no quiz in this text. Paste the whole message from your friend.' };
  try {
    const [title, name, sec, bits, list, check] = JSON.parse(unpack(found[1].replace(/[.\-]+$/, '')));
    if (!Array.isArray(list) || list.length < LEAST || list.length > MOST || !/^[01]+$/.test(bits) || bits.length !== list.length) throw Error('shape');
    const questions = list.map(a => {
      const kind = String(a).slice(0, 2), where = String(a).slice(2);
      if (kind === 'm:') { const q = remake(where), id = where.split('.')[0], ch = allChapters().find(c => c.id === id); return q && { ...q, from: where, chapterId: ch?.id || null, topicTitle: ch?.title || q.topic, skillId: ch?.skillId, pillar: ch?.pillar, ...(ch ? { topicKey: 'ch:' + ch.id } : {}) }; }
      const hit = kind === 'w:' ? written(where) : null, ch = hit?.ch;
      return hit && { ...hit.q, chapterId: ch?.id || hit.q.chapter || null, topicTitle: ch?.title || hit.q.topic, ...(ch ? { skillId: ch.skillId, pillar: ch.pillar, topicKey: 'ch:' + ch.id } : {}) };
    });
    if (questions.some(q => !q) || checkOf(questions.map(askedKey)) !== check) return { error: 'This quiz is from another version of the app. Both of you need the latest update.' };
    return { title: clean(title, 50) || 'Quiz', name: clean(name, 24), sec: Math.max(0, Math.min(86400, Number(sec) || 0)), bits, score: [...bits].filter(b => b === '1').length, questions };
  } catch { return { error: 'The message is not complete. Copy it again and paste all of it.' }; }
}

const senderName = kit => kit.adult() ? kit.name() : '';
/* What goes out after a quiz: the questions that can be built again, and how they went. */
function outgoing(kit, ds) {
  const list = ds.questions.map((q, i) => ({ q, a: addressOf(q), ok: ds.answers[i] === q.ans, sec: ds.qTimes?.[i] || 0 })).filter(x => x.a).slice(0, MOST);
  if (list.length < LEAST) return null;
  const score = list.filter(x => x.ok).length, sec = list.length === ds.questions.length ? ds.totalSec : list.reduce((n, x) => n + x.sec, 0);
  return { score, of: list.length, sec, code: makeCode({ title: ds.title, name: senderName(kit), sec, bits: list.map(x => +x.ok).join(''), addresses: list.map(x => x.a), keys: list.map(x => askedKey(x.q)) }) };
}
function messageOf(kit, ds, out) {
  const theirs = ds.info?.code ? ds.info : null, get = kit.liveUrl(), title = tr(ds.title), time = tr(kit.clockText(out.sec));
  return (isHindi() ? [
    theirs ? 'मैंने तुम्हारी क्विज़ की: ' + out.of + ' में से ' + out.score + ' सही, ' + time + ' में। तुम्हारे ' + theirs.score + ' सही थे।' : 'क्या तुम मुझसे बेहतर कर सकते हो? ' + title + ': ' + out.of + ' में से ' + out.score + ' सही, ' + time + ' में।', '',
    'वही प्रश्न खोलने के लिए यह पूरा मैसेज कॉपी करो। DailyReasoning में अभ्यास खोलो, फिर “दोस्त के साथ क्विज़”, और इसे वहाँ पेस्ट करो।', get && 'ऐप: ' + get, '', out.code
  ] : [
    theirs ? 'I took your quiz and got ' + out.score + ' of ' + out.of + ' right in ' + time + '. You had ' + theirs.score + '.' : 'Can you beat me? ' + title + ': I got ' + out.score + ' of ' + out.of + ' right in ' + time + '.', '',
    'To get the same questions, copy this whole message. In DailyReasoning open Practice, then Quiz with a friend, and paste it there.', get && 'The app: ' + get, '', out.code
  ]).filter((x, i) => x || i === 1 || i === 4).join('\n');
}
let ready = null; // The message that the open dialog is about.
export function sendDialog(kit, ds) {
  const out = outgoing(kit, ds);
  if (!out) return kit.toast('This quiz cannot be sent, because its questions were picked only for you.');
  ready = messageOf(kit, ds, out);
  kit.modal('Send this quiz', '<div class="modalBody"><p>Your friend gets the same ' + out.of + ' questions and sees that you got ' + out.score + ' right.' + (senderName(kit) ? ' The message has your name in it.' : '') + '</p><p class="quotedQ" translate="no">' + esc(ready.split('\n')[0]) + '</p></div>',
    kit.btn('sendFriend:whatsapp', 'Send on WhatsApp', 'upload', 'primary') + (navigator.share ? kit.btn('sendFriend:share', 'Other apps', 'right') : '') + kit.btn('sendFriend:copy', 'Copy the message', 'copy'));
}
export function send(kit, how) { if (!ready) return; const text = ready; ready = null; kit.closeDialog(); kit.sendText(text, how); }

/* ---------- The page ---------- */
export function start(kit, view, arg) { view.stage = 'home'; view.text = ''; view.error = ''; if (arg) open(kit, view, arg, true); }
function open(kit, view, text, quiet = false) {
  const quiz = readCode(text);
  view.text = text; view.error = quiz.error || '';
  if (!quiz.error) { view.quiz = { ...quiz, code: text.match(/DRQ1-[A-Za-z0-9.\-]+/)[0] }; view.stage = 'ready'; }
  if (!quiet) quiz.error ? (kit.redraw(), document.querySelector('#friendText')?.focus()) : kit.fresh();
}
export async function act(kit, view, what) {
  if (what === 'open') return open(kit, view, document.querySelector('#friendText')?.value || '');
  if (what === 'paste') {
    try { const text = await navigator.clipboard.readText(); if (kit.here('friend')) open(kit, view, text); } catch { kit.toast('Hold your finger in the box and choose Paste.'); document.querySelector('#friendText')?.focus(); }
    return;
  }
  if (what === 'home') { view.stage = 'home'; view.error = ''; return kit.fresh(); }
  if (what === 'take' && view.quiz) {
    const { questions, title, name, score, sec, bits, code } = view.quiz;
    return kit.startSet('friend', { title, questions: structuredClone(questions), again: ['tool:friend', 'Another quiz'], info: { name, score, sec, bits, code } });
  }
  if (what === 'make') {
    const room = kit.roomFor(SIZE), chapters = kit.chapters().filter(c => canGenerate(c.id));
    if (room < LEAST) return kit.limit();
    const questions = freshMix(kit.state, chapters, { count: room, tier: [1, 2, 3], onlyNew: true });
    return kit.startSet('friend', { title: 'Mixed quiz', questions, again: ['tool:friend', 'Another quiz'], info: { own: true } });
  }
}
/* On the result page: both results side by side, and the way to send it back. */
export function result(kit, ds) {
  const them = ds.info?.code ? ds.info : null, of = ds.questions.length, who = them ? esc(them.name || 'Your friend') : '', friend = them ? esc(them.name || 'your friend') : '';
  const sendBack = '<div class="row">' + kit.btn('sendQuiz', them ? 'Send your result back' : 'Send this quiz to a friend', 'upload', them ? 'secondary' : 'primary') + '</div>';
  if (!them) return '<section class="resBlock sendQuiz"><h2>Now your friend’s turn</h2><p class="muted">They get these same questions. Then you can compare.</p>' + sendBack + '</section>';
  const mine = ds.questions.map((q, i) => ds.answers[i] === q.ans), only = mine.filter((ok, i) => ok && them.bits[i] === '0').length, both = mine.filter((ok, i) => !ok && them.bits[i] === '0').length;
  const say = ds.score > them.score ? 'You did better this time.' : ds.score < them.score ? who + ' did better this time.' : ds.totalSec < them.sec ? 'The same score, and you were faster.' : ds.totalSec > them.sec ? 'The same score, and ' + friend + ' was faster.' : 'The same score in the same time.';
  return '<section class="resBlock sendQuiz"><h2>You and ' + friend + '</h2><div class="duo"><div class="' + (ds.score >= them.score ? 'on' : '') + '"><small>You</small><strong>' + ds.score + ' of ' + of + '</strong><small>' + kit.clockText(ds.totalSec) + '</small></div><div class="' + (them.score >= ds.score ? 'on' : '') + '"><small>' + who + '</small><strong>' + them.score + ' of ' + of + '</strong><small>' + kit.clockText(them.sec) + '</small></div></div><p>' + say + '</p>'
    + (only || both ? '<p class="muted">' + [only ? 'You got ' + kit.countOf(only, 'question') + ' right that ' + friend + ' missed.' : '', both ? 'You both missed ' + kit.countOf(both, 'question') + '.' : ''].filter(Boolean).join(' ') + '</p>' : '') + sendBack + '</section>';
}
export function draw(kit, view) {
  const head = '<div class="aptHead"><h1 class="pageTitle">Quiz with a friend</h1></div>';
  if (view.stage === 'ready') {
    const q = view.quiz, who = esc(q.name || 'Your friend');
    return '<div class="toolPage friendPage">' + head + kit.heroFolder({ sub: 'quant', scn: 'cards', kicker: who + '’s quiz', title: q.title, note: kit.countOf(q.questions.length, 'question') + '. ' + who + ' got ' + q.score + ' right in ' + kit.clockText(q.sec) + '.', actions: kit.btn('toolDo:take', 'Start', 'play', 'primary') })
      + '<p class="muted">Take your time. You see both results at the end.</p>' + kit.btn('toolDo:home', 'Another quiz', '', 'subtle') + '</div>';
  }
  return '<div class="toolPage friendPage">' + head + '<div class="toolCols"><div class="toolMain">'
    + kit.heroFolder({ sub: 'quant', scn: 'cards', kicker: 'Start one', title: SIZE + ' mixed questions', note: 'Take it, then send the same questions to a friend', actions: kit.btn('toolDo:make', 'Start', 'play', 'primary') })
    + '<p class="muted">You can also send any quiz you finish. The button is at the end of its results.</p></div>'
    + '<section class="toolSide"><h2 class="homeH2">Open a friend’s quiz</h2><label class="field">Paste the whole message<textarea id="friendText" class="appInput" rows="4" maxlength="12000" spellcheck="false" autocomplete="off"' + (view.error ? ' aria-invalid="true" aria-describedby="friendError"' : '') + '>' + esc(view.text) + '</textarea></label>' + (view.error ? '<p class="fieldError" id="friendError" role="alert">' + view.error + '</p>' : '')
    + '<div class="row">' + kit.btn('toolDo:paste', 'Paste', 'copy', 'secondary') + kit.btn('toolDo:open', 'Open the quiz', 'right', 'primary') + '</div></section></div></div>';
}
