// The study tools: mock history, reasons, notes, reports, speed maths, word cards, current affairs, quiz with a friend, weekly report, reading aloud.
import assert from 'node:assert/strict';
globalThis.localStorage ??= {getItem: () => null, setItem() {}, removeItem() {}};
const {addReport, cleanLogs, emptyLogs, keepMock, listNotes, mergeLogs, mockEntry, mockPct, noteFor, reasonFor, reasonTotals, reportText, setNote, setReason} = await import('./dist/study-log.js');
const ask = (n, ans = 0) => ({q: 'Question number ' + n, choices: ['a', 'b', 'c', 'd'], ans, explain: 'x', topicTitle: n % 2 ? 'Percentages' : 'Averages'});

// 1. A mock in the history: what negative marking took, the slow questions, and the time that went into wrong answers.
{
  const questions = Array.from({length: 10}, (_, i) => ask(i)), answers = [0, 0, 0, 0, 1, 1, 2, , , 0], qTimes = [10, 20, 30, 40, 5, 90, 60, 2, 0, 10];
  const ds = {packId: 'plan-a-1', title: 'Mock 1', examMode: true, questions, answers, qTimes, negative: .25, totalSec: 267, parSec: 600};
  const m = mockEntry(ds, {marks: 4.25, full: 10, day: '2027-01-02', now: 1000});
  assert.deepEqual([m.n, m.right, m.wrong, m.lost, m.waste, m.rush], [10, 5, 3, .75, 155, 1]);
  assert.deepEqual(m.slow.map(s => s[0]), [6, 7, 4, 3, 2]);
  assert.equal(m.slow[0][3], 0, 'The slowest one was wrong'); assert.equal(mockPct(m), 43);
  const parts = mockEntry(ds, {marks: 3, full: 10, day: '2027-01-02', parts: [{name: 'Maths', right: 3, wrong: 2, left: 0, marks: 2, sec: 90, lost: .5}, {name: 'English', right: 2, wrong: 1, left: 2, marks: 1, sec: 60, lost: 0}]});
  assert.equal(parts.lost, .5, 'A paper in parts adds up what each part took');
  const state = {};
  for (let i = 0; i < 70; i++) keepMock(state, {...m, at: i});
  assert.equal(state.mockLog.length, 60); assert.equal(state.mockLog.at(-1).at, 69, 'The newest stay');
}

// 2. Why an answer went wrong, notes and reports.
{
  const state = {...emptyLogs()};
  setReason(state, ask(1), 'calc', {topic: 'Percentages', marks: 2.5, now: 1}); setReason(state, ask(2), 'concept', {topic: 'Averages', marks: 1, now: 2}); setReason(state, ask(3), 'concept', {topic: 'Averages', marks: 1, now: 3});
  setReason(state, ask(4), 'nonsense');
  const totals = reasonTotals(state);
  assert.deepEqual(totals.map(r => [r.id, r.count, r.marks]).slice(0, 2), [['calc', 1, 2.5], ['concept', 2, 2]]); assert.equal(totals[1].topics[0].count, 2);
  assert.equal(reasonTotals(state, 3).find(r => r.id === 'concept').count, 1, 'Only since a time');
  setReason(state, ask(1), 'calc'); assert.equal(reasonFor(state, ask(1)), '', 'A second tap takes the reason away');
  setNote(state, ask(5), 'Add the digits first', {topic: 'Percentages', now: 5}); assert.equal(noteFor(state, ask(5)), 'Add the digits first'); assert.equal(listNotes(state)[0].a, 'a');
  setNote(state, ask(5), '  '); assert.equal(listNotes(state).length, 0);
  const made = addReport(state, ask(6, 2), 'answer', 'It should be b', 6);
  for (const part of ['Question number 6', 'Marked answer: c', 'It should be b', 'The answer is wrong']) assert(reportText(made).includes(part), part);
}

// 3. Saved records: a broken save gives empty records, a good one stays as it is, and two copies of a learner keep both.
{
  for (const raw of [null, 5, {mockLog: 'x', whyWrong: [], qNotes: {a: 1}, reports: [1], speed: 7, words: {c: {'w:a': 'x'}}, news: {best: {'2026-12': 4}}}]) assert.deepEqual(cleanLogs(raw), emptyLogs());
  const a = {}, b = {};
  for (const [s, at] of [[a, 10], [b, 20]]) { Object.assign(s, emptyLogs()); setNote(s, ask(at), 'note ' + at, {now: at}); setNote(s, ask(99), 'from ' + at, {now: at}); setReason(s, ask(at), 'guess', {now: at}); s.speed.best.tables = at; s.news.best['2026-12'] = [at === 10 ? 9 : 6, 10]; s.words.c['w:abate'] = [at === 10 ? 1 : 2, at === 10 ? '2027-01-02' : '2027-01-05']; }
  const both = mergeLogs(a, b);
  assert.deepEqual([listNotes(both).length, noteFor(both, ask(99)), Object.keys(both.whyWrong).length, both.speed.best.tables, both.news.best['2026-12'][0], both.words.c['w:abate'][0]], [3, 'from 20', 2, 20, 9, 2]);
  assert.deepEqual(cleanLogs(both), both, 'Clean records are not changed');
}

// 4. Speed maths: every fact is right for every class, and the choices of a percent hold the answer once.
{
  const {factsOf, nextFact, rangesFor} = await import('./dist/speed-maths.js');
  for (const cls of ['', 1, 3, 6, 9, 12]) {
    const r = rangesFor(cls);
    for (const f of factsOf('tables', r)) { const [x, y] = f.ask.split(' × ').map(Number); assert.equal(String(x * y), f.ans, f.ask); }
    if (r.squares) for (const f of factsOf('squares', r)) assert.equal(parseInt(f.ask) ** 2, +f.ans, f.ask);
    if (r.cubes) for (const f of factsOf('cubes', r)) assert.equal(parseInt(f.ask) ** 3, +f.ans, f.ask);
    if (r.percent) for (const f of factsOf('percent', r)) { const [x, y] = f.ask.split('/').map(Number); assert(Math.abs(100 * x / y - parseFloat(f.ans)) < .01, f.ask + ' ' + f.ans); }
    for (let i = 0; i < 200; i++) {
      const f = nextFact('mix', r, {});
      if (f.options) assert(f.options.length === 4 && new Set(f.options).size === 4 && f.options.includes(f.ans), f.ask + ' ' + f.options);
      if (f.kind === 'add') { const [x, sign, y] = f.ask.split(' '); assert.equal(sign === '+' ? +x + +y : x - y, +f.ans, f.ask); assert(+f.ans > 0); }
    }
  }
  assert(!rangesFor(2).squares && rangesFor(2).tables[1] === 5, 'Class 2 has small tables only');
}

// 5. Word cards: the deck is whole, known cards wait longer each time, and a day brings at most ten new ones.
{
  const {DECK, IDIOM_HI, ONE_WORD_HI} = await import('./dist/word-deck.js'), {WORDS} = await import('./dist/word-bank.js'), {cardsOf, nextBox, roundOf} = await import('./dist/word-cards.js');
  const hindi = /[\u0900-\u097F]/, words = new Set(), means = new Set();
  for (const d of DECK) { assert(!words.has(d.word) && !means.has(d.en), 'Twice in the deck: ' + d.word); words.add(d.word); means.add(d.en); assert(hindi.test(d.hi) && 'vna'.includes(d.kind) && d.example.length > 15, 'Not complete: ' + d.word); }
  assert(DECK.length >= 300);
  for (const [, word] of WORDS.oneWord) assert(ONE_WORD_HI[word], 'No Hindi for ' + word);
  for (const [idiom] of WORDS.idioms) assert(IDIOM_HI[idiom], 'No Hindi for ' + idiom);
  const today = '2027-01-02', gaps = []; let box = null;
  for (let i = 0; i < 5; i++) { box = nextBox(box, true, today); gaps.push((Date.parse(box[1]) - Date.parse(today)) / 864e5); }
  assert.deepEqual(gaps, [1, 3, 7, 21, 60]); assert.deepEqual(nextBox([4, today], false, today), [0, '2027-01-03']);
  const cards = cardsOf('w', ''), state = {c: {[cards[40].id]: [1, '2027-01-01'], [cards[41].id]: [2, '2027-01-09'], [cards[42].id]: [5, '2026-12-01']}}, round = roundOf(state, cards, today, 10);
  assert.deepEqual([round.due.map(c => c.id), round.fresh.length], [[cards[40].id], 10]);
  assert(cardsOf('w', '7')[0].entry.level === 1 && cards[0].entry.level === 2, 'A school class starts with easier words');
}

// 6. Current affairs: dated, with a source and Hindi, and seen only by learners whose exam asks them.
{
  const {NEWS, NEWS_MONTHS, newsProblems} = await import('./dist/news.js'), {newsAsked, tracks} = await import('./dist/learning-paths.js'), {examMocks, buildExamMock} = await import('./dist/exam-mocks.js'), {loadFacts} = await import('./dist/fact-banks.js');
  assert.deepEqual(newsProblems(), []);
  for (const [month, list] of NEWS_MONTHS) assert(list.length >= 15, month + ' has only ' + list.length);
  await loadFacts();
  const asks = ['government', 'railways', 'bank', 'defence', 'law', 'ailet', 'csat', 'management'];
  for (const [goal, track] of tracks) {
    const player = {age: 22, prepGoal: goal, prepTrack: track}, yes = goal === 'competitive' && asks.includes(track);
    assert.equal(!!newsAsked(player), yes, track); assert.equal(examMocks(player).awareness.some(m => m.id === 'ga-news'), yes, track + ': the test on current affairs');
  }
  for (const id of asks) assert(tracks.some(t => t[1] === id), 'No track called ' + id);
  {
    const {draw} = await import('./dist/current-affairs.js'), kit = out => ({state: {news: {best: {}}, player: {}}, today: () => '2027-01-02', shortDate: String, canShareOut: () => out, heroFolder: () => '', btn: () => '', countOf: () => ''});
    const page = out => draw(kit(out), {month: '2026-12', topic: ''});
    assert(/<a class="newsSource" href="https:/.test(page(true)));
    assert(!/href=/.test(page(false)) && /class="newsSource"/.test(page(false)), 'a child under 13 gets no link out of the app');
  }
  for (const player of [null, {}, {age: 11, schoolClass: '6', prepGoal: 'competitive', prepTrack: 'railways'}]) assert(!newsAsked(player));
  const ofNews = new Set(NEWS.map(x => x.q[0])), count = id => buildExamMock(id, {age: 22, prepGoal: 'competitive', prepTrack: 'railways'}, {seed: 5}).questions.filter(q => ofNews.has(q.q)).length;
  assert.deepEqual(['ga-news', 'official-rrb-ntpc-cbt1', 'official-rrb-group-d-cbt', 'official-ssc-cgl-t1', 'ga-all', 'ga-history'].map(count), [25, 9, 14, 2, 0, 0]);
}

// 7. A quiz for a friend: the message gives the same questions back, and a wrong or cut message says what to do.
{
  const {addressOf, makeCode, readCode} = await import('./dist/friend-quiz.js'), {askedKey, canGenerate, freshMix} = await import('./dist/question-supply.js'), {allChapters} = await import('./dist/aptitude.js');
  const chapters = allChapters(), made = freshMix({asked: {}}, chapters.filter(c => canGenerate(c.id)), {count: 10, tier: [1, 2, 3], onlyNew: true}), written = chapters.flatMap(c => Object.values(c.levels || {}).flat()).filter((_, i) => i % 97 === 0).slice(0, 10);
  const questions = [...made, ...written], addresses = questions.map(addressOf);
  assert(addresses.every(Boolean), 'A question without an address');
  const code = makeCode({title: 'Mixed <b>quiz</b>', name: 'Riya*', sec: 312, bits: '10'.repeat(questions.length / 2), addresses, keys: questions.map(askedKey)});
  const back = readCode('Can you beat me?\n\n' + code + '\n\nSent from my phone');
  assert(!back.error, back.error);
  assert.deepEqual(back.questions.map(q => [q.q, q.choices, q.ans, q.explain]), questions.map(q => [q.q, q.choices, q.ans, q.explain]));
  assert.deepEqual([back.name, back.score, back.sec], ['Riya', questions.length / 2, 312]); assert(!/[<>]/.test(back.title));
  assert.match(readCode('hello').error, /no quiz/); assert.match(readCode(code.slice(0, -30)).error, /not complete/); assert.match(readCode('').error, /no quiz/);
  const forged = list => 'DRQ1-' + btoa(JSON.stringify(list)).replace(/\+/g, '-').replace(/\//g, '.').replace(/=+$/, '');
  for (const list of [['t', 'n', 1, '11111', ['m:x.1.1', 'w:no', 'm:', 'w:', 'm:__proto__'], 'z'], ['t', 'n', 1, '1', ['w:a'], 'z'], {a: 1}, ['t', 'n', 1, '1'.repeat(41), Array(41).fill('w:a'), 'z']]) assert(readCode(forged(list)).error, 'A forged code must not open');
}

// 8. The weekly report counts seven days, and the message has no more than that.
{
  const {weekFacts, weekText} = await import('./dist/week-report.js'), at = Date.parse('2027-01-02T12:00:00');
  const state = {dayStats: {'2026-12-26': {total: 50, right: 50, sec: 60}, '2026-12-27': {total: 10, right: 5, sec: 600}, '2027-01-02': {total: 10, right: 9, sec: 300}}, playedDays: {'2026-12-27': true, '2027-01-01': true, '2027-01-02': true}, topicStats: {a: {label: 'Averages', category: 'aptitude', lastAt: at, recent: [1, 1, 1, 1]}, b: {label: 'Percentages', category: 'aptitude', lastAt: at, recent: [0, 0, 1]}, c: {label: 'Old topic', category: 'aptitude', lastAt: 1, recent: [0, 0, 0]}}};
  const w = weekFacts(state, '2027-01-02');
  assert.deepEqual([w.total, w.right, w.pct, w.min, w.played, w.streak, w.from, w.strong.map(t => t.name), w.weak.map(t => t.name)], [20, 14, 70, 15, 3, 2, '2026-12-27', ['Averages'], ['Percentages']]);
  const text = weekText(state, '2027-01-02', {shortDate: d => d, countOf: (n, word) => n + ' ' + word + (n === 1 ? '' : 's'), name: 'Asha'});
  for (const part of ['*Asha’s week on DailyReasoning*', 'Days studied: 3 of 7', 'Questions: 20, 70% right (last week 100%)', 'Time on questions: 15 minutes', 'Good at: Averages', 'Needs help with: Percentages', 'Streak: 2 days in a row']) assert(text.includes(part), part + '\n' + text);
  assert(!text.includes('Old topic'));
}

// 9. Reading aloud: signs become words, a decimal is not cut, and each piece has one language.
{
  const {pieces, spoken} = await import('./dist/read-aloud.js');
  assert.equal(spoken('25% of ₹1,200 = ?'), '25 percent of 1,200 rupees equals?'); assert.equal(spoken('7² + 3'), '7 squared plus 3'); assert.equal(spoken('At 3:00 the ratio is 2:3'), "At 3 o'clock the ratio is 2 to 3"); assert.equal(spoken('4:25 PM'), '4 25 PM'); assert.equal(spoken('12 − 5 ≠ 8'), '12 minus 5 is not equal to 8');
  const list = pieces(['The price is 2.5 times more. Find it.', 'इसका उत्तर 12 है।']);
  assert.deepEqual(list.map(p => p.lang), ['en-IN', 'hi-IN']); assert(list[0].text.includes('2.5 times'));
  assert.equal(pieces(['Long sentence number one. '.repeat(40)]).every(p => p.text.length <= 200), true);
}
console.log('Study tools: mock history, reasons, notes, reports, speed maths, word cards, current affairs, friend quiz, weekly report and reading aloud are right.');
