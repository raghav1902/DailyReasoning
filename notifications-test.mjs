/* The reminders: node notifications-test.mjs */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildNotificationPlan, inWords, learnedFacts, testMessage, usedWords, CHANNELS, EXAM_DAYS, NOTIFICATION_IDS, REMINDER_KEYS, TOPIC_KEYS} from './dist/notifications.js';
import {allChapters} from './dist/aptitude.js';
import {loadLanguage, tr} from './dist/i18n.js';
import {buildStudyPlan, addDays} from './dist/study-plan.js';
import {renderSettingsView} from './dist/settings-ui.js';

// 2 January 2027 is a Saturday.
const today = '2027-01-02', now = new Date(today + 'T10:00:00'), ON = {notifDaily: true, notifStreakSaver: true, notifExam: true, notifTime: '19:00'};
const key = d => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
const chapters = Object.values(allChapters()), learned = learnedFacts(chapters.slice(0, 6));
const facts = ({lessons = 14, examDate = '', due = 0, goal = 3} = {}) => ({
  examName: 'Campus placement',
  study: buildStudyPlan({lessons: Array.from({length: lessons}, (_, i) => ({id: 'l' + i, title: 'Lesson', sittings: 4})), goal, level: 2, today, examDate}),
  lesson: {title: 'Percentages', number: 1, total: 14},
  questionFor: day => ({text: 'Question for ' + day, choices: ['1', '2', '3', '4']}),
  dueBy: () => due, learned, week: null
});
const plan = ({settings = ON, examDate = '', solved = false, streak = 4, at = now, used, shields = 0, ...rest} = {}) =>
  buildNotificationPlan({state: {player: {examDate}, settings, streakShields: shields}, todaySolved: solved, streakCount: streak, now: at, used, facts: facts({examDate, ...rest})});
const kinds = p => p.previews.map(x => x.kind), only = (...keys) => ({...ON, notifStreakSaver: false, notifExam: false, ...Object.fromEntries(TOPIC_KEYS.map(k => [k, keys.includes(k)]))});

// Off means nothing at all
assert.equal(plan({settings: {}}).notifications.length, 0); assert.equal(testMessage(plan({settings: {}})), undefined);

// Every message has an id we can take back, a channel that exists, a future time, and an icon that is in the Android project and kept in the release build
const KINDS = new Set();
for (const o of [{}, {due: 3}, {examDate: addDays(today, 60)}, {settings: only('notifWorkout')}, {settings: {notifStreakSaver: true}}]) {
  const p = plan(o); assert.equal(p.notifications.length, p.previews.length); assert.equal(new Set(p.notifications.map(n => n.id)).size, p.notifications.length);
  for (const n of p.notifications) { assert(NOTIFICATION_IDS.includes(n.id)); assert(CHANNELS.some(c => c.id === n.channelId)); assert(n.schedule.at > now); assert(n.title && n.body); KINDS.add(n.smallIcon);
    // Without the long text, Android cuts the message to one line and it cannot be opened up
    assert(n.largeBody.startsWith(n.body));
    // Anywhere else, or left out, and Android opens its alarm settings after every session
    assert.equal(n.isExactNotification, false); assert.equal(n.schedule.allowWhileIdle, true); }
}
{ const f = {...facts(), week: {total: 40, pct: 70, change: 5}}, p = buildNotificationPlan({state: {settings: ON}, now, facts: f}); assert.deepEqual(p.previews.filter(x => x.kind === 'week').map(x => x.at.getDay()), [0]); p.notifications.forEach(n => KINDS.add(n.smallIcon)); }
assert.deepEqual([...KINDS].sort(), ['exam', 'lesson', 'pause', 'question', 'recall', 'review', 'streak', 'week', 'workout'].map(k => 'ic_note_' + k));
const res = f => fs.readFileSync(new URL('./android/app/src/main/res/' + f, import.meta.url), 'utf8');
for (const icon of [...KINDS, JSON.parse(fs.readFileSync(new URL('./capacitor.config.json', import.meta.url))).plugins.LocalNotifications.smallIcon]) {
  const colours = res(`drawable/${icon}.xml`).match(/#[0-9a-f]{6,8}/gi); assert(colours.length && colours.every(c => c === '#ffffff'), icon + ' must be white on clear');
}
assert.match(res('raw/keep.xml'), /tools:keep="@drawable\/ic_note\*"/);

// One daily message a day at most. Only the streak alert may share its day.
for (const o of [{}, {due: 3}, {examDate: addDays(today, 7)}, {examDate: addDays(today, 3)}]) {
  const days = plan(o).previews.filter(x => x.kind !== 'streak').map(x => key(x.at)); assert.equal(new Set(days).size, days.length); assert(plan(o).previews.filter(x => x.kind === 'streak').length <= 1);
}
// The last message never lands on an exam day, and does not promise silence while the countdown goes on
const pause = o => plan(o).previews.find(x => x.kind === 'pause');
assert.match(pause().body, /^No more reminders/); assert.match(pause({examDate: addDays(today, 60)}).body, /^Only your exam countdown/); assert.match(pause({examDate: addDays(today, 3)}).body, /^No more reminders/);
for (const left of [7, 14]) assert.equal(pause({examDate: addDays(today, left)}), undefined);
{ const settings = {notifStreakSaver: true, notifExam: true}; assert(pause({settings, examDate: addDays(today, 20)})); assert.equal(pause({settings, examDate: addDays(today, 2)}), undefined); }
// Studied today: nothing more today, apart from an exam day
assert(plan({solved: true}).previews.every(x => key(x.at) > today));

// Exam countdown: each day once, at the chosen time, and on the morning itself before the learner leaves
for (const left of [60, 30, 14, 7, 3, 1, 0, 10, 45]) {
  const examDate = addDays(today, left), exam = plan({examDate, at: new Date(today + 'T06:00:00')}).previews.filter(x => x.kind === 'exam');
  assert.deepEqual(exam.map(x => key(x.at)), EXAM_DAYS.filter(n => n <= left).map(n => addDays(examDate, -n)));
  exam.forEach((x, i) => { const n = EXAM_DAYS.filter(d => d <= left)[i]; assert.equal(x.time, n ? '19:00' : '07:00'); if (n > 1) assert.match(x.title, new RegExp(`^${n} days to Campus placement$`)); });
}
assert.equal(plan({examDate: addDays(today, -1)}).previews.some(x => x.kind === 'exam'), false);
assert.equal(plan({examDate: 'soon'}).previews.some(x => x.kind === 'exam'), false);
assert.equal(plan({examDate: addDays(today, 30), settings: {...ON, notifExam: false}}).previews.some(x => x.kind === 'exam'), false);

// Topic switches: what is off is never talked about, and with all of them off the Daily Workout is offered
for (const [topic, kind] of [['notifLesson', 'lesson'], ['notifQuestion', 'question'], ['notifReview', 'review'], ['notifRecall', 'recall'], ['notifWorkout', 'workout']]) {
  assert.deepEqual([...new Set(kinds(plan({settings: only(topic), due: 2})))], [kind, 'pause']);
  assert.equal(kinds(plan({settings: {...ON, notifWorkout: true, [topic]: false}, due: 2})).includes(kind), false);
}
assert.deepEqual([...new Set(kinds(plan({settings: only()})))], ['workout', 'pause']);
assert.equal(kinds(plan({due: 0})).includes('review'), false); assert.equal(kinds(plan()).includes('workout'), false);

// No repeats. A learner who leaves it until the evening every day for four months gets each message, and the words that were sent are remembered.
const nameless = x => x.replace(/\d+/g, '#'), DAYS = 120;
const live = ({streakFrom = 20, ...o} = {}) => {
  const got = []; let saved = null;
  for (let d = 0; d < DAYS; d++) {
    const at = new Date(now); at.setDate(at.getDate() + d);
    // The app plans several times a day. Planning again must not change what is about to arrive.
    const again = () => plan({...o, at, streak: streakFrom + d, used: usedWords(saved, at)}), p = again(); saved = p.words;
    assert.deepEqual(again().previews, p.previews); saved = JSON.parse(JSON.stringify(saved));
    got.push(...p.previews.map((x, i) => ({...x, keys: p.words.ahead[i].keys})).filter(x => key(x.at) === key(at)));
  }
  return got;
};
const gap = (list, text) => { const last = new Map(); let least = Infinity; list.forEach((x, i) => { const t = text(x); if (last.has(t)) least = Math.min(least, i - last.get(t)); last.set(t, i); }); return least; };
for (const settings of [{...ON, notifExam: false}, {...only('notifLesson'), notifStreakSaver: true}, only('notifLesson', 'notifQuestion'), only('notifRecall'), only('notifWorkout'), {...ON, notifExam: false, notifWorkout: true}]) {
  const got = live({settings, due: 2}), daily = got.filter(x => x.kind !== 'streak'); assert.equal(daily.length, DAYS);
  const kinds = new Set(daily.map(x => x.kind));
  // The same lesson for four months, and still eleven messages in between at the least
  assert(gap(daily, x => x.title) >= 11, 'A title is back after ' + gap(daily, x => x.title)); assert(gap(daily, x => x.title + x.body) >= (kinds.size > 1 || !kinds.has('recall') ? 50 : learned.length), 'A message is back after ' + gap(daily, x => x.title + x.body));
  if (kinds.size > 1) assert.equal(daily.some((x, i) => i && x.kind === daily[i - 1].kind), false);
  // Every fact to remember comes once before one of them comes again
  const recall = daily.filter(x => x.kind === 'recall'); if (recall.length) assert(gap(recall, x => x.body) >= Math.min(learned.length, recall.length));
  const streak = got.filter(x => x.kind === 'streak' && !/makes it \d+ days/.test(x.title)); if (streak.length) { assert(gap(streak, x => nameless(x.title)) >= 7); assert(gap(streak, x => nameless(x.body)) >= 7); }
}
// A fact does not come back sooner because new lessons added more of them
{ let used = {}; const seen = new Set(); for (let d = 0; d < 24; d++) { const at = new Date(now); at.setDate(at.getDate() + d); const p = buildNotificationPlan({state: {settings: only('notifRecall')}, now: at, used, facts: {learned: learnedFacts(chapters.slice(0, 5 + Math.floor(d / 4)))}}), x = p.previews[0]; assert.equal(x.kind, 'recall'); assert(!seen.has(x.body), x.body); seen.add(x.body); used = usedWords({used, ahead: p.words.ahead.slice(0, 1)}, new Date(+x.at + 1)); } }
// What was planned and then taken back was never read, so it does not count as used
{ const p = plan(), first = p.words.ahead[0]; assert.deepEqual(usedWords(p.words, now), {}); assert.deepEqual(Object.keys(usedWords(p.words, new Date(first.at))).sort(), [...first.keys].sort()); assert.deepEqual(usedWords({used: {old: 1, bad: 'x'}}, now), {}); assert.deepEqual(usedWords(null, now), {}); }
// Too few facts to remember would come round again at once, so they wait
assert.equal(buildNotificationPlan({state: {settings: only('notifRecall')}, now, facts: {learned: learned.slice(0, 9)}}).previews.some(x => x.kind === 'recall'), false);

// The note after a day and a half away comes at the time they chose, whenever they were last here
for (let h = 0; h < 24; h++) for (const solved of [true, false]) for (const notifTime of ['08:00', '19:00', '23:30']) { const at = new Date(today + 'T00:20:00'); at.setHours(h);
  const x = plan({settings: {notifStreakSaver: true, notifTime}, at, solved}).previews.find(x => x.kind === 'pause'), away = (x.at - at) / 36e5; assert.equal(x.time, notifTime); assert(away >= 36 && away < 72, h + 'h: ' + away); }

// A streak that a shield would save does not end at midnight
for (let d = 0; d < 14; d++) for (const streak of [1, 4, 6, 29]) { const at = new Date(now); at.setDate(at.getDate() + d);
  const one = o => plan({settings: {notifStreakSaver: true}, at, streak, ...o}).previews.find(x => x.kind === 'streak'), said = x => x.title + ' ' + x.body;
  assert.doesNotMatch(said(one({shields: 1})), /midnight|needs/); assert.doesNotMatch(said(one({})), /shield/);
  // After 20:00 with nothing done, today costs the shield and counts in the streak. Without one, there is nothing left to save.
  at.setHours(21); assert.equal(one({}), undefined); assert.match(said(one({shields: 1})), new RegExp(`\\b(${streak + 1}|${streak + 2}|full)\\b`)); }

// It fits on a lock screen, and all of it is there in Hindi. Questions are in the language of their lesson already.
{
  assert.equal(await loadLanguage('hi'), true);
  const real = new Map(), long = []; let saved = null;
  for (let c = 0; c < chapters.length; c++) {
    const examDate = ['', addDays(today, 200), addDays(today, 45)][c % 3];
    const ch = chapters[c], lesson = {title: ch.title, about: ch.subtitle, number: 2, total: 14};
    for (let d = c % 4; d < 12; d += 4) { const at = new Date(now); at.setDate(at.getDate() + d + c);
      const p = buildNotificationPlan({state: {player: {examDate}, settings: {...ON, notifWorkout: true}, streakShields: d % 2}, streakCount: 1 + d, hardestMech: d % 2 ? '' : 'Arrow Alley', now: at, used: usedWords(saved, at),
        facts: {...facts({examDate, lessons: d % 5 ? 14 : 1}), examName: c % 2 ? '' : 'SSC CGL', lesson, learned: learnedFacts(chapters.slice(c, c + 6)), questionFor: null, dueBy: () => d % 4, dueFrom: () => [ch.title, 'Percentages'], week: {total: 40, pct: 70, change: [9, -9, 0, null][d % 4]}}}); saved = p.words;
      for (const x of p.previews) { real.set(x.title, x.kind); if (x.kind !== 'recall') real.set(x.body, x.kind); if (x.title.length > 52) long.push(x.title); } }
  }
  for (const q of [{topic: 'Percentages', maths: true}, {topic: 'Vectors and three-dimensional geometry'}, {}]) { let saved = null; for (let d = 0; d < 20; d++) { const at = new Date(now); at.setDate(at.getDate() + d); const p = buildNotificationPlan({state: {settings: only('notifQuestion')}, now: at, used: usedWords(saved, at), facts: {questionFor: () => ({text: '2 + 2', ...q})}}); saved = p.words; p.previews.forEach(x => { real.set(x.title, x.kind); if (x.title.length > 52) long.push(x.title); }); } }
  assert(real.size > 400, 'Only ' + real.size); assert.deepEqual(long, []);
  // A lesson about English words names them, and its line stays in English.
  const english = [...real.keys()].filter(x => /[A-Za-z]{2,}/.test(x) && !/'\w+'/.test(x) && (inWords(x, tr).match(/\b(the|is|of|to|and|your|you|it|one|for|on|in|last|next|this|today|day|days|question|questions|lesson|week)\b/gi) || []).length);
  assert.deepEqual(english.slice(0, 12), [], english.length + ' of ' + real.size + ' without Hindi');
  assert.equal(inWords('n(n + 1) / 2 · 1 to 20 = 20 × 21 / 2 = 210.', tr).split(' · ')[0], 'n(n + 1) / 2');
  await loadLanguage('en');
}

// Days left are counted from the day the message arrives, and never past the exam
for (const left of [20, 5]) {
  const examDate = addDays(today, left), lessons = plan({settings: only('notifLesson'), examDate}).previews.filter(x => x.kind === 'lesson'); assert.equal(lessons.length, 7);
  for (const x of lessons) { const real = (Date.parse(examDate) - Date.parse(key(x.at))) / 864e5, said = x.body.match(/(\d+) days? to your exam/); if (said) assert.equal(Number(said[1]), real); }
  assert(lessons.some(x => /to your exam/.test(x.body)));
}
// The finish date moves on with the day too: it is never before the message that names it
for (const x of plan({settings: only('notifLesson'), lessons: 1}).previews.filter(x => x.kind === 'lesson')) { const said = x.body.match(/on course for (.+)\./); if (said) assert(new Date(said[1] + ' 2027 23:59') >= x.at, x.body); }

// The test message is the next real one: same words, answers, icon, channel and place to open
for (const o of [{settings: only('notifQuestion')}, {settings: {notifStreakSaver: true}}, {examDate: addDays(today, 30)}]) {
  const p = plan(o), {id, schedule, ...sent} = testMessage(p, now), {id: _, schedule: __, ...next} = p.notifications[0];
  assert.deepEqual(sent, next); assert.equal(id, 105); assert.equal(schedule.allowWhileIdle, true); assert.equal(+schedule.at, +now + 1500);
}
assert.match(testMessage(plan({settings: only('notifQuestion')}), now).largeBody, /\nA\) 1 {3}B\) 2 {3}C\) 3 {3}D\) 4$/);

// What the page promises is what the plan does
const page = settings => renderSettingsView({state: {settings, player: {}}, sub: 'notifications', totalDone: 0, starsTotal: 0, notifPlan: plan({settings})});
assert.match(page(ON), /One message a day\. A second comes in the evening only if your streak is about to end/);
assert.match(page({...ON, notifStreakSaver: false}), /One message a day at most/);
assert.match(page({notifStreakSaver: true}), /Only the alerts you choose below/); assert.match(page({}), /Off\. You will not get any message/);
assert(REMINDER_KEYS.every(k => page(ON).includes(`data-setting="${k}"`)));
// The page itself is all there in Hindi, and nothing of a sentence is dropped
assert.equal(await loadLanguage('hi'), true);
for (const settings of [ON, {...ON, notifStreakSaver: false}, {notifStreakSaver: true}, {}]) {
  const words = page(settings).replace(/<ul class="noteList[\s\S]*?<\/ul>/, '').match(/>[^<>]*[A-Za-z]{2}[^<>]*</g).map(x => x.slice(1, -1).trim());
  assert.deepEqual(words.filter(x => /[A-Za-z]{2}/.test(tr(x).replace('Android', ''))), []);
}
assert.match(tr('One message a day. A second comes in the evening only if your streak is about to end'), /दूसरा/);
await loadLanguage('en');
console.log('Reminders: one a day, exam days, topics, wording, test message and phone icons all hold.');
