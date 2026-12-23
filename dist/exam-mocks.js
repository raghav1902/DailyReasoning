/* Mock tests for every study plan, built only from questions already in the app.
 * Two kinds:
 *  - plan mocks: an even mix of the topics in the learner's own lessons;
 *  - past-question mocks: questions that carry a named exam and year as their source.
 * The mix is fixed, so "Mock 2" is the same paper for everyone and scores can be compared. */
import { hash } from './engine.js';
import { curriculum, aptitudePillars } from './aptitude.js';
import { learningPath } from './learning-paths.js';
import { questions } from './prep-questions.js';
import { trackQuestions } from './track-questions.js';
import { validateRuntimeQuestion } from './learning-engine.js';

const PAST_PAPERS = [
  { key: 'rrb-group-d', company: 'RRB Group D', match: /^RRB Group D\b/, size: 30, minutes: 30, count: 3, tracks: ['railways'] },
  { key: 'cat-quant', company: 'CAT Quant', match: /^CAT\b/, size: 22, minutes: 40, count: 3, tracks: ['management'] },
  { key: 'nimcet', company: 'NIMCET', match: /^NIMCET\b/, size: 30, minutes: 35, count: 3, tracks: [] },
  { key: 'jee-main-maths', company: 'JEE Main Maths', match: /^JEE Main\b/, size: 25, minutes: 60, count: 1, tracks: ['bitsat'] }
];

const order = (list, seed) => [...list].map((q, i) => [q, hash(seed + ':' + i + ':' + q.q)]).sort((a, b) => a[1] - b[1]).map(([q]) => q);
const unique = list => { const seen = new Set(); return list.filter(q => validateRuntimeQuestion(q, 'mock') && !seen.has(q.q) && seen.add(q.q)); };

let pastPool = null;
function pastQuestions(paper) {
  pastPool ??= unique([...questions, ...trackQuestions]);
  return order(pastPool.filter(q => paper.match.test(q.sourceLabel || '')), paper.key);
}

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

function pastMocks(paper) {
  const years = [...new Set(pastQuestions(paper).map(q => (q.sourceLabel.match(/\d{4}/) || [''])[0]).filter(Boolean))].sort();
  return Array.from({ length: paper.count }, (_, i) => ({
    id: 'past-' + paper.key + '-' + (i + 1), kind: 'past', no: i + 1, paper: paper.key, company: paper.company, title: paper.company + (paper.count > 1 ? ' ' + (i + 1) : ''),
    questionCount: paper.size, parSec: paper.minutes * 60, timed: true, years: years.length > 1 ? years[0] + '–' + years.at(-1) : years[0] || ''
  }));
}

/* Mocks for one learner: their own plan first, then past questions from other exams. */
export function examMocks(player) {
  const track = player?.prepTrack || '', adult = !player?.schoolClass;
  const past = adult && learningPath(player || {}) ? PAST_PAPERS.map(p => ({ mocks: pastMocks(p), mine: p.tracks.includes(track) })) : [];
  return { plan: planMocks(player || {}), mine: past.filter(p => p.mine).flatMap(p => p.mocks), other: past.filter(p => !p.mine).flatMap(p => p.mocks) };
}

export function examMockById(id, player) {
  const { plan, mine, other } = examMocks(player);
  return [...plan, ...mine, ...other].find(m => m.id === id) || null;
}

export function buildExamMock(id, player) {
  const mock = examMockById(id, player);
  if (!mock) return null;
  if (mock.kind === 'past') {
    const pool = pastQuestions(PAST_PAPERS.find(p => p.key === mock.paper)), from = (mock.no - 1) * mock.questionCount;
    return { pack: mock, questions: pool.slice(from, from + mock.questionCount).map(q => ({ ...q, topicTitle: q.topic })) };
  }
  const chapters = curriculum(player), seen = new Set(), picked = [];
  const pools = chapters.map(ch => ({ ch, list: order(unique([...Object.values(ch.levels || {}).flat(), ...(ch.bank || [])]), mock.company + ch.id) }));
  // Take one question per topic in turn; each mock starts where the one before it stopped.
  let turn = 0, skip = (mock.no - 1) * mock.questionCount;
  while (picked.length < mock.questionCount && pools.some(p => p.list.length)) {
    const { ch, list } = pools[turn++ % pools.length], q = list.shift();
    if (!q || seen.has(q.q)) continue;
    seen.add(q.q);
    if (skip-- > 0) continue;
    picked.push({ ...q, chapterId: ch.id, topicTitle: ch.title, pillar: ch.pillar, skillId: ch.skillId });
  }
  // Keep each subject together, the way real papers are set.
  const rank = q => aptitudePillars.findIndex(p => p.id === q.pillar);
  return { pack: mock, questions: picked.sort((a, b) => rank(a) - rank(b)) };
}
