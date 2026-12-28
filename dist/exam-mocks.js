/* Mock tests for every study plan. The pattern of a mock stays the same (sections, length, marking);
 * the questions are new on every attempt. Three kinds:
 *  - plan mocks: an even mix of the topics in the learner's own lessons;
 *  - pattern mocks: the section counts and marking of a named exam, with original questions;
 *  - subject and chapter tests from the DailyReasoning bank. */
import { hash } from './engine.js';
import { curriculum, aptitudePillars, chapterById } from './aptitude.js';
import { learningPath } from './learning-paths.js';
import { originalQuestions } from './original-bank.js';
import { OFFICIAL_PATTERNS, SUBJECT_MOCKS, CHAPTER_MOCK_LABELS } from './mock-patterns.js';
import { skillOf, SKILL_NAMES } from './exam-plans.js';
import { askedKey, hasSeen, makeSet, freshLessonSet, freshMix } from './question-supply.js';
import { seededRandom } from './gen-tools.js';

const planKey = player => player.prepTrack && !player.schoolClass ? player.prepTrack : 'class-' + player.schoolClass;

function planMocks(player) {
  const path = learningPath(player);
  if (!path) return [];
  const school = Boolean(player.schoolClass), size = school ? 15 : 30;
  return Array.from({ length: school ? 2 : 3 }, (_, i) => ({
    id: 'plan-' + planKey(player) + '-' + (i + 1), kind: 'plan', no: i + 1, company: path.label, title: (school ? 'Practice test ' : 'Mock ') + (i + 1),
    questionCount: size, parSec: size * 60, timed: true, topics: curriculum(player).slice(0, 4).map(ch => ch.title)
  }));
}

function officialMocks(player) {
  const track = player?.prepTrack || '', goal = player?.prepGoal || '';
  return OFFICIAL_PATTERNS.map(p => ({
    id: 'official-' + p.id, kind: 'official', patternId: p.id, company: p.company, title: p.title,
    questionCount: p.totalQuestions, parSec: p.totalMinutes * 60, timed: true,
    positiveMarks: p.positiveMarks, negativeMarks: p.negativeMarks, markingLabel: p.markingLabel,
    difficulty: p.markingLabel, officialNote: p.officialNote, sections: p.sections,
    mine: p.category === track || p.category === goal
  }));
}

const originalMocksList = () => SUBJECT_MOCKS.map(m => ({ ...m, kind: 'original', difficulty: m.markingLabel }));
// A chapter test is short enough to finish in one sitting.
const CHAPTER_TEST = 20;
const chapterMocksList = () => Object.keys(CHAPTER_MOCK_LABELS).map(ch => ({
  id: 'orig-ch-' + ch, kind: 'original-chapter', chapter: ch, company: 'DailyReasoning Original', title: CHAPTER_MOCK_LABELS[ch],
  questionCount: CHAPTER_TEST, parSec: CHAPTER_TEST * 60, timed: true, positiveMarks: 1, negativeMarks: 0, markingLabel: 'No negative marking', difficulty: 'No negative marking'
}));

/* Mocks for one learner: their own plan first, then exam patterns, subject tests and chapter tests. */
export function examMocks(player) {
  const adult = !player?.schoolClass;
  return { plan: planMocks(player || {}), official: adult ? officialMocks(player) : [], original: adult ? [...originalMocksList(), ...chapterMocksList()] : [] };
}

export function examMockById(id, player) {
  const { plan, official, original } = examMocks(player);
  return [...plan, ...official, ...original].find(m => m.id === id) || null;
}

const SUBJECT_SKILLS = {
  quant: ['num', 'simplify', 'percent', 'profit', 'interest', 'ratio', 'average', 'mixture', 'timework', 'tsd', 'algebra', 'geometry', 'prob', 'stats'],
  logic: ['series', 'coding', 'direction', 'blood', 'calendar', 'syllogism', 'inequality', 'ranking', 'ds'],
  verbal: ['vocab', 'usage', 'grammar', 'jumble', 'reading'], visual: ['di', 'spatial'], subjects: ['computing', 'accounts', 'geography']
};
/* `count` unseen questions from some subjects: up to half hand-written, the rest newly made, easiest first. */
function subjectSet(subjects, count, state, rand, used) {
  const free = q => !hasSeen(state, q) && !used.has(askedKey(q)), seed = () => Math.floor(rand() * 0xFFFFFFFF);
  const written = originalQuestions.filter(q => subjects.includes(q.subject) && free(q)).map(q => [rand(), q]).sort((a, b) => a[0] - b[0]).slice(0, Math.floor(count / 2)).map(x => x[1]);
  written.forEach(q => used.add(askedKey(q)));
  const makers = subjects.flatMap(s => SUBJECT_SKILLS[s]), made = makeSet(makers, count - written.length, { level: [0, 1, 1, 2], seed: seed(), skip: q => !free(q) });
  made.forEach(q => used.add(askedKey(q)));
  return [...written, ...made].map(q => ({ ...q, chapterId: q.chapter || null, topicTitle: q.chapter ? q.topic : SKILL_NAMES[skillOf(q)] || q.topic }));
}

/* `state` keeps out questions the learner has answered. The same seed always gives the same paper. */
export function buildExamMock(id, player, { state = {}, seed = hash(id) } = {}) {
  const mock = examMockById(id, player);
  if (!mock) return null;
  const rand = seededRandom(seed), used = new Set();
  let questions = [];
  if (mock.kind === 'original-chapter') {
    const ch = chapterById(mock.chapter);
    [6, 8, 6].forEach((count, i) => {
      for (const q of freshLessonSet(state, ch, { tier: i + 1, count, seed: Math.floor(rand() * 0xFFFFFFFF), exclude: used })) { used.add(askedKey(q)); questions.push({ ...q, chapterId: ch.id, topicTitle: ch.title }); }
    });
  } else if (mock.kind === 'original') {
    const subjects = mock.subject === 'all' ? ['quant', 'logic', 'verbal', 'visual', 'subjects'] : [mock.subject];
    const share = i => Math.floor(mock.questionCount / subjects.length) + (i < mock.questionCount % subjects.length ? 1 : 0);
    questions = subjects.flatMap((s, i) => subjectSet([s], share(i), state, rand, used));
  } else if (mock.kind === 'official') {
    questions = mock.sections.flatMap(sec => subjectSet(sec.pillars || [sec.pillar], sec.count, state, rand, used).map(q => ({ ...q, sectionName: sec.name })));
  } else {
    // Keep each subject together, the way real papers are set.
    const rank = q => aptitudePillars.findIndex(p => p.id === q.pillar);
    questions = freshMix(state, curriculum(player), { count: mock.questionCount, tier: [1, 2, 3], seed }).sort((a, b) => rank(a) - rank(b));
  }
  return { pack: { ...mock, questionCount: questions.length }, questions };
}
