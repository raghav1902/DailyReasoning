export const BATCH_LOGIC_C = [
  // =========================================================================
  // Chapter 1: number-series (12 questions: 4 diff-1, 4 diff-2, 4 diff-3)
  // =========================================================================
  {
    id: 'orig-lc-ns-001',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Factorial increment gaps',
    difficulty: 1,
    q: 'Find the missing term at the end of the sequence: 3, 4, 6, 12, 36, 156, ?',
    choices: ['696', '786', '876', '916'],
    ans: 2,
    explain: 'Compute the differences between consecutive terms: 4 − 3 = 1 (1!), 6 − 4 = 2 (2!), 12 − 6 = 6 (3!), 36 − 12 = 24 (4!), and 156 − 36 = 120 (5!). Each gap is the next factorial. The next gap is 6! = 720, so the missing term is 156 + 720 = 876.',
    check: { expr: '156 + 2*3*4*5*6', expected: 876 }
  },
  {
    id: 'orig-lc-ns-002',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Fibonacci-like additive rule',
    difficulty: 1,
    q: 'What number continues the series: 2, 5, 7, 12, 19, 31, ?',
    choices: ['46', '48', '50', '52'],
    ans: 2,
    explain: 'Starting with the third term, every number equals the sum of the two terms directly before it: 2 + 5 = 7, 5 + 7 = 12, 7 + 12 = 19, and 12 + 19 = 31. Therefore the next term is 19 + 31 = 50.',
    check: { expr: '19 + 31', expected: 50 }
  },
  {
    id: 'orig-lc-ns-003',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Alternating squares and cubes',
    difficulty: 1,
    q: 'Which number should replace the question mark: 1, 8, 9, 64, 25, 216, ?',
    choices: ['36', '49', '343', '64'],
    ans: 1,
    explain: 'Index the terms n = 1, 2, 3, 4, 5, 6, 7. Odd positions show n² (1² = 1, 3² = 9, 5² = 25), while even positions show n³ (2³ = 8, 4³ = 64, 6³ = 216). Position 7 is odd, so the next term is 7² = 49.',
    check: { expr: '7 ** 2', expected: 49 }
  },
  {
    id: 'orig-lc-ns-004',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Decimal step progression',
    difficulty: 1,
    q: 'Identify the next value in the decimal sequence: 1.5, 2.25, 3.75, 6.0, 9.0, ?',
    choices: ['12.25', '12.5', '12.75', '13.5'],
    ans: 2,
    explain: 'The consecutive differences are +0.75, +1.50, +2.25, and +3.00 — rising by a constant +0.75 at every step. The next increment is +3.75, giving 9.0 + 3.75 = 12.75.',
    check: { expr: '9.0 + 3.75', expected: 12.75 }
  },
  {
    id: 'orig-lc-ns-005',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Quadratic fraction series',
    difficulty: 2,
    q: 'Determine the next fraction in the pattern: 1/3, 4/7, 9/13, 16/21, 25/31, ?',
    choices: ['36/41', '36/43', '35/43', '49/43'],
    ans: 1,
    explain: 'For term index n = 1, 2, 3, 4, 5, the numerator follows n² (1, 4, 9, 16, 25) and the denominator follows n² + n + 1 (3, 7, 13, 21, 31, whose gaps are +4, +6, +8, +10). For n = 6, the numerator is 6² = 36 and the denominator is 36 + 6 + 1 = 43, yielding 36/43.',
    check: { expr: '6**2 + 6 + 1', expected: 43 }
  },
  {
    id: 'orig-lc-ns-006',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Wrong term detection (ratio + growing offset)',
    difficulty: 2,
    q: 'Exactly one term disrupts the pattern in the sequence: 3, 7, 16, 35, 72, 153. Which term is wrong?',
    choices: ['16', '35', '72', '153'],
    ans: 2,
    explain: 'Test the rule T(n) = 2 × T(n − 1) + (n − 1): 3 → 3×2 + 1 = 7, 7×2 + 2 = 16, 16×2 + 3 = 35, 35×2 + 4 = 74 (not 72), and 74×2 + 5 = 153. Replacing 72 with 74 restores the final term exactly, so 72 is the wrong term.',
    check: { expr: '35 * 2 + 4', expected: 74 }
  },
  {
    id: 'orig-lc-ns-007',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Ratio with constant offset',
    difficulty: 2,
    q: 'Find the missing term: 4, 10, 28, 82, 244, ?',
    choices: ['728', '730', '732', '734'],
    ans: 1,
    explain: 'Every term equals three times the preceding term minus 2: 4×3 − 2 = 10, 10×3 − 2 = 28, 28×3 − 2 = 82, and 82×3 − 2 = 244. Applying the same rule once more gives 244×3 − 2 = 732 − 2 = 730.',
    check: { expr: '244 * 3 - 2', expected: 730 }
  },
  {
    id: 'orig-lc-ns-008',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Double interleaved letter-number cluster',
    difficulty: 2,
    q: 'What cluster completes the sequence: B2E, D6H, G12K, K20N, P30Q, ?',
    choices: ['U42T', 'V40T', 'V42T', 'V42U'],
    ans: 2,
    explain: 'Track the three channels separately. First letters advance by +2, +3, +4, +5: B(2) → D(4) → G(7) → K(11) → P(16), so +6 gives 22 = V. Middle numbers equal n(n + 1): 1×2 = 2, 2×3 = 6, 3×4 = 12, 4×5 = 20, 5×6 = 30, so 6×7 = 42. Final letters shift by a constant +3: E(5) → H(8) → K(11) → N(14) → Q(17) → T(20). Combining all three yields V42T.',
    check: { expr: '6 * 7', expected: 42 }
  },
  {
    id: 'orig-lc-ns-009',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Tribonacci recurrence',
    difficulty: 3,
    q: 'Continue the sequence: 1, 1, 2, 4, 7, 13, 24, 44, ?',
    choices: ['76', '79', '81', '84'],
    ans: 2,
    explain: 'From the fourth term onward, each term is the sum of the previous three terms: 1+1+2 = 4, 1+2+4 = 7, 2+4+7 = 13, 4+7+13 = 24, and 7+13+24 = 44. Summing the last three terms gives 13 + 24 + 44 = 81.',
    check: { expr: '13 + 24 + 44', expected: 81 }
  },
  {
    id: 'orig-lc-ns-010',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Fractional multiplier progression',
    difficulty: 3,
    q: 'Find the missing value in the series: 12, 6, 6, 9, 18, 45, ?',
    choices: ['112.5', '125', '135', '150'],
    ans: 2,
    explain: 'Ratios between consecutive terms increase by +0.5 each time: 6/12 = 0.5, 6/6 = 1.0, 9/6 = 1.5, 18/9 = 2.0, and 45/18 = 2.5. The next multiplier is 3.0, giving 45 × 3.0 = 135.',
    check: { expr: '45 * 3', expected: 135 }
  },
  {
    id: 'orig-lc-ns-011',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Wrong term in alternating square/cube series',
    difficulty: 3,
    q: 'One entry breaks the alternating rule in this sequence: 2, 9, 5, 29, 10, 65, 17, 126. Identify the wrong term.',
    choices: ['9', '29', '65', '126'],
    ans: 1,
    explain: 'Split into odd and even positions. Odd positions (k = 1, 2, 3, 4) follow k² + 1: 1² + 1 = 2, 2² + 1 = 5, 3² + 1 = 10, 4² + 1 = 17 — all valid. Even positions (k = 1, 2, 3, 4) follow (k + 1)³ + 1: 2³ + 1 = 9, 3³ + 1 = 28 (not 29), 4³ + 1 = 65, 5³ + 1 = 126. Thus 29 is the wrong term.',
    check: { expr: '3**3 + 1', expected: 28 }
  },
  {
    id: 'orig-lc-ns-012',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Reverse-alpha, factorial, and step-alpha cluster',
    difficulty: 3,
    q: 'Which cluster follows next: Z2A, X6D, U24G, Q120J, ?',
    choices: ['L600M', 'L720M', 'M720M', 'L720N'],
    ans: 1,
    explain: 'First letters move backward by −2, −3, −4: Z(26) → X(24) → U(21) → Q(17); subtracting 5 yields 12 = L. Middle numbers are consecutive factorials starting at 2!: 2! = 2, 3! = 6, 4! = 24, 5! = 120, so the next is 6! = 720. Last letters step forward by +3: A(1) → D(4) → G(7) → J(10) → M(13). Combining all three gives L720M.',
    check: { expr: '2*3*4*5*6', expected: 720 }
  },

  // =========================================================================
  // Chapter 2: clocks-calendars (12 questions: 4 diff-1, 4 diff-2, 4 diff-3)
  // =========================================================================
  {
    id: 'orig-lc-cc-001',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Reflex angle between clock hands',
    difficulty: 1,
    q: 'A station wall clock reads exactly 07:20. Compute the reflex angle (greater than 180°) separating its hour pointer from its minute pointer.',
    choices: ['100°', '250°', '260°', '270°'],
    ans: 2,
    explain: 'First compute the smaller angle using θ = |30H − 5.5M| = |30(7) − 5.5(20)| = |210 − 110| = 100°. A reflex angle is strictly greater than 180°, so subtract from 360°: 360° − 100° = 260°.',
    check: { expr: '360 - Math.abs(30*7 - 5.5*20)', expected: 260 }
  },
  {
    id: 'orig-lc-cc-002',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Water-image clock reflection (18:30 rule)',
    difficulty: 1,
    q: 'A wall clock reads 04:15. Using the standard horizontal water-image clock rule (18:30 / 17:90 reflection), what time does its reflection display?',
    choices: ['02:15', '02:45', '01:45', '07:45'],
    ans: 0,
    explain: 'Because the minutes (15) are at most 30, subtract the given time from 18:30: 18:30 − 04:15 = 14:15. Converting 14:15 on a 12-hour analog dial gives 02:15.',
    check: { expr: '(18 - 4) - 12', expected: 2 }
  },
  {
    id: 'orig-lc-cc-003',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Counting weekdays in a month',
    difficulty: 1,
    q: 'A 31-day month begins on a Friday (the 1st is Friday). How many Sundays occur during that entire month?',
    choices: ['4', '5', '6', '3'],
    ans: 1,
    explain: 'If the 1st is Friday, the 2nd is Saturday, and the first Sunday falls on the 3rd. Adding 7 repeatedly gives Sundays on the 3rd, 10th, 17th, 24th, and 31st — a total of 5 Sundays.',
    check: { expr: 'Math.floor((31 - 3) / 7) + 1', expected: 5 }
  },
  {
    id: 'orig-lc-cc-004',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Day-of-week shift across common years',
    difficulty: 1,
    q: 'If 10 January 2025 fell on a Friday, what day of the week is 10 January 2027?',
    choices: ['Saturday', 'Sunday', 'Monday', 'Tuesday'],
    ans: 1,
    explain: 'Neither 2025 nor 2026 is a leap year, so each 365-day span contributes 365 mod 7 = 1 odd day. Advancing from 10 January 2025 to 10 January 2027 adds 1 + 1 = 2 odd days. Friday + 2 days = Sunday.',
    check: { expr: '(5 + 2) % 7', expected: 0 }
  },
  {
    id: 'orig-lc-cc-005',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Water-image clock reflection (17:90 rule)',
    difficulty: 2,
    q: 'An analog clock shows 07:45. Applying the standard water-image reflection rule (subtract from 17:90 when minutes exceed 30), what reflected time is obtained?',
    choices: ['10:15', '10:45', '11:15', '04:15'],
    ans: 1,
    explain: 'Note that 18:30 is equivalent to 17:90 (borrowing 1 hour as 60 minutes). Since 45 > 30, subtract from 17:90: hours = 17 − 7 = 10, minutes = 90 − 45 = 45. The water-image rule therefore returns 10:45.',
    check: { expr: '90 - 45', expected: 45 }
  },
  {
    id: 'orig-lc-cc-006',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Exact hand coincidence time',
    difficulty: 2,
    q: 'Somewhere between 8:00 and 9:00, the two main hands of a watch overlap completely on the same line. Find that exact clock reading.',
    choices: ['8:42 4/11', '8:43 7/11', '8:44 2/11', '8:45 5/11'],
    ans: 1,
    explain: 'Coincidence means θ = 0°, so 5.5M = 30H. For H = 8: M = (30 × 8) / 5.5 = 240 / (11/2) = 480/11 minutes. Dividing 480 by 11 gives 43 with remainder 7, i.e., 43 7/11 minutes past 8 (8:43 7/11).',
    check: { expr: '480 / 11', expected: 43.63636363636363 }
  },
  {
    id: 'orig-lc-cc-007',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Century odd-days in Gregorian calendar',
    difficulty: 2,
    q: 'How many odd days (remainder modulo 7) accumulate over the first 300 consecutive Gregorian years (Years 1 through 300)?',
    choices: ['0', '1', '3', '5'],
    ans: 1,
    explain: 'In 100 consecutive years (Years 1–100), year 100 is not a leap year, leaving 24 leap years and 76 ordinary years: 24(2) + 76(1) = 124 ≡ 5 (mod 7) odd days. Across 300 years (none of 100, 200, 300 is divisible by 400), odd days total 3 × 5 = 15 ≡ 1 (mod 7).',
    check: { expr: '(3 * 124) % 7', expected: 1 }
  },
  {
    id: 'orig-lc-cc-008',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Leap-year calendar repetition rule',
    difficulty: 2,
    q: 'Which year immediately after 2024 will share the exact same calendar (matching weekday for every date, including 29 February)?',
    choices: ['2040', '2048', '2052', '2056'],
    ans: 2,
    explain: 'A leap year repeats its complete calendar after 28 years provided no non-leap century year (such as 2100) interrupts the span. Between 2024 and 2052 there are 28 years (including 7 leap years), producing 28 + 7 = 35 ≡ 0 (mod 7) odd days, and 2052 is itself a leap year.',
    check: { expr: '2024 + 28', expected: 2052 }
  },
  {
    id: 'orig-lc-cc-009',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Exact straight-line opposite hands time',
    difficulty: 3,
    q: 'At what exact moment between 4 o’clock and 5 o’clock do the hour and minute hands point in strictly opposite directions (forming a 180° straight line)?',
    choices: ['4:52 8/11', '4:53 5/11', '4:54 6/11', '4:55 4/11'],
    ans: 2,
    explain: 'At H = 4, set |30(4) − 5.5M| = 180. The valid branch inside [0, 60) is 5.5M − 120 = 180, so 5.5M = 300, giving M = 600/11 = 54 6/11 minutes past 4. Check: at M = 600/11, minute hand is at 327 3/11° and hour hand is at 147 3/11°; their difference is exactly 180°.',
    check: { expr: 'Math.abs(30*4 - 5.5*(600/11))', expected: 180 }
  },
  {
    id: 'orig-lc-cc-010',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Reflex angle at non-multiple minute',
    difficulty: 3,
    q: 'Find the reflex angular separation (above 180°) between a dial’s minute hand and hour hand when the time reads 02:42.',
    choices: ['171°', '186°', '189°', '192°'],
    ans: 2,
    explain: 'Apply θ = |30H − 5.5M| at H = 2, M = 42: θ = |60 − 231| = 171° (this is the smaller interior angle since 171° < 180°). Subtract from 360° to obtain the reflex angle: 360° − 171° = 189°.',
    check: { expr: '360 - Math.abs(30*2 - 5.5*42)', expected: 189 }
  },
  {
    id: 'orig-lc-cc-011',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Two drifting clocks true-time synchronization',
    difficulty: 3,
    q: 'Clock P gains 9 minutes every 24 hours, and Clock Q loses 6 minutes every 24 hours. Both 12-hour analog clocks are set accurately at 12:00 noon on 1 January. After how many full days will BOTH clocks simultaneously display the exact correct time (12:00 noon) again?',
    choices: ['120 days', '180 days', '240 days', '360 days'],
    ans: 2,
    explain: 'A 12-hour clock shows the exact true time again whenever its cumulative error reaches a multiple of 12 hours (720 minutes). Clock P hits 720 min in 720 / 9 = 80 days. Clock Q hits 720 min in 720 / 6 = 120 days. Both coincide at the exact true time every LCM(80, 120) = 240 days.',
    check: { expr: '(80 * 120) / 40', expected: 240 }
  },
  {
    id: 'orig-lc-cc-012',
    subject: 'logic',
    chapter: 'clocks-calendars',
    topic: 'Day-of-week for a future leap day',
    difficulty: 3,
    q: 'What day of the week will 29 February 2040 fall on in the Gregorian calendar? (Reference: 1 January 2000 was a Saturday.)',
    choices: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    ans: 2,
    explain: 'Count odd days from 1 January 2000 (Saturday) to 29 February 2040. From 2000 to 2040 is 40 full years containing 10 leap years (2000, 2004, …, 2036): 40 + 10 = 50 ≡ 1 (mod 7), so 1 January 2040 is Sunday. From 1 Jan to 29 Feb 2040 is 31 (Jan) + 28 (days after Feb 1) = 59 ≡ 3 (mod 7) days. Sunday + 3 days = Wednesday.',
    check: { expr: '(6 + 50 + 59) % 7', expected: 3 }
  },

  // =========================================================================
  // Chapter 3: coding-directions (12 questions: 4 diff-1, 4 diff-2, 4 diff-3)
  // =========================================================================
  {
    id: 'orig-lc-cd-001',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Sunset shadow orientation',
    difficulty: 1,
    q: 'At 17:45 near sunset (with the sun directly in the West), Dev and Tara stand facing each other on a flat terrace. Dev observes that Tara’s shadow falls squarely to Tara’s left. Which compass direction is Dev facing?',
    choices: ['North', 'South', 'East', 'West'],
    ans: 0,
    explain: 'Because the sun is in the West, every shadow falls toward the East. Tara’s shadow lies to her left, so East is to Tara’s left — which holds only when Tara faces South. Since Dev faces Tara directly, Dev must be facing North.'
  },
  {
    id: 'orig-lc-cd-002',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Intercardinal angular rotations',
    difficulty: 1,
    q: 'A lighthouse beam initially points Southeast. It sweeps 135° anticlockwise, then rotates 225° clockwise, and finally turns 45° anticlockwise. Which compass direction does it illuminate now?',
    choices: ['Southwest', 'South', 'East', 'Southeast'],
    ans: 1,
    explain: 'Treat clockwise as positive and anticlockwise as negative. The net turn is −135° + 225° − 45° = +45° clockwise. Starting from Southeast (135° measured clockwise from North), adding 45° gives 180°, which is due South.',
    check: { expr: '135 - 135 + 225 - 45', expected: 180 }
  },
  {
    id: 'orig-lc-cd-003',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Pointing-to-portrait blood relation',
    difficulty: 1,
    q: 'Gesturing toward a framed portrait, Harish (a man) remarks, “That man’s mother is the only daughter of my paternal grandfather’s only son.” How is the man in the portrait related to Harish?',
    choices: ['Brother', 'Cousin', 'Nephew', 'Son'],
    ans: 2,
    explain: 'Unpack from the end: “my paternal grandfather’s only son” is Harish’s father. “The only daughter” of Harish’s father is Harish’s sister. Since Harish’s sister is the mother of the man in the portrait, that man is Harish’s nephew.'
  },
  {
    id: 'orig-lc-cd-004',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Multi-leg orthogonal displacement',
    difficulty: 1,
    q: 'A surveyor drives 8 km East, turns North for 15 km, turns West for 20 km, and finishes by heading South for 10 km. What is the straight-line distance back to the starting stake?',
    choices: ['11 km', '13 km', '15 km', '17 km'],
    ans: 1,
    explain: 'Accumulate horizontal and vertical components: net East–West = 8 − 20 = −12 km (12 km West), and net North–South = 15 − 10 = +5 km (5 km North). By the Pythagorean theorem, the straight-line distance is √(12² + 5²) = √(144 + 25) = √169 = 13 km.',
    check: { expr: 'Math.hypot(8 - 20, 15 - 10)', expected: 13 }
  },
  {
    id: 'orig-lc-cd-005',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Vowel/consonant dual-shift cipher',
    difficulty: 2,
    q: 'An archivist cipher shifts every vowel forward by +3 alphabet positions and every consonant backward by −2 positions (wrapping around A ↔ Z). How is the word SLATE encoded?',
    choices: ['QJDRH', 'QJDRG', 'UJDRH', 'QJERH'],
    ans: 0,
    explain: 'Apply the rule letter by letter (A = 1, …, Z = 26): S(19, consonant) − 2 = 17 (Q); L(12, consonant) − 2 = 10 (J); A(1, vowel) + 3 = 4 (D); T(20, consonant) − 2 = 18 (R); E(5, vowel) + 3 = 8 (H). The encoded word is QJDRH.'
  },
  {
    id: 'orig-lc-cd-006',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Sentence-pair word decoding matrix',
    difficulty: 2,
    q: 'In a field radio cipher: “zep tor nim” means “bright winter sky”; “nim kal vox” means “cold winter breeze”; “tor vox rux” means “bright breeze blows”; and “kal pex zor” means “cold rain starts”. Which pair of tokens represents “blows sky” (in any order)?',
    choices: ['rux zep', 'tor rux', 'vox zep', 'nim rux'],
    ans: 0,
    explain: 'Cross-match common tokens: “nim” appears only in phrases 1 and 2, matching “winter”. “tor” links phrases 1 and 3, matching “bright”. Leaving “zep” alone in phrase 1 proves “zep” = “sky”. Next, “vox” links phrases 2 and 3, matching “breeze”. Leaving “rux” alone in phrase 3 proves “rux” = “blows”. Thus “blows sky” maps to “rux zep”.'
  },
  {
    id: 'orig-lc-cd-007',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Symbol-encoded family chain',
    difficulty: 2,
    q: 'Decode the kinship notation where “A ★ B” marks A as the father of B, “A ◇ B” marks A as the mother of B, “A ◆ B” marks A as the sister of B, and “A ● B” marks A as the brother of B. Under the chain “R ◇ S ◆ T ★ U ● V”, how is R related to V?',
    choices: ['Maternal grandmother', 'Paternal grandmother', 'Mother', 'Aunt'],
    ans: 1,
    explain: 'Read left to right: R is the mother of S; S is the sister of T (so R is also the mother of T); T is the father of U; U is the brother of V (so T is also the father of V). Therefore R is the mother of V’s father — V’s paternal grandmother.'
  },
  {
    id: 'orig-lc-cd-008',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Sunrise shadow with chained turns',
    difficulty: 2,
    q: 'Shortly after sunrise (sun in the East), Aarushi walks 8 m straight ahead and notices her shadow lies directly behind her. She then turns 90° left, walks 6 m, turns 90° left again, and walks 8 m. Relative to her starting spot, in which direction is she now?',
    choices: ['Due North', 'Due South', 'Due East', 'Northeast'],
    ans: 0,
    explain: 'At sunrise, shadows fall directly West. Because Aarushi’s shadow lies straight behind her, she starts walking due East: (0, 0) → (8, 0). Turning 90° left aims her North for 6 m: (8, 0) → (8, 6). Turning 90° left again aims her West for 8 m: (8, 6) → (0, 6). She stands 6 m due North of her starting point.'
  },
  {
    id: 'orig-lc-cd-009',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Reverse-then-alternating positional shift cipher',
    difficulty: 3,
    q: 'To encrypt a word, reverse its letters first, then shift each letter at 1-based position i by +i if i is odd and by −i if i is even (wrapping modulo 26). What ciphertext does ORBIT produce?',
    choices: ['UGENT', 'UGEMT', 'UFENT', 'VGENT'],
    ans: 0,
    explain: 'Reverse ORBIT to get T-I-B-R-O. Now apply the alternating positional shifts (A = 1, …, Z = 26): i = 1 (odd): T(20) + 1 = 21 → U; i = 2 (even): I(9) − 2 = 7 → G; i = 3 (odd): B(2) + 3 = 5 → E; i = 4 (even): R(18) − 4 = 14 → N; i = 5 (odd): O(15) + 5 = 20 → T. Putting them together gives UGENT.'
  },
  {
    id: 'orig-lc-cd-010',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Selecting valid symbol-encoded kinship expression',
    difficulty: 3,
    q: 'Study these relationship symbols: X ● Y declares X is Y’s brother; X ◇ Y declares X is Y’s sister; X ★ Y declares X is Y’s father; X ▽ Y declares X is Y’s mother. Which coded string establishes that M is P’s maternal uncle?',
    choices: ['M ● Q ★ P', 'M ◇ Q ▽ P', 'M ● Q ▽ P', 'M ▽ Q ● P'],
    ans: 2,
    explain: '“Maternal uncle” requires M to be male and the brother of P’s mother. Check each option: M ● Q ★ P makes M the brother of P’s father (paternal uncle); M ◇ Q ▽ P makes M the sister of P’s mother (maternal aunt); M ● Q ▽ P makes M the brother of Q and Q the mother of P (maternal uncle); M ▽ Q ● P makes M the mother of P’s brother (P’s mother). Only M ● Q ▽ P works.'
  },
  {
    id: 'orig-lc-cd-011',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Diagonal vector displacement',
    difficulty: 3,
    q: 'A mapping drone takes off from dock O, flies 10√2 km due Northeast, turns 90° clockwise to fly 6√2 km due Southeast, and finally flies 19 km due West. How far is the drone from dock O?',
    choices: ['3 km', '4 km', '5 km', '7 km'],
    ans: 2,
    explain: 'Convert diagonal legs to East–North components using cos 45° = sin 45° = 1/√2. Leg 1 (10√2 km NE): (+10, +10). Leg 2 (6√2 km SE): (+6, −6), reaching (+16, +4). Leg 3 (19 km West): (−19, 0), landing at (−3, +4). Distance from O = √((−3)² + 4²) = √25 = 5 km.',
    check: { expr: 'Math.hypot(10 + 6 - 19, 10 - 6)', expected: 5 }
  },
  {
    id: 'orig-lc-cd-012',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Matrix decoding with residual ambiguity',
    difficulty: 3,
    q: 'Four encrypted messages translate as follows: “luma drak feno” = “silent ocean waves”; “feno kiro tavi” = “deep ocean current”; “selo drak tavi” = “silent current shifts”; “kiro mura nevo” = “deep midnight tide”. Based strictly on these four transmissions, what is the code token for “tide”?',
    choices: ['selo', 'kiro', 'tavi', 'Either mura or nevo'],
    ans: 3,
    explain: 'Match shared words across rows: “feno” = “ocean” (rows 1 & 2), “drak” = “silent” (rows 1 & 3), “tavi” = “current” (rows 2 & 3), leaving “selo” = “shifts” (row 3) and “luma” = “waves” (row 1). Comparing rows 2 and 4 gives “kiro” = “deep”. The remaining words in row 4 are “mura nevo” for “midnight tide”, with no further overlap to separate them, so “tide” can only be narrowed to either mura or nevo.'
  },

  // =========================================================================
  // Chapter 4: deduction (12 questions: 4 diff-1, 4 diff-2, 4 diff-3)
  // =========================================================================
  {
    id: 'orig-lc-dd-001',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Symbol operator substitution with BODMAS',
    difficulty: 1,
    q: 'Using the token mapping ⊕ → division (÷), ⊗ → subtraction (−), ⊖ → addition (+), and ⊘ → multiplication (×), evaluate: 48 ⊕ 6 ⊘ 5 ⊖ 14 ⊗ 9',
    choices: ['35', '41', '45', '54'],
    ans: 2,
    explain: 'Substitute the operators directly: 48 ÷ 6 × 5 + 14 − 9. Apply BODMAS left to right for division/multiplication first: (48 ÷ 6) × 5 = 8 × 5 = 40. Then perform addition and subtraction: 40 + 14 − 9 = 45.',
    check: { expr: '48 / 6 * 5 + 14 - 9', expected: 45 }
  },
  {
    id: 'orig-lc-dd-002',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Syllogism with "only a few" and "no"',
    difficulty: 1,
    q: 'Statements: (1) Only a few cobalt valves are ceramic seals. (2) No ceramic seal is a painted conduit.\nConclusions:\nI. Some cobalt valves are not painted conduits.\nII. All ceramic seals are cobalt valves.\nWhich conclusion(s) follow logically?',
    choices: ['Only Conclusion I follows', 'Only Conclusion II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 0,
    explain: '“Only a few X are Y” means both “some X are Y” and “some X are not Y”. Because some cobalt valves are ceramic seals and no ceramic seal is a painted conduit, those particular cobalt valves cannot be painted conduits — so Conclusion I definitely follows. Conclusion II is unsupported because ceramic seals can exist outside cobalt valves.'
  },
  {
    id: 'orig-lc-dd-003',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Height ranking with exact gaps',
    difficulty: 1,
    q: 'Five bridges (K, L, M, N, O) have distinct heights. K is 12 m taller than L, M is 7 m shorter than L, N is 4 m taller than K, and O is 5 m shorter than M. What is the height gap between the tallest and shortest bridge?',
    choices: ['24 m', '26 m', '28 m', '31 m'],
    ans: 2,
    explain: 'Measure every bridge relative to L = 0: L = 0, K = +12, M = −7, N = +12 + 4 = +16, and O = −7 − 5 = −12. The tallest bridge is N (+16 m) and the shortest is O (−12 m). Their height difference is 16 − (−12) = 28 m.',
    check: { expr: '(12 + 4) - (-7 - 5)', expected: 28 }
  },
  {
    id: 'orig-lc-dd-004',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Critical logic: implicit assumption',
    difficulty: 1,
    q: 'Plan: “To cut missed appointments by 30%, the municipal dental clinic will replace mailed paper postcards with automated SMS reminders sent 24 hours before each visit.”\nWhich assumption is strictly necessary for the plan to succeed as intended?',
    choices: [
      'Automated SMS reminders are cheaper to send than printed paper postcards.',
      'Most patients registered with the clinic have an active mobile number that can receive SMS alerts.',
      'Patients prefer dental appointments to general medical check-ups.',
      'No other clinic in the municipality still mails paper reminder postcards.'
    ],
    ans: 1,
    explain: 'If patients lack active mobile numbers capable of receiving text messages, SMS reminders cannot reach them and cannot reduce missed appointments. Lower cost is a budget perk (not required for attendance reduction), while patient preference for dentistry and other clinics’ habits are irrelevant to the plan’s causal link.'
  },
  {
    id: 'orig-lc-dd-005',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Syllogism complementary either-or pair',
    difficulty: 2,
    q: 'Statements: (1) Some bamboo flutes are concert instruments. (2) Some concert instruments are varnished reeds.\nConclusions:\nI. Some bamboo flutes are varnished reeds.\nII. No bamboo flute is a varnished reed.\nWhich option is strictly valid?',
    choices: ['Only Conclusion I follows', 'Only Conclusion II follows', 'Either I or II follows', 'Neither I nor II follows'],
    ans: 2,
    explain: 'The premises do not force bamboo flutes and varnished reeds to overlap, so Conclusion I does not hold universally; nor do they forbid an overlap, so Conclusion II also fails individually. However, I (“some A are C”) and II (“no A is C”) form a logically exhaustive contradictory pair — in every possible Venn model, exactly one of them must be true. Hence either I or II follows.'
  },
  {
    id: 'orig-lc-dd-006',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Four-term syllogism with "only a few" and "all"',
    difficulty: 2,
    q: 'Statements: (1) Only a few ledger entries are audited. (2) All audited entries are archived. (3) No archived entry is handwritten.\nConclusions:\nI. Some ledger entries are definitely not handwritten.\nII. Some archived entries are not ledger entries.\nWhich conclusion(s) follow?',
    choices: ['Only Conclusion I follows', 'Only Conclusion II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 0,
    explain: 'From (1), some ledger entries are audited. By (2), those audited ledger entries are archived. By (3), no archived entry is handwritten, so those ledger entries cannot be handwritten — proving Conclusion I. Conclusion II fails because a valid model exists where every archived entry is also a ledger entry.'
  },
  {
    id: 'orig-lc-dd-007',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Weekday scheduling puzzle',
    difficulty: 2,
    q: 'Seven workshops (A, B, C, D, E, F, G) run one per day from Monday to Sunday:\n• D runs on Wednesday.\n• Exactly two workshops separate D and G.\n• A runs immediately before B, and B is not on Friday.\n• C runs after G, and E runs before F.\nWhich workshop takes place on Friday?',
    choices: ['B', 'E', 'F', 'G'],
    ans: 2,
    explain: 'D = Wednesday (day 3). Exactly two days between D and G forces G = Saturday (day 6, since going 3 days earlier falls before Monday). C runs after G, so C = Sunday (day 7). Remaining days for A, B, E, F are Mon, Tue, Thu, Fri. Because A sits immediately before B and B cannot be Friday, A = Monday and B = Tuesday. Finally, E < F forces E = Thursday and F = Friday.'
  },
  {
    id: 'orig-lc-dd-008',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Operator interchange balancing',
    difficulty: 2,
    q: 'Interchanging which single pair of arithmetic operators converts the expression 36 − 6 × 3 + 12 ÷ 4 into a value of 26?',
    choices: ['+ and −', '× and ÷', '− and ÷', '+ and ×'],
    ans: 2,
    explain: 'Test each swap under BODMAS: swapping + and − gives 36 + 6 × 3 − 12 ÷ 4 = 36 + 18 − 3 = 51. Swapping × and ÷ gives 36 − 6 ÷ 3 + 12 × 4 = 36 − 2 + 48 = 82. Swapping + and × gives 36 − 6 + 3 × 12 ÷ 4 = 30 + 9 = 39. Swapping − and ÷ gives 36 ÷ 6 × 3 + 12 − 4 = 18 + 8 = 26.',
    check: { expr: '36 / 6 * 3 + 12 - 4', expected: 26 }
  },
  {
    id: 'orig-lc-dd-009',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Two-row linear seating (facing North/South)',
    difficulty: 3,
    q: 'Eight delegates sit in two parallel rows of four, facing each other. Row 1 (P, Q, R, S) faces South; Row 2 (W, X, Y, Z) faces North. (From the South-facing row, left points East; from the North-facing row, left points West.)\n• P sits at an extreme end and faces W.\n• Q sits second to the left of P.\n• S sits immediately to the left of Q.\n• R faces Y, and Z does not occupy an extreme end.\nWho sits directly opposite S?',
    choices: ['W', 'X', 'Y', 'Z'],
    ans: 1,
    explain: 'Label columns 1–4 from West to East. P is at column 1 or 4, and Q is two steps to P’s left (East), which forces P = 1 and Q = 3. S sits immediately to Q’s left (East), so S = 4, leaving R = 2. Row 1 is strictly [P, R, Q, S]. Now place Row 2: W faces P (W = 1) and Y faces R (Y = 2). Since Z cannot sit at column 1 or 4, Z = 3, leaving X = 4. Thus X sits directly opposite S.'
  },
  {
    id: 'orig-lc-dd-010',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Circular 8-person seating (mixed inward/outward)',
    difficulty: 3,
    q: 'Eight analysts (A–H) sit evenly around a circular table; four face the center and four face outward.\n• A faces the center, while D sits opposite A and faces outward.\n• B faces outward and sits second to the right of A.\n• F faces the center and sits third to the left of A.\n• G sits second to the left of D, and both immediate neighbors of F face outward.\n• H is not an immediate neighbor of A.\n• E faces the center, and C sits immediately to the left of G.\n• The two immediate neighbors of A face opposite directions to each other.\nWhich analyst sits immediately to the right of D, and which direction does that analyst face?',
    choices: [
      'F, facing the center',
      'H, facing the center',
      'H, facing outward',
      'E, facing the center'
    ],
    ans: 1,
    explain: 'Label seats 0–7 clockwise around the table (facing inward: left is +1, right is −1; facing outward: left is −1, right is +1). Place A at seat 0 (IN), so opposite seat 4 holds D (OUT). B (OUT) sits 2nd right of A → seat 6. F (IN) sits 3rd left of A → seat 3. G sits 2nd left of D (OUT) → seat 2. Both neighbors of F (seats 2 = G and 4 = D) face OUT. Because G faces OUT, immediately left of G is seat 1 = C. Since H cannot sit adjacent to A (seats 1 and 7), H occupies seat 5 and E (IN) occupies seat 7. A’s neighbors (C at 1, E at 7) face opposite directions, so C faces OUT. Counting facings so far gives three IN (A, F, E) and four OUT (D, B, G, C); therefore H must face IN. Seat 5 (H, facing the center) lies immediately to the right of D (seat 4, facing OUT).'
  },
  {
    id: 'orig-lc-dd-011',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Critical logic: weakening a causal claim',
    difficulty: 3,
    q: 'Argument: “After Westbridge installed solar-powered benches at twelve neighborhood parks in May, total park attendance rose 38% between May and July compared to February through April. Therefore, solar benches are a highly effective driver of park footfall.”\nWhich statement most seriously undermines the conclusion?',
    choices: [
      'Several nearby towns also purchased solar-powered benches from the same supplier.',
      'Over the past five years without solar benches, Westbridge park attendance always rose by roughly 35%–42% from spring into summer.',
      'The solar benches cost 18% more per unit than conventional wooden benches.',
      'Some visitors used the benches solely to read books rather than charge phones.'
    ],
    ans: 1,
    explain: 'The argument assumes the 38% jump was caused by the solar benches. Showing that attendance routinely rises 35%–42% every single year during the same warmer months (pure seasonality) supplies an alternative baseline explanation that collapses the causal claim. Supplier overlap, unit cost, and visitor reading habits do not weaken the attendance link.'
  },
  {
    id: 'orig-lc-dd-012',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Syllogism trap: non-reversibility of "some not"',
    difficulty: 3,
    q: 'Statements: (1) Some glass flasks are not heat-resistant. (2) All heat-resistant items are lab-certified (at least one heat-resistant item exists).\nConclusions:\nI. Some heat-resistant items are not glass flasks.\nII. Some glass flasks are not lab-certified.\nWhich conclusion(s) follow necessarily?',
    choices: ['Only Conclusion I follows', 'Only Conclusion II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 3,
    explain: 'Test counterexamples. For I: “some A are not B” is never reversible; all heat-resistant items could be a strict subset inside glass flasks, falsifying I. For II: the glass flasks that are not heat-resistant could still be lab-certified (since lab-certified can be wider than heat-resistant), falsifying II. Because valid Venn models falsify each conclusion individually (and also together), neither I nor II follows.'
  },

  // =========================================================================
  // Chapter 5: data-sufficiency (12 questions: 4 diff-1, 4 diff-2, 4 diff-3)
  // =========================================================================
  {
    id: 'orig-lc-ds-001',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Ratio and difference DS',
    difficulty: 1,
    q: 'In an orchard containing only mango and guava trees, how many guava trees are there?\nStatement I: The ratio of mango trees to guava trees is 5 : 3.\nStatement II: There are 48 more mango trees than guava trees.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are necessary and sufficient, but neither alone is sufficient.',
      'Each statement alone is sufficient.'
    ],
    ans: 2,
    explain: 'Statement I gives only the ratio (5k : 3k), leaving infinitely many counts. Statement II gives only the difference (M − G = 48), with no fixed total or ratio. Together, 5k − 3k = 2k = 48 ⇒ k = 24, so there are exactly 3 × 24 = 72 guava trees. Both statements together are necessary and sufficient.',
    check: { expr: '3 * (48 / (5 - 3))', expected: 72 }
  },
  {
    id: 'orig-lc-ds-002',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Age problem DS',
    difficulty: 1,
    q: 'What is Tanvi’s present age in years?\nStatement I: Five years ago, Tanvi was half as old as her brother Rohan is today.\nStatement II: Seven years from now, Tanvi will be 26 years old.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are necessary and sufficient, but neither alone is sufficient.',
      'Each statement alone is sufficient.'
    ],
    ans: 1,
    explain: 'Statement I sets up T − 5 = R/2, one linear equation in two unknowns (T and R), so it is insufficient. Statement II gives T + 7 = 26, immediately yielding T = 19. Hence Statement II alone is sufficient.',
    check: { expr: '26 - 7', expected: 19 }
  },
  {
    id: 'orig-lc-ds-003',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Blood relation DS',
    difficulty: 1,
    q: 'Deepak is male, and there are no half-siblings or remarriages in his family. How is Kavita related to Deepak?\nStatement I: Kavita is the daughter of Deepak’s paternal grandfather’s only son.\nStatement II: Kavita is the sister of Deepak’s only brother.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are necessary and sufficient, but neither alone is sufficient.',
      'Each statement alone is sufficient.'
    ],
    ans: 3,
    explain: 'Under Statement I, Deepak’s paternal grandfather’s only son is Deepak’s father; that father’s daughter (with Deepak being male) is unambiguously Deepak’s sister. Under Statement II, since Deepak is male and has an only brother, that brother’s sister (no half-siblings) is also unambiguously Deepak’s sister. Each statement alone suffices.'
  },
  {
    id: 'orig-lc-ds-004',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Number parity DS',
    difficulty: 1,
    q: 'If m is an integer, is m even?\nStatement I: 3m + 5 is odd.\nStatement II: m² is divisible by 4.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are necessary and sufficient, but neither alone is sufficient.',
      'Each statement alone is sufficient.'
    ],
    ans: 3,
    explain: 'From Statement I: 3m + 5 is odd ⇒ 3m is even ⇒ since 3 is odd, m must be even (YES, sufficient). From Statement II: 4 | m² means the prime 2 divides m², so 2 must divide m, proving m is even (YES, sufficient). Each statement alone is sufficient.'
  },
  {
    id: 'orig-lc-ds-005',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Profit and marked price DS',
    difficulty: 2,
    q: 'A shopkeeper sells a brass lamp at a discount off its marked price. What is the marked price of the lamp?\nStatement I: After a 20% discount on the marked price, the lamp sells for ₹960.\nStatement II: The selling price generates a 25% profit over the cost price of ₹768.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are necessary and sufficient, but neither alone is sufficient.',
      'Even both statements together are insufficient.'
    ],
    ans: 0,
    explain: 'Statement I gives 0.80 × MP = 960, uniquely yielding MP = 960 / 0.80 = ₹1,200 (sufficient). Statement II yields SP = 1.25 × 768 = ₹960, which tells nothing about the discount rate or marked price (insufficient). Thus Statement I alone is sufficient.',
    check: { expr: '960 / 0.8', expected: 1200 }
  },
  {
    id: 'orig-lc-ds-006',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Relative speed DS',
    difficulty: 2,
    q: 'Two trains depart simultaneously from stations A and B, which are 360 km apart, traveling toward each other on parallel tracks. After how many hours will they meet?\nStatement I: The train from A travels 20 km/h faster than the train from B.\nStatement II: The sum of the speeds of the two trains is 120 km/h.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are necessary and sufficient, but neither alone is sufficient.',
      'Each statement alone is sufficient.'
    ],
    ans: 1,
    explain: 'Meeting time equals distance divided by relative closing speed: t = 360 / (v_A + v_B). Statement I gives only the difference (v_A − v_B = 20), which does not determine the sum (insufficient). Statement II directly supplies v_A + v_B = 120 km/h, yielding t = 360 / 120 = 3 hours (sufficient).',
    check: { expr: '360 / 120', expected: 3 }
  },
  {
    id: 'orig-lc-ds-007',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Real-number inequality DS',
    difficulty: 2,
    q: 'Given real numbers p and q, is p > q?\nStatement I: p − q > q − p.\nStatement II: p³ > q³.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are necessary and sufficient, but neither alone is sufficient.',
      'Each statement alone is sufficient.'
    ],
    ans: 3,
    explain: 'From Statement I: add p + q to both sides to get 2p > 2q, hence p > q (YES, sufficient). From Statement II: cubing is strictly increasing across all real numbers (positive, zero, and negative alike), since p³ − q³ = (p − q)(p² + pq + q²) and the quadratic factor is strictly positive for all (p, q) ≠ (0, 0). Thus p³ > q³ guarantees p > q (YES, sufficient).'
  },
  {
    id: 'orig-lc-ds-008',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Linear seating uniqueness DS',
    difficulty: 2,
    q: 'Five volunteers — A, B, C, D, and E — sit in a single row facing North (seats 1 to 5 from left to right). Who occupies the exact middle seat (seat 3)?\nStatement I: A sits at an extreme end seat, B sits immediately next to A, and C sits somewhere to the right of B.\nStatement II: D sits immediately to the left of E, and neither D nor E sits next to A.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are necessary and sufficient, but neither alone is sufficient.',
      'Even both statements together are insufficient.'
    ],
    ans: 3,
    explain: 'Statement I allows seat 3 to be C, D, or E. Statement II allows seat 3 to be B, C, D, or E. Combining both forces A = seat 1 and B = seat 2 (if A = 5 and B = 4, C cannot sit right of B). Remaining seats 3, 4, 5 hold C, D, E with D immediately left of E. Both A-B-C-D-E (middle = C) and A-B-D-E-C (middle = D) satisfy every constraint. Therefore even both statements together are insufficient.'
  },
  {
    id: 'orig-lc-ds-009',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Modular remainder DS',
    difficulty: 3,
    q: 'What is the remainder when the positive integer n is divided by 6?\nStatement I: When n is divided by 12, the remainder is 7.\nStatement II: When n is divided by 3, the remainder is 1.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are necessary and sufficient, but neither alone is sufficient.',
      'Even both statements together are insufficient.'
    ],
    ans: 0,
    explain: 'Statement I states n = 12k + 7 = 6(2k + 1) + 1 for some integer k ≥ 0, which always leaves remainder 1 upon division by 6 (sufficient). Statement II states n = 3m + 1; for n = 7 the remainder mod 6 is 1, while for n = 10 the remainder mod 6 is 4 (insufficient). Thus Statement I alone is sufficient.',
    check: { expr: '7 % 6', expected: 1 }
  },
  {
    id: 'orig-lc-ds-010',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Quadratic and absolute-value inequality DS',
    difficulty: 3,
    q: 'For a real number x, is |x − 3| < 2?\nStatement I: x² − 6x + 8 < 0.\nStatement II: 1 < x < 6.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are necessary and sufficient, but neither alone is sufficient.',
      'Even both statements together are insufficient.'
    ],
    ans: 0,
    explain: 'The target condition |x − 3| < 2 is equivalent to 1 < x < 5. Statement I factors as (x − 2)(x − 4) < 0, holding strictly for 2 < x < 4. Every value in (2, 4) lies inside (1, 5), giving a definite YES (sufficient). Statement II permits x = 3 (|3 − 3| = 0 < 2, YES) and x = 5.5 (|5.5 − 3| = 2.5 ≥ 2, NO), so it is insufficient.'
  },
  {
    id: 'orig-lc-ds-011',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Mixture profit break-even DS',
    difficulty: 3,
    q: 'A merchant blends Grade A tea and Grade B tea and sells the entire mixture at ₹540 per kg. Did the merchant earn a net profit?\nStatement I: Grade A costs ₹420 per kg and Grade B costs ₹600 per kg.\nStatement II: By weight, the mixture contains twice as much Grade B tea as Grade A tea.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are necessary and sufficient, but neither alone is sufficient.',
      'Even both statements together are insufficient.'
    ],
    ans: 2,
    explain: 'Statement I alone lacks proportions (mostly Grade A gives profit; mostly Grade B gives loss). Statement II alone lacks cost prices. Combining both gives a weighted cost of (1 × 420 + 2 × 600) / (1 + 2) = 1620 / 3 = ₹540 per kg. Because cost equals selling price (₹540/kg), profit is ₹0, providing a definite NO answer to whether a net profit was earned. Both together are necessary and sufficient.',
    check: { expr: '(420 + 2 * 600) / 3', expected: 540 }
  },
  {
    id: 'orig-lc-ds-012',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Weighted average insufficiency DS',
    difficulty: 3,
    q: 'A firm employs only managers and analysts. What is the combined average monthly salary of all employees?\nStatement I: The average monthly salary is ₹96,000 for managers and ₹48,000 for analysts.\nStatement II: The firm employs exactly 15 more analysts than managers.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are necessary and sufficient, but neither alone is sufficient.',
      'Even both statements together are insufficient.'
    ],
    ans: 3,
    explain: 'Statement I gives subgroup averages without the ratio of headcounts. Statement II gives only the headcount difference (A = M + 15) without salary levels. Even combined, the overall average equals (96000M + 48000(M + 15)) / (2M + 15), which varies with M: for M = 5, average = ₹57,600; for M = 10, average ≈ ₹61,714.29. Hence even both statements together are insufficient.'
  }
];
