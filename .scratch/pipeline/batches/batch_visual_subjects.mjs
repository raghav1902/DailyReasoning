// Batch 5: Original Visual/DI & Subject Knowledge (Spatial Mirror, Data Interpretation, Computing, Accounts, Geography)
export const BATCH_VISUAL_SUBJECTS = [
  // --- spatial-mirror ---
  {
    id: 'orig-vs-sm-001', subject: 'visual', chapter: 'spatial-mirror', topic: 'Painted Cube Faces', difficulty: 2,
    q: 'A solid wooden cube is painted blue on all six faces and then sliced evenly into 64 identical smaller cubes (4 × 4 × 4). How many small cubes have exactly two painted faces?',
    choices: ['12', '24', '16', '8'], ans: 1,
    explain: 'Small cubes with exactly 2 painted faces sit on edges excluding corners: 12 × (n − 2) = 12 × (4 − 2) = 24.',
    check: { expr: '12 * (4 - 2)', expected: 24 }
  },
  {
    id: 'orig-vs-sm-002', subject: 'visual', chapter: 'spatial-mirror', topic: 'Unpainted Interior Cube', difficulty: 2,
    q: 'A 5 × 5 × 5 cube is painted red outside and cut into 125 unit cubes. How many unit cubes carry NO paint at all?',
    choices: ['8', '27', '18', '36'], ans: 1,
    explain: 'Unpainted cubes form an inner core of side (n − 2) = 3, giving 3³ = 27 unpainted cubes.',
    check: { expr: '(5 - 2) ** 3', expected: 27 }
  },
  {
    id: 'orig-vs-sm-003', subject: 'visual', chapter: 'spatial-mirror', topic: 'Standard Dice Opposite', difficulty: 1,
    q: 'A standard six-sided die follows the rule that opposite faces sum to 7. When 2 is on top and 4 faces you, what number lies on the bottom face?',
    choices: ['3', '5', '6', '1'], ans: 1,
    explain: 'Bottom is opposite to top (2). Since 2 + 5 = 7, the bottom face is 5.',
    check: { expr: '7 - 2', expected: 5 }
  },
  {
    id: 'orig-vs-sm-004', subject: 'visual', chapter: 'spatial-mirror', topic: 'Minimum Cuts for Cubes', difficulty: 2,
    q: 'What is the minimum number of straight plane cuts needed to divide a solid cheese block into 24 identical smaller blocks?',
    choices: ['6', '7', '8', '5'], ans: 0,
    explain: 'To minimize cuts (a + b + c) with (a+1)(b+1)(c+1) = 24, keep factors as balanced as possible: 2 × 3 × 4 = 24 requires (2−1) + (3−1) + (4−1) = 1 + 2 + 3 = 6 cuts.',
    check: { expr: '(2-1)+(3-1)+(4-1)', expected: 6 }
  },
  // --- data-interpretation ---
  {
    id: 'orig-vs-di-001', subject: 'visual', chapter: 'data-interpretation', topic: 'Table Growth Rate', difficulty: 1,
    table: { headers: ['Quarter', 'Online Orders', 'Store Orders'], rows: [['Q1', '400', '600'], ['Q2', '500', '650'], ['Q3', '650', '650'], ['Q4', '800', '700']] },
    q: 'Using the table above, what is the percentage increase in Online Orders from Q1 to Q4?',
    choices: ['50%', '100%', '75%', '120%'], ans: 1,
    explain: 'Q1 Online Orders = 400; Q4 = 800. Increase = 400 / 400 × 100 = 100%.',
    check: { expr: '((800 - 400) / 400) * 100', expected: 100 }
  },
  {
    id: 'orig-vs-di-002', subject: 'visual', chapter: 'data-interpretation', topic: 'Table Share of Total', difficulty: 2,
    table: { headers: ['Quarter', 'Online Orders', 'Store Orders'], rows: [['Q1', '400', '600'], ['Q2', '500', '650'], ['Q3', '650', '650'], ['Q4', '800', '700']] },
    q: 'What percentage of total orders across all four quarters came from Online Orders?',
    choices: ['44.6%', '47.5%', '50.0%', '42.0%'], ans: 1,
    explain: 'Total Online Orders = 400 + 500 + 650 + 800 = 2,350. Total Store Orders = 600 + 650 + 650 + 700 = 2,600. Grand total = 4,950. Share = (2,350 / 4,950) × 100 ≈ 47.5%.',
    check: { expr: 'Math.round((2350 / 4950) * 1000) / 10', expected: 47.5 }
  },
  {
    id: 'orig-vs-di-003', subject: 'visual', chapter: 'data-interpretation', topic: 'Pie Chart Central Angle', difficulty: 1,
    q: 'In a city budget pie chart, public transit accounts for 15% of total expenditure. What central angle (in degrees) represents public transit?',
    choices: ['45°', '54°', '60°', '48°'], ans: 1,
    explain: '15% of a full circle (360°) = 0.15 × 360° = 54°.',
    check: { expr: '0.15 * 360', expected: 54 }
  },
  // --- prep-computing ---
  {
    id: 'orig-vs-cmp-001', subject: 'subjects', chapter: 'prep-computing', topic: 'File Transfer Time', difficulty: 2,
    q: 'Ignoring protocol overhead, how many seconds does a 10 Mbps network link take to transfer a 5 MB file (using decimal units: 1 MB = 8,000,000 bits)?',
    choices: ['0.5 seconds', '4 seconds', '2 seconds', '8 seconds'], ans: 1,
    explain: 'Convert 5 MB to bits: 5 × 8 = 40 megabits. Time = 40 Mb / 10 Mbps = 4 seconds.',
    check: { expr: '(5 * 8) / 10', expected: 4 }
  },
  {
    id: 'orig-vs-cmp-002', subject: 'subjects', chapter: 'prep-computing', topic: 'Binary Conversion', difficulty: 1,
    q: 'What is the decimal value of the unsigned binary number 101101₂?',
    choices: ['43', '45', '47', '41'], ans: 1,
    explain: 'Sum powers of two where bits are 1: 32 + 8 + 4 + 1 = 45.',
    check: { expr: '0b101101', expected: 45 }
  },
  {
    id: 'orig-vs-cmp-003', subject: 'subjects', chapter: 'prep-computing', topic: 'Algorithm Time Complexity', difficulty: 2,
    q: 'What is the worst-case time complexity of binary search on a sorted array of n elements?',
    choices: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], ans: 1,
    explain: 'Each comparison halves the remaining search interval, so at most ⌈log₂(n + 1)⌉ steps are required: O(log n).',
  },
  // --- prep-accounts ---
  {
    id: 'orig-vs-acc-001', subject: 'subjects', chapter: 'prep-accounts', topic: 'Accounting Equation', difficulty: 1,
    q: 'A firm has total assets of ₹8,50,000 and total liabilities of ₹3,20,000. What is the owner’s equity?',
    choices: ['₹5,30,000', '₹11,70,000', '₹4,30,000', '₹5,70,000'], ans: 0,
    explain: 'Assets = Liabilities + Equity ⇒ Equity = 8,50,000 − 3,20,000 = ₹5,30,000.',
    check: { expr: '850000 - 320000', expected: 530000 }
  },
  {
    id: 'orig-vs-acc-002', subject: 'subjects', chapter: 'prep-accounts', topic: 'Accrual Cash Collection', difficulty: 2,
    q: 'A design studio collects ₹45,000 in cash from a client for an invoice already recognised as revenue last month. How does today’s collection change total assets?',
    choices: ['Increases by ₹45,000', 'Unchanged', 'Decreases by ₹45,000', 'Increases equity only'], ans: 1,
    explain: 'Cash rises by ₹45,000 while Accounts Receivable drops by ₹45,000. Swapping one asset for another leaves total assets unchanged.',
  },
  {
    id: 'orig-vs-acc-003', subject: 'subjects', chapter: 'prep-accounts', topic: 'Gross Margin', difficulty: 2,
    q: 'A retailer reports net sales of ₹2,50,000 and cost of goods sold of ₹1,75,000. What is its gross profit margin percentage?',
    choices: ['25%', '30%', '42.9%', '35%'], ans: 1,
    explain: 'Gross profit = 2,50,000 − 1,75,000 = ₹75,000. Margin on sales = (75,000 / 2,50,000) × 100 = 30%.',
    check: { expr: '((250000 - 175000) / 250000) * 100', expected: 30 }
  },
  // --- prep-geography ---
  {
    id: 'orig-vs-geo-001', subject: 'subjects', chapter: 'prep-geography', topic: 'Map Scale Conversion', difficulty: 1,
    q: 'On a topographic sheet drawn at a scale of 1 : 50,000, two trailheads sit 8 cm apart. What is their actual straight-line distance on the ground?',
    choices: ['2.5 km', '4 km', '5 km', '40 km'], ans: 1,
    explain: '8 cm × 50,000 = 4,00,000 cm. Since 1 km = 1,00,000 cm, ground distance = 4 km.',
    check: { expr: '(8 * 50000) / 100000', expected: 4 }
  },
  {
    id: 'orig-vs-geo-002', subject: 'subjects', chapter: 'prep-geography', topic: 'Longitude Time Difference', difficulty: 2,
    q: 'When solar time is 10:00 at 0° GMT, what is the local solar time at 45°E longitude?',
    choices: ['07:00', '13:00', '12:00', '14:00'], ans: 1,
    explain: 'Earth rotates 15° per hour, so 45° east equals +3 hours. Adding 3 hours to 10:00 gives 13:00.',
    check: { expr: '10 + 45 / 15', expected: 13 }
  },
];
