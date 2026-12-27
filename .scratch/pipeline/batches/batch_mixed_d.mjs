// Batch Mixed D: 60 Original High-Yield L2-L3 MCQs (50 Quant + 10 Logic)
// Hand-crafted word problems with real Indian contexts, exam shortcuts, and trap warnings.
export const BATCH_MIXED_D = [
  // =========================================================================
  // QUANTITATIVE APTITUDE — 50 questions (L2 & L3)
  // =========================================================================

  // --- percentages (4) ---
  {
    id: 'orig-md-pct-001',
    subject: 'quant',
    chapter: 'percentages',
    topic: 'Successive Discounts & UPI Cashback',
    difficulty: 2,
    q: 'A commuter buys a 40-ride metro smart pass priced 15% below the regular fare of ₹50 per ride, and receives an extra 10% UPI cashback on the discounted pass price paid. After cashback, what is the effective cost per ride?',
    choices: ['₹37.50', '₹38.25', '₹38.75', '₹39.00'],
    ans: 1,
    explain: 'Apply successive multipliers: ₹50 × 0.85 × 0.90 = ₹38.25 per ride. Shortcut: combined factor 0.85 × 0.90 = 0.765 (a 23.5% effective discount). Trap: adding 15% + 10% = 25% wrongly gives ₹37.50 because the cashback applies to the already reduced ₹42.50 fare, not ₹50.',
    check: { expr: '50 * 0.85 * 0.90', expected: 38.25 }
  },
  {
    id: 'orig-md-pct-002',
    subject: 'quant',
    chapter: 'percentages',
    topic: 'Constant Expenditure with Tariff Hike',
    difficulty: 2,
    q: 'When peak-slab grid tariffs rise by 60%, a cold-storage facility shifts part of its load to rooftop solar so that its monthly grid bill remains unchanged. By what percentage must it cut grid-drawn units?',
    choices: ['37.5%', '40%', '35%', '60%'],
    ans: 0,
    explain: 'With price scaled to 1 + 3/5 = 8/5 of its original level, consumption must drop to 5/8 of its original level so their product stays 1. The fractional cut is (8 − 5)/8 = 3/8 = 37.5%. Shortcut: for an x% rise, cut consumption by x/(100 + x) × 100 = 60/160 × 100 = 37.5%.',
    check: { expr: '(60 / 160) * 100', expected: 37.5 }
  },
  {
    id: 'orig-md-pct-003',
    subject: 'quant',
    chapter: 'percentages',
    topic: 'Two-Set Venn Percentage',
    difficulty: 3,
    q: 'During a campus placement drive, 68% of registered students cleared the aptitude round, 57% cleared the coding round, and 15% cleared neither. If 160 students cleared both rounds, how many students registered in total?',
    choices: ['360', '380', '400', '450'],
    ans: 2,
    explain: 'Students clearing at least one round = 100% − 15% = 85%. By inclusion–exclusion, those clearing both = 68% + 57% − 85% = 40%. Since 40% corresponds to 160 students, 100% = 160 / 0.40 = 400 students. Trap: forgetting to subtract the 15% who cleared neither inflates the union to 100% and undercounts the overlap.',
    check: { expr: '160 / ((68 + 57 - (100 - 15)) / 100)', expected: 400 }
  },
  {
    id: 'orig-md-pct-004',
    subject: 'quant',
    chapter: 'percentages',
    topic: 'Weighted Quality-Rejection Percentage',
    difficulty: 3,
    q: 'A dairy co-op receives 60% of its raw milk from Village A and 40% from Village B. During chilling tests, 5% of Village A’s supply and 12% of Village B’s supply are rejected. If 922 litres pass inspection, what was the total volume collected?',
    choices: ['980 litres', '1,000 litres', '1,020 litres', '1,050 litres'],
    ans: 1,
    explain: 'Weighted rejection rate = (0.60 × 5%) + (0.40 × 12%) = 3.0% + 4.8% = 7.8%. Hence 100% − 7.8% = 92.2% passes inspection. Total collected = 922 / 0.922 = 1,000 litres. Shortcut: work with rejection rates first instead of multiplying out 0.95 and 0.88 separately.',
    check: { expr: '922 / (0.60 * 0.95 + 0.40 * 0.88)', expected: 1000 }
  },

  // --- profit-loss (4) ---
  {
    id: 'orig-md-pl-001',
    subject: 'quant',
    chapter: 'profit-loss',
    topic: 'Markup Required After UPI Discount',
    difficulty: 2,
    q: 'An EV home-charger retailer wants to earn a 17% profit even after granting buyers a 10% instant UPI discount on the marked price. By what percentage above cost price must the charger be marked?',
    choices: ['27%', '28%', '30%', '32%'],
    ans: 2,
    explain: 'Use the direct relation MP/CP = (1 + profit%) / (1 − discount%) = 1.17 / 0.90 = 1.30, which is a 30% markup above cost price. Trap: simply adding 17% + 10% = 27% underprices the item because the 10% discount is deducted from the higher marked price.',
    check: { expr: '((1.17 / 0.90) - 1) * 100', expected: 30 }
  },
  {
    id: 'orig-md-pl-002',
    subject: 'quant',
    chapter: 'profit-loss',
    topic: 'Faulty Weighing Scale Profit',
    difficulty: 2,
    q: 'A cold-storage wholesaler claims to sell apple crates at cost price, but uses a tampered digital scale that reads 1,000 g when only 800 g are actually packed. What is his true profit percentage?',
    choices: ['20%', '22.5%', '25%', '30%'],
    ans: 2,
    explain: 'The wholesaler pays for 800 g and collects revenue for 1,000 g, pocketing 200 g worth of cost on every 800 g delivered. Profit% = (200 / 800) × 100 = 25%. Trap: dividing 200 by the displayed 1,000 g gives the wrong answer 20%.',
    check: { expr: '((1000 - 800) / 800) * 100', expected: 25 }
  },
  {
    id: 'orig-md-pl-003',
    subject: 'quant',
    chapter: 'profit-loss',
    topic: 'Equal Selling Price Gain and Loss',
    difficulty: 3,
    q: 'A solar distributor sells two rooftop inverters for ₹49,500 each, earning a 10% profit on one and taking a 10% loss on the other. What is the net profit or loss across the two sales?',
    choices: ['₹1,000 profit', 'No profit, no loss', '₹990 loss', '₹1,000 loss'],
    ans: 3,
    explain: 'CP₁ = 49,500 / 1.10 = ₹45,000 and CP₂ = 49,500 / 0.90 = ₹55,000, so total CP = ₹1,00,000 while total SP = ₹99,000, leaving a ₹1,000 loss. Shortcut: equal SP at +x% and −x% always loses x²/100 = 1% of total CP; since ₹99,000 is 99% of CP, the loss is ₹99,000 / 99 = ₹1,000.',
    check: { expr: '(49500 / 1.10 + 49500 / 0.90) - (2 * 49500)', expected: 1000 }
  },
  {
    id: 'orig-md-pl-004',
    subject: 'quant',
    chapter: 'profit-loss',
    topic: 'Partial Lot Sale Weighted Return',
    difficulty: 3,
    q: 'A Surat textile trader buys 120 metres of silk at ₹400 per metre. He sells 75% of the cloth at a 20% profit and clears the remaining 25% at a 12% loss. What is his overall profit percentage?',
    choices: ['8%', '10%', '12%', '14%'],
    ans: 2,
    explain: 'Since every metre shares the same unit cost, skip ₹400 and 120 m completely and take the weighted average of percentages: (0.75 × 20%) + (0.25 × −12%) = 15% − 3% = 12% overall profit. (Full check: SP = ₹43,200 + ₹10,560 = ₹53,760 on CP = ₹48,000.)',
    check: { expr: '0.75 * 20 + 0.25 * (-12)', expected: 12 }
  },

  // --- interest (4) ---
  {
    id: 'orig-md-int-001',
    subject: 'quant',
    chapter: 'interest',
    topic: 'Two-Year CI Minus SI Difference',
    difficulty: 2,
    q: 'An EV battery-swapping operator takes a 2-year loan at 12% per annum. If the difference between annual compound interest and simple interest equals ₹1,080, what is the principal borrowed?',
    choices: ['₹72,000', '₹75,000', '₹80,000', '₹90,000'],
    ans: 1,
    explain: 'For 2 years, CI − SI equals the interest earned on year-1 interest: P × (r/100)². So P × (12/100)² = 1,080 ⇒ P = 1,080 × (100/12)² = 1,080 × 10,000 / 144 = ₹75,000. Shortcut: never expand full CI and SI separately when only their difference is given.',
    check: { expr: '1080 * (100 / 12) ** 2', expected: 75000 }
  },
  {
    id: 'orig-md-int-002',
    subject: 'quant',
    chapter: 'interest',
    topic: 'Half-Yearly Compounding',
    difficulty: 2,
    q: 'A dairy co-op invests ₹40,000 in a 1-year bond paying 10% per annum compounded half-yearly. How much interest does it earn over the year?',
    choices: ['₹4,000', '₹4,050', '₹4,100', '₹4,200'],
    ans: 2,
    explain: 'Halve the rate to 5% per period and double the periods to 2. Shortcut: effective annual rate = 5 + 5 + (5 × 5)/100 = 10.25%. Interest = 10.25% of ₹40,000 = ₹4,100. Trap: ₹4,000 ignores the ₹100 interest earned on the first half-year’s ₹2,000 payout.',
    check: { expr: '40000 * (1.05 ** 2 - 1)', expected: 4100 }
  },
  {
    id: 'orig-md-int-003',
    subject: 'quant',
    chapter: 'interest',
    topic: 'Three-Year CI Minus SI Difference',
    difficulty: 3,
    q: 'On a 3-year cold-storage equipment loan at 10% per annum, annual compound interest exceeds simple interest by ₹1,860. What is the loan principal?',
    choices: ['₹54,000', '₹58,000', '₹60,000', '₹62,000'],
    ans: 2,
    explain: 'At 10% for 3 years, CI is (1.10³ − 1) = 33.1% while SI is 30%, so their difference is 3.1% of P. Thus 0.031 × P = 1,860 ⇒ P = 1,860 / 0.031 = ₹60,000. Shortcut: memorize 3-year CI at 10% as 33.1%, or use D = P·r²(300 + r)/100³.',
    check: { expr: '1860 / (1.10 ** 3 - 1 - 0.30)', expected: 60000 }
  },
  {
    id: 'orig-md-int-004',
    subject: 'quant',
    chapter: 'interest',
    topic: 'Equal Annual Compound Instalments',
    difficulty: 3,
    q: 'A textile unit finances ₹21,000 worth of powerloom upgrades at 10% per annum compounded annually, to be repaid in two equal annual instalments starting one year later. What is the amount of each instalment?',
    choices: ['₹11,550', '₹12,000', '₹12,100', '₹12,600'],
    ans: 2,
    explain: 'Equate present values: X/1.10 + X/1.21 = 21,000 ⇒ X(2.10/1.21) = 21,000 ⇒ X = ₹12,100. Ratio shortcut: at 10% (10:11), align year 1 to 110:121 and year 2 to 100:121; total principal = 210 parts = ₹21,000 (1 part = ₹100), so each instalment = 121 parts = ₹12,100.',
    check: { expr: '21000 / (1/1.1 + 1/1.21)', expected: 12100 }
  },

  // --- ratios (4) ---
  {
    id: 'orig-md-rat-001',
    subject: 'quant',
    chapter: 'ratios',
    topic: 'Partnership with Time-Weighted Capital',
    difficulty: 2,
    q: 'Three partners fund an EV battery-swap hub: A puts in ₹5 lakh for 12 months, B puts in ₹6 lakh for 8 months, and C puts in ₹9 lakh for 4 months. Out of an annual profit of ₹14.4 lakh, what is A’s share (in ₹ lakh)?',
    choices: ['₹4.8 lakh', '₹5.4 lakh', '₹6 lakh', '₹7.2 lakh'],
    ans: 2,
    explain: 'Multiply capital × months: A : B : C = (5×12) : (6×8) : (9×4) = 60 : 48 : 36. Divide by 12 to simplify to 5 : 4 : 3 (sum = 12 parts). A’s share = (5/12) × ₹14.4 lakh = ₹6 lakh.',
    check: { expr: '14.4 * (5 * 12) / (5 * 12 + 6 * 8 + 9 * 4)', expected: 6 }
  },
  {
    id: 'orig-md-rat-002',
    subject: 'quant',
    chapter: 'ratios',
    topic: 'Ratio Shift After Unequal Additions',
    difficulty: 2,
    q: 'Two campus placement hostels originally housed candidates in the ratio 5 : 3. After 12 candidates moved into the first hostel and 4 left the second, the ratio became 3 : 1. How many candidates were originally in the first hostel?',
    choices: ['24', '25', '30', '35'],
    ans: 2,
    explain: 'Let original counts be 5k and 3k. Then (5k + 12)/(3k − 4) = 3/1 ⇒ 5k + 12 = 9k − 12 ⇒ 4k = 24 ⇒ k = 6. Original first hostel = 5 × 6 = 30. Check: (30 + 12)/(18 − 4) = 42/14 = 3 : 1.',
    check: { expr: '5 * ((12 + 3 * 4) / (3 * 3 - 5 * 1))', expected: 30 }
  },
  {
    id: 'orig-md-rat-003',
    subject: 'quant',
    chapter: 'ratios',
    topic: 'Token Denomination Ratio to Value',
    difficulty: 3,
    q: 'A metro feeder kiosk stocks ₹10, ₹20, and ₹50 prepaid tokens in the count ratio 5 : 3 : 2. If their combined face value is ₹12,600, how many ₹20 tokens are in stock?',
    choices: ['120', '150', '180', '210'],
    ans: 2,
    explain: 'Build the value of one ratio bundle: (5 × ₹10) + (3 × ₹20) + (2 × ₹50) = ₹50 + ₹60 + ₹100 = ₹210. Number of bundles = 12,600 / 210 = 60. Thus ₹20 tokens = 3 × 60 = 180. Trap: never divide ₹12,600 by 5 + 3 + 2 = 10, because the ratio counts tokens, not rupees.',
    check: { expr: '3 * (12600 / (5 * 10 + 3 * 20 + 2 * 50))', expected: 180 }
  },
  {
    id: 'orig-md-rat-004',
    subject: 'quant',
    chapter: 'ratios',
    topic: 'Chaining Two Ratios via LCM Bridge',
    difficulty: 3,
    q: 'At a dairy co-op, the ratio of buffalo milk to cow milk is 3 : 4, and the ratio of cow milk to toned milk is 6 : 5. If the total collection across all three grades is 620 litres, how many litres of cow milk are there?',
    choices: ['180 litres', '200 litres', '240 litres', '260 litres'],
    ans: 2,
    explain: 'Match the common term (cow milk) at LCM(4, 6) = 12: buffalo : cow = 9 : 12 and cow : toned = 12 : 10, giving 9 : 12 : 10 (sum = 31 parts). Each part = 620 / 31 = 20 litres, so cow milk = 12 × 20 = 240 litres.',
    check: { expr: '12 * (620 / (9 + 12 + 10))', expected: 240 }
  },

  // --- averages (4) ---
  {
    id: 'orig-md-avg-001',
    subject: 'quant',
    chapter: 'averages',
    topic: 'Fleet Replacement Shift Shortcut',
    difficulty: 2,
    q: 'The average single-charge range of 8 EV delivery scooters is 95 km. When one older scooter with a 72 km range is replaced by a newer model, the fleet average climbs to 100 km. What is the range of the new scooter?',
    choices: ['105 km', '108 km', '112 km', '115 km'],
    ans: 2,
    explain: 'Shortcut: New = Replaced + (n × Δaverage) = 72 + 8 × (100 − 95) = 72 + 40 = 112 km. This skips multiplying 8 × 95 and 8 × 100 altogether. Trap: adding only the +5 km average jump forgets that all 8 scooters gained 5 km in the total.',
    check: { expr: '72 + 8 * (100 - 95)', expected: 112 }
  },
  {
    id: 'orig-md-avg-002',
    subject: 'quant',
    chapter: 'averages',
    topic: 'Correcting Multiple Misread Entries',
    difficulty: 2,
    q: 'A campus placement panel records the average coding score of 25 students as 68. Later it catches two typos: a score of 84 was entered as 48, and a score of 53 was entered as 64. What is the corrected average?',
    choices: ['68.5', '69', '69.5', '70'],
    ans: 1,
    explain: 'Compute only the net delta: (84 − 48) + (53 − 64) = +36 − 11 = +25 marks across 25 students. Spread equally, the average rises by 25 / 25 = +1 mark, giving 68 + 1 = 69. Shortcut: avoid computing the full sum 25 × 68 = 1,700.',
    check: { expr: '68 + ((84 - 48) + (53 - 64)) / 25', expected: 69 }
  },
  {
    id: 'orig-md-avg-003',
    subject: 'quant',
    chapter: 'averages',
    topic: 'Overlapping Day Reading',
    difficulty: 3,
    q: 'A cold-storage vault averages 12°C across 11 consecutive days. The first 6 days average 10°C and the last 6 days average 13°C. What was the temperature on the 6th day?',
    choices: ['5°C', '6°C', '8°C', '10°C'],
    ans: 1,
    explain: 'The 6th day appears in both halves, so Day 6 = (6 × 10 + 6 × 13) − (11 × 12) = 138 − 132 = 6°C. Deviation shortcut: first 6 deviate by 6(−2) = −12 and last 6 by 6(+1) = +6; net deviation = −6, so Day 6 = 12 − 6 = 6°C.',
    check: { expr: '6 * 10 + 6 * 13 - 11 * 12', expected: 6 }
  },
  {
    id: 'orig-md-avg-004',
    subject: 'quant',
    chapter: 'averages',
    topic: 'Average Jump After Latest Shift',
    difficulty: 3,
    q: 'On its 12th shift, a courier drone delivers 42 parcels, raising its overall average by 2 parcels per shift. What is the drone’s new average after the 12th shift?',
    choices: ['18', '20', '22', '24'],
    ans: 1,
    explain: 'Shortcut: the 42 parcels must donate +2 parcels to each of the 11 previous shifts (22 parcels total), keeping 42 − 22 = 20 parcels for the new average. Check: prior average was 18 (11 × 18 = 198), and (198 + 42)/12 = 240/12 = 20. Trap: stopping at the old average 18 misses the word “new”.',
    check: { expr: '42 - 11 * 2', expected: 20 }
  },

  // --- tsd (5) ---
  {
    id: 'orig-md-tsd-001',
    subject: 'quant',
    chapter: 'tsd',
    topic: 'Round-Trip Average Speed',
    difficulty: 2,
    q: 'A courier drone flies from a central depot to a rural clinic at 40 km/h and returns along the identical route at 60 km/h. What is its average speed for the entire round trip?',
    choices: ['45 km/h', '48 km/h', '50 km/h', '52 km/h'],
    ans: 1,
    explain: 'For equal outbound and return distances, use the harmonic mean 2ab/(a + b) = (2 × 40 × 60)/(40 + 60) = 4,800/100 = 48 km/h. Trap: the simple average (40 + 60)/2 = 50 km/h is always too high because more time is spent flying at the slower speed.',
    check: { expr: '(2 * 40 * 60) / (40 + 60)', expected: 48 }
  },
  {
    id: 'orig-md-tsd-002',
    subject: 'quant',
    chapter: 'tsd',
    topic: 'Early-Late Metro Commute Distance',
    difficulty: 2,
    q: 'Riding an e-scooter to the metro station at 15 km/h makes Priya 8 minutes late for the express train, whereas riding at 20 km/h gets her there 4 minutes early. How far is the station from her home?',
    choices: ['10 km', '12 km', '15 km', '16 km'],
    ans: 1,
    explain: 'One arrival is late and the other early, so the time gap is 8 + 4 = 12 minutes = 1/5 hour. Shortcut: Distance = [s₁·s₂ / (s₂ − s₁)] × Δt = (300 / 5) × (1/5) = 12 km. Trap: subtracting 8 − 4 instead of adding opposite sides of the target time halves the gap wrongly.',
    check: { expr: '((15 * 20) / (20 - 15)) * ((8 + 4) / 60)', expected: 12 }
  },
  {
    id: 'orig-md-tsd-003',
    subject: 'quant',
    chapter: 'tsd',
    topic: 'Fractional Speed Delay Ratio',
    difficulty: 3,
    q: 'Moving at 3/4 of its usual speed because of rain, a campus shuttle arrives at the placement centre 20 minutes late. What is its usual journey time?',
    choices: ['45 minutes', '50 minutes', '60 minutes', '80 minutes'],
    ans: 2,
    explain: 'Since distance is fixed, time varies inversely with speed: at 3/4 speed, time becomes 4/3 of usual time. The extra 1/3 of usual time equals 20 minutes, so usual time = 3 × 20 = 60 minutes. Trap: 80 minutes is the delayed time, not the usual time.',
    check: { expr: '20 * 3 / (4 - 3)', expected: 60 }
  },
  {
    id: 'orig-md-tsd-004',
    subject: 'quant',
    chapter: 'tsd',
    topic: 'Train Passing Pole vs Platform',
    difficulty: 3,
    q: 'A metro train passes a trackside signal pole in 9 seconds and clears a 160 m station platform in 17 seconds at steady speed. What is the length of the metro train?',
    choices: ['160 m', '170 m', '180 m', '200 m'],
    ans: 2,
    explain: 'Subtracting the two scenarios cancels the train’s own length: the extra 17 − 9 = 8 seconds are spent purely covering the 160 m platform. Speed = 160 / 8 = 20 m/s. Train length = speed × pole-pass time = 20 × 9 = 180 m.',
    check: { expr: '(160 / (17 - 9)) * 9', expected: 180 }
  },
  {
    id: 'orig-md-tsd-005',
    subject: 'quant',
    chapter: 'tsd',
    topic: 'Drone Headwind and Tailwind Ratio',
    difficulty: 3,
    q: 'A courier drone flies between two medical hubs in 3 hours with a tailwind, but requires 5 hours to return against the same steady wind. If the wind speed is 8 km/h, what is the drone’s still-air speed?',
    choices: ['28 km/h', '30 km/h', '32 km/h', '36 km/h'],
    ans: 2,
    explain: 'Equate distances: 3(D + 8) = 5(D − 8) ⇒ 2D = 64 ⇒ D = 32 km/h. Componendo–dividendo shortcut: D / wind = (t_up + t_down) / (t_up − t_down) = (5 + 3)/(5 − 3) = 4, so D = 4 × 8 = 32 km/h.',
    check: { expr: '8 * (5 + 3) / (5 - 3)', expected: 32 }
  },

  // --- time-work (5) ---
  {
    id: 'orig-md-tw-001',
    subject: 'quant',
    chapter: 'time-work',
    topic: 'Efficiency Ratio to Solo Time',
    difficulty: 2,
    q: 'Powerloom A weaves fabric 25% faster than Powerloom B. Running together, both looms finish an export order in 16 days. How many days would Powerloom B need working alone?',
    choices: ['28 days', '32 days', '36 days', '40 days'],
    ans: 2,
    explain: 'A 25% speed advantage sets efficiency ratio A : B = 5 : 4 (9 units/day combined). Total work = 16 × 9 = 144 units. Powerloom B alone takes 144 / 4 = 36 days. Trap: don’t apply 25% directly to days—time is inversely proportional to efficiency.',
    check: { expr: '(16 * (5 + 4)) / 4', expected: 36 }
  },
  {
    id: 'orig-md-tw-002',
    subject: 'quant',
    chapter: 'time-work',
    topic: 'Worker Stopping Before Completion',
    difficulty: 2,
    q: 'Ravi and Sana can wire a solar rooftop system in 12 days and 18 days respectively. They begin together, but Ravi stops 3 days before the job finishes. How many total days does the installation take?',
    choices: ['8 days', '9 days', '9.5 days', '10 days'],
    ans: 1,
    explain: 'Take LCM(12, 18) = 36 units (Ravi = 3/day, Sana = 2/day). Shortcut for leaving X days before the end: add Ravi’s missed 3 days of work (3 × 3 = 9 units) to the total and divide by the combined rate: (36 + 9)/(3 + 2) = 45/5 = 9 days.',
    check: { expr: '(36 + 3 * 3) / (3 + 2)', expected: 9 }
  },
  {
    id: 'orig-md-tw-003',
    subject: 'quant',
    chapter: 'time-work',
    topic: 'Pipes with Mid-Way Valve Closure',
    difficulty: 3,
    q: 'Inlet P fills a dairy chilling tank in 12 hours, Inlet Q fills it in 15 hours, and an outlet valve drains it in 20 hours. All three operate together for 4 hours before the outlet valve is shut off. How many additional hours are needed to fill the tank?',
    choices: ['3 hours', '4 hours', '5 hours', '6 hours'],
    ans: 1,
    explain: 'Let tank capacity = LCM(12, 15, 20) = 60 units. Hourly rates: P = +5, Q = +4, Drain = −3. Net rate for the first 4 hours is 6 units/hr, filling 24 units and leaving 36 units. With the drain closed, rate jumps to 9 units/hr, taking 36 / 9 = 4 additional hours. Trap: watch for “additional” (4 h) versus “total” (8 h).',
    check: { expr: '(60 - 4 * (60/12 + 60/15 - 60/20)) / (60/12 + 60/15)', expected: 4 }
  },
  {
    id: 'orig-md-tw-004',
    subject: 'quant',
    chapter: 'time-work',
    topic: 'MDH Chain Rule Scaling',
    difficulty: 3,
    q: 'If 18 workers packing 8 hours daily clear a cold-storage shipment in 10 days, how many workers working 6 hours daily are needed to clear a shipment twice as large in 12 days?',
    choices: ['32', '36', '40', '48'],
    ans: 2,
    explain: 'Apply (M₁D₁H₁)/W₁ = (M₂D₂H₂)/W₂: (18 × 10 × 8)/1 = (M₂ × 12 × 6)/2 ⇒ 1,440 = 36·M₂ ⇒ M₂ = 40 workers. Trap: putting the “twice as large” factor on the wrong side cuts the answer down to 10.',
    check: { expr: '(18 * 10 * 8 * 2) / (12 * 6)', expected: 40 }
  },
  {
    id: 'orig-md-tw-005',
    subject: 'quant',
    chapter: 'time-work',
    topic: 'Pairwise Team Rates',
    difficulty: 3,
    q: 'To assemble an EV battery pack, teams (A + B) need 10 days, (B + C) need 12 days, and (C + A) need 15 days. Working alone, how many days does engineer A need to complete one pack?',
    choices: ['20 days', '24 days', '30 days', '18 days'],
    ans: 1,
    explain: 'Set work = LCM(10, 12, 15) = 60 units. Pair rates: A+B = 6, B+C = 5, C+A = 4. Summing gives 2(A+B+C) = 15, so A+B+C = 7.5 units/day. Subtract B+C = 5 to isolate A = 2.5 units/day. Time for A alone = 60 / 2.5 = 24 days.',
    check: { expr: '60 / (((60/10 + 60/12 + 60/15) / 2) - 60/12)', expected: 24 }
  },

  // --- mixtures (4) ---
  {
    id: 'orig-md-mix-001',
    subject: 'quant',
    chapter: 'mixtures',
    topic: 'Alligation for Dairy Fat Blending',
    difficulty: 2,
    q: 'A dairy co-op blends 4%-fat milk with 9%-fat milk to produce 50 litres of 6%-fat milk. How many litres of the 9%-fat milk must be used?',
    choices: ['15 litres', '20 litres', '25 litres', '30 litres'],
    ans: 1,
    explain: 'By alligation, the blend ratio (4%-fat : 9%-fat) = |9 − 6| : |6 − 4| = 3 : 2. Out of 50 litres, the 9%-fat milk is (2/5) × 50 = 20 litres. Trap: match each gap across the diagonal—do not assign the gap of 3 to the 9%-fat milk.',
    check: { expr: '50 * (6 - 4) / (9 - 4)', expected: 20 }
  },
  {
    id: 'orig-md-mix-002',
    subject: 'quant',
    chapter: 'mixtures',
    topic: 'Invariant Component Addition',
    difficulty: 2,
    q: 'An EV cooling vat holds 40 litres of solution containing 25% glycol and 75% water. How many litres of pure glycol must be added to raise the glycol concentration to 40%?',
    choices: ['8 litres', '10 litres', '12 litres', '15 litres'],
    ans: 1,
    explain: 'Shortcut: track the unchanged component (water). Initially water = 75% of 40 = 30 litres. In the final 40%-glycol blend, water forms 60%, so final volume = 30 / 0.60 = 50 litres. Pure glycol added = 50 − 40 = 10 litres.',
    check: { expr: '(40 * 0.75) / 0.60 - 40', expected: 10 }
  },
  {
    id: 'orig-md-mix-003',
    subject: 'quant',
    chapter: 'mixtures',
    topic: 'Repeated Draw and Replacement',
    difficulty: 3,
    q: 'A 60-litre drum is filled with pure battery electrolyte. Twelve litres are drawn out and replaced with distilled water, and this same step is performed once more. How many litres of pure electrolyte remain?',
    choices: ['36 litres', '37.2 litres', '38.4 litres', '39.6 litres'],
    ans: 2,
    explain: 'Each step leaves (1 − 12/60) = 4/5 of the existing pure electrolyte. After 2 steps: 60 × (4/5)² = 60 × 16/25 = 38.4 litres. Trap: subtracting 12 + 12 = 24 L wrongly gives 36 L because the second draw removes diluted solution, not pure electrolyte.',
    check: { expr: '60 * (1 - 12/60) ** 2', expected: 38.4 }
  },
  {
    id: 'orig-md-mix-004',
    subject: 'quant',
    chapter: 'mixtures',
    topic: 'Combining Unequal-Volume Vessels',
    difficulty: 3,
    q: 'Tank X holds 20 litres of milk and water in the ratio 3 : 2, while Tank Y holds 30 litres in the ratio 7 : 3. When both tanks are emptied into one vat, what percentage of the combined blend is milk?',
    choices: ['64%', '65%', '66%', '68%'],
    ans: 2,
    explain: 'Milk from Tank X = 20 × (3/5) = 12 L; milk from Tank Y = 30 × (7/10) = 21 L. Total milk = 33 L in 50 L, giving (33/50) × 100 = 66%. Trap: averaging 60% and 70% directly to get 65% ignores Tank Y’s larger volume.',
    check: { expr: '((20 * 3/5 + 30 * 7/10) / (20 + 30)) * 100', expected: 66 }
  },

  // --- algebra (4) ---
  {
    id: 'orig-md-alg-001',
    subject: 'quant',
    chapter: 'algebra',
    topic: 'Reciprocal Cubic Identity',
    difficulty: 2,
    q: 'If x + 1/x = 4, what is the value of x³ + 1/x³?',
    choices: ['48', '52', '60', '64'],
    ans: 1,
    explain: 'Cube the equation: (x + 1/x)³ = x³ + 1/x³ + 3(x + 1/x). Shortcut: if x + 1/x = k, then x³ + 1/x³ = k³ − 3k = 4³ − 3(4) = 64 − 12 = 52. Trap: forgetting the middle 3k term leads to 64.',
    check: { expr: '4 ** 3 - 3 * 4', expected: 52 }
  },
  {
    id: 'orig-md-alg-002',
    subject: 'quant',
    chapter: 'algebra',
    topic: 'Symmetric Linear System Shortcut',
    difficulty: 2,
    q: 'Three metro passes plus two shuttle passes cost ₹840, while two metro passes plus three shuttle passes cost ₹810. What is the price of one metro pass?',
    choices: ['₹150', '₹165', '₹180', '₹195'],
    ans: 2,
    explain: 'When coefficients swap across equations, add and subtract them directly: adding gives 5(M + S) = 1,650 ⇒ M + S = 330; subtracting gives M − S = 30. Adding those two yields 2M = 360 ⇒ M = ₹180 (and S = ₹150).',
    check: { expr: '((840 + 810) / 5 + (840 - 810)) / 2', expected: 180 }
  },
  {
    id: 'orig-md-alg-003',
    subject: 'quant',
    chapter: 'algebra',
    topic: 'Sum of Squared Roots (Vieta)',
    difficulty: 3,
    q: 'If α and β are the roots of x² − 9x + 14 = 0, what is the value of α² + β²?',
    choices: ['49', '53', '67', '81'],
    ans: 1,
    explain: 'By Vieta’s formulas, α + β = 9 and αβ = 14. Then α² + β² = (α + β)² − 2αβ = 9² − 2(14) = 81 − 28 = 53. Shortcut: this identity works even when a quadratic cannot be factored mentally. (Verify: roots are 7 and 2, and 49 + 4 = 53.)',
    check: { expr: '9 ** 2 - 2 * 14', expected: 53 }
  },
  {
    id: 'orig-md-alg-004',
    subject: 'quant',
    chapter: 'algebra',
    topic: 'AP Sum from Middle Term',
    difficulty: 3,
    q: 'A campus placement bootcamp schedules 11 daily coding workshops whose seat counts increase by a fixed constant each day. If the 6th workshop seats exactly 45 learners, what is the total number of seats across all 11 workshops?',
    choices: ['450', '475', '495', '540'],
    ans: 2,
    explain: 'In any arithmetic progression with an odd count of terms n, the middle term ((n + 1)/2 = 6th here) equals the exact average. Thus total sum = n × middle term = 11 × 45 = 495 seats. Shortcut: no first term or common difference is needed!',
    check: { expr: '11 * 45', expected: 495 }
  },

  // --- probability (4) ---
  {
    id: 'orig-md-prb-001',
    subject: 'quant',
    chapter: 'probability',
    topic: 'Complement Rule for Independent Alerts',
    difficulty: 2,
    q: 'Two independent temperature sensors guard a cold-storage room: Sensor A catches an overheat spike with probability 0.80 and Sensor B catches it with probability 0.75. What is the percentage probability that at least one sensor raises an alert?',
    choices: ['85%', '90%', '95%', '98%'],
    ans: 2,
    explain: 'Use the complement shortcut: P(at least one) = 1 − P(both miss) = 1 − (0.20 × 0.25) = 1 − 0.05 = 0.95, or 95%. Trap: adding 0.80 + 0.75 exceeds 100% because it double-counts cases where both alert.',
    check: { expr: '(1 - (1 - 0.8) * (1 - 0.75)) * 100', expected: 95 }
  },
  {
    id: 'orig-md-prb-002',
    subject: 'quant',
    chapter: 'probability',
    topic: 'Exactly One Independent Event',
    difficulty: 2,
    q: 'In campus placements, Arjun clears the final interview with probability 0.60 and Meera independently clears it with probability 0.70. What is the percentage probability that exactly one of them is selected?',
    choices: ['42%', '46%', '54%', '88%'],
    ans: 1,
    explain: 'Add the two disjoint cases: (Arjun yes, Meera no) + (Arjun no, Meera yes) = (0.60 × 0.30) + (0.40 × 0.70) = 0.18 + 0.28 = 0.46 = 46%. Trap: 88% is the probability that “at least one” succeeds, which mistakenly keeps the 42% “both selected” case.',
    check: { expr: '(0.6 * (1 - 0.7) + (1 - 0.6) * 0.7) * 100', expected: 46 }
  },
  {
    id: 'orig-md-prb-003',
    subject: 'quant',
    chapter: 'probability',
    topic: 'Committee Selection with Minimum Count',
    difficulty: 3,
    q: 'A solar-rooftop startup forms a 3-person review panel from 4 electrical engineers and 3 software engineers. How many distinct panels contain at least 2 electrical engineers?',
    choices: ['18', '20', '22', '24'],
    ans: 2,
    explain: 'Sum the valid compositions: (2 electrical, 1 software) = C(4,2) × C(3,1) = 6 × 3 = 18; plus (3 electrical, 0 software) = C(4,3) = 4. Total = 18 + 4 = 22 panels. Check via complement: C(7,3) − [C(3,3) + C(4,1)·C(3,2)] = 35 − 13 = 22.',
    check: { expr: '(4 * 3 / 2) * 3 + 4', expected: 22 }
  },
  {
    id: 'orig-md-prb-004',
    subject: 'quant',
    chapter: 'probability',
    topic: 'Conditional Probability (Bayes Tree)',
    difficulty: 3,
    q: 'A textile mill sources 40% of its yarn cones from Loom A (5% defective) and 60% from Loom B (10% defective). Given that a randomly inspected cone is defective, what is the percentage probability that it came from Loom B?',
    choices: ['60%', '66.7%', '72%', '75%'],
    ans: 3,
    explain: 'Picture 1,000 cones: Loom A makes 400 with 400 × 0.05 = 20 defective; Loom B makes 600 with 600 × 0.10 = 60 defective. Out of 80 defective cones in total, Loom B accounts for 60 / 80 = 75%. Shortcut: converting percentages to a base of 1,000 avoids nested fractions.',
    check: { expr: '((0.60 * 0.10) / (0.40 * 0.05 + 0.60 * 0.10)) * 100', expected: 75 }
  },

  // --- mensuration (4) ---
  {
    id: 'orig-md-men-001',
    subject: 'quant',
    chapter: 'mensuration',
    topic: 'Rectangle Area Percentage Scaling',
    difficulty: 2,
    q: 'To fit around a terrace water tank, a solar installer increases a rectangular panel array’s length by 25% and reduces its width by 16%. What is the net percentage change in total panel area?',
    choices: ['4% increase', '5% increase', '9% increase', '1% decrease'],
    ans: 1,
    explain: 'Apply the successive-change factor: 1.25 × 0.84 = 1.05, meaning a 5% increase. Shortcut: use a + b + ab/100 = 25 − 16 + (25 × −16)/100 = 9 − 4 = +5%. Trap: guessing +9% ignores the −4% cross-interaction term.',
    check: { expr: '(1.25 * 0.84 - 1) * 100', expected: 5 }
  },
  {
    id: 'orig-md-men-002',
    subject: 'quant',
    chapter: 'mensuration',
    topic: 'Outer Border Path Area',
    difficulty: 2,
    q: 'A rectangular cold-storage depot measures 30 m by 20 m. A uniform 2 m-wide paved service lane surrounds all four outer walls. What is the area of the service lane?',
    choices: ['104 m²', '200 m²', '216 m²', '232 m²'],
    ans: 2,
    explain: 'The lane adds 2 m to both opposite edges, so outer dimensions are 34 m × 24 m = 816 m². Subtract the depot’s 30 × 20 = 600 m² to get 216 m². Shortcut: 2w(L + B + 2w) = 4(30 + 20 + 4) = 216 m². Trap: adding 2 m only once (32 × 22) misses half the border.',
    check: { expr: '(30 + 4) * (20 + 4) - 30 * 20', expected: 216 }
  },
  {
    id: 'orig-md-men-003',
    subject: 'quant',
    chapter: 'mensuration',
    topic: 'Melting Three Spheres into One',
    difficulty: 3,
    q: 'Three solid steel spheres of radii 3 cm, 4 cm, and 5 cm are melted and recast with zero loss into a single solid sphere. What is the radius of the new sphere?',
    choices: ['6 cm', '7 cm', '8 cm', '9 cm'],
    ans: 0,
    explain: 'Volume is conserved: (4/3)π(3³ + 4³ + 5³) = (4/3)πR³. Cancel (4/3)π immediately: R³ = 27 + 64 + 125 = 216, so R = ∛216 = 6 cm. Shortcut: memorize the classic cube identity 3³ + 4³ + 5³ = 6³.',
    check: { expr: 'Math.cbrt(3**3 + 4**3 + 5**3)', expected: 6 }
  },
  {
    id: 'orig-md-men-004',
    subject: 'quant',
    chapter: 'mensuration',
    topic: 'Open-Top Cylindrical Tank Surface Area',
    difficulty: 3,
    q: 'A dairy co-op installs an open-top cylindrical milk silo of radius 7 m and height 10 m. Taking π = 22/7, what inner surface area (floor plus curved wall) requires stainless-steel lining?',
    choices: ['440 m²', '550 m²', '594 m²', '748 m²'],
    ans: 2,
    explain: 'Open-top area = πr² + 2πrh = (22/7)(49) + 2(22/7)(7)(10) = 154 + 440 = 594 m². Trap: applying the closed-cylinder formula 2πr(r + h) yields 748 m² by mistakenly lining a nonexistent lid.',
    check: { expr: '(22/7) * 7**2 + 2 * (22/7) * 7 * 10', expected: 594 }
  },

  // --- geometry (4) ---
  {
    id: 'orig-md-geo-001',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Regular Polygon Sides from Interior Angle',
    difficulty: 2,
    q: 'A rooftop drone landing pad is laid out as a regular polygon in which every interior angle measures 150°. How many sides does the pad have?',
    choices: ['10', '12', '14', '15'],
    ans: 1,
    explain: 'Shortcut: convert straight to the exterior angle = 180° − 150° = 30°. Because exterior angles of any convex polygon sum to 360°, the number of sides n = 360° / 30° = 12. This is much faster than solving (n − 2)180/n = 150.',
    check: { expr: '360 / (180 - 150)', expected: 12 }
  },
  {
    id: 'orig-md-geo-002',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Similar Triangle Area Scaling',
    difficulty: 2,
    q: 'A triangular rooftop solar array is geometrically similar to its scale prototype, with corresponding sides in the ratio 5 : 2. If the prototype covers 16 m², what is the area of the full-scale array?',
    choices: ['40 m²', '64 m²', '80 m²', '100 m²'],
    ans: 3,
    explain: 'Area scales as the square of the linear ratio: (5/2)² = 25/4. Full-scale area = 16 × (25/4) = 100 m². Trap: multiplying 16 by the linear ratio 5/2 wrongly gives 40 m².',
    check: { expr: '16 * (5 / 2) ** 2', expected: 100 }
  },
  {
    id: 'orig-md-geo-003',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Inscribed Angle & Central Isosceles Triangle',
    difficulty: 3,
    q: 'Points A, B, and C lie on the rim of a circular metro roundabout with centre O (C on the major arc AB). If ∠ACB = 54°, what is the measure of angle ∠OAB?',
    choices: ['27°', '36°', '45°', '54°'],
    ans: 1,
    explain: 'The central angle is twice the inscribed angle on the same arc: ∠AOB = 2 × 54° = 108°. Because OA = OB are radii, △OAB is isosceles, so ∠OAB = (180° − 108°)/2 = 36°. Shortcut: whenever C is on the major arc, ∠OAB = 90° − ∠ACB.',
    check: { expr: '(180 - 2 * 54) / 2', expected: 36 }
  },
  {
    id: 'orig-md-geo-004',
    subject: 'quant',
    chapter: 'geometry',
    topic: 'Tangent–Secant Power of a Point',
    difficulty: 3,
    q: 'From a junction P outside a circular park, tangent PT touches the rim at T, while secant PAB enters at A and exits at B. If PA = 4 m and chord AB = 12 m, what is the length of tangent PT?',
    choices: ['6 m', '8 m', '√48 m', '10 m'],
    ans: 1,
    explain: 'By the tangent–secant theorem, PT² = PA × PB, where PB is the FULL secant from P to B: PB = 4 + 12 = 16 m. Thus PT² = 4 × 16 = 64 ⇒ PT = 8 m. Trap: multiplying PA × AB = 4 × 12 = 48 wrongly uses only the internal chord instead of PB.',
    check: { expr: 'Math.sqrt(4 * (4 + 12))', expected: 8 }
  },

  // =========================================================================
  // LOGICAL REASONING — 10 questions (L2 & L3 tricky traps)
  // =========================================================================

  // --- number-series (3) ---
  {
    id: 'orig-md-ns-001',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Stepped Half-Integer Multiplier',
    difficulty: 2,
    q: 'Find the next number in the series: 8, 12, 24, 60, 180, ?',
    choices: ['540', '600', '630', '720'],
    ans: 2,
    explain: 'Inspect consecutive ratios: 12/8 = 1.5, 24/12 = 2, 60/24 = 2.5, 180/60 = 3. Each multiplier rises by +0.5, so the next step multiplies by 3.5: 180 × 3.5 = 630. Trap: defaulting to ×3 or ×4 misses the half-integer step.',
    check: { expr: '180 * 3.5', expected: 630 }
  },
  {
    id: 'orig-md-ns-002',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Cube Minus Square Progression',
    difficulty: 3,
    q: 'Determine the missing term in the series: 4, 18, 48, 100, 180, ?',
    choices: ['288', '294', '300', '306'],
    ans: 1,
    explain: 'Each term matches n³ − n² = n²(n − 1) starting at n = 2: 8 − 4 = 4, 27 − 9 = 18, 64 − 16 = 48, 125 − 25 = 100, 216 − 36 = 180. For n = 7: 343 − 49 = 294. Cross-check via differences: 14, 30, 52, 80, 114 (second differences +16, +22, +28, +34).',
    check: { expr: '7 ** 3 - 7 ** 2', expected: 294 }
  },
  {
    id: 'orig-md-ns-003',
    subject: 'logic',
    chapter: 'number-series',
    topic: 'Alternating Double ±1 Series',
    difficulty: 3,
    q: 'What comes next in the sequence: 3, 5, 11, 21, 43, 85, ?',
    choices: ['169', '170', '171', '173'],
    ans: 2,
    explain: 'Each step doubles the previous term while alternating −1 and +1: 3×2−1 = 5, 5×2+1 = 11, 11×2−1 = 21, 21×2+1 = 43, 43×2−1 = 85. Next is 85×2+1 = 171. (Cross-check: tₙ = tₙ₋₁ + 2·tₙ₋₂ gives 85 + 86 = 171 as well.)',
    check: { expr: '85 * 2 + 1', expected: 171 }
  },

  // --- deduction (4) ---
  {
    id: 'orig-md-ded-001',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Syllogism with Negative Exclusion',
    difficulty: 2,
    q: 'Statements: All powerlooms are machines. No machine is battery-run. Some chargers are battery-run.\nConclusions: (I) No powerloom is battery-run. (II) Some chargers are not machines.',
    choices: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'],
    ans: 2,
    explain: 'Powerlooms sit completely inside machines, which are completely disjoint from battery-run items, forcing (I) No powerloom is battery-run. The portion of chargers that is battery-run must also lie outside machines, forcing (II) Some chargers are not machines.',
  },
  {
    id: 'orig-md-ded-002',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Syllogism Either-Or Complementary Pair',
    difficulty: 2,
    q: 'Statements: Some buses are electric. Some electric vehicles are hybrids.\nConclusions: (I) Some buses are hybrids. (II) No bus is a hybrid.',
    choices: ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither follows'],
    ans: 2,
    explain: 'No statement links buses directly to hybrids, so individually neither (I) nor (II) is guaranteed. However, (I) “Some buses are hybrids” and (II) “No bus is a hybrid” form a strict complementary pair—exactly one of them must hold in every valid Venn diagram. Trap: picking “Neither” misses the Either-Or rule.',
  },
  {
    id: 'orig-md-ded-003',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Ranking Queue After Position Swap',
    difficulty: 3,
    q: 'In a campus placement queue, Aarav stands 11th from the front and Diya stands 14th from the back. After they swap places, Aarav becomes 18th from the front. How many candidates are in the queue?',
    choices: ['29', '30', '31', '32'],
    ans: 2,
    explain: 'By swapping, Aarav occupies Diya’s original spot—so that single position is now known from both ends: 18th from the front and 14th from the back. Total = 18 + 14 − 1 = 31 candidates. Trap: never mix Aarav’s old rank (11th) with Diya’s rank (14th).',
    check: { expr: '18 + 14 - 1', expected: 31 }
  },
  {
    id: 'orig-md-ded-004',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Circular Seating Facing Centre',
    difficulty: 3,
    q: 'Six solar engineers—P, Q, R, S, T, and U—sit equally spaced around a circular table facing the centre. P sits opposite S. Q sits immediately to the right of P. T sits immediately to the left of S. U is not adjacent to P. Who sits directly opposite Q?',
    choices: ['R', 'T', 'U', 'S'],
    ans: 2,
    explain: 'Index seats 0–5 clockwise (facing centre: left is +1 clockwise, right is −1 counterclockwise). Place P at 0, so opposite S is at 3. Q (right of P) sits at 5, and T (left of S) sits at 4. Remaining seats are 1 and 2; since U cannot sit adjacent to P (seat 0), U takes 2 and R takes 1. Opposite seat 5 (Q) is seat 2 (U).',
  },

  // --- data-sufficiency (3) ---
  {
    id: 'orig-md-ds-001',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Net Revenue Without Base Figures',
    difficulty: 2,
    q: 'Did the dairy co-op’s total milk revenue increase from 2024 to 2025?\nStatement I: Milk volume sold rose by 20% in 2025 compared with 2024.\nStatement II: The average selling price per litre dropped by 15% in 2025 compared with 2024.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are sufficient, while neither alone is sufficient.',
      'Even both statements together are not sufficient.'
    ],
    ans: 2,
    explain: 'Revenue = Volume × Price. Neither statement alone fixes the other factor. Together, the net revenue multiplier is 1.20 × 0.85 = 1.02 (+2%), answering “Yes” definitively. Trap: assuming actual rupee or litre figures are needed for a Yes/No direction question.',
  },
  {
    id: 'orig-md-ds-002',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Intersecting Multi-Root Constraints',
    difficulty: 3,
    q: 'What is the value of the real number x?\nStatement I: x² = 25.\nStatement II: |x − 2| = 3.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are sufficient, while neither alone is sufficient.',
      'Even both statements together are not sufficient.'
    ],
    ans: 2,
    explain: 'Statement I yields x ∈ {5, −5} (two candidates, insufficient). Statement II yields x − 2 = ±3, so x ∈ {5, −1} (two candidates, insufficient). Together, the intersection {5, −5} ∩ {5, −1} = {5} uniquely determines x = 5. Trap: rejecting both statements without checking if their solution sets share exactly one root.',
  },
  {
    id: 'orig-md-ds-003',
    subject: 'logic',
    chapter: 'data-sufficiency',
    topic: 'Distance Independence of Round-Trip Speed',
    difficulty: 3,
    q: 'A courier drone flies from Depot A to Hub B and returns straight to Depot A along the same route. What is its average speed for the full round trip?\nStatement I: Its outbound speed is 40 km/h and its return speed is 60 km/h.\nStatement II: The one-way distance between Depot A and Hub B is 30 km.',
    choices: [
      'Statement I alone is sufficient, while Statement II alone is not.',
      'Statement II alone is sufficient, while Statement I alone is not.',
      'Both statements together are sufficient, while neither alone is sufficient.',
      'Even both statements together are not sufficient.'
    ],
    ans: 0,
    explain: 'When outbound and return distances are equal, average speed equals the harmonic mean 2ab/(a + b) regardless of distance. Statement I alone yields (2 × 40 × 60)/(40 + 60) = 48 km/h. Statement II gives distance without speed or time. Trap: falsely assuming you must know the 30 km distance to compute average speed.',
  }
];
