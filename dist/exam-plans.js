// Chooses the 3,600 question levels of each exam or daily practice track: 12 sections of 300 that follow its syllabus.
// Every question is first-party: hand-written in original-bank.js or made by the generators.
import {originalQuestions} from './original-bank.js';
import {generateQuestion} from './exam-generators.js';
import {askedKey} from './question-supply.js';
import {SKILL_GROUP} from './practice-bank.js';
import {hash} from './engine.js';

const ORIG_CHAPTER_SKILL = {
  'number-system': 'num', 'hcf-lcm': 'num', 'percentages': 'percent', 'profit-loss': 'profit',
  'interest': 'interest', 'ratios': 'ratio', 'averages': 'average', 'tsd': 'tsd',
  'time-work': 'timework', 'mixtures': 'mixture', 'algebra': 'algebra', 'probability': 'prob',
  'mensuration': 'geometry', 'geometry': 'geometry', 'number-series': 'series',
  'clocks-calendars': 'calendar', 'coding-directions': 'direction', 'deduction': 'syllogism',
  'data-sufficiency': 'ds', 'word-relations': 'vocab', 'grammar-spot': 'grammar',
  'para-jumbles': 'jumble', 'reading-comp': 'reading', 'spatial-mirror': 'spatial',
  'data-interpretation': 'di', 'prep-computing': 'computing', 'prep-accounts': 'accounts',
  'prep-geography': 'geography'
};

const GENERATED = new Set(Object.keys(SKILL_GROUP));

export function skillOf(q) {
  if (q.rights === 'original-first-party') {
    const t = (q.topic || '') + ' ' + (q.q || '');
    if (q.chapter === 'coding-directions') {
      if (/blood|relation|family|portrait|pointing|father|mother|sister|brother|uncle|aunt|wife|husband|son|daughter|grand/i.test(q.topic || '')) return 'blood';
      if (/cod(e|ing)|cipher|shift|phrase|analog|matrix|symbol/i.test(q.topic || '')) return 'coding';
      if (/direction|shadow|turn|compass|distance|bearing|facing|walk/i.test(q.topic || '')) return 'direction';
      if (/blood|relation|father-in-law|mother-in-law|maternal|paternal|pointing to/i.test(t)) return 'blood';
      if (/coded|cipher|written as|in a .* code/i.test(t)) return 'coding';
      return 'direction';
    }
    if (q.chapter === 'deduction') {
      if (/inequalit/i.test(q.topic || '')) return 'inequality';
      if (/seat|rank|row|floor|circular|order|schedul|puzzle|height/i.test(q.topic || '')) return 'ranking';
      if (/operator|swap|substitut/i.test(q.topic || '')) return 'coding';
      return 'syllogism';
    }
    if (q.chapter === 'geometry' && /trigon|height|elevation|depression|\bsin\b|\bcos\b|\btan\b/i.test(t)) return 'trig';
    if (q.chapter === 'word-relations' && /idiom|phrase|homophone|confus|usage|pair/i.test(t)) return 'usage';
    if (q.chapter === 'data-interpretation' && /stat|mean|median|mode|variance|iqr|range|weighted/i.test(q.topic || '')) return 'stats';
    if (ORIG_CHAPTER_SKILL[q.chapter]) return ORIG_CHAPTER_SKILL[q.chapter];
  }
  return GENERATED.has(q.skill) ? q.skill : null;
}

const S = (title, ...skills) => ({title, skills});
const ENGLISH = [S('Vocabulary', 'vocab', 'usage'), S('Grammar', 'grammar', 'jumble'), S('Idioms and word use', 'usage', 'vocab')], READING = S('Reading and sentence order', 'reading', 'jumble', 'grammar');
const PLANS = {
  campus: {ref: 'Placement patterns', sections: [
    S('Numbers and simplification', 'num', 'simplify'), S('Percentages, profit and loss', 'percent', 'profit'), S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'),
    S('Time, work and speed', 'timework', 'tsd'), S('Series and coding', 'series', 'coding'), S('Data interpretation', 'di', 'stats'), ENGLISH[1],
    S('Interest and algebra', 'interest', 'algebra'), S('Deduction, relations and directions', 'syllogism', 'blood', 'direction', 'ranking'),
    S('Permutations and probability', 'prob'), ENGLISH[0], S('Computer basics and pseudocode', 'computing')]},
  wipro: {ref: 'Placement patterns', sections: [
    S('Series and coding', 'series', 'coding'), S('Data and shapes', 'di', 'stats', 'spatial'), S('Percentages, profit and loss', 'percent', 'profit'),
    S('Deduction, relations and directions', 'syllogism', 'blood', 'direction', 'ranking'), S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'), ENGLISH[1],
    S('Time, work and speed', 'timework', 'tsd'), S('Numbers and simplification', 'num', 'simplify'), ENGLISH[0], S('Computer basics and pseudocode', 'computing'),
    S('Permutations and probability', 'prob'), S('Data sufficiency and calendars', 'ds', 'calendar')]},
  shared: {ref: 'Placement patterns', sections: [
    S('Percentages, profit and loss', 'percent', 'profit'), S('Time, work and speed', 'timework', 'tsd'), ENGLISH[0], S('Numbers and simplification', 'num', 'simplify'),
    S('Deduction, relations and directions', 'syllogism', 'blood', 'direction', 'ranking'), ENGLISH[1], S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'),
    S('Series and coding', 'series', 'coding'), S('Data sufficiency and calendars', 'ds', 'calendar'), S('Permutations and probability', 'prob'),
    S('Interest and algebra', 'interest', 'algebra'), S('Computer basics and pseudocode', 'computing')]},
  government: {ref: 'SSC syllabus topics', sections: [
    S('Numbers and simplification', 'num', 'simplify'), S('Percentages, profit and loss', 'percent', 'profit'), S('Series, coding and analogies', 'series', 'coding'), ENGLISH[0],
    S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'), S('Time, work and speed', 'timework', 'tsd'), S('Relations, directions and ranking', 'blood', 'direction', 'ranking', 'syllogism', 'spatial'),
    S('Geometry and mensuration', 'geometry'), ENGLISH[1], S('Interest and algebra', 'interest', 'algebra'), S('Trigonometry and heights', 'trig', 'geography'), S('Data interpretation and statistics', 'di', 'stats')]},
  railways: {ref: 'RRB syllabus topics', sections: [
    S('Numbers and simplification', 'num', 'simplify'), S('Series, coding and analogies', 'series', 'coding'), S('Percentages, profit and loss', 'percent', 'profit'),
    S('Time, work and speed', 'timework', 'tsd'), S('Relations, directions and ranking', 'blood', 'direction', 'ranking', 'syllogism', 'spatial'), S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'),
    S('Geometry and mensuration', 'geometry'), S('Clocks and calendars', 'calendar', 'geography'), S('Interest and algebra', 'interest', 'algebra'), S('Data and statistics', 'di', 'stats'),
    S('Trigonometry and heights', 'trig'), S('Computer basics', 'computing')]},
  bank: {ref: 'Bank exam topics', sections: [
    S('Simplification and number series', 'simplify', 'series'), S('Inequalities and syllogisms', 'inequality', 'syllogism'), S('Data interpretation', 'di', 'stats'), READING,
    S('Percentages, profit and interest', 'percent', 'profit', 'interest'), S('Seating, ranking and relations', 'ranking', 'blood', 'direction'), S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'),
    S('Coding and data sufficiency', 'coding', 'ds'), S('Time, work and speed', 'timework', 'tsd'), ENGLISH[0], S('Banking and accounts basics', 'accounts'), S('Computer awareness', 'computing')]},
  csat: {ref: 'CSAT syllabus topics', sections: [
    S('Numbers and simplification', 'num', 'simplify'), S('Syllogisms and conclusions', 'syllogism', 'inequality'), S('Data interpretation', 'di', 'stats'), S('Percentages, profit and interest', 'percent', 'profit', 'interest'),
    S('Relations, directions and ranking', 'blood', 'direction', 'ranking'), S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'), S('Data sufficiency', 'ds', 'algebra'),
    S('Time, work and speed', 'timework', 'tsd'), S('Series and coding', 'series', 'coding'), S('Clocks and calendars', 'calendar'), S('Selections and probability', 'prob'), S('English for comprehension', 'reading', 'jumble', 'vocab')]},
  management: {ref: 'CAT and XAT topics', sections: [
    S('Percentages, profit and interest', 'percent', 'profit', 'interest'), S('Data interpretation', 'di', 'stats'), S('Algebra and functions', 'algebra', 'highermath'), ENGLISH[0],
    S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'), S('Arrangements and deduction', 'ranking', 'syllogism', 'blood'), S('Time, work and speed', 'timework', 'tsd'),
    S('Numbers', 'num', 'simplify'), S('Geometry and mensuration', 'geometry', 'coordinate'), S('Permutations and probability', 'prob'), READING, S('Data sufficiency and series', 'ds', 'series', 'coding')]},
  law: {ref: 'CLAT syllabus topics', sections: [
    ENGLISH[0], S('Syllogisms and conclusions', 'syllogism', 'inequality'), S('Percentages and ratios', 'percent', 'ratio'), READING, S('Relations and directions', 'blood', 'direction'),
    S('Data interpretation', 'di', 'stats'), S('Series and coding', 'series', 'coding'), ENGLISH[2], S('Averages, profit and interest', 'average', 'profit', 'interest'),
    S('Ranking and arrangements', 'ranking'), S('Data sufficiency and calendars', 'ds', 'calendar'), S('Time, work and speed', 'timework', 'tsd')]},
  ailet: {ref: 'AILET syllabus topics', sections: [
    ENGLISH[0], S('Syllogisms', 'syllogism'), S('Coding and analogies', 'coding'), READING, S('Directions', 'direction'), S('Ranking and arrangements', 'ranking'),
    ENGLISH[2], S('Number and letter series', 'series'), S('Blood relations', 'blood'), S('Clocks and calendars', 'calendar'), S('Coded inequalities', 'inequality'), S('Data sufficiency', 'ds', 'ranking')]},
  engineering: {ref: 'GATE aptitude topics', sections: [
    ENGLISH[0], S('Percentages and ratios', 'percent', 'ratio'), S('Data interpretation', 'di', 'stats'), S('Syllogisms and conclusions', 'syllogism', 'inequality'), S('Numbers and indices', 'num', 'simplify'),
    ENGLISH[1], S('Permutations and probability', 'prob'), S('Series and coding', 'series', 'coding'), S('Geometry and mensuration', 'geometry'), S('Time, work and speed', 'timework', 'tsd'),
    S('Relations, directions and ranking', 'blood', 'direction', 'ranking'), S('Averages, mixtures and algebra', 'average', 'mixture', 'algebra')]},
  bitsat: {ref: 'BITSAT syllabus topics', sections: [
    S('Algebra and quadratic equations', 'algebra'), S('Trigonometry', 'trig'), ENGLISH[0], S('Series, coding and analogies', 'series', 'coding'), S('Coordinate geometry', 'coordinate'),
    S('Differential and integral calculus', 'calculus'), ENGLISH[1], S('Permutations and probability', 'prob'), S('Deduction and relations', 'syllogism', 'blood', 'direction'),
    S('Matrices, functions and sets', 'highermath'), S('Vectors', 'vectors'), S('Statistics and data', 'stats', 'di')]},
  defence: {ref: 'CDS and AFCAT topics', sections: [
    S('Numbers and simplification', 'num', 'simplify'), ENGLISH[0], S('Percentages, profit and loss', 'percent', 'profit'), S('Time, work and speed', 'timework', 'tsd'), S('Geometry and mensuration', 'geometry'),
    ENGLISH[1], S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'), S('Trigonometry and heights', 'trig', 'geography'), S('Series, coding and analogies', 'series', 'coding'),
    S('Interest and algebra', 'interest', 'algebra'), S('Data and shapes', 'stats', 'di', 'spatial'), ENGLISH[2]]},
  'daily-logic': {ref: 'Everyday reasoning', sections: [
    S('Number series', 'series'), S('Coding and analogies', 'coding'), S('Directions', 'direction'), S('Percentages and ratios', 'percent', 'ratio'), S('Family relations', 'blood'), S('Deduction', 'syllogism'),
    S('Clocks and calendars', 'calendar'), S('Ranking and seating', 'ranking'), S('Numbers and simplification', 'num', 'simplify'), S('Shapes and charts', 'spatial', 'di'), S('Averages, time and speed', 'average', 'timework', 'tsd'), S('Inequalities and enough data', 'inequality', 'ds')]},
  'everyday-verbal': {ref: 'Everyday maths and English', sections: [
    ENGLISH[0], S('Percentages and discounts', 'percent', 'profit'), ENGLISH[1], S('Charts and averages', 'di', 'stats', 'average'), S('Reading', 'reading'), S('Money and interest', 'interest'),
    ENGLISH[2], S('Ratios and mixtures', 'ratio', 'mixture'), S('Sentence order', 'jumble'), S('Time, speed and calendars', 'tsd', 'timework', 'calendar'), S('Quick calculation', 'simplify', 'num'), S('Maps and chance', 'geography', 'prob')]}
};
const EVERYDAY = ['daily-logic', 'everyday-verbal'];
export const hasPlan = track => Object.hasOwn(PLANS, track || '');
export const planTracks = Object.keys(PLANS).filter(t => !EVERYDAY.includes(t));
const planKey = track => PLANS[track] ? track : 'campus';

// Whether a question belongs in front of a learner on this track.
export function suitsTrack(q, track) {
  const skill = skillOf(q);
  return !!skill && trackSkills(track).has(skill);
}
const trackSkills = track => new Set(PLANS[planKey(track)].sections.flatMap(s => s.skills));
/* The skills of one subject that a track tests, in syllabus order. The subject lessons practise exactly these. */
export const trackGroupSkills = (track, group) => [...trackSkills(track)].filter(s => (SKILL_GROUP[s] === 'visual' ? (s === 'spatial' ? 'logic' : 'quant') : SKILL_GROUP[s]) === group);

// Learners see one name for each skill.
export const SKILL_NAMES = {num:'Number system', simplify:'Simplification', percent:'Percentages', profit:'Profit and loss', interest:'Interest', ratio:'Ratios', average:'Averages', mixture:'Mixtures',
  timework:'Time and work', tsd:'Speed and distance', algebra:'Algebra', geometry:'Geometry', trig:'Trigonometry', prob:'Counting and probability', stats:'Statistics', di:'Data interpretation', series:'Number series',
  coding:'Coding and analogies', direction:'Directions', blood:'Family relations', calendar:'Clocks and calendars', syllogism:'Deduction', inequality:'Inequalities', ranking:'Ranking and seating', ds:'Data sufficiency',
  computing:'Computing', accounts:'Accounting', geography:'Maps and geography', coordinate:'Coordinate geometry', calculus:'Calculus', highermath:'Advanced maths', vectors:'Vectors', vocab:'Vocabulary', usage:'Words and idioms', grammar:'Grammar', jumble:'Sentence order', reading:'Reading', spatial:'Shapes and space'};
const named = q => ({...q, topic: SKILL_NAMES[skillOf(q)] || q.topic});

const cache = new Map(), usedKeys = new Map();
function buildPlan(track) {
  const plan = PLANS[track], used = new Set(), wanted = plan.sections.map(s => new Set(s.skills));
  const pools = plan.sections.map(() => []);
  for (const q of originalQuestions) {
    if (!suitsTrack(q, track)) continue;
    const skill = skillOf(q), fits = wanted.map((s, i) => s.has(skill) ? i : -1).filter(i => i >= 0);
    if (!fits.length) continue;
    // Spread a shared skill evenly between the sections that use it.
    pools[fits.reduce((a, b) => pools[b].length < pools[a].length ? b : a)].push(q);
  }
  usedKeys.set(track, used);
  return plan.sections.map((section, world) => {
    const spot = (tag, q) => hash(track + ':' + tag + ':' + q.id);
    const real = pools[world].sort((a, b) => spot(world, a) - spot(world, b)).filter(q => !used.has(askedKey(q)) && used.add(askedKey(q))).slice(0, 70)
      .sort((a, b) => (a.difficulty || 1) - (b.difficulty || 1) || spot('s1', a) - spot('s1', b));
    const out = [];
    let r = 0, seed = hash(track + ':' + world);
    for (let i = 0; i < 100; i++) {
      if (r < Math.round((i + 1) * real.length / 100)) { out.push(named(real[r++])); continue; }
      const skill = section.skills[i % section.skills.length];
      let made = null;
      for (let tries = 0; tries < 400 && !made; tries++) {
        seed = (seed + 0x9E3779B1) >>> 0;
        const q = generateQuestion(tries < 200 ? skill : section.skills[tries % section.skills.length], seed, i / 99, tries > 250);
        if (q && !used.has(askedKey(q))) made = q;
      }
      if (!made) throw new Error('Not enough ' + skill + ' questions for ' + track + ' section ' + (world + 1));
      used.add(askedKey(made)); out.push({...made, topic: SKILL_NAMES[made.skill] || made.topic, difficulty: i < 34 ? 1 : i < 67 ? 2 : 3});
    }
    return {title: section.title, skills: section.skills, questions: out};
  });
}
export function examPlan(track) {
  const key = planKey(track);
  if (!cache.has(key)) cache.set(key, buildPlan(key));
  return cache.get(key);
}
export const examSection = (track, world) => examPlan(track)[world] || null;
export const examSectionTitle = (track, world) => PLANS[planKey(track)].sections[world]?.title || '';
export const examReference = track => PLANS[planKey(track)].ref;

/* Levels 101 to 300 of a section, 100 at a time and only when they are opened. The first 100 never change, so saved stars stay on their question. */
const later = new Map(), START = [0, .35, .7], RANGE = [1, .45, .3];
function laterStage(track, world, stage) {
  const id = track + ':' + world + ':' + stage;
  if (later.has(id)) return later.get(id);
  examPlan(track);
  const {skills} = PLANS[track].sections[world], before = stage > 1 ? new Set(laterStage(track, world, stage - 1).map(askedKey)) : new Set(), used = new Set(before), first = usedKeys.get(track), out = [];
  // Sections that share a skill split its questions between them, so nothing appears twice on a track.
  const owners = Object.fromEntries(skills.map(s => [s, PLANS[track].sections.map((x, i) => x.skills.includes(s) ? i : -1).filter(i => i >= 0)]));
  let seed = hash(id);
  for (let i = 0; i < 100; i++) {
    let made = null;
    for (let tries = 0; tries < 900 && !made; tries++) {
      seed = (seed + 0x9E3779B1) >>> 0;
      const skill = skills[(i + (tries < 300 ? 0 : tries)) % skills.length], q = generateQuestion(skill, seed, START[stage] + RANGE[stage] * i / 99, tries > 450);
      if (!q) continue;
      const k = askedKey(q);
      if (!used.has(k) && !first.has(k) && owners[skill][hash(k) % owners[skill].length] === world) { used.add(k); made = q; }
    }
    if (!made) throw new Error('Not enough ' + skills.join(', ') + ' questions for ' + track + ' section ' + (world + 1) + ' stage ' + (stage + 1));
    out.push({...made, topic: SKILL_NAMES[made.skill] || made.topic, difficulty: stage === 2 || i > 55 ? 3 : 2});
  }
  later.set(id, out);
  return out;
}
export const planQuestion = (track, world, local) => local < 100 ? examPlan(track)[world]?.questions[local] || null : laterStage(planKey(track), world, Math.floor(local / 100))[local % 100];
