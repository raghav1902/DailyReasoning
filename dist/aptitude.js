import {pathLessons} from './path-lessons.js';
import {prepChapters,trackPrepChapters} from './prep-curriculum.js';
import {learningPath} from './learning-paths.js';
import {originalQuestions} from './original-bank.js';
/* Lessons, levels and progress for every study plan. Questions beyond the hand-written levels come from question-supply.js. */
import { quantChapters } from './aptitude-quant.js';
import { otherChapters } from './aptitude-other.js';
import { freshLessonSet, freshMix } from './question-supply.js';
import { evenOut } from './gen-tools.js';

const originalByChapter = new Map();
for (const q of originalQuestions) {
  if (!originalByChapter.has(q.chapter)) originalByChapter.set(q.chapter, []);
  originalByChapter.get(q.chapter).push(q);
}
for (const list of originalByChapter.values()) {
  list.sort((a, b) => (a.difficulty || 1) - (b.difficulty || 1) || String(a.id).localeCompare(String(b.id)));
}

export const aptitudePillars = [
  { id: 'quant',  name: 'Quantitative Math',  short: 'Quant',  skillId: 'math',   color: '#2b3bff', desc: 'Numbers, arithmetic, interest, mixtures, algebra, geometry & mensuration.' },
  { id: 'logic',  name: 'Logical Reasoning',  short: 'Logic',  skillId: 'logic',  color: '#02096c', desc: 'Series, clocks, calendars, coding, directions, seating, syllogisms & data sufficiency.' },
  { id: 'verbal', name: 'Verbal Ability',     short: 'Verbal', skillId: 'words',  color: '#9a4606', desc: 'Synonyms, analogies, grammar, para-jumbles & reading comprehension.' },
  { id: 'visual', name: 'Visual & Data',      short: 'Visual', skillId: 'visual', color: '#9a1b4d', desc: 'Mirrors, rotations, painted cubes, tables, pie charts & sum grids.' },
  { id: 'subjects', name: 'Subject Knowledge', short: 'Subjects', skillId: 'logic', color: '#141a68', desc: 'Computer basics, accounting and geography for exams that test them.' }
];

/* What a class calls its subjects. Learners with an exam see the names that exam papers use. */
const SCHOOL_NAMES = { quant: ['Maths', 'Maths'], logic: ['Logic', 'Logic'], verbal: ['English', 'English'], visual: ['Shapes and data', 'Shapes'] };
const schoolPillars = aptitudePillars.map(p => SCHOOL_NAMES[p.id] ? { ...p, name: SCHOOL_NAMES[p.id][0], short: SCHOOL_NAMES[p.id][1] } : p);
export const pillarsFor = player => player?.schoolClass ? schoolPillars : aptitudePillars;

export const levelTiers = [
  { tier: 1, name: 'Foundation',     short: 'L1 · Basics',  desc: 'Untimed · Core rules & direct questions',     timed: false, parSec: 0 },
  { tier: 2, name: 'Exam Standard',  short: 'L2 · Exam',    desc: 'Untimed · Apply the method to exam-style problems',      timed: false, parSec: 0 },
  { tier: 3, name: 'Speed & Tricky', short: 'L3 · Speed',   desc: 'Multi-step problems · 4-minute target', timed: true,  parSec: 240 }
];

export const aptitudeChapters = [...quantChapters, ...otherChapters].map(ch => ({
  ...ch,
  drills: ch.levels[1],
  bank: originalByChapter.get(ch.id) || []
}));

// Hand-written sets get the same treatment as made ones: no size pattern in the right answers.
for (const ch of [...aptitudeChapters, ...pathLessons]) for (const list of Object.values(ch.levels || {})) list.forEach(evenOut);

const allById = new Map([...aptitudeChapters,...pathLessons,...prepChapters,...trackPrepChapters].map(ch=>[ch.id,ch]));
export function curriculum(player) {
  return (learningPath(player)?.ids || []).map(id=>allById.get(id)).filter(Boolean);
}

/* Lesson drawings. The drawing is 320 units wide and about 270px wide on the smallest phone, so words in it are at least 14.5 units (12px).
 * A sentence does not go in the drawing but in `top` or `notes`, where it can wrap and grows with the text size of the learner. */
const GOOD = 'var(--goodSoft)', GOOD_INK = 'var(--goodInk)', WARM = 'var(--warmSoft)', WARM_INK = 'var(--warm)', TINT = 'var(--tintSoft)', TINT_INK = 'var(--accentInk)', LINE = 'var(--accent)', INK = 'var(--ink)', MUTED = 'var(--muted)';
const word = (x, y, text, fill = INK, at = 'middle', size = 14.5) => '<text x="' + x + '" y="' + y + '" text-anchor="' + at + '" font-size="' + size + '" font-weight="600" fill="' + fill + '">' + text + '</text>';
const box = (x, y, w, h, fill, stroke, rx = 7) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>';
const ring = (x, y, r, fill, stroke) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8"/>';
const stroke = (d, colour = LINE, width = 1.8, extra = '') => '<path d="' + d + '" fill="none" stroke="' + colour + '" stroke-width="' + width + '" stroke-linecap="round"' + extra + '/>';
const figure = (height, label, inner, { top = '', notes = [] } = {}) =>
  (top ? '<p class="figTop">' + top + '</p>' : '') +
  '<svg class="lessonSvg" viewBox="0 0 320 ' + height + '" role="img" aria-label="' + label + '">' + inner + '</svg>' +
  (notes.length ? '<div class="figNotes">' + notes.map(n => Array.isArray(n) ? '<p class="' + n[1] + '">' + n[0] + '</p>' : '<p>' + n + '</p>').join('') + '</div>' : '');

/* A 3×3×3 cube seen from a corner. A small cube with three painted faces is strong, with two warm, with one plain. */
function paintedCube() {
  const right = [20, 10], left = [-20, 10], down = [0, 21], start = [160, 5];
  const at = (o, a, i, b, j) => [o[0] + a[0] * i + b[0] * j, o[1] + a[1] * i + b[1] * j];
  const side = (o, a, b) => Array.from({ length: 9 }, (_, n) => {
    const i = n % 3, j = Math.floor(n / 3), ends = (i !== 1) + (j !== 1);
    return '<polygon points="' + [at(o, a, i, b, j), at(o, a, i + 1, b, j), at(o, a, i + 1, b, j + 1), at(o, a, i, b, j + 1)].map(p => p.join(',')).join(' ') + '" fill="' + [TINT, WARM, LINE][ends] + '" stroke="' + INK + '" stroke-width="1" stroke-linejoin="round"/>';
  }).join('');
  return side(start, right, left) + side(at(start, left, 3, right, 0), right, down) + side(at(start, right, 3, left, 3), [20, -10], down);
}

export function chapterDiagram(id) {
  switch (id) {
    case 'number-system':
      return figure(74, 'Power cycle of 7 repeats every 4 steps: 7, 9, 3, 1',
        ['7¹=7', '7²=49', '7³=343', '7⁴=2401'].map((t, i) => box(3 + i * 80, 4, 74, 38, TINT, 'var(--accentBorder)') + word(40 + i * 80, 28, t)).join('') +
        stroke('M280 48 C280 70 40 70 40 48', LINE, 1.6, ' stroke-dasharray="3 4"'),
        { top: 'UNIT DIGIT CYCLE (Base 7)' });
    case 'hcf-lcm':
      return figure(120, 'Venn overlap showing HCF 12 and LCM 72 of 24 and 36',
        ring(66, 60, 55, TINT, LINE) + ring(132, 60, 55, WARM, WARM_INK) +
        word(43, 56, '24', INK, 'middle', 17) + word(43, 78, '2³×3', MUTED) + word(99, 54, 'HCF', TINT_INK) + word(99, 76, '12', TINT_INK, 'middle', 17) +
        word(155, 56, '36', INK, 'middle', 17) + word(155, 78, '2²×3²', MUTED) + word(262, 52, 'LCM', MUTED) + word(262, 80, '72', INK, 'middle', 24));
    case 'percentages':
      return figure(62, 'Percentage bar split into 50%, 25%, and 12.5% benchmarks',
        box(4, 3, 312, 32, 'var(--surfaceAlt)', 'var(--line)') + box(4, 3, 156, 32, TINT, LINE) + box(160, 3, 78, 32, GOOD, GOOD_INK, 0) + box(238, 3, 39, 32, WARM, WARM_INK, 0) +
        [[82, '1/2', '50%', TINT_INK], [199, '1/4', '25%', GOOD_INK], [257.5, '1/8', '12.5%', WARM_INK]].map(([x, part, pct, c]) => word(x, 24, part, c) + word(x, 55, pct, c)).join(''),
        { top: '100% BAR BENCHMARKS', notes: ['10%: move the decimal one place left', '5%: half of 10% · x% of y = y% of x'] });
    case 'profit-loss':
      return figure(74, 'Cost Price ₹100, Selling Price ₹120, Marked Price ₹150 scale',
        stroke('M10 38 H310', 'var(--line)', 2) +
        [[48, 'CP ₹100', 'Cost Base', TINT_INK], [156, 'SP ₹120', '+20% Profit', GOOD_INK], [266, 'MP ₹150', '20% Off → SP', WARM_INK]].map(([x, a, b, c]) => '<circle cx="' + x + '" cy="38" r="7" fill="' + c + '"/>' + word(x, 20, a, c) + word(x, 66, b, c)).join(''));
    case 'interest':
      return figure(96, 'Simple vs Compound Interest comparison over 2 years',
        word(4, 15, 'Yr 1: SI ₹100 = CI ₹100', INK, 'start') + box(4, 22, 200, 18, TINT, LINE, 4) +
        word(4, 67, 'Yr 2: SI ₹100 · CI ₹110', INK, 'start') + box(4, 74, 200, 18, TINT, LINE, 4) + box(204, 74, 20, 18, WARM, WARM_INK, 2),
        { top: 'SI vs CI ON ₹1,000 AT 10%' });
    case 'ratios':
      return figure(40, 'Ratio scaling diagram merging A:B and B:C into 8:12:15',
        box(2, 3, 68, 34, TINT, LINE) + word(36, 25, 'A = 8', TINT_INK) + box(77, 3, 106, 34, GOOD, GOOD_INK) + word(130, 25, 'B = 12 (3×4)', GOOD_INK) + box(190, 3, 128, 34, WARM, WARM_INK) + word(254, 25, 'C = 15', WARM_INK),
        { top: 'MERGING A:B = 2:3 AND B:C = 4:5', notes: ['Scale both ratios so the common letter B matches at 12.'] });
    case 'averages':
      return figure(112, 'Evenly spaced numbers 14 to 30 balancing at midpoint 22',
        [14, 18, 22, 26, 30].map((v, i) => box(16 + i * 63, 88 - v * 2.4, 36, v * 2.4, v === 22 ? LINE : TINT, 'var(--accentBorder)', 4) + word(34 + i * 63, 107, v)).join('') +
        stroke('M4 35.2 H316', LINE, 1.6, ' stroke-dasharray="4 4"') + word(4, 26, 'AVG = 22', TINT_INK, 'start'));
    case 'tsd':
      return figure(112, 'Distance-Speed-Time triangle and train crossing platform distance',
        '<polygon points="66,4 6,106 126,106" fill="' + TINT + '" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>' + stroke('M36 56 H96 M66 56 V106') +
        word(66, 46, 'D', TINT_INK, 'middle', 18) + word(44, 90, 'S', TINT_INK, 'middle', 18) + word(88, 90, 'T', TINT_INK, 'middle', 18) +
        box(142, 24, 84, 30, 'var(--btn)', 'var(--btn)') + word(184, 44, 'Train (L₁)', 'var(--btnInk)') + box(204, 62, 112, 28, 'var(--surfaceAlt)', 'var(--line)') + word(260, 81, 'Platform (L₂)', MUTED),
        { notes: ['Cross distance = L₁ + L₂'] });
    case 'time-work':
      return figure(38, 'LCM unit bar showing A doing 3 units/day and B doing 2 units/day',
        box(3, 3, 188, 32, TINT, LINE) + word(97, 24, 'A: 3 units/day', TINT_INK) + box(191, 3, 126, 32, WARM, WARM_INK) + word(254, 24, 'B: 2 units/day', WARM_INK),
        { top: 'LCM UNIT METHOD (A=12d, B=18d → Total = 36 units)', notes: [['Together: 5 units/day → 36 ÷ 5 = 7.2 days', 'key']] });
    case 'mixtures':
      return figure(122, 'Alligation cross showing ratio (50-38):(38-30) = 12:8 = 3:2',
        stroke('M72 24 L136 52 M248 24 L184 52', MUTED, 1.5) + stroke('M184 72 L248 100', LINE, 1.6) + stroke('M136 72 L72 100', WARM_INK, 1.6) + ring(160, 62, 29, TINT, LINE) + word(160, 67, 'm=38', TINT_INK) +
        word(4, 16, 'Cheap (c=30)', INK, 'start') + word(316, 16, 'Dear (d=50)', INK, 'end') + word(4, 117, 'd − m = 12', WARM_INK, 'start') + word(316, 117, 'm − c = 8', TINT_INK, 'end'));
    case 'algebra':
      return figure(80, 'Key algebra reciprocal identities and quadratic root sum/product',
        word(2, 18, 'IF x + 1/x = k', TINT_INK, 'start') + word(2, 46, 'x² + 1/x² = k² − 2', INK, 'start') + word(2, 72, 'x³ + 1/x³ = k³ − 3k', INK, 'start') + stroke('M172 4 V76', 'var(--line)', 1.4) +
        word(190, 18, 'ax² + bx + c = 0', WARM_INK, 'start') + word(190, 46, 'α + β = −b / a', INK, 'start') + word(190, 72, 'α × β = c / a', INK, 'start'));
    case 'probability':
      return figure(46, 'Two-coin sample space HH, HT, TH, TT',
        ['HH', 'HT', 'TH', 'TT'].map((s, i) => box(3 + i * 80, 3, 74, 40, s === 'TT' ? 'var(--surfaceAlt)' : TINT, s === 'TT' ? 'var(--line)' : LINE) + word(40 + i * 80, 29, s, INK, 'middle', 17)).join(''),
        { top: '2-COIN SAMPLE SPACE (4 EQUAL OUTCOMES)', notes: ['P(at least 1 Head) = 1 − P(TT) = 3/4'] });
    case 'mensuration':
      return figure(98, '2D rectangle, circle, and 3D cylinder mensuration shapes',
        box(12, 10, 76, 56, TINT, LINE, 4) + ring(152, 38, 31, WARM, WARM_INK) + stroke('M152 38 H183', WARM_INK, 1.6) +
        '<path d="M224 16 V60 A36 9 0 0 0 296 60 V16" fill="' + TINT + '" stroke="' + LINE + '" stroke-width="1.8"/><ellipse cx="260" cy="16" rx="36" ry="9" fill="' + TINT + '" stroke="' + LINE + '" stroke-width="1.8"/>' +
        word(50, 91, 'L × B', TINT_INK) + word(152, 91, 'πr²', WARM_INK) + word(260, 91, 'πr²h (Cyl)', TINT_INK));
    case 'geometry':
      return figure(104, 'Circle tangent perpendicular to radius at 90 degrees',
        ring(138, 52, 44, TINT, LINE) + stroke('M138 52 H182') + stroke('M182 4 V100', WARM_INK, 2) + stroke('M171 52 V41 H182', WARM_INK, 1.4) + '<circle cx="138" cy="52" r="3.5" fill="' + LINE + '"/>' + word(192, 57, '90°', WARM_INK, 'start'),
        { top: 'Radius ⊥ Tangent = 90°', notes: ['Same arc: central = 2 × inscribed', 'Similar triangles: A₁/A₂ = (s₁/s₂)²'] });
    case 'number-series':
      return figure(66, 'Second-order difference sequence 2, 5, 10, 17, 26, 37',
        [2, 5, 10, 17, 26, '?'].map((n, i) => box(2 + i * 54.4, 3, 44, 36, n === '?' ? 'var(--btn)' : TINT, n === '?' ? 'var(--btn)' : 'var(--accentBorder)') + word(24 + i * 54.4, 27, n, n === '?' ? 'var(--btnInk)' : INK, 'middle', 17)).join('') +
        ['+3', '+5', '+7', '+9', '+11'].map((d, i) => word(51 + i * 54.4, 60, d, TINT_INK)).join(''),
        { notes: ['Second difference is +2 each step → 26 + 11 = 37'] });
    case 'clocks-calendars':
      // One o'clock, so the coloured part is one hour: 30°.
      return figure(112, 'Analog clock angle diagram and calendar odd-day rules',
        ring(60, 56, 50, 'var(--surfaceAlt)', LINE) + '<path d="M60 56 V10 A46 46 0 0 1 83 16.2 Z" fill="' + WARM + '"/>' +
        stroke(Array.from({ length: 12 }, (_, h) => { const a = h * Math.PI / 6, p = r => (60 + r * Math.sin(a)).toFixed(1) + ' ' + (56 - r * Math.cos(a)).toFixed(1); return 'M' + p(44) + ' L' + p(49); }).join(' '), MUTED, 1.6) +
        stroke('M60 56 V18', LINE, 2.2) + stroke('M60 56 L74 31.8', INK, 3) + '<circle cx="60" cy="56" r="3.5" fill="' + LINE + '"/>' +
        word(130, 50, '1 hour sector = 30°', INK, 'start') + word(130, 76, 'θ = |30H − 5.5M|', TINT_INK, 'start'),
        { notes: ['Normal yr = 1 odd day · Leap = 2'] });
    case 'coding-directions':
      return figure(122, 'Compass directions and 3-4-5 Pythagoras shortest distance',
        stroke('M68 26 V98 M32 62 H104', 'var(--line)', 1.8) + word(68, 17, 'N', TINT_INK) + word(68, 116, 'S', MUTED) + word(112, 67, 'E', MUTED, 'start') + word(24, 67, 'W', MUTED, 'end') +
        '<path d="M190 100 V34 H278 Z" fill="' + TINT + '" stroke="' + LINE + '" stroke-width="1.8" stroke-linejoin="round"/>' + word(180, 72, '3', INK, 'end', 16) + word(234, 25, '4', INK, 'middle', 16) + word(246, 86, '5', TINT_INK, 'start', 16),
        { notes: ['3-4-5 right triangle'] });
    case 'deduction':
      return figure(118, 'Venn diagram showing All A are B and Some B are C',
        ring(128, 59, 55, TINT, LINE) + ring(214, 59, 50, WARM, WARM_INK) + ring(108, 70, 31, 'var(--surfaceAlt)', LINE) + word(128, 27, 'Blue', TINT_INK) + word(108, 75, 'Pens') + word(222, 64, 'Plastic', WARM_INK),
        { notes: [['All Pens are Blue.', 'key'], 'Some Blue are Plastic.', ['≠ All Pens are Plastic', 'bad']] });
    case 'data-sufficiency':
      return figure(106, 'Data Sufficiency 3-step decision flow: I alone, II alone, Combine',
        [['Test I Alone', TINT, LINE, TINT_INK], ['Test II Alone', GOOD, GOOD_INK, GOOD_INK], ['Combine I+II', WARM, WARM_INK, WARM_INK]].map(([t, fill, edge, ink], i) => box(60, 3 + i * 36, 200, 28, fill, edge) + word(160, 22 + i * 36, t, ink)).join('') + stroke('M160 31 V39 M160 67 V75', MUTED, 1.6),
        { notes: [['1 unique answer = Sufficient', 'key'], 'Multiple answers (like ±5) = NOT Sufficient'] });
    case 'word-relations':
      return figure(42, 'Word analogy bridge Painter:Brush :: Carpenter:Hammer',
        box(2, 4, 122, 34, TINT, LINE) + word(63, 26, 'Painter : Brush', TINT_INK) + word(139, 26, '::', INK, 'middle', 17) + box(154, 4, 164, 34, WARM, WARM_INK) + word(236, 26, 'Carpenter : Hammer', WARM_INK),
        { notes: ['Keep relation order and part of speech identical.'] });
    case 'grammar-spot':
      return figure(60, 'Subject-verb agreement example highlighting singular subject Each',
        '<g translate="no">' + word(160, 20, '<tspan fill="' + TINT_INK + '">Each</tspan> of the players', INK, 'middle', 17) + word(160, 48, '[ <tspan fill="' + GOOD_INK + '">has</tspan> / <tspan fill="' + 'var(--badInk)' + '" text-decoration="line-through">have</tspan> ] a jersey.', INK, 'middle', 17) + '</g>',
        { notes: ['The subject is "Each", so use "has".'] });
    case 'para-jumbles':
      return figure(80, 'Four-step paragraph sequence: Opener, Noun-Pronoun link, Pivot, Result',
        ['1. Opener', '2. Noun → Pronoun', '3. Pivot', '4. Result'].map((t, i) => box(2 + (i % 2) * 161, 3 + (i >> 1) * 41, 155, 33, i ? 'var(--surfaceAlt)' : TINT, i ? 'var(--line)' : LINE) + word(79.5 + (i % 2) * 161, 25 + (i >> 1) * 41, t, i ? INK : TINT_INK)).join(''),
        { notes: ['Full Name → Acronym · Cause → "Therefore / Thus" → Effect'] });
    case 'reading-comp':
      // A passage: the bracket holds all of it, one line supports the answer, one word goes too far.
      return figure(84, 'Reading comprehension strategy: Main Idea, Valid Inference, Avoid Extremes',
        stroke('M54 6 H46 V78 H54', LINE, 2.4) + [196, 212, 188, 206, 150].map((w, i) => '<rect x="64" y="' + (7 + i * 15) + '" width="' + w + '" height="8" rx="4" fill="' + (i === 2 ? GOOD_INK : 'var(--line)') + '"/>').join('') + '<rect x="176" y="52" width="46" height="8" rx="4" fill="var(--bad)"/>',
        { notes: [['MAIN IDEA = Whole Passage Theme', 'main'], ['INFERENCE = 100% Text-Supported', 'good'], ['TRAP: Extreme words ("always / never / proves")', 'bad']] });
    case 'spatial-mirror':
      return figure(132, '3x3x3 painted cube breakdown: 8 corners, 12 edges, 6 centers, 1 hidden core', paintedCube(),
        { top: '3×3×3 Painted Cube (27)', notes: ['3 faces (corners): 8 · 2 faces (edges): 12', '1 face (centers): 6 · 0 faces (core): 1'] });
    case 'data-interpretation':
      return figure(100, 'Example table showing share of total sales across two quarters',
        box(2, 2, 316, 96, 'var(--surfaceAlt)', 'var(--line)') + stroke('M2 34 H318 M2 66 H318 M76 2 V98 M198 2 V98', 'var(--line)', 1.2) +
        [['Quarter', 'Example sales', 'Share of total'], ['Q1', '₹40k', '40%'], ['Q2', '₹60k', '60%']].map((row, r) => row.map((t, c) => word([39, 137, 258][c], 23 + r * 32, t, r ? (c === 2 ? TINT_INK : INK) : MUTED)).join('')).join(''));
    default:
      return '';
  }
}

/* The first run of a level uses the set written for it. Every later run is new; `state` holds what was answered. */
export function buildLevelDrill(chapterId, tier = 1, attempt = 0, state = {}) {
  const t = [1, 2, 3].includes(Number(tier)) ? Number(tier) : 1;
  return freshLessonSet(state, chapterById(chapterId), {tier: t, count: 5, firstTry: !attempt, ...(attempt ? {} : {seed: 1})});
}

export function buildChapterQuiz(id, seed = Date.now(), state = {}) {
  const ch = allById.get(id);
  return ch ? freshMix(state, [ch], {count: 10, tier: [1, 2, 3], seed: seed >>> 0}) : [];
}

export function buildMixedAptitudeQuiz(seed = 1, chapters = aptitudeChapters, state = {}, count = 5) {
  return freshMix(state, chapters, {count, tier: 2, seed: seed >>> 0});
}

/** Every lesson for every learner, whatever plan is active. */
export const allChapters = () => [...allById.values()];

export function chapterById(id) {
  return allById.get(id) || aptitudeChapters[0];
}

export function chaptersForPillar(pillarId) {
  return pillarId === 'all' ? aptitudeChapters : aptitudeChapters.filter(c => c.pillar === pillarId);
}

export function recommendedChapterForSkill(skillId, readMap = {}, drillsMap = {}, chapters = aptitudeChapters, levelsMap = {}) {
  const matches = chapters.filter(c => c.skillId === skillId);
  if (!matches.length) return chapters[0];
  return matches.find(c => !readMap[c.id] || (!(drillsMap[c.id]?.best >= 4) && !(levelsMap[levelKey(c.id, 1)]?.best >= 4))) || matches[0];
}

export function levelKey(chapterId, tier) {
  return chapterId + ':' + tier;
}

export function ensureAptitudeState(state) {
  state.aptitude ??= { read: {}, bookmarks: {}, drills: {}, levels: {}, topicLevels: {} };
  state.aptitude.completed ??= {};
  state.aptitude.notes ??= {};
  state.aptitude.quizBest ??= {};
  state.aptitude.read ??= {};
  state.aptitude.at ??= {};
  state.aptitude.bookmarks ??= {};
  state.aptitude.drills ??= {};
  state.aptitude.levels ??= {};
  state.aptitude.topicLevels ??= {};
  return state.aptitude;
}

export function topicLevelStars(score, total = 5) {
  if (total <= 0 || score <= 0) return 0;
  return Math.max(0, Math.min(5, Math.round((score / total) * 5)));
}

const topicLevelsCache = new WeakMap(), MAX_EXTRA_LEVELS = 120;
export function topicLevelsForChapter(ch) {
  if (!ch) return [];
  if (topicLevelsCache.has(ch)) return topicLevelsCache.get(ch);
  const out = [];
  const tierLabels = ['Foundational', 'Exam Standard', 'Speed & Tricky'];
  // Questions are looked up when a level is opened: a subject lesson has thousands of them.
  for (const t of [1, 2, 3]) if (ch.questionTotal || ch.levels?.[t]?.length) out.push({ levelNum: out.length + 1, label: tierLabels[t - 1], tier: t, get questions() { return ch.levels[t].slice(0, 5); } });
  const extraCount = Math.min(MAX_EXTRA_LEVELS, Math.floor((ch.questionTotal || ch.bank?.length || 0) / 5));
  for (let i = 0; i < extraCount; i++) {
    const third = Math.min(2, Math.floor(i * 3 / extraCount));
    out.push({ levelNum: out.length + 1, label: ['Applied', 'Advanced', 'Expert'][third], tier: third + 1, get questions() { return ch.bank.slice(i * 5, i * 5 + 5); } });
  }
  topicLevelsCache.set(ch, out);
  return out;
}

export function topicLevelRecord(state, chapterId, levelNum) {
  const apt = ensureAptitudeState(state);
  const rec = apt.topicLevels?.[levelKey(chapterId, levelNum)];
  if (rec && levelNum > 3) return rec;
  if (levelNum <= 3) {
    const leg = apt.levels?.[levelKey(chapterId, levelNum)];
    // The same level can be passed from either practice list; the better score counts.
    if (rec) return leg && (leg.best || 0) > (rec.best || 0) ? { ...rec, best: leg.best, stars: topicLevelStars(leg.best, 5) } : rec;
    if (leg && (leg.best > 0 || leg.attempts > 0)) {
      return { stars: topicLevelStars(leg.best || 0, 5), best: leg.best || 0, attempts: leg.attempts || 0, lastDay: leg.lastDay || '' };
    }
    if (levelNum === 1 && (apt.drills?.[chapterId]?.best || 0) > 0) {
      const b = apt.drills[chapterId].best;
      return { stars: topicLevelStars(b, 5), best: b, attempts: apt.drills[chapterId].attempts || 1, lastDay: apt.drills[chapterId].lastDay || '' };
    }
  }
  return null;
}

export function isTopicLevelUnlocked(state, chapterId, levelNum) {
  if (levelNum <= 1) return true;
  const prev = topicLevelRecord(state, chapterId, levelNum - 1);
  if (prev && (prev.best || 0) >= 3) return true;
  if (levelNum <= 3 && isLevelUnlocked(state, chapterId, levelNum)) return true;
  return false;
}

export function topicProgressSummary(state, ch) {
  const levels = topicLevelsForChapter(ch);
  const totalLevels = levels.length;
  const maxStars = totalLevels * 5;
  let clearedLevels = 0, starsEarned = 0;
  for (const lvl of levels) {
    const rec = topicLevelRecord(state, ch.id, lvl.levelNum);
    const st = rec ? (rec.stars || 0) : 0;
    if (rec && (rec.best || 0) >= 3) clearedLevels++;
    starsEarned += st;
  }
  const pct = maxStars > 0 ? Math.round((100 * starsEarned) / maxStars) : 0;
  return { totalLevels, clearedLevels, starsEarned, maxStars, pct };
}

export function isLevelUnlocked(state, chapterId, tier) {
  if (tier <= 1) return true;
  const apt = ensureAptitudeState(state);
  const prev = apt.levels[levelKey(chapterId, tier - 1)];
  if (prev && ((prev.stars || 0) >= 1 || (prev.best || 0) >= 3)) return true;
  if (tier === 2 && (apt.drills[chapterId]?.best || 0) >= 3) return true;
  return false;
}

export function starsForDrill(score, total = 5, tier = 1, sec = 0) {
  if (total <= 0 || score < Math.ceil(total * 0.6)) return 0;
  if (score === total) {
    if (tier === 3 && sec > 240) return 2;
    return 3;
  }
  return score >= Math.ceil(total * 0.8) ? 2 : 1;
}

export function aptitudeSummary(state) {
  const apt = ensureAptitudeState(state);
  const chapters = curriculum(state.player);
  const total = chapters.length;
  const totalLevels = total * 3;
  const maxStars = totalLevels * 3;
  const readCount = chapters.filter(c => apt.completed[c.id]).length;
  const bookmarkCount = chapters.filter(c => apt.bookmarks[c.id]).length;
  let levelsCleared = 0, starsEarned = 0;
  for (const ch of chapters) {
    for (const t of [1, 2, 3]) {
      const rec = apt.levels[levelKey(ch.id, t)];
      const legacyPass = t === 1 && !rec && (apt.drills[ch.id]?.best || 0) >= 3;
      const st = rec ? (rec.stars || 0) : (legacyPass ? (apt.drills[ch.id].best >= 5 ? 3 : apt.drills[ch.id].best >= 4 ? 2 : 1) : 0);
      if (st > 0) levelsCleared++;
      starsEarned += st;
    }
  }
  const drillsPassed = chapters.filter(c => (apt.drills[c.id]?.best || 0) >= 3 || (apt.levels[levelKey(c.id, 1)]?.stars || 0) > 0).length;
  return { total, totalLevels, maxStars, readCount, bookmarkCount, drillsPassed, levelsCleared, starsEarned };
}

export function aptitudeSkillBreakdown(state, chapters = curriculum(state.player)) {
  const apt = ensureAptitudeState(state);
  const bySkill = {};
  for (const ch of chapters) {
    const sid = ch.skillId || 'math';
    bySkill[sid] ??= { starsEarned: 0, maxStars: 0, levelsCleared: 0, totalLevels: 0 };
    for (const t of [1, 2, 3]) {
      const rec = apt.levels[levelKey(ch.id, t)];
      const legacyPass = t === 1 && !rec && (apt.drills[ch.id]?.best || 0) >= 3;
      const st = rec ? (rec.stars || 0) : (legacyPass ? (apt.drills[ch.id].best >= 5 ? 3 : apt.drills[ch.id].best >= 4 ? 2 : 1) : 0);
      bySkill[sid].totalLevels++;
      bySkill[sid].maxStars += 3;
      if (st > 0) bySkill[sid].levelsCleared++;
      bySkill[sid].starsEarned += st;
    }
  }
  return bySkill;
}
