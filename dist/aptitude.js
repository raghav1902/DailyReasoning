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

const svgWrap = (inner, label) =>
  '<svg class="lessonSvg" viewBox="0 0 320 112" role="img" aria-label="' + label + '">' + inner + '</svg>';

export function chapterDiagram(id) {
  switch (id) {
    case 'number-system':
      return svgWrap(
        '<rect x="14" y="14" width="292" height="84" rx="8" fill="var(--surfaceAlt)" stroke="var(--line)"/>' +
        '<text x="28" y="36" font-size="11" font-weight="700" fill="var(--muted)">UNIT DIGIT CYCLE (Base 7)</text>' +
        ['7¹=7', '7²=49', '7³=343', '7⁴=2401'].map((t, i) =>
          '<rect x="' + (28 + i * 68) + '" y="46" width="58" height="36" rx="6" fill="var(--surface)" stroke="var(--accentBorder)"/>' +
          '<text x="' + (57 + i * 68) + '" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">' + t + '</text>'
        ).join('') +
        '<path d="M262 86 C262 96 56 96 56 86" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="3 3"/>',
        'Power cycle of 7 repeats every 4 steps: 7, 9, 3, 1'
      );
    case 'hcf-lcm':
      return svgWrap(
        '<circle cx="122" cy="56" r="40" fill="var(--tintSoft)" stroke="var(--accent)" stroke-width="1.8" opacity=".8"/>' +
        '<circle cx="172" cy="56" r="40" fill="#dcf3e4" stroke="#1d663c" stroke-width="1.8" opacity=".75"/>' +
        '<text x="98" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">24</text><text x="98" y="66" text-anchor="middle" font-size="10" fill="var(--muted)">2³×3</text>' +
        '<text x="147" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent)">HCF</text><text x="147" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent)">12</text>' +
        '<text x="196" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">36</text><text x="196" y="66" text-anchor="middle" font-size="10" fill="var(--muted)">2²×3²</text>' +
        '<text x="266" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">LCM</text><text x="266" y="68" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ink)">72</text>',
        'Venn overlap showing HCF 12 and LCM 72 of 24 and 36'
      );
    case 'percentages':
      return svgWrap(
        '<text x="20" y="25" font-size="11" font-weight="700" fill="var(--muted)">100% BAR BENCHMARKS</text>' +
        '<rect x="20" y="34" width="280" height="26" rx="5" fill="var(--surfaceAlt)" stroke="var(--line)"/>' +
        '<rect x="20" y="34" width="140" height="26" rx="5" fill="var(--tintSoft)" stroke="var(--accent)"/>' +
        '<rect x="160" y="34" width="70" height="26" fill="#dcf3e4" stroke="#1d663c"/>' +
        '<rect x="230" y="34" width="35" height="26" fill="#fff0db" stroke="#b45309"/>' +
        '<text x="90" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accentInk)">50% (1/2)</text>' +
        '<text x="195" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#1d663c">25% (1/4)</text>' +
        '<text x="247" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#9a4606">12.5%</text>' +
        '<text x="20" y="84" font-size="11" fill="var(--muted)">10%: move the decimal one place left</text>' +
        '<text x="20" y="101" font-size="11" fill="var(--muted)">5%: half of 10% · x% of y = y% of x</text>',
        'Percentage bar split into 50%, 25%, and 12.5% benchmarks'
      );
    case 'profit-loss':
      return svgWrap(
        '<line x1="26" y1="62" x2="294" y2="62" stroke="var(--line)" stroke-width="2"/>' +
        '<circle cx="70" cy="62" r="7" fill="var(--accent)"/><text x="70" y="44" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">CP ₹100</text><text x="70" y="86" text-anchor="middle" font-size="10" fill="var(--muted)">Cost Base</text>' +
        '<circle cx="176" cy="62" r="7" fill="#1d663c"/><text x="176" y="44" text-anchor="middle" font-size="11" font-weight="800" fill="#1d663c">SP ₹120</text><text x="176" y="86" text-anchor="middle" font-size="10" fill="#1d663c">+20% Profit</text>' +
        '<circle cx="258" cy="62" r="7" fill="#b45309"/><text x="258" y="44" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">MP ₹150</text><text x="258" y="86" text-anchor="middle" font-size="10" fill="#b45309">20% Off → SP</text>',
        'Cost Price ₹100, Selling Price ₹120, Marked Price ₹150 scale'
      );
    case 'interest':
      return svgWrap(
        '<text x="20" y="22" font-size="11" font-weight="700" fill="var(--muted)">SI vs CI ON ₹1,000 AT 10%</text>' +
        '<rect x="20" y="34" width="120" height="22" rx="4" fill="var(--surfaceAlt)" stroke="var(--line)"/><rect x="20" y="34" width="60" height="22" rx="4" fill="var(--tintSoft)"/><text x="150" y="49" font-size="11" fill="var(--ink)">Yr 1: SI ₹100 = CI ₹100</text>' +
        '<rect x="20" y="66" width="132" height="22" rx="4" fill="var(--surfaceAlt)" stroke="var(--line)"/><rect x="20" y="66" width="120" height="22" rx="4" fill="var(--tintSoft)"/><rect x="140" y="66" width="12" height="22" fill="#dcf3e4" stroke="#1d663c"/><text x="160" y="81" font-size="11" fill="var(--ink)">Yr 2: SI ₹100 · CI ₹110</text>',
        'Simple vs Compound Interest comparison over 2 years'
      );
    case 'ratios':
      return svgWrap(
        '<text x="24" y="28" font-size="11" font-weight="700" fill="var(--muted)">MERGING A:B = 2:3 AND B:C = 4:5</text>' +
        '<rect x="24" y="40" width="70" height="24" rx="5" fill="var(--tintSoft)" stroke="var(--accent)"/><text x="59" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accentInk)">A = 8</text>' +
        '<rect x="104" y="40" width="104" height="24" rx="5" fill="#dcf3e4" stroke="#1d663c"/><text x="156" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#1d663c">B = 12 (3×4)</text>' +
        '<rect x="218" y="40" width="80" height="24" rx="5" fill="#fff0db" stroke="#b45309"/><text x="258" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#9a4606">C = 15</text>' +
        '<text x="24" y="86" font-size="11" fill="var(--muted)">Scale both ratios so the common letter B matches at 12.</text>',
        'Ratio scaling diagram merging A:B and B:C into 8:12:15'
      );
    case 'averages':
      return svgWrap(
        '<line x1="24" y1="54" x2="296" y2="54" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="4 3"/>' +
        '<text x="296" y="46" text-anchor="end" font-size="10" font-weight="700" fill="var(--accent)">AVG = 22</text>' +
        [14, 18, 22, 26, 30].map((v, i) => {
          const h = v * 1.8;
          return '<rect x="' + (36 + i * 50) + '" y="' + (94 - h) + '" width="30" height="' + h + '" rx="4" fill="' + (v === 22 ? 'var(--accent)' : 'var(--tintSoft)') + '" stroke="var(--accentBorder)"/>' +
            '<text x="' + (51 + i * 50) + '" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">' + v + '</text>';
        }).join(''),
        'Evenly spaced numbers 14 to 30 balancing at midpoint 22'
      );
    case 'tsd':
      return svgWrap(
        '<polygon points="72,18 22,94 122,94" fill="var(--tintSoft)" stroke="var(--accent)" stroke-width="2"/>' +
        '<line x1="47" y1="56" x2="97" y2="56" stroke="var(--accent)" stroke-width="1.4"/><line x1="72" y1="56" x2="72" y2="94" stroke="var(--accent)" stroke-width="1.4"/>' +
        '<text x="72" y="46" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accentInk)">D</text><text x="51" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accentInk)">S</text><text x="93" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accentInk)">T</text>' +
        '<rect x="148" y="30" width="90" height="20" rx="4" fill="var(--accent)"/><text x="193" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Train (L₁)</text>' +
        '<rect x="238" y="48" width="66" height="16" rx="3" fill="var(--surfaceAlt)" stroke="var(--line)"/><text x="271" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="var(--muted)">Platform (L₂)</text>' +
        '<text x="226" y="86" text-anchor="middle" font-size="10.5" fill="var(--muted)">Cross distance = L₁ + L₂</text>',
        'Distance-Speed-Time triangle and train crossing platform distance'
      );
    case 'time-work':
      return svgWrap(
        '<text x="24" y="24" font-size="11" font-weight="700" fill="var(--muted)">LCM UNIT METHOD (A=12d, B=18d → Total = 36 units)</text>' +
        '<rect x="24" y="36" width="272" height="20" rx="5" fill="var(--surfaceAlt)" stroke="var(--line)"/>' +
        '<rect x="24" y="36" width="163" height="20" rx="5" fill="var(--tintSoft)" stroke="var(--accent)"/><rect x="187" y="36" width="109" height="20" rx="5" fill="#dcf3e4" stroke="#1d663c"/>' +
        '<text x="105" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accentInk)">A: 3 units/day</text><text x="241" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d663c">B: 2 units/day</text>' +
        '<text x="24" y="82" font-size="11.5" font-weight="700" fill="var(--ink)">Together: 5 units/day → 36 ÷ 5 = 7.2 days</text>',
        'LCM unit bar showing A doing 3 units/day and B doing 2 units/day'
      );
    case 'mixtures':
      return svgWrap(
        '<text x="58" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Cheap (c=30)</text>' +
        '<text x="262" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Dear (d=50)</text>' +
        '<circle cx="160" cy="56" r="18" fill="var(--tintSoft)" stroke="var(--accent)" stroke-width="1.8"/>' +
        '<text x="160" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accentInk)">m=38</text>' +
        '<line x1="76" y1="34" x2="144" y2="50" stroke="var(--muted)" stroke-width="1.5"/><line x1="176" y1="62" x2="244" y2="80" stroke="var(--accent)" stroke-width="1.6"/>' +
        '<line x1="244" y1="34" x2="176" y2="50" stroke="var(--muted)" stroke-width="1.5"/><line x1="144" y1="62" x2="76" y2="80" stroke="#1d663c" stroke-width="1.6"/>' +
        '<text x="58" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#1d663c">d − m = 12</text>' +
        '<text x="262" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent)">m − c = 8</text>',
        'Alligation cross showing ratio (50-38):(38-30) = 12:8 = 3:2'
      );
    case 'algebra':
      return svgWrap(
        '<rect x="18" y="16" width="284" height="80" rx="8" fill="var(--surfaceAlt)" stroke="var(--line)"/>' +
        '<text x="32" y="40" font-size="11.5" font-weight="700" fill="var(--accent)">IF x + 1/x = k</text>' +
        '<text x="32" y="62" font-size="12" font-weight="700" fill="var(--ink)">x² + 1/x² = k² − 2</text>' +
        '<text x="32" y="82" font-size="12" font-weight="700" fill="var(--ink)">x³ + 1/x³ = k³ − 3k</text>' +
        '<line x1="172" y1="24" x2="172" y2="88" stroke="var(--line)"/>' +
        '<text x="186" y="40" font-size="11" font-weight="700" fill="#1d663c">ax² + bx + c = 0</text>' +
        '<text x="186" y="62" font-size="11.5" fill="var(--ink)">α + β = −b / a</text>' +
        '<text x="186" y="82" font-size="11.5" fill="var(--ink)">α × β = c / a</text>',
        'Key algebra reciprocal identities and quadratic root sum/product'
      );
    case 'probability':
      return svgWrap(
        '<text x="24" y="24" font-size="11" font-weight="700" fill="var(--muted)">2-COIN SAMPLE SPACE (4 EQUAL OUTCOMES)</text>' +
        ['HH', 'HT', 'TH', 'TT'].map((s, i) =>
          '<rect x="' + (24 + i * 70) + '" y="36" width="58" height="38" rx="7" fill="' + (s === 'TT' ? 'var(--surfaceAlt)' : 'var(--tintSoft)') + '" stroke="' + (s === 'TT' ? 'var(--line)' : 'var(--accent)') + '"/>' +
          '<text x="' + (53 + i * 70) + '" y="59" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">' + s + '</text>'
        ).join('') +
        '<text x="24" y="96" font-size="11" fill="var(--muted)">P(at least 1 Head) = 1 − P(TT) = 3/4</text>',
        'Two-coin sample space HH, HT, TH, TT'
      );
    case 'mensuration':
      return svgWrap(
        '<rect x="24" y="26" width="60" height="54" rx="4" fill="var(--tintSoft)" stroke="var(--accent)" stroke-width="1.8"/>' +
        '<circle cx="136" cy="53" r="27" fill="#dcf3e4" stroke="#1d663c" stroke-width="1.8"/>' +
        '<line x1="136" y1="53" x2="163" y2="53" stroke="#1d663c" stroke-width="1.6"/>' +
        '<text x="54" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">L × B</text>' +
        '<text x="136" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#1d663c">πr²</text>' +
        '<ellipse cx="238" cy="30" rx="28" ry="8" fill="var(--tintSoft)" stroke="var(--accent)" stroke-width="1.6"/>' +
        '<line x1="210" y1="30" x2="210" y2="76" stroke="var(--accent)" stroke-width="1.6"/><line x1="266" y1="30" x2="266" y2="76" stroke="var(--accent)" stroke-width="1.6"/>' +
        '<path d="M210 76 A28 8 0 0 0 266 76" fill="none" stroke="var(--accent)" stroke-width="1.6"/>' +
        '<text x="238" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accentInk)">πr²h (Cyl)</text>',
        '2D rectangle, circle, and 3D cylinder mensuration shapes'
      );
    case 'geometry':
      return svgWrap(
        '<circle cx="72" cy="56" r="36" fill="var(--surfaceAlt)" stroke="var(--accent)" stroke-width="1.8"/>' +
        '<line x1="72" y1="56" x2="108" y2="56" stroke="var(--accent)" stroke-width="1.8"/>' +
        '<line x1="108" y1="16" x2="108" y2="96" stroke="#1d663c" stroke-width="2"/>' +
        '<rect x="98" y="46" width="10" height="10" fill="none" stroke="#1d663c" stroke-width="1.4"/>' +
        '<circle cx="72" cy="56" r="3" fill="var(--accent)"/>' +
        '<text x="128" y="44" font-size="11" font-weight="700" fill="var(--ink)">Radius ⊥ Tangent = 90°</text>' +
        '<text x="128" y="64" font-size="10.5" fill="var(--muted)">Same arc: central = 2 × inscribed</text>' +
        '<text x="128" y="82" font-size="10.5" fill="var(--muted)">Similar triangles: A₁/A₂ = (s₁/s₂)²</text>',
        'Circle tangent perpendicular to radius at 90 degrees'
      );
    case 'number-series':
      return svgWrap(
        [2, 5, 10, 17, 26, '?'].map((n, i) =>
          '<rect x="' + (16 + i * 49) + '" y="22" width="38" height="32" rx="6" fill="' + (n === '?' ? 'var(--accent)' : 'var(--surfaceAlt)') + '" stroke="var(--line)"/>' +
          '<text x="' + (35 + i * 49) + '" y="43" text-anchor="middle" font-size="13" font-weight="800" fill="' + (n === '?' ? '#fff' : 'var(--ink)') + '">' + n + '</text>'
        ).join('') +
        ['+3', '+5', '+7', '+9', '+11'].map((d, i) =>
          '<text x="' + (59 + i * 49) + '" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">' + d + '</text>'
        ).join('') +
        '<text x="160" y="98" text-anchor="middle" font-size="10.5" fill="var(--muted)">Second difference is +2 each step → 26 + 11 = 37</text>',
        'Second-order difference sequence 2, 5, 10, 17, 26, 37'
      );
    case 'clocks-calendars':
      return svgWrap(
        '<circle cx="64" cy="56" r="38" fill="var(--surfaceAlt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<line x1="64" y1="56" x2="90" y2="41" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round"/><line x1="64" y1="56" x2="92" y2="72" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>' +
        '<circle cx="64" cy="56" r="3" fill="var(--accent)"/>' +
        '<text x="122" y="38" font-size="11.5" font-weight="700" fill="var(--ink)">1 hour sector = 30°</text>' +
        '<text x="122" y="56" font-size="11" fill="var(--muted)">θ = |30H − 5.5M|</text>' +
        '<text x="122" y="76" font-size="11" fill="var(--muted)">Normal yr = 1 odd day · Leap = 2</text>',
        'Analog clock angle diagram and calendar odd-day rules'
      );
    case 'coding-directions':
      return svgWrap(
        '<line x1="68" y1="18" x2="68" y2="94" stroke="var(--line)" stroke-width="1.6"/><line x1="30" y1="56" x2="106" y2="56" stroke="var(--line)" stroke-width="1.6"/>' +
        '<text x="68" y="14" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent)">N</text><text x="68" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="var(--muted)">S</text>' +
        '<text x="115" y="60" font-size="11" font-weight="800" fill="var(--muted)">E</text><text x="18" y="60" font-size="11" font-weight="800" fill="var(--muted)">W</text>' +
        '<path d="M162 84 L162 34 L228 34 Z" fill="var(--tintSoft)" stroke="var(--accent)" stroke-width="1.8"/>' +
        '<text x="150" y="62" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--ink)">3</text><text x="195" y="28" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">4</text>' +
        '<text x="206" y="70" font-size="11" font-weight="800" fill="var(--accent)">5</text><text x="244" y="60" font-size="10.5" fill="var(--muted)">3-4-5 right</text><text x="244" y="74" font-size="10.5" fill="var(--muted)">triangle</text>',
        'Compass directions and 3-4-5 Pythagoras shortest distance'
      );
    case 'deduction':
      return svgWrap(
        '<circle cx="106" cy="56" r="40" fill="var(--tintSoft)" stroke="var(--accent)" stroke-width="1.8"/><circle cx="94" cy="60" r="21" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6"/>' +
        '<circle cx="152" cy="56" r="34" fill="#dcf3e4" stroke="#1d663c" stroke-width="1.8" opacity=".65"/>' +
        '<text x="94" y="63" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">Pens</text><text x="110" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accentInk)">Blue</text><text x="164" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#1d663c">Plastic</text>' +
        '<text x="206" y="48" font-size="10.5" font-weight="700" fill="var(--ink)">All Pens are Blue.</text><text x="206" y="64" font-size="10.5" fill="var(--muted)">Some Blue are Plastic.</text><text x="206" y="80" font-size="10.5" fill="#b91c1c">≠ All Pens are Plastic</text>',
        'Venn diagram showing All A are B and Some B are C'
      );
    case 'data-sufficiency':
      return svgWrap(
        '<rect x="18" y="18" width="90" height="32" rx="6" fill="var(--tintSoft)" stroke="var(--accent)"/><text x="63" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accentInk)">Test I Alone</text>' +
        '<rect x="118" y="18" width="90" height="32" rx="6" fill="#dcf3e4" stroke="#1d663c"/><text x="163" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d663c">Test II Alone</text>' +
        '<rect x="218" y="18" width="84" height="32" rx="6" fill="#fff0db" stroke="#b45309"/><text x="260" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a4606">Combine I+II</text>' +
        '<text x="160" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">1 unique answer = Sufficient</text>' +
        '<text x="160" y="92" text-anchor="middle" font-size="10.5" fill="var(--muted)">Multiple answers (like ±5) = NOT Sufficient</text>',
        'Data Sufficiency 3-step decision flow: I alone, II alone, Combine'
      );
    case 'word-relations':
      return svgWrap(
        '<rect x="20" y="24" width="124" height="30" rx="6" fill="var(--tintSoft)" stroke="var(--accent)"/><text x="82" y="43" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Painter : Brush</text>' +
        '<text x="160" y="43" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent)">::</text>' +
        '<rect x="176" y="24" width="124" height="30" rx="6" fill="#dcf3e4" stroke="#1d663c"/><text x="238" y="43" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d663c">Carpenter : Hammer</text>' +
        '<text x="160" y="82" text-anchor="middle" font-size="11" fill="var(--muted)">Keep relation order and part of speech identical.</text>',
        'Word analogy bridge Painter:Brush :: Carpenter:Hammer'
      );
    case 'grammar-spot':
      return svgWrap(
        '<rect x="20" y="20" width="280" height="72" rx="8" fill="var(--surfaceAlt)" stroke="var(--line)"/>' +
        '<text x="34" y="44" font-size="12" font-weight="700" fill="var(--ink)">Each of the players  [ has / <tspan fill="#b91c1c" text-decoration="line-through">have</tspan> ]  a jersey.</text>' +
        '<text x="34" y="68" font-size="10.5" fill="var(--muted)">The subject is "Each", so use "has".</text>',
        'Subject-verb agreement example highlighting singular subject Each'
      );
    case 'para-jumbles':
      return svgWrap(
        ['1. Opener', '2. Noun → Pronoun', '3. Pivot', '4. Result'].map((t, i) =>
          '<rect x="' + (14 + i * 75) + '" y="26" width="68" height="36" rx="6" fill="' + (i === 0 ? 'var(--tintSoft)' : 'var(--surfaceAlt)') + '" stroke="' + (i === 0 ? 'var(--accent)' : 'var(--line)') + '"/>' +
          '<text x="' + (48 + i * 75) + '" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">' + t + '</text>'
        ).join('') +
        '<text x="160" y="86" text-anchor="middle" font-size="10.5" fill="var(--muted)">Full Name → Acronym · Cause → "Therefore / Thus" → Effect</text>',
        'Four-step paragraph sequence: Opener, Noun-Pronoun link, Pivot, Result'
      );
    case 'reading-comp':
      return svgWrap(
        '<rect x="18" y="18" width="284" height="76" rx="8" fill="var(--surfaceAlt)" stroke="var(--line)"/>' +
        '<text x="32" y="40" font-size="11" font-weight="700" fill="var(--accent)">MAIN IDEA = Whole Passage Theme</text>' +
        '<text x="32" y="60" font-size="11" font-weight="700" fill="#1d663c">INFERENCE = 100% Text-Supported</text>' +
        '<text x="32" y="80" font-size="10.5" fill="#b91c1c">TRAP: Extreme words ("always / never / proves")</text>',
        'Reading comprehension strategy: Main Idea, Valid Inference, Avoid Extremes'
      );
    case 'spatial-mirror':
      return svgWrap(
        '<rect x="28" y="22" width="60" height="60" rx="4" fill="var(--tintSoft)" stroke="var(--accent)" stroke-width="1.8"/>' +
        '<line x1="48" y1="22" x2="48" y2="82" stroke="var(--accent)" stroke-dasharray="3 2"/><line x1="68" y1="22" x2="68" y2="82" stroke="var(--accent)" stroke-dasharray="3 2"/>' +
        '<line x1="28" y1="42" x2="88" y2="42" stroke="var(--accent)" stroke-dasharray="3 2"/><line x1="28" y1="62" x2="88" y2="62" stroke="var(--accent)" stroke-dasharray="3 2"/>' +
        '<text x="116" y="38" font-size="11" font-weight="700" fill="var(--ink)">3×3×3 Painted Cube (27)</text>' +
        '<text x="116" y="56" font-size="10.5" fill="var(--muted)">3 faces (corners): 8 · 2 faces (edges): 12</text>' +
        '<text x="116" y="74" font-size="10.5" fill="var(--muted)">1 face (centers): 6 · 0 faces (core): 1</text>',
        '3x3x3 painted cube breakdown: 8 corners, 12 edges, 6 centers, 1 hidden core'
      );
    case 'data-interpretation':
      return svgWrap(
        '<rect x="24" y="16" width="272" height="80" rx="6" fill="var(--surfaceAlt)" stroke="var(--line)"/>' +
        '<line x1="24" y1="42" x2="296" y2="42" stroke="var(--line)"/><line x1="114" y1="16" x2="114" y2="96" stroke="var(--line)"/><line x1="205" y1="16" x2="205" y2="96" stroke="var(--line)"/>' +
        '<text x="69" y="33" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">Quarter</text><text x="159" y="33" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">Example sales</text><text x="250" y="33" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">Share of total</text>' +
        '<text x="69" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Q1</text><text x="159" y="62" text-anchor="middle" font-size="11" fill="var(--ink)">₹40k</text><text x="250" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">40%</text>' +
        '<text x="69" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Q2</text><text x="159" y="84" text-anchor="middle" font-size="11" fill="var(--ink)">₹60k</text><text x="250" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#1d663c">60%</text>',
        'Example table showing share of total sales across two quarters'
      );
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
