// 4 original solved MCQ topic packs (48 verified questions total, derived mathematically from first principles).
export const QUESTION_PACKS = [
  {
    slug: 'percentages-and-profit-loss',
    color: 'quant',
    title: 'Percentages, Profit & Loss — 12 Solved Practice Questions',
    shortTitle: 'Percentages & Profit/Loss',
    seoTitle: '12 Solved Percentages & Profit-Loss Questions With Shortcuts | DailyReasoning',
    description: 'Practice 12 original solved MCQ questions on Percentages, Successive Changes, Discounts, Markup, and False Weights—each with step-by-step fast methods and trap notes.',
    keywords: 'percentages solved questions with tricks, profit and loss MCQ with solutions, discount markup practice questions, SSC IBPS TCS aptitude questions',
    quickAnswer: 'Twelve verified practice MCQs covering percentage swap, successive change, consumption offset, markup-discount chains, margin vs markup, and false-weight profit. Attempt each on rough paper first, then open the step-by-step shortcut.',
    items: [
      { q: 'What is 16% of 250 plus 24% of 150?', opts: ['72', '76', '80', '84'], ans: 'B) 76', sol: 'Use the swap trick: 16% of 250 = 25% of 160 = 40. And 24% of 150 = 15% of 240 = 36. Total = 40 + 36 = 76.' },
      { q: 'A product price rises by 20% and then drops by 20%. What is the net percentage change?', opts: ['0%', '−2%', '−4%', '−6%'], ans: 'C) −4%', sol: 'Equal +r% and −r% always produce a net loss of −(r²/100)% = −(400/100)% = −4%. Never 0%.' },
      { q: 'Sugar price increases by 25%. By what percent must a family cut consumption to keep spend unchanged?', opts: ['16.67%', '20%', '22.5%', '25%'], ans: 'B) 20%', sol: 'Offset drop = [r / (100 + r)] × 100 = (25 / 125) × 100 = 20%.' },
      { q: 'After a 20% discount, a jacket sells for ₹960. What was the marked price?', opts: ['₹1,152', '₹1,180', '₹1,200', '₹1,240'], ans: 'C) ₹1,200', sol: '80% of MP = 960 → MP = 960 ÷ 0.80 = ₹1,200. Trap: adding 20% of 960 wrongly gives ₹1,152.' },
      { q: 'A trader marks goods 40% above CP and gives a 15% discount. What is the net profit percent?', opts: ['19%', '21%', '25%', '27%'], ans: 'A) 19%', sol: 'Multiply factors: 1.40 × 0.85 = 1.19 → +19% profit on cost price.' },
      { q: 'A shopkeeper claims to sell at CP but uses an 800 g weight instead of 1 kg. What is the actual gain percent?', opts: ['20%', '22%', '25%', '30%'], ans: 'C) 25%', sol: 'Divide gain by ACTUAL weight handed over: (200 ÷ 800) × 100 = 25%.' },
      { q: 'A "Buy 3, Get 1 Free" offer gives what effective discount percentage?', opts: ['20%', '25%', '33.33%', '30%'], ans: 'B) 25%', sol: 'discount% = free ÷ (paid + free) × 100 = 1 ÷ 4 × 100 = 25%.' },
      { q: 'If selling price equals cost price of 15 items when selling 12 items, what is the profit percent?', opts: ['20%', '25%', '30%', '15%'], ans: 'B) 25%', sol: '12 SP = 15 CP → SP/CP = 15/12 = 5/4 = 1.25 → 25% profit.' },
      { q: 'A 20% margin on sales revenue requires what markup percentage on cost price?', opts: ['20%', '22.5%', '25%', '28%'], ans: 'C) 25%', sol: 'Let SP = 100, profit = 20 → CP = 80. Markup = 20 ÷ 80 = 25%.' },
      { q: 'A city population grows 10% in year 1 and 20% in year 2. If it started at 50,000, what is it after 2 years?', opts: ['65,000', '66,000', '67,500', '68,000'], ans: 'B) 66,000', sol: '50,000 × 1.10 × 1.20 = 50,000 × 1.32 = 66,000.' },
      { q: 'Two successive discounts of 10% and 20% equal a single discount of:', opts: ['30%', '28%', '26%', '25%'], ans: 'B) 28%', sol: 'Remaining share = 0.90 × 0.80 = 0.72 → single discount = 1 − 0.72 = 28%.' },
      { q: 'A student scores 34% and fails by 18 marks. Another scores 42% and beats the pass mark by 30 marks. What is the maximum score?', opts: ['500', '550', '600', '650'], ans: 'C) 600', sol: 'Gap of 8% = 18 + 30 = 48 marks → 1% = 6 marks → 100% = 600 marks.' }
    ]
  },
  {
    slug: 'time-speed-distance-and-work',
    color: 'logic',
    title: 'Time, Speed, Distance & Work — 12 Solved Practice Questions',
    shortTitle: 'TSD, Trains & Time-Work',
    seoTitle: '12 Solved Time Speed Distance & Time Work Questions | DailyReasoning',
    description: 'Master trains, boats, relative speed, average speed, pipes, and LCM unit-method Time & Work problems with 12 original solved MCQs.',
    keywords: 'time speed distance solved questions, time and work LCM tricks, train platform problems with answers, boat and stream MCQ',
    quickAnswer: 'Twelve verified practice MCQs solved with the LCM unit method, 5/18 speed anchor pairs, harmonic average speed, and boat-current shortcuts.',
    items: [
      { q: 'Convert 72 km/h into metres per second.', opts: ['15 m/s', '18 m/s', '20 m/s', '24 m/s'], ans: 'C) 20 m/s', sol: '72 × (5/18) = 4 × 5 = 20 m/s.' },
      { q: 'A 180 m train at 72 km/h crosses a 220 m platform. How long does it take?', opts: ['15 sec', '18 sec', '20 sec', '22 sec'], ans: 'C) 20 sec', sol: 'Total distance = 180 + 220 = 400 m. Speed = 20 m/s. Time = 400 ÷ 20 = 20 sec.' },
      { q: 'A car travels to a town at 40 km/h and returns along the same route at 60 km/h. What is the average speed?', opts: ['45 km/h', '48 km/h', '50 km/h', '52 km/h'], ans: 'B) 48 km/h', sol: 'Equal distance: v_avg = 2ab ÷ (a+b) = (2 × 40 × 60) ÷ 100 = 48 km/h.' },
      { q: 'A boat moves downstream at 18 km/h and upstream at 10 km/h. Find the speed of the current.', opts: ['3 km/h', '4 km/h', '5 km/h', '14 km/h'], ans: 'B) 4 km/h', sol: 'Current = (D − U) ÷ 2 = (18 − 10) ÷ 2 = 4 km/h. Boat speed in still water is (18 + 10) ÷ 2 = 14 km/h.' },
      { q: 'Two trains 150 m and 250 m long move toward each other at 45 km/h and 27 km/h. Crossing time?', opts: ['16 sec', '18 sec', '20 sec', '24 sec'], ans: 'C) 20 sec', sol: 'Opposite direction → add speeds: 45 + 27 = 72 km/h = 20 m/s. Distance = 150 + 250 = 400 m → 20 sec.' },
      { q: 'A finishes a job in 12 days, B in 18 days. Working together, how many days?', opts: ['6.8 days', '7.2 days', '7.5 days', '8 days'], ans: 'B) 7.2 days', sol: 'LCM(12,18) = 36 units. Rates: A = 3, B = 2 → combined = 5 units/day → 36 ÷ 5 = 7.2 days.' },
      { q: 'A, B, C complete work in 10, 15, and 30 days. Together, how many days?', opts: ['4', '5', '6', '7.5'], ans: 'B) 5 days', sol: 'LCM = 30 units. Rates = 3 + 2 + 1 = 6 units/day → 30 ÷ 6 = 5 days.' },
      { q: 'A pipe fills a tank in 12 hours; a drain empties it in 18 hours. If both open together, time to fill?', opts: ['24 hrs', '30 hrs', '36 hrs', '40 hrs'], ans: 'C) 36 hrs', sol: 'LCM = 36 units. Net rate = 3 − 2 = 1 unit/hr → 36 hours.' },
      { q: 'Walking at 3/4 of usual speed, Ravi arrives 15 minutes late. What is his usual travel time?', opts: ['35 min', '40 min', '45 min', '60 min'], ans: 'C) 45 min', sol: 'Speed 3/4 → time becomes 4/3 (extra 1/3). So (1/3)T = 15 min → usual time T = 45 min.' },
      { q: '8 workers build 20 tables in 5 days. How many days do 10 workers need for 30 tables?', opts: ['5', '6', '7', '8'], ans: 'B) 6 days', sol: '(W₁×D₁)/O₁ = (W₂×D₂)/O₂ → (8×5)/20 = (10×D)/30 → 2 = D/3 → D = 6 days.' },
      { q: 'A and B together take 6 days; A alone takes 10 days. B alone takes:', opts: ['12 days', '14 days', '15 days', '16 days'], ans: 'C) 15 days', sol: 'LCM(6,10) = 30 units. A+B = 5, A = 3 → B = 2 units/day → 30 ÷ 2 = 15 days.' },
      { q: 'A runner covers 1,500 m in 5 minutes. What is her speed in km/h?', opts: ['15 km/h', '18 km/h', '20 km/h', '24 km/h'], ans: 'B) 18 km/h', sol: '1,500 m ÷ 300 s = 5 m/s. Convert: 5 × (18/5) = 18 km/h.' }
    ]
  },
  {
    slug: 'blood-relations-and-syllogisms',
    color: 'verbal',
    title: 'Blood Relations, Directions & Syllogisms — 12 Solved Questions',
    shortTitle: 'Blood Relations & Syllogisms',
    seoTitle: '12 Solved Blood Relations, Directions & Syllogisms MCQs | DailyReasoning',
    description: 'Practice 12 original logical reasoning MCQs with family-tree shorthand, Pythagoras direction rules, shadow checks, and Venn-diagram syllogisms.',
    keywords: 'blood relation questions with answers, syllogism practice questions, direction sense MCQs with solutions, ranking questions reasoning',
    quickAnswer: 'Twelve verified reasoning MCQs solved without mental guesswork—using generation trees for Blood Relations, ΔEW/ΔNS tracking for Directions, Left+Right−1 for Ranking, and minimum-overlap Venn checks for Syllogisms.',
    items: [
      { q: 'Pointing to a photo, Meera says, "He is the only son of my father’s only daughter." How is the boy related to Meera?', opts: ['Brother', 'Nephew', 'Son', 'Cousin'], ans: 'C) Son', sol: '"My father’s only daughter" is Meera herself. The only son of Meera is her son.' },
      { q: 'A is B’s brother. C is A’s mother. D is C’s father. How is D related to B?', opts: ['Father', 'Maternal Grandfather', 'Paternal Grandfather', 'Uncle'], ans: 'B) Maternal Grandfather', sol: 'C is mother of both A and B. C’s father D is B’s maternal grandfather.' },
      { q: 'Ravi walks 6 km North, then turns right and walks 8 km East. Shortest distance back to start?', opts: ['10 km', '12 km', '14 km', '9 km'], ans: 'A) 10 km', sol: 'Pythagoras triple: √(6² + 8²) = √(36 + 64) = √100 = 10 km.' },
      { q: 'One morning after sunrise, Arun faces Maya. If Maya’s shadow falls exactly to Arun’s right, which direction is Arun facing?', opts: ['North', 'South', 'East', 'West'], ans: 'B) South', sol: 'Morning shadow always points West. West sits to the RIGHT only when you face South.' },
      { q: 'Statements: All pens are books. Some books are red. Conclusion I: Some pens are red. Conclusion II: Some red are books.', opts: ['Only I', 'Only II', 'Both I and II', 'Neither'], ans: 'B) Only II', sol: 'Minimum overlap: red circle can touch books outside pens, so I fails. II is the valid converse of "Some books are red".' },
      { q: 'Statements: No cat is a dog. All dogs are pets. Conclusion I: No cat is a pet. Conclusion II: Some pets are dogs.', opts: ['Only I', 'Only II', 'Both', 'Neither'], ans: 'B) Only II', sol: 'Pets outside dogs can overlap cats, so I fails. "All dogs are pets" always implies "Some pets are dogs" (II).' },
      { q: 'In a row, Neha ranks 12th from the left and 19th from the right. Total people in the row?', opts: ['30', '31', '32', '29'], ans: 'A) 30', sol: 'N = Left + Right − 1 = 12 + 19 − 1 = 30.' },
      { q: 'From "Only a few phones are laptops", which conclusion definitely follows?', opts: ['All phones are laptops', 'Some phones are not laptops', 'No phone is a laptop', 'All laptops are phones'], ans: 'B) Some phones are not laptops', sol: '"Only a few A are B" means BOTH "Some A are B" AND "Some A are NOT B".' },
      { q: 'A man moves 5 km East, 3 km North, 1 km West. Shortest distance from start?', opts: ['4 km', '5 km', '6 km', '7 km'], ans: 'B) 5 km', sol: 'Net EW = 5 − 1 = 4 km. Net NS = 3 km. √(4² + 3²) = 5 km.' },
      { q: 'If A + B means A is father of B, and A − B means A is sister of B, what does P + Q − R mean?', opts: ['P is brother of R', 'P is father of R', 'R is aunt of P', 'Q is mother of R'], ans: 'B) P is father of R', sol: 'P is father of Q, and Q is sister of R → P is father of R too.' },
      { q: 'Statements: All apples are fruits. All fruits are sweet. Valid conclusion?', opts: ['All sweet are apples', 'All apples are sweet', 'No sweet is fruit', 'Only fruits are apples'], ans: 'B) All apples are sweet', sol: 'Chained subsets: Apples ⊂ Fruits ⊂ Sweet → All apples are sweet. Reverse ("All sweet are apples") fails.' },
      { q: 'A clock shows 3:00. What is the angle between the hour and minute hands?', opts: ['60°', '75°', '90°', '105°'], ans: 'C) 90°', sol: 'θ = |30H − 5.5M| = |30×3 − 0| = 90°.' }
    ]
  },
  {
    slug: 'number-series-and-coding-decoding',
    color: 'visual',
    title: 'Number Series, Coding & Clocks — 12 Solved Questions',
    shortTitle: 'Series, Coding & Clocks',
    seoTitle: '12 Solved Number Series, Coding-Decoding & Clock Questions | DailyReasoning',
    description: 'Practice 12 original reasoning MCQs covering difference series, squares/cubes, interleaved patterns, EJOTY letter shifts, opposite pairs, and mirror clock angles.',
    keywords: 'number series solved questions, coding decoding tricks MCQ, clock angle questions with answers, calendar leap year reasoning',
    quickAnswer: 'Twelve verified MCQs solved using second-order differences, square/cube proximity, EJOTY letter ranks, opposite alphabet pairs summing to 27, and θ = |30H − 5.5M|.',
    items: [
      { q: 'Find the next number: 3, 8, 15, 24, 35, ?', opts: ['44', '46', '48', '50'], ans: 'C) 48', sol: 'Gaps are +5, +7, +9, +11 → next gap +13 → 35 + 13 = 48. (Also n² − 1: 2², 3², 4², 5², 6², 7² − 1.)' },
      { q: 'Find the next number: 2, 6, 12, 20, 30, ?', opts: ['38', '40', '42', '44'], ans: 'C) 42', sol: 'Gaps +4, +6, +8, +10 → next +12 → 42. (Or n(n+1): 6×7 = 42.)' },
      { q: 'Interleaved series: 5, 20, 10, 18, 15, 16, ?', opts: ['14', '20', '22', '24'], ans: 'B) 20', sol: 'Odd positions: 5, 10, 15, (+5) → 20. Even positions: 20, 18, 16 (−2).' },
      { q: 'Find the missing term: 1, 8, 27, 64, ?, 216', opts: ['100', '121', '125', '144'], ans: 'C) 125', sol: 'Exact cubes: 1³, 2³, 3³, 4³, 5³ = 125, 6³.' },
      { q: 'In a code, CAT = 24 and DOG = 26. Using A=1…Z=26, what is BED?', opts: ['11', '12', '13', '14'], ans: 'A) 11', sol: 'B(2) + E(5) + D(4) = 11. Check: C(3)+A(1)+T(20)=24, D(4)+O(15)+G(7)=26.' },
      { q: 'If HAND is coded as SZMW (opposite letters), how is BOOK coded?', opts: ['YLLP', 'YKKP', 'ZLLP', 'YLMP'], ans: 'A) YLLP', sol: 'Opposite pairs sum to 27: B(2)↔Y(25), O(15)↔L(12), O(15)↔L(12), K(11)↔P(16) → YLLP.' },
      { q: 'If E = 5, what is the sum of ranks of J + O + T + Y?', opts: ['65', '70', '75', '80'], ans: 'B) 70', sol: 'EJOTY = 5, 10, 15, 20, 25. J(10) + O(15) + T(20) + Y(25) = 70.' },
      { q: 'What is the angle between clock hands at 4:20?', opts: ['0°', '10°', '15°', '20°'], ans: 'B) 10°', sol: 'θ = |30×4 − 5.5×20| = |120 − 110| = 10°.' },
      { q: 'A mirror shows 8:25 on an analog clock. What is the real time?', opts: ['3:25', '3:35', '4:35', '3:45'], ans: 'B) 3:35', sol: 'Subtract from 11:60 → 11:60 − 8:25 = 3:35.' },
      { q: 'Which of these years is NOT a leap year?', opts: ['1600', '1900', '2000', '2024'], ans: 'B) 1900', sol: 'Century years must be divisible by 400 to be leap. 1900 ÷ 400 leaves remainder 300.' },
      { q: 'Find the odd one out: 121, 144, 169, 196, 215, 225', opts: ['169', '196', '215', '225'], ans: 'C) 215', sol: 'All others are perfect squares (11², 12², 13², 14², 15²); 215 is not.' },
      { q: 'If MANGO is shifted +2 per letter, what is the coded word?', opts: ['OCPIQ', 'OCPHQ', 'ODPIQ', 'OCPIK'], ans: 'A) OCPIQ', sol: 'M+2=O, A+2=C, N+2=P, G+2=I, O+2=Q → OCPIQ.' }
    ]
  }
];
