// Batch 2: Original Quantitative Aptitude (TSD, Time & Work, Mixtures, Algebra, Probability, Mensuration, Geometry)
export const BATCH_QUANT_B = [
  // --- tsd ---
  {
    id: 'orig-q-tsd-001', subject: 'quant', chapter: 'tsd', topic: 'Average Speed Equal Distance', difficulty: 1,
    q: 'A courier scooter rides uphill to a warehouse at 30 km/h and returns along the exact same road at 60 km/h. What is the average speed for the round trip?',
    choices: ['45 km/h', '40 km/h', '42 km/h', '48 km/h'], ans: 1,
    explain: 'For equal outbound and return distances, average speed is the harmonic mean: 2ab / (a + b) = (2 × 30 × 60) / (30 + 60) = 3,600 / 90 = 40 km/h.',
    check: { expr: '(2 * 30 * 60) / (30 + 60)', expected: 40 }
  },
  {
    id: 'orig-q-tsd-002', subject: 'quant', chapter: 'tsd', topic: 'Train Crossing Platform', difficulty: 2,
    q: 'A freight train 240 m long travels at 54 km/h. How many seconds does it take to completely clear a 360 m concrete viaduct?',
    choices: ['32 seconds', '40 seconds', '36 seconds', '45 seconds'], ans: 1,
    explain: 'Convert speed: 54 × 5/18 = 15 m/s. Total distance to clear the viaduct = 240 + 360 = 600 m. Time = 600 / 15 = 40 seconds.',
    check: { expr: '(240 + 360) / (54 * 5 / 18)', expected: 40 }
  },
  {
    id: 'orig-q-tsd-003', subject: 'quant', chapter: 'tsd', topic: 'Boats and Streams', difficulty: 2,
    q: 'A ferry moves 36 km downstream in 3 hours and takes 6 hours to cover the same 36 km upstream. What is the speed of the river current?',
    choices: ['2 km/h', '3 km/h', '4 km/h', '1.5 km/h'], ans: 1,
    explain: 'Downstream speed = 36/3 = 12 km/h; upstream speed = 36/6 = 6 km/h. Stream speed = (12 − 6) / 2 = 3 km/h.',
    check: { expr: '(36/3 - 36/6) / 2', expected: 3 }
  },
  {
    id: 'orig-q-tsd-004', subject: 'quant', chapter: 'tsd', topic: 'Early-Late Arrival', difficulty: 3,
    q: 'Cycling at 12 km/h gets an office commuter to work 10 minutes late. Cycling at 15 km/h gets her there 5 minutes early. How far is her office from home?',
    choices: ['12 km', '15 km', '18 km', '10 km'], ans: 1,
    explain: 'Time difference = 10 + 5 = 15 minutes = 1/4 hour. So d/12 − d/15 = 1/4 ⇒ d/60 = 1/4 ⇒ d = 15 km.',
    check: { expr: '(1/4) / (1/12 - 1/15)', expected: 15 }
  },
  {
    id: 'orig-q-tsd-005', subject: 'quant', chapter: 'tsd', topic: 'Relative Speed Meeting', difficulty: 2,
    q: 'Two stations lie 410 km apart. Train P leaves Station A at 07:00 heading east at 60 km/h, and Train Q leaves Station B at 08:00 heading west at 80 km/h. At what time do they pass each other?',
    choices: ['10:00', '10:30', '11:00', '09:45'], ans: 1,
    explain: 'By 08:00, Train P covers 60 km, leaving 410 − 60 = 350 km between them. Combined closing speed = 60 + 80 = 140 km/h. Meeting time after 08:00 = 350 / 140 = 2.5 hours, which is 10:30.',
    check: { expr: '8 + (410 - 60) / (60 + 80)', expected: 10.5 }
  },
  {
    id: 'orig-q-tsd-006', subject: 'quant', chapter: 'tsd', topic: 'Fraction of Normal Speed', difficulty: 2,
    q: 'Walking at 4/5 of his usual pace causes a surveyor to reach the site 12 minutes behind schedule. What is his usual walking time?',
    choices: ['44 minutes', '48 minutes', '52 minutes', '60 minutes'], ans: 1,
    explain: 'At 4/5 speed, travel time becomes 5/4 of usual time T. The extra 1/4 of T equals 12 minutes, so T = 4 × 12 = 48 minutes.',
    check: { expr: '12 * 4', expected: 48 }
  },
  // --- time-work ---
  {
    id: 'orig-q-tw-001', subject: 'quant', chapter: 'time-work', topic: 'Combined Rate LCM', difficulty: 1,
    q: 'Maya can tile a courtyard alone in 12 days, and Rohan can tile it alone in 20 days. Working together from day one, how many days will they need?',
    choices: ['7 days', '7.5 days', '8 days', '6.5 days'], ans: 1,
    explain: 'Take total work = LCM(12, 20) = 60 units. Maya does 5 units/day and Rohan does 3 units/day. Together: 8 units/day, so 60 / 8 = 7.5 days.',
    check: { expr: '60 / (60/12 + 60/20)', expected: 7.5 }
  },
  {
    id: 'orig-q-tw-002', subject: 'quant', chapter: 'time-work', topic: 'Pipes with Leak', difficulty: 2,
    q: 'An intake valve fills a rooftop cistern in 8 hours, while an open drain empties a full cistern in 12 hours. Starting empty with both open, how long until the cistern fills?',
    choices: ['20 hours', '24 hours', '18 hours', '16 hours'], ans: 1,
    explain: 'Total capacity = LCM(8, 12) = 24 units. Net fill rate = 3 − 2 = 1 unit/hour. Thus it fills in 24 / 1 = 24 hours.',
    check: { expr: '24 / (24/8 - 24/12)', expected: 24 }
  },
  {
    id: 'orig-q-tw-003', subject: 'quant', chapter: 'time-work', topic: 'Alternate Days', difficulty: 3,
    q: 'Crew A can erect a stage in 10 days and Crew B in 15 days. They work on alternate single days starting with Crew A. On which day is the stage completed?',
    choices: ['Day 11', 'Day 12', 'Day 13', 'Day 10'], ans: 1,
    explain: 'Total work = LCM(10, 15) = 30 units. A does 3/day and B does 2/day. Every 2-day cycle completes 5 units. After 6 cycles (12 days), 30 units are completed exactly on Day 12.',
    check: { expr: '30 / (3 + 2) * 2', expected: 12 }
  },
  {
    id: 'orig-q-tw-004', subject: 'quant', chapter: 'time-work', topic: 'Man-Days Equivalence', difficulty: 2,
    q: 'If 14 carpenters assemble 28 bookcases in 6 days working at the same pace, how many bookcases can 9 carpenters assemble in 10 days?',
    choices: ['28', '30', '32', '27'], ans: 1,
    explain: 'Output per carpenter-day = 28 / (14 × 6) = 1/3 bookcase. For 9 carpenters × 10 days = 90 carpenter-days, output = 90 × (1/3) = 30 bookcases.',
    check: { expr: '(28 / (14 * 6)) * (9 * 10)', expected: 30 }
  },
  {
    id: 'orig-q-tw-005', subject: 'quant', chapter: 'time-work', topic: 'Efficiency Ratio', difficulty: 2,
    q: 'Priya works 50% faster than Vikram. Together they finish a software audit in 12 days. How many days would Vikram alone take?',
    choices: ['24 days', '30 days', '36 days', '20 days'], ans: 1,
    explain: 'Efficiency ratio Priya : Vikram = 3 : 2, so combined rate = 5 units/day. Total work = 5 × 12 = 60 units. Vikram alone needs 60 / 2 = 30 days.',
    check: { expr: '((3 + 2) * 12) / 2', expected: 30 }
  },
  // --- mixtures ---
  {
    id: 'orig-q-mix-001', subject: 'quant', chapter: 'mixtures', topic: 'Alligation Ratio', difficulty: 1,
    q: 'In what ratio should loose tea priced at ₹240/kg be blended with tea priced at ₹360/kg to produce a blend worth ₹280/kg?',
    choices: ['1 : 2', '2 : 1', '3 : 2', '2 : 3'], ans: 1,
    explain: 'By alligation: (360 − 280) : (280 − 240) = 80 : 40 = 2 : 1 (two parts cheaper tea to one part dearer tea).',
    check: { expr: '(360 - 280) / (280 - 240)', expected: 2 }
  },
  {
    id: 'orig-q-mix-002', subject: 'quant', chapter: 'mixtures', topic: 'Repeated Replacement', difficulty: 3,
    q: 'A 50-litre cask holds pure syrup. Five litres are drawn out and replaced with water; the process is repeated once more. How many litres of syrup remain?',
    choices: ['40 L', '40.5 L', '41 L', '42.5 L'], ans: 1,
    explain: 'Each cycle retains 45/50 = 0.9 of the syrup. After 2 cycles: 50 × 0.9² = 50 × 0.81 = 40.5 litres.',
    check: { expr: '50 * (0.9 ** 2)', expected: 40.5 }
  },
  {
    id: 'orig-q-mix-003', subject: 'quant', chapter: 'mixtures', topic: 'Adjusting Concentration', difficulty: 2,
    q: 'A lab beaker holds 40 litres of a 25% saline solution. How many litres of pure water must be added to dilute it to a 20% saline solution?',
    choices: ['8 L', '10 L', '12 L', '15 L'], ans: 1,
    explain: 'Salt stays constant at 0.25 × 40 = 10 litres. For 10 litres to be 20% of the new volume V: V = 10 / 0.20 = 50 litres. Water to add = 50 − 40 = 10 litres.',
    check: { expr: '(0.25 * 40) / 0.20 - 40', expected: 10 }
  },
  {
    id: 'orig-q-mix-004', subject: 'quant', chapter: 'mixtures', topic: 'Mixing Two Alloys', difficulty: 2,
    q: 'Equal masses of Bronze A (70% copper) and Bronze B (90% copper) are melted together. What percentage of the resulting alloy is copper?',
    choices: ['78%', '80%', '82%', '75%'], ans: 1,
    explain: 'Equal weights simply average the concentrations: (70% + 90%) / 2 = 80%.',
    check: { expr: '(70 + 90) / 2', expected: 80 }
  },
  // --- algebra ---
  {
    id: 'orig-q-alg-001', subject: 'quant', chapter: 'algebra', topic: 'Reciprocal Identity', difficulty: 2,
    q: 'If x + 1/x = 5, what is the value of x² + 1/x²?',
    choices: ['21', '23', '25', '27'], ans: 1,
    explain: 'Squaring both sides gives x² + 2 + 1/x² = 25, so x² + 1/x² = 25 − 2 = 23.',
    check: { expr: '5**2 - 2', expected: 23 }
  },
  {
    id: 'orig-q-alg-002', subject: 'quant', chapter: 'algebra', topic: 'Quadratic Roots', difficulty: 2,
    q: 'If α and β are the roots of x² − 7x + 12 = 0, what is the value of α² + β²?',
    choices: ['21', '25', '29', '37'], ans: 1,
    explain: 'By Vieta’s formulas, α + β = 7 and αβ = 12. Then α² + β² = (α + β)² − 2αβ = 49 − 24 = 25.',
    check: { expr: '7**2 - 2*12', expected: 25 }
  },
  {
    id: 'orig-q-alg-003', subject: 'quant', chapter: 'algebra', topic: 'Arithmetic Progression Sum', difficulty: 2,
    q: 'What is the sum of the first 20 terms of the arithmetic progression 4, 7, 10, 13, …?',
    choices: ['620', '650', '680', '600'], ans: 1,
    explain: 'S₂₀ = (20/2)[2(4) + 19(3)] = 10 × (8 + 57) = 10 × 65 = 650.',
    check: { expr: '(20 / 2) * (2*4 + 19*3)', expected: 650 }
  },
  {
    id: 'orig-q-alg-004', subject: 'quant', chapter: 'algebra', topic: 'Laws of Exponents', difficulty: 1,
    q: 'Solve for n: 2ⁿ⁺¹ = 64.',
    choices: ['4', '5', '6', '7'], ans: 1,
    explain: 'Write 64 as 2⁶. Equating exponents gives n + 1 = 6 ⇒ n = 5.',
    check: { expr: 'Math.log2(64) - 1', expected: 5 }
  },
  {
    id: 'orig-q-alg-005', subject: 'quant', chapter: 'algebra', topic: 'Logarithm Identity', difficulty: 2,
    q: 'Evaluate log₁₀(250) + log₁₀(4).',
    choices: ['2', '3', '4', '2.5'], ans: 1,
    explain: 'Use log(a) + log(b) = log(ab): log₁₀(250 × 4) = log₁₀(1,000) = 3.',
    check: { expr: 'Math.log10(250 * 4)', expected: 3 }
  },
  // --- probability ---
  {
    id: 'orig-q-prb-001', subject: 'quant', chapter: 'probability', topic: 'Complement Probability', difficulty: 1,
    q: 'A fair coin is tossed three times independently. What is the probability of obtaining at least one head?',
    choices: ['3/8', '7/8', '5/8', '3/4'], ans: 1,
    explain: 'Total outcomes = 2³ = 8. The only outcome with zero heads is TTT (1 outcome). So P(at least one head) = 1 − 1/8 = 7/8.',
    check: { expr: '1 - 1/8', expected: 0.875 }
  },
  {
    id: 'orig-q-prb-002', subject: 'quant', chapter: 'probability', topic: 'Committee Selection', difficulty: 2,
    q: 'From 5 engineers and 3 designers, how many different 3-person committees can be formed containing exactly 2 engineers and 1 designer?',
    choices: ['25', '30', '35', '40'], ans: 1,
    explain: 'Choose 2 engineers from 5: C(5,2) = 10. Choose 1 designer from 3: C(3,1) = 3. Total committees = 10 × 3 = 30.',
    check: { expr: '10 * 3', expected: 30 }
  },
  {
    id: 'orig-q-prb-003', subject: 'quant', chapter: 'probability', topic: 'Anagram Counting', difficulty: 2,
    q: 'How many distinct arrangements can be made using all the letters of the word LEVEL?',
    choices: ['20', '30', '60', '120'], ans: 1,
    explain: 'LEVEL has 5 letters with L repeated twice and E repeated twice. Distinct arrangements = 5! / (2! × 2!) = 120 / 4 = 30.',
    check: { expr: '120 / (2 * 2)', expected: 30 }
  },
  {
    id: 'orig-q-prb-004', subject: 'quant', chapter: 'probability', topic: 'Without Replacement', difficulty: 2,
    q: 'A pouch holds 4 green tokens and 6 amber tokens. Two tokens are drawn one after another without replacement. What is the probability both are green?',
    choices: ['4/25', '2/15', '1/5', '3/20'], ans: 1,
    explain: 'P(1st green) = 4/10. P(2nd green | 1st green) = 3/9. Product = (4×3)/(10×9) = 12/90 = 2/15.',
    check: { expr: '(4/10) * (3/9)', expected: 2/15 }
  },
  {
    id: 'orig-q-prb-005', subject: 'quant', chapter: 'probability', topic: 'Two-Dice Sum', difficulty: 1,
    q: 'When two standard six-sided dice are rolled simultaneously, what is the probability that the sum equals 9?',
    choices: ['1/12', '1/9', '1/6', '5/36'], ans: 1,
    explain: 'Favourable pairs are (3,6), (4,5), (5,4), and (6,3) — 4 outcomes out of 36. Probability = 4/36 = 1/9.',
    check: { expr: '4 / 36', expected: 1/9 }
  },
  // --- mensuration ---
  {
    id: 'orig-q-men-001', subject: 'quant', chapter: 'mensuration', topic: 'Cylinder Volume', difficulty: 1,
    q: 'A cylindrical rainwater drum has radius 7 cm and height 20 cm. Taking π = 22/7, what is its volume in cubic centimetres?',
    choices: ['2,880 cm³', '3,080 cm³', '3,160 cm³', '2,940 cm³'], ans: 1,
    explain: 'V = πr²h = (22/7) × 7² × 20 = 22 × 7 × 20 = 3,080 cm³.',
    check: { expr: '(22/7) * 49 * 20', expected: 3080 }
  },
  {
    id: 'orig-q-men-002', subject: 'quant', chapter: 'mensuration', topic: 'Cube Surface Scaling', difficulty: 2,
    q: 'If every edge of a solid metal cube is increased by 20%, by what percentage does its total surface area increase?',
    choices: ['40%', '44%', '48%', '72.8%'], ans: 1,
    explain: 'Surface area scales with edge²: 1.20² = 1.44, which is a 44% increase. (72.8% is the increase in volume, not area.)',
    check: { expr: '(1.2 ** 2 - 1) * 100', expected: 44 }
  },
  {
    id: 'orig-q-men-003', subject: 'quant', chapter: 'mensuration', topic: 'Rhombus Area', difficulty: 2,
    q: 'A kite-shaped courtyard tile is a rhombus whose diagonals measure 14 cm and 18 cm. What is its area?',
    choices: ['112 cm²', '126 cm²', '144 cm²', '252 cm²'], ans: 1,
    explain: 'Area of a rhombus = (d₁ × d₂) / 2 = (14 × 18) / 2 = 126 cm².',
    check: { expr: '(14 * 18) / 2', expected: 126 }
  },
  {
    id: 'orig-q-men-004', subject: 'quant', chapter: 'mensuration', topic: 'Cone vs Cylinder', difficulty: 2,
    q: 'A solid sphere of radius 3 cm is melted down to cast small identical spheres of radius 1 cm. Assuming zero wastage, how many small spheres are formed?',
    choices: ['9', '27', '18', '12'], ans: 1,
    explain: 'Volume scales as radius³. Count = (3 / 1)³ = 27 small spheres.',
    check: { expr: '(3 / 1) ** 3', expected: 27 }
  },
  // --- geometry ---
  {
    id: 'orig-q-geo-001', subject: 'quant', chapter: 'geometry', topic: 'Regular Polygon Angles', difficulty: 1,
    q: 'A craftsman frames a decorative mirror shaped like an eight-sided regular polygon. At what corner angle must adjacent wooden strips meet inside the frame?',
    choices: ['120°', '135°', '140°', '144°'], ans: 1,
    explain: 'Each exterior turn equals 360° ÷ 8 = 45°. Subtracting from a straight line gives each interior corner angle: 180° − 45° = 135°.',
    check: { expr: '180 - 360/8', expected: 135 }
  },
  {
    id: 'orig-q-geo-002', subject: 'quant', chapter: 'geometry', topic: 'Circle Tangent Length', difficulty: 2,
    q: 'From an external point P located 13 cm from the centre O of a circle of radius 5 cm, a tangent PT is drawn. What is the length of PT?',
    choices: ['10 cm', '12 cm', '11 cm', '8 cm'], ans: 1,
    explain: 'Radius OT is perpendicular to tangent PT. By Pythagoras: PT = √(13² − 5²) = √(169 − 25) = √144 = 12 cm.',
    check: { expr: 'Math.sqrt(13**2 - 5**2)', expected: 12 }
  },
  {
    id: 'orig-q-geo-003', subject: 'quant', chapter: 'geometry', topic: 'Similar Triangles Area', difficulty: 2,
    q: 'Two similar triangles have corresponding sides in the ratio 3 : 5. If the smaller triangle has area 27 cm², what is the area of the larger triangle?',
    choices: ['45 cm²', '75 cm²', '60 cm²', '81 cm²'], ans: 1,
    explain: 'For similar figures, area ratio equals the square of the side ratio: 9 : 25. Larger area = 27 × (25 / 9) = 75 cm².',
    check: { expr: '27 * (25 / 9)', expected: 75 }
  },
  {
    id: 'orig-q-geo-004', subject: 'quant', chapter: 'geometry', topic: 'Coordinate Distance', difficulty: 1,
    q: 'What is the straight-line distance between points A(2, 3) and B(8, 11) on the Cartesian plane?',
    choices: ['8 units', '10 units', '12 units', '14 units'], ans: 1,
    explain: 'Δx = 6 and Δy = 8. Distance = √(6² + 8²) = √(36 + 64) = 10 units.',
    check: { expr: 'Math.sqrt((8-2)**2 + (11-3)**2)', expected: 10 }
  },
  {
    id: 'orig-q-geo-005', subject: 'quant', chapter: 'geometry', topic: 'Inscribed Angle Theorem', difficulty: 2,
    q: 'A minor arc AB subtends an angle of 116° at the centre O of a circle. What angle does it subtend at a point C on the major arc?',
    choices: ['52°', '58°', '64°', '116°'], ans: 1,
    explain: 'An inscribed angle on the same arc is half the central angle: 116° / 2 = 58°.',
    check: { expr: '116 / 2', expected: 58 }
  },
];
