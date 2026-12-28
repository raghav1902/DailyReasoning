// 6 more original solved MCQ packs (10 verified questions each = +60 solved MCQs; total 108 MCQs across 10 packs).
export const QUESTION_PACKS_MORE = [
  {
    slug: 'simple-and-compound-interest',
    color: 'quant',
    title: 'Simple & Compound Interest — 10 Solved Practice Questions',
    shortTitle: 'Simple & Compound Interest',
    seoTitle: '10 Solved Simple & Compound Interest Questions With Formulas | DailyReasoning',
    description: 'Practice 10 verified SI and CI MCQs covering 2-year CI−SI gap, half-yearly compounding, doubling time, and rate conversions.',
    keywords: 'simple interest compound interest solved questions, CI SI difference shortcut, compounding half yearly MCQ',
    quickAnswer: 'Ten verified SI/CI problems solved with A = P(1 + rt/100), A = P(1 + r/n)^(nt), and the 2-year difference shortcut Δ₂ = P × (r/100)².',
    items: [
      { q: 'Simple interest on ₹5,000 at 8% per annum for 3 years is:', opts: ['₹1,000', '₹1,100', '₹1,200', '₹1,250'], ans: 'C) ₹1,200', sol: 'SI = (5000 × 8 × 3) ÷ 100 = ₹1,200.' },
      { q: 'Find CI − SI on ₹8,000 at 5% p.a. for 2 years compounded annually.', opts: ['₹15', '₹20', '₹25', '₹40'], ans: 'B) ₹20', sol: 'Δ₂ = P × (r/100)² = 8000 × (1/20)² = 8000 ÷ 400 = ₹20.' },
      { q: 'What is the amount on ₹10,000 at 10% p.a. for 2 years compounded annually?', opts: ['₹12,000', '₹12,100', '₹12,200', '₹12,500'], ans: 'B) ₹12,100', sol: '10,000 × 1.1² = 10,000 × 1.21 = ₹12,100.' },
      { q: 'At what simple interest rate does a sum double itself in 8 years?', opts: ['10%', '12%', '12.5%', '15%'], ans: 'C) 12.5%', sol: 'To double, SI = P → r × t = 100 → r = 100 ÷ 8 = 12.5%.' },
      { q: 'On ₹4,000 at 10% p.a. compounded half-yearly for 1 year, what is the compound interest?', opts: ['₹400', '₹410', '₹420', '₹440'], ans: 'B) ₹410', sol: 'Half-yearly: r = 5% for n = 2 periods. Amount = 4000 × 1.05² = ₹4,410 → CI = ₹410.' },
      { q: 'A sum grows to ₹1,210 in 2 years and ₹1,331 in 3 years under annual CI. What is the rate?', opts: ['8%', '9%', '10%', '11%'], ans: 'C) 10%', sol: 'Year-3 interest = 1331 − 1210 = 121. Rate = (121 ÷ 1210) × 100 = 10%.' },
      { q: 'If CI − SI for 2 years at 10% is ₹65, find the principal.', opts: ['₹5,500', '₹6,000', '₹6,500', '₹7,000'], ans: 'C) ₹6,500', sol: '65 = P × (10/100)² = P/100 → P = ₹6,500.' },
      { q: 'A sum triples in 10 years at simple interest. In how many years will it become 5 times itself?', opts: ['15', '18', '20', '25'], ans: 'C) 20 years', sol: 'Triple = +2P in 10 yrs (+1P every 5 yrs). 5× means +4P → 4 × 5 = 20 years.' },
      { q: 'Effective annual rate of 8% p.a. compounded half-yearly is:', opts: ['8.00%', '8.12%', '8.16%', '8.24%'], ans: 'C) 8.16%', sol: 'Two consecutive +4% boosts: 1.04² − 1 = 0.0816 = 8.16%.' },
      { q: 'Simple interest on ₹6,000 for 18 months at 6% p.a. is:', opts: ['₹480', '₹520', '₹540', '₹560'], ans: 'C) ₹540', sol: '18 months = 1.5 yrs. SI = 6000 × 6 × 1.5 ÷ 100 = ₹540.' }
    ]
  },
  {
    slug: 'mixtures-and-alligation',
    color: 'quant',
    title: 'Mixtures & Alligation — 10 Solved Practice Questions',
    shortTitle: 'Mixtures & Alligation',
    seoTitle: '10 Solved Mixtures & Alligation Questions With Ratio Rule | DailyReasoning',
    description: 'Practice 10 verified MCQs using the alligation cross rule, repeated replacement formula V(1 − x/V)ⁿ, and ratio scaling.',
    keywords: 'mixtures and alligation solved questions, alligation shortcut ratio, repeated replacement milk water MCQ',
    quickAnswer: 'Ten original problems solved with cheap:dear = (d − m):(m − c) and repeated replacement remaining = V × (1 − x/V)ⁿ.',
    items: [
      { q: 'In what ratio should rice at ₹40/kg and ₹60/kg be mixed to get a blend worth ₹52/kg?', opts: ['1:2', '2:3', '3:2', '4:3'], ans: 'B) 2:3', sol: 'Alligation: (60 − 52) : (52 − 40) = 8 : 12 = 2 : 3.' },
      { q: 'A 40 L mixture has milk and water in ratio 3:1. How much water must be added to make it 1:1?', opts: ['10 L', '15 L', '20 L', '25 L'], ans: 'C) 20 L', sol: 'Milk = 30 L, Water = 10 L. For 1:1, need 30 L water → add 20 L.' },
      { q: 'A vessel has 50 L pure milk. 10 L is drawn and replaced with water, twice. Milk left?', opts: ['30 L', '32 L', '34 L', '36 L'], ans: 'B) 32 L', sol: 'Remaining = 50 × (1 − 10/50)² = 50 × (4/5)² = 50 × 16/25 = 32 L.' },
      { q: 'Mix tea at ₹200/kg and ₹300/kg in ratio 3:2. Price of mixture per kg?', opts: ['₹230', '₹240', '₹250', '₹260'], ans: 'B) ₹240', sol: 'Weighted mean = (3×200 + 2×300) ÷ 5 = 1200 ÷ 5 = ₹240/kg.' },
      { q: 'How many litres of 30% alcohol must be mixed with 20 L of 60% alcohol to get 50% alcohol?', opts: ['8 L', '10 L', '12 L', '15 L'], ans: 'B) 10 L', sol: 'Ratio (30% : 60%) = (60−50) : (50−30) = 10 : 20 = 1 : 2 → need 10 L of 30%.' },
      { q: 'Two equal glasses hold milk:water ratios 2:1 and 3:1. Combined ratio?', opts: ['5:2', '17:7', '13:5', '7:3'], ans: 'B) 17:7', sol: 'Equalize total parts to 12: Glass 1 = 8:4, Glass 2 = 9:3. Sum = 17 : 7.' },
      { q: 'A shop mixes ₹50/kg wheat with ₹70/kg wheat to sell at ₹72/kg with 20% profit. Mixing ratio?', opts: ['1:1', '1:2', '2:1', '3:2'], ans: 'A) 1:1', sol: 'Mean CP = 72 ÷ 1.20 = ₹60/kg. Ratio = (70−60):(60−50) = 10:10 = 1:1.' },
      { q: 'In 60 L of acid solution (20% acid), how much pure acid brings it to 50%?', opts: ['24 L', '30 L', '36 L', '40 L'], ans: 'C) 36 L', sol: 'Non-acid water stays 48 L (80%). At 50% acid, water is 50%, so total = 96 L → add 36 L acid.' },
      { q: 'A 100 L drum loses 20 L wine replaced by water, 3 times. Final wine left?', opts: ['48.0 L', '51.2 L', '54.4 L', '60.0 L'], ans: 'B) 51.2 L', sol: '100 × (0.8)³ = 100 × 0.512 = 51.2 L.' },
      { q: 'Average score of Boys (70) and Girls (80) is 74. Ratio of Boys to Girls?', opts: ['2:3', '3:2', '3:4', '4:3'], ans: 'B) 3:2', sol: 'Alligation: (80 − 74) : (74 − 70) = 6 : 4 = 3 : 2.' }
    ]
  },
  {
    slug: 'seating-arrangements',
    color: 'logic',
    title: 'Seating Arrangements & Floor Puzzles — 10 Solved Questions',
    shortTitle: 'Seating & Floor Puzzles',
    seoTitle: '10 Solved Seating Arrangement & Floor Puzzle MCQs | DailyReasoning',
    description: 'Practice linear, circular, and floor seating reasoning questions with clean shorthand solutions and facing-direction checks.',
    keywords: 'seating arrangement solved questions, circular seating MCQ with answers, floor puzzle reasoning Bank PO',
    quickAnswer: 'Ten solved seating and ranking questions covering North/South rows, circular inward facing, opposite seats, and floor/box gap traps.',
    items: [
      { q: '5 people A, B, C, D, E sit facing North. A is left of B. C is between B and D. E is extreme right. Who is in the middle?', opts: ['B', 'C', 'D', 'A'], ans: 'B) C', sol: 'Order: A, B, C, D, E → middle (3rd seat) is C.' },
      { q: '6 people sit equally spaced in a circle facing center. If P is opposite S, how many people sit between P and S on either side?', opts: ['1', '2', '3', '4'], ans: 'B) 2', sol: 'In a 6-seat circle, opposite seats leave 2 people on the left arc and 2 on the right arc.' },
      { q: 'In an 8-person circle facing inward, Q is 3rd left of P. Going clockwise, who moves closer: left or right?', opts: ['Left moves clockwise', 'Right moves clockwise', 'Neither', 'Depends on P’s seat'], ans: 'A) Left moves clockwise', sol: 'When facing the center, your LEFT hand sweeps clockwise around the circle; RIGHT sweeps anticlockwise.' },
      { q: 'A row has 7 seats facing South. Moving "to the right" of seat 4 goes to which seat number (if seats are numbered 1–7 left-to-right on paper)?', opts: ['Seat 5', 'Seat 3', 'Seat 6', 'Seat 2'], ans: 'B) Seat 3', sol: 'Facing South flips Left and Right relative to the page: your right points toward lower paper index (Seat 3).' },
      { q: 'In an 8-floor building (1 = bottom), Ravi lives on floor 3. Sneha lives "two floors above" Ravi. Sneha’s floor?', opts: ['Floor 4', 'Floor 5', 'Floor 6', 'Floor 2'], ans: 'B) Floor 5', sol: '"Two floors above" means +2 → 3 + 2 = Floor 5 (leaving 1 floor between them: Floor 4).' },
      { q: 'In a row of 40 students, Kiran is 14th from the front. Her rank from the back?', opts: ['25th', '26th', '27th', '28th'], ans: 'C) 27th', sol: 'Back = N − Front + 1 = 40 − 14 + 1 = 27th.' },
      { q: 'Five boxes stacked bottom to top: P is immediately below Q. R is at the top. S is below P. T is between R and Q. Middle box?', opts: ['P', 'Q', 'T', 'S'], ans: 'B) Q', sol: 'Top→Bottom: R, T, Q, P, S. Middle (3rd) box is Q.' },
      { q: 'Four friends sit around a square table facing center, one per side. If X sits opposite Y, and Z is right of X, who is left of Y?', opts: ['Z', 'X', 'W', 'Cannot say'], ans: 'A) Z', sol: 'Facing center: X’s right is Z, which sits directly to Y’s left across the opposite side.' },
      { q: 'If 4 people sit between M and N in a straight line and M sits at seat 2, N’s possible seat (moving right)?', opts: ['6', '7', '8', '5'], ans: 'B) 7', sol: 'Seats between: 3, 4, 5, 6 (four people) → N sits at seat 7 (2 + 4 + 1 = 7).' },
      { q: 'Seven people sit in a row. How many possible positions satisfy "K sits strictly at an extreme end"?', opts: ['1', '2', '3', '7'], ans: 'B) 2', sol: 'Always exactly 2 extreme ends: Seat 1 or Seat 7.' }
    ]
  },
  {
    slug: 'data-interpretation-tables',
    color: 'visual',
    title: 'Data Interpretation (Tables & Pie Charts) — 10 Solved Questions',
    shortTitle: 'Data Interpretation & Pies',
    seoTitle: '10 Solved Data Interpretation & Pie Chart Questions | DailyReasoning',
    description: 'Practice percentage growth, pie-sector degrees, ratios, and quick estimation using clean DI questions modeled on IBPS, SSC, CAT & TCS NQT.',
    keywords: 'data interpretation solved questions, pie chart degree MCQ, percentage growth DI tricks',
    quickAnswer: 'Ten DI MCQs built on one crisp dataset: remember 1% = 3.6° on pie charts and Growth% = (New − Old) ÷ Old × 100.',
    items: [
      { q: 'In a pie chart of monthly spend, Rent is 25%. What is its central angle?', opts: ['72°', '80°', '90°', '108°'], ans: 'C) 90°', sol: '25 × 3.6° = 90° (quarter circle).' },
      { q: 'Education occupies 54° in a pie chart. What percentage share is that?', opts: ['12%', '15%', '16%', '18%'], ans: 'B) 15%', sol: '54 ÷ 3.6 = 15%.' },
      { q: 'Sales grew from ₹40 lakh (2024) to ₹50 lakh (2025). Percentage growth?', opts: ['20%', '22%', '25%', '30%'], ans: 'C) 25%', sol: '(50 − 40) ÷ 40 × 100 = 10/40 × 100 = 25%.' },
      { q: 'Sales dropped from ₹50 lakh to ₹40 lakh. Percentage decline?', opts: ['20%', '22%', '25%', '18%'], ans: 'A) 20%', sol: '(50 − 40) ÷ 50 × 100 = 20%. Always keep the EARLIER value in the denominator.' },
      { q: 'A branch sells 120, 140, 160, 180 units across Q1–Q4. Average quarterly sales?', opts: ['145', '150', '155', '160'], ans: 'B) 150', sol: 'Equally spaced series → (120 + 180) ÷ 2 = 150.' },
      { q: 'If North region sells 320 units and South sells 240 units, ratio North : South is:', opts: ['3:2', '4:3', '5:4', '8:5'], ans: 'B) 4:3', sol: 'Divide both by 80 → 4 : 3.' },
      { q: 'Total budget is ₹2,00,000. Marketing gets 18% (64.8°). Spend in rupees?', opts: ['₹32,000', '₹34,000', '₹36,000', '₹38,000'], ans: 'C) ₹36,000', sol: '18 × 2,000 = ₹36,000.' },
      { q: 'Estimate quickly: 498 ÷ 1,992 as a percentage (options far apart).', opts: ['18%', '25%', '32%', '40%'], ans: 'B) 25%', sol: 'Round to 500 ÷ 2,000 = 1/4 = 25%.' },
      { q: 'Company profit rose from 8% of ₹50 Cr to 10% of ₹60 Cr. Absolute profit jump?', opts: ['₹1 Cr', '₹2 Cr', '₹3 Cr', '₹4 Cr'], ans: 'B) ₹2 Cr', sol: 'Old = 4 Cr, New = 6 Cr → jump = ₹2 Cr (+50% relative jump!).' },
      { q: 'Which fraction is larger without using decimals: 13/19 or 17/24?', opts: ['13/19', '17/24', 'Equal', 'Cannot compare'], ans: 'B) 17/24', sol: 'Cross-multiply: 13×24 = 312 vs 17×19 = 323 → 17/24 is larger.' }
    ]
  },
  {
    slug: 'grammar-error-spotting',
    color: 'verbal',
    title: 'Grammar Error Spotting — 10 Solved Exam Questions',
    shortTitle: 'Grammar & Error Spotting',
    seoTitle: '10 Solved Grammar Error Spotting MCQs With Rules | DailyReasoning',
    description: 'Practice Subject-Verb Agreement, neither…nor, parallelism, modifiers, and prepositions across 10 exam-style error-spotting questions.',
    keywords: 'error spotting questions with answers, subject verb agreement MCQ, English grammar SSC IBPS',
    quickAnswer: 'Ten solved grammar checks covering the highest-frequency SSC, IBPS, CAT, and placement traps: nearer-subject agreement, indefinite singulars, parallelism, and like-for-like comparisons.',
    items: [
      { q: 'Find the error: "Neither the manager nor the employees (A) / was informed (B) / about the schedule change (C) / No error (D)."', opts: ['A', 'B', 'C', 'D'], ans: 'B) was informed → were informed', sol: 'With neither…nor, the verb matches the nearer subject ("employees", plural) → "were informed".' },
      { q: 'Find the error: "Each of the players (A) / have submitted (B) / their signed forms (C) / No error (D)."', opts: ['A', 'B', 'C', 'D'], ans: 'B) have → has', sol: '"Each" is always singular even before a plural prepositional phrase ("of the players").' },
      { q: 'Choose the best fix: "The battery of this phone lasts longer than ____."', opts: ['the old model', 'that of the old model', 'those old model', 'old model’s one'], ans: 'B) that of the old model', sol: 'Compare like with like: battery life vs "that of" (the battery of) the old model.' },
      { q: 'Find the error: "She enjoys swimming, cycling, (A) / and to run (B) / on weekends (C) / No error (D)."', opts: ['A', 'B', 'C', 'D'], ans: 'B) to run → running', sol: 'Parallelism: match gerund forms ("swimming, cycling, and running").' },
      { q: 'Choose the correct word: "He has been living here ____ 2021."', opts: ['for', 'from', 'since', 'by'], ans: 'C) since', sol: 'Use "since" for a starting point (2021); use "for" for a duration (5 years).' },
      { q: 'Find the error: "One of my friend (A) / works at (B) / a bank in Pune (C) / No error (D)."', opts: ['A', 'B', 'C', 'D'], ans: 'A) friend → friends', sol: '"One of my" requires a plural noun ("friends") paired with a singular verb ("works").' },
      { q: 'Choose correctly: "Had I known about the traffic, I ____ earlier."', opts: ['will leave', 'would leave', 'would have left', 'left'], ans: 'C) would have left', sol: 'Third conditional: Had + past participle pairs with "would have + past participle".' },
      { q: 'Find the error: "Less people (A) / attended the seminar (B) / than expected (C) / No error (D)."', opts: ['A', 'B', 'C', 'D'], ans: 'A) Less → Fewer', sol: '"People" is countable → use "fewer", not "less".' },
      { q: 'Choose correctly: "The news ____ surprising to everyone."', opts: ['are', 'were', 'was', 'have been'], ans: 'C) was', sol: '"News", "mathematics", and "physics" look plural but take singular verbs.' },
      { q: 'Find the error: "Hardly had we reached (A) / the station when (B) / the train leaves (C) / No error (D)."', opts: ['A', 'B', 'C', 'D'], ans: 'C) leaves → left', sol: 'Past-perfect lead ("Hardly had we reached… when") requires simple past ("left").' }
    ]
  },
  {
    slug: 'painted-cubes-and-spatial',
    color: 'visual',
    title: 'Painted Cubes & Spatial Reasoning — 10 Solved Questions',
    shortTitle: 'Painted Cubes & Spatial',
    seoTitle: '10 Solved Painted Cube & Spatial Reasoning Questions | DailyReasoning',
    description: 'Practice n×n×n painted cube cutting formulas (8 corners, 12(n−2) edges, 6(n−2)² faces, (n−2)³ inner) plus cuts and dice opposites.',
    keywords: 'painted cube solved questions, cube cutting formula MCQ, GATE spatial aptitude questions, dice opposite trick',
    quickAnswer: 'For a painted cube cut into n×n×n unit cubes (n ≥ 2): 3 painted faces = 8, 2 painted faces = 12(n−2), 1 painted face = 6(n−2)², 0 painted faces = (n−2)³. Minimum cuts = 3(n−1).',
    items: [
      { q: 'A painted 4×4×4 cube is cut into 64 unit cubes. How many have 3 faces painted?', opts: ['4', '6', '8', '12'], ans: 'C) 8', sol: 'Always 8 corners for any n ≥ 2.' },
      { q: 'In the same 4×4×4 cube, how many unit cubes have exactly 2 faces painted?', opts: ['12', '16', '24', '36'], ans: 'C) 24', sol: '12 × (n − 2) = 12 × 2 = 24.' },
      { q: 'In the same 4×4×4 cube, how many have exactly 1 face painted?', opts: ['16', '24', '32', '36'], ans: 'B) 24', sol: '6 × (n − 2)² = 6 × 4 = 24.' },
      { q: 'In the same 4×4×4 cube, how many have ZERO faces painted?', opts: ['4', '6', '8', '12'], ans: 'C) 8', sol: '(n − 2)³ = 2³ = 8. Quick check: 8 + 24 + 24 + 8 = 64 ✓.' },
      { q: 'A painted 5×5×5 cube gives how many unit cubes with 0 faces painted?', opts: ['8', '18', '27', '36'], ans: 'C) 27', sol: '(5 − 2)³ = 3³ = 27.' },
      { q: 'Minimum straight cuts needed to divide a solid cube into 64 equal unit cubes?', opts: ['6', '9', '12', '15'], ans: 'B) 9 cuts', sol: 'n = 4 → 3 cuts per axis × 3 axes = 3(4−1) = 9 cuts.' },
      { q: 'On a standard opposite-sum-7 die, which face lies opposite 2?', opts: ['3', '4', '5', '6'], ans: 'C) 5', sol: 'Opposite faces sum to 7 on standard dice: 7 − 2 = 5.' },
      { q: 'How many small cubes have at least 1 painted face in a 3×3×3 painted cube?', opts: ['24', '25', '26', '27'], ans: 'C) 26', sol: 'Total 27 − 0-painted inner cube (1) = 26.' },
      { q: 'Maximum identical pieces from 6 straight cuts of a cube?', opts: ['18', '24', '27', '36'], ans: 'C) 27', sol: 'Balance cuts across x, y, z axes: 2+2+2 cuts → (2+1)(2+1)(2+1) = 27 pieces.' },
      { q: 'A 10 cm painted cube is cut into 2 cm small cubes. How many total small cubes?', opts: ['64', '100', '125', '150'], ans: 'C) 125', sol: 'n = 10 ÷ 2 = 5 → n³ = 5³ = 125.' }
    ]
  }
];
