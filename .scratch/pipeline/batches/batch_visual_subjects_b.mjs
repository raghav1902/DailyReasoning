// Batch Visual/DI & Subject Knowledge B: 45 original hand-crafted MCQs
// Chapters: spatial-mirror (9), data-interpretation (12), prep-computing (8), prep-accounts (8), prep-geography (8)
export const BATCH_VISUAL_SUBJECTS_B = [
  // --- spatial-mirror (9) ---
  {
    id: 'orig-vsb-sm-001',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Painted Cube Single Face',
    difficulty: 1,
    q: 'A solid 6 × 6 × 6 cube is painted green on all six outer faces and sliced evenly into 216 identical unit cubes. How many unit cubes have exactly one painted face?',
    choices: ['64', '72', '96', '108'],
    ans: 2,
    explain: 'Cubes with exactly one painted face occupy the inner grid of each of the 6 faces: 6 × (n − 2)² = 6 × (6 − 2)² = 6 × 16 = 96.',
    check: { expr: '6 * (6 - 2) ** 2', expected: 96 }
  },
  {
    id: 'orig-vsb-sm-002',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Painted Cuboid Two Faces',
    difficulty: 2,
    q: 'A wooden cuboid measuring 5 cm × 4 cm × 3 cm is painted orange on all six faces and cut into 60 unit cubes (1 cm³ each). How many unit cubes have exactly two painted faces?',
    choices: ['24', '22', '18', '28'],
    ans: 0,
    explain: 'Two-face painted cubes sit along the 12 edges excluding corners. Summing the four edges of each dimension gives 4 × [(5 − 2) + (4 − 2) + (3 − 2)] = 4 × (3 + 2 + 1) = 24.',
    check: { expr: '4 * ((5 - 2) + (4 - 2) + (3 - 2))', expected: 24 }
  },
  {
    id: 'orig-vsb-sm-003',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Partially Painted Cuboid',
    difficulty: 3,
    q: 'A 4 × 3 × 3 rectangular block is painted blue on its front and back 4 × 3 faces, red on its top and bottom 4 × 3 faces, and left unpainted on both 3 × 3 end faces. After slicing it into 36 unit cubes, how many unit cubes have no paint at all?',
    choices: ['1', '2', '6', '4'],
    ans: 3,
    explain: 'In each of the 4 cross-sectional 3 × 3 slices along the length, all eight border cubes touch at least one painted face (top, bottom, front, or back), leaving only the single center cube unpainted. Across 4 slices that gives 4 × 1 × 1 = 4 unpainted cubes.',
    check: { expr: '4 * (3 - 2) * (3 - 2)', expected: 4 }
  },
  {
    id: 'orig-vsb-sm-004',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Minimum Cuts for Cuboid',
    difficulty: 2,
    q: 'Using straight plane cuts parallel to its faces, what is the minimum number of cuts required to divide a solid rectangular cake into 36 identical smaller rectangular pieces?',
    choices: ['8', '7', '9', '6'],
    ans: 1,
    explain: 'If cuts along the three axes are a, b, and c, the piece count is (a + 1)(b + 1)(c + 1) = 36. Minimizing a + b + c requires the most balanced factors: 3 × 3 × 4 = 36, which needs (3 − 1) + (3 − 1) + (4 − 1) = 7 cuts.',
    check: { expr: '(3 - 1) + (3 - 1) + (4 - 1)', expected: 7 }
  },
  {
    id: 'orig-vsb-sm-005',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Non-Standard Dice Opposite',
    difficulty: 2,
    q: 'Two snapshots show the same non-standard six-sided die (numbered 1 to 6). Snapshot A displays faces 3, 5, and 6. Snapshot B displays faces 3, 2, and 4. Which face must lie opposite to 3?',
    choices: ['1', '2', '4', '5'],
    ans: 0,
    explain: 'Any face visible beside 3 in the same snapshot is adjacent to it and cannot be opposite. Since 5, 6, 2, and 4 are all adjacent to 3, the only remaining face—1—must be opposite to 3.',
    check: { expr: '21 - (3 + 5 + 6 + 2 + 4)', expected: 1 }
  },
  {
    id: 'orig-vsb-sm-006',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Clock Mirror Reflection',
    difficulty: 1,
    q: 'An analog wall clock with unmarked hour ticks appears to read 04:20 when seen in a vertical plane mirror beside it. What is the actual time on the clock?',
    choices: ['08:40', '07:20', '07:40', '08:20'],
    ans: 2,
    explain: 'Reflection in a vertical mirror subtracts the displayed time from 12:00 (11:60). Computing 11:60 − 04:20 gives 07:40 (460 minutes past 12:00).',
    check: { expr: '12 * 60 - (4 * 60 + 20)', expected: 460 }
  },
  {
    id: 'orig-vsb-sm-007',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Letter Mirror Symmetry',
    difficulty: 2,
    q: 'Printed in plain symmetric sans-serif block capitals, which of the following words looks identical when reflected in a vertical plane mirror placed to its right?',
    choices: ['NOON', 'DEED', 'SOOS', 'TOOT'],
    ans: 3,
    explain: 'To stay identical in a vertical mirror, a word must be a palindrome made solely of horizontally symmetric letters (A, H, I, M, O, T, U, V, W, X, Y). N, D, E, and S all reverse visually, whereas T and O are symmetric, so TOOT reads identically.',
  },
  {
    id: 'orig-vsb-sm-008',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Paper Folding and Punching',
    difficulty: 3,
    q: 'A square sheet of paper is folded in half left-to-right, then folded in half top-to-bottom, and finally folded in half along its diagonal to form a neat triangle. A single hole is punched strictly inside the triangle without touching any edge or crease. When completely unfolded, how many holes will the sheet have?',
    choices: ['4', '6', '8', '12'],
    ans: 2,
    explain: 'Each clean fold doubles the number of stacked layers: 2 layers after the first fold, 4 after the second, and 8 after the diagonal fold. Punching strictly inside the overlapping triangle pierces all 8 distinct positions, leaving 8 holes.',
    check: { expr: '2 ** 3', expected: 8 }
  },
  {
    id: 'orig-vsb-sm-009',
    subject: 'visual',
    chapter: 'spatial-mirror',
    topic: 'Directional Rotation Angle',
    difficulty: 1,
    q: 'A navigation pointer initially points North-East (45° clockwise from North). It turns 135° clockwise, then 90° counterclockwise, and finally 180° clockwise. Which compass direction does it face now?',
    choices: ['East', 'West', 'South-West', 'North-West'],
    ans: 1,
    explain: 'Track the clockwise bearing from North: 45° + 135° − 90° + 180° = 270°. A bearing of 270° points due West.',
    check: { expr: '(45 + 135 - 90 + 180) % 360', expected: 270 }
  },

  // --- data-interpretation (12) ---
  {
    id: 'orig-vsb-di-001',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Renewable Energy Growth',
    difficulty: 1,
    table: {
      headers: ['Year', 'Solar (GWh)', 'Wind (GWh)', 'Hydro (GWh)'],
      rows: [
        ['2021', '120', '180', '300'],
        ['2022', '180', '200', '320'],
        ['2023', '240', '240', '320'],
        ['2024', '300', '300', '300']
      ]
    },
    q: 'Based on the renewable energy output table above, what is the percentage increase in Solar output from 2021 to 2024?',
    choices: ['125%', '150%', '180%', '250%'],
    ans: 1,
    explain: 'Solar output grew from 120 GWh in 2021 to 300 GWh in 2024, an increase of 180 GWh. Relative to 2021, (180 / 120) × 100 = 150%.',
    check: { expr: '((300 - 120) / 120) * 100', expected: 150 }
  },
  {
    id: 'orig-vsb-di-002',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Renewable Energy Share',
    difficulty: 2,
    table: {
      headers: ['Year', 'Solar (GWh)', 'Wind (GWh)', 'Hydro (GWh)'],
      rows: [
        ['2021', '120', '180', '300'],
        ['2022', '180', '200', '320'],
        ['2023', '240', '240', '320'],
        ['2024', '300', '300', '300']
      ]
    },
    q: 'Across all four years combined (2021–2024), what percentage of total renewable energy output came from Solar?',
    choices: ['28%', '25%', '30%', '32%'],
    ans: 0,
    explain: 'Total Solar = 120 + 180 + 240 + 300 = 840 GWh. Annual totals are 600 + 700 + 800 + 900 = 3,000 GWh. Solar share = (840 / 3,000) × 100 = 28%.',
    check: { expr: '((120 + 180 + 240 + 300) * 100) / (600 + 700 + 800 + 900)', expected: 28 }
  },
  {
    id: 'orig-vsb-di-003',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Retail Quarterly Average',
    difficulty: 1,
    table: {
      headers: ['Quarter', 'Apparel (₹ lakh)', 'Electronics (₹ lakh)', 'Homeware (₹ lakh)'],
      rows: [
        ['Q1', '45', '80', '35'],
        ['Q2', '55', '90', '45'],
        ['Q3', '60', '100', '50'],
        ['Q4', '80', '130', '70']
      ]
    },
    q: 'Using the quarterly sales table above, what is the average quarterly Electronics revenue (in ₹ lakh) across Q1 to Q4?',
    choices: ['₹95 lakh', '₹105 lakh', '₹100 lakh', '₹110 lakh'],
    ans: 2,
    explain: 'Sum Electronics sales across all four quarters: 80 + 90 + 100 + 130 = 400 ₹ lakh. Dividing by 4 gives an average of ₹100 lakh per quarter.',
    check: { expr: '(80 + 90 + 100 + 130) / 4', expected: 100 }
  },
  {
    id: 'orig-vsb-di-004',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Retail Category Difference',
    difficulty: 2,
    table: {
      headers: ['Quarter', 'Apparel (₹ lakh)', 'Electronics (₹ lakh)', 'Homeware (₹ lakh)'],
      rows: [
        ['Q1', '45', '80', '35'],
        ['Q2', '55', '90', '45'],
        ['Q3', '60', '100', '50'],
        ['Q4', '80', '130', '70']
      ]
    },
    q: 'Over the full year, by how many ₹ lakh did the combined sales of Apparel and Homeware exceed Electronics sales?',
    choices: ['₹25 lakh', '₹30 lakh', '₹50 lakh', '₹40 lakh'],
    ans: 3,
    explain: 'Total Apparel = 45 + 55 + 60 + 80 = 240. Total Homeware = 35 + 45 + 50 + 70 = 200. Combined = 440. Subtracting total Electronics (400) yields ₹40 lakh.',
    check: { expr: '(45 + 55 + 60 + 80) + (35 + 45 + 50 + 70) - (80 + 90 + 100 + 130)', expected: 40 }
  },
  {
    id: 'orig-vsb-di-005',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Library Circulation Ratio',
    difficulty: 2,
    table: {
      headers: ['Branch', 'Fiction', 'Non-Fiction', 'Children'],
      rows: [
        ['North', '420', '280', '300'],
        ['Central', '650', '520', '430'],
        ['East', '350', '220', '230'],
        ['West', '380', '280', '240']
      ]
    },
    q: 'From the library circulation table above, what is the simplified ratio of total Fiction loans to total Children’s loans across all four branches?',
    choices: ['3 : 2', '5 : 3', '4 : 3', '7 : 5'],
    ans: 0,
    explain: 'Total Fiction loans = 420 + 650 + 350 + 380 = 1,800. Total Children’s loans = 300 + 430 + 230 + 240 = 1,200. Reducing 1,800 : 1,200 by 600 gives 3 : 2.',
    check: { expr: '(420 + 650 + 350 + 380) / (300 + 430 + 230 + 240)', expected: 1.5 }
  },
  {
    id: 'orig-vsb-di-006',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Library Branch Share Comparison',
    difficulty: 3,
    table: {
      headers: ['Branch', 'Fiction', 'Non-Fiction', 'Children'],
      rows: [
        ['North', '420', '280', '300'],
        ['Central', '650', '520', '430'],
        ['East', '350', '220', '230'],
        ['West', '380', '280', '240']
      ]
    },
    q: 'Which library branch derives the highest percentage of its own total circulation from Children’s books, and what is that percentage?',
    choices: ['Central (26.9%)', 'North (30.0%)', 'East (28.8%)', 'West (26.7%)'],
    ans: 1,
    explain: 'Compute each branch’s Children share: North = 300/1,000 = 30.0%; Central = 430/1,600 ≈ 26.9%; East = 230/800 = 28.75%; West = 240/900 ≈ 26.7%. North is highest at 30.0%.',
    check: { expr: '(300 / (420 + 280 + 300)) * 100', expected: 30 }
  },
  {
    id: 'orig-vsb-di-007',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Transit Ridership Drop Percentage',
    difficulty: 2,
    table: {
      headers: ['Line', 'Weekday Avg (k)', 'Weekend Avg (k)', 'Stations'],
      rows: [
        ['Blue', '140', '80', '16'],
        ['Green', '120', '90', '12'],
        ['Red', '180', '120', '20'],
        ['Amber', '60', '50', '10']
      ]
    },
    q: 'Across all four metro lines combined, by what percentage is average Weekend daily ridership lower than average Weekday daily ridership?',
    choices: ['28%', '36%', '32%', '47%'],
    ans: 2,
    explain: 'Total Weekday ridership = 140 + 120 + 180 + 60 = 500k. Total Weekend ridership = 80 + 90 + 120 + 50 = 340k. Decrease = (500 − 340) / 500 × 100 = 32%.',
    check: { expr: '((500 - 340) / 500) * 100', expected: 32 }
  },
  {
    id: 'orig-vsb-di-008',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Transit Riders per Station',
    difficulty: 3,
    table: {
      headers: ['Line', 'Weekday Avg (k)', 'Weekend Avg (k)', 'Stations'],
      rows: [
        ['Blue', '140', '80', '16'],
        ['Green', '120', '90', '12'],
        ['Red', '180', '120', '20'],
        ['Amber', '60', '50', '10']
      ]
    },
    q: 'Which metro line records the highest average weekday ridership per station, and what is that value (in thousands of rides per station)?',
    choices: ['Green (10.0k)', 'Red (9.0k)', 'Blue (8.75k)', 'Amber (6.0k)'],
    ans: 0,
    explain: 'Divide Weekday Avg by Stations: Blue = 140/16 = 8.75k; Green = 120/12 = 10.0k; Red = 180/20 = 9.0k; Amber = 60/10 = 6.0k. Green leads at 10.0k riders per station.',
    check: { expr: '120 / 12', expected: 10 }
  },
  {
    id: 'orig-vsb-di-009',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Pie Chart Angle to Value',
    difficulty: 1,
    q: 'A household’s monthly budget of ₹72,000 is displayed as a pie chart. If the sector representing Rent subtends a central angle of 105°, how much money is spent on Rent each month?',
    choices: ['₹18,000', '₹24,000', '₹19,500', '₹21,000'],
    ans: 3,
    explain: 'Rent share = (105° / 360°) × ₹72,000. Since 72,000 / 360 = 200 per degree, 105 × 200 = ₹21,000.',
    check: { expr: '(105 / 360) * 72000', expected: 21000 }
  },
  {
    id: 'orig-vsb-di-010',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Median of Even Dataset',
    difficulty: 2,
    q: 'Delivery times (in minutes) recorded for eight courier orders were: 34, 28, 41, 25, 38, 30, 45, 35. What is the median delivery time?',
    choices: ['34.0 min', '34.5 min', '35.0 min', '34.75 min'],
    ans: 1,
    explain: 'Sort the data in ascending order: 25, 28, 30, 34, 35, 38, 41, 45. With 8 values, the median is the mean of the 4th and 5th terms: (34 + 35) / 2 = 34.5 minutes.',
    check: { expr: '(34 + 35) / 2', expected: 34.5 }
  },
  {
    id: 'orig-vsb-di-011',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Mean Shift with New Observation',
    difficulty: 2,
    q: 'Six trainees earned a mean score of 74 on a safety test. After a seventh trainee takes the test, the combined mean rises to 76. What score did the seventh trainee earn?',
    choices: ['86', '90', '88', '84'],
    ans: 2,
    explain: 'Total for 6 trainees = 6 × 74 = 444. Total for 7 trainees = 7 × 76 = 532. The seventh score is 532 − 444 = 88.',
    check: { expr: '7 * 76 - 6 * 74', expected: 88 }
  },
  {
    id: 'orig-vsb-di-012',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Mode and Range',
    difficulty: 1,
    q: 'A factory recorded the following daily defect counts over nine shifts: 6, 4, 9, 4, 11, 7, 4, 9, 13. What is the sum of the dataset’s mode and range?',
    choices: ['13', '11', '15', '17'],
    ans: 0,
    explain: 'The most frequent value (mode) is 4 (appears three times). The range is max − min = 13 − 4 = 9. Their sum is 4 + 9 = 13.',
    check: { expr: '4 + (13 - 4)', expected: 13 }
  },

  // --- prep-computing (8) ---
  {
    id: 'orig-vsb-cmp-001',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'Binary to Hexadecimal',
    difficulty: 2,
    q: 'What is the hexadecimal equivalent of the unsigned 8-bit binary value 11011010₂?',
    choices: ['C9₁₆', 'DB₁₆', 'DA₁₆', 'BA₁₆'],
    ans: 2,
    explain: 'Split into 4-bit nibbles: 1101₂ = 13 = D₁₆, and 1010₂ = 10 = A₁₆. Combining them gives DA₁₆ (decimal 218).',
    check: { expr: '0b11011010', expected: 218 }
  },
  {
    id: 'orig-vsb-cmp-002',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'Network Transfer Time',
    difficulty: 2,
    q: 'Ignoring protocol overhead and using decimal units (1 MB = 8 megabits), how many seconds does it take to upload a 150 MB video over a steady 40 Mbps link?',
    choices: ['3.75 s', '30 s', '15 s', '60 s'],
    ans: 1,
    explain: 'Convert megabytes to megabits: 150 MB × 8 = 1,200 Mb. Time = 1,200 Mb ÷ 40 Mbps = 30 seconds.',
    check: { expr: '(150 * 8) / 40', expected: 30 }
  },
  {
    id: 'orig-vsb-cmp-003',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'Memory Hierarchy Storage',
    difficulty: 1,
    q: 'Which component retains data when power is switched off, allows repeated read/write updates, and offers much faster random access than a spinning magnetic hard disk?',
    choices: ['L1 CPU Cache', 'Dynamic RAM (DRAM)', 'Mask ROM', 'Solid-State Drive (SSD)'],
    ans: 3,
    explain: 'L1 cache and DRAM are volatile (lose contents without power), while Mask ROM cannot be rewritten. An SSD is non-volatile, rewritable, and far faster at random access than a mechanical HDD.',
  },
  {
    id: 'orig-vsb-cmp-004',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'OS CPU Scheduling (SJF)',
    difficulty: 3,
    q: 'Three processes P1, P2, and P3 all arrive together at t = 0 with CPU burst times of 10 ms, 6 ms, and 3 ms respectively. Using non-preemptive Shortest Job First (SJF) scheduling, what is the average waiting time across the three processes?',
    choices: ['4 ms', '3 ms', '5 ms', '6.33 ms'],
    ans: 0,
    explain: 'SJF runs shortest bursts first: P3 (0–3 ms), P2 (3–9 ms), P1 (9–19 ms). Individual waiting times are 0, 3, and 9 ms, whose average is (0 + 3 + 9) / 3 = 4 ms.',
    check: { expr: '(0 + 3 + 9) / 3', expected: 4 }
  },
  {
    id: 'orig-vsb-cmp-005',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'Network Protocols (DNS)',
    difficulty: 1,
    q: 'When a user types a web address into a browser for the first time with an empty local cache, which protocol is normally queried first to resolve the domain name into an IP address?',
    choices: ['HTTP', 'DNS', 'SMTP', 'ARP'],
    ans: 1,
    explain: 'DNS (Domain Name System) translates human-readable domain names into IP addresses so the client can subsequently establish a TCP connection and send HTTP requests.',
  },
  {
    id: 'orig-vsb-cmp-006',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'Big-O Loop Analysis',
    difficulty: 3,
    q: 'What is the tight worst-case time complexity of a nested loop where the outer index i runs from 1 to n (incrementing by 1) and the inner index j starts at 1 and doubles each iteration while j < n?',
    choices: ['O(n)', 'O(log n)', 'O(n²)', 'O(n log n)'],
    ans: 3,
    explain: 'The outer loop executes n times. Because j doubles each step (1, 2, 4, …), the inner loop runs O(log n) times per outer iteration. Multiplying gives O(n log n).',
  },
  {
    id: 'orig-vsb-cmp-007',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'Boolean Logic De Morgan',
    difficulty: 2,
    q: 'By De Morgan’s laws, which Boolean expression is logically identical to !(A && B) for all truth values of A and B?',
    choices: ['!A && !B', '!(A || B)', '!A || !B', 'A || !B'],
    ans: 2,
    explain: 'Negating a conjunction distributes the negation to each operand and flips AND to OR: !(A && B) ≡ !A || !B.',
  },
  {
    id: 'orig-vsb-cmp-008',
    subject: 'subjects',
    chapter: 'prep-computing',
    topic: 'Pseudocode Execution Trace',
    difficulty: 2,
    q: 'Trace the following pseudocode: set x = 2 and sum = 0. Loop k from 1 to 4: if k is even, add (x * k) to sum; otherwise, add k to sum. What is the final value of sum?',
    choices: ['16', '14', '18', '12'],
    ans: 0,
    explain: 'Step through k = 1..4: k=1 (odd) → 0+1=1; k=2 (even) → 1+(2×2)=5; k=3 (odd) → 5+3=8; k=4 (even) → 8+(2×4)=16.',
    check: { expr: '1 + (2 * 2) + 3 + (2 * 4)', expected: 16 }
  },

  // --- prep-accounts (8) ---
  {
    id: 'orig-vsb-acc-001',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Accounting Equation Impact',
    difficulty: 1,
    q: 'A sole proprietorship reports assets of ₹12,40,000 and owner’s equity of ₹7,90,000. It immediately borrows ₹1,50,000 in cash from a bank. What are its total liabilities after taking the loan?',
    choices: ['₹4,50,000', '₹6,00,000', '₹7,50,000', '₹5,40,000'],
    ans: 1,
    explain: 'Initial liabilities = 12,40,000 − 7,90,000 = ₹4,50,000. The bank loan adds ₹1,50,000 to both Cash (asset) and Liabilities, raising total liabilities to ₹6,00,000.',
    check: { expr: '(1240000 - 790000) + 150000', expected: 600000 }
  },
  {
    id: 'orig-vsb-acc-002',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Accrual vs Cash Timing',
    difficulty: 2,
    q: 'During December, a consulting firm completes work worth ₹90,000 on credit (payable in January) and pays ₹25,000 cash in advance for January’s office rent. Under accrual accounting, what net profit impact (revenue minus expense) from these two events is recognised in December?',
    choices: ['₹65,000', '₹0', '₹90,000', '₹1,15,000'],
    ans: 2,
    explain: 'Accrual accounting recognises ₹90,000 revenue when earned in December regardless of cash receipt. January’s prepaid rent is recorded as a current asset until January, so December expense is ₹0.',
    check: { expr: '90000 - 0', expected: 90000 }
  },
  {
    id: 'orig-vsb-acc-003',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Gross vs Net Profit Margin',
    difficulty: 2,
    q: 'A distributor reports net sales of ₹5,00,000, cost of goods sold of ₹3,20,000, and combined operating, interest, and tax expenses of ₹1,05,000. What is its net profit margin?',
    choices: ['36%', '21%', '18%', '15%'],
    ans: 3,
    explain: 'Gross profit = 5,00,000 − 3,20,000 = ₹1,80,000 (36% gross margin). Subtracting ₹1,05,000 of remaining expenses leaves net profit of ₹75,000. Net margin = (75,000 / 5,00,000) × 100 = 15%.',
    check: { expr: '((500000 - 320000 - 105000) / 500000) * 100', expected: 15 }
  },
  {
    id: 'orig-vsb-acc-004',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Markup to Margin Conversion',
    difficulty: 3,
    q: 'A boutique sets selling prices using a 25% markup on cost. What gross profit margin percentage on selling price does this pricing rule produce?',
    choices: ['20%', '25%', '16.7%', '33.3%'],
    ans: 0,
    explain: 'Take cost = 100. A 25% markup sets selling price at 125 and gross profit at 25. Margin on selling price = (25 / 125) × 100 = 20%.',
    check: { expr: '(25 / 125) * 100', expected: 20 }
  },
  {
    id: 'orig-vsb-acc-005',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'WDV Depreciation Book Value',
    difficulty: 3,
    q: 'A delivery van is purchased for ₹6,00,000 and depreciated at 20% per year using the Written Down Value (WDV) method. What is its net book value at the end of Year 2?',
    choices: ['₹3,60,000', '₹3,84,000', '₹4,20,000', '₹4,80,000'],
    ans: 1,
    explain: 'Under WDV, each year’s depreciation applies to the opening book value. Year 1 ending value = 6,00,000 × 0.8 = ₹4,80,000. Year 2 ending value = 4,80,000 × 0.8 = ₹3,84,000 (whereas straight-line would leave ₹3,60,000).',
    check: { expr: '(600000 * 80 * 80) / 10000', expected: 384000 }
  },
  {
    id: 'orig-vsb-acc-006',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'FIFO vs LIFO Inflation Effect',
    difficulty: 2,
    q: 'During a period of steadily rising supplier prices, how does FIFO (First-In, First-Out) inventory valuation compare with LIFO (Last-In, First-Out)?',
    choices: [
      'Higher COGS and lower ending inventory',
      'Lower COGS and lower ending inventory',
      'Lower COGS and higher ending inventory',
      'Identical COGS and identical gross profit'
    ],
    ans: 2,
    explain: 'When prices climb, FIFO expenses older, cheaper purchases first into COGS, while leaving newer, pricier units in ending inventory—resulting in lower COGS, higher ending inventory, and higher gross profit than LIFO.',
  },
  {
    id: 'orig-vsb-acc-007',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Capital vs Revenue Expenditure',
    difficulty: 1,
    q: 'Which of the following payments by a printing business is classified as capital expenditure?',
    choices: [
      'Monthly electricity bill for the press floor',
      'Annual renewal of building fire insurance',
      'Routine ink cartridge and lubrication supplies',
      'Installing an automated feeder that doubles press capacity'
    ],
    ans: 3,
    explain: 'Capital expenditure creates or substantially enhances long-term earning capacity of a fixed asset. Utilities, insurance, and routine maintenance are recurring revenue expenditures expensed in the period.',
  },
  {
    id: 'orig-vsb-acc-008',
    subject: 'subjects',
    chapter: 'prep-accounts',
    topic: 'Current Ratio Calculation',
    difficulty: 1,
    q: 'A firm lists Cash ₹1,20,000, Accounts Receivable ₹1,80,000, Inventory ₹1,50,000, Machinery ₹8,00,000, Accounts Payable ₹1,60,000, and a Short-Term Bank Loan ₹90,000. What is its current ratio?',
    choices: ['1.8', '1.2', '5.0', '2.5'],
    ans: 0,
    explain: 'Current Assets exclude non-current Machinery: 1,20,000 + 1,80,000 + 1,50,000 = ₹4,50,000. Current Liabilities = 1,60,000 + 90,000 = ₹2,50,000. Current ratio = 4,50,000 / 2,50,000 = 1.8.',
    check: { expr: '(120000 + 180000 + 150000) / (160000 + 90000)', expected: 1.8 }
  },

  // --- prep-geography (8) ---
  {
    id: 'orig-vsb-geo-001',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Map Scale Ground Distance',
    difficulty: 1,
    q: 'On a trail map drawn to a representative fraction of 1 : 25,000, a boardwalk measures 12 cm long. What is its actual length on the ground?',
    choices: ['2.5 km', '3 km', '4.8 km', '30 km'],
    ans: 1,
    explain: 'Actual distance = 12 cm × 25,000 = 3,00,000 cm. Since 1 km = 1,00,000 cm, the boardwalk is 3 km long.',
    check: { expr: '(12 * 25000) / 100000', expected: 3 }
  },
  {
    id: 'orig-vsb-geo-002',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Slope Gradient Percentage',
    difficulty: 2,
    q: 'A mountain track rises steadily from 620 m to 1,020 m elevation over a horizontal map distance of 2 km. What is the slope gradient expressed as a percentage?',
    choices: ['10%', '15%', '20%', '25%'],
    ans: 2,
    explain: 'Vertical rise = 1,020 − 620 = 400 m. Horizontal run = 2 km = 2,000 m. Gradient percentage = (400 / 2,000) × 100 = 20%.',
    check: { expr: '((1020 - 620) / 2000) * 100', expected: 20 }
  },
  {
    id: 'orig-vsb-geo-003',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Contour Line Spacing',
    difficulty: 1,
    q: 'On a topographic map with a uniform 20 m contour interval, adjacent contour lines appear packed tightly in Section A and spaced widely apart in Section B. What does this contrast show?',
    choices: [
      'Section A is a flat valley floor and Section B is a cliff',
      'Section A is below sea level and Section B is a plateau',
      'Section A has greater horizontal distance per rise',
      'Section A has a steep slope and Section B has a gentle slope'
    ],
    ans: 3,
    explain: 'Because each line gap represents the same vertical change (20 m), tightly packed contours signal rapid elevation change over a short horizontal distance (steep slope), while wide spacing signals a gentle slope.',
  },
  {
    id: 'orig-vsb-geo-004',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Longitude Time Conversion (IST)',
    difficulty: 2,
    q: 'Indian Standard Time (IST) corresponds to 82.5°E longitude (UTC+05:30). When clocks read 14:00 IST, what is the local solar time at 30°W longitude?',
    choices: ['06:30', '07:30', '08:30', '21:30'],
    ans: 0,
    explain: 'The longitudinal span between 82.5°E and 30°W is 82.5 + 30 = 112.5°. At 15° per hour, 112.5° / 15 = 7.5 hours west (behind IST). Subtracting 7.5 hours from 14:00 gives 06:30.',
    check: { expr: '14 - (82.5 + 30) / 15', expected: 6.5 }
  },
  {
    id: 'orig-vsb-geo-005',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'International Date Line Crossing',
    difficulty: 3,
    q: 'A ship sails eastward across the International Date Line (from the Eastern Hemisphere into the Western Hemisphere) late on Tuesday evening. Ignoring travel time, which calendar day does the crew enter immediately across the line?',
    choices: ['Wednesday', 'Monday', 'Thursday', 'Tuesday noon'],
    ans: 1,
    explain: 'West of the line (Eastern Hemisphere, ~UTC+12) is nearly a full day ahead of east of the line (Western Hemisphere, ~UTC−12). Crossing eastward requires turning the calendar back one day—from Tuesday to Monday.',
  },
  {
    id: 'orig-vsb-geo-006',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Latitude Climate Zones',
    difficulty: 1,
    q: 'Which major heat zone spans the belt between the Tropic of Cancer (23.5°N) and the Tropic of Capricorn (23.5°S), where the noon Sun stands directly overhead at least once each year?',
    choices: ['North Temperate Zone', 'Subarctic Zone', 'Torrid (Tropical) Zone', 'Frigid Zone'],
    ans: 2,
    explain: 'Because Earth’s axial tilt is roughly 23.5°, only latitudes between 23.5°N and 23.5°S experience the overhead zenith Sun. That band forms the Torrid (Tropical) Zone.',
  },
  {
    id: 'orig-vsb-geo-007',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Compass Back Bearing',
    difficulty: 2,
    q: 'A field surveyor walks from Station P to Station Q along a forward compass bearing of 125°. What is the back bearing from Station Q straight back to Station P?',
    choices: ['235°', '055°', '325°', '305°'],
    ans: 3,
    explain: 'A back bearing reverses the direction by 180°. Since the forward bearing (125°) is less than 180°, add 180°: 125° + 180° = 305°.',
    check: { expr: '125 + 180', expected: 305 }
  },
  {
    id: 'orig-vsb-geo-008',
    subject: 'subjects',
    chapter: 'prep-geography',
    topic: 'Fluvial Landforms (Meanders)',
    difficulty: 2,
    q: 'On a low-gradient floodplain, erosion along the outer banks of a sharp river bend eventually slices through the narrow neck of land, and silt plugs the bypassed curve. What crescent-shaped waterbody remains?',
    choices: ['Oxbow lake', 'Alluvial fan', 'Cirque tarn', 'Estuary bar'],
    ans: 0,
    explain: 'When a meandering river cuts across the neck of a loop and seals off the abandoned bend with sediment, the isolated crescent-shaped channel becomes an oxbow lake.',
  }
];
