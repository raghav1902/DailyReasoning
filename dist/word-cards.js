/* Word cards: a word, then its meaning in English and Hindi with an example. A card that was known comes back after
 * 1, 3, 7 and 21 days, and one that was not comes back in the same round and again the next day.
 * The words are in word-deck.js and word-bank.js. What the learner knows is in state.words, described in study-log.js. */
import { esc, icon } from './ui.js';
import { DECK, IDIOM_HI, ONE_WORD_HI } from './word-deck.js';
import { WORDS, wordPeers } from './word-bank.js';
import { shiftDay } from './play-modes.js';
import * as voice from './read-aloud.js';

const GAPS = [1, 1, 3, 7, 21, 60], KNOWN = 5, NEW_A_DAY = 10, ROUND = 20, QUIZ = 10;
const KINDS = { v: 'Verb', n: 'Noun', a: 'Adjective' };
const DECKS = [['w', 'Words'], ['o', 'One word'], ['i', 'Idioms']];
const SAYS = { w: 'Words that exams ask, with Hindi and an example', o: 'One word in place of a whole phrase', i: 'Idioms and what they really mean' };

/* Every card of a deck, in the order in which they are learned. A younger class starts with the easier words. */
export function cardsOf(deck, schoolClass) {
  if (deck === 'o') return WORDS.oneWord.map(([phrase, word]) => ({ id: 'o:' + word, front: phrase, back: word, hi: ONE_WORD_HI[word] || '', say: word }));
  if (deck === 'i') return WORDS.idioms.map(([idiom, meaning]) => ({ id: 'i:' + idiom, front: idiom, back: meaning, hi: IDIOM_HI[idiom] || '', say: idiom }));
  const young = Number(schoolClass) > 0, all = young ? DECK : [...DECK].sort((a, b) => b.level - a.level);
  return all.map(d => ({ id: 'w:' + d.word, front: d.word, back: d.en, hi: d.hi, example: d.example, kind: KINDS[d.kind], say: d.word, entry: d }));
}
const kept = kit => kit.state.words;
const newLeft = (kit, today) => Math.max(0, NEW_A_DAY - (kept(kit).day === today ? kept(kit).fresh : 0));
/* What is due today: cards to repeat first, then new ones. */
export function roundOf(words, cards, today, room) {
  const due = cards.filter(c => words.c[c.id] && words.c[c.id][0] < KNOWN && words.c[c.id][1] <= today).sort((a, b) => words.c[a.id][1].localeCompare(words.c[b.id][1]));
  return { due: due.slice(0, ROUND), fresh: cards.filter(c => !words.c[c.id]).slice(0, Math.min(room, Math.max(0, ROUND - due.length))) };
}
/* One answer. Returns the new [box, day it is due]. */
export const nextBox = (old, knew, today) => { const box = knew ? Math.min(KNOWN, (old?.[0] ?? 0) + 1) : 0; return [box, shiftDay(today, GAPS[box])]; };

export function start(kit, view, arg) {
  view.deck = DECKS.some(d => d[0] === arg) ? arg : 'w';
  view.stage = 'home';
}
export function leave() { if (voice.reading()) voice.stop(); }
function begin(kit, view) {
  const today = kit.today(), { due, fresh } = roundOf(kept(kit), cardsOf(view.deck, kit.state.player?.schoolClass), today, newLeft(kit, today));
  Object.assign(view, { stage: 'card', list: [...due, ...fresh], at: 0, open: false, knew: 0, again: new Set(), seen: 0, total: due.length + fresh.length });
  if (!view.list.length) { view.stage = 'home'; return kit.redraw(); }
  kit.fresh();
}
function answer(kit, view, knew) {
  const card = view.list[view.at], words = kept(kit), today = kit.today(), first = !view.again.has(card.id);
  if (!words.c[card.id]) { if (words.day !== today) { words.day = today; words.fresh = 0; } words.fresh++; }
  // A card that was missed in this round stays due tomorrow, even when it is known the second time.
  if (first) { words.c = { ...words.c, [card.id]: nextBox(words.c[card.id], knew, today) }; view.seen++; if (knew) view.knew++; }
  if (!knew) { view.again.add(card.id); view.list.push(card); }
  kit.sound(knew ? 'mark' : 'tap');
  view.at++; view.open = false;
  if (view.at < view.list.length) { kit.save('word_card'); return kit.fresh(); }
  view.stage = 'over'; kit.fresh(); kit.sound('finish');
  if (view.seen >= 5) kit.counted(); else kit.save('word_card');
}
/* Ten questions on the cards seen so far, the newest and the least known first. */
function quiz(kit, view) {
  const cards = cardsOf(view.deck, kit.state.player?.schoolClass), words = kept(kit).c, seen = cards.filter(c => words[c.id]).sort((a, b) => words[a.id][0] - words[b.id][0] || Math.random() - .5).slice(0, QUIZ);
  const mix = list => { const o = [...list]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
  const wrongOf = c => {
    if (c.entry) { const senses = new Set([c.entry.sense]), out = []; for (const d of mix(DECK.filter(d => d.kind === c.entry.kind))) if (!senses.has(d.sense)) { senses.add(d.sense); out.push(d.en); if (out.length === 3) break; } return out; }
    return mix(wordPeers(view.deck === 'o' ? 'oneWord' : 'idioms', [c.front, c.back])).map(x => x[1]).slice(0, 3);
  };
  const up = s => s.charAt(0).toUpperCase() + s.slice(1);
  const questions = mix(seen).map(c => {
    const choices = mix([c.back, ...wrongOf(c)]);
    return { q: view.deck === 'o' ? 'Which one word means “' + c.front + '”?' : view.deck === 'i' ? 'What does the idiom “' + c.front + '” mean?' : 'What does the word “' + c.front + '” mean?', choices: choices.map(up), ans: choices.indexOf(c.back),
      explain: '“' + up(view.deck === 'o' ? c.back : c.front) + '” means: ' + (view.deck === 'o' ? c.front : c.back) + '.' + (c.example ? ' Example: ' + c.example : '') + (c.hi ? ' In Hindi: ' + c.hi + '.' : ''), topic: 'Vocabulary', topicTitle: 'Vocabulary', topicKey: 'words:' + view.deck, category: 'words', english: true, source: 'DailyReasoning practice', sourceLabel: 'DailyReasoning practice' };
  }).filter(q => q.choices.length === 4);
  kit.startSet('words', { title: 'Word cards · ' + DECKS.find(d => d[0] === view.deck)[1], questions, again: ['tool:words:' + view.deck + ':quiz', 'New quiz'], info: { deck: view.deck } });
}
export function act(kit, view, what, param) {
  if (what === 'deck' && DECKS.some(d => d[0] === param)) { view.deck = param; view.stage = 'home'; return kit.redraw(); }
  if (what === 'start') return begin(kit, view);
  if (what === 'home') { view.stage = 'home'; return kit.fresh(); }
  if (what === 'quiz') return quiz(kit, view);
  if (view.stage !== 'card') return;
  if (what === 'show') { view.open = true; return kit.redraw(); }
  if (what === 'say') return void voice.read([view.list[view.at].say], { rate: .85 }).then(ok => { if (!ok) kit.toast('This phone has no reading voice. You can add one in the phone’s text-to-speech settings.'); });
  if ((what === 'knew' || what === 'again') && view.open) return answer(kit, view, what === 'knew');
}
/* A correct answer in the quiz moves a card on; a wrong one brings it back. */
export function finished(kit, ds) {
  const words = kept(kit), today = kit.today(), cards = new Map(cardsOf(ds.info?.deck || 'w', kit.state.player?.schoolClass).map(c => [c.front, c.id])), all = { ...words.c };
  ds.questions.forEach((q, i) => { const id = cards.get(q.q.match(/“(.+?)”/)?.[1]); if (id && Number.isInteger(ds.answers[i]) && ds.answers[i] !== q.ans) all[id] = [0, today]; });
  words.c = all;
}

/* ---------- On screen ---------- */
const en = text => '<span translate="no" lang="en">' + esc(text) + '</span>';
function homeHtml(kit, view) {
  const today = kit.today(), cards = cardsOf(view.deck, kit.state.player?.schoolClass), words = kept(kit).c, { due, fresh } = roundOf(kept(kit), cards, today, newLeft(kit, today)), seen = cards.filter(c => words[c.id]), known = seen.filter(c => words[c.id][0] >= KNOWN).length, n = due.length + fresh.length;
  const tabs = '<div class="pickGrid" role="group" aria-label="Kind of card" style="--n:3">' + DECKS.map(([id, name]) => '<button class="pickChip' + (id === view.deck ? ' on' : '') + '" data-act="toolDo:deck:' + id + '" aria-pressed="' + (id === view.deck) + '">' + name + '</button>').join('') + '</div>';
  const made = [due.length ? due.length + ' to repeat' : '', fresh.length ? fresh.length + ' new' : ''].filter(Boolean).join(', ');
  const next = seen.map(c => words[c.id]).filter(x => x[0] < KNOWN).map(x => x[1]).sort()[0];
  const hero = kit.heroFolder(n ? { sub: 'verbal', scn: 'cards', kicker: 'Today', title: kit.countOf(n, 'card'), note: made, pct: 100 * seen.length / cards.length, actions: kit.btn('toolDo:start', 'Start', 'play', 'primary') }
    : { sub: 'verbal', scn: 'trophy', kicker: 'Today', title: 'Done for today', note: next ? 'The next cards come on ' + kit.shortDate(next > today ? next : shiftDay(today, 1)) : 'You know every card here', actions: seen.length >= 4 ? kit.btn('toolDo:quiz', 'Take a quiz', 'play', 'primary') : '' });
  const list = seen.slice().sort((a, b) => words[a.id][0] - words[b.id][0]);
  return '<div class="toolPage wordPage"><div class="aptHead"><h1 class="pageTitle">Word cards</h1><span class="meta">' + seen.length + ' of ' + cards.length + ' seen</span></div><div class="toolCols"><div class="toolMain">' + tabs + '<p class="muted">' + SAYS[view.deck] + '.</p>' + hero
    + kit.statTiles([[String(known), 'Known'], [String(seen.length - known), 'Still learning'], [String(cards.length - seen.length), 'Still to come']]) + (n && seen.length >= 4 ? '<div class="row">' + kit.btn('toolDo:quiz', 'Quiz on the cards you have seen', 'pen', 'secondary') + '</div>' : '') + '</div>'
    + '<section class="toolSide"><h2 class="homeH2">Cards you have seen</h2>' + (list.length ? '<ul class="wordList">' + list.slice(0, 60).map(c => '<li><strong>' + en(c.front) + '</strong><span>' + en(c.back) + (c.hi ? ' <span translate="no" lang="hi">' + esc(c.hi) + '</span>' : '') + '</span>' + (words[c.id][0] >= KNOWN ? '<small>Known</small>' : '') + '</li>').join('') + '</ul>' : '<p class="muted">Each card you turn over is listed here, so you can read it again.</p>') + '</section></div></div>';
}
function cardHtml(kit, view) {
  const c = view.list[view.at], done = view.at, all = view.list.length, known = view.again.has(c.id) ? 'Once more' : kept(kit).c[c.id] ? 'To repeat' : 'New';
  return '<section class="toolPage wordPlay"><h1 class="srOnly">Word cards</h1><div class="speedTop"><span class="qWhere">' + known + '</span><span class="qCount">' + (done + 1) + ' of ' + all + '</span></div><div class="progress" aria-hidden="true"><i style="' + kit.progStyle(100 * done / all) + '"></i></div>'
    + '<div class="wordCard' + (view.open ? ' open' : '') + (c.front.length > 24 ? ' long' : '') + '"><div class="wordFront"><strong>' + en(c.front) + '</strong>' + (c.kind ? '<small>' + c.kind + '</small>' : '') + '</div>'
    + (view.open ? '<div class="wordBack" role="status"><p class="wordMean">' + en(c.back) + '</p>' + (c.hi ? '<p class="wordHi" translate="no" lang="hi">' + esc(c.hi) + '</p>' : '') + (c.example ? '<p class="wordEx">' + en(c.example) + '</p>' : '') + '</div>' : '')
    + '<button class="iconBtn wordSay" data-act="toolDo:say" aria-label="Say it aloud">' + icon('sound') + '</button></div>'
    + '<div class="wordActs">' + (view.open ? kit.btn('toolDo:again', 'Show again', 'restart', 'secondary') + kit.btn('toolDo:knew', 'I knew it', 'check', 'primary') : kit.btn('toolDo:show', 'Show the meaning', 'eye', 'primary')) + '</div></section>';
}
function overHtml(kit, view) {
  const missed = [...new Map(view.list.filter(c => view.again.has(c.id)).map(c => [c.id, c])).values()];
  return '<div class="toolPage wordOver"><section class="speedScore"><p class="stepName">Word cards</p><h1 class="pageTitle" tabindex="-1">' + kit.countOf(view.seen, 'card') + ' done</h1><p class="lead">' + (missed.length ? 'You knew ' + view.knew + '. The others come back tomorrow.' : 'You knew them all. They come back later, to check they stayed.') + '</p></section><div class="resActions">' + (Object.keys(kept(kit).c).length >= 4 ? kit.btn('toolDo:quiz', 'Take a quiz', 'play', 'primary') : '') + kit.btn('toolDo:home', 'All cards', '', 'secondary') + '</div>'
    + (missed.length ? '<section><h2 class="homeH2">Learn these</h2><ul class="wordList">' + missed.map(c => '<li><strong>' + en(c.front) + '</strong><span>' + en(c.back) + (c.hi ? ' <span translate="no" lang="hi">' + esc(c.hi) + '</span>' : '') + '</span></li>').join('') + '</ul></section>' : '') + '</div>';
}
export const draw = (kit, view) => view.stage === 'card' ? cardHtml(kit, view) : view.stage === 'over' ? overHtml(kit, view) : homeHtml(kit, view);
