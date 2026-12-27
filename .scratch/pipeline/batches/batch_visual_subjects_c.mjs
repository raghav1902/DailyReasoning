// Batch Visual/DI & Subject Knowledge C: 60 original hand-crafted MCQs
// Chapters: spatial-mirror (12), data-interpretation (12), prep-computing (12), prep-accounts (12), prep-geography (12)
export const BATCH_VISUAL_SUBJECTS_C = [
  // --- spatial-mirror (12) ---
  {
    id: 'orig-vsc-sm-001',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Painted Cuboid Single Face',
    difficulty: 2,
    q: 'A solid wooden cuboid measuring 4 cm × 5 cm × 6 cm is painted teal on all six outer faces and sliced evenly into 120 unit cubes (1 cm³ each). How many unit cubes carry paint on exactly one face?',
    choices: ['48', '52', '56', '60'],
    ans: 1,
    explain: 'Single-face painted cubes sit inside each face away from the edges. Pairing opposite faces gives 2 × [(4 − 2)(5 − 2) + (5 − 2)(6 − 2) + (4 − 2)(6 − 2)] = 2 × (6 + 12 + 8) = 52.',
    check: { expr: '2 * ((4 - 2) * (5 - 2) + (5 - 2) * (6 - 2) + (4 - 2) * (6 - 2))', expected: 52 }
  },
  {
    id: 'orig-vsc-sm-002',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Painted Cuboid Unpainted Core',
    difficulty: 1,
    q: 'A rectangular foam block of size 3 × 4 × 5 is spray-painted orange on every outer face and cut into 60 identical unit cubes. How many unit cubes have zero painted faces?',
    choices: ['6', '8', '12', '4'],
    ans: 0,
    explain: 'Strip away the outer layer on all sides to expose the unpainted inner cuboid: (3 − 2) × (4 − 2) × (5 − 2) = 1 × 2 × 3 = 6 cubes.',
    check: { expr: '(3 - 2) * (4 - 2) * (5 - 2)', expected: 6 }
  },
  {
    id: 'orig-vsc-sm-003',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Multi-Color Opposite Faces Cube',
    difficulty: 3,
    q: 'A 5 × 5 × 5 cube is painted Red on its left and right faces, Blue on its front and back faces, and Yellow on its top and bottom faces. After slicing into 125 unit cubes, how many cubes have Red and Blue paint ONLY (no Yellow)?',
    choices: ['8', '16', '12', '20'],
    ans: 2,
    explain: 'Red and Blue faces meet along the 4 vertical edges. Each vertical edge contains 5 unit cubes, of which the top and bottom corners also touch Yellow, leaving (5 − 2) = 3 cubes per edge. Across 4 edges, 4 × 3 = 12 cubes show only Red and Blue.',
    check: { expr: '4 * (5 - 2)', expected: 12 }
  },
  {
    id: 'orig-vsc-sm-004',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Multi-Color Face Exclusion',
    difficulty: 3,
    q: 'A 4 × 4 × 4 display cube is painted Green on its top and bottom faces, Black on its front and back faces, and White on its left and right faces. After cutting it into 64 unit cubes, how many cubes have at least one Green face and NO Black face?',
    choices: ['24', '20', '12', '16'],
    ans: 3,
    explain: 'Each Green face is a 4 × 4 grid. Two opposite border rows (front and back) touch a Black face, leaving 4 × (4 − 2) = 8 valid cubes per Green face. Over both top and bottom Green faces, 2 × 8 = 16 cubes qualify (those touching White on the left or right still count).',
    check: { expr: '2 * 4 * (4 - 2)', expected: 16 }
  },
  {
    id: 'orig-vsc-sm-005',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Minimum Cuts for Unequal Pieces',
    difficulty: 3,
    q: 'Without rearranging pieces between cuts, what is the minimum number of straight plane cuts needed to divide a solid cube of cheese into at least 14 pieces of any shape or size?',
    choices: ['3', '4', '5', '6'],
    ans: 1,
    explain: 'The maximum number of (not necessarily equal) 3D regions formed by k straight planes is the cake number (k³ + 5k + 6) / 6. For k = 3 planes, at most 8 pieces are possible; for k = 4 planes, up to (64 + 20 + 6) / 6 = 15 pieces can be produced. Thus 4 cuts suffice.',
    check: { expr: '(4 ** 3 + 5 * 4 + 6) / 6', expected: 15 }
  },
  {
    id: 'orig-vsc-sm-006',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Unfolded Cross Net Opposite',
    difficulty: 1,
    q: 'A cross-shaped unfolded cube net has a vertical strip of four squares labelled A, B, C, D from top to bottom. Square E attaches directly to the left of B, and square F attaches directly to the right of B. When folded into a cube, which face lies opposite to B?',
    choices: ['A', 'C', 'D', 'E'],
    ans: 2,
    explain: 'Along any straight strip of four squares in a cube net, alternating squares fold into opposite faces. Skipping one square from B along A–B–C–D lands directly on D (while A↔C and E↔F).',
  },
  {
    id: 'orig-vsc-sm-007',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Staggered Dice Net Opposite',
    difficulty: 2,
    q: 'A staircase-shaped unfolded cube net occupies three rows and four columns: Row 1 has 1 and 2 (columns 1–2); Row 2 has 3 and 4 (columns 2–3); Row 3 has 5 and 6 (columns 3–4). When folded into a closed cube, which face lies opposite to face 2?',
    choices: ['5', '4', '6', '3'],
    ans: 0,
    explain: 'Keep 2 flat on the bottom: 1 folds up to the left wall, and 3 folds up to the front wall. Moving east from 3 puts 4 on the right wall (opposite 1). Going south from 4 wraps 5 onto the top wall (opposite 2), and going east from 5 places 6 on the back wall (opposite 3).',
  },
  {
    id: 'orig-vsc-sm-008',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Rotation and Mirror Composition',
    difficulty: 2,
    q: 'A card shows a vertical arrow pointing North with a small blue dot drawn just to its East (right) side. You rotate the card 90° clockwise, reflect the result across a vertical mirror line (left ↔ right), and then rotate it 90° counterclockwise. In the final image, which way does the arrow point and on which compass side of the arrow is the dot?',
    choices: [
      'North; dot on the West side',
      'South; dot on the West side',
      'West; dot on the North side',
      'South; dot on the East side'
    ],
    ans: 3,
    explain: 'Track arrow and dot vectors from (0,1) and (1,0). After 90° CW: arrow (1,0) East, dot (0,−1) South. After vertical mirror (x → −x): arrow (−1,0) West, dot (0,−1) South. After 90° CCW (−y, x): arrow (0,−1) South, dot (1,0) East.',
  },
  {
    id: 'orig-vsc-sm-009',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Multi-Step Compass Bearing',
    difficulty: 1,
    q: 'A rooftop weather vane points South-East (135° clockwise from North). A gust spins it 225° clockwise, then 135° counterclockwise, and finally 180° clockwise. Which direction does it point afterward?',
    choices: ['South-West', 'North-East', 'North-West', 'East'],
    ans: 1,
    explain: 'Sum the signed rotations from North: 135° + 225° − 135° + 180° = 405°. Taking modulo 360° leaves 45°, which is due North-East.',
    check: { expr: '(135 + 225 - 135 + 180) % 360', expected: 45 }
  },
  {
    id: 'orig-vsc-sm-010',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Vertical Mirror Alphabet Count',
    difficulty: 1,
    q: 'Printed in plain symmetric sans-serif block capitals, how many of the 26 uppercase English letters (A–Z) appear identical when reflected in a vertical plane mirror?',
    choices: ['11', '9', '10', '12'],
    ans: 0,
    explain: 'Letters with left-right vertical symmetry are A, H, I, M, O, T, U, V, W, X, and Y. Counting them yields 11 mirror-invariant capitals.',
  },
  {
    id: 'orig-vsc-sm-011',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Water Image Symmetric Letters',
    difficulty: 2,
    q: 'Ten uppercase letters—A, C, D, H, M, O, T, V, W, X—are drawn in plain top-bottom symmetric block capitals. How many of these letters stay visually unchanged in a horizontal (water) mirror reflection?',
    choices: ['4', '6', '5', '7'],
    ans: 2,
    explain: 'Horizontal reflection flips top to bottom, preserving C, D, H, O, and X. Meanwhile A, T, and V flip upside down, and M and W swap into each other. Exactly 5 letters stay unchanged.',
  },
  {
    id: 'orig-vsc-sm-012',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Point Symmetry Double Reflection',
    difficulty: 3,
    q: 'Consider the nine block capitals H, I, M, N, O, S, W, X, Z. How many remain identical after being reflected first across a vertical mirror and then across a horizontal (water) mirror?',
    choices: ['5', '6', '8', '7'],
    ans: 3,
    explain: 'Applying a vertical reflection followed by a horizontal reflection equals a 180° rotation (point symmetry). H, I, N, O, S, X, and Z map back onto themselves under 180° rotation, while M turns into W and W into M. That leaves 7 unchanged letters.',
  },

  // --- data-interpretation (12) ---
  {
    id: 'orig-vsc-di-001',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'EV Charging Mix Percentage',
    difficulty: 1,
    table: {
      headers: ['Region', 'Level 2 AC', 'DC Fast', 'Avg Daily Sessions'],
      rows: [
        ['North', '140', '60', '520'],
        ['South', '180', '120', '900'],
        ['East', '90', '30', '300'],
        ['West', '150', '90', '780']
      ]
    },
    q: 'Using the EV charging station table above, what percentage of all charging stations in the South region are DC Fast chargers?',
    choices: ['35%', '40%', '45%', '60%'],
    ans: 1,
    explain: 'South has 180 + 120 = 300 total stations, of which 120 are DC Fast. The DC Fast share is (120 / 300) × 100 = 40%.',
    check: { expr: '(120 / (180 + 120)) * 100', expected: 40 }
  },
  {
    id: 'orig-vsc-di-002',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'EV Charger Utilization Rate',
    difficulty: 2,
    table: {
      headers: ['Region', 'Level 2 AC', 'DC Fast', 'Avg Daily Sessions'],
      rows: [
        ['North', '140', '60', '520'],
        ['South', '180', '120', '900'],
        ['East', '90', '30', '300'],
        ['West', '150', '90', '780']
      ]
    },
    q: 'Which region handles the highest average daily charging sessions per total station (AC + DC combined), and what is that rate?',
    choices: ['West (3.25)', 'South (3.00)', 'North (2.60)', 'East (2.50)'],
    ans: 0,
    explain: 'Compute sessions divided by total stations for each region: North = 520 / 200 = 2.60; South = 900 / 300 = 3.00; East = 300 / 120 = 2.50; West = 780 / 240 = 3.25. West leads at 3.25 sessions per station.',
    check: { expr: '780 / (150 + 90)', expected: 3.25 }
  },
  {
    id: 'orig-vsc-di-003',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Publishing Format Growth Rate',
    difficulty: 1,
    table: {
      headers: ['Year', 'Print (₹ lakh)', 'E-books (₹ lakh)', 'Audiobooks (₹ lakh)'],
      rows: [
        ['2022', '320', '80', '40'],
        ['2023', '300', '110', '70'],
        ['2024', '280', '140', '100'],
        ['2025', '260', '170', '130']
      ]
    },
    q: 'Based on the book publishing revenue table above, what is the percentage growth in Audiobook revenue from 2022 to 2025?',
    choices: ['180%', '200%', '225%', '325%'],
    ans: 2,
    explain: 'Audiobook revenue rose from ₹40 lakh to ₹130 lakh, an absolute gain of ₹90 lakh. Growth percentage = (90 / 40) × 100 = 225%.',
    check: { expr: '((130 - 40) / 40) * 100', expected: 225 }
  },
  {
    id: 'orig-vsc-di-004',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Digital Publishing Revenue Share',
    difficulty: 2,
    table: {
      headers: ['Year', 'Print (₹ lakh)', 'E-books (₹ lakh)', 'Audiobooks (₹ lakh)'],
      rows: [
        ['2022', '320', '80', '40'],
        ['2023', '300', '110', '70'],
        ['2024', '280', '140', '100'],
        ['2025', '260', '170', '130']
      ]
    },
    q: 'Across all four years combined (2022–2025), what percentage of total publishing revenue came from digital formats (E-books and Audiobooks together)?',
    choices: ['38%', '40%', '45%', '42%'],
    ans: 3,
    explain: 'Total E-books = 80 + 110 + 140 + 170 = 500. Total Audiobooks = 40 + 70 + 100 + 130 = 340. Combined digital = 840. Annual totals are 440 + 480 + 520 + 560 = 2,000. Share = (840 / 2,000) × 100 = 42%.',
    check: { expr: '((500 + 340) / (440 + 480 + 520 + 560)) * 100', expected: 42 }
  },
  {
    id: 'orig-vsc-di-005',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Hospital Shift Ratio',
    difficulty: 2,
    table: {
      headers: ['Department', 'Morning', 'Afternoon', 'Evening'],
      rows: [
        ['Pediatrics', '180', '120', '100'],
        ['Orthopedics', '150', '140', '100'],
        ['Cardiology', '210', '90', '50'],
        ['Dermatology', '160', '140', '100']
      ]
    },
    q: 'From the hospital outpatient visits table above, what is the simplified ratio of total Morning visits to total Evening visits across all four departments?',
    choices: ['3 : 2', '2 : 1', '5 : 2', '7 : 4'],
    ans: 1,
    explain: 'Total Morning visits = 180 + 150 + 210 + 160 = 700. Total Evening visits = 100 + 100 + 50 + 100 = 350. Dividing both by 350 gives 2 : 1.',
    check: { expr: '(180 + 150 + 210 + 160) / (100 + 100 + 50 + 100)', expected: 2 }
  },
  {
    id: 'orig-vsc-di-006',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Department Share Gap',
    difficulty: 3,
    table: {
      headers: ['Department', 'Morning', 'Afternoon', 'Evening'],
      rows: [
        ['Pediatrics', '180', '120', '100'],
        ['Orthopedics', '150', '140', '100'],
        ['Cardiology', '210', '90', '50'],
        ['Dermatology', '160', '140', '100']
      ]
    },
    q: 'By how many percentage points is Cardiology’s share of visits occurring in the Morning higher than Dermatology’s share of visits occurring in the Morning?',
    choices: ['15 pp', '18 pp', '20 pp', '25 pp'],
    ans: 2,
    explain: 'Cardiology Morning share = 210 / (210 + 90 + 50) = 210 / 350 = 60%. Dermatology Morning share = 160 / (160 + 140 + 100) = 160 / 400 = 40%. The gap is 60% − 40% = 20 percentage points.',
    check: { expr: '(210 / 350 - 160 / 400) * 100', expected: 20 }
  },
  {
    id: 'orig-vsc-di-007',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'District Yield vs Mean',
    difficulty: 1,
    table: {
      headers: ['District', 'Wheat (t)', 'Rice (t)', 'Pulses (t)'],
      rows: [
        ['Anand', '450', '300', '150'],
        ['Bikan', '280', '120', '200'],
        ['Chitra', '320', '480', '100'],
        ['Deval', '350', '400', '250']
      ]
    },
    q: 'Using the agricultural crop yields table above (in tonnes), by how many tonnes does the highest-producing district exceed the mean total yield across the four districts?',
    choices: ['150 t', '100 t', '200 t', '125 t'],
    ans: 0,
    explain: 'District totals are Anand = 900 t, Bikan = 600 t, Chitra = 900 t, and Deval = 1,000 t (sum = 3,400 t). Mean yield = 3,400 / 4 = 850 t. Highest district Deval exceeds the mean by 1,000 − 850 = 150 t.',
    check: { expr: '1000 - (900 + 600 + 900 + 1000) / 4', expected: 150 }
  },
  {
    id: 'orig-vsc-di-008',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Crop Output Ratio',
    difficulty: 2,
    table: {
      headers: ['District', 'Wheat (t)', 'Rice (t)', 'Pulses (t)'],
      rows: [
        ['Anand', '450', '300', '150'],
        ['Bikan', '280', '120', '200'],
        ['Chitra', '320', '480', '100'],
        ['Deval', '350', '400', '250']
      ]
    },
    q: 'Across all four districts combined, what is the simplified ratio of total Wheat output to total Pulses output?',
    choices: ['7 : 4', '3 : 1', '14 : 9', '2 : 1'],
    ans: 3,
    explain: 'Total Wheat = 450 + 280 + 320 + 350 = 1,400 t. Total Pulses = 150 + 200 + 100 + 250 = 700 t. Their ratio simplifies to 2 : 1.',
    check: { expr: '(450 + 280 + 320 + 350) / (150 + 200 + 100 + 250)', expected: 2 }
  },
  {
    id: 'orig-vsc-di-009',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Projected Total After Growth',
    difficulty: 3,
    table: {
      headers: ['District', 'Wheat (t)', 'Rice (t)', 'Pulses (t)'],
      rows: [
        ['Anand', '450', '300', '150'],
        ['Bikan', '280', '120', '200'],
        ['Chitra', '320', '480', '100'],
        ['Deval', '350', '400', '250']
      ]
    },
    q: 'If next harvest Bikan boosts its Pulses output by 25% and Chitra boosts its Rice output by 15%, while every other cell stays unchanged, what will the new combined output across all districts and crops be?',
    choices: ['3,502 t', '3,522 t', '3,540 t', '3,492 t'],
    ans: 1,
    explain: 'Baseline grand total = 900 + 600 + 900 + 1,000 = 3,400 t. Bikan Pulses gain = 0.25 × 200 = 50 t. Chitra Rice gain = 0.15 × 480 = 72 t. New grand total = 3,400 + 50 + 72 = 3,522 t.',
    check: { expr: '3400 + 0.25 * 200 + 0.15 * 480', expected: 3522 }
  },
  {
    id: 'orig-vsc-di-010',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Weighted Mean Calculation',
    difficulty: 2,
    q: 'A course evaluates students using weighted scores: Assignments (20%), Midterm (30%), and Final Exam (50%). A student scores 85 on Assignments, 70 on the Midterm, and 90 on the Final Exam. What is the weighted final score?',
    choices: ['81.7', '82', '83', '84'],
    ans: 2,
    explain: 'Multiply each score by its weight and sum: 0.20(85) + 0.30(70) + 0.50(90) = 17 + 21 + 45 = 83.',
    check: { expr: '0.2 * 85 + 0.3 * 70 + 0.5 * 90', expected: 83 }
  },
  {
    id: 'orig-vsc-di-011',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Variance Shift Invariance',
    difficulty: 2,
    q: 'Four small datasets are P = {10, 10, 10, 10}, Q = {8, 10, 10, 12}, R = {6, 10, 10, 14}, and S = {20, 22, 22, 24}. Which ordering of their population variances is correct?',
    choices: [
      'Var(P) < Var(Q) = Var(S) < Var(R)',
      'Var(P) < Var(Q) < Var(R) < Var(S)',
      'Var(P) = Var(Q) < Var(R) < Var(S)',
      'Var(Q) < Var(P) < Var(S) = Var(R)'
    ],
    ans: 0,
    explain: 'Variance measures squared spread around the mean and does not change when a constant is added to every value. Adding 12 to every element of Q yields S, so Var(Q) = Var(S) = 2, while Var(P) = 0 and Var(R) = 8.',
    check: { expr: '((8 - 10) ** 2 + (12 - 10) ** 2) / 4', expected: 2 }
  },
  {
    id: 'orig-vsc-di-012',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'IQR and Median Outlier Resistance',
    difficulty: 3,
    q: 'Seven server response times (in ms), sorted ascending, are 12, 15, 18, 22, 26, 30, 34. If the largest reading (34) is accidentally recorded as 340, what happens to the median and the interquartile range (IQR = Q3 − Q1)?',
    choices: [
      'Both median and IQR increase sharply',
      'Median stays unchanged, but IQR increases',
      'Median increases slightly, while IQR stays unchanged',
      'Both median (22) and IQR (15) remain unchanged'
    ],
    ans: 3,
    explain: 'With 7 ordered points, the median is the 4th value (22), Q1 is the median of the lower three (15), and Q3 is the median of the upper three (30). Changing only the extreme max from 34 to 340 leaves 22, 15, and 30 untouched, so median = 22 and IQR = 30 − 15 = 15.',
    check: { expr: '30 - 15', expected: 15 }
  },

  // --- prep-computing (12) ---
  {
    id: 'orig-vsc-cmp-001',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'Two’s Complement Signed Integer',
    difficulty: 2,
    q: 'What signed decimal integer is represented by the 8-bit two’s complement binary number 11101100₂?',
    choices: ['−20', '−22', '−18', '236'],
    ans: 0,
    explain: 'The leading 1 marks a negative value. Invert all bits (00010011₂) and add 1 to get magnitude 00010100₂ = 16 + 4 = 20. Hence the signed value is −20.',
    check: { expr: '0b11101100 - 256', expected: -20 }
  },
  {
    id: 'orig-vsc-cmp-002',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'Hexadecimal and Octal Addition',
    difficulty: 2,
    q: 'What is the decimal sum of hexadecimal 2F₁₆ and octal 53₈?',
    choices: ['88', '90', '92', '86'],
    ans: 1,
    explain: 'Convert both bases to decimal: 2F₁₆ = (2 × 16) + 15 = 47, and 53₈ = (5 × 8) + 3 = 43. Adding gives 47 + 43 = 90.',
    check: { expr: '0x2f + 0o53', expected: 90 }
  },
  {
    id: 'orig-vsc-cmp-003',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'Cache Effective Access Time',
    difficulty: 2,
    q: 'A processor checks its L1 cache first, taking 2 ns on a hit. On a cache miss, it spends an additional 50 ns fetching from main memory (52 ns total). If the cache hit ratio is 90%, what is the effective memory access time?',
    choices: ['5.2 ns', '6.8 ns', '7.0 ns', '7.2 ns'],
    ans: 2,
    explain: 'EAT = h × T_hit + (1 − h) × T_miss = 0.90 × 2 + 0.10 × (2 + 50) = 1.8 + 5.2 = 7.0 ns.',
    check: { expr: '0.9 * 2 + 0.1 * (2 + 50)', expected: 7 }
  },
  {
    id: 'orig-vsc-cmp-004',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'CPU Pipeline Throughput',
    difficulty: 3,
    q: 'An instruction runs through five sequential stages taking 2 ns, 3 ns, 2 ns, 4 ns, and 1 ns respectively. When converted into a synchronous 5-stage pipeline (assuming negligible latch delay and no stalls), what is the maximum steady-state throughput?',
    choices: ['500 MIPS', '333 MIPS', '83 MIPS', '250 MIPS'],
    ans: 3,
    explain: 'A synchronous pipeline must clock at the pace of its slowest stage: max(2, 3, 2, 4, 1) = 4 ns per cycle. Completing 1 instruction every 4 ns yields 1,000 / 4 = 250 million instructions per second (MIPS).',
    check: { expr: '1000 / Math.max(2, 3, 2, 4, 1)', expected: 250 }
  },
  {
    id: 'orig-vsc-cmp-005',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'SQL LEFT JOIN Behavior',
    difficulty: 1,
    q: 'A database holds 5 rows in Customers and 8 rows in Orders. Every order links to a valid customer, while 2 customers have placed no orders yet. How many rows are returned by a LEFT JOIN with Customers on the left and Orders on the right?',
    choices: ['10 rows', '8 rows', '5 rows', '13 rows'],
    ans: 0,
    explain: 'A LEFT JOIN retains every matching row (8 orders) plus every unmatched row from the left table padded with NULLs (2 customers without orders), yielding 8 + 2 = 10 rows.',
    check: { expr: '8 + 2', expected: 10 }
  },
  {
    id: 'orig-vsc-cmp-006',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'Relational Key Integrity',
    difficulty: 1,
    q: 'Which relational constraint ensures that every non-null department code recorded in an Employees table actually exists as a primary key entry in the Departments table?',
    choices: [
      'Domain constraint',
      'Referential integrity (Foreign Key)',
      'Candidate key uniqueness',
      'Entity nullability rule'
    ],
    ans: 1,
    explain: 'A foreign key enforces referential integrity across tables, preventing orphaned child rows that point to nonexistent parent records.',
  },
  {
    id: 'orig-vsc-cmp-007',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'IPv4 Subnet Usable Hosts',
    difficulty: 2,
    q: 'How many usable host IPv4 addresses are available inside a /26 subnet (subnet mask 255.255.255.192) after excluding the network ID and broadcast address?',
    choices: ['64', '30', '62', '126'],
    ans: 2,
    explain: 'A /26 prefix leaves 32 − 26 = 6 host bits, giving 2⁶ = 64 total addresses. Subtracting the network and broadcast addresses leaves 64 − 2 = 62 usable hosts.',
    check: { expr: '2 ** (32 - 26) - 2', expected: 62 }
  },
  {
    id: 'orig-vsc-cmp-008',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'OSI Transport Layer Protocols',
    difficulty: 1,
    q: 'Which protocol operates at the Transport Layer (Layer 4) of the OSI model and prioritizes low-overhead, connectionless datagram delivery without guaranteed ordering or retransmission?',
    choices: ['TCP', 'IP', 'HTTP', 'UDP'],
    ans: 3,
    explain: 'Both TCP and UDP run at Layer 4. TCP guarantees ordered, reliable delivery with handshakes and retransmissions, whereas UDP sends lightweight connectionless datagrams suited for streaming or DNS lookups.',
  },
  {
    id: 'orig-vsc-cmp-009',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'Tree Edge Count',
    difficulty: 1,
    q: 'A connected, acyclic undirected graph (a tree) contains 28 vertices. Exactly how many edges must it have?',
    choices: ['27', '28', '26', '54'],
    ans: 0,
    explain: 'Any tree on V vertices has strictly V − 1 edges—adding one more creates a cycle, while removing one disconnects the graph. For V = 28, there are 27 edges.',
    check: { expr: '28 - 1', expected: 27 }
  },
  {
    id: 'orig-vsc-cmp-010',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'BFS vs DFS Shortest Path',
    difficulty: 2,
    q: 'Which graph traversal algorithm guarantees finding a path with the fewest edges between a source vertex and any reachable target in an unweighted graph?',
    choices: [
      'Depth-First Search (stack-based)',
      'Breadth-First Search (queue-based)',
      'Pre-order tree traversal',
      'Topological sorting'
    ],
    ans: 1,
    explain: 'Breadth-First Search (BFS) uses a FIFO queue to visit vertices strictly in order of edge distance from the source, so the first time it reaches a target it has found a shortest unweighted path.',
  },
  {
    id: 'orig-vsc-cmp-011',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'Asymptotic Growth Ordering',
    difficulty: 2,
    q: 'Ordered from slowest-growing (most scalable) to fastest-growing (least scalable) for sufficiently large input size n, which sequence of Big-O complexities is correct?',
    choices: [
      'O(n log n) < O(log n) < O(n²) < O(2ⁿ)',
      'O(log n) < O(n²) < O(n log n) < O(2ⁿ)',
      'O(log n) < O(n log n) < O(n²) < O(2ⁿ)',
      'O(log n) < O(n log n) < O(2ⁿ) < O(n²)'
    ],
    ans: 2,
    explain: 'As n grows very large, logarithmic growth lags far behind linearithmic n log n, which lags polynomial n², and exponential 2ⁿ eventually dwarfs every polynomial.',
  },
  {
    id: 'orig-vsc-cmp-012',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'Boolean / K-Map Simplification',
    difficulty: 3,
    q: 'Using Boolean algebra (or grouping adjacent 1-cells on a 3-variable Karnaugh map), what is the simplest equivalent form of F(A, B, C) = A·B + A·B′·C + A·B′·C′?',
    choices: ['A·B', 'A + C', 'A·(B + C)', 'A'],
    ans: 3,
    explain: 'Factor out A: A·(B + B′·(C + C′)). Since C + C′ = 1, this reduces to A·(B + B′) = A·1 = A. On a K-map, all four cells where A = 1 are filled, forming a single quad representing A.',
  },

  // --- prep-accounts (12) ---
  {
    id: 'orig-vsc-acc-001',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Trial Balance Error of Principle',
    difficulty: 2,
    q: 'A ₹18,000 cash purchase of office furniture is mistakenly debited to Rent Expense ₹18,000 and credited to Cash ₹18,000. How does this error of principle affect the Trial Balance?',
    choices: [
      'Trial balance totals still agree, though profit and assets are understated',
      'Debit column exceeds credit column by ₹18,000',
      'Credit column exceeds debit column by ₹18,000',
      'Both totals agree and net profit is unaffected'
    ],
    ans: 0,
    explain: 'Because equal ₹18,000 debit and credit entries were posted, the Trial Balance still balances. However, treating a fixed asset as an expense understates both non-current assets and net profit.',
  },
  {
    id: 'orig-vsc-acc-002',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Accrued Liability Recognition',
    difficulty: 1,
    q: 'Employees earn ₹24,000 in salaries during March that will be paid out on April 5. How is this ₹24,000 reported on the March 31 balance sheet?',
    choices: [
      'Prepaid expense (Current Asset)',
      'Accrued liability (Current Liability)',
      'Unearned revenue (Non-Current Liability)',
      'Retained earnings adjustment'
    ],
    ans: 1,
    explain: 'Services have already been received by March 31, creating an expense in March and a short-term obligation to pay employees—an accrued liability (salaries payable).',
  },
  {
    id: 'orig-vsc-acc-003',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Straight-Line Depreciation',
    difficulty: 2,
    q: 'A diagnostic scanner costs ₹4,50,000, has an expected salvage value of ₹50,000, and will be used for 8 years. Under straight-line depreciation, what is the annual depreciation charge?',
    choices: ['₹56,250', '₹45,000', '₹50,000', '₹62,500'],
    ans: 2,
    explain: 'Straight-line depreciation spreads the depreciable base evenly over useful life: (4,50,000 − 50,000) / 8 = 4,00,000 / 8 = ₹50,000 per year.',
    check: { expr: '(450000 - 50000) / 8', expected: 50000 }
  },
  {
    id: 'orig-vsc-acc-004',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Inventory Turnover Ratio',
    difficulty: 2,
    q: 'A wholesaler reports annual Cost of Goods Sold of ₹12,60,000, opening inventory of ₹1,90,000, and closing inventory of ₹2,30,000. What is its inventory turnover ratio?',
    choices: ['5.5 times', '6.6 times', '5.0 times', '6.0 times'],
    ans: 3,
    explain: 'Average inventory = (1,90,000 + 2,30,000) / 2 = ₹2,10,000. Inventory turnover = COGS / Average Inventory = 12,60,000 / 2,10,000 = 6.0 times.',
    check: { expr: '1260000 / ((190000 + 230000) / 2)', expected: 6 }
  },
  {
    id: 'orig-vsc-acc-005',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Debt-to-Equity Ratio',
    difficulty: 1,
    q: 'A manufacturing firm’s balance sheet shows total liabilities of ₹9,60,000 and total shareholders’ equity of ₹6,40,000. What is its debt-to-equity ratio?',
    choices: ['1.5', '0.67', '2.5', '1.2'],
    ans: 0,
    explain: 'Debt-to-Equity = Total Liabilities / Shareholders’ Equity = 9,60,000 / 6,40,000 = 1.5.',
    check: { expr: '960000 / 640000', expected: 1.5 }
  },
  {
    id: 'orig-vsc-acc-006',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Quick Ratio vs Current Ratio',
    difficulty: 2,
    q: 'A business holds Cash ₹80,000, Accounts Receivable ₹1,20,000, Inventory ₹1,60,000, Prepaid Insurance ₹40,000, and Current Liabilities ₹2,00,000. What is its quick (acid-test) ratio?',
    choices: ['2.0', '1.0', '1.2', '1.8'],
    ans: 1,
    explain: 'The quick ratio excludes less-liquid Inventory and Prepaid Insurance, keeping only Cash and Accounts Receivable: (80,000 + 1,20,000) / 2,00,000 = 1.0 (whereas the current ratio is 2.0).',
    check: { expr: '(80000 + 120000) / 200000', expected: 1 }
  },
  {
    id: 'orig-vsc-acc-007',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Break-Even Volume',
    difficulty: 2,
    q: 'A flask brand incurs monthly fixed costs of ₹1,80,000. Each flask sells for ₹450 and carries a variable cost of ₹270. How many flasks must it sell per month to break even?',
    choices: ['400 units', '667 units', '1,000 units', '1,200 units'],
    ans: 2,
    explain: 'Contribution per unit = Selling Price − Variable Cost = 450 − 270 = ₹180. Break-even units = Fixed Costs / Contribution per unit = 1,80,000 / 180 = 1,000 units.',
    check: { expr: '180000 / (450 - 270)', expected: 1000 }
  },
  {
    id: 'orig-vsc-acc-008',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Contribution Margin Ratio',
    difficulty: 3,
    q: 'A SaaS hardware bundle sells for ₹800 per unit and incurs variable cost of ₹520 per unit. What is its contribution margin ratio?',
    choices: ['65%', '28%', '53.8%', '35%'],
    ans: 3,
    explain: 'Contribution margin per unit = 800 − 520 = ₹280. Expressed as a percentage of selling price: (280 / 800) × 100 = 35%. Every rupee of sales leaves ₹0.35 to cover fixed costs and profit.',
    check: { expr: '((800 - 520) / 800) * 100', expected: 35 }
  },
  {
    id: 'orig-vsc-acc-009',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'EBITDA Calculation',
    difficulty: 2,
    q: 'A media firm reports Operating Profit (EBIT) of ₹14,00,000 after charging ₹2,50,000 of depreciation and ₹1,50,000 of amortization on intangible rights. What is its EBITDA?',
    choices: ['₹18,00,000', '₹10,00,000', '₹16,50,000', '₹15,50,000'],
    ans: 0,
    explain: 'EBITDA adds non-cash depreciation and amortization charges back to EBIT: 14,00,000 + 2,50,000 + 1,50,000 = ₹18,00,000.',
    check: { expr: '1400000 + 250000 + 150000', expected: 1800000 }
  },
  {
    id: 'orig-vsc-acc-010',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Cash Flow Statement Sections',
    difficulty: 1,
    q: 'On a Statement of Cash Flows, cash raised by issuing new long-term corporate bonds is classified under which section?',
    choices: [
      'Operating activities',
      'Financing activities',
      'Investing activities',
      'Non-cash disclosures'
    ],
    ans: 1,
    explain: 'Transactions that alter a firm’s capital structure—such as issuing shares, taking bank loans, or floating bonds—belong under Financing activities (while buying fixed assets is Investing).',
  },
  {
    id: 'orig-vsc-acc-011',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Purchased Goodwill Valuation',
    difficulty: 3,
    q: 'Company Alpha acquires Company Beta for ₹75,00,000 in cash. The fair value of Beta’s identifiable net assets (assets minus liabilities) at acquisition is ₹58,00,000. How much purchased goodwill is recorded?',
    choices: ['₹58,00,000', '₹1,33,00,000', '₹17,00,000', '₹0'],
    ans: 2,
    explain: 'Purchased goodwill equals the excess of acquisition price over the fair value of identifiable net assets: 75,00,000 − 58,00,000 = ₹17,00,000.',
    check: { expr: '7500000 - 5800000', expected: 1700000 }
  },
  {
    id: 'orig-vsc-acc-012',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Bank Reconciliation Statement',
    difficulty: 3,
    q: 'On June 30, a firm’s cash book shows a bank balance of ₹62,500. Reconciling items are: cheques issued but unpresented ₹14,000, cheques deposited but not yet cleared ₹9,500, and unrecorded bank service charges ₹500. What balance appears on the bank statement?',
    choices: ['₹57,500', '₹67,500', '₹62,000', '₹66,500'],
    ans: 3,
    explain: 'Start from the cash book balance (₹62,500). Add unpresented cheques the bank has not yet deducted (+₹14,000), subtract deposits in transit not yet credited (−₹9,500), and subtract unrecorded bank charges already taken (−₹500): 62,500 + 14,000 − 9,500 − 500 = ₹66,500.',
    check: { expr: '62500 + 14000 - 9500 - 500', expected: 66500 }
  },

  // --- prep-geography (12) ---
  {
    id: 'orig-vsc-geo-001',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'UTC to IST Conversion',
    difficulty: 1,
    q: 'An international satellite launch is scheduled for 21:30 UTC on Friday. Since Indian Standard Time (IST) is UTC+05:30, what local time and day is that in India?',
    choices: [
      '03:00 IST on Saturday',
      '16:00 IST on Friday',
      '02:30 IST on Saturday',
      '03:00 IST on Friday'
    ],
    ans: 0,
    explain: 'Add 5 hours 30 minutes to 21:30 UTC: 21:30 + 05:30 = 27:00, which wraps past midnight into 03:00 the next day (Saturday).',
    check: { expr: '(21.5 + 5.5) % 24', expected: 3 }
  },
  {
    id: 'orig-vsc-geo-002',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'IDL Westward Crossing',
    difficulty: 2,
    q: 'A research flight departs Honolulu heading west toward Fiji and passes over the 180° meridian (International Date Line) at 10:00 on Thursday. What calendar day does the cabin clock switch to immediately across the line?',
    choices: ['Wednesday', 'Friday', 'Thursday night', 'Saturday'],
    ans: 1,
    explain: 'Fiji lies west of the International Date Line (~UTC+12), nearly a full day ahead of Hawaii (~UTC−10). Flying westward over the line requires advancing the calendar by one full day, jumping from Thursday directly to Friday.',
  },
  {
    id: 'orig-vsc-geo-003',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Contour River Valley Pattern',
    difficulty: 2,
    q: 'How do contour lines on a topographic map characteristically bend when crossing a river valley carved into a slope?',
    choices: [
      'U-shaped bends pointing downhill toward lower elevation',
      'Concentric closed circles with hachures inside',
      'V-shaped bends whose apex points upstream toward higher elevation',
      'Perfectly straight parallel lines unaffected by the river'
    ],
    ans: 2,
    explain: 'Because a stream cuts lower than the flanking valley walls, contours must bend upstream (into higher ground) to stay at the same elevation—forming the classic Rule of V’s pointing uphill.',
  },
  {
    id: 'orig-vsc-geo-004',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'RF Map Scale Area Conversion',
    difficulty: 3,
    q: 'A protected mangrove reserve measures 12 cm² on a map drawn to a representative fraction (RF) of 1 : 50,000. What is its actual ground area in square kilometres (km²)?',
    choices: ['6 km²', '0.6 km²', '1.5 km²', '3 km²'],
    ans: 3,
    explain: 'First convert linear scale: 1 cm = 50,000 cm = 0.5 km. Because area scales with the square of linear scale, 1 cm² = (0.5 km)² = 0.25 km². Thus 12 cm² corresponds to 12 × 0.25 = 3 km².',
    check: { expr: '12 * ((50000 / 100000) ** 2)', expected: 3 }
  },
  {
    id: 'orig-vsc-geo-005',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Vertical Exaggeration',
    difficulty: 3,
    q: 'A topographic cross-section is plotted using a horizontal scale of 1 : 100,000 and a vertical scale of 1 cm = 50 m (1 : 5,000). What is the vertical exaggeration of this profile?',
    choices: ['20×', '10×', '5×', '50×'],
    ans: 0,
    explain: 'Vertical exaggeration = (Vertical Scale) / (Horizontal Scale) = (1 / 5,000) ÷ (1 / 100,000) = 100,000 / 5,000 = 20×.',
    check: { expr: '100000 / 5000', expected: 20 }
  },
  {
    id: 'orig-vsc-geo-006',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Drainage Basin Divide',
    difficulty: 1,
    q: 'What term describes the elevated ridge or highland boundary that separates two adjacent river basins so rain falling on opposite sides drains into different river systems?',
    choices: ['Floodplain levee', 'Watershed (drainage divide)', 'Delta distributary', 'Estuary mouth'],
    ans: 1,
    explain: 'A watershed (or drainage divide) marks the topographic crest dividing surface runoff between neighboring catchment basins.',
  },
  {
    id: 'orig-vsc-geo-007',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Coriolis Deflection of Winds',
    difficulty: 2,
    q: 'Because of Earth’s eastward rotation (the Coriolis effect), how are large-scale surface winds such as the trade winds deflected relative to their direction of travel?',
    choices: [
      'Left in the Northern Hemisphere, right in the Southern Hemisphere',
      'Always directly eastward at every latitude',
      'Right in the Northern Hemisphere, left in the Southern Hemisphere',
      'Toward the poles in both hemispheres'
    ],
    ans: 2,
    explain: 'The Coriolis effect deflects moving air to the right of motion in the Northern Hemisphere (creating Northeast Trade Winds) and to the left in the Southern Hemisphere (creating Southeast Trade Winds).',
  },
  {
    id: 'orig-vsc-geo-008',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Rain-Shadow Mechanism',
    difficulty: 2,
    q: 'After moist maritime winds shed heavy precipitation rising up a coastal mountain range, why does the leeward (rain-shadow) side remain much warmer and drier?',
    choices: [
      'Ocean currents reverse direction behind the mountains',
      'Leeward slopes receive more direct equatorial sunlight',
      'Descending air absorbs extra moisture from rock surfaces',
      'Air warms adiabatically as it descends, lowering relative humidity'
    ],
    ans: 3,
    explain: 'Having lost much of its water vapor on the windward ascent, the air sinks down the leeward slope, compresses under higher pressure, and warms adiabatically—driving relative humidity down and inhibiting clouds.',
  },
  {
    id: 'orig-vsc-geo-009',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Solstice Noon Solar Altitude',
    difficulty: 2,
    q: 'On the June Solstice, the Sun is directly overhead at the Tropic of Cancer (23.5°N). Ignoring atmospheric refraction, what is the Sun’s noon altitude angle above the horizon at 43.5°N latitude?',
    choices: ['70°', '66.5°', '50°', '46.5°'],
    ans: 0,
    explain: 'Noon solar altitude equals 90° minus the angular distance between the observer and the subsolar latitude: 90° − |43.5° − 23.5°| = 90° − 20° = 70°.',
    check: { expr: '90 - Math.abs(43.5 - 23.5)', expected: 70 }
  },
  {
    id: 'orig-vsc-geo-010',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Great Circle vs Rhumb Line',
    difficulty: 3,
    q: 'Why do long-haul flights between two cities at similar mid-latitudes (such as London and Tokyo) look like curved arcs bulging poleward on a flat Mercator map?',
    choices: [
      'Jet streams strictly forbid flying along lines of latitude',
      'They follow a great circle—the shortest curved-sphere route—unlike a Mercator rhumb line',
      'Airports intentionally avoid passing over the Prime Meridian',
      'Earth’s magnetic poles pull aircraft along curved compass lines'
    ],
    ans: 1,
    explain: 'On a sphere, the shortest path between two points lies along a great circle (which bends toward the pole on a Mercator projection). A straight line on a Mercator map is a rhumb line of constant compass heading, which is longer.',
  },
  {
    id: 'orig-vsc-geo-011',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Magnetic Declination Correction',
    difficulty: 2,
    q: 'At a survey site, magnetic declination is 4° East (magnetic north lies 4° east of true north). If a compass shows a magnetic bearing of 116° toward a radio tower, what is the true bearing to the tower?',
    choices: ['112°', '116°', '120°', '124°'],
    ans: 2,
    explain: 'East declination means magnetic north sits clockwise of true north, so add the declination to convert magnetic bearing into true bearing: 116° + 4° = 120°.',
    check: { expr: '116 + 4', expected: 120 }
  },
  {
    id: 'orig-vsc-geo-012',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Spring and Neap Tides',
    difficulty: 1,
    q: 'During which lunar phases do neap tides—tides with the smallest vertical gap between high and low tide—occur?',
    choices: [
      'New Moon and Full Moon',
      'Waxing Crescent and Waning Gibbous',
      'Lunar Eclipse only',
      'First-Quarter and Third-Quarter Moon'
    ],
    ans: 3,
    explain: 'At first and third quarters, the Sun and Moon stand roughly 90° apart relative to Earth, so their tidal pulls partially cancel each other, producing muted neap tides (unlike syzygy spring tides at New/Full Moon).',
  }
];
