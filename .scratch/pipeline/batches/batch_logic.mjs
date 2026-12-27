// Batch 3: Original Logical Reasoning (Series, Clocks & Calendars, Coding/Directions/Blood Relations, Deduction, Data Sufficiency)
export const BATCH_LOGIC = [
  // --- number-series ---
  {
    id: 'orig-l-ser-001', subject: 'logic', chapter: 'number-series', topic: 'Prime Increment Differences', difficulty: 2,
    q: 'Find the next number in the series: 5, 7, 10, 15, 22, 33, ?',
    choices: ['44', '46', '48', '45'], ans: 1,
    explain: 'Consecutive differences are consecutive primes: +2, +3, +5, +7, +11. Next prime is +13, giving 33 + 13 = 46.',
    check: { expr: '33 + 13', expected: 46 }
  },
  {
    id: 'orig-l-ser-002', subject: 'logic', chapter: 'number-series', topic: 'Second-Order Difference', difficulty: 1,
    q: 'What comes next in the sequence: 4, 9, 17, 28, 42, ?',
    choices: ['56', '59', '61', '57'], ans: 1,
    explain: 'First differences are +5, +8, +11, +14 (increasing by +3 each step). Next difference is +17, so 42 + 17 = 59.',
    check: { expr: '42 + 17', expected: 59 }
  },
  {
    id: 'orig-l-ser-003', subject: 'logic', chapter: 'number-series', topic: 'Alternating Interleaved Series', difficulty: 2,
    q: 'Identify the missing term: 3, 20, 6, 17, 12, 14, 24, ?',
    choices: ['10', '11', '12', '48'], ans: 1,
    explain: 'Two interleaved sequences: odd positions double (3, 6, 12, 24) and even positions subtract 3 (20, 17, 14, 11). The 8th term is 11.',
    check: { expr: '14 - 3', expected: 11 }
  },
  {
    id: 'orig-l-ser-004', subject: 'logic', chapter: 'number-series', topic: 'Wrong Term Detection', difficulty: 3,
    q: 'One number in the series breaks the rule. Which one is it? 2, 6, 14, 30, 60, 126',
    choices: ['14', '60', '30', '126'], ans: 1,
    explain: 'The rule is (previous × 2) + 2: 2→6→14→30→62→126. Replacing 60 with 62 restores the pattern.',
    check: { expr: '30 * 2 + 2', expected: 62 }
  },
  {
    id: 'orig-l-ser-005', subject: 'logic', chapter: 'number-series', topic: 'Cube Minus Index', difficulty: 2,
    q: 'Continue the sequence: 0, 6, 24, 60, 120, ?',
    choices: ['196', '210', '216', '180'], ans: 1,
    explain: 'Each term follows n³ − n for n = 1, 2, 3, 4, 5: 0, 6, 24, 60, 120. For n = 6: 216 − 6 = 210.',
    check: { expr: '6**3 - 6', expected: 210 }
  },
  // --- clocks-calendars ---
  {
    id: 'orig-l-cc-001', subject: 'logic', chapter: 'clocks-calendars', topic: 'Clock Hand Angle', difficulty: 1,
    q: 'What is the smaller angle between the hour and minute hands of an analog clock at 04:20?',
    choices: ['0°', '10°', '15°', '20°'], ans: 1,
    explain: 'Use θ = |30H − 5.5M| = |30(4) − 5.5(20)| = |120 − 110| = 10°.',
    check: { expr: 'Math.abs(30*4 - 5.5*20)', expected: 10 }
  },
  {
    id: 'orig-l-cc-002', subject: 'logic', chapter: 'clocks-calendars', topic: 'Clock Mirror Reflection', difficulty: 1,
    q: 'A wall clock viewed in a vertical mirror appears to read 09:35. What is the actual time?',
    choices: ['02:25', '03:25', '02:35', '03:35'], ans: 0,
    explain: 'Subtract from 11:60: 11:60 − 09:35 = 02:25.',
  },
  {
    id: 'orig-l-cc-003', subject: 'logic', chapter: 'clocks-calendars', topic: 'Calendar Odd Days', difficulty: 2,
    q: 'If 14 March in a non-leap year falls on a Tuesday, what day of the week is 14 April in the same year?',
    choices: ['Thursday', 'Friday', 'Saturday', 'Wednesday'], ans: 1,
    explain: 'March has 31 days, so 31 mod 7 = 3 odd days pass between 14 March and 14 April. Tuesday + 3 days = Friday.',
  },
  {
    id: 'orig-l-cc-004', subject: 'logic', chapter: 'clocks-calendars', topic: 'Leap Year Century Rule', difficulty: 2,
    q: 'Which of the following years is NOT a leap year in the Gregorian calendar?',
    choices: ['1600', '1900', '2000', '2400'], ans: 1,
    explain: 'Century years are leap years only when divisible by 400. 1900 is divisible by 100 but not by 400, so it is a common year.',
  },
  {
    id: 'orig-l-cc-005', subject: 'logic', chapter: 'clocks-calendars', topic: 'Clock Right Angles Count', difficulty: 2,
    q: 'How many times are the hour and minute hands of a standard clock at exactly 90° (right angle) during a full 12-hour cycle?',
    choices: ['24', '22', '20', '11'], ans: 1,
    explain: 'They form a right angle twice in most hours, but only once between 2–4 and once between 8–10 (overlapping at 3:00 and 9:00), giving 24 − 2 = 22 times.',
    check: { expr: '24 - 2', expected: 22 }
  },
  // --- coding-directions ---
  {
    id: 'orig-l-cd-001', subject: 'logic', chapter: 'coding-directions', topic: 'Shortest Return Distance', difficulty: 1,
    q: 'A hiker walks 9 km north from base camp, turns east and walks 12 km to a ridge. What is the straight-line distance back to base camp?',
    choices: ['13 km', '15 km', '17 km', '21 km'], ans: 1,
    explain: 'North and east legs meet at 90°. By Pythagoras: √(9² + 12²) = √(81 + 144) = √225 = 15 km.',
    check: { expr: 'Math.sqrt(9**2 + 12**2)', expected: 15 }
  },
  {
    id: 'orig-l-cd-002', subject: 'logic', chapter: 'coding-directions', topic: 'Shift Cipher Decoding', difficulty: 2,
    q: 'In a uniform letter shift code, CLOUD is written as DMPVE. How is STORM written in that same code?',
    choices: ['TUQSN', 'TUPSN', 'TVPSN', 'TUPRM'], ans: 1,
    explain: 'Every letter moves forward by +1 in the alphabet: S→T, T→U, O→P, R→S, M→N, giving TUPSN.',
  },
  {
    id: 'orig-l-cd-003', subject: 'logic', chapter: 'coding-directions', topic: 'Blood Relations Chain', difficulty: 2,
    q: 'Neha is the sister of Arjun. Arjun is married to Kavya. Kavya is the daughter of Mohan. How is Mohan related to Arjun?',
    choices: ['Father', 'Father-in-law', 'Uncle', 'Brother-in-law'], ans: 1,
    explain: 'Mohan is the father of Arjun’s wife Kavya. Therefore Mohan is Arjun’s father-in-law.',
  },
  {
    id: 'orig-l-cd-004', subject: 'logic', chapter: 'coding-directions', topic: 'Morning Shadow Direction', difficulty: 2,
    q: 'At 07:30 on a clear morning, two colleagues stand face to face on a lawn. If Sameer notices his own shadow falling directly to his left, which compass direction is Sameer facing?',
    choices: ['South', 'North', 'East', 'West'], ans: 1,
    explain: 'In the morning the sun is in the east, so shadows point west. If west is to Sameer’s left, he must be facing North.',
  },
  {
    id: 'orig-l-cd-005', subject: 'logic', chapter: 'coding-directions', topic: 'Relative Facing After Turns', difficulty: 1,
    q: 'Starting out facing West, a delivery robot makes a 90° clockwise turn, then a 180° turn, and finally a 90° anticlockwise turn. Which direction does it face now?',
    choices: ['East', 'South', 'North', 'West'], ans: 0,
    explain: 'West + 90° clockwise = North. Turning 180° from North faces South. Turning 90° anticlockwise from South faces East.',
    check: { expr: '(270 + 90 + 180 - 90) % 360', expected: 90 }
  },
  // --- deduction ---
  {
    id: 'orig-l-ded-001', subject: 'logic', chapter: 'deduction', topic: 'Syllogism', difficulty: 2,
    q: 'Statements: All quartz crystals are minerals. No mineral is a liquid. Conclusions: (I) No quartz crystal is a liquid. (II) Some minerals are quartz crystals.',
    choices: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], ans: 2,
    explain: 'Because all quartz crystals sit inside minerals and minerals are completely disjoint from liquids, no quartz crystal can be a liquid (I). Assuming quartz crystals exist, some minerals are quartz crystals (II).',
  },
  {
    id: 'orig-l-ded-002', subject: 'logic', chapter: 'deduction', topic: 'Ranking Total', difficulty: 1,
    q: 'In a merit list, Ananya stands 14th from the top and 23rd from the bottom. How many candidates appear on the merit list?',
    choices: ['35', '36', '37', '38'], ans: 1,
    explain: 'Total = (top rank + bottom rank) − 1 = 14 + 23 − 1 = 36 (subtract 1 so Ananya is not counted twice).',
    check: { expr: '14 + 23 - 1', expected: 36 }
  },
  {
    id: 'orig-l-ded-003', subject: 'logic', chapter: 'deduction', topic: 'Linear Seating', difficulty: 2,
    q: 'Five books (P, Q, R, S, T) stand on a shelf from left to right. R is immediately right of P. T is at the far right end. S is between R and T. Where does Q sit?',
    choices: ['Left of P', 'Between P and R', 'Between R and S', 'Next to T'], ans: 0,
    explain: 'T is in slot 5. S lies between R and T, placing R in slot 3 and S in slot 4. R is immediately right of P, so P is in slot 2. Only slot 1 (left of P) remains for Q: Q–P–R–S–T.',
  },
  {
    id: 'orig-l-ded-004', subject: 'logic', chapter: 'deduction', topic: 'Operator Substitution', difficulty: 2,
    q: 'If @ means multiply, # means add, and $ means subtract, evaluate: 6 @ 5 # 12 $ 9',
    choices: ['31', '33', '35', '29'], ans: 1,
    explain: 'Substitute symbols: 6 × 5 + 12 − 9 = 30 + 12 − 9 = 33.',
    check: { expr: '6*5 + 12 - 9', expected: 33 }
  },
  {
    id: 'orig-l-ded-005', subject: 'logic', chapter: 'deduction', topic: 'Invalid Converse Trap', difficulty: 2,
    q: 'Statements: All oak trees are hardwoods. Some hardwoods are imported. Conclusions: (I) Some oak trees are imported. (II) All hardwoods are oak trees.',
    choices: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], ans: 3,
    explain: 'The imported hardwoods could belong entirely to non-oak species, so (I) is uncertain. "All A are B" never implies "All B are A", so (II) fails as well.',
  },
  // --- data-sufficiency ---
  {
    id: 'orig-l-ds-001', subject: 'logic', chapter: 'data-sufficiency', topic: 'Unique Value Check', difficulty: 2,
    q: 'Question: What is the exact value of integer x? Statement I: x² = 49. Statement II: x > 0.',
    choices: ['I alone is sufficient', 'II alone is sufficient', 'Both together are needed', 'Neither is sufficient'], ans: 2,
    explain: 'Statement I yields two values (+7 or −7), so it is not unique. Statement II alone allows infinitely many positive integers. Combining both uniquely determines x = 7.',
  },
  {
    id: 'orig-l-ds-002', subject: 'logic', chapter: 'data-sufficiency', topic: 'Rectangle Area', difficulty: 2,
    q: 'Question: What is the area of rectangle KLMN? Statement I: Its perimeter is 28 cm. Statement II: Its diagonal is 10 cm.',
    choices: ['I alone is sufficient', 'II alone is sufficient', 'Both together are needed', 'Neither is sufficient'], ans: 2,
    explain: 'From I: L + W = 14. From II: L² + W² = 100. Neither alone fixes L × W, but squaring I gives L² + 2LW + W² = 196 ⇒ 2LW = 96 ⇒ LW = 48 cm².',
    check: { expr: '(14**2 - 10**2) / 2', expected: 48 }
  },
  {
    id: 'orig-l-ds-003', subject: 'logic', chapter: 'data-sufficiency', topic: 'Either Alone Sufficient', difficulty: 2,
    q: 'Question: How tall is tower T? Statement I: Tower T is twice as tall as a 15 m flagpole. Statement II: Tower T casts a shadow identical in length to a 30 m building at the same instant.',
    choices: ['I alone is sufficient', 'II alone is sufficient', 'Each statement alone is sufficient', 'Both together are needed'], ans: 2,
    explain: 'Statement I gives 2 × 15 = 30 m directly. Statement II uses equal sun angles to give height = 30 m directly. Thus each alone suffices.',
  },
  {
    id: 'orig-l-ds-004', subject: 'logic', chapter: 'data-sufficiency', topic: 'Insufficient Data', difficulty: 3,
    q: 'Question: Is integer n divisible by 6? Statement I: n is divisible by 2. Statement II: n is divisible by 4.',
    choices: ['I alone is sufficient', 'II alone is sufficient', 'Both together are needed', 'Statements I and II together are NOT sufficient'], ans: 3,
    explain: 'Being divisible by 2 and 4 does not guarantee divisibility by 3. For example, n = 4 satisfies both statements (no), while n = 12 also satisfies both (yes).',
  },
];
