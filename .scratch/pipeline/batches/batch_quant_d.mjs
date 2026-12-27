// Batch D: Original Quantitative Aptitude (TSD, Time & Work, Mixtures, Algebra, Probability, Mensuration, Geometry)
export const BATCH_QUANT_D = [
  // --- tsd (9) ---
  {
    id: 'orig-qd-tsd-001', subject: 'quant', chapter: 'tsd', topic: 'Average Speed Unequal Distances', difficulty: 1,
    q: 'A delivery van drives 120 km along a highway at 60 km/h and then 90 km through hill roads at 30 km/h. What is its average speed for the entire journey?',
    choices: ['42 km/h', '45 km/h', '40 km/h', '44 km/h'], ans: 0,
    explain: 'Highway time = 120 / 60 = 2 hours. Hill time = 90 / 30 = 3 hours. Total distance = 120 + 90 = 210 km in 5 hours, so average speed = 210 / 5 = 42 km/h.',
    check: { expr: '(120 + 90) / (120/60 + 90/30)', expected: 42 }
  },
  {
    id: 'orig-qd-tsd-002', subject: 'quant', chapter: 'tsd', topic: 'Opposite Trains Passing', difficulty: 2,
    q: 'A 180 m passenger train travelling at 72 km/h and a 220 m express train travelling at 108 km/h move toward each other on parallel tracks. How many seconds pass from the moment their fronts meet until their tails clear?',
    choices: ['6 seconds', '7.5 seconds', '8 seconds', '10 seconds'], ans: 2,
    explain: 'Combined relative speed = (72 + 108) × 5/18 = 180 × 5/18 = 50 m/s. Total distance to clear = 180 + 220 = 400 m. Time = 400 / 50 = 8 seconds.',
    check: { expr: '(180 + 220) / ((72 + 108) * 5 / 18)', expected: 8 }
  },
  {
    id: 'orig-qd-tsd-003', subject: 'quant', chapter: 'tsd', topic: 'Boats and Streams Round Trip', difficulty: 2,
    q: 'A kayaker paddles at 9 km/h in still water along a canal whose current flows at 3 km/h. How many total hours are needed for a round trip between two docks 24 km apart?',
    choices: ['5 hours', '5.5 hours', '6 hours', '6.5 hours'], ans: 2,
    explain: 'Downstream speed = 9 + 3 = 12 km/h, taking 24 / 12 = 2 hours. Upstream speed = 9 − 3 = 6 km/h, taking 24 / 6 = 4 hours. Total round-trip time = 2 + 4 = 6 hours.',
    check: { expr: '24 / (9 + 3) + 24 / (9 - 3)', expected: 6 }
  },
  {
    id: 'orig-qd-tsd-004', subject: 'quant', chapter: 'tsd', topic: 'Circular Track Opposite Directions', difficulty: 2,
    q: 'Two athletes start together from the same marker on a 1,200 m circular track and sprint in opposite directions at 4 m/s and 6 m/s. After how many seconds do they meet for the first time?',
    choices: ['100 seconds', '120 seconds', '150 seconds', '600 seconds'], ans: 1,
    explain: 'Moving in opposite directions, their closing speed is 4 + 6 = 10 m/s. Together they must cover one full lap of 1,200 m, so they meet after 1,200 / 10 = 120 seconds.',
    check: { expr: '1200 / (4 + 6)', expected: 120 }
  },
  {
    id: 'orig-qd-tsd-005', subject: 'quant', chapter: 'tsd', topic: 'Linear Race Margins', difficulty: 2,
    q: 'Running at steady speeds in a 1,000 m sprint, Aarav finishes 100 m ahead of Kabir, and Kabir finishes 100 m ahead of Dev in a separate 1,000 m sprint. By how many metres would Aarav beat Dev in a 1,000 m race?',
    choices: ['180 m', '190 m', '200 m', '210 m'], ans: 1,
    explain: 'Kabir covers 900 m while Aarav covers 1,000 m. Since Dev runs at 900/1,000 = 0.9 of Kabir’s speed, when Kabir reaches 900 m, Dev has covered 900 × 0.9 = 810 m. Aarav wins by 1,000 − 810 = 190 m.',
    check: { expr: '1000 - (900 * 900 / 1000)', expected: 190 }
  },
  {
    id: 'orig-qd-tsd-006', subject: 'quant', chapter: 'tsd', topic: 'Relative Speed Chase', difficulty: 1,
    q: 'A harbour patrol boat spots an unmanned skiff 6 km ahead drifting in the same direction along a straight channel at 8 km/h. If the patrol boat pursues at 20 km/h, how many minutes does it take to reach the skiff?',
    choices: ['24 minutes', '36 minutes', '45 minutes', '30 minutes'], ans: 3,
    explain: 'Closing speed = 20 − 8 = 12 km/h. Time to close 6 km = 6 / 12 = 0.5 hours, which equals 30 minutes.',
    check: { expr: '(6 / (20 - 8)) * 60', expected: 30 }
  },
  {
    id: 'orig-qd-tsd-007', subject: 'quant', chapter: 'tsd', topic: 'Train Overtaking Jogger', difficulty: 3,
    q: 'A 250 m metro train travelling at 68 km/h overtakes a jogger running in the same direction on a parallel path at 8 km/h. How many seconds does the train take to pass the jogger completely?',
    choices: ['12 seconds', '15 seconds', '18 seconds', '20 seconds'], ans: 1,
    explain: 'Relative speed in the same direction = 68 − 8 = 60 km/h = 60 × 5/18 = 50/3 m/s. Time to cover the train’s 250 m length = 250 ÷ (50/3) = 15 seconds.',
    check: { expr: '250 / ((68 - 8) * 5 / 18)', expected: 15 }
  },
  {
    id: 'orig-qd-tsd-008', subject: 'quant', chapter: 'tsd', topic: 'Stoppage Time per Hour', difficulty: 3,
    q: 'Without halts, an express coach averages 60 km/h. Including roadside stops, its overall average speed drops to 48 km/h. On average, for how many minutes per hour does the coach stop?',
    choices: ['10 minutes', '15 minutes', '8 minutes', '12 minutes'], ans: 3,
    explain: 'In one hour, the coach covers 60 − 48 = 12 km less distance because of halts. At 60 km/h, 12 km corresponds to 12 / 60 = 1/5 hour, which is 12 minutes.',
    check: { expr: '((60 - 48) / 60) * 60', expected: 12 }
  },
  {
    id: 'orig-qd-tsd-009', subject: 'quant', chapter: 'tsd', topic: 'Early-Late Schedule', difficulty: 3,
    q: 'A field botanist drives from base camp to a weather station at 40 km/h and arrives 15 minutes past the scheduled upload window. Driving at 50 km/h gets her there 9 minutes early. How far is the weather station from camp?',
    choices: ['80 km', '72 km', '60 km', '90 km'], ans: 0,
    explain: 'Total time difference = 15 + 9 = 24 minutes = 0.4 hours. So d/40 − d/50 = 0.4 ⇒ d/200 = 0.4 ⇒ d = 80 km.',
    check: { expr: '(24 / 60) / (1/40 - 1/50)', expected: 80 }
  },

  // --- time-work (9) ---
  {
    id: 'orig-qd-tw-001', subject: 'quant', chapter: 'time-work', topic: 'Three-Worker LCM Method', difficulty: 1,
    q: 'Neha, Tariq, and Suresh can decorate a wedding cake batch alone in 12, 15, and 20 hours respectively. Working together from the start, how many hours will they take?',
    choices: ['4 hours', '5 hours', '6 hours', '4.5 hours'], ans: 1,
    explain: 'Set total work = LCM(12, 15, 20) = 60 units. Rates are 5, 4, and 3 units/hour, giving a combined rate of 12 units/hour. Time = 60 / 12 = 5 hours.',
    check: { expr: '60 / (60/12 + 60/15 + 60/20)', expected: 5 }
  },
  {
    id: 'orig-qd-tw-002', subject: 'quant', chapter: 'time-work', topic: 'Two Inlets and One Drain', difficulty: 2,
    q: 'Inlet A fills a hatchery tank in 6 hours, Inlet B fills it in 9 hours, and Drain C empties a full tank in 18 hours. If all three are opened when the tank is empty, how many hours will it take to fill?',
    choices: ['3.5 hours', '4 hours', '5 hours', '4.5 hours'], ans: 3,
    explain: 'Take tank capacity = LCM(6, 9, 18) = 18 units. Hourly net rate = 3 + 2 − 1 = 4 units/hour. Fill time = 18 / 4 = 4.5 hours.',
    check: { expr: '18 / (18/6 + 18/9 - 18/18)', expected: 4.5 }
  },
  {
    id: 'orig-qd-tw-003', subject: 'quant', chapter: 'time-work', topic: 'Cistern Leak Rate', difficulty: 2,
    q: 'A solar pump fills a farm reservoir in 10 hours under normal conditions, but due to a crack near the floor it takes 15 hours to fill. How many hours would the crack alone take to empty a full reservoir?',
    choices: ['30 hours', '25 hours', '20 hours', '35 hours'], ans: 0,
    explain: 'Pump rate is 1/10 tank/hour and net rate is 1/15 tank/hour. Leak rate = 1/10 − 1/15 = (3 − 2)/30 = 1/30 tank/hour, so the crack empties it in 30 hours.',
    check: { expr: '1 / (1/10 - 1/15)', expected: 30 }
  },
  {
    id: 'orig-qd-tw-004', subject: 'quant', chapter: 'time-work', topic: 'Alternate Days Fractional Finish', difficulty: 3,
    q: 'Artisan P can carve a wooden panel in 8 days and Artisan Q in 12 days. They work on alternate days starting with P on Day 1. How many days in total are required to finish the panel?',
    choices: ['9 days', '9.5 days', '10 days', '10.5 days'], ans: 1,
    explain: 'Set work = LCM(8, 12) = 24 units. P does 3 units/day and Q does 2 units/day, so each 2-day cycle completes 5 units. Four cycles (8 days) finish 20 units. On Day 9, P does 3 units (1 unit left). On Day 10, Q finishes 1 unit in 1/2 day. Total = 9.5 days.',
    check: { expr: '4 * 2 + 1 + 1/2', expected: 9.5 }
  },
  {
    id: 'orig-qd-tw-005', subject: 'quant', chapter: 'time-work', topic: 'Worker Leaving Early', difficulty: 2,
    q: 'Ananya can catalogue a library wing in 15 days and Bharat in 20 days. They begin together, but Ananya leaves after 6 days. How many additional days does Bharat need to finish alone?',
    choices: ['5 days', '7 days', '6 days', '8 days'], ans: 2,
    explain: 'Total work = LCM(15, 20) = 60 units. Ananya does 4/day and Bharat does 3/day. In 6 days together they finish 6 × 7 = 42 units, leaving 18 units. Bharat finishes alone in 18 / 3 = 6 days.',
    check: { expr: '(60 - 6 * (60/15 + 60/20)) / (60/20)', expected: 6 }
  },
  {
    id: 'orig-qd-tw-006', subject: 'quant', chapter: 'time-work', topic: 'Work and Wages', difficulty: 2,
    q: 'Two freelancers split ₹12,600 for completing a sprint together. Meera alone could finish the job in 12 days, while Kabir alone would need 16 days. What is Meera’s fair share of the fee?',
    choices: ['₹7,200', '₹6,800', '₹5,400', '₹7,600'], ans: 0,
    explain: 'Wages follow efficiency ratio: Meera : Kabir = 1/12 : 1/16 = 4 : 3. Meera’s share = ₹12,600 × (4 / 7) = ₹1,800 × 4 = ₹7,200.',
    check: { expr: '12600 * (1/12) / (1/12 + 1/16)', expected: 7200 }
  },
  {
    id: 'orig-qd-tw-007', subject: 'quant', chapter: 'time-work', topic: 'Technicians and Apprentices', difficulty: 3,
    q: 'Either 4 technicians or 6 apprentices can wire a server room in 18 days. Working together, how many days will 6 technicians and 6 apprentices take to wire the same room?',
    choices: ['6 days', '7.2 days', '7.5 days', '8 days'], ans: 1,
    explain: '4 technicians = 6 apprentices, so 1 technician = 1.5 apprentices. Thus 6 technicians + 6 apprentices = 9 + 6 = 15 apprentices. Total work = 6 × 18 = 108 apprentice-days. Time = 108 / 15 = 7.2 days.',
    check: { expr: '(6 * 18) / (6 * (6/4) + 6)', expected: 7.2 }
  },
  {
    id: 'orig-qd-tw-008', subject: 'quant', chapter: 'time-work', topic: 'Crew Reinforcement', difficulty: 2,
    q: 'A crew of 24 workers is contracted to repave a street in 20 days. After 5 days, 6 more workers of equal skill join the site. How many more days are needed to finish the street?',
    choices: ['10 days', '11 days', '14 days', '12 days'], ans: 3,
    explain: 'Remaining work after 5 days = 24 × (20 − 5) = 360 worker-days. With 24 + 6 = 30 workers on site, remaining time = 360 / 30 = 12 days.',
    check: { expr: '(24 * (20 - 5)) / (24 + 6)', expected: 12 }
  },
  {
    id: 'orig-qd-tw-009', subject: 'quant', chapter: 'time-work', topic: 'Relative Machine Efficiency', difficulty: 1,
    q: 'A laser press prints twice as fast as an inkjet press. If the laser press finishes a manual batch alone in 15 minutes, how many minutes do both presses take when operating together?',
    choices: ['8 minutes', '9 minutes', '10 minutes', '12 minutes'], ans: 2,
    explain: 'The laser rate is 1/15 batch/min and the slower inkjet rate is 1/30 batch/min. Combined rate = 1/15 + 1/30 = 3/30 = 1/10 batch/min, so together they finish in 10 minutes.',
    check: { expr: '1 / (1/15 + 1/30)', expected: 10 }
  },

  // --- mixtures (8) ---
  {
    id: 'orig-qd-mix-001', subject: 'quant', chapter: 'mixtures', topic: 'Alligation with Profit Margin', difficulty: 2,
    q: 'A grocer blends cardamom costing ₹800/kg with a grade costing ₹1,200/kg and sells the mixture at ₹1,045/kg for a 10% profit. In what ratio did she mix the cheaper grade to the dearer grade?',
    choices: ['3 : 5', '5 : 3', '2 : 1', '3 : 2'], ans: 1,
    explain: 'Cost price of the blend = 1,045 / 1.10 = ₹950/kg. By alligation, cheaper : dearer = (1,200 − 950) : (950 − 800) = 250 : 150 = 5 : 3.',
    check: { expr: '(1200 - 1045/1.1) / (1045/1.1 - 800)', expected: 5/3 }
  },
  {
    id: 'orig-qd-mix-002', subject: 'quant', chapter: 'mixtures', topic: 'Unequal Alloy Blending', difficulty: 2,
    q: 'Alloy A contains zinc and nickel in the ratio 2 : 3, and Alloy B contains them in the ratio 4 : 1. If 2 kg of Alloy A is melted with 3 kg of Alloy B, what is the ratio of zinc to nickel in the new alloy?',
    choices: ['16 : 9', '12 : 7', '3 : 2', '5 : 3'], ans: 0,
    explain: 'Zinc = 2×(2/5) + 3×(4/5) = 0.8 + 2.4 = 3.2 kg. Nickel = 2×(3/5) + 3×(1/5) = 1.2 + 0.6 = 1.8 kg. Ratio = 3.2 : 1.8 = 16 : 9.',
    check: { expr: '(2*(2/5) + 3*(4/5)) / (2*(3/5) + 3*(1/5))', expected: 16/9 }
  },
  {
    id: 'orig-qd-mix-003', subject: 'quant', chapter: 'mixtures', topic: 'Evaporation Concentration', difficulty: 2,
    q: 'An open copper vat contains 60 litres of a 15% sugar syrup. How many litres of water must be boiled off so that the remaining syrup has a 20% sugar concentration?',
    choices: ['10 L', '12 L', '15 L', '18 L'], ans: 2,
    explain: 'Pure sugar remains fixed at 0.15 × 60 = 9 litres. For 9 litres to represent 20% of the new volume V, we need V = 9 / 0.20 = 45 litres. Water evaporated = 60 − 45 = 15 litres.',
    check: { expr: '60 - (0.15 * 60) / 0.20', expected: 15 }
  },
  {
    id: 'orig-qd-mix-004', subject: 'quant', chapter: 'mixtures', topic: 'Three-Cycle Replacement', difficulty: 3,
    q: 'A 64-litre drum is filled with pure biodiesel. Sixteen litres are drained and replaced with regular diesel; this identical procedure is carried out three times in total. How many litres of biodiesel remain?',
    choices: ['24 L', '27 L', '32 L', '36 L'], ans: 1,
    explain: 'Each cycle retains (64 − 16) / 64 = 3/4 of the remaining biodiesel. After 3 cycles: 64 × (3/4)³ = 64 × 27/64 = 27 litres.',
    check: { expr: '64 * ((64 - 16) / 64) ** 3', expected: 27 }
  },
  {
    id: 'orig-qd-mix-005', subject: 'quant', chapter: 'mixtures', topic: 'Water-Milk Profit Percentage', difficulty: 1,
    q: 'A vendor adds free water to pure milk and sells the diluted mixture at the cost price of pure milk, making a 25% profit. What percentage of the final mixture is water?',
    choices: ['15%', '25%', '22.5%', '20%'], ans: 3,
    explain: 'A 25% gain implies milk : water = 100 : 25 = 4 : 1. Therefore, water accounts for 1 / (4 + 1) = 1/5 = 20% of the total mixture.',
    check: { expr: '(25 / (100 + 25)) * 100', expected: 20 }
  },
  {
    id: 'orig-qd-mix-006', subject: 'quant', chapter: 'mixtures', topic: 'Partial Mixture Replacement', difficulty: 3,
    q: 'A dispenser holds 36 litres of juice and water in the ratio 5 : 4. If 9 litres of the mixture are drawn out and replaced with 9 litres of pure water, how many litres of juice remain in the dispenser?',
    choices: ['15 L', '16 L', '14 L', '18 L'], ans: 0,
    explain: 'Initial juice = 36 × (5 / 9) = 20 litres. Pouring out 9 litres removes 9/36 = 1/4 of the mixture, leaving 3/4 of the juice: 20 × 3/4 = 15 litres. Adding water adds no juice.',
    check: { expr: '(36 * 5 / 9) * ((36 - 9) / 36)', expected: 15 }
  },
  {
    id: 'orig-qd-mix-007', subject: 'quant', chapter: 'mixtures', topic: 'Weighted Average Price', difficulty: 1,
    q: 'A roastery combines 12 kg of Arabica beans at ₹600/kg with 8 kg of Robusta beans at ₹350/kg. What is the cost per kilogram of the blended coffee?',
    choices: ['₹475', '₹480', '₹500', '₹520'], ans: 2,
    explain: 'Total cost = (12 × 600) + (8 × 350) = 7,200 + 2,800 = ₹10,000. Total mass = 12 + 8 = 20 kg. Blended price = 10,000 / 20 = ₹500/kg.',
    check: { expr: '(12 * 600 + 8 * 350) / (12 + 8)', expected: 500 }
  },
  {
    id: 'orig-qd-mix-008', subject: 'quant', chapter: 'mixtures', topic: 'Target Acid Concentration', difficulty: 3,
    q: 'A laboratory technician mixes a 12% acid solution with a 30% acid solution to produce 45 litres of an 18% acid solution. How many litres of the 30% solution are required?',
    choices: ['12 L', '18 L', '20 L', '15 L'], ans: 3,
    explain: 'By alligation, ratio of 12% solution to 30% solution = (30 − 18) : (18 − 12) = 12 : 6 = 2 : 1. Volume of 30% solution = 45 × (1 / 3) = 15 litres.',
    check: { expr: '45 * (18 - 12) / (30 - 12)', expected: 15 }
  },

  // --- algebra (9) ---
  {
    id: 'orig-qd-alg-001', subject: 'quant', chapter: 'algebra', topic: 'Linear System Ticket Pricing', difficulty: 1,
    q: 'At a science museum, 3 adult passes and 2 student passes cost ₹520, while 1 adult pass and 2 student passes cost ₹280. What is the cost of one adult pass?',
    choices: ['₹100', '₹120', '₹140', '₹160'], ans: 1,
    explain: 'Subtract the second equation from the first: (3A + 2S) − (A + 2S) = 520 − 280 ⇒ 2A = 240 ⇒ A = ₹120.',
    check: { expr: '(520 - 280) / (3 - 1)', expected: 120 }
  },
  {
    id: 'orig-qd-alg-002', subject: 'quant', chapter: 'algebra', topic: 'Quadratic Equal Roots Discriminant', difficulty: 2,
    q: 'For what positive value of k does the quadratic equation 2x² + kx + 18 = 0 have exactly one repeated real root?',
    choices: ['6', '9', '12', '18'], ans: 2,
    explain: 'Equal roots occur when the discriminant b² − 4ac = 0. Thus k² − 4(2)(18) = 0 ⇒ k² = 144, giving the positive solution k = 12.',
    check: { expr: 'Math.sqrt(4 * 2 * 18)', expected: 12 }
  },
  {
    id: 'orig-qd-alg-003', subject: 'quant', chapter: 'algebra', topic: 'Vieta Reciprocal Sum', difficulty: 2,
    q: 'If p and q are the roots of the quadratic equation 3x² − 11x + 6 = 0, what is the value of 1/p + 1/q?',
    choices: ['11/6', '6/11', '11/3', '3/2'], ans: 0,
    explain: 'By Vieta’s formulas, p + q = 11/3 and pq = 6/3 = 2. Therefore 1/p + 1/q = (p + q) / (pq) = (11/3) / 2 = 11/6.',
    check: { expr: '(11 / 3) / (6 / 3)', expected: 11/6 }
  },
  {
    id: 'orig-qd-alg-004', subject: 'quant', chapter: 'algebra', topic: 'AP Term Count', difficulty: 2,
    q: 'An amphitheatre section has 18 seats in the front row, 22 in the second row, 26 in the third, and keeps increasing by 4 seats per row. If the top row has 90 seats, how many rows are in the section?',
    choices: ['17', '18', '20', '19'], ans: 3,
    explain: 'Use aₙ = a₁ + (n − 1)d: 90 = 18 + (n − 1)(4) ⇒ 72 = 4(n − 1) ⇒ n − 1 = 18 ⇒ n = 19 rows.',
    check: { expr: '(90 - 18) / 4 + 1', expected: 19 }
  },
  {
    id: 'orig-qd-alg-005', subject: 'quant', chapter: 'algebra', topic: 'Infinite Geometric Series', difficulty: 3,
    q: 'A rubber ball is dropped from a balcony 20 m above the ground and bounces back to 60% of its previous height on every rebound. What is the total vertical distance it travels before coming to rest?',
    choices: ['50 m', '60 m', '80 m', '100 m'], ans: 2,
    explain: 'Initial drop = 20 m. Each bounce goes up and back down: first rebound height is 20 × 0.6 = 12 m. Sum of all rebounds = 2 × [12 / (1 − 0.6)] = 2 × 30 = 60 m. Total distance = 20 + 60 = 80 m.',
    check: { expr: '20 + 2 * (20 * 0.6) / (1 - 0.6)', expected: 80 }
  },
  {
    id: 'orig-qd-alg-006', subject: 'quant', chapter: 'algebra', topic: 'Common Base Exponents', difficulty: 2,
    q: 'Solve for m: 9^(m − 1) = 27².',
    choices: ['3', '4', '5', '6'], ans: 1,
    explain: 'Rewrite both sides with base 3: (3²)^(m − 1) = (3³)² ⇒ 3^(2m − 2) = 3⁶. Equating exponents gives 2m − 2 = 6 ⇒ m = 4.',
    check: { expr: '((3 * 2) / 2) + 1', expected: 4 }
  },
  {
    id: 'orig-qd-alg-007', subject: 'quant', chapter: 'algebra', topic: 'Logarithmic Equation', difficulty: 3,
    q: 'If log₂(x) + log₂(x − 2) = 3 with x > 2, what is the value of x?',
    choices: ['4', '3', '5', '6'], ans: 0,
    explain: 'Combine logs: log₂[x(x − 2)] = 3 ⇒ x(x − 2) = 2³ = 8 ⇒ x² − 2x − 8 = 0 ⇒ (x − 4)(x + 2) = 0. Since x > 2, x = 4.',
    check: { expr: '(2 + Math.sqrt(4 + 32)) / 2', expected: 4 }
  },
  {
    id: 'orig-qd-alg-008', subject: 'quant', chapter: 'algebra', topic: 'Linear Inequality Integers', difficulty: 1,
    q: 'How many positive integers x satisfy the strict inequality 3x + 5 < 26?',
    choices: ['5', '7', '8', '6'], ans: 3,
    explain: 'Subtract 5: 3x < 21 ⇒ x < 7. The positive integer solutions are 1, 2, 3, 4, 5, and 6 — a total of 6 integers.',
    check: { expr: 'Math.ceil((26 - 5) / 3) - 1', expected: 6 }
  },
  {
    id: 'orig-qd-alg-009', subject: 'quant', chapter: 'algebra', topic: 'Composite Function Evaluation', difficulty: 2,
    q: 'Given f(x) = 2x + 3 and g(x) = x² − 1, what is the value of f(g(3))?',
    choices: ['17', '18', '19', '80'], ans: 2,
    explain: 'Evaluate the inner function first: g(3) = 3² − 1 = 8. Then feed that into f: f(8) = 2(8) + 3 = 19.',
    check: { expr: '2 * (3**2 - 1) + 3', expected: 19 }
  },

  // --- probability (9) ---
  {
    id: 'orig-qd-prb-001', subject: 'quant', chapter: 'probability', topic: 'Four Coin Tosses', difficulty: 1,
    q: 'A fair coin is tossed four independent times. What is the probability of obtaining exactly two heads?',
    choices: ['1/4', '3/8', '1/2', '5/16'], ans: 1,
    explain: 'Total outcomes = 2⁴ = 16. Ways to choose 2 tosses to be heads = C(4, 2) = 6. Probability = 6 / 16 = 3/8.',
    check: { expr: '6 / 16', expected: 3/8 }
  },
  {
    id: 'orig-qd-prb-002', subject: 'quant', chapter: 'probability', topic: 'Two-Dice Tail Sum', difficulty: 2,
    q: 'Two standard six-sided dice are rolled simultaneously. What is the probability that the sum of the two numbers exceeds 9?',
    choices: ['1/6', '1/9', '5/36', '1/4'], ans: 0,
    explain: 'Outcomes with sum > 9 are (4,6), (5,5), (6,4) for 10; (5,6), (6,5) for 11; and (6,6) for 12 — that is 6 out of 36 outcomes, so 6/36 = 1/6.',
    check: { expr: '6 / 36', expected: 1/6 }
  },
  {
    id: 'orig-qd-prb-003', subject: 'quant', chapter: 'probability', topic: 'Deck Union Probability', difficulty: 2,
    q: 'One card is pulled at random from a standard 52-card deck. What is the probability that it is either a King or a Heart?',
    choices: ['17/52', '1/4', '4/13', '5/13'], ans: 2,
    explain: 'There are 4 Kings and 13 Hearts, with the King of Hearts counted in both. By inclusion-exclusion: (4 + 13 − 1) / 52 = 16/52 = 4/13.',
    check: { expr: '(4 + 13 - 1) / 52', expected: 4/13 }
  },
  {
    id: 'orig-qd-prb-004', subject: 'quant', chapter: 'probability', topic: 'Drawing With Replacement', difficulty: 2,
    q: 'A crate contains 3 red balls and 5 blue balls. A ball is drawn, placed back inside, and a second ball is drawn at random. What is the probability both draws are red?',
    choices: ['3/28', '3/16', '1/8', '9/64'], ans: 3,
    explain: 'Because the first ball is replaced, the draws are independent with P(red) = 3/8 each time. Probability = (3/8) × (3/8) = 9/64.',
    check: { expr: '(3 / 8) * (3 / 8)', expected: 9/64 }
  },
  {
    id: 'orig-qd-prb-005', subject: 'quant', chapter: 'probability', topic: 'Different Colours Without Replacement', difficulty: 3,
    q: 'A velvet pouch holds 5 silver coins and 3 gold coins. If two coins are drawn together without replacement, what is the probability of drawing one silver and one gold coin?',
    choices: ['15/28', '15/64', '5/14', '3/7'], ans: 0,
    explain: 'Favourable pairs = C(5, 1) × C(3, 1) = 5 × 3 = 15. Total pairs = C(8, 2) = 28. Probability = 15/28.',
    check: { expr: '(5 * 3) / (8 * 7 / 2)', expected: 15/28 }
  },
  {
    id: 'orig-qd-prb-006', subject: 'quant', chapter: 'probability', topic: 'Line Permutations Adjacent Constraint', difficulty: 2,
    q: 'Five colleagues, including twins Riya and Diya, line up in a row for a group portrait. In how many arrangements do the twins stand directly beside each other?',
    choices: ['24', '48', '72', '96'], ans: 1,
    explain: 'Bundle Riya and Diya as one unit. Four units arrange in 4! = 24 ways, and the twins swap internally in 2! = 2 ways. Total = 24 × 2 = 48 arrangements.',
    check: { expr: '24 * 2', expected: 48 }
  },
  {
    id: 'orig-qd-prb-007', subject: 'quant', chapter: 'probability', topic: 'Combinations At-Least-One', difficulty: 3,
    q: 'A 3-member jury is selected from 4 architects and 3 historians. How many distinct juries contain at least one historian?',
    choices: ['24', '28', '31', '34'], ans: 2,
    explain: 'Total possible juries = C(7, 3) = 35. Juries with zero historians (all architects) = C(4, 3) = 4. Valid juries = 35 − 4 = 31.',
    check: { expr: '(7 * 6 * 5) / 6 - (4 * 3 * 2) / 6', expected: 31 }
  },
  {
    id: 'orig-qd-prb-008', subject: 'quant', chapter: 'probability', topic: 'Circular Table Seating', difficulty: 2,
    q: 'In how many distinct ways can 6 directors be seated around a circular board table, if arrangements differing only by rotation are considered identical?',
    choices: ['60', '240', '720', '120'], ans: 3,
    explain: 'Fix one director’s seat to eliminate rotational duplicates. The remaining 5 seats arrange in (6 − 1)! = 5! = 120 distinct ways.',
    check: { expr: '5 * 4 * 3 * 2 * 1', expected: 120 }
  },
  {
    id: 'orig-qd-prb-009', subject: 'quant', chapter: 'probability', topic: 'Independent Problem Solving', difficulty: 3,
    q: 'In a trivia round, Arun has a 1/2 probability of cracking a riddle and Bina independently has a 2/3 probability. What is the probability that at least one of them cracks it?',
    choices: ['1/3', '5/6', '2/3', '7/12'], ans: 1,
    explain: 'Probability neither cracks it = (1 − 1/2) × (1 − 2/3) = (1/2) × (1/3) = 1/6. Therefore P(at least one) = 1 − 1/6 = 5/6.',
    check: { expr: '1 - (1 - 1/2) * (1 - 2/3)', expected: 5/6 }
  },

  // --- mensuration (8) ---
  {
    id: 'orig-qd-men-001', subject: 'quant', chapter: 'mensuration', topic: 'Cylinder Curved Surface Area', difficulty: 1,
    q: 'A crew paints only the curved outer wall of a cylindrical grain silo with radius 7 m and height 10 m. Taking π = 22/7, what area do they paint?',
    choices: ['440 m²', '220 m²', '748 m²', '1,540 m²'], ans: 0,
    explain: 'Curved surface area = 2πrh = 2 × (22/7) × 7 × 10 = 44 × 10 = 440 m².',
    check: { expr: '2 * (22/7) * 7 * 10', expected: 440 }
  },
  {
    id: 'orig-qd-men-002', subject: 'quant', chapter: 'mensuration', topic: 'Cone Slant Surface Area', difficulty: 2,
    q: 'A conical festival marquee has a base radius of 6 m and vertical height of 8 m. Taking π = 3.14, how many square metres of canvas form its curved wall?',
    choices: ['150.72 m²', '188.4 m²', '301.44 m²', '226.08 m²'], ans: 1,
    explain: 'Slant height l = √(6² + 8²) = √100 = 10 m. Curved surface area = πrl = 3.14 × 6 × 10 = 188.4 m².',
    check: { expr: '3.14 * 6 * Math.sqrt(6**2 + 8**2)', expected: 188.4 }
  },
  {
    id: 'orig-qd-men-003', subject: 'quant', chapter: 'mensuration', topic: 'Hemisphere Total Surface Area', difficulty: 2,
    q: 'A solid decorative wooden hemisphere has a radius of 7 cm. Taking π = 22/7, what is its total surface area including the flat circular base?',
    choices: ['308 cm²', '440 cm²', '462 cm²', '616 cm²'], ans: 2,
    explain: 'Curved area (2πr²) plus flat circular base (πr²) gives total surface area = 3πr² = 3 × (22/7) × 49 = 3 × 154 = 462 cm².',
    check: { expr: '3 * (22/7) * 7**2', expected: 462 }
  },
  {
    id: 'orig-qd-men-004', subject: 'quant', chapter: 'mensuration', topic: 'Cuboid Space Diagonal', difficulty: 2,
    q: 'What is the maximum length of a straight rigid pipe that can be packed inside a rectangular shipping crate measuring 6 m long, 8 m wide, and 24 m tall?',
    choices: ['24 m', '25 m', '28 m', '26 m'], ans: 3,
    explain: 'The longest straight segment is the space diagonal: √(l² + w² + h²) = √(6² + 8² + 24²) = √(36 + 64 + 576) = √676 = 26 m.',
    check: { expr: 'Math.sqrt(6**2 + 8**2 + 24**2)', expected: 26 }
  },
  {
    id: 'orig-qd-men-005', subject: 'quant', chapter: 'mensuration', topic: 'Trapezium Area', difficulty: 1,
    q: 'A raised herb bed is shaped like a trapezium whose parallel borders are 14 m and 22 m long, separated by a perpendicular width of 9 m. What is the area of the bed?',
    choices: ['162 m²', '144 m²', '180 m²', '324 m²'], ans: 0,
    explain: 'Area = ½ × (sum of parallel sides) × height = 0.5 × (14 + 22) × 9 = 18 × 9 = 162 m².',
    check: { expr: '0.5 * (14 + 22) * 9', expected: 162 }
  },
  {
    id: 'orig-qd-men-006', subject: 'quant', chapter: 'mensuration', topic: 'Circle Sector Area', difficulty: 2,
    q: 'A rotating park sprinkler covers a 60° sector with a throw radius of 21 m. Taking π = 22/7, what area of turf does it irrigate?',
    choices: ['154 m²', '231 m²', '264 m²', '462 m²'], ans: 1,
    explain: 'Sector area = (θ / 360°) × πr² = (60 / 360) × (22/7) × 21² = (1/6) × 1,386 = 231 m².',
    check: { expr: '(60 / 360) * (22/7) * 21**2', expected: 231 }
  },
  {
    id: 'orig-qd-men-007', subject: 'quant', chapter: 'mensuration', topic: 'Cylinder Volume Scaling', difficulty: 3,
    q: 'If the radius of a cylindrical fuel tank is doubled and its height is decreased by 25%, by what percentage does its volume increase?',
    choices: ['100% increase', '150% increase', '200% increase', '300% increase'], ans: 2,
    explain: 'Volume V = πr²h scales by factor 2² × 0.75 = 4 × 0.75 = 3. Tripling the volume represents a (3 − 1) × 100% = 200% increase.',
    check: { expr: '(2**2 * 0.75 - 1) * 100', expected: 200 }
  },
  {
    id: 'orig-qd-men-008', subject: 'quant', chapter: 'mensuration', topic: 'Recasting Sphere to Cylinder', difficulty: 3,
    q: 'A solid brass sphere of radius 6 cm is melted and recast without loss into a solid cylinder of radius 4 cm. What is the height of the cylinder?',
    choices: ['12 cm', '15 cm', '16 cm', '18 cm'], ans: 3,
    explain: 'Equate volumes: (4/3)π(6³) = π(4²)h. Cancel π: (4/3) × 216 = 16h ⇒ 288 = 16h ⇒ h = 18 cm.',
    check: { expr: '((4/3) * 6**3) / (4**2)', expected: 18 }
  },

  // --- geometry (8) ---
  {
    id: 'orig-qd-geo-001', subject: 'quant', chapter: 'geometry', topic: 'Triangle Exterior Angle', difficulty: 1,
    q: 'In a triangular roof truss ABC, side BC is extended to D. If ∠A = 48° and the exterior angle ∠ACD measures 112°, what is the measure of interior angle ∠B?',
    choices: ['64°', '68°', '56°', '72°'], ans: 0,
    explain: 'An exterior angle of a triangle equals the sum of the two opposite interior angles: ∠A + ∠B = ∠ACD ⇒ ∠B = 112° − 48° = 64°.',
    check: { expr: '112 - 48', expected: 64 }
  },
  {
    id: 'orig-qd-geo-002', subject: 'quant', chapter: 'geometry', topic: 'Intersecting Chords Theorem', difficulty: 2,
    q: 'Two straight footpaths AB and CD span across a circular courtyard and intersect at point P. If AP = 6 m, PB = 8 m, and CP = 4 m, what is the length of PD?',
    choices: ['10 m', '12 m', '14 m', '16 m'], ans: 1,
    explain: 'By the intersecting chords theorem, AP × PB = CP × PD. Thus 6 × 8 = 4 × PD ⇒ 48 = 4 × PD ⇒ PD = 12 m.',
    check: { expr: '(6 * 8) / 4', expected: 12 }
  },
  {
    id: 'orig-qd-geo-003', subject: 'quant', chapter: 'geometry', topic: 'Cyclic Quadrilateral Angles', difficulty: 2,
    q: 'Four lamp posts A, B, C, and D sit in sequence along the rim of a circular plaza, forming a cyclic quadrilateral. If ∠A = (2x + 10)° and opposite angle ∠C = (3x + 20)°, what is the measure of ∠A?',
    choices: ['60°', '65°', '70°', '110°'], ans: 2,
    explain: 'Opposite angles in a cyclic quadrilateral add up to 180°: (2x + 10) + (3x + 20) = 180 ⇒ 5x = 150 ⇒ x = 30. Hence ∠A = 2(30) + 10 = 70°.',
    check: { expr: '2 * ((180 - 30) / 5) + 10', expected: 70 }
  },
  {
    id: 'orig-qd-geo-004', subject: 'quant', chapter: 'geometry', topic: 'Polygon Diagonals', difficulty: 2,
    q: 'A nine-sided tiled courtyard has one straight brass inlay connecting every pair of non-adjacent corners. How many brass inlays are there in total?',
    choices: ['18', '21', '36', '27'], ans: 3,
    explain: 'The number of diagonals in an n-sided polygon is n(n − 3) / 2. For n = 9: 9 × 6 / 2 = 27 inlays.',
    check: { expr: '9 * (9 - 3) / 2', expected: 27 }
  },
  {
    id: 'orig-qd-geo-005', subject: 'quant', chapter: 'geometry', topic: 'Trigonometry Elevation', difficulty: 2,
    q: 'From a survey marker on level ground 30 m from the base of a radio mast, the angle of elevation to the mast tip is 60°. Using √3 ≈ 1.732, what is the height of the mast?',
    choices: ['51.96 m', '17.32 m', '30 m', '45 m'], ans: 0,
    explain: 'In the right triangle, height / 30 = tan(60°) = √3. Thus height = 30 × 1.732 = 51.96 m.',
    check: { expr: 'Number((30 * Math.sqrt(3)).toFixed(2))', expected: 51.96 }
  },
  {
    id: 'orig-qd-geo-006', subject: 'quant', chapter: 'geometry', topic: 'Chord Distance from Centre', difficulty: 3,
    q: 'A circular clock face has a radius of 13 cm, and a decorative horizontal bar runs as a 24 cm chord across it. What is the perpendicular distance from the centre to the bar?',
    choices: ['4 cm', '5 cm', '6 cm', '7 cm'], ans: 1,
    explain: 'A perpendicular from the centre bisects the chord into two 12 cm halves. By Pythagoras, distance = √(13² − 12²) = √(169 − 144) = √25 = 5 cm.',
    check: { expr: 'Math.sqrt(13**2 - (24/2)**2)', expected: 5 }
  },
  {
    id: 'orig-qd-geo-007', subject: 'quant', chapter: 'geometry', topic: 'External Tangents Angle', difficulty: 1,
    q: 'From an external beacon P, two tangents PA and PB touch a circular fountain centred at O. If ∠AOB = 128°, what is the angle ∠APB between the two tangents?',
    choices: ['48°', '64°', '52°', '62°'], ans: 2,
    explain: 'Since radii meet tangents at right angles (∠OAP = ∠OBP = 90°), angles ∠AOB and ∠APB are supplementary: ∠APB = 180° − 128° = 52°.',
    check: { expr: '180 - 128', expected: 52 }
  },
  {
    id: 'orig-qd-geo-008', subject: 'quant', chapter: 'geometry', topic: 'Coordinate Triangle Area', difficulty: 3,
    q: 'A triangular plot has vertices at (1, 2), (7, 2), and (4, 10) on a survey grid where each unit represents 1 metre. What is the area of the plot?',
    choices: ['18 m²', '20 m²', '32 m²', '24 m²'], ans: 3,
    explain: 'The base from (1, 2) to (7, 2) lies along y = 2 with length 7 − 1 = 6 m. The height from (4, 10) down to y = 2 is 10 − 2 = 8 m. Area = ½ × 6 × 8 = 24 m².',
    check: { expr: '0.5 * Math.abs(1*(2 - 10) + 7*(10 - 2) + 4*(2 - 2))', expected: 24 }
  }
];
