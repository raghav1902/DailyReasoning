// Batch F: Original Quantitative Aptitude (TSD, Time & Work, Mixtures, Algebra, Probability, Mensuration, Geometry)
// 60 hand-crafted, non-templated MCQs with original real-world scenarios and verified arithmetic checks.
export const BATCH_QUANT_F = [
  // --- tsd (9) ---
  {
    id: 'orig-qf-tsd-001', subject: 'quant', chapter: 'tsd', topic: 'Overtaking Trains', difficulty: 2,
    q: 'On parallel northbound tracks, a 150 m intercity train travelling at 90 km/h approaches from behind a 210 m freight convoy moving at 54 km/h. How many seconds elapse from the moment the intercity nose aligns with the freight tail until the intercity clears the freight nose completely?',
    choices: ['36 seconds', '24 seconds', '30 seconds', '42 seconds'], ans: 0,
    explain: 'Because both trains move in the same direction, relative speed is 90 − 54 = 36 km/h. Converting to m/s: 36 × 5/18 = 10 m/s. To overtake completely, the faster train must cover both lengths: 150 + 210 = 360 m. Time = 360 / 10 = 36 seconds.',
    check: { expr: '(150 + 210) / ((90 - 54) * 5 / 18)', expected: 36 }
  },
  {
    id: 'orig-qf-tsd-002', subject: 'quant', chapter: 'tsd', topic: 'Head-On Relative Speed', difficulty: 2,
    q: 'Two inspection drones launch simultaneously at 09:00 from substations 345 km apart and fly straight toward each other—the northern drone at 65 km/h and the southern drone at 50 km/h. How far from the northern substation do they pass each other?',
    choices: ['150 km', '172.5 km', '210 km', '195 km'], ans: 3,
    explain: 'Flying head-on, their closing speed is 65 + 50 = 115 km/h. They meet after 345 / 115 = 3 hours. During those 3 hours, the northern drone travels 65 × 3 = 195 km from its substation.',
    check: { expr: '65 * (345 / (65 + 50))', expected: 195 }
  },
  {
    id: 'orig-qf-tsd-003', subject: 'quant', chapter: 'tsd', topic: 'Boat Round-Trip in Current', difficulty: 2,
    q: 'A river tugboat cruises at 15 km/h in still water. It completes a full round trip between two jetties 40 km apart in exactly 6 hours. What is the speed of the river current?',
    choices: ['3 km/h', '5 km/h', '4 km/h', '6 km/h'], ans: 1,
    explain: 'Let the current speed be c km/h. Round-trip time gives 40/(15 + c) + 40/(15 − c) = 6. Combining fractions: 40(30) / (225 − c²) = 6 ⇒ 1,200 = 6(225 − c²) ⇒ 225 − c² = 200 ⇒ c² = 25, so c = 5 km/h. (Check: 40/20 + 40/10 = 2 + 4 = 6 hours.)',
    check: { expr: 'Math.sqrt(15**2 - (2 * 40 * 15) / 6)', expected: 5 }
  },
  {
    id: 'orig-qf-tsd-004', subject: 'quant', chapter: 'tsd', topic: 'Moving Walkway', difficulty: 3,
    q: 'At an airport terminal, a traveller walks across a stationary 120 m moving walkway in 40 seconds. When the walkway is running forward and she stands still, it carries her the full 120 m in 60 seconds. How many seconds does she take if she walks at her steady pace while the walkway runs forward?',
    choices: ['20 seconds', '28 seconds', '24 seconds', '30 seconds'], ans: 2,
    explain: 'Her walking speed is 120 / 40 = 3 m/s, and the walkway speed is 120 / 60 = 2 m/s. Walking with the moving belt adds the rates to 3 + 2 = 5 m/s, so crossing 120 m takes 120 / 5 = 24 seconds.',
    check: { expr: '120 / (120/40 + 120/60)', expected: 24 }
  },
  {
    id: 'orig-qf-tsd-005', subject: 'quant', chapter: 'tsd', topic: 'Circular Track Return Together', difficulty: 3,
    q: 'Three endurance cyclists launch together from the finish line of a 600 m velodrome and pedal in the same direction at steady speeds of 10 m/s, 12 m/s, and 15 m/s. After how many seconds are all three next aligned at that exact finish line?',
    choices: ['300 seconds', '600 seconds', '480 seconds', '720 seconds'], ans: 1,
    explain: 'Individual lap times are 600/10 = 60 s, 600/12 = 50 s, and 600/15 = 40 s. They return simultaneously at the finish line at LCM(60, 50, 40). Prime factorising: 60 = 2² × 3 × 5, 50 = 2 × 5², and 40 = 2³ × 5. The LCM is 2³ × 3 × 5² = 8 × 3 × 25 = 600 seconds.',
    check: { expr: '8 * 3 * 25', expected: 600 }
  },
  {
    id: 'orig-qf-tsd-006', subject: 'quant', chapter: 'tsd', topic: 'Race Head-Start', difficulty: 2,
    q: 'In a 400 m sprint, Priya gives Sanjay a 40 m head start and still finishes 10 seconds ahead of him. If Sanjay maintains a steady speed of 6 m/s, what is Priya’s speed?',
    choices: ['8 m/s', '7 m/s', '7.5 m/s', '8.5 m/s'], ans: 0,
    explain: 'With a 40 m head start, Sanjay runs 400 − 40 = 360 m. At 6 m/s, he takes 360 / 6 = 60 seconds. Priya finishes 10 seconds earlier, running 400 m in 50 seconds, so her speed is 400 / 50 = 8 m/s.',
    check: { expr: '400 / ((400 - 40) / 6 - 10)', expected: 8 }
  },
  {
    id: 'orig-qf-tsd-007', subject: 'quant', chapter: 'tsd', topic: 'Stoppage Time per Hour', difficulty: 1,
    q: 'A regional shuttle averages 80 km/h when running non-stop, but including station halts its overall average speed drops to 60 km/h. On average, how many minutes per hour does the shuttle spend stopped?',
    choices: ['12 minutes', '18 minutes', '20 minutes', '15 minutes'], ans: 3,
    explain: 'Every hour, halts cost the shuttle 80 − 60 = 20 km of travel distance. At its moving pace of 80 km/h, covering 20 km would take 20 / 80 = 1/4 hour, which equals 15 minutes stopped per hour.',
    check: { expr: '((80 - 60) / 80) * 60', expected: 15 }
  },
  {
    id: 'orig-qf-tsd-008', subject: 'quant', chapter: 'tsd', topic: 'Variable-Speed Legs', difficulty: 1,
    q: 'A touring cyclist rides 45 km along a coastal flat at 15 km/h, climbs 40 km uphill at 10 km/h, and descends the final 35 km at 35 km/h. What is the cyclist’s average speed for the entire route?',
    choices: ['16 km/h', '18 km/h', '15 km/h', '20 km/h'], ans: 2,
    explain: 'Compute time per leg: 45/15 = 3 h, 40/10 = 4 h, and 35/35 = 1 h, totalling 8 hours. Total distance is 45 + 40 + 35 = 120 km. Average speed = total distance ÷ total time = 120 / 8 = 15 km/h (avoid simply averaging 15, 10, and 35).',
    check: { expr: '(45 + 40 + 35) / (45/15 + 40/10 + 35/35)', expected: 15 }
  },
  {
    id: 'orig-qf-tsd-009', subject: 'quant', chapter: 'tsd', topic: 'Circular Track Same Direction', difficulty: 3,
    q: 'Two autonomous warehouse carts depart together from the same charging bay on a 450 m closed loop and travel in the same direction at 5 m/s and 8 m/s. How many seconds after leaving do they meet on the loop for the second time?',
    choices: ['150 seconds', '300 seconds', '225 seconds', '450 seconds'], ans: 1,
    explain: 'Moving the same way, the faster cart gains 8 − 5 = 3 m/s relative to the slower cart. It laps the slower cart once (450 m gained) in 450 / 3 = 150 seconds. Therefore, the second meeting happens after 2 × 150 = 300 seconds.',
    check: { expr: '2 * (450 / (8 - 5))', expected: 300 }
  },

  // --- time-work (9) ---
  {
    id: 'orig-qf-tw-001', subject: 'quant', chapter: 'time-work', topic: 'Worker Leaves Before Finish', difficulty: 2,
    q: 'Dev can audit a company ledger alone in 16 days, while Kavya can audit it alone in 24 days. They begin together, but Kavya leaves 6 days before the audit is completed. How many total days does the audit take from start to finish?',
    choices: ['10 days', '11 days', '13.5 days', '12 days'], ans: 3,
    explain: 'Take total work = LCM(16, 24) = 48 units. Dev does 3 units/day and Kavya does 2 units/day. Pretend Kavya had stayed for those final 6 days: she would have added 6 × 2 = 12 extra units, raising the virtual work to 48 + 12 = 60 units. At a combined rate of 5 units/day, total duration = 60 / 5 = 12 days.',
    check: { expr: '(48 + 6 * 2) / (3 + 2)', expected: 12 }
  },
  {
    id: 'orig-qf-tw-002', subject: 'quant', chapter: 'time-work', topic: 'Worker Joins Late', difficulty: 2,
    q: 'A mason can lay a courtyard wall alone in 24 days. He works by himself for 4 days, then a helper joins him and together they finish the remainder in 8 more days. How many days would the helper need to lay the entire wall alone?',
    choices: ['16 days', '12 days', '18 days', '20 days'], ans: 0,
    explain: 'Across the entire job, the mason works 4 + 8 = 12 days, completing 12/24 = 1/2 of the wall. The helper therefore builds the other 1/2 in 8 days, meaning the helper alone would need 8 × 2 = 16 days for the full wall.',
    check: { expr: '8 / (1 - (4 + 8) / 24)', expected: 16 }
  },
  {
    id: 'orig-qf-tw-003', subject: 'quant', chapter: 'time-work', topic: 'Three-Pipe Alternating Drain', difficulty: 3,
    q: 'Pipe A fills a cooling tank in 6 hours, Pipe B fills it in 12 hours, and Drain C empties a full tank in 8 hours. Starting empty, A and B run together during every odd-numbered hour (1st, 3rd, …), while Drain C alone opens during every even-numbered hour (2nd, 4th, …). After how many hours is the tank first completely full?',
    choices: ['14 hours', '15 hours', '13 hours', '16 hours'], ans: 2,
    explain: 'Set capacity = LCM(6, 12, 8) = 24 units. Rates are A = +4, B = +2 (together +6/hr), and C = −3/hr. Each 2-hour cycle nets 6 − 3 = +3 units. Leave room for the final fill surge: after 6 full cycles (12 hours), the tank holds 6 × 3 = 18 units. In Hour 13 (an odd hour), A and B add 6 units, filling it to exactly 24 units before Drain C ever opens again.',
    check: { expr: '((24 - 6) / (6 - 3)) * 2 + 1', expected: 13 }
  },
  {
    id: 'orig-qf-tw-004', subject: 'quant', chapter: 'time-work', topic: 'Efficiency Ratio', difficulty: 1,
    q: 'Suman works 25% faster than Rohit. If Rohit alone needs 25 days to compile a quarterly catalogue, how many days will Suman alone need?',
    choices: ['18 days', '20 days', '18.75 days', '22 days'], ans: 1,
    explain: 'Suman’s efficiency relative to Rohit is 125 : 100 = 5 : 4. Because time is inversely proportional to efficiency for identical work, Suman takes 25 × (4/5) = 20 days.',
    check: { expr: '25 / 1.25', expected: 20 }
  },
  {
    id: 'orig-qf-tw-005', subject: 'quant', chapter: 'time-work', topic: 'Piece-Rate Wage Split', difficulty: 2,
    q: 'A furniture studio offers ₹9,600 for assembling a batch of chairs. Anil alone takes 10 days, Bina alone takes 15 days, and with Chetan joining from day one all three finish the batch together in 5 days. What is Chetan’s fair share of the fee?',
    choices: ['₹1,600', '₹1,200', '₹2,000', '₹2,400'], ans: 0,
    explain: 'Take total work = LCM(10, 15, 5) = 30 units. Daily rates: Anil = 3, Bina = 2, and all three together = 30 / 5 = 6. Thus Chetan contributes 6 − 3 − 2 = 1 unit/day, which is 1/6 of the total effort. His share = ₹9,600 × (1/6) = ₹1,600.',
    check: { expr: '9600 * (1/5 - 1/10 - 1/15) * 5', expected: 1600 }
  },
  {
    id: 'orig-qf-tw-006', subject: 'quant', chapter: 'time-work', topic: 'Negative Work', difficulty: 2,
    q: 'A bricklayer can raise a boundary wall in 8 days, whereas a demolition trainee can knock the full wall down in 24 days. Starting from empty ground, the bricklayer works alone for 4 days; then the trainee starts demolishing while the bricklayer keeps building. How many more days are needed to finish the wall?',
    choices: ['4 days', '5 days', '8 days', '6 days'], ans: 3,
    explain: 'Set work = LCM(8, 24) = 24 units. Build rate = +3/day and demolition rate = −1/day, giving a net +2 units/day once both act. After 4 days alone, 4 × 3 = 12 units stand, leaving 12 units. At net +2 units/day, completion takes 12 / 2 = 6 more days.',
    check: { expr: '(24 - 4 * 3) / (3 - 1)', expected: 6 }
  },
  {
    id: 'orig-qf-tw-007', subject: 'quant', chapter: 'time-work', topic: 'Alternating Three-Person Cycle', difficulty: 3,
    q: 'Three calligraphers P, Q, and R can finish an invitation set alone in 8, 12, and 16 days respectively. Working one person per day in the repeating order P, Q, R, P, Q, R…, how many total days are required to complete the set?',
    choices: ['10 days', '10.5 days', '10.75 days', '11.25 days'], ans: 2,
    explain: 'Set work = LCM(8, 12, 16) = 48 units. Daily rates: P = 6, Q = 4, R = 3. One 3-day cycle produces 6 + 4 + 3 = 13 units. Three cycles (9 days) finish 3 × 13 = 39 units, leaving 9 units. On Day 10, P completes 6 units (3 left). On Day 11, Q finishes those 3 units in 3/4 = 0.75 day. Total time = 10.75 days.',
    check: { expr: '3 * 3 + 1 + (48 - 3 * (6 + 4 + 3) - 6) / 4', expected: 10.75 }
  },
  {
    id: 'orig-qf-tw-008', subject: 'quant', chapter: 'time-work', topic: 'Group Work Equivalence', difficulty: 3,
    q: 'If 3 men and 4 women can harvest a plot in 6 days, while 2 men and 2 women can harvest the same plot in 10 days, how many days will 1 man and 3 women take to harvest it?',
    choices: ['8 days', '12 days', '10 days', '15 days'], ans: 1,
    explain: 'Let m and w denote daily rates. Equating total work: 6(3m + 4w) = 10(2m + 2w) ⇒ 18m + 24w = 20m + 20w ⇒ 2m = 4w ⇒ m = 2w. Total work = 6(3·2w + 4w) = 60w. A team of 1 man and 3 women works at 2w + 3w = 5w/day, finishing in 60w / 5w = 12 days.',
    check: { expr: '60 / (1 * 2 + 3 * 1)', expected: 12 }
  },
  {
    id: 'orig-qf-tw-009', subject: 'quant', chapter: 'time-work', topic: 'Inverse Worker-Days Scaling', difficulty: 1,
    q: 'Eighteen technicians need 12 days to install solar inverters across a campus. Working at the same individual rate, how many days would 24 technicians need for an identical installation?',
    choices: ['8 days', '10 days', '16 days', '9 days'], ans: 3,
    explain: 'Total effort is constant at 18 × 12 = 216 technician-days. Dividing across 24 technicians gives 216 / 24 = 9 days.',
    check: { expr: '(18 * 12) / 24', expected: 9 }
  },

  // --- mixtures (8) ---
  {
    id: 'orig-qf-mix-001', subject: 'quant', chapter: 'mixtures', topic: 'Three-Component Average Cost', difficulty: 2,
    q: 'A spice merchant blends 4 kg of cinnamon at ₹450/kg, 6 kg of cloves at ₹700/kg, and 10 kg of cardamom husk at ₹200/kg. What is the cost price per kilogram of the resulting blend?',
    choices: ['₹400/kg', '₹380/kg', '₹425/kg', '₹450/kg'], ans: 0,
    explain: 'Total cost = (4 × 450) + (6 × 700) + (10 × 200) = 1,800 + 4,200 + 2,000 = ₹8,000. Total mass = 4 + 6 + 10 = 20 kg. Blended cost = 8,000 / 20 = ₹400/kg.',
    check: { expr: '(4*450 + 6*700 + 10*200) / (4 + 6 + 10)', expected: 400 }
  },
  {
    id: 'orig-qf-mix-002', subject: 'quant', chapter: 'mixtures', topic: 'Partial Draw and Refill Twice', difficulty: 3,
    q: 'A 40-litre vat holds honey and water in the ratio 3 : 1. Eight litres of the mixture are drawn out and replaced with 8 litres of pure water, and the exact same draw-and-refill is repeated once more. How many litres of honey remain?',
    choices: ['18 L', '20.4 L', '19.2 L', '24 L'], ans: 2,
    explain: 'Initial honey = 40 × (3/4) = 30 L. Each draw of 8 L removes 8/40 = 1/5 of whatever honey is present, retaining 4/5 = 0.8 each time. Adding water adds no honey. After two cycles: 30 × 0.8² = 30 × 0.64 = 19.2 L.',
    check: { expr: '30 * ((40 - 8) / 40) ** 2', expected: 19.2 }
  },
  {
    id: 'orig-qf-mix-003', subject: 'quant', chapter: 'mixtures', topic: 'Spirit-Water Ratio Flip', difficulty: 2,
    q: 'A 56-litre carboy holds spirit and water in the ratio 5 : 2. How many litres of pure water must be added to flip the ratio of spirit to water to 2 : 5?',
    choices: ['60 L', '84 L', '72 L', '96 L'], ans: 1,
    explain: 'Initially, spirit = 56 × (5/7) = 40 L and water = 56 × (2/7) = 16 L. Spirit remains unchanged at 40 L. For spirit : water = 2 : 5, water must become 40 × (5/2) = 100 L. Water to add = 100 − 16 = 84 L.',
    check: { expr: '(56 * 5 / 7) * (5 / 2) - (56 * 2 / 7)', expected: 84 }
  },
  {
    id: 'orig-qf-mix-004', subject: 'quant', chapter: 'mixtures', topic: 'Milkman Water Profit', difficulty: 2,
    q: 'A dairy seller purchases pure milk at ₹60/litre, blends 1 litre of free water into every 4 litres of pure milk, and sells the diluted milk at ₹54/litre. What is his overall profit percentage?',
    choices: ['10%', '15%', '20%', '12.5%'], ans: 3,
    explain: 'Four litres of pure milk cost 4 × 60 = ₹240. Adding 1 L of free water yields 5 L of mixture at the same cost of ₹240. Selling all 5 L at ₹54/L brings ₹270, a profit of ₹30. Profit % = (30 / 240) × 100 = 12.5%.',
    check: { expr: '((5 * 54 - 4 * 60) / (4 * 60)) * 100', expected: 12.5 }
  },
  {
    id: 'orig-qf-mix-005', subject: 'quant', chapter: 'mixtures', topic: 'Alloy Melting Weights', difficulty: 3,
    q: 'Brass X contains 60% copper and Brass Y contains 85% copper. How many kilograms of Brass X must be melted with Brass Y to produce exactly 50 kg of an alloy that is 70% copper?',
    choices: ['30 kg', '20 kg', '25 kg', '35 kg'], ans: 0,
    explain: 'By alligation around the target 70%: Brass X : Brass Y = (85 − 70) : (70 − 60) = 15 : 10 = 3 : 2. Out of 50 kg total, Brass X supplies 50 × (3 / 5) = 30 kg.',
    check: { expr: '50 * (85 - 70) / (85 - 60)', expected: 30 }
  },
  {
    id: 'orig-qf-mix-006', subject: 'quant', chapter: 'mixtures', topic: 'Evaporating Solvent Concentration', difficulty: 2,
    q: 'An open evaporating pan holds 80 kg of fresh brine that is 5% salt by weight. How many kilograms of water must be boiled away so that the remaining brine becomes 8% salt by weight?',
    choices: ['24 kg', '28 kg', '30 kg', '32 kg'], ans: 2,
    explain: 'Only water evaporates; pure salt remains constant at 0.05 × 80 = 4 kg. For 4 kg to represent 8% of the new mass M, we need M = 4 / 0.08 = 50 kg. Therefore, water evaporated = 80 − 50 = 30 kg.',
    check: { expr: '80 - (0.05 * 80) / 0.08', expected: 30 }
  },
  {
    id: 'orig-qf-mix-007', subject: 'quant', chapter: 'mixtures', topic: 'Equal-Volume Ratio Blend', difficulty: 1,
    q: 'Two identical pitchers hold lemon concentrate and water in the ratios 3 : 2 and 7 : 3 respectively. When both pitchers are poured into a single dispenser, what percentage of the combined drink is lemon concentrate?',
    choices: ['60%', '65%', '62.5%', '67.5%'], ans: 1,
    explain: 'The first pitcher is 3/5 = 60% concentrate and the second is 7/10 = 70% concentrate. Mixing equal volumes averages their concentrations directly: (60% + 70%) / 2 = 65%.',
    check: { expr: '((3/5 + 7/10) / 2) * 100', expected: 65 }
  },
  {
    id: 'orig-qf-mix-008', subject: 'quant', chapter: 'mixtures', topic: 'Adding Pure Solute', difficulty: 1,
    q: 'A 20-litre drum of paint thinner contains 20% solvent and 80% base oil. How many litres of pure solvent must be stirred in to raise the solvent share to 50%?',
    choices: ['6 L', '8 L', '10 L', '12 L'], ans: 3,
    explain: 'Base oil stays fixed at 0.80 × 20 = 16 L, while initial solvent is 4 L. To reach a 50%–50% split, total solvent must match the 16 L of base oil. Add 16 − 4 = 12 L of pure solvent.',
    check: { expr: '20 * (1 - 0.20) - 20 * 0.20', expected: 12 }
  },

  // --- algebra (9) ---
  {
    id: 'orig-qf-alg-001', subject: 'quant', chapter: 'algebra', topic: 'Reciprocal Cube Identity', difficulty: 2,
    q: 'If y + 1/y = 4, what is the value of y³ + 1/y³?',
    choices: ['52', '48', '60', '76'], ans: 0,
    explain: 'Cube both sides using (a + b)³ = a³ + b³ + 3ab(a + b). Since y × (1/y) = 1, we get (y + 1/y)³ = y³ + 1/y³ + 3(y + 1/y). Substituting 4: 64 = y³ + 1/y³ + 12 ⇒ y³ + 1/y³ = 52.',
    check: { expr: '4**3 - 3 * 4', expected: 52 }
  },
  {
    id: 'orig-qf-alg-002', subject: 'quant', chapter: 'algebra', topic: 'Linear Word Problem', difficulty: 1,
    q: 'A campus bookshop sells hardcover novels at ₹250 each and paperbacks at ₹120 each. On Friday it sold 30 books in total, collecting ₹5,160. How many hardcover novels were sold?',
    choices: ['10', '15', '12', '18'], ans: 2,
    explain: 'Let h be the number of hardcovers, so paperbacks = 30 − h. Revenue equation: 250h + 120(30 − h) = 5,160 ⇒ 130h + 3,600 = 5,160 ⇒ 130h = 1,560 ⇒ h = 12 hardcovers.',
    check: { expr: '(5160 - 30 * 120) / (250 - 120)', expected: 12 }
  },
  {
    id: 'orig-qf-alg-003', subject: 'quant', chapter: 'algebra', topic: 'Quadratic Discriminant Bounds', difficulty: 2,
    q: 'For how many positive integers c does the quadratic equation x² − 10x + c = 0 possess two distinct real roots?',
    choices: ['23', '24', '25', '26'], ans: 1,
    explain: 'Two distinct real roots require a strictly positive discriminant: b² − 4ac > 0. Thus (−10)² − 4(1)(c) > 0 ⇒ 100 > 4c ⇒ c < 25. Counting positive integers from 1 through 24 gives 24 values.',
    check: { expr: '10**2 / 4 - 1', expected: 24 }
  },
  {
    id: 'orig-qf-alg-004', subject: 'quant', chapter: 'algebra', topic: 'AM-GM Minimum', difficulty: 3,
    q: 'For all positive real numbers x > 0, what is the minimum possible value of the expression 9x + 16/x?',
    choices: ['12', '25', '48', '24'], ans: 3,
    explain: 'By the AM-GM inequality on positive terms 9x and 16/x: (9x + 16/x) / 2 ≥ √(9x · 16/x) = √144 = 12. Multiplying by 2 gives 9x + 16/x ≥ 24, with equality attained when 9x = 16/x (i.e. x = 4/3).',
    check: { expr: '2 * Math.sqrt(9 * 16)', expected: 24 }
  },
  {
    id: 'orig-qf-alg-005', subject: 'quant', chapter: 'algebra', topic: 'AP Middle Term', difficulty: 2,
    q: 'An arithmetic progression contains exactly 15 terms, and the sum of all 15 terms is 420. What is the 8th term of this progression?',
    choices: ['28', '24', '26', '30'], ans: 0,
    explain: 'In any arithmetic progression with an odd number of terms, the average of all terms equals the middle term. Here the 8th term is the exact middle of 15 terms, so a₈ = 420 / 15 = 28.',
    check: { expr: '420 / 15', expected: 28 }
  },
  {
    id: 'orig-qf-alg-006', subject: 'quant', chapter: 'algebra', topic: 'Infinite GP Sum', difficulty: 3,
    q: 'A geometric progression of positive terms has first term 24 and third term 6. What is the sum to infinity of this progression?',
    choices: ['36', '42', '48', '72'], ans: 2,
    explain: 'Since a₃ = a₁r², we get r² = 6 / 24 = 1/4. Because all terms are positive, r = 1/2. The infinite sum is S∞ = a₁ / (1 − r) = 24 / (1 − 0.5) = 48.',
    check: { expr: '24 / (1 - Math.sqrt(6 / 24))', expected: 48 }
  },
  {
    id: 'orig-qf-alg-007', subject: 'quant', chapter: 'algebra', topic: 'Logarithm Change-of-Base', difficulty: 2,
    q: 'Evaluate the exact product: log₄(27) × log₃(8).',
    choices: ['3', '4.5', '4', '6'], ans: 1,
    explain: 'Apply the change-of-base identity logₐ(b) = ln(b)/ln(a): [ln(27)/ln(4)] × [ln(8)/ln(3)] = [3·ln(3) / (2·ln(2))] × [3·ln(2) / ln(3)]. Both ln(3) and ln(2) cancel cleanly, leaving (3 × 3) / 2 = 4.5.',
    check: { expr: 'Number(((Math.log(27) / Math.log(4)) * (Math.log(8) / Math.log(3))).toFixed(6))', expected: 4.5 }
  },
  {
    id: 'orig-qf-alg-008', subject: 'quant', chapter: 'algebra', topic: 'Modulus Inequality Integers', difficulty: 2,
    q: 'How many integers x satisfy the absolute value inequality |2x − 3| ≤ 7?',
    choices: ['6', '7', '9', '8'], ans: 3,
    explain: 'Unwrap the modulus: −7 ≤ 2x − 3 ≤ 7. Add 3 across all parts: −4 ≤ 2x ≤ 10. Divide by 2: −2 ≤ x ≤ 5. Counting every integer from −2 to 5 inclusive gives 5 − (−2) + 1 = 8 integers.',
    check: { expr: '((7 + 3) / 2) - ((-7 + 3) / 2) + 1', expected: 8 }
  },
  {
    id: 'orig-qf-alg-009', subject: 'quant', chapter: 'algebra', topic: 'Piecewise Function Evaluation', difficulty: 1,
    q: 'A function is defined piecewise by f(x) = x² + 1 for x < 2, and f(x) = 3x − 4 for x ≥ 2. What is the value of f(−3) + f(4)?',
    choices: ['18', '14', '16', '22'], ans: 0,
    explain: 'Check which branch applies to each input. Since −3 < 2, use the first rule: f(−3) = (−3)² + 1 = 9 + 1 = 10. Since 4 ≥ 2, use the second rule: f(4) = 3(4) − 4 = 8. Adding them gives 10 + 8 = 18.',
    check: { expr: '((-3)**2 + 1) + (3 * 4 - 4)', expected: 18 }
  },

  // --- probability (9) ---
  {
    id: 'orig-qf-prb-001', subject: 'quant', chapter: 'probability', topic: 'Conditional Probability', difficulty: 2,
    q: 'Out of 80 fellowship applicants, 50 hold a coding certificate, 30 speak French, and 20 have both credentials. If one applicant selected at random is known to hold a coding certificate, what is the probability that they also speak French?',
    choices: ['1/4', '3/8', '2/5', '2/3'], ans: 2,
    explain: 'Knowing the applicant holds a coding certificate restricts the sample space to those 50 candidates. Among those 50, exactly 20 speak French. Thus P(French | Coding) = 20 / 50 = 2/5.',
    check: { expr: '20 / 50', expected: 0.4 }
  },
  {
    id: 'orig-qf-prb-002', subject: 'quant', chapter: 'probability', topic: 'Bayes Two-Bag Intuition', difficulty: 3,
    q: 'Bag A holds 3 white and 1 black marble; Bag B holds 1 white and 3 black marbles. A bag is picked at random (equal chance for either), and a single marble drawn from it turns out to be white. What is the probability that the marble came from Bag A?',
    choices: ['1/2', '3/4', '2/3', '5/6'], ans: 1,
    explain: 'Use Bayes’ rule: P(W | A) = 3/4 and P(W | B) = 1/4, with P(A) = P(B) = 1/2. Overall P(W) = (1/2)(3/4) + (1/2)(1/4) = 1/2. Hence P(A | W) = [(1/2)(3/4)] / (1/2) = 3/4.',
    check: { expr: '(0.5 * 3/4) / (0.5 * 3/4 + 0.5 * 1/4)', expected: 0.75 }
  },
  {
    id: 'orig-qf-prb-003', subject: 'quant', chapter: 'probability', topic: 'Circular Permutations Restriction', difficulty: 2,
    q: 'Five chefs, including rivals Mira and Dev, are seated around a circular tasting table. Treating rotations as identical, in how many arrangements do Mira and Dev NOT sit next to each other?',
    choices: ['6', '18', '20', '12'], ans: 3,
    explain: 'Total circular arrangements of 5 people = (5 − 1)! = 24. To count forbidden seatings where Mira and Dev sit adjacent, bundle them into one block: 4 units arrange in a circle in (4 − 1)! = 6 ways, and the pair swaps internally in 2! = 2 ways, giving 12 forbidden seatings. Subtract: 24 − 12 = 12 valid arrangements.',
    check: { expr: '24 - 6 * 2', expected: 12 }
  },
  {
    id: 'orig-qf-prb-004', subject: 'quant', chapter: 'probability', topic: 'Letters Always Together', difficulty: 2,
    q: 'How many distinct arrangements can be formed from all letters of the word ORBIT such that the two vowels (O and I) always stay next to each other?',
    choices: ['48', '24', '36', '72'], ans: 0,
    explain: 'Bind O and I together as one single tile [OI]. Along with R, B, and T, we have 4 tiles that permute in 4! = 24 ways. Within the tile, O and I can appear as OI or IO (2! = 2 ways). Total = 24 × 2 = 48 arrangements.',
    check: { expr: '(4 * 3 * 2 * 1) * 2', expected: 48 }
  },
  {
    id: 'orig-qf-prb-005', subject: 'quant', chapter: 'probability', topic: 'Letters Never Together', difficulty: 3,
    q: 'How many distinct arrangements of the letters of the word PLANT keep the letters P and T separated (never adjacent)?',
    choices: ['48', '60', '72', '96'], ans: 2,
    explain: 'All 5 letters of PLANT are distinct, giving 5! = 120 total arrangements. Arrangements with P and T adjacent bundle (PT) with L, A, N: 4! × 2! = 24 × 2 = 48. Subtracting from the total yields 120 − 48 = 72 arrangements.',
    check: { expr: '120 - 24 * 2', expected: 72 }
  },
  {
    id: 'orig-qf-prb-006', subject: 'quant', chapter: 'probability', topic: 'Stars and Bars Distribution', difficulty: 3,
    q: 'In how many distinct ways can 6 identical gift vouchers be distributed among 3 volunteers if every volunteer must receive at least 1 voucher?',
    choices: ['6', '10', '15', '28'], ans: 1,
    explain: 'Satisfy the minimum first by handing 1 voucher to each volunteer, leaving 6 − 3 = 3 identical vouchers to allocate freely among the 3 volunteers. By stars and bars, the count is C(n + k − 1, k − 1) = C(3 + 3 − 1, 3 − 1) = C(5, 2) = 10 ways.',
    check: { expr: '(5 * 4) / 2', expected: 10 }
  },
  {
    id: 'orig-qf-prb-007', subject: 'quant', chapter: 'probability', topic: 'Expected Value Fair Game', difficulty: 2,
    q: 'A charity booth rolls one fair six-sided die. Rolling a 6 pays ₹120, rolling a 4 or 5 pays ₹60, and rolling 1, 2, or 3 pays ₹0. What ticket price makes the game strictly fair (zero expected net gain)?',
    choices: ['₹30', '₹45', '₹60', '₹40'], ans: 3,
    explain: 'A game is fair when ticket price equals expected payout: E = (1/6)(120) + (2/6)(60) + (3/6)(0) = 20 + 20 + 0 = ₹40.',
    check: { expr: '(1/6) * 120 + (2/6) * 60', expected: 40 }
  },
  {
    id: 'orig-qf-prb-008', subject: 'quant', chapter: 'probability', topic: 'Derangements', difficulty: 3,
    q: 'Four personalised invitation letters are slipped randomly into four labelled envelopes, one letter per envelope. In how many ways can every single letter end up in the wrong envelope?',
    choices: ['9', '6', '8', '12'], ans: 0,
    explain: 'This counts derangements of n = 4 items: D(4) = 4! × (1 − 1/1! + 1/2! − 1/3! + 1/4!) = 24 × (0 + 1/2 − 1/6 + 1/24) = 12 − 4 + 1 = 9 ways.',
    check: { expr: '24 * (1 - 1 + 1/2 - 1/6 + 1/24)', expected: 9 }
  },
  {
    id: 'orig-qf-prb-009', subject: 'quant', chapter: 'probability', topic: 'Card Draws Without Replacement', difficulty: 1,
    q: 'Two cards are drawn one after another without replacement from a standard 52-card deck. What is the probability that both cards are Aces?',
    choices: ['1/169', '2/221', '1/221', '1/52'], ans: 2,
    explain: 'The first draw hits an Ace with probability 4/52 = 1/13. That leaves 3 Aces among 51 remaining cards, so the second draw hits an Ace with probability 3/51 = 1/17. Combined probability = (1/13) × (1/17) = 1/221.',
    check: { expr: 'Number(((4 / 52) * (3 / 51)).toFixed(12))', expected: Number((1 / 221).toFixed(12)) }
  },

  // --- mensuration (8) ---
  {
    id: 'orig-qf-men-001', subject: 'quant', chapter: 'mensuration', topic: 'Cone Melted to Wire', difficulty: 3,
    q: 'A solid copper cone of base radius 6 cm and height 16 cm is melted without waste and drawn into a uniform cylindrical wire of radius 0.2 cm. What is the length of the wire in metres?',
    choices: ['24 m', '48 m', '36 m', '96 m'], ans: 1,
    explain: 'Equate volumes in cm³: cone volume = (1/3)π(6²)(16) = 192π cm³. Wire cross-section = π(0.2)² = 0.04π cm². Wire length = 192π / 0.04π = 4,800 cm, which converts to 48 m.',
    check: { expr: '(((1/3) * 6**2 * 16) / (0.2**2)) / 100', expected: 48 }
  },
  {
    id: 'orig-qf-men-002', subject: 'quant', chapter: 'mensuration', topic: 'Hollow Cylindrical Pipe Volume', difficulty: 2,
    q: 'A cast-iron drainage pipe is 140 cm long, with outer radius 5 cm and inner radius 4 cm. Taking π = 22/7, what is the volume of iron forming the pipe wall?',
    choices: ['3,520 cm³', '4,400 cm³', '4,840 cm³', '3,960 cm³'], ans: 3,
    explain: 'Hollow cylinder volume = π(R² − r²)h = (22/7) × (5² − 4²) × 140 = (22/7) × 9 × 140 = 22 × 9 × 20 = 3,960 cm³.',
    check: { expr: '(22/7) * (5**2 - 4**2) * 140', expected: 3960 }
  },
  {
    id: 'orig-qf-men-003', subject: 'quant', chapter: 'mensuration', topic: 'Sector Arc Length', difficulty: 1,
    q: 'A curved brick walkway forms a 90° arc of a circular pond of radius 14 m. Taking π = 22/7, what is the length of the walkway?',
    choices: ['22 m', '11 m', '33 m', '44 m'], ans: 0,
    explain: 'Arc length = (θ / 360°) × 2πr = (90 / 360) × 2 × (22/7) × 14 = (1/4) × 88 = 22 m.',
    check: { expr: '(90 / 360) * 2 * (22/7) * 14', expected: 22 }
  },
  {
    id: 'orig-qf-men-004', subject: 'quant', chapter: 'mensuration', topic: 'Inscribed Square in Circle', difficulty: 2,
    q: 'What is the area of the largest square tabletop that can be sawn from a circular oak slab of radius 10 cm?',
    choices: ['100 cm²', '150 cm²', '200 cm²', '314 cm²'], ans: 2,
    explain: 'The inscribed square’s diagonal spans the full circle diameter: d = 2 × 10 = 20 cm. For any square, area = d² / 2 = 20² / 2 = 400 / 2 = 200 cm².',
    check: { expr: '((2 * 10) ** 2) / 2', expected: 200 }
  },
  {
    id: 'orig-qf-men-005', subject: 'quant', chapter: 'mensuration', topic: 'Cuboid Longest Diagonal', difficulty: 2,
    q: 'A narrow vertical equipment shaft has internal dimensions 4 m long, 3 m wide, and 12 m high. What is the length of the longest straight steel conduit that fits entirely inside?',
    choices: ['12 m', '13 m', '14 m', '15 m'], ans: 1,
    explain: 'The longest straight segment is the 3D space diagonal: √(l² + w² + h²) = √(4² + 3² + 12²) = √(16 + 9 + 144) = √169 = 13 m.',
    check: { expr: 'Math.sqrt(4**2 + 3**2 + 12**2)', expected: 13 }
  },
  {
    id: 'orig-qf-men-006', subject: 'quant', chapter: 'mensuration', topic: 'Hemisphere Curved Surface Area', difficulty: 2,
    q: 'Painters waterproof only the outer curved roof of a hemispherical planetarium dome with radius 14 m. Taking π = 22/7, what area do they waterproof?',
    choices: ['616 m²', '1,848 m²', '2,464 m²', '1,232 m²'], ans: 3,
    explain: 'Because only the exterior shell is coated (excluding the circular floor), use curved surface area = 2πr² = 2 × (22/7) × 14² = 44 × 28 = 1,232 m².',
    check: { expr: '2 * (22/7) * 14**2', expected: 1232 }
  },
  {
    id: 'orig-qf-men-007', subject: 'quant', chapter: 'mensuration', topic: '3D Solid Percentage Scaling', difficulty: 3,
    q: 'If the radius of a solid steel ball bearing is increased by 50%, by what percentage does its volume increase?',
    choices: ['237.5%', '125%', '150%', '225%'], ans: 0,
    explain: 'Sphere volume scales with the cube of the radius. Multiplying radius by 1.5 multiplies volume by 1.5³ = 3.375. Subtracting the original 1 leaves a (3.375 − 1) × 100% = 237.5% increase.',
    check: { expr: '(1.5**3 - 1) * 100', expected: 237.5 }
  },
  {
    id: 'orig-qf-men-008', subject: 'quant', chapter: 'mensuration', topic: 'Frustum Volume', difficulty: 3,
    q: 'A tapered concrete planter is shaped like a cone frustum 21 cm tall, with top radius 6 cm and bottom radius 3 cm. Taking π = 22/7, what is its internal capacity in cm³?',
    choices: ['1,188 cm³', '1,254 cm³', '1,386 cm³', '1,540 cm³'], ans: 2,
    explain: 'Volume of a frustum = (1/3)πh(R² + r² + Rr) = (1/3) × (22/7) × 21 × (6² + 3² + 6×3) = 22 × (36 + 9 + 18) = 22 × 63 = 1,386 cm³.',
    check: { expr: '(1/3) * (22/7) * 21 * (6**2 + 3**2 + 6*3)', expected: 1386 }
  },

  // --- geometry (8) ---
  {
    id: 'orig-qf-geo-001', subject: 'quant', chapter: 'geometry', topic: 'Chord Length from Centre Distance', difficulty: 2,
    q: 'A circular wall mirror has radius 10 cm, and a thin brass chord sits at a perpendicular distance of 6 cm from its centre. What is the full length of the brass chord?',
    choices: ['8 cm', '16 cm', '12 cm', '20 cm'], ans: 1,
    explain: 'The perpendicular from the centre bisects the chord. By Pythagoras on the right triangle: half-chord = √(10² − 6²) = √64 = 8 cm. Doubling gives the full chord length: 2 × 8 = 16 cm.',
    check: { expr: '2 * Math.sqrt(10**2 - 6**2)', expected: 16 }
  },
  {
    id: 'orig-qf-geo-002', subject: 'quant', chapter: 'geometry', topic: 'Secant-Tangent Theorem', difficulty: 3,
    q: 'From a point P outside a circular fountain, a tangent PT touches the rim at T, and a straight secant line cuts the rim at A and B with PA = 4 cm and chord AB = 12 cm. What is the length of tangent PT?',
    choices: ['6 cm', '7 cm', '10 cm', '8 cm'], ans: 3,
    explain: 'The full secant segment is PB = PA + AB = 4 + 12 = 16 cm. By the secant-tangent theorem, PT² = PA × PB = 4 × 16 = 64, so PT = 8 cm.',
    check: { expr: 'Math.sqrt(4 * (4 + 12))', expected: 8 }
  },
  {
    id: 'orig-qf-geo-003', subject: 'quant', chapter: 'geometry', topic: 'Intersecting Chords', difficulty: 2,
    q: 'Two straight steel cables PQ and RS span across a circular skylight frame and cross at point X. If PX = 9 m, XQ = 4 m, and RX = 3 m, what is the total length of cable RS?',
    choices: ['15 m', '12 m', '14 m', '18 m'], ans: 0,
    explain: 'By the intersecting chords theorem, PX × XQ = RX × XS. Thus 9 × 4 = 3 × XS ⇒ XS = 12 m. Do not stop at XS: the total length of cable RS is RX + XS = 3 + 12 = 15 m.',
    check: { expr: '3 + (9 * 4) / 3', expected: 15 }
  },
  {
    id: 'orig-qf-geo-004', subject: 'quant', chapter: 'geometry', topic: 'Angle Bisector Theorem', difficulty: 3,
    q: 'In triangle ABC, AB = 12 cm, AC = 18 cm, and BC = 15 cm. The interior angle bisector of ∠A meets side BC at point D. What is the length of segment BD?',
    choices: ['5 cm', '7.5 cm', '6 cm', '9 cm'], ans: 2,
    explain: 'The angle bisector theorem states that BD / DC = AB / AC = 12 / 18 = 2 / 3. So D splits the 15 cm side BC into 5 parts, and BD takes 2 parts: BD = 15 × (2 / 5) = 6 cm.',
    check: { expr: '15 * 12 / (12 + 18)', expected: 6 }
  },
  {
    id: 'orig-qf-geo-005', subject: 'quant', chapter: 'geometry', topic: 'Triangle Inequality Integer Count', difficulty: 2,
    q: 'Two sides of a triangular sign frame measure 7 cm and 12 cm. How many distinct integer lengths are possible for the third side?',
    choices: ['12', '13', '14', '15'], ans: 1,
    explain: 'By the strict triangle inequality, the third side s must lie strictly between the difference and the sum of the other two sides: |12 − 7| < s < 12 + 7 ⇒ 5 < s < 19. The valid integer lengths run from 6 to 18 inclusive: 18 − 6 + 1 = 13 values.',
    check: { expr: '(12 + 7 - 1) - (12 - 7 + 1) + 1', expected: 13 }
  },
  {
    id: 'orig-qf-geo-006', subject: 'quant', chapter: 'geometry', topic: 'Cyclic Quadrilateral Angles', difficulty: 1,
    q: 'Four bollards P, Q, R, and S mark the corners of a cyclic quadrilateral around a roundabout. If ∠P = 74° and adjacent corner ∠Q = 108°, what is the sum ∠R + ∠S?',
    choices: ['168°', '172°', '182°', '178°'], ans: 3,
    explain: 'In a cyclic quadrilateral, opposite angles sum to 180°: ∠R = 180° − 74° = 106° and ∠S = 180° − 108° = 72°. Adding them gives 106° + 72° = 178° (equivalently, 360° − (74° + 108°)).',
    check: { expr: '(180 - 74) + (180 - 108)', expected: 178 }
  },
  {
    id: 'orig-qf-geo-007', subject: 'quant', chapter: 'geometry', topic: 'Heights and Distances', difficulty: 3,
    q: 'From the lantern deck of a 40 m vertical lighthouse, a keeper sights a channel buoy due east at a 45° angle of depression and a trawler farther due east along the exact same line at a 30° angle of depression. Taking √3 ≈ 1.732, how far apart are the buoy and the trawler?',
    choices: ['29.28 m', '23.09 m', '40 m', '69.28 m'], ans: 0,
    explain: 'The buoy’s horizontal distance from the lighthouse base is 40 / tan(45°) = 40 m. The trawler’s distance is 40 / tan(30°) = 40√3 ≈ 69.28 m. The separation between them is 40(√3 − 1) ≈ 40 × 0.732 = 29.28 m.',
    check: { expr: 'Number((40 * (Math.sqrt(3) - 1)).toFixed(2))', expected: 29.28 }
  },
  {
    id: 'orig-qf-geo-008', subject: 'quant', chapter: 'geometry', topic: 'Coordinate Triangle Area', difficulty: 2,
    q: 'On a city survey grid, a triangular corner plaza has vertices at (0, 0), (6, 2), and (2, 8). What is the area of the plaza in square units?',
    choices: ['18 sq units', '20 sq units', '22 sq units', '24 sq units'], ans: 2,
    explain: 'Apply the shoelace formula: Area = ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)| = ½|0(2 − 8) + 6(8 − 0) + 2(0 − 2)| = ½|0 + 48 − 4| = ½(44) = 22 square units.',
    check: { expr: '0.5 * Math.abs(0*(2 - 8) + 6*(8 - 0) + 2*(0 - 2))', expected: 22 }
  }
];
