/* Reminders, planned on the device with no server.

   The promise to the learner:
   - One message a day, at the time they chose, and only on days they have not studied yet.
   - One evening alert, only while there is a streak to lose.
   - Every message is about their own work: the next lesson, a real question, a mistake that is due, something from a lesson
     they have read, the exam date.
   - No wording comes back until every other way of saying it has had its turn (see wordsFor).
   - After a week of silence there is one last message, and then only the exam countdown, if it is on. No guilt, no fake urgency.
   The app plans again after every session, so what is written here is still true when it arrives. */
import { ageFromDob, ageGroupFromAge, effectiveReminderTime } from './profiles.js';
import { addDays } from './study-plan.js';
export { ageFromDob, ageGroupFromAge };

const WEEK = 7, SUNDAY = 0;
export const EXAM_DAYS = [60, 30, 14, 7, 3, 1, 0];
export const REMINDER_KEYS = ['notifDaily', 'notifStreakSaver', 'notifExam'];
/* What the daily message can be about. The learner can switch each one off. */
const TOPICS = { notifLesson: 'lesson', notifQuestion: 'question', notifReview: 'review', notifRecall: 'recall', notifWorkout: 'workout' };
export const TOPIC_KEYS = Object.keys(TOPICS);
export const remindersOn = settings => REMINDER_KEYS.some(k => settings?.[k]);
/* Ids in use, so that a new plan can first take back the old one. 105 is the test message. */
export const NOTIFICATION_IDS = [101, 102, 103, 104, 105, ...Array.from({ length: WEEK }, (_, i) => 111 + i), ...EXAM_DAYS.map((_, i) => 121 + i)];
export const CHANNELS = [
  { id: 'study', name: 'Study reminders', description: 'Your next lesson, a question or your week', importance: 3 },
  { id: 'streak', name: 'Streak', description: 'In the evening, when a streak is about to end', importance: 3 },
  { id: 'exam', name: 'Exam countdown', description: 'The days that matter before your exam', importance: 4 }
];

/* This stands on the message itself, not inside `schedule`. Without it the plugin asks for exact alarms, and Android opens a
   settings screen each time the plan is saved. `allowWhileIdle` lets a message come near its time while the phone sleeps. */
const INEXACT = { isExactNotification: false };
const clock = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
const dayKey = d => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
const dayNumber = d => Math.floor(Date.parse(dayKey(d) + 'T12:00:00Z') / 86400000);
const longDate = key => new Date(key + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const count = (n, one, many = one + 's') => n + ' ' + (n === 1 ? one : many);

/* ---------- No repeats ---------- */
/* `used` holds the day on which each wording was last sent, by key. Of the versions that are true today, the one that was sent
   longest ago speaks, and one that was never sent goes first. Topics, and facts to remember, take their turns the same way.
   A version that does not fit today is left as an empty place in its list, so that the others keep their keys. */
function oldest(items, used, start = 0) {
  const order = items.map((item, i) => ({ item, last: used[item.key] ?? -1, i: (i - start % items.length + items.length) % items.length }));
  return order.sort((a, b) => a.last - b.last || a.i - b.i)[0]?.item;
}
/* One message picks its words through this, and keeps the keys so that they count as used only when it is sent. */
function wordsFor(used, n) {
  const keys = [];
  const pick = (name, list) => {
    const it = oldest(list.map((text, i) => ({ key: name + i, text })).filter(x => x.text), used, n);
    keys.push(it.key);
    return it.text;
  };
  return { keys, pick, among: items => { const it = oldest(items, used); keys.push(it.key); return it; } };
}
const FORGET_AFTER = 200;
/* What was really sent: the plan saved last time, up to now. What was still ahead has been taken back, so it does not count. */
export function usedWords(saved, now = new Date()) {
  const today = dayNumber(now), used = {};
  const note = (key, day) => { if (Number.isInteger(day) && today - day < FORGET_AFTER) used[key] = Math.max(day, used[key] ?? 0); };
  for (const [key, day] of Object.entries(saved?.used || {})) note(key, day);
  for (const { at, keys } of saved?.ahead || []) if (at <= +now) for (const key of keys) note(key, dayNumber(new Date(at)));
  return used;
}

function outsideQuietHours(s, date) {
  const eff = effectiveReminderTime({ ...s, notifTime: clock(date) });
  if (!eff.shifted) return date;
  const [h, m] = eff.time.split(':').map(Number), moved = new Date(date);
  moved.setHours(h, m, 0, 0);
  if (moved < date) moved.setDate(moved.getDate() + 1);
  return moved;
}

/* ---------- The words ---------- */
/* The longer a list, the later a version returns. Titles and bodies are picked apart from each other, so a body has to make sense
   under every title of its message. `pick(name, list)` takes the version whose turn it is. */
const LONG_NAME = 24;
/* The first versions add little to the name, so a long name still fits on one line. */
const withName = (name, short, more) => [...short, ...(name.length > LONG_NAME ? [] : more)];
const sentence = text => /[.?!)]$/.test(text) ? text : text + '.';

const lessonTitle = ({ title: x }, pick) => pick('lesson.title', withName(x,
    [`Next up: ${x}`, `${x} is next`, `Today: ${x}`, `On to ${x}`, `Time for ${x}`, `Now for ${x}`, `A look at ${x}`],
    [`${x}, in 5 minutes`, `Ready for ${x}?`, `Your next lesson: ${x}`, `Five minutes of ${x}`, `${x} is on your plan`, `One short lesson: ${x}`]));
/* `later` is how many days from now it arrives. A plan made today is read then, so days left and the finish date count from there. */
function lessonBody({ lesson, study }, pick, later) {
  const place = `Lesson ${lesson.number} of ${lesson.total}.`, left = study.exam ? study.exam.days - later : 0, after = study.lessons - 1;
  const always = [`${place} It opens at your next step.`, `${place} Five minutes is enough to start.`, `${place} A few questions, each with its reason.`,
    lesson.about && lesson.about.length <= 75 && `${place} ${sentence(lesson.about)}`];
  const last = `${place} This is the last one on your plan.`, finish = longDate(addDays(study.finish, later)), days = count(left, 'day');
  if (study.exam && left <= 0) return pick('lesson.any', always);
  if (study.exam && study.length + later > study.exam.studyDays) return pick('lesson.behind', [
    `${place} ${days} to your exam, so this one counts.`,
    after > 0 ? `${days} to your exam and ${count(study.lessons, 'lesson')} open. This is the next one.` : last,
    `${place} ${days} to your exam. Two sittings today help you catch up.`, ...always]);
  return pick('lesson.steady', [
    `${place} One short sitting keeps you on course for ${finish}.`,
    after > 0 ? `${place} Finish it and ${count(after, 'lesson')} ${after === 1 ? 'is' : 'are'} left on your plan.` : last,
    `${count(study.lessons, 'lesson')} to go. At this pace you finish on ${finish}.`, ...always]);
}

/* What a learner can be reminded of: the formulas, the trap and the key idea of the lessons they have read. */
const PLAIN_NOTES = ['Remember', 'Practice method'], ENOUGH_TO_RECALL = 10;
export function learnedFacts(chapters = []) {
  const seen = new Set();
  return chapters.flatMap(ch => [
    ...(ch.formulas || []).map(f => ({ type: 'formula', name: f.name, text: [f.expr, f.note].filter(Boolean).join(' · ') })),
    { type: 'trap', name: ch.title, text: ch.trap },
    !PLAIN_NOTES.includes(ch.noteTitle) && { type: 'idea', name: ch.noteTitle, text: ch.keyIdea }
  ].map((f, i) => ({ ...f, chapter: ch.id, key: `fact.${ch.id}.${i}` })).filter(f => f.name && f.text && !seen.has(f.text) && seen.add(f.text)));
}
/* In an order that jumps between lessons, and that stays the same when a lesson is added. */
const scatter = text => [...text].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
const mixed = facts => facts.map(f => [scatter(f.key), f]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const RECALL_TITLES = {
  formula: x => withName(x, [`Remember ${x}?`, `Recall ${x}`, `${x}, once more`], [`Quick recall: ${x}`, `Keep this: ${x}`, `One to keep: ${x}`, `From your lessons: ${x}`]),
  trap: x => withName(x, [`The trap in ${x}`, `Careful with ${x}`], [`${x}: the usual slip`, `Where ${x} goes wrong`, `A common slip in ${x}`]),
  idea: x => [`Remember this: ${x}`, `Worth keeping: ${x}`, `From your lessons: ${x}`]
};

/* Each one gets the facts, the two ways to choose (see wordsFor), the time it arrives (at) and how many days from now that is
   (later). It says nothing when there is nothing true to say. */
const MESSAGES = {
  lesson: (facts, { pick }, at, later) => facts.lesson && { open: 'lesson', title: lessonTitle(facts.lesson, pick), body: lessonBody(facts, pick, later) },
  question: ({ questionFor }, { pick }, at) => {
    const q = questionFor?.(dayKey(at));
    return q && {
      open: 'question',
      title: pick('question.title', [
        q.maths ? 'One question. No calculator.' : 'One question. Read it twice.', 'Before you scroll, try this', q.maths ? 'Can you do this in your head?' : 'Which one would you pick?',
        'Sixty seconds on the clock', !q.topic ? 'A question from your lessons' : q.topic.length > LONG_NAME ? `One from ${q.topic}` : `A question from ${q.topic}`, 'Work it out, then tap to check',
        'Have a free minute? Try this', 'Your question for today', 'See if you can get this one', 'One to think about', 'Ready to test yourself?', 'What is your answer to this?', 'A minute, a question, done']),
      body: q.text, more: q.text + (q.choices?.length ? '\n' + q.choices.map((c, i) => 'ABCD'[i] + ') ' + c).join('   ') : '')
    };
  },
  review: ({ dueBy, dueFrom }, { pick }, at) => {
    const due = dueBy?.(+at) || 0, from = dueFrom?.(+at) || [];
    return due > 0 && {
      open: 'review',
      title: pick('review.title', due === 1
        ? ['One question wants a rematch', 'One old mistake is due', 'A question you missed is back', 'Ready to get this one right?', 'Try this one once more', 'One question due for review', 'Round two for one question']
        : [`${due} questions want a rematch`, `${due} old mistakes are due`, `${due} questions you missed are back`, `${due} to get right this time`, `Try these ${due} once more`, `${due} questions due for review`, `Round two for ${due} questions`]),
      body: pick('review.body', ['Seeing a question again just before you forget it makes it stick.', 'Missed before. Today is a good day to fix that.',
        from.length > 0 && 'Topics: ' + from.slice(0, 2).join(' · '), 'You see the reason right after you answer.', 'A short round. You can stop at any point.'])
    };
  },
  recall: ({ learned = [] }, { pick, among }) => {
    if (learned.length < ENOUGH_TO_RECALL) return null;
    const fact = among(mixed(learned));
    return { open: 'chapter:' + fact.chapter, title: pick(`recall.${fact.type}`, RECALL_TITLES[fact.type](fact.name)), body: fact.text };
  },
  workout: (_, { pick }) => ({
    open: 'workout',
    title: pick('workout.title', ['Three rounds, three minutes', 'Warm up your mind', 'Memory, then words, then logic', 'Your Daily Workout is ready', 'A short stretch for your mind', 'Three small rounds for today',
      'Start with a memory round', 'A new workout for today', 'Ready for three short rounds?', 'A quick one for memory and logic', 'Three minutes, three puzzles']),
    body: pick('workout.body', ['Memory, words and logic. The Daily Workout is ready.', 'The puzzles are new every day.', 'One round of each: memory, words and logic.', 'Nothing to prepare. Open it and start.', 'It counts towards your streak.'])
  })
};
/* On Sundays. `change` is null when there was no week before this one to compare with. */
function weekMessage({ week }, { pick }) {
  if (!(week?.total > 0)) return null;
  const done = count(week.total, 'question'), change = week.change, points = count(Math.abs(change), 'point');
  return {
    kind: 'week', open: 'progress',
    title: pick('week.title', [`Your week: ${done}, ${week.pct}% right`, `${done} this week, ${week.pct}% right`, `Seven days, ${done}, ${week.pct}% right`, `${week.pct}% right this week, from ${done}`, `Your Sunday look back: ${done}`]),
    body: change === null || change === undefined ? pick('week.first', ['See which topics went best, and which to do next.', 'Open it to see how each topic went.', 'Every topic you practised is in there.'])
      : change > 2 ? pick('week.up', [`That is ${points} up on last week. See where it came from.`, `Up ${points} on last week. See which topics did it.`, `Last week was ${points} lower. See what changed.`])
      : change < -2 ? pick('week.down', ['Harder questions, or a tired week? See which topics slipped.', 'A little lower than last week. See which topic to look at first.', `${points} below last week. See where they went.`])
      : pick('week.same', ['Steady. See which topic to push next.', 'About the same as last week. See which topic could move it.', 'Level with last week. See where the next points are.'])
  };
}

/* The evening alert. `covered`: a shield would save the streak, so it does not end tonight. */
const ROUND_DAYS = { 7: 'a full week', 14: 'two full weeks', 30: '30 days', 60: '60 days', 100: '100 days', 200: '200 days', 365: 'a full year' };
function streakMessage(days, covered, { pick }) {
  const next = days + 1, round = ROUND_DAYS[next], open = 'question';
  const body = (...more) => pick('streak.body', [covered ? 'One question keeps your shield for another day.' : 'You have until midnight. One question counts.',
    'One question is enough, and it takes a minute.', 'Any question, lesson or puzzle counts.', ...more]);
  if (days === 1) return { open, title: pick('streak.second', ['Make it two days in a row', 'Day two is one question away', 'One question makes it two days', 'A second day in a row?', 'Yesterday was day one']), body: body() };
  if (round) return { open, title: `One question makes it ${round}`, body: `${days} days in a row so far. ${covered ? 'Tonight is a good time for one more.' : 'You have until midnight.'}` };
  return {
    open,
    title: pick('streak.title', [!covered && `Your ${days}-day streak ends at midnight`, `${days} days in a row. Is today ${next}?`, `Keep your ${days}-day streak tonight`,
      !covered && `Your ${days}-day streak needs one question`, `Day ${next} is still open`, `One question for day ${next}`, `${days} days so far. One more tonight?`]),
    body: body(covered ? 'Miss tonight and a shield is used. One question saves it.' : `One question tonight makes it ${next}.`, 'The question of the day is ready. Open it and answer.',
      'A short one will do. No full lesson needed.', 'Pick anything you like. It only has to be today.', 'It can be from your easiest topic.')
  };
}

/* The last message before the silence, and the one note for a learner who takes only the streak alert. */
function pauseMessage({ lesson }, hardest, examGoesOn, { pick }) {
  const silence = examGoesOn ? 'Only your exam countdown until you are back.' : 'No more reminders until you are back.';
  return {
    kind: 'pause', open: 'home',
    title: pick('pause.title', ['Your plan is on pause', 'The daily reminders stop here', 'Taking a break is fine', 'Your plan is saved as it was', 'Come back whenever you like']),
    body: silence + ' ' + pick('pause.body', ['Everything is where you left it.', 'One question is enough to start again.', hardest ? `${hardest} will be waiting.` : lesson ? 'Your next lesson stays ready.' : 'Your progress is safe.'])
  };
}
const awayMessage = (hardest, { pick }) => ({
  kind: 'pause', open: 'home',
  title: pick('away.title', ['Two minutes, one question?', 'A small start is enough', 'Back for one question?', 'Pick any one thing today', 'One question to get going again']),
  body: pick('away.body', ['Pick up where you left it. Nothing is lost.', 'One question or one lesson, you choose.', hardest ? `${hardest} beat you last time. Try it once more.` : 'Everything is where you left it.'])
});

function examMessage(left, { study, examName }, later) {
  const name = examName || 'your exam', todo = study?.lessons || 0;
  if (left === 0) return { title: `Today is ${examName || 'exam day'}`, body: 'Read every question twice. You have done the work.', open: 'home' };
  if (left === 1) return { title: 'Tomorrow is the day', body: 'Nothing new tonight. Skim your formulas, pack your bag, sleep early.', open: 'formulas' };
  if (left === 3) return { title: `3 days to ${name}`, body: 'One full mock today, then only review. Fresh beats tired.', open: 'mock' };
  const title = `${left} days to ${name}`;
  if (!todo) return { title, body: (study ? 'Lessons are done. ' : '') + 'Take a full mock and work on what it shows.', open: 'mock' };
  if (left <= 14) return { title, body: `${count(todo, 'lesson')} open. Finish the next one, then take a timed mock.`, open: 'mock' };
  // The faster pace was worked out for today. Read later, it may no longer be enough, so the plan itself has to say it.
  const slow = study.exam && study.length + later > study.exam.studyDays;
  const pace = study.better && !later ? `Moving to ${study.better.goal} a day covers ${study.better.fits ? 'all of them' : study.better.covered}.` : slow ? 'See on your plan what pace you need.' : 'You are on course.';
  return { title, body: `${count(todo, 'lesson')} to go at ${study.pace.goal} a day. ${pace}`, open: 'plan' };
}

/* ---------- The plan ---------- */
/* facts: {lesson, study, questionFor(day), dueBy(ms), dueFrom(ms), learned, week, examName}. Anything missing is simply not
   talked about. */
/* used: when each wording was last sent (usedWords). */
export function buildNotificationPlan({ state, todaySolved = false, streakCount = 0, hardestMech = '', facts = {}, used: sent = {}, now = new Date() }) {
  const s = state.settings || {}, eff = effectiveReminderTime(s), [hour, minute] = eff.time.split(':').map(Number);
  const saver = effectiveReminderTime({ ...s, notifTime: '20:00' }), [savH, savM] = saver.time.split(':').map(Number);
  const list = [], used = { ...sent };
  const add = (id, at, channelId, { kind, title, body, more, open, keys = [] }) => {
    for (const key of keys) used[key] = dayNumber(at);
    list.push({ id, at, channelId, kind: kind || channelId, title, body, more, open, keys });
  };
  /* A message with the keys of the words it chose, or nothing. */
  const written = (make, at) => { const words = wordsFor(used, dayNumber(at)), m = make(words); return m && { ...m, keys: words.keys }; };
  const onDay = (offset, h = hour, m = minute) => { const d = new Date(now); d.setDate(d.getDate() + offset); d.setHours(h, m, 0, 0); return d; };

  // The exam countdown takes the day's message on the days it speaks.
  const examDays = new Set(), exam = state.player?.examDate;
  if (s.notifExam && /^\d{4}-\d{2}-\d{2}$/.test(exam || '')) {
    const left = Math.round((Date.parse(exam + 'T12:00:00Z') - Date.parse(dayKey(now) + 'T12:00:00Z')) / 86400000);
    EXAM_DAYS.forEach((n, i) => {
      // On the day itself it comes early, before the learner leaves home.
      const at = n ? onDay(left - n) : outsideQuietHours(s, onDay(left, Math.min(hour, 7), hour < 7 ? minute : 0));
      if (left < n || at <= now) return;
      examDays.add(dayKey(at));
      add(121 + i, at, 'exam', examMessage(n, facts, left - n));
    });
  }

  if (s.notifDaily) {
    const topics = TOPIC_KEYS.filter(k => s[k] ?? k !== 'notifWorkout').map(k => TOPICS[k]);
    for (let i = 0; i < WEEK; i++) {
      const at = onDay(i);
      if (at <= now || (i === 0 && todaySolved) || examDays.has(dayKey(at))) continue;
      const about = kind => { const key = 'topic.' + kind, m = written(words => MESSAGES[kind](facts, words, at, i), at); return m && { ...m, kind, key, keys: [key, ...m.keys] }; };
      const message = (at.getDay() === SUNDAY && written(words => weekMessage(facts, words), at)) || oldest(topics.map(about).filter(Boolean), used) || about('workout');
      add(111 + i, at, 'study', message);
    }
    // The last one. If the exam is still ahead, its countdown goes on, and the message says so.
    const last = onDay(WEEK);
    if (!examDays.has(dayKey(last))) add(104, last, 'study', written(words => pauseMessage(facts, hardestMech, list.some(x => x.at > last), words), last));
  }

  if (s.notifStreakSaver) {
    // Studied today: the alert is for tomorrow evening. Finishing something tomorrow moves it on again.
    const late = onDay(0, savH, savM) <= now, at = onDay(todaySolved || late ? 1 : 0, savH, savM);
    // Nothing done today and the alert is for tomorrow: a shield has to cover today, or the streak is over by then. The covered
    // day counts in the streak.
    const missed = !todaySolved && late ? 1 : 0, shields = (Number(state.streakShields) || 0) - missed;
    if (streakCount > 0 && shields >= 0) add(103, at, 'streak', written(words => streakMessage(streakCount + missed, shields > 0, words), at));
    // Without the daily message, one note after a day and a half away, at the next time of day they chose, never in the night.
    // It does not promise a streak that may be gone.
    const soonest = Math.max(+now + 36 * 3600000, +at + 12 * 3600000), away = onDay([1, 2, 3].find(i => +onDay(i) >= soonest));
    if (!s.notifDaily && !examDays.has(dayKey(away))) add(104, away, 'study', written(words => awayMessage(hardestMech, words), away));
  }

  list.sort((a, b) => a.at - b.at);
  return {
    notifications: list.map(({ id, at, channelId, kind, title, body, more, open }) => ({ id, title, body, largeBody: more || body, channelId, smallIcon: 'ic_note_' + kind, extra: { open }, ...INEXACT, schedule: { at, allowWhileIdle: true } })),
    previews: list.map(({ at, kind, title, body, open }) => ({ at, time: clock(at), kind, title, body, open })),
    // To be saved once the phone has the plan: the next one reads it back through usedWords().
    words: { used: sent, ahead: list.map(({ at, keys }) => ({ at: +at, keys })) },
    effectiveTime: eff.time, shifted: eff.shifted, saverTime: saver.time
  };
}

/* In the learner's language. A formula and its note are read one at a time, or a pattern for one sentence can swallow both. */
export const inWords = (text, tr) => String(text).split(' \u00b7 ').map(tr).join(' \u00b7 ');

/* "Send me the next one now": the same message, with the same icon and answers, a moment from now. */
export const testMessage = (plan, now = new Date()) => plan.notifications[0] && { ...plan.notifications[0], id: 105, schedule: { at: new Date(+now + 1500), allowWhileIdle: true } };
