/* The drawings. Each subject owns a colour (look.css, .s-*), and each topic picks a scene that sits on that colour.
   Everything is plain SVG in the palette, so it works offline and follows the subject's --subDeep shade. */
const INK = '#14121f', SUN = '#ffd84a', ORANGE = '#ff7a2f', LIME = '#d2f04f', PINK = '#ffb3d1', TEAL = '#5fd6c4', BLUE = '#2b3bff';
const rect = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const circle = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, w = 4) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const word = (x, y, text, fill, size = 24) => `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="800" text-anchor="middle">${text}</text>`;
const hill = (x, w, h) => `<path d="M${x - w} 138a${w} ${h} 0 0 1 ${w * 2} 0z" fill="var(--subDeep)"/>`;
const hills = hill(60, 230, 36) + hill(350, 190, 52) + hill(-420, 300, 44) + hill(800, 300, 40);
const ground = (c = '#fff') => `<path d="M-900 138H1300" stroke="${c}" stroke-width="4"/>`;
const wheels = xs => xs.map(x => circle(x, 128, 9, INK)).join('');
const windows = (xs, y, fill) => xs.map(x => rect(x, y, 20, 16, fill, 3)).join('');
const coin = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="28" ry="9" fill="#e0a800"/><ellipse cx="${x}" cy="${y - 5}" rx="28" ry="9" fill="${SUN}"/>`;
const coins = (x, n) => Array.from({ length: n }, (_, i) => coin(x, 130 - i * 13)).join('');
const chair = (x, y, fill) => rect(x, y, 34, 34, fill, 9);

const SCENES = {
  train: hills + circle(318, 52, 30, SUN) + ground() + rect(34, 78, 96, 46, '#fff', 8) + rect(138, 78, 96, 46, '#fff', 8) + path('M242 78h52c28 0 44 24 48 46H242z', ORANGE) + windows([44, 72, 100, 148, 176, 204], 88, BLUE) + path('M288 88h12c12 0 20 8 24 16h-36z', INK) + wheels([56, 108, 160, 212, 264, 318]),
  pie: hills + ground() + circle(130, 82, 52, '#fff') + path('M130 82V30a52 52 0 0 1 52 52z', SUN) + path('M144 70V18a52 52 0 0 1 52 52z', ORANGE) + rect(232, 100, 116, 34, '#fff', 10) + rect(238, 106, 66, 22, LIME, 6) + word(290, 82, '%', '#fff', 44),
  scales: hills + ground() + rect(190, 40, 10, 94, INK) + rect(160, 128, 70, 10, INK, 4) + line('M96 50L294 34', INK, 8) + circle(195, 40, 11, SUN) + line('M96 50l-26 48M96 50l26 48M294 34l-26 48M294 34l26 48', '#fff', 3) + path('M62 98h68a34 24 0 0 1-68 0z', '#fff') + path('M260 82h68a34 24 0 0 1-68 0z', '#fff') + rect(76, 72, 18, 26, ORANGE, 4) + rect(98, 72, 18, 26, ORANGE, 4) + rect(284, 60, 20, 22, LIME, 4),
  coins: hills + ground() + coins(80, 2) + coins(150, 4) + coins(220, 6) + path('M268 44l34-22h46a8 8 0 0 1 8 8v44a8 8 0 0 1-8 8h-46z', '#fff') + circle(296, 52, 6, 'var(--sub)') + word(328, 62, '₹', INK, 30),
  clock: hills + ground() + rect(150, 120, 14, 18, INK, 3) + rect(226, 120, 14, 18, INK, 3) + circle(195, 76, 54, INK) + circle(195, 76, 44, '#fff') + line('M195 46v30l20 14', ORANGE, 7) + circle(195, 76, 6, INK) + circle(150, 30, 15, SUN) + circle(240, 30, 15, SUN) + rect(290, 84, 62, 54, '#fff', 8) + rect(290, 84, 62, 16, ORANGE, 6) + word(321, 128, '28', INK, 24),
  shapes: hills + ground() + path('M40 138L118 30l78 108z', '#fff') + path('M118 138V66l52 72z', 'var(--sub)') + circle(238, 102, 36, SUN) + rect(288, 66, 72, 72, ORANGE, 6) + line('M288 66l72 72', INK, 4),
  blocks: hills + ground() + rect(42, 80, 58, 58, '#fff', 10) + rect(106, 80, 58, 58, ORANGE, 10) + rect(74, 18, 58, 58, SUN, 10) + rect(208, 80, 58, 58, LIME, 10) + rect(272, 80, 58, 58, PINK, 10) + word(71, 120, '1', INK, 34) + word(135, 120, '2', INK, 34) + word(103, 58, '3', INK, 34) + word(237, 121, '+', INK, 40) + word(301, 120, '5', INK, 34),
  bars: hills + ground() + rect(52, 88, 38, 50, '#fff', 6) + rect(100, 48, 38, 90, SUN, 6) + rect(148, 70, 38, 68, '#fff', 6) + rect(196, 30, 38, 108, ORANGE, 6) + line('M30 70h226', INK, 4) + circle(316, 90, 38, '#fff') + path('M316 90V52a38 38 0 0 1 33 57z', INK),
  algebra: hills + ground() + rect(40, 66, 72, 72, '#fff', 14) + word(76, 116, 'x', INK, 48) + word(142, 116, '+', '#fff', 44) + rect(170, 66, 72, 72, SUN, 14) + word(206, 116, '3', INK, 44) + word(272, 116, '=', '#fff', 44) + rect(300, 66, 72, 72, ORANGE, 14) + word(336, 116, '7', INK, 44),
  table: hills + ground(INK) + rect(108, 48, 174, 48, '#fff', 24) + chair(128, 8, INK) + chair(178, 8, SUN) + chair(228, 8, INK) + chair(128, 104, SUN) + chair(178, 104, INK) + chair(228, 104, '#fff') + chair(66, 55, '#fff') + chair(290, 55, SUN) + word(245, 130, '?', INK, 26),
  steps: hills + ground(INK) + rect(40, 110, 62, 28, '#fff', 6) + rect(106, 86, 62, 52, SUN, 6) + rect(172, 62, 62, 76, '#fff', 6) + rect(238, 38, 62, 100, INK, 6) + word(71, 132, '2', INK, 22) + word(137, 120, '4', INK, 26) + word(203, 108, '8', INK, 28) + word(269, 100, '?', LIME, 36),
  signpost: hills + ground(INK) + rect(188, 20, 12, 118, INK, 4) + path('M200 30h96l20 18-20 18h-96z', '#fff') + path('M188 74H96L76 92l20 18h92z', SUN) + word(250, 57, 'N', INK, 24) + word(138, 101, 'W', INK, 24) + circle(330, 112, 26, INK) + path('M330 92l8 20-8 20-8-20z', '#fff'),
  book: hills + ground('#8f1147') + path('M195 58c-30-18-68-20-110-14v84c42-6 80-4 110 10z', '#fff') + path('M195 58c30-18 68-20 110-14v84c-42-6-80-4-110 10z', '#ffe8f1') + line('M104 66c26-2 48 0 70 8M104 86c26-2 48 0 70 8M216 74c22-8 44-10 70-8M216 94c22-8 44-10 70-8', '#8f1147', 4) + path('M286 8h60a10 10 0 0 1 10 10v22a10 10 0 0 1-10 10h-32l-14 12V50h-14a10 10 0 0 1-10-10V18a10 10 0 0 1 10-10z', '#8f1147') + circle(302, 29, 4, '#fff') + circle(316, 29, 4, '#fff') + circle(330, 29, 4, '#fff'),
  letters: hills + ground('#8f1147') + path('M44 26h118a14 14 0 0 1 14 14v48a14 14 0 0 1-14 14H94l-26 22v-22H44a14 14 0 0 1-14-14V40a14 14 0 0 1 14-14z', '#8f1147') + word(103, 78, 'Aa', '#fff', 42) + path('M226 44h112a14 14 0 0 1 14 14v38a14 14 0 0 1-14 14h-10v22l-24-22h-78a14 14 0 0 1-14-14V58a14 14 0 0 1 14-14z', '#fff') + line('M236 68h92M236 86h60', '#8f1147', 5),
  cube: hills + ground() + path('M130 26l58 30v62l-58 22-58-22V56z', INK) + path('M130 26l58 30-58 26-58-26z', '#fff') + path('M130 82l58-26v62l-58 22z', SUN) + path('M130 82L72 56v62l58 22z', ORANGE) + rect(232, 90, 30, 48, '#fff', 5) + rect(270, 58, 30, 80, INK, 5) + rect(308, 74, 30, 64, SUN, 5),
  computer: hills + ground('#0b3a5b') + rect(70, 26, 150, 92, INK, 12) + rect(80, 36, 130, 72, '#fff', 5) + rect(128, 118, 34, 14, INK) + rect(104, 130, 82, 8, INK, 4) + line('M94 56h44M94 72h70M94 88h30', BLUE, 6) + circle(288, 82, 44, BLUE) + path('M262 58c16-12 30-6 28 8s-16 10-18 22-18-2-20-12 2-12 10-18zM300 84c14-8 26 0 24 14s-20 20-28 12-8-20 4-26z', LIME) + rect(276, 126, 24, 12, INK, 3),
  mountain: hill(60, 230, 18) + ground(INK) + path('M60 138L160 34l100 104z', INK) + path('M160 34l24 26-14 10-10-10-12 12-14-10z', '#fff') + path('M200 138l74-76 80 76z', '#4d6b00') + line('M160 34V4', INK, 5) + path('M162 4h42l-12 11 12 11h-42z', ORANGE) + circle(320, 34, 20, SUN),
  cards: hills + ground(INK) + '<g transform="rotate(-10 110 90)">' + rect(62, 30, 84, 100, PINK, 14) + '</g><g transform="rotate(4 180 90)">' + rect(132, 26, 84, 106, ORANGE, 14) + '</g><g transform="rotate(12 250 90)">' + rect(206, 22, 84, 104, LIME, 14) + '</g>' + rect(164, 40, 88, 96, '#fff', 14) + word(208, 106, '?', INK, 56) + '<g transform="rotate(38 330 84)">' + rect(322, 28, 18, 84, BLUE) + path('M322 112h18l-9 20z', '#ffe9c7') + path('M328 126h6l-3 7z', INK) + rect(322, 20, 18, 12, PINK, 4) + '</g>',
  tiles: hills + ground(INK) + rect(116, 12, 158, 126, INK, 14) + [0, 1, 2].map(r => [0, 1, 2, 3].map(c => rect(126 + c * 35, 22 + r * 37, 31, 31, [['#fff', SUN, '#fff', ORANGE], [LIME, '#fff', '#fff', '#fff'], ['#fff', '#fff', PINK, '#fff']][r][c], 6)).join('')).join('') + word(141, 46, '4', INK, 22) + word(212, 82, '9', INK, 22) + circle(330, 104, 34, '#fff') + circle(330, 104, 22, ORANGE) + circle(330, 104, 9, '#fff'),
  again: hills + ground(INK) + rect(70, 40, 92, 98, '#fff', 14) + line('M96 72l40 40M136 72l-40 40', ORANGE, 9) + rect(228, 40, 92, 98, LIME, 14) + line('M252 92l16 16 30-36', INK, 9) + line('M178 88h34m-12-13l13 13-13 13', INK, 6),
  trophy: hills + ground(INK) + path('M148 20h94v40a47 47 0 0 1-94 0z', ORANGE) + line('M148 32h-24c0 28 12 38 30 40M242 32h24c0 28-12 38-30 40', ORANGE, 9) + rect(186, 104, 18, 18, '#d95a12') + path('M195 34l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z', '#fff') + rect(162, 120, 66, 18, INK, 5) + rect(58, 40, 12, 20, BLUE, 3) + rect(92, 86, 18, 12, PINK, 3) + circle(66, 104, 7, '#fff') + rect(312, 34, 18, 12, BLUE, 3) + rect(286, 90, 12, 20, INK, 3) + circle(336, 82, 7, '#fff')
};
const MARKS = {
  quant: rect(0, 22, 14, 20, '#fff', 3) + rect(19, 10, 14, 32, SUN, 3) + rect(38, 0, 14, 42, ORANGE, 3),
  logic: rect(0, 22, 20, 20, '#1c1208') + circle(31, 11, 11, '#fff3e6') + path('M34 42l10-18 10 18z', '#1c1208'),
  verbal: path('M4 4h32a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H18l-9 9v-9H4a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z', '#8f1147') + path('M30 18h20a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4v6l-7-6H30a4 4 0 0 1-4-4V22a4 4 0 0 1 4-4z', '#fff'),
  visual: path('M27 0l22 11v20L27 42 5 31V11z', '#06302b') + path('M27 0l22 11-22 11L5 11z', '#fff') + path('M27 22l22-11v20L27 42z', SUN),
  subjects: circle(27, 19, 19, BLUE) + path('M16 9c7-5 13-2 12 4s-8 5-9 10-8-1-9-6 2-5 6-8zM32 20c6-3 11 0 10 6s-9 9-12 5-3-8 2-11z', LIME) + rect(18, 38, 18, 4, '#06283d', 2),
  puzzles: rect(0, 0, 19, 19, '#1a2600', 4) + rect(22, 0, 19, 19, '#fff', 4) + rect(0, 22, 19, 19, '#fff', 4) + rect(22, 22, 19, 19, '#1a2600', 4)
};
/* First match wins. The text is the lesson's id and title, so school lessons find a scene from what they teach. */
const TOPICS = [
  [/percent/, 'pie'], [/tsd|speed|distance|train/, 'train'], [/ratio|mixture|proportion|weight/, 'scales'], [/profit|interest|money|price|discount|accounts/, 'coins'],
  [/clock|calendar|\btime\b|time-|throughput|rates/, 'clock'], [/fraction|parts of a whole|decimal/, 'pie'], [/average|weighted|centre|statistic|data-interp|probab|complement/, 'bars'],
  [/algebra|equation|polynomial|linear|limit|relation|function/, 'algebra'], [/geometr|triangle|mensur|area|perimeter|volume|trigon|vector|circle|angle|shape/, 'shapes'],
  [/series|progression|pattern/, 'steps'], [/direction|coding|blood/, 'signpost'], [/grammar|word|vocab|synonym/, 'letters'], [/reading|jumble/, 'book'], [/spatial|mirror|cube/, 'cube']
];
const DEFAULTS = { quant: 'blocks', logic: 'table', verbal: 'letters', visual: 'cube', subjects: 'computer', practice: 'cards', levels: 'mountain', daily: 'tiles', review: 'again', done: 'trophy' };

export const sceneFor = (subject, topic = '') => (topic && TOPICS.find(([re]) => re.test(topic.toLowerCase()))?.[1]) || DEFAULTS[subject] || 'cards';
export const scene = name => `<svg class="scene" viewBox="0 0 390 140" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${SCENES[name] || SCENES.cards}</svg>`;
export const mark = id => `<svg class="subMark" viewBox="0 0 54 42" aria-hidden="true">${MARKS[id] || MARKS.puzzles}</svg>`;
export const sceneNames = Object.keys(SCENES);
