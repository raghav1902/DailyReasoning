/* Decides which questions a learner sees next.
 * 1. Every answered question is remembered (a short hash, on this device).
 * 2. A new set takes hand-written questions that have not been seen, then newly made ones.
 * 3. A question comes back only from the review list or the saved list, where the learner asked for it. */
import {hash} from './engine.js';
import {seededRandom, tools, evenOut} from './gen-tools.js';
import {generateQuestion} from './exam-generators.js';
import {SCHOOL} from './school-generators.js';

const MAX_ASKED = 6000;
// Prompts such as “Which word is closest…” share wording, so the passage or table counts too.
export const askedKey = q => hash([q.q, q.passage || '', q.table ? JSON.stringify(q.table.rows) : ''].join('\u0001')).toString(36);

const sets = new WeakMap();
/* The list lives in the saved state; the Set is a fast index over it. */
function askedSet(state) {
  if (!Array.isArray(state.asked)) state.asked = [];
  const kept = sets.get(state.asked);
  if (kept && kept.size === state.asked.length) return kept;
  const made = new Set(state.asked);
  sets.set(state.asked, made);
  return made;
}
export const hasSeen = (state, q) => askedSet(state).has(askedKey(q));
export function markAsked(state, q) {
  if (!q?.q) return;
  const set = askedSet(state), key = askedKey(q);
  if (set.has(key)) return;
  state.asked.push(key); set.add(key);
  // The oldest go first, so a question can return only after thousands of others.
  if (state.asked.length > MAX_ASKED) for (const old of state.asked.splice(0, state.asked.length - MAX_ASKED)) set.delete(old);
}
export const askedCount = state => askedSet(state).size;

/* Which makers belong to which lesson: a skill of the exam generators, sometimes limited to certain topics. */
const LESSONS = {
  'number-system':['num/Unit|Divis|Factor|Remain|Two-digit|Sum of|Counting'], 'hcf-lcm':['num/HCF'], percentages:['percent'], 'profit-loss':['profit'], interest:['interest'], ratios:['ratio'], averages:['average'],
  tsd:['tsd'], 'time-work':['timework'], mixtures:['mixture'], algebra:['algebra', 'simplify/Indices|Algebraic|Nested'], probability:['prob'],
  mensuration:['geometry/Rectangles|Cylinders|Circles|Area|Cuboids|Paths|Melting|Triangles'], geometry:['geometry/Polygons|Right|Triangles|Angles|Similar', 'coordinate', 'trig'],
  'number-series':['series'], 'clocks-calendars':['calendar'], 'coding-directions':['coding', 'direction', 'blood'], deduction:['syllogism', 'ranking', 'inequality'], 'data-sufficiency':['ds'],
  'word-relations':['vocab', 'usage'], 'grammar-spot':['grammar', 'usage/Correct|Confusing'], 'para-jumbles':['jumble'], 'reading-comp':['reading', 'vocab/Synonyms|Antonyms'],
  'spatial-mirror':['spatial'], 'data-interpretation':['di', 'stats'], 'prep-computing':['computing'], 'prep-accounts':['accounts'], 'prep-geography':['geography'],
  ...SCHOOL
};
export function registerLesson(id, makers) { LESSONS[id] = makers; }
export const canGenerate = id => !!LESSONS[id];

const rules = new Map();
const parse = text => { if (!rules.has(text)) { const i = text.indexOf('/'); rules.set(text, i < 0 ? [text, null] : [text.slice(0, i), new RegExp(text.slice(i + 1))]); } return rules.get(text); };
/* One new question from a maker, or null when the numbers did not work out. Level runs 0, 1, 2. */
export function makeQuestion(maker, seed, level = 1) {
  if (typeof maker === 'string') {
    const [skill, only] = parse(maker);
    // A lesson that keeps to a few topics tries again: first types of the right difficulty, then any type.
    for (let i = 0; i < (only ? 60 : 4); i++) {
      const q = generateQuestion(skill, (seed + i * 0x9E3779B1) >>> 0, [.12, .5, .92][level] ?? .5, i > 24, {only});
      if (q) return q;
    }
    return null;
  }
  const t = tools(seededRandom(seed), level / 2), made = maker(t, level);
  if (!made) return null;
  const wrong = [...new Set(made.w)].filter(x => x !== made.a).slice(0, 3);
  if (wrong.length < 3 || made.a === undefined) return null;
  const choices = t.shuffle([made.a, ...wrong]);
  return evenOut({q: made.q, choices, ans: choices.indexOf(made.a), explain: made.e, topic: made.topic || '', source: 'DailyReasoning practice', sourceLabel: 'DailyReasoning practice'});
}

const newSeed = () => (Math.floor(Math.random() * 0xFFFFFFFF)) >>> 0;
/* `count` new questions, spread over the makers and over question types. */
export function makeSet(makers, count, {level = 1, seed = newSeed(), skip = () => false} = {}) {
  const out = [], used = new Set(), types = new Map(), rand = seededRandom(seed);
  const order = [...makers].map(m => [rand(), m]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  for (let i = 0; out.length < count && i < count * 60; i++) {
    const q = makeQuestion(order[(out.length + Math.floor(i / 8)) % order.length], Math.floor(rand() * 0xFFFFFFFF), Array.isArray(level) ? level[out.length % level.length] : level);
    if (!q || used.has(askedKey(q)) || skip(q)) continue;
    // The same question type waits until the others have had a turn.
    const type = q.topic || q.q.replace(/[\d,.₹]+|\b[A-Z][a-z]+\b/g, '').slice(0, 30), n = types.get(type) || 0;
    if (i < count * 20 && n > Math.floor(out.length / 4)) continue;
    types.set(type, n + 1); used.add(askedKey(q)); out.push(q);
  }
  return out;
}

const shuffled = (list, rand) => { const o = [...list]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
/* A set for one lesson. Hand-written questions of the right level come first, newly made ones fill the rest. */
export function freshLessonSet(state, ch, {tier = 1, count = 5, seed = newSeed(), firstTry = false, exclude = null} = {}) {
  const rand = seededRandom(seed), seen = q => hasSeen(state, q) || !!exclude?.has(askedKey(q)), core = (ch.levels?.[tier] || []).filter(q => !seen(q));
  // The first visit to a level uses the set written for it, in its own order.
  if (firstTry && core.length >= count) return core.slice(0, count).map(q => ({...q, tier}));
  const makers = LESSONS[ch.id], bank = shuffled((ch.originals || ch.bank || []).filter(q => (q.difficulty || 2) === tier && !seen(q)), rand);
  const written = [...core, ...bank].slice(0, makers ? Math.ceil(count * .6) : count), have = new Set(written.map(askedKey));
  const made = makers ? makeSet(makers, count - written.length, {level: tier - 1, seed: Math.floor(rand() * 0xFFFFFFFF), skip: q => have.has(askedKey(q)) || seen(q)}) : [];
  const out = shuffled([...written, ...made], rand);
  if (out.length < count) {
    // A lesson without makers can run out. Anything unseen at another level is still better than a repeat.
    const more = [...Object.values(ch.levels || {}).flat(), ...(ch.originals || ch.bank || [])], names = new Set(out.map(askedKey));
    for (const q of [...shuffled(more.filter(q => !seen(q)), rand), ...shuffled(more, rand)]) { if (out.length === count) break; if (!names.has(askedKey(q))) { names.add(askedKey(q)); out.push(q); } }
  }
  return out.map(q => ({...q, tier}));
}

/* A set across several lessons, taking turns so that no lesson crowds out the rest. */
export function freshMix(state, chapters, {count = 10, tier = 2, seed = newSeed()} = {}) {
  if (!chapters.length) return [];
  const rand = seededRandom(seed), order = shuffled(chapters, rand), names = new Set(), out = [];
  const share = new Map(order.map((ch, i) => [ch, Math.floor(count / order.length) + (i < count % order.length ? 1 : 0)]));
  for (const [ch, n] of share) {
    if (!n) continue;
    const tiers = Array.isArray(tier) ? tier : [tier];
    tiers.forEach((t, i) => {
      const want = Math.floor(n / tiers.length) + (i < n % tiers.length ? 1 : 0);
      if (want) for (const q of freshLessonSet(state, ch, {tier: t, count: want, seed: Math.floor(rand() * 0xFFFFFFFF), exclude: names})) { names.add(askedKey(q)); out.push({...q, chapterId: ch.id, topicTitle: ch.title, skillId: ch.skillId, pillar: ch.pillar, topicKey: 'ch:' + ch.id}); }
    });
  }
  return shuffled(out, rand);
}

/* The difficulty a learner is ready for in one topic: 1 easy, 2 medium, 3 hard. Older saves have only totals. */
export function levelOf(stat) {
  if (stat?.level) return stat.level;
  if (!stat || stat.attempts < 5) return 1;
  const right = stat.correct / stat.attempts;
  return right < .5 ? 1 : right < .8 ? 2 : 3;
}
/* The level a learner is ready for in one lesson, from their answers so far. */
export function readyTier(state, ch) {
  return levelOf(state?.topicStats?.['ch:' + ch.id]);
}
/* While a set is running: if the learner's level in the next question's lesson has changed, that question is swapped for one at the new level. */
export function adaptNext(state, questions, at, chapterOf) {
  const q = questions[at], ch = q?.chapterId && chapterOf(q.chapterId);
  if (!ch) return false;
  const tier = readyTier(state, ch);
  if (tier === q.tier) return false;
  const [next] = freshLessonSet(state, ch, {tier, count: 1, exclude: new Set(questions.map(askedKey))});
  if (!next || hasSeen(state, next)) return false;
  questions[at] = {...next, chapterId: q.chapterId, topicTitle: q.topicTitle, skillId: q.skillId, pillar: q.pillar};
  return true;
}
/* Today's set. Up to two weak topics get two questions each, the rest go to the topics left longest. Each is at the learner's level. */
export function smartSet(state, chapters, {count = 10, seed = newSeed()} = {}) {
  if (!chapters.length) return [];
  const rand = seededRandom(seed), stat = ch => state?.topicStats?.['ch:' + ch.id], right = ch => stat(ch).correct / Math.max(1, stat(ch).attempts);
  const weak = chapters.filter(ch => stat(ch)?.attempts >= 3 && right(ch) < .7).sort((a, b) => right(a) - right(b)).slice(0, 2);
  const rest = shuffled(chapters.filter(ch => !weak.includes(ch)), rand).sort((a, b) => (stat(a)?.lastAt || 0) - (stat(b)?.lastAt || 0));
  const share = new Map(weak.map(ch => [ch, 2])), turn = rest.length ? rest : weak;
  for (let i = share.size * 2; i < count; i++) { const ch = turn[(i - weak.length * 2) % turn.length]; share.set(ch, (share.get(ch) || 0) + 1); }
  const names = new Set(), out = [];
  for (const [ch, n] of share) for (const x of freshMix(state, [ch], {count: n, tier: readyTier(state, ch), seed: Math.floor(rand() * 0xFFFFFFFF)})) {
    if (!names.has(askedKey(x))) { names.add(askedKey(x)); out.push(x); }
  }
  return shuffled(out, rand).slice(0, count);
}

/* Short questions for "Question of the day". The list is the same in the app and in the home screen widget. */
export function dailyPool(chapters, size = 400) {
  const out = [], used = new Set(), list = chapters.filter(ch => LESSONS[ch.id]);
  for (let i = 0; list.length && out.length < size && i < size * 6; i++) {
    const ch = list[i % list.length], seed = hash('daily:' + ch.id + ':' + i), makers = LESSONS[ch.id], q = makeQuestion(makers[seed % makers.length], seed, i % 2);
    if (q && !q.passage && !q.table && !used.has(q.q)) { used.add(q.q); out.push({ch, q}); }
  }
  return out;
}
