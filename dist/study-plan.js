/* The study plan: what a learner can finish, by when, from the answers they gave.
   Pure arithmetic over lessons and dates, so setup, Home and the tests all get the same answer.

   How the time is counted:
   - A lesson is a run of sittings: its levels, then its quiz. Each sitting is one activity of the daily goal.
   - Part of the daily goal goes to lessons (lessonSittings). The rest is mixed practice, review and the daily puzzle.
   - A learner who is new to the subject repeats more levels, so their lessons take longer (repeat).
   - Six days in seven are for lessons. The seventh is for a test on what was covered.
   - The last stretch before an exam is kept for revision and mock tests. */
const DAY = 86400000, LESSON_DAYS = 6, WEEK = 7, MAX_REVISION = 14;

export const PACES = [
  {goal: 1, lessonSittings: 1, minutes: 5, label: 'Light'},
  {goal: 3, lessonSittings: 2, minutes: 15, label: 'Steady'},
  {goal: 5, lessonSittings: 3, minutes: 25, label: 'Intensive'}
];
export const START_LEVELS = [
  {id: 1, label: 'New to it', note: 'Start with easy questions', repeat: 1.5, experience: 'Beginner'},
  {id: 2, label: 'Some practice', note: 'Start with medium questions', repeat: 1.25, experience: 'Intermediate'},
  {id: 3, label: 'Confident', note: 'Start with hard questions', repeat: 1, experience: 'Pro'}
];
export const paceFor = goal => PACES.find(p => p.goal === Number(goal)) || PACES[1];
export const startLevelFor = id => START_LEVELS.find(l => l.id === Number(id)) || START_LEVELS[0];

/* Dates are plain YYYY-MM-DD labels, read at noon UTC so that a clock change never moves a day. */
const stamp = key => Date.parse(key + 'T12:00:00Z');
export const isDay = key => /^\d{4}-\d{2}-\d{2}$/.test(key || '') && !Number.isNaN(stamp(key));
export const addDays = (key, n) => new Date(stamp(key) + n * DAY).toISOString().slice(0, 10);
export const daysBetween = (from, to) => Math.round((stamp(to) - stamp(from)) / DAY);

export const revisionDays = days => Math.min(MAX_REVISION, Math.floor(days * .15));
/* The calendar day on which the nth lesson day falls. */
const calendarDay = n => n + Math.floor((n - 1) / LESSON_DAYS);

/* When each lesson starts and ends, as calendar days from 1. Two short lessons can share a day. */
function timetable(lessons, pace, repeat) {
  let done = 0;
  return lessons.map(({id, title, sittings}) => {
    const from = Math.floor(done / pace.lessonSittings) + 1;
    done += Math.ceil(sittings * repeat);
    return {id, title, from: calendarDay(from), to: calendarDay(Math.ceil(done / pace.lessonSittings))};
  });
}

/* Where the learner is on the way to the exam: lessons first, then revision, then the last three days. */
export const FINAL_DAYS = 3;
export const examPhase = exam => !exam ? '' : exam.days <= FINAL_DAYS ? 'final' : exam.days <= exam.revisionFrom ? 'revise' : 'learn';

/* lessons: what is still to do, in order, as {id, title, sittings}. */
export function buildStudyPlan({lessons, goal = 3, level = 1, today, examDate = ''}) {
  const start = startLevelFor(level), open = lessons.filter(l => l.sittings > 0);
  const days = isDay(examDate) ? daysBetween(today, examDate) : 0;
  const revision = days > 0 ? revisionDays(days) : 0, studyDays = days - revision;
  // Home turns to revision a week before the exam, or two weeks before when the lessons are done.
  const revisionFrom = open.length ? WEEK : MAX_REVISION;
  const at = pace => {
    const rows = timetable(open, pace, start.repeat), length = rows.at(-1)?.to || 0;
    return {pace, rows, length, covered: days > 0 ? rows.filter(r => r.to <= studyDays).length : rows.length};
  };
  const pace = paceFor(goal), now = at(pace), fits = now.covered === open.length;
  // If this pace is too slow, offer the gentlest one that fits. If none fits, offer the fastest, when it covers more.
  const faster = PACES.filter(p => p.goal > pace.goal).map(at);
  const better = fits ? null : faster.find(p => p.covered === open.length) || faster.filter(p => p.covered > now.covered).at(-1) || null;
  const weeks = now.length / WEEK;
  return {
    pace, level: start, lessons: open.length, length: now.length, finish: now.length ? addDays(today, now.length - 1) : today,
    perWeek: weeks ? Math.max(1, Math.round(open.length / Math.max(1, weeks))) : 0,
    exam: days > 0 ? {date: examDate, days, revision, revisionFrom, studyDays, spare: days - now.length, covered: now.covered, fits} : null,
    better: better && {goal: better.pace.goal, label: better.pace.label, covered: better.covered, fits: better.covered === open.length},
    due: Object.fromEntries(now.rows.map(r => [r.id, addDays(today, r.to - 1)])),
    firstWeek: now.rows.filter(r => r.from <= LESSON_DAYS).map(r => ({...r, to: Math.min(r.to, LESSON_DAYS), continues: r.to > LESSON_DAYS})),
    testDay: WEEK
  };
}
