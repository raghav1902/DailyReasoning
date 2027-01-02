// Free and Pro: the daily numbers, the free days, the monthly questions and what is said about them. Run with: node plan-test.mjs
import assert from 'node:assert/strict';
globalThis.location = {hostname: 'localhost', protocol: 'http:', hash: ''};
const plan = await import('./dist/plan.js'), {FREE, MONTH_PARTS, PART_SIZE} = plan;
const {mockIsOpen, dailyHintsFor} = await import('./dist/store.js');
const {appConfig} = await import('./dist/config.js');
const {monthPart, askedKey, markAsked} = await import('./dist/question-supply.js');
const {curriculum} = await import('./dist/aptitude.js');
const {validateRuntimeQuestion} = await import('./dist/learning-engine.js').then(m => 'validateRuntimeQuestion' in m ? m : import('./dist/aptitude.js'));
const today = '2027-01-02', now = Date.parse(today + 'T12:00:00Z'), DAY = 864e5;

// The daily numbers go down one by one, stop at zero, and are full again the next day.
{
  const s = {};
  for (const kind of ['levels', 'questions']) {
    for (let used = 0; used < FREE[kind]; used++) { assert.equal(plan.leftToday(s, kind, today), FREE[kind] - used); plan.countUse(s, kind, today); }
    assert.equal(plan.leftToday(s, kind, today), 0); plan.countUse(s, kind, today); assert.equal(plan.leftToday(s, kind, today), 0);
  }
  assert.deepEqual(s.planUse.full, [today], 'a day is counted once, whichever number ran out');
  assert.equal(plan.leftToday(s, 'levels', '2027-01-03'), FREE.levels);
  plan.countUse(s, 'levels', '2027-01-03'); assert.deepEqual(s.planUse.full, [today], 'the record of full days survives the new day');
}
// Nobody meets a limit that cannot be removed: with nothing on sale and no localhost, everything is open.
{
  globalThis.location.hostname = 'dailyreasoning.example';
  const s = {planUse: {day: today, levels: 99, questions: 999, full: []}};
  assert.equal(plan.limitsOn(), false); assert.equal(plan.leftToday(s, 'levels', today), Infinity); assert.equal(mockIsOpen({}, 'infosys-sp-mock-1'), true); assert.equal(plan.months(s, today).open, '2027-01');
  globalThis.location.hostname = 'localhost';
  assert.equal(plan.leftToday(s, 'levels', today), 0);
}
// The free days: once only, they open everything, they run out by themselves, and that is said once.
{
  const s = {};
  assert.equal(plan.trialReady(s), true); assert.equal(mockIsOpen(s, 'infosys-sp-mock-1'), false); assert.equal(dailyHintsFor(s), appConfig.freeHints);
  assert.equal(plan.startTrial(s), true); assert.equal(plan.trialDaysLeft(s), appConfig.proTrialDays);
  assert.equal(plan.leftToday(s, 'questions', today), Infinity); assert.equal(mockIsOpen(s, 'infosys-sp-mock-1'), true); assert.equal(dailyHintsFor(s), appConfig.examPackHints);
  assert.equal(plan.startTrial(s), false, 'the free days cannot be started twice');
  const after = Date.now() + appConfig.proTrialDays * DAY + 1;
  assert.equal(plan.hasPlan(s, after), false); assert.equal(plan.trialDaysLeft(s, after), 0);
  assert.equal(plan.trialJustEnded(s), false, 'not while they run'); assert.equal(plan.trialJustEnded(s, after), true); assert.equal(plan.trialJustEnded(s, after), false);
}
// A plan that was bought. The date on the card is the first one, and it starts again after a gap.
{
  const s = {};
  plan.setPro(s, 'monthly', {now}); assert.equal(plan.hasPlan(s), true); assert.equal(s.pro.since, now); assert.equal(plan.trialReady(s), false);
  plan.setPro(s, 'yearly', {now: now + 9 * DAY}); assert.deepEqual([s.pro.plan, s.pro.since], ['yearly', now]);
  plan.setPro(s, '', {now: now + 10 * DAY}); assert.equal(s.pro.plan, 'yearly', 'Google Play does not say which plan it is, so the one we know stays');
  s.planUse = {day: today, levels: 40, questions: 200, full: [today]};
  plan.endPro(s); assert.deepEqual([plan.hasPlan(s), s.pro.plan, s.pro.since], [false, '', 0]); assert.equal(plan.leftToday(s, 'levels', today), FREE.levels, 'the day starts again'); assert.deepEqual(s.planUse.full, [today]);
  assert.equal(plan.planJustEnded(s), true); assert.equal(plan.planJustEnded(s), false); assert.equal(plan.trialReady(s), false, 'the free days come before the first payment, not after the last');
  plan.setPro(s, '', {now: now + 60 * DAY, since: now + 59 * DAY}); assert.deepEqual([s.pro.plan, s.pro.since], ['', now + 59 * DAY]); assert.equal(plan.planJustEnded(s), false);
}
// What is said about Pro is true for this learner, and says so when Free is enough.
{
  const fit = (state, more = {}) => plan.planFit({state, today, done: 14, total: 3600, ...more});
  assert.equal(fit({}).worth, false); assert.match(fit({}).note, /none of the last 7 days/);
  const busy = {planUse: {day: today, levels: 0, questions: 0, full: ['2026-12-20', '2026-12-29', '2026-12-31', today]}};
  assert.equal(plan.daysAtLimit(busy, today), 3); assert.equal(fit(busy).worth, true); assert.match(fit(busy).title, /3 of the last 7 days/);
  const exam = fit({}, {examDays: 58}); assert.equal(exam.worth, true); assert.match(exam.note, new RegExp(`${14 + 58 * FREE.levels} of 3,600`));
  assert.equal(fit({}, {examDays: 58, done: 3590}).worth, false, 'few levels are left, so the exam is no reason');
  assert.equal(fit({}, {examDays: 300}).worth, false);
  assert.match(fit({}, {examDays: 1}).note, /in 1 day\./);
}
// New questions every month: Pro on the 1st, Free a month later, in every month of the year.
{
  assert.deepEqual([plan.shiftMonth('2027-01', -1), plan.shiftMonth('2026-12', 1), plan.shiftMonth('2027-03', -1)], ['2026-12', '2027-01', '2027-02']);
  assert.deepEqual(plan.months({}, today), {now: '2027-01', open: '2026-12', waiting: '2027-01', opensOn: '2027-02-01'});
  assert.deepEqual(plan.months({pro: {active: true}}, '2026-12-31'), {now: '2026-12', open: '2026-12', waiting: '', opensOn: '2027-01-01'});
  assert.equal(plan.monthName('2027-01'), 'January');
  const s = {}; assert.equal(plan.nextPart(s, '2027-01'), 0);
  plan.keepMonthScore(s, '2027-01', 0, 7); plan.keepMonthScore(s, '2027-01', 0, 4); assert.deepEqual(plan.monthScores(s, '2027-01'), [7, -1, -1, -1], 'the best score stays');
  for (let i = 1; i < MONTH_PARTS; i++) plan.keepMonthScore(s, '2027-01', i, 5); assert.equal(plan.nextPart(s, '2027-01'), -1);
  for (let m = 1; m < 9; m++) plan.keepMonthScore(s, plan.shiftMonth('2027-01', m), 0, 1); assert.equal(Object.keys(s.monthSets).length, 6);

  // The 40 questions of a month are 40 different ones, the same on every phone, and other ones than last month's.
  const player = {age: 22, prepGoal: 'placement', prepTrack: 'campus', learningGoal: 'aptitude'}, chapters = curriculum(player);
  const month = key => Array.from({length: MONTH_PARTS}, (_, part) => monthPart({player}, chapters, key, part));
  const jan = month('2027-01'), all = jan.flat(), keys = all.map(askedKey);
  assert.deepEqual(jan.map(p => p.length), Array(MONTH_PARTS).fill(PART_SIZE)); assert.equal(new Set(keys).size, 40);
  for (const q of all) assert(validateRuntimeQuestion(q, 'mixed'), q.q);
  const answered = {player}; all.forEach(q => markAsked(answered, q));
  assert.deepEqual(monthPart(answered, chapters, '2027-01', 2).map(askedKey), jan[2].map(askedKey), 'going through a part again shows the same questions');
  const other = new Set(month('2027-02').flat().map(askedKey)); assert(keys.filter(k => other.has(k)).length <= 2, 'February repeats January');
}
// Saved data from another app, a broken file or a curious person never opens Pro by accident.
{
  for (const bad of [null, 'yes', 7]) assert.equal(plan.sanitizePro(bad), null);
  assert.deepEqual(plan.sanitizePro({active: 'true', plan: 'forever', since: -4, trialEnds: 'x', endSeen: 1}), {active: false, plan: '', since: 0, trialEnds: 0, endSeen: false, paid: false, ended: false, autoPay: '', onHold: false, asked: ''});
  assert.equal(plan.sanitizePro({active: true, onHold: true, autoPay: 'maybe'}).onHold, false, 'a plan is never on and waiting for its payment at once');
  assert.equal(plan.sanitizePlanUse({day: 'today'}), null);
  assert.deepEqual(plan.sanitizePlanUse({day: today, levels: '3', questions: -1, full: ['x', today]}), {day: today, levels: 3, questions: 0, full: [today]});
  assert.deepEqual(plan.sanitizeMonthSets({'2027-01': [3, 99, 'x'], soon: [1], '2027-02': 4}), {'2027-01': [3, PART_SIZE, -1, -1]});
}
// A backup never carries a plan to another phone: Google Play says who has paid.
{
  const {sanitizeBackupPayload, migrateState} = await import('./dist/profiles.js');
  const state = migrateState({experience: 'Beginner', stars: {1: 3}, pro: {active: true, plan: 'yearly', since: now, trialEnds: 0, endSeen: false}}, today, false);
  assert.equal(state.pro?.active, true, 'this phone keeps its own plan');
  assert(!sanitizeBackupPayload({stars: {1: 3}, pro: {active: true}})?.pro?.active, 'a backup file does not open Pro');
}
console.log('Free limits, free days, plans, monthly questions and their saved data passed.');
