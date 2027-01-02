/* The figures: one fine line drawing per topic, each a real diagram of what the topic teaches.
   They are drawn in currentColor at low strength, with one part in --glow, so they sit quietly behind the words
   on the main card and follow light mode, dark mode and the subject. Plain SVG, so they work offline. */
const r1 = n => Math.round(n * 10) / 10;
const range = n => Array.from({ length: n }, (_, i) => i);
const line = (d, o = .5, w = 1.5) => `<path d="${d}" opacity="${o}" stroke-width="${w}"/>`;
const glow = (d, w = 2.5) => `<path d="${d}" stroke="var(--glow)" stroke-width="${w}"/>`;
const ring = (x, y, r, o = .5) => `<circle cx="${x}" cy="${y}" r="${r}" opacity="${o}"/>`;
const dot = (x, y, r = 3, o = .7) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" opacity="${o}" fill="currentColor" stroke="none"/>`;
const lit = (x, y, r = 4.5) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="var(--glow)" stroke="none"/>`;
const at = (cx, cy, r, deg) => [r1(cx + r * Math.cos(deg * Math.PI / 180)), r1(cy + r * Math.sin(deg * Math.PI / 180))];
const plot = (f, from, to, step = 6) => range(Math.floor((to - from) / step) + 1).map(i => (i ? 'L' : 'M') + r1(from + i * step) + ' ' + r1(f(from + i * step))).join('');
const axes = line('M30 20V176H220', .6) + line(range(6).map(i => `M${60 + i * 30} 176v5M25 ${26 + i * 28}h5`).join(''), .4);
const text = (x, y, t, size, o = .8) => `<text x="${x}" y="${y}" font-size="${size}" opacity="${o}" fill="currentColor" stroke="none" text-anchor="middle" font-weight="500">${t}</text>`;
/* The corner of a cube drawn with even angles: x and y along the floor, z up. */
const iso = (x, y, z) => r1(120 + (x - y) * 30) + ' ' + r1(118 + (x + y) * 17 - z * 34);
const face = (...pts) => 'M' + pts.map(p => iso(...p)).join('L') + 'Z';

const SCENES = {
  // Two trains on a distance-time graph: they meet where the lines cross.
  train: axes + line('M30 176L210 40', .6) + line('M30 52L210 160', .6) + line('M129 176V101H30', .35) + lit(129, 101.3, 6),
  // A share of the whole, with the ring marked in tenths.
  pie: ring(120, 100, 74, .35) + ring(120, 100, 46, .35) + line(range(20).map(i => `M${at(120, 100, 80, i * 18)}L${at(120, 100, i % 2 ? 84 : 89, i * 18)}`).join(''), .45) + `<path d="M${at(120, 100, 60, -90)}A60 60 0 0 1 ${at(120, 100, 60, 36)}" stroke="var(--glow)" stroke-width="22" stroke-linecap="butt" opacity=".9"/>`,
  // A balance: a longer arm carries a smaller weight.
  scales: line('M120 176V74M92 176h56', .6) + line('M34 92L214 54', .7) + ring(120, 74, 6, .7) + line('M34 92l-18 44h36zM214 54l-14 34h28z', .45) + line('M10 136h48M194 88h40', .6) + lit(34, 124, 7) + lit(214, 79, 4.5),
  // Compound growth against simple growth.
  coins: axes + line(range(6).map(i => `M${48 + i * 30} 176V${r1(150 - 9 * 1.62 ** i)}`).join(''), .3, 9) + line('M30 150L216 92', .4) + glow(plot(x => 150 - 9 * 1.62 ** ((x - 48) / 30), 42, 204)) + lit(204, 43.6),
  // A dial, with the angle between the hands.
  clock: ring(120, 100, 80, .5) + line(range(60).map(i => `M${at(120, 100, 74, i * 6)}L${at(120, 100, i % 5 ? 71 : 64, i * 6)}`).join(''), .45) + line(`M120 100L${at(120, 100, 40, -150)}`, .9, 3) + line(`M120 100L${at(120, 100, 60, -30)}`, .9, 2) + glow(`M${at(120, 100, 26, -150)}A26 26 0 0 1 ${at(120, 100, 26, -30)}`) + dot(120, 100, 4, 1),
  // A triangle in a circle, with its right angle.
  shapes: ring(120, 100, 78, .4) + line('M42 100H198', .5) + line('M42 100L159 32.500L198 100', .8) + glow('M150.5 37.500l5 8.700l8.6-5') + line('M159 32.500V100', .35) + dot(120, 100) + lit(159, 32.5) + dot(42, 100, 3.5, .9) + dot(198, 100, 3.5, .9),
  // Triangular numbers: each row adds the next whole number.
  blocks: range(8).map(row => range(row + 1).map(i => (row === 7 ? lit : dot)(120 + (i - row / 2) * 23, 22 + row * 21, row === 7 ? 4.5 : 3.5, .35 + row * .05)).join('')).join('') + line('M28 190H212', .3),
  // Columns with their average.
  bars: axes + line([88, 52, 112, 70, 128, 96].map((h, i) => `M${50 + i * 30} 175V${176 - h}`).join(''), .35, 12) + glow('M30 85H216') + lit(216, 85),
  // A parabola and its roots.
  algebra: line('M20 128H220M120 14V188', .5) + line(range(9).map(i => `M${40 + i * 20} 125v6`).join(''), .4) + glow(plot(x => 168 - .0174 * (x - 120) ** 2, 30, 210)) + lit(72, 128) + lit(168, 128),
  // Seats round a table, each joined to the ones it may sit beside.
  table: ring(120, 100, 44, .4) + line(range(8).map(i => range(8).filter(j => j > i && (j - i) % 3 === 0).map(j => `M${at(120, 100, 76, i * 45)}L${at(120, 100, 76, j * 45)}`).join('')).join(''), .28) + range(8).map(i => (i === 6 ? lit : dot)(...at(120, 100, 76, i * 45), i === 6 ? 9 : 7, .75)).join(''),
  // A growing series: each ring is the last one times the same number.
  steps: range(6).map(i => ring(r1(30 + 7 * 1.62 ** i), 176 - r1(7 * 1.62 ** i), r1(7 * 1.62 ** i), r1(.3 + i * .07))).join('') + line('M24 176H220', .5) + range(6).map(i => (i === 5 ? lit : dot)(30 + 7 * 1.62 ** i, 176, i === 5 ? 5 : 3, .8)).join(''),
  // A route and the straight line home.
  signpost: line(range(7).map(i => `M${30 + i * 30} 20V180M30 ${20 + i * 26.6}H210`).join(''), .16) + line('M60 153V46.600H150V100H180', .8, 2) + `<path d="M180 100L60 153" stroke="var(--glow)" stroke-width="2.5" stroke-dasharray="2 8"/>` + dot(60, 153, 5, 1) + lit(180, 100, 6),
  // A passage with the line that holds the answer.
  book: line('M52 28H206M34 50H206M34 72H178M34 116H206M34 138H196M34 160H120', .38, 4) + glow('M34 94H164', 5) + line('M22 86V102', .9, 2),
  // A letter on its guide lines.
  letters: line('M16 46H224M16 92H224M16 150H224', .3) + line('M16 178H224', .18) + `<text x="112" y="150" font-size="146" font-weight="500" text-anchor="middle" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".75">Aa</text>` + lit(224, 92) + lit(224, 150),
  // A stack of cubes seen from above.
  cube: line(face([0, 0, 0], [2, 0, 0], [2, 2, 0], [0, 2, 0]) + face([0, 2, 2], [2, 2, 2], [2, 2, 0], [0, 2, 0]) + face([2, 0, 2], [2, 2, 2], [2, 2, 0], [2, 0, 0]) + face([0, 0, 2], [2, 0, 2], [2, 2, 2], [0, 2, 2]), .6) + line('M' + iso(1, 2, 0) + 'L' + iso(1, 2, 2) + 'L' + iso(1, 0, 2) + 'M' + iso(0, 2, 1) + 'L' + iso(2, 2, 1) + 'L' + iso(2, 0, 1) + 'M' + iso(2, 1, 0) + 'L' + iso(2, 1, 2) + 'L' + iso(0, 1, 2), .35) + `<path d="${face([1, 1, 2], [2, 1, 2], [2, 2, 2], [1, 2, 2])}" fill="var(--glow)" stroke="none" opacity=".85"/>`,
  // A search tree and the path taken through it.
  computer: line('M120 28L60 78M120 28L180 78M60 78L30 130M60 78L90 130M180 78L150 130M180 78L210 130M90 130L72 176M90 130L108 176M150 130L132 176M150 130L168 176', .42) + glow('M120 28L180 78L150 130L168 176') + [[60, 78], [30, 130], [90, 130], [210, 130], [72, 176], [108, 176], [132, 176]].map(p => dot(...p, 5, .8)).join('') + [[120, 28], [180, 78], [150, 130], [168, 176]].map(p => lit(...p, 5.5)).join(''),
  // Contours of a hill, and the way up.
  mountain: range(6).map(i => { const k = 1 - i * .165; return line(`M${r1(128 - 104 * k)} ${r1(104 + 8 * k)}C${r1(128 - 100 * k)} ${r1(104 - 62 * k)} ${r1(128 - 34 * k)} ${r1(104 - 88 * k)} ${r1(128 + 22 * k)} ${r1(104 - 78 * k)}S${r1(128 + 106 * k)} ${r1(104 - 20 * k)} ${r1(128 + 98 * k)} ${r1(104 + 30 * k)}S${r1(128 + 10 * k)} ${r1(104 + 92 * k)} ${r1(128 - 44 * k)} ${r1(104 + 80 * k)}S${r1(128 - 106 * k)} ${r1(104 + 56 * k)} ${r1(128 - 104 * k)} ${r1(104 + 8 * k)}Z`, r1(.25 + i * .09)); }).join('') + `<path d="M34 176C70 150 58 124 92 124S118 108 130 101" stroke="var(--glow)" stroke-width="2.5" stroke-dasharray="2 8"/>` + lit(130, 101, 6),
  // Several subjects, one place where they meet.
  cards: ring(92, 82, 58, .5) + ring(148, 82, 58, .5) + ring(120, 128, 58, .5) + `<path d="M120 31.200A58 58 0 0 1 148.3 77.200A58 58 0 0 1 176.6 121A58 58 0 0 1 120 133.200A58 58 0 0 1 63.4 121A58 58 0 0 1 91.7 77.200A58 58 0 0 1 120 31.200Z" fill="currentColor" stroke="none" opacity=".05"/>` + `<path d="M120 133.200A58 58 0 0 1 91.4 77.500A58 58 0 0 1 148.6 77.500A58 58 0 0 1 120 133.200Z" fill="var(--glow)" stroke="none" opacity=".9"/>`,
  // A grid part filled, with the next cell to solve.
  tiles: line(range(10).map(i => `M${39 + i * 18} 19V181M39 ${19 + i * 18}H201`).join(''), .2, 1) + line('M39 19H201V181H39ZM93 19V181M147 19V181M39 73H201M39 127H201', .6) + [[0, 1, 5], [1, 4, 9], [2, 7, 3], [3, 2, 8], [4, 0, 2], [5, 6, 7], [6, 3, 1], [7, 8, 6], [8, 5, 4]].map(([r, c, n]) => text(48 + c * 18, 32.5 + r * 18, n, 12, .7)).join('') + `<rect x="111" y="91" width="18" height="18" fill="var(--glow)" stroke="none"/>`,
  // Back round the loop, and out higher than before.
  again: line(range(4).map(i => { const r = 20 + i * 18; return `M${120 - r} 100A${r} ${r} 0 0 1 ${120 + r} 100A${r + 9} ${r + 9} 0 0 1 ${120 - r - 18} 100`; }).join(''), .45) + glow('M30 100A90 90 0 0 1 120 10') + lit(120, 10, 6) + dot(100, 100, 4, .9),
  // Every ring closed.
  trophy: range(5).map(i => ring(120, 100, 22 + i * 15, r1(.55 - i * .08))).join('') + line(range(36).map(i => `M${at(120, 100, 88, i * 10)}L${at(120, 100, 93, i * 10)}`).join(''), .4) + glow('M104 101l11 11l22-24', 4)
};

/* Small subject signs in the same line, for lists. They take the colour of the text round them. */
const MARKS = {
  quant: '<path d="M4 20V4M4 20H20M7 16c5 0 7-3 8.5-10.5"/><circle cx="16" cy="5" r="1.6" fill="currentColor" stroke="none"/>',
  logic: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="9" cy="18" r="2.5"/><path d="M8.5 6.400l7 1.200M6.6 8.500l1.8 7.100M16.2 9.900l-5.5 6.2"/>',
  verbal: '<path d="M3 18L8.5 5L14 18M5 13.500h7"/><circle cx="18" cy="14.8" r="3.2"/><path d="M21.2 11.500V18"/>',
  visual: '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500l8-4.500M12 12v9"/>',
  subjects: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3.8 6 3.8 9s-.8 6-3.8 9c-3-3-3.8-6-3.8-9s.8-6 3.8-9z"/>',
  puzzles: '<path d="M4 4h16v16H4zM4 9.330h16M4 14.670h16M9.33 4v16M14.67 4v16"/><path d="M9.33 9.330h5.340v5.340H9.330z" fill="currentColor" stroke="none"/>'
};
/* First match wins. The text is the lesson's id and title, so school lessons find a figure from what they teach. */
const TOPICS = [
  [/percent/, 'pie'], [/tsd|speed|distance|train/, 'train'], [/ratio|mixture|proportion|weight/, 'scales'], [/profit|interest|money|price|discount|accounts/, 'coins'],
  [/clock|calendar|\btime\b|time-|throughput|rates/, 'clock'], [/fraction|parts of a whole|decimal/, 'pie'], [/average|weighted|centre|statistic|data-interp|probab|complement/, 'bars'],
  [/algebra|equation|polynomial|linear|limit|relation|function/, 'algebra'], [/geometr|triangle|mensur|area|perimeter|volume|trigon|vector|circle|angle|shape/, 'shapes'],
  [/series|progression|pattern/, 'steps'], [/direction|coding|blood/, 'signpost'], [/grammar|word|vocab|synonym/, 'letters'], [/reading|jumble/, 'book'], [/spatial|mirror|cube/, 'cube']
];
const DEFAULTS = { quant: 'blocks', logic: 'table', verbal: 'letters', visual: 'cube', subjects: 'computer', practice: 'cards', levels: 'mountain', daily: 'tiles', review: 'again', done: 'trophy' };

export const sceneFor = (subject, topic = '') => (topic && TOPICS.find(([re]) => re.test(topic.toLowerCase()))?.[1]) || DEFAULTS[subject] || 'cards';
export const scene = name => `<svg class="scene" viewBox="0 0 240 200" preserveAspectRatio="xMaxYMid meet" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SCENES[name] || SCENES.cards}</svg>`;
export const mark = id => `<svg class="subMark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MARKS[id] || MARKS.puzzles}</svg>`;
export const sceneNames = Object.keys(SCENES);
