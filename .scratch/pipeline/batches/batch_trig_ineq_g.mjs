// Batch G: 50 Original High-Yield MCQs (28 Quant: Trigonometry & Heights/Distances + 22 Logic: Inequalities & Coded Inequalities)
// Hand-crafted, non-templated, strictly syllabus-relevant exam questions.
export const BATCH_TRIG_INEQ_G = [
  // =========================================================================
  // QUANTITATIVE APTITUDE — geometry (28 questions: 9 L1, 11 L2, 8 L3)
  // =========================================================================

  // --- Trigonometry: L1 (6) ---
  {
    id: 'orig-g-trig-001',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 1,
    q: 'If θ is an acute angle and sin θ = 5/13, what is the value of sec θ + tan θ?',
    choices: ['1.2', '1.5', '1.75', '2.0'],
    ans: 1,
    explain: 'From the Pythagorean triple 5-12-13, the adjacent side is √(13² − 5²) = 12. Hence cos θ = 12/13, sec θ = 13/12, and tan θ = 5/12. Adding them gives sec θ + tan θ = (13 + 5)/12 = 18/12 = 1.5.',
    check: { expr: '13/12 + 5/12', expected: 1.5 }
  },
  {
    id: 'orig-g-trig-002',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 1,
    q: 'Evaluate the exact value of 2 sin²(30°) + cos²(45°) + tan²(60°).',
    choices: ['3', '3.5', '4', '4.5'],
    ans: 2,
    explain: 'Substitute standard trigonometric values: sin(30°) = 1/2, cos(45°) = 1/√2, and tan(60°) = √3. Squaring each gives 2(1/4) + (1/2) + 3 = 0.5 + 0.5 + 3 = 4.',
    check: { expr: 'Number((2 * Math.sin(Math.PI/6)**2 + Math.cos(Math.PI/4)**2 + Math.tan(Math.PI/3)**2).toFixed(6))', expected: 4 }
  },
  {
    id: 'orig-g-trig-003',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 1,
    q: 'For an acute angle θ satisfying tan θ = 8/15, find the value of cosec θ − cot θ.',
    choices: ['0.2', '0.25', '0.4', '0.5'],
    ans: 1,
    explain: 'Using the 8-15-17 right triangle, the hypotenuse is √(8² + 15²) = 17. Therefore cosec θ = 17/8 and cot θ = 15/8. Subtracting yields (17 − 15)/8 = 2/8 = 0.25.',
    check: { expr: '17/8 - 15/8', expected: 0.25 }
  },
  {
    id: 'orig-g-trig-004',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 1,
    q: 'What is the value of sin(37°)/cos(53°) + cot(22°)/tan(68°)?',
    choices: ['0', '1', '2', '3'],
    ans: 2,
    explain: 'Use complementary-angle identities: sin(37°) = sin(90° − 53°) = cos(53°), and cot(22°) = cot(90° − 68°) = tan(68°). Each fraction simplifies to 1, so the sum is 1 + 1 = 2.',
    check: { expr: 'Number((Math.sin(37*Math.PI/180)/Math.cos(53*Math.PI/180) + (1/Math.tan(22*Math.PI/180))/Math.tan(68*Math.PI/180)).toFixed(6))', expected: 2 }
  },
  {
    id: 'orig-g-trig-005',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 1,
    q: 'If 2 cos(3θ − 15°) = √3 and 3θ − 15° is an acute angle, what is the value of θ?',
    choices: ['15°', '20°', '25°', '30°'],
    ans: 0,
    explain: 'Dividing by 2 gives cos(3θ − 15°) = √3/2. Since cos(30°) = √3/2 and the angle is acute, 3θ − 15° = 30°. Thus 3θ = 45°, so θ = 15°.',
    check: { expr: '(30 + 15) / 3', expected: 15 }
  },
  {
    id: 'orig-g-trig-006',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 1,
    q: 'For any angle θ strictly between 0° and 90°, what is the constant value of (1 − sin²θ) × sec²θ?',
    choices: ['0', '1', '2', '0.5'],
    ans: 1,
    explain: 'From the fundamental identity sin²θ + cos²θ = 1, replace 1 − sin²θ with cos²θ. Since sec²θ = 1/cos²θ, the product becomes cos²θ × (1/cos²θ) = 1.',
    check: { expr: 'Number(((1 - Math.sin(0.6)**2) / (Math.cos(0.6)**2)).toFixed(6))', expected: 1 }
  },

  // --- Trigonometry: L2 (6) ---
  {
    id: 'orig-g-trig-007',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 2,
    q: 'Calculate the value of 4 × tan(14°) × tan(36°) × tan(45°) × tan(54°) × tan(76°).',
    choices: ['1', '2', '3', '4'],
    ans: 3,
    explain: 'Pair complementary angles using tan(90° − θ) = cot θ = 1/tan θ: tan(14°) × tan(76°) = 1 and tan(36°) × tan(54°) = 1. With tan(45°) = 1, the entire product reduces to 4 × 1 × 1 × 1 = 4.',
    check: { expr: 'Number((4 * Math.tan(14*Math.PI/180) * Math.tan(36*Math.PI/180) * Math.tan(45*Math.PI/180) * Math.tan(54*Math.PI/180) * Math.tan(76*Math.PI/180)).toFixed(6))', expected: 4 }
  },
  {
    id: 'orig-g-trig-008',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 2,
    q: 'Find the sum: sin²(10°) + sin²(20°) + sin²(30°) + sin²(40°) + sin²(50°) + sin²(60°) + sin²(70°) + sin²(80°).',
    choices: ['3.5', '4', '4.5', '5'],
    ans: 1,
    explain: 'Since sin(90° − θ) = cos θ, each pair summing to 90° equals sin²θ + cos²θ = 1. The eight terms form four pairs: (10°, 80°), (20°, 70°), (30°, 60°), and (40°, 50°), giving a total sum of 4.',
    check: { expr: 'Number(([10,20,30,40,50,60,70,80].reduce((s, d) => s + Math.sin(d*Math.PI/180)**2, 0)).toFixed(6))', expected: 4 }
  },
  {
    id: 'orig-g-trig-009',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 2,
    q: 'If sec θ + tan θ = 4 for an acute angle θ, what is the exact value of sin θ?',
    choices: ['8/17', '15/17', '15/8', '4/17'],
    ans: 1,
    explain: 'Using sec²θ − tan²θ = 1, factor it as (sec θ + tan θ)(sec θ − tan θ) = 1. So sec θ − tan θ = 1/4. Adding the two equations gives 2 sec θ = 4 + 1/4 = 17/4, hence sec θ = 17/8 and cos θ = 8/17. From the 8-15-17 triple, sin θ = 15/17.',
    check: { expr: 'Number((15 / 17).toFixed(6))', expected: 0.882353 }
  },
  {
    id: 'orig-g-trig-010',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 2,
    q: 'Given that 7 sin θ + 24 cos θ = 25 for an acute angle θ, what is tan θ?',
    choices: ['7/24', '24/7', '7/25', '24/25'],
    ans: 0,
    explain: 'Recognize the Pythagorean triple 7² + 24² = 49 + 576 = 625 = 25². Dividing both sides by 25 gives (7/25) sin θ + (24/25) cos θ = 1. Comparing with sin²θ + cos²θ = 1 yields sin θ = 7/25 and cos θ = 24/25, so tan θ = sin θ/cos θ = 7/24.',
    check: { expr: 'Number((7 / 24).toFixed(6))', expected: 0.291667 }
  },
  {
    id: 'orig-g-trig-011',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 2,
    q: 'If sec(4A − 20°) = cosec(A + 10°), where 4A − 20° is an acute angle, find the value of A.',
    choices: ['12°', '15°', '18°', '20°'],
    ans: 3,
    explain: 'Because sec(α) = cosec(90° − α), the two angles must be complementary: (4A − 20°) + (A + 10°) = 90°. Simplifying gives 5A − 10° = 90°, so 5A = 100° and A = 20°. Check: sec(60°) = 2 = cosec(30°).',
    check: { expr: '(90 + 20 - 10) / 5', expected: 20 }
  },
  {
    id: 'orig-g-trig-012',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 2,
    q: 'If sin θ + cos θ = 1.4, what is the value of sin θ × cos θ?',
    choices: ['0.24', '0.32', '0.40', '0.48'],
    ans: 3,
    explain: 'Square both sides: (sin θ + cos θ)² = 1.4² = 1.96. Expanding gives sin²θ + cos²θ + 2 sin θ cos θ = 1.96. Since sin²θ + cos²θ = 1, we get 2 sin θ cos θ = 0.96, hence sin θ × cos θ = 0.48. (Valid because 1.4 < √2 ≈ 1.414.)',
    check: { expr: 'Number(((1.4**2 - 1) / 2).toFixed(4))', expected: 0.48 }
  },

  // --- Trigonometry: L3 (5) ---
  {
    id: 'orig-g-trig-013',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 3,
    q: 'If sin θ + cos θ = 6/5, find the exact decimal value of sin³θ + cos³θ.',
    choices: ['0.648', '0.792', '0.864', '0.936'],
    ans: 3,
    explain: 'First square both sides: 1 + 2 sin θ cos θ = 36/25, so sin θ cos θ = (11/25)/2 = 11/50. Use the identity sin³θ + cos³θ = (sin θ + cos θ)(sin²θ + cos²θ − sin θ cos θ) = (6/5)(1 − 11/50) = (6/5)(39/50) = 234/250 = 0.936.',
    check: { expr: 'Number(((6/5) * (1 - ((6/5)**2 - 1)/2)).toFixed(6))', expected: 0.936 }
  },
  {
    id: 'orig-g-trig-014',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 3,
    q: 'For 0° < θ < 90°, what is the minimum possible value of 9 tan²θ + 4 cot²θ?',
    choices: ['6', '8', '10', '12'],
    ans: 3,
    explain: 'Rewrite by completing the square: 9 tan²θ + 4 cot²θ = (3 tan θ − 2 cot θ)² + 2(3 tan θ)(2 cot θ). Because tan θ × cot θ = 1 and a square is never negative, the expression is at least 12. Equality holds when 3 tan θ = 2 cot θ (i.e., tan²θ = 2/3). Shortcut: AM-GM gives minimum 2√(ab) = 2√36 = 12.',
    check: { expr: '2 * Math.sqrt(9 * 4)', expected: 12 }
  },
  {
    id: 'orig-g-trig-015',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 3,
    q: 'If 3 cos θ − 4 sin θ = 2, what is the value of (3 sin θ + 4 cos θ)²?',
    choices: ['21', '23', '25', '29'],
    ans: 0,
    explain: 'Square and add both linear forms: (3 cos θ − 4 sin θ)² + (3 sin θ + 4 cos θ)² = (9 + 16)cos²θ + (16 + 9)sin²θ = 25(cos²θ + sin²θ) = 25. The cross-terms −24 sin θ cos θ and +24 sin θ cos θ cancel completely. Substituting 2² = 4 gives (3 sin θ + 4 cos θ)² = 25 − 4 = 21.',
    check: { expr: '3**2 + 4**2 - 2**2', expected: 21 }
  },
  {
    id: 'orig-g-trig-016',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 3,
    q: 'If θ is acute and sec⁴θ − tan⁴θ = 5/3, what is the value of sin²θ?',
    choices: ['1/4', '1/3', '1/2', '3/4'],
    ans: 0,
    explain: 'Factor as a difference of squares: (sec²θ − tan²θ)(sec²θ + tan²θ) = 5/3. Since sec²θ − tan²θ = 1, we get sec²θ + tan²θ = 5/3. Adding these two equations yields 2 sec²θ = 8/3, so sec²θ = 4/3 and cos²θ = 3/4. Therefore sin²θ = 1 − 3/4 = 1/4.',
    check: { expr: '1 - (1 / ((5/3 + 1) / 2))', expected: 0.25 }
  },
  {
    id: 'orig-g-trig-017',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Trigonometry',
    difficulty: 3,
    q: 'Given 2 sin θ + 15 cos²θ = 7 for an acute angle θ, what is the value of cot θ?',
    choices: ['0.6', '0.75', '1.25', '1.33'],
    ans: 1,
    explain: 'Substitute cos²θ = 1 − sin²θ: 2 sin θ + 15(1 − sin²θ) = 7, which rearranges to 15 sin²θ − 2 sin θ − 8 = 0. Factoring gives (5 sin θ − 4)(3 sin θ + 2) = 0. Since θ is acute, sin θ > 0, so sin θ = 4/5. Then cos θ = √(1 − 16/25) = 3/5, and cot θ = cos θ/sin θ = 3/4 = 0.75.',
    check: { expr: 'Number((Math.sqrt(1 - (4/5)**2) / (4/5)).toFixed(6))', expected: 0.75 }
  },

  // --- Heights and Distances: L1 (3) ---
  {
    id: 'orig-g-hd-001',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Heights and Distances',
    difficulty: 1,
    q: 'A 10 m fire ladder leans against a vertical brick wall, making a 60° angle with the level ground. How far is the foot of the ladder from the base of the wall?',
    choices: ['5 m', '5√3 m', '7.07 m', '10√3 m'],
    ans: 0,
    explain: 'The distance from the wall is the side adjacent to the 60° angle. Hence distance = hypotenuse × cos(60°) = 10 × 0.5 = 5 m.',
    check: { expr: 'Number((10 * Math.cos(Math.PI / 3)).toFixed(6))', expected: 5 }
  },
  {
    id: 'orig-g-hd-002',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Heights and Distances',
    difficulty: 1,
    q: 'A vertical bamboo pole 9 m tall casts a shadow 3√3 m long on flat ground. What is the sun’s angle of elevation?',
    choices: ['30°', '45°', '60°', '75°'],
    ans: 2,
    explain: 'If θ is the angle of elevation, then tan θ = height / shadow = 9 / (3√3) = 3/√3 = √3. Since tan(60°) = √3, the sun’s angle of elevation is 60°.',
    check: { expr: 'Number((Math.atan(9 / (3 * Math.sqrt(3))) * 180 / Math.PI).toFixed(4))', expected: 60 }
  },
  {
    id: 'orig-g-hd-003',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Heights and Distances',
    difficulty: 1,
    q: 'A child flies a kite on a taut 48 m string inclined at 30° to the horizontal. Ignoring string sag and the child’s height, how high is the kite above the ground?',
    choices: ['24 m', '24√3 m', '36 m', '48 m'],
    ans: 0,
    explain: 'Height is opposite to the 30° angle while the string is the hypotenuse. Therefore height = 48 × sin(30°) = 48 × 0.5 = 24 m.',
    check: { expr: 'Number((48 * Math.sin(Math.PI / 6)).toFixed(6))', expected: 24 }
  },

  // --- Heights and Distances: L2 (5) ---
  {
    id: 'orig-g-hd-004',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Heights and Distances',
    difficulty: 2,
    q: 'A 1.8 m tall surveyor stands 20 m from the base of a stadium floodlight tower on flat ground and observes the top at an angle of elevation of 45°. What is the total height of the tower?',
    choices: ['18.2 m', '20.0 m', '21.8 m', '23.6 m'],
    ans: 2,
    explain: 'The height of the tower above eye level is 20 × tan(45°) = 20 × 1 = 20 m. Adding the surveyor’s eye height of 1.8 m gives a total height of 21.8 m. Trap: forgetting to add eye height gives 20.0 m.',
    check: { expr: '20 * Math.tan(Math.PI / 4) + 1.8', expected: 21.8 }
  },
  {
    id: 'orig-g-hd-005',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Heights and Distances',
    difficulty: 2,
    q: 'A storm snaps a vertical palm tree cleanly so its top bends without detaching and touches the ground 12 m from the trunk at an angle of 30° with the ground. What was the original height of the tree?',
    choices: ['12 m', '12√3 m', '18 m', '24 m'],
    ans: 1,
    explain: 'The standing trunk is 12 × tan(30°) = 12/√3 = 4√3 m. The bent upper portion forms the hypotenuse, of length 12 / cos(30°) = 12 / (√3/2) = 24/√3 = 8√3 m. Adding both parts gives original height = 4√3 + 8√3 = 12√3 m (≈ 20.78 m).',
    check: { expr: 'Number((12 * Math.tan(Math.PI/6) + 12 / Math.cos(Math.PI/6)).toFixed(4))', expected: 20.7846 }
  },
  {
    id: 'orig-g-hd-006',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Heights and Distances',
    difficulty: 2,
    q: 'As the sun’s angle of elevation rises from 30° to 60°, the shadow of a vertical heritage pillar shortens by 30 m. What is the height of the pillar?',
    choices: ['15 m', '15√3 m', '30 m', '30√3 m'],
    ans: 1,
    explain: 'Let the pillar height be h. At 30°, shadow length is h cot(30°) = h√3. At 60°, shadow length is h cot(60°) = h/√3. The shortening is h(√3 − 1/√3) = h(2/√3) = 30. Hence h = 15√3 m (≈ 25.98 m).',
    check: { expr: 'Number((30 / (1/Math.tan(Math.PI/6) - 1/Math.tan(Math.PI/3))).toFixed(4))', expected: 25.9808 }
  },
  {
    id: 'orig-g-hd-007',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Heights and Distances',
    difficulty: 2,
    q: 'From the deck of an 18 m high railway overbridge, the angles of depression to two opposite banks of a straight canal (in the same vertical plane) are 45° and 30°. Taking √3 ≈ 1.732, what is the width of the canal?',
    choices: ['17.32 m', '24.00 m', '31.18 m', '49.18 m'],
    ans: 3,
    explain: 'By alternate interior angles, the horizontal distances from the bridge foot to the two banks are 18/tan(45°) = 18 m and 18/tan(30°) = 18√3 ≈ 31.176 m. Since the banks lie on opposite sides, the total width is 18 + 31.176 ≈ 49.18 m.',
    check: { expr: 'Number((18 * (1 + Math.sqrt(3))).toFixed(2))', expected: 49.18 }
  },
  {
    id: 'orig-g-hd-008',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Heights and Distances',
    difficulty: 2,
    q: 'From an apartment window 15 m above the street, the angle of elevation to the top of a nearby clock tower is 30°, and the angle of depression to its base is 45°. Taking √3 ≈ 1.732, what is the height of the clock tower?',
    choices: ['20.66 m', '23.66 m', '25.98 m', '40.98 m'],
    ans: 1,
    explain: 'The 45° depression to the base gives the horizontal distance to the tower as 15/tan(45°) = 15 m. From the window level, the remaining tower height above 15 m is 15 × tan(30°) = 15/√3 = 5√3 ≈ 8.66 m. Total height = 15 + 8.66 = 23.66 m.',
    check: { expr: 'Number((15 + 15 * Math.tan(Math.PI / 6)).toFixed(2))', expected: 23.66 }
  },

  // --- Heights and Distances: L3 (3) ---
  {
    id: 'orig-g-hd-009',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Heights and Distances',
    difficulty: 3,
    q: 'A coastal cliff rises 60√3 m vertically above sea level. A watchman on top sees a speedboat moving directly toward the cliff base; its angle of depression changes from 30° to 60° in 24 seconds. What is the boat’s uniform speed?',
    choices: ['2 m/s', '3 m/s', '4 m/s', '5 m/s'],
    ans: 3,
    explain: 'Initial distance from the cliff base = 60√3 × cot(30°) = 60√3 × √3 = 180 m. Final distance = 60√3 × cot(60°) = 60√3 / √3 = 60 m. The boat covers 180 − 60 = 120 m in 24 s, so its speed is 120/24 = 5 m/s.',
    check: { expr: 'Number(((60 * Math.sqrt(3) * (Math.sqrt(3) - 1/Math.sqrt(3))) / 24).toFixed(4))', expected: 5 }
  },
  {
    id: 'orig-g-hd-010',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Heights and Distances',
    difficulty: 3,
    q: 'A 14 m tall antenna mast stands vertically on a flat terrace. From a street corner on level ground, the angle of elevation to the terrace edge is 45° and to the top of the mast is 60°. Using √3 ≈ 1.732, what is the height of the terrace?',
    choices: ['12.00 m', '14.00 m', '17.32 m', '19.12 m'],
    ans: 3,
    explain: 'Let h be the terrace height and d the horizontal distance. From the 45° elevation, d = h. From the 60° elevation, (h + 14)/d = √3, so h + 14 = h√3. Thus h(√3 − 1) = 14. Rationalizing gives h = 14(√3 + 1)/(3 − 1) = 7(√3 + 1) ≈ 7 × 2.732 = 19.12 m.',
    check: { expr: 'Number((14 / (Math.sqrt(3) - 1)).toFixed(2))', expected: 19.12 }
  },
  {
    id: 'orig-g-hd-011',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Heights and Distances',
    difficulty: 3,
    q: 'A passenger jet flies horizontally at a constant altitude of 1,500√3 m. At one instant its angle of elevation from a ground radar station is 60°. After 15 seconds, the angle of elevation becomes 30°. What is the jet’s speed in km/h?',
    choices: ['480 km/h', '540 km/h', '648 km/h', '720 km/h'],
    ans: 3,
    explain: 'At 60°, horizontal distance = 1500√3 / √3 = 1,500 m. At 30°, horizontal distance = 1500√3 × √3 = 4,500 m. Distance travelled in 15 s is 4,500 − 1,500 = 3,000 m, giving 200 m/s. Converting to km/h: 200 × 18/5 = 720 km/h.',
    check: { expr: 'Number((((1500 * Math.sqrt(3) * (Math.sqrt(3) - 1/Math.sqrt(3))) / 15) * 3.6).toFixed(4))', expected: 720 }
  },

  // =========================================================================
  // LOGICAL REASONING — deduction (22 questions: 6 L1, 10 L2, 6 L3)
  // =========================================================================

  // --- Inequalities: L1 (3) ---
  {
    id: 'orig-g-ineq-001',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Inequalities',
    difficulty: 1,
    q: 'Statement: P > Q ≥ R = S > T. Conclusions: (I) P > S. (II) Q > T. Which conclusion(s) definitely follow?',
    choices: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 2,
    explain: 'For (I), the path P > Q ≥ R = S contains a strict “>” with all signs pointing right, so P > S definitely holds. For (II), the path Q ≥ R = S > T contains a strict “>” with consistent direction, so Q > T also definitely holds.'
  },
  {
    id: 'orig-g-ineq-002',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Inequalities',
    difficulty: 1,
    q: 'Statement: K ≤ L < M > N ≥ O. Conclusions: (I) K < O. (II) L > N. Which conclusion(s) definitely follow?',
    choices: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 3,
    explain: 'Between K and O the chain reverses direction at M (K ≤ L < M > N ≥ O), so no definite order connects K and O (counterexample: K = 1, L = 2, M = 10, N = 1, O = 1 makes K = O). Similarly, L < M > N reverses at M (counterexample: L = 2, M = 10, N = 5 gives L < N). Neither conclusion follows.'
  },
  {
    id: 'orig-g-ineq-003',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Inequalities',
    difficulty: 1,
    q: 'Statement: W ≥ X = Y ≥ Z. Conclusions: (I) W > Z. (II) W ≥ Z. Which conclusion(s) definitely follow?',
    choices: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 1,
    explain: 'Every inequality from W to Z is non-strict (≥ or =). All four variables could be equal (W = X = Y = Z = 5), which disproves the strict claim W > Z (I). However, W ≥ Z (II) holds in every possible assignment.'
  },

  // --- Inequalities: L2 (4) ---
  {
    id: 'orig-g-ineq-004',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Inequalities',
    difficulty: 2,
    q: 'Statement: A ≥ B = C ≥ D < E. Conclusions: (I) A > D. (II) A = D. Which of the following is valid?',
    choices: ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither I nor II follows'],
    ans: 2,
    explain: 'Combining the chain from A to D gives A ≥ D. Individually, neither A > D nor A = D is certain (A = 6, B = C = D = 4 satisfies I; A = B = C = D = 4 satisfies II). Because A ≥ D forces strictly one of A > D or A = D, either I or II must follow.'
  },
  {
    id: 'orig-g-ineq-005',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Inequalities',
    difficulty: 2,
    q: 'Statements: H < J ≤ K = L; M > L ≥ N. Conclusions: (I) M > H. (II) K ≥ N. Which conclusion(s) definitely follow?',
    choices: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 2,
    explain: 'Link the two statements through L: H < J ≤ K = L < M and K = L ≥ N. Since M > L = K ≥ J > H contains strict signs pointing in the same direction, M > H (I) is true. Likewise, K = L ≥ N proves K ≥ N (II). Both follow.'
  },
  {
    id: 'orig-g-ineq-006',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Inequalities',
    difficulty: 2,
    q: 'Statement: R < S > T = U ≤ V. Conclusions: (I) R > V. (II) R < V. Which of the following holds?',
    choices: ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither I nor II follows'],
    ans: 3,
    explain: 'Trap warning: opposing signs between R and V mean R < V, R = V, and R > V are all possible. For instance, R = 3, S = 10, T = U = V = 3 makes R = V, falsifying both I and II simultaneously. Because equality is missing from the pair, this is NOT an either-or pair; neither follows.'
  },
  {
    id: 'orig-g-ineq-007',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Inequalities',
    difficulty: 2,
    q: 'Which single symbol should replace “?” in the chain P ≥ Q ? R = S ≥ T so that the conclusion P > T is definitely true?',
    choices: ['=', '≥', '<', '>'],
    ans: 3,
    explain: 'For P > T to be guaranteed, at least one strict “>” must appear along the chain while keeping every other symbol pointing in the same direction (≥, >, or =). With “=” or “≥”, all variables could be equal (P = T). With “<”, the chain reverses. Only “>” forces P ≥ Q > R = S ≥ T, guaranteeing P > T.'
  },

  // --- Inequalities: L3 (3) ---
  {
    id: 'orig-g-ineq-008',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Inequalities',
    difficulty: 3,
    q: 'Statements: B > C ≥ D; E < C ≤ F; G > F. Conclusions: (I) B ≥ G. (II) B < G. Which of the following is definitely true?',
    choices: ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither I nor II follows'],
    ans: 2,
    explain: 'Connecting B and G via C and F yields B > C ≤ F < G. Because the signs oppose at C, no definite relation links B and G: B > G, B = G, and B < G are all possible individually. However, conclusions (I) B ≥ G (covering > and =) and (II) B < G (covering <) are mutually exclusive and exhaust all three cases. Therefore, either I or II follows.'
  },
  {
    id: 'orig-g-ineq-009',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Inequalities',
    difficulty: 3,
    q: 'Statements: P ≥ Q > R = S; T ≤ R < U; V = Q. Which of the following conclusions is DEFINITELY FALSE?',
    choices: ['P ≤ S', 'U > P', 'T = S', 'V > U'],
    ans: 0,
    explain: 'From P ≥ Q > R = S, we know P > S is definitely true, which makes its negation P ≤ S definitely false in every valid assignment. The other three remain possible: choosing P = 10, Q = V = 9, R = S = T = 5, U = 12 makes U > P and T = S true, while setting U = 6 makes V > U true.'
  },
  {
    id: 'orig-g-ineq-010',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Inequalities',
    difficulty: 3,
    q: 'Statements: M < N ≤ O = P; Q ≥ O > R; S = R ≥ T. Conclusions: (I) Q > T. (II) M < Q. (III) N ≥ S. Which conclusion(s) definitely follow?',
    choices: ['Only I and II follow', 'Only II and III follow', 'Only I and III follow', 'All I, II, and III follow'],
    ans: 0,
    explain: 'Test each path: (I) Q ≥ O > R ≥ T proves Q > T (true). (II) M < N ≤ O ≤ Q proves M < Q (true). (III) N ≤ O > R = S has opposing signs at O (counterexample: N = 4, O = 10, R = S = 9 gives N < S), so III is not definite. Only I and II follow.'
  },

  // --- Coded Inequalities: L1 (3) ---
  {
    id: 'orig-g-cineq-001',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Coded Inequalities',
    difficulty: 1,
    q: 'Code: A @ B means A > B; A # B means A ≥ B; A $ B means A = B; A % B means A ≤ B; A * B means A < B. Statement: M @ N # O $ P. Conclusions: (I) M @ P. (II) N # P.',
    choices: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 2,
    explain: 'Decoding the statement yields M > N ≥ O = P. Conclusion (I) asks if M > P: true, because the chain goes M > N ≥ P with a strict “>”. Conclusion (II) asks if N ≥ P: true, because N ≥ O = P. Both I and II follow.'
  },
  {
    id: 'orig-g-cineq-002',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Coded Inequalities',
    difficulty: 1,
    q: 'Code: A @ B means A > B; A # B means A ≥ B; A $ B means A = B; A % B means A ≤ B; A * B means A < B. Statement: D % E * F # G. Conclusions: (I) D * F. (II) E # G.',
    choices: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 0,
    explain: 'Decode to D ≤ E < F ≥ G. Conclusion (I) checks D < F: true, since D ≤ E < F has a strict “<”. Conclusion (II) checks E ≥ G: uncertain, because E < F ≥ G reverses at F (e.g., E = 2, F = 10, G = 8 makes E < G). Only I follows.'
  },
  {
    id: 'orig-g-cineq-003',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Coded Inequalities',
    difficulty: 1,
    q: 'Code: A @ B means A > B; A # B means A ≥ B; A $ B means A = B; A % B means A ≤ B; A * B means A < B. Statement: X * Y $ Z % W @ V. Conclusions: (I) X @ V. (II) Y $ W.',
    choices: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 3,
    explain: 'Decode to X < Y = Z ≤ W > V. Conclusion (I) asks X > V: uncertain, since the chain flips at W (X = 1, Y = Z = 2, W = 5, V = 4 makes X < V). Conclusion (II) asks Y = W: uncertain, because Z ≤ W allows Y < W (Y = Z = 2, W = 5). Neither follows.'
  },

  // --- Coded Inequalities: L2 (6) ---
  {
    id: 'orig-g-cineq-004',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Coded Inequalities',
    difficulty: 2,
    q: 'Code: © means ≥, δ means >, ★ means =, Δ means ≤, ⊗ means <. Statements: A © B ★ C; C © D ⊗ E. Conclusions: (I) A δ D. (II) A ★ D.',
    choices: ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither I nor II follows'],
    ans: 2,
    explain: 'Decode to A ≥ B = C and C ≥ D < E. Combining from A to D yields A ≥ B = C ≥ D, which simplifies to A ≥ D. Neither A > D (I) nor A = D (II) holds alone, but together they exhaust A ≥ D. Therefore, either I or II follows.'
  },
  {
    id: 'orig-g-cineq-005',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Coded Inequalities',
    difficulty: 2,
    q: 'Code: © means ≥, δ means >, ★ means =, Δ means ≤, ⊗ means <. Statements: L Δ M ⊗ N; P δ N ★ Q. Conclusions: (I) P δ L. (II) M ⊗ Q.',
    choices: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 2,
    explain: 'Decode to L ≤ M < N and P > N = Q. Joining through N produces L ≤ M < N = Q < P. For (I), P > L is true (chain has strict “>”). For (II), M < Q is true (M < N = Q). Both conclusions definitely follow.'
  },
  {
    id: 'orig-g-cineq-006',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Coded Inequalities',
    difficulty: 2,
    q: 'Code: © means ≥, δ means >, ★ means =, Δ means ≤, ⊗ means <. Statements: H δ J Δ K; K Δ L ★ M. Conclusions: (I) H ⊗ M. (II) H © M.',
    choices: ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither I nor II follows'],
    ans: 2,
    explain: 'Decode to H > J ≤ K ≤ L = M, linking H and M as H > J ≤ M. Opposing signs leave all three orders (<, =, >) possible between H and M. Conclusion (I) tests H < M and conclusion (II) tests H ≥ M. Together they form a complementary pair covering every possible real-number relation, so either I or II follows.'
  },
  {
    id: 'orig-g-cineq-007',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Coded Inequalities',
    difficulty: 2,
    q: 'In this coded system, + means <, − means ≤, × means >, ÷ means ≥, and = retains equality. Statements: A ÷ B = C × D; E + D − F. Conclusions: (I) A × E. (II) C × F.',
    choices: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 0,
    explain: 'Translate carefully without reading them as arithmetic: A ≥ B = C > D and E < D ≤ F. For (I), A ≥ B = C > D > E gives A > E (true). For (II), C > D ≤ F reverses direction at D (counterexample: C = 5, D = 4, F = 8 makes C < F), so II fails. Only I follows.'
  },
  {
    id: 'orig-g-cineq-008',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Coded Inequalities',
    difficulty: 2,
    q: 'Code: + means <, − means ≤, × means >, ÷ means ≥, = means =. Statements: R − S + T = U; V ÷ U × W. Conclusions: (I) V × R. (II) W + S.',
    choices: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 0,
    explain: 'Translate to R ≤ S < T = U and V ≥ U > W. For (I), V ≥ U = T > S ≥ R proves V > R (true). For (II), S < T = U > W reverses at U (counterexample: S = 2, T = U = 10, W = 9 gives W > S), so II is uncertain. Only I follows.'
  },
  {
    id: 'orig-g-cineq-009',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Coded Inequalities',
    difficulty: 2,
    q: 'Code: + means <, − means ≤, × means >, ÷ means ≥, = means =. Statements: P × Q − R; S ÷ R = T. Conclusions: (I) P = S. (II) Q − T.',
    choices: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'],
    ans: 1,
    explain: 'Translate to P > Q ≤ R and S ≥ R = T. Conclusion (I) checks P = S: uncertain because P > Q ≤ R ≤ S reverses at Q (P = 10, Q = 1, R = S = 2 gives P > S). Conclusion (II) checks Q ≤ T: true, since Q ≤ R = T. Only II follows.'
  },

  // --- Coded Inequalities: L3 (3) ---
  {
    id: 'orig-g-cineq-010',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Coded Inequalities',
    difficulty: 3,
    q: 'Decode these five order tags: U ^ V indicates U cannot exceed V; U & V indicates U strictly beats V; U ! V indicates U is at least V; U ~ V indicates U stays below V; and U § V indicates U matches V exactly. Given J ! K & L; M ^ L § N; K ~ P — which statement MUST be false?',
    choices: ['J ^ N', 'P & J', 'M § L', 'N ~ P'],
    ans: 0,
    explain: 'Translate each tag first: ^ (≤), & (>), ! (≥), ~ (<), § (=). The premises read J ≥ K > L, M ≤ L = N, and K < P. Combining J ≥ K > L = N forces J > N, which directly contradicts J ^ N (J ≤ N). Thus J ^ N must be false. Meanwhile N ~ P (N < P) holds necessarily, and both P & J and M § L remain possible.'
  },
  {
    id: 'orig-g-cineq-011',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Coded Inequalities',
    difficulty: 3,
    q: 'Using the same code (^ is ≤, & is >, ! is ≥, ~ is <, § is =), evaluate Statements: A & B § C; D ! C ^ E; F ~ D. Conclusions: (I) A & F. (II) A ^ F. (III) B ^ E.',
    choices: ['Only III follows', 'Only I and III follow', 'Either I or II follows, and III definitely follows', 'All I, II, and III follow'],
    ans: 2,
    explain: 'Decode to A > B = C, D ≥ C ≤ E, and F < D. For (III), B = C ≤ E proves B ≤ E (B ^ E) is definitely true. Between A and F, the path A > C ≤ D > F reverses direction twice, so A > F, A = F, and A < F are each individually possible. Because (I) A > F and (II) A ≤ F are mutually exclusive and exhaustive, either I or II follows alongside III.'
  },
  {
    id: 'orig-g-cineq-012',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Coded Inequalities',
    difficulty: 3,
    q: 'Using the code (^ is ≤, & is >, ! is ≥, ~ is <, § is =), consider Statements: W ! X; X ? Y; Y § Z; Z & T. Which coded symbol(s) in place of “?” guarantee that W & T (W > T) is definitely true, while W & Y (W > Y) is NOT definitely true?',
    choices: ['Only §', 'Only !', 'Only &', 'Either § or !'],
    ans: 3,
    explain: 'Decode the fixed links: W ≥ X, Y = Z, and Z > T. Testing all five symbols for ?: (1) § (=) gives W ≥ X = Y = Z > T, so W > T holds, while W = X = Y shows W > Y is not guaranteed. (2) ! (≥) gives W ≥ X ≥ Y = Z > T, so W > T holds, while W = X = Y again disproves a guaranteed W > Y. (3) & (>) guarantees W > Y too, failing the second condition. (4) ^ (≤) and (5) ~ (<) break the direction so W > T fails. Thus either § or ! satisfies both conditions.'
  }
];
