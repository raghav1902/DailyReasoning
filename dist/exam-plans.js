// Chooses the 1,200 questions each exam learner sees: 12 sections that follow the syllabus of the chosen track.
import {questions} from './prep-questions.js';
import {trackQuestions} from './track-questions.js';
import {originalQuestions} from './original-bank.js';
import {generateQuestion} from './exam-generators.js';
import {hash} from './engine.js';

const ORIG_CHAPTER_SKILL = {
  'number-system': 'num', 'hcf-lcm': 'num', 'percentages': 'percent', 'profit-loss': 'profit',
  'interest': 'interest', 'ratios': 'ratio', 'averages': 'average', 'tsd': 'tsd',
  'time-work': 'timework', 'mixtures': 'mixture', 'algebra': 'algebra', 'probability': 'prob',
  'mensuration': 'geometry', 'geometry': 'geometry', 'number-series': 'series',
  'clocks-calendars': 'calendar', 'coding-directions': 'direction', 'deduction': 'syllogism',
  'data-sufficiency': 'ds', 'word-relations': 'vocab', 'grammar-spot': 'grammar',
  'para-jumbles': 'grammar', 'reading-comp': 'grammar', 'spatial-mirror': 'geometry',
  'data-interpretation': 'di', 'prep-computing': 'computing', 'prep-accounts': 'accounts',
  'prep-geography': 'geography'
};

const TOPIC_SKILLS = [
  [/Vowel|Consonant|Diphthong|Stress|Rhythm|Intonation|Oral Comp/, null],
  [/Molarity|Dilution|Percent Solution|Standard Curve|Significant Fig|Scientific Notation|Construction|Statics|Dynamics|Projectile/, null],
  [/Vector/, 'vectors'],
  [/Trigonom/, 'trig'],
  [/Conic|Co-?ordinate|Straight Line|Gradient/, 'coordinate'],
  [/Differenti|Integration|Rates of Change|Turning|Area under|Solid of Rev|Maxima|Continuity/, 'calculus'],
  [/Percent/, 'percent'], [/Profit|Discount/, 'profit'], [/Interest/, 'interest'],
  [/Average/, 'average'], [/Mixture|Alligation/, 'mixture'], [/Ratio|Proportion|\bAges?\b|Variation/, 'ratio'],
  [/Speed|Distance \(|Time and Distance|Trains/, 'tsd'], [/Time and Work|Pipes/, 'timework'],
  [/Permut|Combinat|Combinations|Probab/, 'prob'],
  [/Statistic|Central|Dispersion|Mean|Median|Distribution|Correlation|Data Presentation|Pie Charts/, 'stats'],
  [/Function|Rational|Polynomial|Binomial|\bSets?\b|Relations|Matri|Complex|Logarithm|Three Dimensional|3D Geometry|Progression|Binary Op/, 'highermath'],
  [/Surd|Indices|Square Root|Simplif|Estimation|Arithmetic|Decimal|Fractions/, 'simplify'],
  [/Number System|Number Theory|HCF|LCM|Factor|Remainder|Divisib|Integers|^Numbers$/, 'num'],
  [/Geometry|Shape|Mensuration|Polygon|Circle|Triangle|Similar|Bearing/, 'geometry'],
  [/Shape Pattern|Number Sequence|Number Series|^Series$|Letter Series|Alphanumeric/, 'series'],
  [/Coding|Analogy|Classification|Mathematical Operations/, 'coding'],
  [/Direction Sense|Direction and Distance/, 'direction'], [/Blood/, 'blood'],
  [/Seating|Ranking|Arrangement/, 'ranking'], [/Syllogism|Logical Reasoning$/, 'syllogism'],
  [/Linear|Quadratic|Algebra|Equation|Simultaneous/, 'algebra'],
  [/Synonym|Vocabulary|Word Meanings|Advanced (Adj|Verb)|Academic Verbs/, 'vocab'],
  [/Colloc|Phrasal|Idiom|Register|Confusing|Word Choice|Spelling|Word Forms/, 'usage']
];
// Some papers file everything under one broad topic, so these are sorted by what the question asks.
const BROAD = /^(Mathematics|Interview aptitude|Analytical Ability|Placement aptitude|General English|English$|Verbal Reasoning|Additional|Miscellaneous)/;
const TEXT_SKILLS = {
  logic: [
    [/letters of the word|how many (different )?(ways|words|tickets)|second class tickets/i, 'prob'],
    [/fill (in )?the blanks?|appropriate word|synonym|antonym/i, 'vocab'],
    [/related to|relation(ship)? .*(between|with|of)|(father|mother|brother|sister|wife|husband)\b.*\b(father|mother|brother|sister|son|daughter)/i, 'blood'],
    [/\b(north|south|east|west)\b.*\b(walk|turn|move|facing|km|direction)|\b(walk|turn|facing)\w*\b.*\b(north|south|east|west)\b/i, 'direction'],
    [/coded|\bcode\b|means|stands for|: ?:|related word|odd (one|man)/i, 'coding'],
    [/what (would|will) be the day|day of the week|leap year|birthday|calendar|clock|\b(sun|mon|tues|wednes|thurs|fri|satur)day/i, 'calendar'],
    [/pipe|tank|piece of work|complete (the|a) work/i, 'timework'],
    [/series|sequence|next (term|number)|_{2,}|, ?\?|missing/i, 'series'],
    [/\ball\b.*\bare\b|\bno\b.*\bare\b|conclusion|statement/i, 'syllogism'],
    [/\b(sit|sits|sitting|seated|row|rank|taller|shorter|older|arranged|floor)\b/i, 'ranking']
  ],
  quant: [
    [/probab|\bdice?\b|coin|balls|committee|selection|arrange/i, 'prob'],
    [/average|innings/i, 'average'], [/\bage\b|\bages\b|ratio/i, 'ratio'],
    [/coded|language/i, 'coding'], [/profit|loss|sold/i, 'profit'], [/train|km\/h|speed/i, 'tsd'],
    [/vector|î|ĵ/i, 'vectors'], [/\bsin\b|\bcos\b|\btan\b|sin[⁻²x ]|elevation/i, 'trig'],
    [/∫|derivative|differentia|\blim|maximum|minimum|area (enclosed|bounded)/i, 'calculus'],
    [/circle|ellipse|parabola|hyperbola|straight line|\bline\b/i, 'coordinate']
  ],
  verbal: [
    [/idiom|phrase|meaning of “/i, 'usage'], [/synonym|antonym|opposite|meaning|_{2,}/i, 'vocab']
  ]
};
// Entrance-maths papers use words such as “ratio” inside harder topics, so only these skills are trusted.
const ENTRANCE_MATHS = new Set(['prob', 'vectors', 'trig', 'calculus', 'coordinate', 'highermath']);
const BROAD_DEFAULT = {quant: 'highermath', logic: null, verbal: 'grammar'};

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
  if (['computing', 'accounts', 'geography'].includes(q.group)) return q.group;
  if (/Statement I\b[\s\S]*Statement II\b/.test(q.q) && !/conclusion/i.test(q.q)) return 'ds';
  if (!BROAD.test(q.topic)) {
    for (const [test, skill] of TOPIC_SKILLS) if (test.test(q.topic)) return skill;
    if (/Sequence/.test(q.topic)) return 'series';
    return q.group === 'verbal' ? 'grammar' : null;
  }
  for (const [test, skill] of TEXT_SKILLS[q.group] || []) if (test.test(q.q)) return q.topic === 'Mathematics' && !ENTRANCE_MATHS.has(skill) ? 'highermath' : skill;
  return BROAD_DEFAULT[q.group] ?? null;
}

const paperOf = q => q.sourceLabel.replace(/\s*(19|20)\d\d$/, '').replace(/ (practice|collection|Curriculum)$/, '');
const SCHOOL_PAPERS = new Set(['BECE', 'WASSCE', 'NECO SSCE', 'ACT', 'BACE']);
const FOREIGN = /₦|naira|kobo|nigeria|lagos|ghana|cedi|abuja|accra|\bkano\b|ibadan|WAEC|£|€|\$ ?\d/i;
const LANGUAGE = new Set(['vocab', 'usage', 'grammar']);
// 1 = direct, 2 = several steps, 3 = entrance-exam hard. Harder papers appear later in each section.
const HARDNESS = {'RRB Group D': 2, 'RRB NTPC': 2, 'NIMCET': 3, 'CAT': 4, 'JEE Main': 4};
const PLACEMENT_PAPERS = ['CSE Aptitude Test Practice Hub', 'PythonLife', 'Placement practice submission', 'Aptitude Practice Questions', 'DailyReasoning', 'IELTS'];

const S = (title, ...skills) => ({title, skills});
const ENGLISH = [S('Vocabulary', 'vocab'), S('Grammar', 'grammar'), S('Idioms and word use', 'usage', 'vocab')];
const PLANS = {
  campus: {ref: 'Placement patterns', papers: PLACEMENT_PAPERS, sections: [
    S('Numbers and simplification', 'num', 'simplify'), S('Percentages, profit and loss', 'percent', 'profit'), S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'),
    S('Time, work and speed', 'timework', 'tsd'), S('Series and coding', 'series', 'coding'), S('Data interpretation', 'di', 'stats'), ENGLISH[1],
    S('Interest and algebra', 'interest', 'algebra'), S('Deduction, relations and directions', 'syllogism', 'blood', 'direction', 'ranking'),
    S('Permutations and probability', 'prob'), ENGLISH[0], S('Computer basics and pseudocode', 'computing')]},
  wipro: {ref: 'Placement patterns', papers: PLACEMENT_PAPERS, sections: [
    S('Series and coding', 'series', 'coding'), S('Data interpretation', 'di', 'stats'), S('Percentages, profit and loss', 'percent', 'profit'),
    S('Deduction, relations and directions', 'syllogism', 'blood', 'direction', 'ranking'), S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'), ENGLISH[1],
    S('Time, work and speed', 'timework', 'tsd'), S('Numbers and simplification', 'num', 'simplify'), ENGLISH[0], S('Computer basics and pseudocode', 'computing'),
    S('Permutations and probability', 'prob'), S('Data sufficiency and calendars', 'ds', 'calendar')]},
  shared: {ref: 'Placement patterns', papers: PLACEMENT_PAPERS, sections: [
    S('Percentages, profit and loss', 'percent', 'profit'), S('Time, work and speed', 'timework', 'tsd'), ENGLISH[0], S('Numbers and simplification', 'num', 'simplify'),
    S('Deduction, relations and directions', 'syllogism', 'blood', 'direction', 'ranking'), ENGLISH[1], S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'),
    S('Series and coding', 'series', 'coding'), S('Data sufficiency and calendars', 'ds', 'calendar'), S('Permutations and probability', 'prob'),
    S('Interest and algebra', 'interest', 'algebra'), S('Computer basics and pseudocode', 'computing')]},
  government: {ref: 'SSC syllabus topics', papers: ['RRB Group D', 'RRB NTPC', ...PLACEMENT_PAPERS], sections: [
    S('Numbers and simplification', 'num', 'simplify'), S('Percentages, profit and loss', 'percent', 'profit'), S('Series, coding and analogies', 'series', 'coding'), ENGLISH[0],
    S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'), S('Time, work and speed', 'timework', 'tsd'), S('Relations, directions and ranking', 'blood', 'direction', 'ranking', 'syllogism'),
    S('Geometry and mensuration', 'geometry'), ENGLISH[1], S('Interest and algebra', 'interest', 'algebra'), S('Trigonometry and heights', 'trig', 'geography'), S('Data interpretation and statistics', 'di', 'stats')]},
  railways: {ref: 'RRB syllabus topics', papers: ['RRB Group D', 'RRB NTPC', ...PLACEMENT_PAPERS], sections: [
    S('Numbers and simplification', 'num', 'simplify'), S('Series, coding and analogies', 'series', 'coding'), S('Percentages, profit and loss', 'percent', 'profit'),
    S('Time, work and speed', 'timework', 'tsd'), S('Relations, directions and ranking', 'blood', 'direction', 'ranking', 'syllogism'), S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'),
    S('Geometry and mensuration', 'geometry'), S('Clocks and calendars', 'calendar', 'geography'), S('Interest and algebra', 'interest', 'algebra'), S('Data and statistics', 'di', 'stats'),
    S('Trigonometry and heights', 'trig'), S('Computer basics', 'computing')]},
  bank: {ref: 'Bank exam topics', papers: ['NIMCET', ...PLACEMENT_PAPERS], sections: [
    S('Simplification and number series', 'simplify', 'series'), S('Inequalities and syllogisms', 'inequality', 'syllogism'), S('Data interpretation', 'di', 'stats'), ENGLISH[1],
    S('Percentages, profit and interest', 'percent', 'profit', 'interest'), S('Seating, ranking and relations', 'ranking', 'blood', 'direction'), S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'),
    S('Coding and data sufficiency', 'coding', 'ds'), S('Time, work and speed', 'timework', 'tsd'), ENGLISH[0], S('Banking and accounts basics', 'accounts'), S('Computer awareness', 'computing')]},
  csat: {ref: 'CSAT syllabus topics', papers: ['NIMCET', 'CAT', ...PLACEMENT_PAPERS], sections: [
    S('Numbers and simplification', 'num', 'simplify'), S('Syllogisms and conclusions', 'syllogism', 'inequality'), S('Data interpretation', 'di', 'stats'), S('Percentages, profit and interest', 'percent', 'profit', 'interest'),
    S('Relations, directions and ranking', 'blood', 'direction', 'ranking'), S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'), S('Data sufficiency', 'ds', 'algebra'),
    S('Time, work and speed', 'timework', 'tsd'), S('Series and coding', 'series', 'coding'), S('Clocks and calendars', 'calendar'), S('Selections and probability', 'prob'), S('English for comprehension', 'vocab', 'grammar')]},
  management: {ref: 'CAT and XAT topics', papers: ['CAT', 'NIMCET', ...PLACEMENT_PAPERS], sections: [
    S('Percentages, profit and interest', 'percent', 'profit', 'interest'), S('Data interpretation', 'di', 'stats'), S('Algebra and functions', 'algebra', 'highermath'), ENGLISH[0],
    S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'), S('Arrangements and deduction', 'ranking', 'syllogism', 'blood'), S('Time, work and speed', 'timework', 'tsd'),
    S('Numbers', 'num', 'simplify'), S('Geometry and mensuration', 'geometry', 'coordinate'), S('Permutations and probability', 'prob'), ENGLISH[1], S('Data sufficiency and series', 'ds', 'series', 'coding')]},
  law: {ref: 'CLAT syllabus topics', papers: ['NIMCET', ...PLACEMENT_PAPERS], sections: [
    ENGLISH[0], S('Syllogisms and conclusions', 'syllogism', 'inequality'), S('Percentages and ratios', 'percent', 'ratio'), ENGLISH[1], S('Relations and directions', 'blood', 'direction'),
    S('Data interpretation', 'di', 'stats'), S('Series and coding', 'series', 'coding'), ENGLISH[2], S('Averages, profit and interest', 'average', 'profit', 'interest'),
    S('Ranking and arrangements', 'ranking'), S('Data sufficiency and calendars', 'ds', 'calendar'), S('Time, work and speed', 'timework', 'tsd')]},
  ailet: {ref: 'AILET syllabus topics', papers: ['NIMCET', ...PLACEMENT_PAPERS], sections: [
    ENGLISH[0], S('Syllogisms', 'syllogism'), S('Coding and analogies', 'coding'), ENGLISH[1], S('Directions', 'direction'), S('Ranking and arrangements', 'ranking'),
    ENGLISH[2], S('Number and letter series', 'series'), S('Blood relations', 'blood'), S('Clocks and calendars', 'calendar'), S('Coded inequalities', 'inequality'), S('Data sufficiency', 'ds', 'ranking')]},
  engineering: {ref: 'GATE aptitude topics', papers: ['CAT', 'NIMCET', ...PLACEMENT_PAPERS], sections: [
    ENGLISH[0], S('Percentages and ratios', 'percent', 'ratio'), S('Data interpretation', 'di', 'stats'), S('Syllogisms and conclusions', 'syllogism', 'inequality'), S('Numbers and indices', 'num', 'simplify'),
    ENGLISH[1], S('Permutations and probability', 'prob'), S('Series and coding', 'series', 'coding'), S('Geometry and mensuration', 'geometry'), S('Time, work and speed', 'timework', 'tsd'),
    S('Relations, directions and ranking', 'blood', 'direction', 'ranking'), S('Averages, mixtures and algebra', 'average', 'mixture', 'algebra')]},
  bitsat: {ref: 'BITSAT syllabus topics', papers: ['JEE Main', 'NIMCET', ...PLACEMENT_PAPERS], sections: [
    S('Algebra and quadratic equations', 'algebra'), S('Trigonometry', 'trig'), ENGLISH[0], S('Series, coding and analogies', 'series', 'coding'), S('Coordinate geometry', 'coordinate'),
    S('Differential and integral calculus', 'calculus'), ENGLISH[1], S('Permutations and probability', 'prob'), S('Deduction and relations', 'syllogism', 'blood', 'direction'),
    S('Matrices, functions and sets', 'highermath'), S('Vectors', 'vectors'), S('Statistics and data', 'stats', 'di')]},
  defence: {ref: 'CDS and AFCAT topics', papers: ['RRB Group D', 'NIMCET', ...PLACEMENT_PAPERS], sections: [
    S('Numbers and simplification', 'num', 'simplify'), ENGLISH[0], S('Percentages, profit and loss', 'percent', 'profit'), S('Time, work and speed', 'timework', 'tsd'), S('Geometry and mensuration', 'geometry'),
    ENGLISH[1], S('Ratios, averages and mixtures', 'ratio', 'average', 'mixture'), S('Trigonometry and heights', 'trig', 'geography'), S('Series, coding and analogies', 'series', 'coding'),
    S('Interest and algebra', 'interest', 'algebra'), S('Statistics and data', 'stats', 'di'), ENGLISH[2]]}
};
export const planTracks = Object.keys(PLANS);
const PLACEMENT_TRACKS = new Set(['campus', 'wipro', 'shared']);
const planKey = track => PLANS[track] ? track : 'campus';

// One-step sums and plain times-table series are warm-ups, not exam practice.
const ONE_STEP = /product of \d+ and \d+\b|^(What is|Find) the (square|cube) of|square root of 16\b|divided by 3\?|sum of (7, 14|the first \d+ (odd|even))|average of [\d, ]+(and \d+ )?(is what)?\W*$|(find|what is) their sum|^If \d+ (kg|pens|meters?|liters?|notebooks?) |^(What is|Find|Calculate) \d+% of \d+\W*$|^A car travels at 30 km|how far does it go in|Find the time taken|how many units does it produce in 1 hour|to do 1\/4 of the job/i;
function tooEasy(q) {
  if (ONE_STEP.test(q.q)) return true;
  const run = /next number[^:]*: ([\d, ]+), *(\?|__)/.exec(q.q)?.[1].split(',').map(Number);
  return !!run && (run.every((n, i) => !i || n - run[i - 1] === run[1] - run[0]) || run.every((n, i) => !i || n * run[0] === run[i - 1] * run[1]));
}

// Whether a real exam-bank question belongs in front of a learner on this track.
export function suitsTrack(q, track) {
  if (q.rights === 'original-first-party') {
    const plan = PLANS[planKey(track)], skill = skillOf(q);
    if (!skill) return false;
    return plan.sections.some(s => s.skills.includes(skill));
  }
  const plan = PLANS[planKey(track)], paper = paperOf(q), skill = skillOf(q);
  if (!skill || FOREIGN.test(q.q + q.choices.join(' ')) || tooEasy(q)) return false;
  if (/placement/i.test(q.q) && !PLACEMENT_TRACKS.has(track)) return false;
  if (q.group === 'computing' || q.group === 'accounts') return true;
  if (LANGUAGE.has(skill)) return paper !== 'ACT';
  if (SCHOOL_PAPERS.has(paper)) return track === 'bitsat' && ['calculus', 'trig', 'coordinate', 'highermath', 'vectors'].includes(skill);
  return plan.papers.includes(paper);
}

// Source papers name the same topic in many ways; learners see one name for each.
const SKILL_NAMES = {num:'Number system', simplify:'Simplification', percent:'Percentages', profit:'Profit and loss', interest:'Interest', ratio:'Ratios', average:'Averages', mixture:'Mixtures',
  timework:'Time and work', tsd:'Speed and distance', algebra:'Algebra', geometry:'Geometry', trig:'Trigonometry', prob:'Counting and probability', stats:'Statistics', di:'Data interpretation', series:'Number series',
  coding:'Coding and analogies', direction:'Directions', blood:'Family relations', calendar:'Clocks and calendars', syllogism:'Deduction', inequality:'Inequalities', ranking:'Ranking and seating', ds:'Data sufficiency',
  computing:'Computing', accounts:'Accounting', geography:'Maps and geography', coordinate:'Coordinate geometry', calculus:'Calculus', highermath:'Advanced maths', vectors:'Vectors', vocab:'Vocabulary', usage:'Words and idioms', grammar:'Grammar'};
const named = q => ({...q, topic: SKILL_NAMES[skillOf(q)] || q.topic});

const cache = new Map();
function buildPlan(track) {
  const plan = PLANS[track], used = new Set(), wanted = plan.sections.map(s => new Set(s.skills));
  const pools = plan.sections.map(() => []);
  for (const q of [...originalQuestions, ...questions, ...trackQuestions]) {
    if (!suitsTrack(q, track)) continue;
    const skill = skillOf(q), fits = wanted.map((s, i) => s.has(skill) ? i : -1).filter(i => i >= 0);
    if (!fits.length) continue;
    // Spread a shared skill evenly between the sections that use it.
    pools[fits.reduce((a, b) => pools[b].length < pools[a].length ? b : a)].push(q);
  }
  return plan.sections.map((section, world) => {
    const rank = q => q.rights === 'original-first-party' ? -1 : (plan.papers.indexOf(paperOf(q)) < 0 ? 99 : plan.papers.indexOf(paperOf(q)));
    const real = pools[world].sort((a, b) => rank(a) - rank(b) || (hash(track + ':' + world + ':' + (a.id || a.q)) - hash(track + ':' + world + ':' + (b.id || b.q)))).filter(q => !used.has(q.q) && used.add(q.q)).slice(0, 100)
      .sort((a, b) => (a.rights === 'original-first-party' ? a.difficulty || 1 : HARDNESS[paperOf(a)] || 1) - (b.rights === 'original-first-party' ? b.difficulty || 1 : HARDNESS[paperOf(b)] || 1) || (hash(track + ':s1:' + (a.id || a.q)) - hash(track + ':s1:' + (b.id || b.q))));
    const out = [];
    let r = 0, seed = hash(track + ':' + world);
    for (let i = 0; i < 100; i++) {
      if (r < Math.round((i + 1) * real.length / 100)) { out.push(named(real[r++])); continue; }
      const skill = section.skills[i % section.skills.length];
      let made = null;
      for (let tries = 0; tries < 400 && !made; tries++) {
        seed = (seed + 0x9E3779B1) >>> 0;
        const q = generateQuestion(tries < 200 ? skill : section.skills[tries % section.skills.length], seed, i / 99, tries > 250);
        if (q && !used.has(q.q)) made = q;
      }
      if (!made) throw new Error('Not enough ' + skill + ' questions for ' + track + ' section ' + (world + 1));
      used.add(made.q); out.push({...made, topic: SKILL_NAMES[made.skill] || made.topic});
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
// A paper is only named on a level when it is one of this track's own exams.
export const showsPaper = (q, track) => PLANS[planKey(track)].papers.includes(paperOf(q)) && paperOf(q) in {'RRB Group D':1, 'RRB NTPC':1, 'CAT':1, 'NIMCET':1, 'JEE Main':1};
