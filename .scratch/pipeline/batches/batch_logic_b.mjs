export const BATCH_LOGIC_B = [
  // =========================================================================
  // Chapter 1: number-series (11 questions: 3 diff-1, 4 diff-2, 4 diff-3)
  // =========================================================================
  {
    id: 'orig-lb-ns-001',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Prime gap series',
    difficulty: 1,
    q: 'Find the next number in the series: 14, 16, 19, 24, 31, 42, ?',
    choices: ['51', '53', '54', '55'],
    ans: 3,
    explain: 'Compute consecutive differences: 16 − 14 = 2, 19 − 16 = 3, 24 − 19 = 5, 31 − 24 = 7, and 42 − 31 = 11. These are consecutive prime numbers. The next prime after 11 is 13, so the missing term is 42 + 13 = 55.',
    check: { expr: '42 + 13', expected: 55 }
  },
  {
    id: 'orig-lb-ns-002',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Alternating arithmetic series',
    difficulty: 1,
    q: 'What comes next in the series: 12, 40, 17, 34, 22, 28, ?',
    choices: ['22', '26', '27', '30'],
    ans: 2,
    explain: 'Split the sequence into two interleaved subseries. Odd positions (1st, 3rd, 5th, 7th): 12, 17, 22, ? increases by 5 each step. Even positions (2nd, 4th, 6th): 40, 34, 28 decreases by 6 each step. The 7th term belongs to the odd-position subseries: 22 + 5 = 27.',
    check: { expr: '22 + 5', expected: 27 }
  },
  {
    id: 'orig-lb-ns-003',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Letter series with growing gaps',
    difficulty: 1,
    q: 'Which letter completes the series: A, D, H, M, S, ?',
    choices: ['W', 'X', 'Y', 'Z'],
    ans: 3,
    explain: 'Convert each letter to its alphabetical position (A = 1, …, Z = 26): A(1), D(4), H(8), M(13), S(19). The step sizes are +3, +4, +5, +6. Adding the next step (+7) gives 19 + 7 = 26, which corresponds to Z.',
    check: { expr: '19 + 7', expected: 26 }
  },
  {
    id: 'orig-lb-ns-004',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Quadratic differences',
    difficulty: 2,
    q: 'Determine the missing term: 7, 13, 25, 43, 67, ?',
    choices: ['91', '93', '95', '97'],
    ans: 3,
    explain: 'The first differences are 6, 12, 18, and 24, forming an arithmetic progression with a constant second difference of +6. Thus the next first difference is 24 + 6 = 30, giving 67 + 30 = 97.',
    check: { expr: '67 + 30', expected: 97 }
  },
  {
    id: 'orig-lb-ns-005',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Wrong term identification',
    difficulty: 2,
    q: 'One term in the following series does not fit the pattern. Identify the wrong term: 8, 17, 35, 72, 143, 287',
    choices: ['17', '35', '72', '143'],
    ans: 2,
    explain: 'Each term should equal twice the previous term plus 1: 8×2 + 1 = 17, 17×2 + 1 = 35, 35×2 + 1 = 71 (not 72), 71×2 + 1 = 143, and 143×2 + 1 = 287. Because 71 restores the rest of the sequence, 72 is the wrong term.',
    check: { expr: '35 * 2 + 1', expected: 71 }
  },
  {
    id: 'orig-lb-ns-006',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Alphanumeric progression',
    difficulty: 2,
    q: 'Find the next term in the alphanumeric series: D4, G9, K16, P25, ?',
    choices: ['U36', 'V36', 'V32', 'W36'],
    ans: 1,
    explain: 'Letters advance by +3, +4, +5: D(4) → G(7) → K(11) → P(16). Adding +6 gives position 22, which is V. Numbers are consecutive squares: 2² = 4, 3² = 9, 4² = 16, 5² = 25, so the next square is 6² = 36. Combining both yields V36.',
    check: { expr: '6 * 6', expected: 36 }
  },
  {
    id: 'orig-lb-ns-007',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Multiply-and-increment series',
    difficulty: 2,
    q: 'What number should replace the question mark: 5, 11, 24, 51, 106, ?',
    choices: ['212', '213', '215', '217'],
    ans: 3,
    explain: 'Each step doubles the previous term and adds a rising integer: 5×2 + 1 = 11, 11×2 + 2 = 24, 24×2 + 3 = 51, and 51×2 + 4 = 106. Following this rule, the next term is 106×2 + 5 = 217.',
    check: { expr: '106 * 2 + 5', expected: 217 }
  },
  {
    id: 'orig-lb-ns-008',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Cubic-shifted differences',
    difficulty: 3,
    q: 'Find the next term in the series: 4, 6, 15, 43, 108, ?',
    choices: ['228', '233', '234', '242'],
    ans: 2,
    explain: 'Consecutive differences are 2, 9, 28, and 65. Notice that each equals n³ + 1: 1³ + 1 = 2, 2³ + 1 = 9, 3³ + 1 = 28, and 4³ + 1 = 65. The next difference is 5³ + 1 = 126, so the required term is 108 + 126 = 234.',
    check: { expr: '108 + (5 ** 3 + 1)', expected: 234 }
  },
  {
    id: 'orig-lb-ns-009',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Wrong term in cubic sequence',
    difficulty: 3,
    q: 'Identify the single incorrect term in the series: 3, 10, 29, 68, 127, 218',
    choices: ['29', '68', '127', '218'],
    ans: 1,
    explain: 'The series follows the formula n³ + 2 for n = 1, 2, 3, 4, 5, 6: 1³ + 2 = 3, 2³ + 2 = 10, 3³ + 2 = 29, 4³ + 2 = 66, 5³ + 2 = 127, and 6³ + 2 = 218. Only the fourth term deviates; it should be 66 instead of 68.',
    check: { expr: '4 ** 3 + 2', expected: 66 }
  },
  {
    id: 'orig-lb-ns-010',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Interleaved quadratic series',
    difficulty: 3,
    q: 'Complete the alternating series: 3, 100, 9, 88, 21, 70, 39, 46, ?',
    choices: ['57', '60', '63', '69'],
    ans: 2,
    explain: 'Separate odd and even positions. Odd positions: 3, 9, 21, 39, ? have differences +6, +12, +18, increasing by +6 each time; the next jump is +24, giving 39 + 24 = 63. Even positions: 100, 88, 70, 46 independently follow differences −12, −18, −24.',
    check: { expr: '39 + 24', expected: 63 }
  },
  {
    id: 'orig-lb-ns-011',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Reverse-pair alphanumeric cubic series',
    difficulty: 3,
    q: 'Find the next group in the series: AZ0, CX6, EV24, GT60, ?',
    choices: ['IR120', 'IS120', 'IR125', 'IQ116'],
    ans: 0,
    explain: 'The first letter skips one letter each time: A(1), C(3), E(5), G(7), so the next is I(9). The second letter is its alphabetical mirror pair (sum of positions equals 27): 27 − 9 = 18, which is R. Each number follows n³ − n for n = 1..5: 0, 6, 24, 60, and 5³ − 5 = 120. Combining all three parts yields IR120.',
    check: { expr: '5 ** 3 - 5', expected: 120 }
  },

  // =========================================================================
  // Chapter 2: clocks-calendars (11 questions: 3 diff-1, 4 diff-2, 4 diff-3)
  // =========================================================================
  {
    id: 'orig-lb-cc-001',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Clock hand angle',
    difficulty: 1,
    q: 'What is the smaller angle between the hour hand and the minute hand of a clock at 4:20?',
    choices: ['0°', '5°', '10°', '15°'],
    ans: 2,
    explain: 'At 4:20, the hour hand is at 30 × 4 + 0.5 × 20 = 130° from 12, and the minute hand is at 6 × 20 = 120° from 12. Using the shortcut |30H − 5.5M| = |120 − 110| = 10° gives the exact smaller angle.',
    check: { expr: 'Math.abs(30 * 4 - 5.5 * 20)', expected: 10 }
  },
  {
    id: 'orig-lb-cc-002',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Mirror image of clock',
    difficulty: 1,
    q: 'When viewed in a vertical plane mirror, an analog clock appears to show 9:25. What is the actual time?',
    choices: ['2:25', '2:35', '3:25', '3:35'],
    ans: 1,
    explain: 'A vertical mirror reflects a clock across the 12–6 axis, so actual time plus mirror time equals 12:00 (written as 11:60). Subtracting 9:25 from 11:60 gives (11 − 9):(60 − 25) = 2:35.',
    check: { expr: '(11 - 9) * 60 + (60 - 25)', expected: 155 }
  },
  {
    id: 'orig-lb-cc-003',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Odd days across leap year',
    difficulty: 1,
    q: 'If 15 March 2023 fell on a Wednesday, what day of the week was 15 March 2025?',
    choices: ['Wednesday', 'Thursday', 'Friday', 'Saturday'],
    ans: 3,
    explain: 'From 15 March 2023 to 15 March 2024 includes 29 February 2024, so that span has 366 days (2 odd days). From 15 March 2024 to 15 March 2025 is an ordinary span of 365 days (1 odd day). Adding 2 + 1 = 3 odd days to Wednesday gives Saturday.',
    check: { expr: '(3 + 2 + 1) % 7', expected: 6 }
  },
  {
    id: 'orig-lb-cc-004',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Clock hand angle precision',
    difficulty: 2,
    q: 'Find the smaller angle between the hour and minute hands of a standard clock at 8:48.',
    choices: ['12°', '20°', '24°', '36°'],
    ans: 2,
    explain: 'Apply |30H − 5.5M| with H = 8 and M = 48: 30 × 8 = 240° and 5.5 × 48 = 264°. Their absolute difference is |240 − 264| = 24°, which is already less than 180°.',
    check: { expr: 'Math.abs(30 * 8 - 5.5 * 48)', expected: 24 }
  },
  {
    id: 'orig-lb-cc-005',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Hands coinciding',
    difficulty: 2,
    q: 'At what exact time between 5 o’clock and 6 o’clock do the hour and minute hands of a clock coincide?',
    choices: ['5:25 5/11', '5:27 3/11', '5:28 2/11', '5:27 5/11'],
    ans: 1,
    explain: 'At 5:00 the hour hand leads the minute hand by 5 × 30° = 150°. Since the minute hand gains 5.5° (11/2 degrees) per minute over the hour hand, they coincide after 150 ÷ (11/2) = 300/11 = 27 3/11 minutes past 5.',
    check: { expr: '27 * 11 + 3', expected: 300 }
  },
  {
    id: 'orig-lb-cc-006',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Hands opposite (straight line)',
    difficulty: 2,
    q: 'At what exact time between 2 o’clock and 3 o’clock do the hour and minute hands point in opposite directions (180° apart)?',
    choices: ['2:42 6/11', '2:43 7/11', '2:44 4/11', '2:45 5/11'],
    ans: 1,
    explain: 'At 2:00 the hour hand is at 60° from 12. For the minute hand to lie 180° ahead of the hour hand, it must gain 60° + 180° = 240° at a relative speed of 11/2 degrees per minute. That takes 240 ÷ (11/2) = 480/11 = 43 7/11 minutes past 2.',
    check: { expr: '43 * 11 + 7', expected: 480 }
  },
  {
    id: 'orig-lb-cc-007',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Century leap year rule',
    difficulty: 2,
    q: 'How many leap years fall in the interval from 1897 to 1945, inclusive?',
    choices: ['10', '11', '12', '13'],
    ans: 1,
    explain: 'Years divisible by 4 between 1897 and 1945 start at 1900 and end at 1944, giving (1944 − 1900)/4 + 1 = 12 candidates. However, 1900 is a century year not divisible by 400, so it is NOT a leap year. Excluding 1900 leaves 11 leap years (1904 through 1944).',
    check: { expr: '(1944 - 1904) / 4 + 1', expected: 11 }
  },
  {
    id: 'orig-lb-cc-008',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Slow clock correction',
    difficulty: 3,
    q: 'A mechanical clock loses 6 minutes every true hour. It is synchronized correctly at 8:00 AM on Monday. What is the true time when this faulty clock reads 11:00 AM on Tuesday?',
    choices: ['1:36 PM Tuesday', '1:42 PM Tuesday', '2:00 PM Tuesday', '2:18 PM Tuesday'],
    ans: 2,
    explain: 'From 8:00 AM Monday to 11:00 AM Tuesday, the faulty clock advances by 27 hours. Because it records only 54 minutes for every 60 true minutes, true elapsed time equals 27 × (60/54) = 30 hours. Adding 30 hours to 8:00 AM Monday gives 2:00 PM on Tuesday.',
    check: { expr: '27 * 60 / 54', expected: 30 }
  },
  {
    id: 'orig-lb-cc-009',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Calendar repetition',
    difficulty: 3,
    q: 'Which calendar year after 2019 will have the exact same day-of-week layout as 2019 for every single date?',
    choices: ['2024', '2025', '2026', '2030'],
    ans: 3,
    explain: 'A matching calendar requires both the same leap-year status (ordinary) and a total odd-day shift divisible by 7. Counting odd days from 2019: 2020(+1), 2021(+2), 2022(+1), 2023(+1), 2024(+1), 2025(+2), 2026(+1), 2027(+1), 2028(+1), 2029(+2), 2030(+1). The cumulative sum reaches 14 (0 mod 7) at 2030, which is also an ordinary year.',
    check: { expr: '2019 + 11', expected: 2030 }
  },
  {
    id: 'orig-lb-cc-010',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Exact day of week calculation',
    difficulty: 3,
    q: 'What day of the week was 19 November 1984?',
    choices: ['Sunday', 'Monday', 'Tuesday', 'Wednesday'],
    ans: 1,
    explain: 'Break 19 November 1984 into completed odd days (Sunday = 0, Monday = 1, …): 1600 years = 0; next 300 years (1601–1900) = 1; 83 completed years (1901–1983) have 20 leap years and 63 ordinary years, giving 20×2 + 63 = 103 odd days (5 mod 7). In leap year 1984, January–October contribute 3+1+3+2+3+2+3+3+2+3 = 25 odd days (4 mod 7), plus 19 days in November (5 mod 7). Total = 0 + 1 + 5 + 4 + 5 = 15 ≡ 1 (mod 7), so it was a Monday.',
    check: { expr: '(0 + 1 + 103 + 25 + 19) % 7', expected: 1 }
  },
  {
    id: 'orig-lb-cc-011',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Two faulty clocks matching',
    difficulty: 3,
    q: 'Clock X gains 5 minutes every 2 hours, while Clock Y loses 3 minutes every 2 hours. Both 12-hour analog clocks are set to 12:00 noon on Wednesday. After how many hours will both dials next show the exact same clock time?',
    choices: ['90 hours', '120 hours', '150 hours', '180 hours'],
    ans: 3,
    explain: 'The gap between the two clocks widens by 5 − (−3) = 8 minutes every 2 hours, which is 4 minutes per hour. Two 12-hour dials display the identical hand position once their gap reaches 12 hours = 720 minutes. That occurs after 720 ÷ 4 = 180 hours (Clock X reads 7:30 PM while Clock Y reads 7:30 AM, so the dials match).',
    check: { expr: '720 / (8 / 2)', expected: 180 }
  },

  // =========================================================================
  // Chapter 3: coding-directions (11 questions: 3 diff-1, 4 diff-2, 4 diff-3)
  // =========================================================================
  {
    id: 'orig-lb-cd-001',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Progressive cipher shift',
    difficulty: 1,
    q: 'In a certain code language, CRANE is written as DTDRJ. Using the same rule, how is FLUTE written?',
    choices: ['GNXXJ', 'GMXWJ', 'GNXYJ', 'GOXXK'],
    ans: 0,
    explain: 'Compare letter positions in CRANE → DTDRJ: C(+1)→D, R(+2)→T, A(+3)→D, N(+4)→R, E(+5)→J. Applying the progressive shift +1, +2, +3, +4, +5 to FLUTE gives F→G, L→N, U→X, T→X, E→J, producing GNXXJ.'
  },
  {
    id: 'orig-lb-cd-002',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Compass rotations',
    difficulty: 1,
    q: 'You start facing North. You turn 90° clockwise, then 180°, then 270° anticlockwise, and finally 45° clockwise. Which direction are you facing now?',
    choices: ['North-East', 'North-West', 'South-East', 'South-West'],
    ans: 0,
    explain: 'Measure angles clockwise from North (0°): 0° + 90° + 180° − 270° + 45° = 45°. A bearing of 45° clockwise from North points directly North-East.',
    check: { expr: '(0 + 90 + 180 - 270 + 45 + 360) % 360', expected: 45 }
  },
  {
    id: 'orig-lb-cd-003',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Direct blood relation',
    difficulty: 1,
    q: 'Pointing to a girl in a photograph, Rohan says, “She is the daughter of my father’s only sister.” How is the girl related to Rohan?',
    choices: ['Sister', 'Niece', 'Aunt', 'Cousin'],
    ans: 3,
    explain: 'Rohan’s father’s only sister is Rohan’s paternal aunt. The daughter of a paternal aunt is Rohan’s cousin.'
  },
  {
    id: 'orig-lb-cd-004',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Reverse positional word sum',
    difficulty: 2,
    q: 'In a code language, MINT is coded as 52 and BARK is coded as 76. What is the code for PLUM?',
    choices: ['44', '46', '52', '62'],
    ans: 1,
    explain: 'Assign reverse alphabetical values (A = 26, B = 25, …, Z = 1, i.e., 27 minus normal position). MINT: 14 + 18 + 13 + 7 = 52. BARK: 25 + 26 + 9 + 16 = 76. Applying the same rule to PLUM: P(11) + L(15) + U(6) + M(14) = 46.',
    check: { expr: '(27 - 16) + (27 - 12) + (27 - 21) + (27 - 13)', expected: 46 }
  },
  {
    id: 'orig-lb-cd-005',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Pythagorean shortest distance',
    difficulty: 2,
    q: 'Meera walks 12 km North, turns right and walks 9 km, turns right again and walks 27 km, and finally turns right and walks 1 km. What is her straight-line distance from the starting point?',
    choices: ['15 km', '17 km', '19 km', '23 km'],
    ans: 1,
    explain: 'Track coordinates from (0, 0): 12 km North → (0, 12); turn right (East) 9 km → (9, 12); turn right (South) 27 km → (9, −15); turn right (West) 1 km → (8, −15). By the Pythagorean theorem, the straight-line distance is √(8² + (−15)²) = √(64 + 225) = √289 = 17 km.',
    check: { expr: 'Math.hypot(8, -15)', expected: 17 }
  },
  {
    id: 'orig-lb-cd-006',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Morning shadow direction',
    difficulty: 2,
    q: 'One morning shortly after sunrise, Kavya and Nikhil stood facing each other on an open lawn. Nikhil’s shadow fell directly to Kavya’s right. Which direction was Kavya facing?',
    choices: ['North', 'East', 'West', 'South'],
    ans: 3,
    explain: 'Shortly after sunrise, the sun is in the East, so every shadow points toward the West. Because Nikhil’s shadow fell to Kavya’s right, Kavya’s right hand pointed West. A person whose right hand faces West must be facing South.'
  },
  {
    id: 'orig-lb-cd-007',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Phrase substitution decoding',
    difficulty: 2,
    q: 'In a code language: “bri kal mon” means “fresh blue ink”; “mon tez sar” means “ink dries fast”; and “kal tez puv” means “blue pen dries”. Which code word stands for “fresh”?',
    choices: ['kal', 'mon', 'tez', 'bri'],
    ans: 3,
    explain: 'Compare sentences 1 and 2: the shared code word “mon” maps to “ink”. Compare sentences 1 and 3: the shared code word “kal” maps to “blue”. Eliminating “kal” and “mon” from sentence 1 leaves “bri” = “fresh”.'
  },
  {
    id: 'orig-lb-cd-008',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Coded blood relations',
    difficulty: 3,
    q: 'Read these symbol rules for family ties: X # Y denotes X is Y’s mother; X @ Y denotes X is Y’s brother; X * Y denotes X is Y’s father; and X $ Y denotes X is Y’s daughter. From the chain K * L # M @ N $ R, identify K’s relationship to R.',
    choices: ['Father', 'Father-in-law', 'Maternal grandfather', 'Uncle'],
    ans: 1,
    explain: 'Trace each link in order: K * L makes K the father of L; L # M makes L the mother of M; M @ N makes M the brother of N (so L is also N’s mother); N $ R makes N the daughter of R. Since L is N’s mother and R is N’s other parent, R is L’s husband. Therefore K (L’s father) is R’s father-in-law.'
  },
  {
    id: 'orig-lb-cd-009',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Pointing blood relation chain',
    difficulty: 3,
    q: 'Pointing to a man across the hall, Priya says, “My father’s only sibling is the mother of this man’s only son’s wife.” How is the man related to Priya’s cousin described in the statement?',
    choices: ['Father-in-law of Priya’s cousin', 'Priya’s maternal uncle', 'Priya’s paternal uncle', 'Brother-in-law of Priya’s father'],
    ans: 0,
    explain: 'Trace from Priya outward: “My father’s only sibling” is a mother, so she is Priya’s paternal aunt. The daughter of that aunt is Priya’s female cousin. That cousin is the wife of the man’s only son, which makes the man the father-in-law of Priya’s cousin.'
  },
  {
    id: 'orig-lb-cd-010',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Reverse-and-shift cipher',
    difficulty: 3,
    q: 'In a secret code, MANGO is written as QIPCO and TRACE is written as GECTV. How is SILVER written in the same code?',
    choices: ['TGXNKU', 'UKNXGT', 'TGXMKU', 'UHXNKU'],
    ans: 0,
    explain: 'First reverse the word, then shift every letter forward by +2. Check MANGO → reverse OGNAM → +2 gives QIPCO. Check TRACE → reverse ECART → +2 gives GECTV. Apply to SILVER: reverse gives REVLIS, and shifting +2 each yields R→T, E→G, V→X, L→N, I→K, S→U, or TGXNKU. (Note: UKNXGT omits the reversal.)'
  },
  {
    id: 'orig-lb-cd-011',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Multi-town vector direction',
    difficulty: 3,
    q: 'Town B is 12 km East of Town A. Town C is 9 km South of Town B. Town D is 24 km West of Town C. Town E is 4 km North of Town D. What is the shortest distance from Town A to Town E, and in which direction is E from A?',
    choices: ['13 km, South-West', '13 km, South-East', '15 km, South-West', '17 km, South-West'],
    ans: 0,
    explain: 'Place Town A at (0, 0): B = (12, 0), C = (12, −9), D = (−12, −9), and E = (−12, −5). The displacement from A to E is (−12, −5). Its magnitude is √((−12)² + (−5)²) = √(144 + 25) = √169 = 13 km, and negative x and y components place E South-West of A.',
    check: { expr: 'Math.hypot(-12, -5)', expected: 13 }
  },

  // =========================================================================
  // Chapter 4: deduction (11 questions: 3 diff-1, 4 diff-2, 4 diff-3)
  // =========================================================================
  {
    id: 'orig-lb-dd-001',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Syllogism converse trap',
    difficulty: 1,
    q: 'Statements: (1) All violins are wooden instruments. (2) Some wooden instruments are fragile. Conclusions: I. Some violins are fragile. II. Some wooden instruments are violins. Which conclusion(s) logically follow?',
    choices: ['Only conclusion I follows', 'Only conclusion II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 1,
    explain: 'Under standard syllogism conventions (assuming violins exist), “All violins are wooden instruments” converts validly to “Some wooden instruments are violins,” so II follows. However, the fragile wooden instruments could be completely separate from violins (e.g., wooden flutes), so I does not necessarily follow.'
  },
  {
    id: 'orig-lb-dd-002',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Linear ranking',
    difficulty: 1,
    q: 'In a single-file queue of 42 students, Tushar is 16th from the front. What is his position from the back?',
    choices: ['24th', '25th', '26th', '27th'],
    ans: 3,
    explain: 'There are 42 − 16 = 26 students standing behind Tushar. Counting Tushar himself, his position from the back is 26 + 1 = 27th (equivalently, 42 − 16 + 1 = 27).',
    check: { expr: '42 - 16 + 1', expected: 27 }
  },
  {
    id: 'orig-lb-dd-003',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Operator substitution',
    difficulty: 1,
    q: 'If + means ×, − means ÷, × means −, and ÷ means +, find the value of: 18 − 3 + 5 × 4 ÷ 7',
    choices: ['25', '29', '33', '37'],
    ans: 2,
    explain: 'Replace each symbol before applying BODMAS/PEMDAS: 18 ÷ 3 × 5 − 4 + 7. Divide first: 6 × 5 − 4 + 7. Multiply next: 30 − 4 + 7. Subtract and add left to right: 26 + 7 = 33.',
    check: { expr: '18 / 3 * 5 - 4 + 7', expected: 33 }
  },
  {
    id: 'orig-lb-dd-004',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Syllogism yielding some-not',
    difficulty: 2,
    q: 'Statements: (1) Some quartz crystals are transparent. (2) No transparent object is malleable. Conclusions: I. Some quartz crystals are not malleable. II. No quartz crystal is malleable. Which conclusion(s) logically follow?',
    choices: ['Only conclusion I follows', 'Only conclusion II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 0,
    explain: 'The portion of quartz crystals that are transparent cannot be malleable (by statement 2), so at least some quartz crystals are not malleable — conclusion I follows. Non-transparent quartz crystals could still be malleable, so conclusion II (a universal “no”) does not follow.'
  },
  {
    id: 'orig-lb-dd-005',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Syllogism with some-not premise',
    difficulty: 2,
    q: 'Statements: (1) All lanterns are brass items. (2) Some lanterns are not rechargeable. Conclusions: I. Some brass items are not rechargeable. II. Some rechargeable items are not brass items. Which conclusion(s) logically follow?',
    choices: ['Only conclusion I follows', 'Only conclusion II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 0,
    explain: 'By statement 2, there is at least one lantern that is not rechargeable. By statement 1, that same lantern is a brass item, proving conclusion I. Meanwhile, every rechargeable item could sit inside the set of brass items without violating either premise, so conclusion II does not follow.'
  },
  {
    id: 'orig-lb-dd-006',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Linear seating arrangement',
    difficulty: 2,
    q: 'Six friends — A, B, C, D, E, and F — sit in a straight row facing North. A sits second to the left of D, with C between A and D. E sits immediately to the right of D, and F sits immediately to the right of E. B sits at an extreme end to the left of A. Who sits third from the right end?',
    choices: ['A', 'C', 'D', 'E'],
    ans: 2,
    explain: 'Combining “A second left of D with C between them,” “E right of D,” and “F right of E” forms the contiguous block A–C–D–E–F. Placing B at the extreme end to the left of A yields the unique row (left to right): B, A, C, D, E, F. Counting from the right (F = 1st, E = 2nd, D = 3rd), D sits third from the right.'
  },
  {
    id: 'orig-lb-dd-007',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Rank interchange problem',
    difficulty: 2,
    q: 'In a class ranking, Maya is 11th from the top and Kabir is 15th from the bottom. After they swap positions, Maya becomes 21st from the top. How many students are in the class, and what is Kabir’s new rank from the bottom?',
    choices: ['35 students; 25th', '35 students; 24th', '36 students; 25th', '34 students; 24th'],
    ans: 0,
    explain: 'Maya’s new seat is Kabir’s old seat, so that single seat is simultaneously 21st from the top and 15th from the bottom. Total students = 21 + 15 − 1 = 35. Kabir moves to Maya’s old seat (11th from the top), so his new rank from the bottom is 35 − 11 + 1 = 25th.',
    check: { expr: '21 + 15 - 1', expected: 35 }
  },
  {
    id: 'orig-lb-dd-008',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Circular seating facing center',
    difficulty: 3,
    q: 'Six colleagues — P, Q, R, S, T, and U — sit evenly around a circular table facing the center. P sits opposite S. R sits second to the right of P. Q sits immediately to the right of S. T does not sit adjacent to R. Who sits immediately to the right of P?',
    choices: ['Q', 'R', 'T', 'U'],
    ans: 3,
    explain: 'Number seats 0 to 5 going counter-clockwise (so increasing seat index means moving to the right for someone facing the center). Place P at 0, so opposite seat S is at 3. Second to P’s right puts R at 2. Immediate right of S puts Q at 4. Only seats 1 and 5 remain for T and U. Since T cannot sit next to R (at 2), T cannot take seat 1; thus T is at 5 and U is at 1. Seat 1 is immediately to P’s right, so U sits there.'
  },
  {
    id: 'orig-lb-dd-009',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Six-floor puzzle',
    difficulty: 3,
    q: 'Six residents — J, K, L, M, N, and O — live one per floor in a six-story building (Floor 1 is the ground floor, Floor 6 is the top). K lives on Floor 1. O lives on an even-numbered floor immediately above J. L lives immediately above M. Exactly two floors lie between M and N. Who lives on Floor 4?',
    choices: ['J', 'M', 'N', 'O'],
    ans: 3,
    explain: 'O is on an even floor immediately above J, and Floor 1 is taken by K, so (O, J) must be (4, 3) or (6, 5). If (O, J) = (6, 5), the adjacent pair (L, M) takes either (4, 3) or (3, 2): for M = 3, the only empty floor left for N is 2 (0 floors between M and N); for M = 2, N must take Floor 4 (1 floor between them). Both violate the two-floor gap. Hence (O, J) = (4, 3). The remaining floors {2, 5, 6} place (L, M) at (6, 5) and N at 2, giving exactly two floors (3 and 4) between M and N. Thus O lives on Floor 4.'
  },
  {
    id: 'orig-lb-dd-010',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Syllogism either-or complementary pair',
    difficulty: 3,
    q: 'Statements: (1) Some copper wires are insulated. (2) Some insulated items are waterproof. Conclusions: I. Some copper wires are waterproof. II. No copper wire is waterproof. Which option is correct?',
    choices: ['Only conclusion I follows', 'Only conclusion II follows', 'Either I or II follows', 'Neither I nor II follows'],
    ans: 2,
    explain: 'Neither conclusion is forced on its own: the insulated items that are waterproof may overlap with copper wires (making I true and II false) or stay completely disjoint from them (making II true and I false). Because “Some A are B” and “No A is B” are exact logical contradictories, at least one — and precisely one — must hold. Therefore, either I or II follows.'
  },
  {
    id: 'orig-lb-dd-011',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Operator interchange',
    difficulty: 3,
    q: 'Interchanging which single pair of operators transforms the expression 24 + 6 × 4 − 12 ÷ 3 into a value of 7?',
    choices: ['+ and ÷', '+ and −', '× and −', '− and ÷'],
    ans: 0,
    explain: 'Test each swap with standard operator precedence: swapping + and ÷ yields 24 ÷ 6 × 4 − 12 + 3 = 4 × 4 − 12 + 3 = 16 − 12 + 3 = 7. For verification, swapping + and − gives 4, swapping × and − gives 14, and swapping − and ÷ gives 23. Only + and ÷ produce 7.',
    check: { expr: '24 / 6 * 4 - 12 + 3', expected: 7 }
  },

  // =========================================================================
  // Chapter 5: data-sufficiency (11 questions: 3 diff-1, 4 diff-2, 4 diff-3)
  // =========================================================================
  {
    id: 'orig-lb-ds-001',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Unique value vs plus-minus trap',
    difficulty: 1,
    q: 'What is the value of the real number x?\nStatement I: 3x − 7 = 11.\nStatement II: x² = 36.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Each statement alone is sufficient.',
      'Both statements together are sufficient, while neither alone is sufficient.'
    ],
    ans: 0,
    explain: 'Statement I is linear: 3x = 18 uniquely determines x = 6, so I alone is sufficient. Statement II gives x = +6 or x = −6, leaving two possible values, so II alone is insufficient.',
    check: { expr: '(11 + 7) / 3', expected: 6 }
  },
  {
    id: 'orig-lb-ds-002',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Yes/No integer parity',
    difficulty: 1,
    q: 'If n is an integer, is n odd?\nStatement I: n² is odd.\nStatement II: n + 4 is odd.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Each statement alone is sufficient.',
      'Both statements together are sufficient, while neither alone is sufficient.'
    ],
    ans: 2,
    explain: 'For any integer n, an even number squared is even and an odd number squared is odd; hence Statement I forces n to be odd (definitely Yes). Adding the even number 4 preserves parity, so Statement II also forces n to be odd (definitely Yes). Each statement alone is sufficient.'
  },
  {
    id: 'orig-lb-ds-003',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Combined age equations',
    difficulty: 1,
    q: 'What is Aarav’s present age?\nStatement I: Aarav is 6 years older than his sister Diya.\nStatement II: Five years from now, the sum of Aarav’s and Diya’s ages will be 44 years.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are sufficient, while neither alone is sufficient.',
      'Even both statements together are not sufficient.'
    ],
    ans: 2,
    explain: 'Let A and D be their present ages. Statement I alone gives A − D = 6 (infinitely many pairs). Statement II alone gives (A + 5) + (D + 5) = 44, or A + D = 34 (still two unknowns). Together, adding the two equations yields 2A = 40, so A = 20 uniquely.',
    check: { expr: '(34 + 6) / 2', expected: 20 }
  },
  {
    id: 'orig-lb-ds-004',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Difference of squares identity',
    difficulty: 2,
    q: 'What is the value of x − y?\nStatement I: x² − y² = 40.\nStatement II: x + y = 8.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are sufficient, while neither alone is sufficient.',
      'Even both statements together are not sufficient.'
    ],
    ans: 2,
    explain: 'From Statement I alone, (x + y)(x − y) = 40 allows many values for x − y (for instance, x − y = 4 or x − y = −4). From Statement II alone, x − y is unconstrained. Combining both and dividing by the nonzero value x + y = 8 uniquely determines x − y = 40 / 8 = 5.',
    check: { expr: '40 / 8', expected: 5 }
  },
  {
    id: 'orig-lb-ds-005',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Rectangle area from perimeter and diagonal',
    difficulty: 2,
    q: 'What is the area of rectangle PQRS?\nStatement I: Its perimeter is 28 cm.\nStatement II: Each diagonal measures 10 cm.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are sufficient, while neither alone is sufficient.',
      'Even both statements together are not sufficient.'
    ],
    ans: 2,
    explain: 'Let length and width be L and W. Statement I gives L + W = 14, which allows varying areas (e.g., 13 × 1 = 13 or 7 × 7 = 49). Statement II gives L² + W² = 100, which also allows varying areas (e.g., 6 × 8 = 48 or √50 × √50 = 50). Together, (L + W)² = L² + W² + 2LW gives 196 = 100 + 2LW, so LW = 48 cm² uniquely.',
    check: { expr: '(14 ** 2 - 10 ** 2) / 2', expected: 48 }
  },
  {
    id: 'orig-lb-ds-006',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'LCM divisibility trap',
    difficulty: 2,
    q: 'Is the positive integer k divisible by 24?\nStatement I: k is divisible by 4.\nStatement II: k is divisible by 6.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Each statement alone is sufficient.',
      'Both statements together are sufficient, while neither alone is sufficient.',
      'Even both statements together are not sufficient.'
    ],
    ans: 3,
    explain: 'Combining both statements only guarantees that k is divisible by lcm(4, 6) = 12, NOT 4 × 6 = 24, because 4 and 6 share a common factor of 2. Testing k = 12 gives “No,” while k = 24 gives “Yes.” Therefore, even both statements together are insufficient.'
  },
  {
    id: 'orig-lb-ds-007',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Ratio with absolute difference',
    difficulty: 2,
    q: 'At a design studio, the ratio of engineers to designers is 3 : 2. How many engineers work there?\nStatement I: There are 15 more engineers than designers.\nStatement II: The ratio of managers to engineers is 1 : 3.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Each statement alone is sufficient.',
      'Both statements together are sufficient, while neither alone is sufficient.'
    ],
    ans: 0,
    explain: 'Represent engineers as 3k and designers as 2k. Statement I gives 3k − 2k = 15, so k = 15 and there are 3 × 15 = 45 engineers (sufficient). Statement II only extends the ratio to managers : engineers : designers = 1 : 3 : 2 without giving any actual headcount, so it is insufficient.',
    check: { expr: '3 * 15', expected: 45 }
  },
  {
    id: 'orig-lb-ds-008',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Yes/No signed inequality',
    difficulty: 3,
    q: 'Given real numbers a and b, is a > b?\nStatement I: a² > b².\nStatement II: a + b > 0.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are sufficient, while neither alone is sufficient.',
      'Even both statements together are not sufficient.'
    ],
    ans: 2,
    explain: 'Statement I alone fails because (a, b) = (−5, 2) satisfies a² > b² with a < b, while (5, 2) gives a > b. Statement II alone fails because (1, 3) has a < b while (3, 1) has a > b. Together, factor Statement I as (a − b)(a + b) > 0. Because Statement II fixes a + b > 0, the other factor a − b must also be strictly positive, proving a > b.'
  },
  {
    id: 'orig-lb-ds-009',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Positive integer Diophantine constraint',
    difficulty: 3,
    q: 'If x and y are positive integers, what is the value of y?\nStatement I: x + y = 5.\nStatement II: 3x + 2y = 8.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Each statement alone is sufficient.',
      'Both statements together are sufficient, while neither alone is sufficient.'
    ],
    ans: 1,
    explain: 'Statement I allows four positive-integer solutions: (1, 4), (2, 3), (3, 2), and (4, 1), so y is not unique. In Statement II, test positive integer values of x: x = 1 gives 2y = 5 (not an integer); x = 2 gives 2y = 2, so y = 1; x ≥ 3 makes 2y ≤ −1 (not positive). Thus Statement II alone uniquely yields y = 1.',
    check: { expr: '(8 - 3 * 2) / 2', expected: 1 }
  },
  {
    id: 'orig-lb-ds-010',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Prime and modular constraint',
    difficulty: 3,
    q: 'What is the value of the integer p?\nStatement I: p is a prime number strictly between 10 and 20.\nStatement II: p − 2 is divisible by 3.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are sufficient, while neither alone is sufficient.',
      'Even both statements together are not sufficient.'
    ],
    ans: 3,
    explain: 'The primes strictly between 10 and 20 are 11, 13, 17, and 19. Checking p − 2 for divisibility by 3: 11 − 2 = 9 (divisible), 13 − 2 = 11 (no), 17 − 2 = 15 (divisible), and 19 − 2 = 17 (no). Both p = 11 and p = 17 satisfy both statements simultaneously, so p cannot be uniquely determined.'
  },
  {
    id: 'orig-lb-ds-011',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Weight ordering reasoning',
    difficulty: 3,
    q: 'Five boxes — P, Q, R, S, and T — each have a distinct weight. Which box is the heaviest?\nStatement I: P is heavier than Q and R, while S is lighter than T.\nStatement II: Q is heavier than R, S, and T, and P is heavier than Q.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are sufficient, while neither alone is sufficient.',
      'Even both statements together are not sufficient.'
    ],
    ans: 1,
    explain: 'Statement I splits the boxes into two unlinked comparisons ({P > Q, R} and {T > S}), leaving either P or T as a possible heaviest box — insufficient. Statement II chains P > Q and Q > {R, S, T}, establishing by transitivity that P is heavier than all four other boxes. Hence Statement II alone is sufficient.'
  }
];
