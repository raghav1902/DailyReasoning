/* Badges: families of medals. Each family counts one thing in several steps, and its medals go from bronze to onyx.
   A badge is saved by its name (state.badges[name]), so a name never changes its meaning. */
import { categories, icon, worlds } from './ui.js';

const n = value => value.toLocaleString('en');
/* id, name, icon, shape, group, what is counted, how one step is described, [goal, badge name]... */
const family = (id, name, ic, shape, group, unit, text, steps) => ({ id, name, icon: ic, shape, group, unit, text, steps });

export const FAMILIES = [
  family('streak', 'Streak', 'flame', 'round', 'Habit', 'days', g => `Play ${g} days in a row.`,
    [[3, 'Three in a Row'], [7, 'Weekly Regular'], [14, 'Two Weeks Strong'], [30, 'Monthly Master'], [60, 'Two Months Strong'], [100, 'Hundred Days'], [200, 'Two Hundred Days'], [365, 'A Full Year']]),
  family('daily', 'Daily puzzle', 'calendar', 'round', 'Habit', 'puzzles', g => g === 1 ? 'Solve a daily puzzle.' : `Solve ${g} daily puzzles.`,
    [[1, 'First Daily'], [7, 'Daily Devotee'], [30, 'Daily Month'], [100, 'Daily Centurion'], [200, 'Daily Veteran'], [365, 'Year-Round Solver']]),
  family('goals', 'Daily goal', 'check', 'round', 'Habit', 'days', g => g === 1 ? 'Meet your daily goal.' : `Meet your daily goal on ${g} days.`,
    [[1, 'Goal Met'], [10, 'Ten Full Days'], [30, 'Thirty Full Days'], [100, 'Hundred Full Days'], [250, 'Iron Routine']]),
  family('workouts', 'Workout', 'bulb', 'round', 'Habit', 'workouts', g => g === 1 ? 'Finish all three rounds of a daily workout.' : `Finish ${g} daily workouts.`,
    [[1, 'Warmed Up'], [7, 'In Training'], [30, 'Well Trained'], [100, 'Peak Form']]),
  family('weekends', 'Weekends', 'sun', 'round', 'Habit', 'weekends', g => g === 1 ? 'Play on a Saturday and the Sunday after it.' : `Play on both days of ${g} weekends.`,
    [[1, 'Weekend Shift'], [5, 'No Days Off'], [20, 'Weekend Regular']]),
  family('returns', 'Comeback', 'restart', 'round', 'Habit', 'comebacks', () => 'Come back and play after a week or more away.', [[1, 'Welcome Back']]),

  family('levels', 'Levels', 'flag', 'hex', 'Levels and puzzles', 'levels', g => g === 1 ? 'Finish your first level.' : `Finish ${n(g)} levels.`,
    [[1, 'First Step'], [25, 'Finding a Rhythm'], [100, 'Hundred Levels'], [300, 'Three Hundred Levels'], [600, 'Six Hundred Levels'], [1200, 'Twelve Hundred Levels'], [3000, 'Three Thousand Levels'], [6000, 'Six Thousand Levels']]),
  family('stars', 'Stars', 'star', 'hex', 'Levels and puzzles', 'stars', g => `Earn ${n(g)} stars.`,
    [[30, 'Star Gatherer'], [150, 'Star Keeper'], [600, 'Star Map'], [1500, 'Star Atlas'], [3600, 'Mastermind'], [9000, 'Whole Sky']]),
  family('perfect', 'Three stars', 'stars', 'hex', 'Levels and puzzles', 'levels', g => `Finish ${n(g)} levels with all three stars.`,
    [[10, 'Perfect Start'], [50, 'Clean Work'], [200, 'High Standard'], [600, 'Flawless Habit'], [1500, 'Master Class']]),
  family('clean', 'No hints', 'eye', 'hex', 'Levels and puzzles', 'levels', g => `Finish ${n(g)} levels without a hint.`,
    [[10, 'No Help Needed'], [50, 'On Your Own'], [200, 'Clear Head'], [600, 'Own Method'], [1500, 'Pure Reason']]),
  family('sections', 'Sections', 'map', 'hex', 'Levels and puzzles', 'sections', g => g === 1 ? 'Finish every level in a section.' : `Finish every level in ${g} sections.`,
    [[1, 'Section Complete'], [3, 'Three Sections'], [6, 'Six Sections'], [12, 'Twelve Sections']]),
  family('endless', 'Endless', 'infinity', 'hex', 'Levels and puzzles', 'rounds', g => `Reach round ${g} in an Endless run.`,
    [[5, 'Fifth Round'], [10, 'Tenth Round'], [20, 'Twentieth Round'], [35, 'Long Run'], [60, 'No Finish Line']]),
  family('kinds', 'Puzzle types', 'shapes', 'hex', 'Levels and puzzles', 'types', g => `Solve ${g} different types of puzzle.`,
    [[5, 'Curious'], [15, 'Wide Range'], [30, 'All-Rounder'], [60, 'Collector']]),
  family('practice', 'Puzzle practice', 'puzzle', 'hex', 'Levels and puzzles', 'puzzles', g => `Solve ${g} practice puzzles.`,
    [[10, 'Practice Regular'], [50, 'Fifty More'], [200, 'Two Hundred More']]),

  family('lessons', 'Lessons', 'book', 'shield', 'Study', 'lessons', g => g === 1 ? 'Complete a lesson.' : `Complete ${g} lessons.`,
    [[1, 'First Lesson'], [5, 'Five Lessons'], [10, 'Ten Lessons'], [20, 'Twenty Lessons'], [40, 'Forty Lessons']]),
  family('lessonLevels', 'Lesson levels', 'chart', 'shield', 'Study', 'levels', g => `Pass ${g} lesson levels.`,
    [[3, 'Three Passed'], [10, 'Aptitude Ace'], [30, 'Steady Climb'], [75, 'High Ground']]),
  family('quizzes', 'Chapter quizzes', 'award', 'shield', 'Study', 'quizzes', g => g === 1 ? 'Pass a chapter quiz.' : `Pass ${g} chapter quizzes.`,
    [[1, 'Quiz Passed'], [5, 'Five Quizzes'], [12, 'Twelve Quizzes'], [25, 'Quiz Master']]),
  family('fullMarks', 'Full marks', 'crown', 'shield', 'Study', 'quizzes', g => g === 1 ? 'Get 10 out of 10 in a chapter quiz.' : `Get 10 out of 10 in ${g} chapter quizzes.`,
    [[1, 'Full Marks'], [5, 'Five Times Full'], [15, 'Nothing Missed']]),
  family('answers', 'Questions', 'pen', 'seal', 'Study', 'answers', g => `Answer ${n(g)} questions.`,
    [[50, 'Fifty Answers'], [250, 'Quarter Thousand'], [1000, 'Thousand Answers'], [2500, 'Deep Practice'], [5000, 'Five Thousand'], [10000, 'Ten Thousand']]),
  family('fixed', 'Mistakes fixed', 'bulb', 'seal', 'Study', 'questions', g => g === 1 ? 'Get a question right that you once missed.' : `Get ${g} questions right that you once missed.`,
    [[1, 'Second Look'], [20, 'Lesson Learned'], [100, 'No Loose Ends'], [300, 'Hard to Fool']]),
  family('mocks', 'Mock tests', 'clock', 'seal', 'Study', 'mocks', g => g === 1 ? 'Finish a mock test.' : `Finish ${g} mock tests.`,
    [[1, 'First Mock'], [5, 'Five Mocks'], [15, 'Fifteen Mocks'], [30, 'Exam Ready']]),
  family('mockHigh', 'High scores', 'chart', 'seal', 'Study', 'mocks', g => g === 1 ? 'Score 80% or more in a mock test.' : `Score 80% or more in ${g} different mock tests.`,
    [[1, 'Top Score'], [4, 'Strong Candidate'], [10, 'First Choice']]),

  ...worlds.map((world, i) => family('world' + i, world, ['puzzle', 'shapes', 'grid', 'bulb', 'tree', 'cube', 'link', 'maze', 'sliders', 'crown', 'book', 'eye'][i], 'oct', 'Puzzle sections', 'puzzles',
    g => `Solve ${g} puzzles in ${categories[i]}.`, [[25, world + ' Opened'], [100, world + ' Clear'], [250, world + ' Strong'], [500, world + ' Mastered']]))
];

/* A short family skips metals, so its last step is never just silver. */
export const METALS = ['Bronze', 'Silver', 'Gold', 'Sapphire', 'Onyx'];
const metalOf = (step, steps) => steps === 1 ? 2 : Math.min(4, Math.round(step * Math.min(4, steps <= 3 ? 2 : 4) / (steps - 1)));

/* Every badge in one list. `facts()` gives the learner's counts, by family id. */
export function badgeList(facts) {
  return FAMILIES.flatMap(f => f.steps.map(([goal, name], step) => Object.assign(
    [name, f.text(goal), goal, () => Number(facts()[f.id]) || 0, f.icon],
    { family: f, step, metal: metalOf(step, f.steps.length) })));
}

/* Saturdays followed by a played Sunday, and gaps of a week or more, from the days played. */
export function dayFacts(playedDays = {}) {
  const days = Object.keys(playedDays).filter(k => playedDays[k]).sort(), set = new Set(days), at = k => Date.parse(k + 'T12:00:00Z') / 864e5;
  let weekends = 0, returns = 0;
  days.forEach((k, i) => {
    if (new Date(k + 'T12:00:00Z').getUTCDay() === 6 && set.has(new Date((at(k) + 1) * 864e5).toISOString().slice(0, 10))) weekends++;
    if (i && at(k) - at(days[i - 1]) > 7) returns++;
  });
  return { weekends, returns };
}

/* ---------- The medal ---------- */
const INK = [['#e7b48d', '#b0713f', '#6b3e1d', '#fff0e2'], ['#eef1f6', '#a3acbe', '#5d6679', '#ffffff'], ['#f6dc9a', '#c9983a', '#7d5a17', '#fff8e4'], ['#a9b6ff', '#4a5be0', '#232c86', '#eef0ff'], ['#7d8299', '#2b2f41', '#0d0f18', '#f3dca0']];
const turn = (r, deg) => [48 + r * Math.sin(deg * Math.PI / 180), 48 - r * Math.cos(deg * Math.PI / 180)];
const fix = p => p.map(v => v.toFixed(1)).join(' ');
/* A polygon with soft corners. */
function soft(sides, r, from = 0) {
  const c = Array.from({ length: sides }, (_, i) => turn(r, from + i * 360 / sides)), mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  return c.map((p, i) => { const a = mix(p, c.at(i - 1), .2), b = mix(p, c[(i + 1) % sides], .2); return (i ? 'L' : 'M') + fix(a) + 'Q' + fix(p) + ' ' + fix(b); }).join('') + 'Z';
}
const scallop = r => 'M' + Array.from({ length: 120 }, (_, i) => fix(turn(r + 1.9 * Math.cos(i * 3 * Math.PI / 180 * 16), i * 3))).join('L') + 'Z';
const SHAPES = {
  round: r => `M48 ${48 - r}a${r} ${r} 0 1 1-.01 0Z`,
  hex: r => soft(6, r + 2),
  oct: r => soft(8, r + 1.5, 22.5),
  seal: r => scallop(r - 1),
  shield: r => { const k = r / 43, p = (x, y) => fix([48 + (x - 48) * k, 47 + (y - 47) * k]); return `M${p(48, 4)}C${p(59, 12)} ${p(72, 14)} ${p(85, 14)}L${p(85, 46)}C${p(85, 69)} ${p(68, 84)} ${p(48, 92)}C${p(28, 84)} ${p(11, 69)} ${p(11, 46)}L${p(11, 14)}C${p(24, 14)} ${p(37, 12)} ${p(48, 4)}Z`; }
};
const shortGoal = g => g >= 1000 ? (g / 1000).toString().replace(/^0/, '') + 'k' : String(g);
let serial = 0;
/* A struck medal when earned. Before that only its outline, which fills as the count grows.
 * The number is 12 px at every size, so a small medal gives it more of its room. Under 52 px there is room for one thing: say which with `only` ('number' or 'sign'). */
export function medal(badge, { earned = true, part = 1, size = 72, only = '' } = {}) {
  const shape = SHAPES[badge.family.shape], sign = (cls, y, s) => icon(badge.family.icon).replace('<svg class="ico"', `<svg class="${cls}" x="${48 - s / 2}" y="${y}" width="${s}" height="${s}"`);
  const no = Math.max(13, 12.2 * 96 / size), tight = no > 17;
  const face = (off, ink) => (only === 'number' ? '' : only === 'sign' ? sign('medalSign' + off, 29, 38) : tight ? sign('medalSign' + off, 19, 25) : sign('medalSign' + off, off ? 25 : 23, off ? 29 : 31))
    + (only === 'sign' ? '' : `<text class="medalNo${off}" x="48" y="${(only === 'number' ? 48 + no * .36 : tight ? 67 : 73.5).toFixed(1)}" style="font-size:${no.toFixed(1)}px"${ink}>${shortGoal(badge[2])}</text>`);
  const frame = body => `<svg class="medal" viewBox="0 0 96 96" width="${size}" height="${size}" aria-hidden="true">${body}</svg>`;
  if (!earned) return frame(`<path class="medalWell" d="${shape(41)}"/>${part > 0 ? `<path class="medalPart" d="${shape(41)}" pathLength="100" stroke-dasharray="${(100 * Math.min(1, part)).toFixed(1)} 101"/>` : ''}${face(' off', '')}`);
  const [light, mid, dark, line] = INK[badge.metal], id = 'md' + (++serial);
  return frame(`<defs><linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${light}"/><stop offset=".38" stop-color="${mid}"/><stop offset=".56" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient><linearGradient id="${id}f" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>`
    + `<path d="${shape(43)}" fill="url(#${id}r)"/><path d="${shape(37.5)}" fill="url(#${id}f)"/><path d="${shape(34)}" fill="none" stroke="${line}" stroke-opacity=".38" stroke-width=".8"/>`
    + `<g style="color:${line}">${face('', ` fill="${line}"`)}</g>`);
}

/* One family as the badges page shows it: the best medal earned, and the next step. */
export function familyState(f, list, earned) {
  const own = list.filter(b => b.family === f), got = own.filter(b => earned[b[0]]), next = own.find(b => !earned[b[0]]) || null;
  const value = own[0][3](), from = next?.step ? own[next.step - 1][2] : 0;
  return { family: f, own, got, best: got.at(-1) || null, next, value, part: next ? Math.max(0, Math.min(1, value / next[2])) : 1, span: next ? Math.max(0, (value - from) / (next[2] - from)) : 1 };
}
/* The badges nearest to being earned: nothing that has not been started, the fullest first. */
export const closest = (list, earned, limit = 3) => {
  const seen = new Set();
  return list.filter(b => !earned[b[0]] && b[3]() > 0).sort((a, b) => b[3]() / b[2] - a[3]() / a[2] || a[2] - b[2]).filter(b => !seen.has(b.family.id) && seen.add(b.family.id)).slice(0, limit);
};
