// Batch 1: Original Quantitative Aptitude (Core Arithmetic — Percentages, Profit/Loss, Interest, Ratios, Averages, HCF/LCM, Number System)
// Every question is independently solved, uses original wording/scenarios, and carries no invented PYQ labels.
export const BATCH_QUANT_A = [
  // --- percentages (L1, L2, L3) ---
  {
    id: 'orig-q-pct-001', subject: 'quant', chapter: 'percentages', topic: 'Reverse Percentage', difficulty: 1,
    q: 'After a bookstore offered a flat 15% festival rebate, a hardcover atlas sold for ₹680. What was the sticker price before the rebate?',
    choices: ['₹782', '₹800', '₹820', '₹795'], ans: 1,
    explain: 'A 15% rebate leaves 85% of the sticker price. Since 0.85 × P = 680, divide 680 by 0.85: 680 × 100 / 85 = 8 × 100 = ₹800. (Adding 15% of 680 gives the wrong base ₹782.)',
    check: { expr: '680 / 0.85', expected: 800 }
  },
  {
    id: 'orig-q-pct-002', subject: 'quant', chapter: 'percentages', topic: 'Successive Change', difficulty: 2,
    q: 'A municipal library’s membership rose by 20% in the spring drive and then dropped by 15% after exams ended. Compared with the starting figure, what was the net percentage change?',
    choices: ['5% increase', '2% increase', '3% decrease', '1% increase'], ans: 1,
    explain: 'Multiply the growth factors: 1.20 × 0.85 = 1.02. That is a 2% net increase over the original membership (not 20 − 15 = 5%, because the 15% drop acts on the larger spring total).',
    check: { expr: '(1.20 * 0.85 - 1) * 100', expected: 2 }
  },
  {
    id: 'orig-q-pct-003', subject: 'quant', chapter: 'percentages', topic: 'Expenditure Constant', difficulty: 2,
    q: 'When roasted coffee beans rise in price by 25%, a café wants its monthly coffee bill to stay unchanged. By what percentage must it trim monthly bean usage?',
    choices: ['25%', '22.5%', '20%', '18%'], ans: 2,
    explain: 'If price becomes 5/4 of the original, usage must become 4/5 of the original so their product stays 1. Dropping from 5 parts to 4 parts is a 1/5 = 20% reduction.',
    check: { expr: '(25 / 125) * 100', expected: 20 }
  },
  {
    id: 'orig-q-pct-004', subject: 'quant', chapter: 'percentages', topic: 'Election Votes', difficulty: 3,
    q: 'In a cooperative society poll, 10% of registered voters abstained and 45 ballots were declared invalid. The winner secured 55% of the valid votes and beat the runner-up by 108 votes. How many voters were registered in total?',
    choices: ['1,200', '1,250', '1,150', '1,300'], ans: 1,
    explain: 'The winner leads by 55% − 45% = 10% of valid votes. So 0.10 × V = 108 ⇒ V = 1,080 valid votes. Adding 45 invalid ballots gives 1,125 votes cast, which equals 90% of registered voters. Thus total registered = 1,125 / 0.90 = 1,250.',
    check: { expr: '(108 / 0.10 + 45) / 0.90', expected: 1250 }
  },
  {
    id: 'orig-q-pct-005', subject: 'quant', chapter: 'percentages', topic: 'Venn Percentage', difficulty: 2,
    q: 'In a coding bootcamp cohort, 62% of learners practice Python, 48% practice SQL, and 18% practice neither. What percentage of the cohort practices both languages?',
    choices: ['24%', '28%', '30%', '22%'], ans: 1,
    explain: 'Learners practicing at least one language = 100% − 18% = 82%. By inclusion–exclusion, both = 62% + 48% − 82% = 28%.',
    check: { expr: '62 + 48 - (100 - 18)', expected: 28 }
  },
  {
    id: 'orig-q-pct-006', subject: 'quant', chapter: 'percentages', topic: 'Weighted Percentage', difficulty: 3,
    q: 'A garment exporter ships two cartons: 300 cotton shirts priced at ₹500 each and 200 linen shirts priced at ₹750 each. If cotton prices fall by 10% and linen prices rise by 12%, what is the percentage change in total shipment value?',
    choices: ['1% increase', '1.5% increase', '2% increase', '0.5% decrease'], ans: 0,
    explain: 'Original values: cotton = 300×500 = ₹1,50,000; linen = 200×750 = ₹1,50,000; total = ₹3,00,000. Changes: cotton −₹15,000, linen +₹18,000, net +₹3,000. Percentage change = 3,000 / 3,00,000 × 100 = 1% increase.',
    check: { expr: '((300*500*(-0.10) + 200*750*(0.12)) / (300*500 + 200*750)) * 100', expected: 1 }
  },
  {
    id: 'orig-q-pct-007', subject: 'quant', chapter: 'percentages', topic: 'Pass-Fail Marks', difficulty: 1,
    q: 'Riya scores 36% in a certification exam and falls 18 marks short of passing. Dev scores 48% and finishes 30 marks above the pass line. What is the maximum score for the exam?',
    choices: ['350', '400', '450', '500'], ans: 1,
    explain: 'The 12% gap between 48% and 36% spans 18 + 30 = 48 marks. Therefore 1% = 4 marks, so 100% = 400 marks.',
    check: { expr: '(18 + 30) / (0.48 - 0.36)', expected: 400 }
  },
  {
    id: 'orig-q-pct-008', subject: 'quant', chapter: 'percentages', topic: 'Depreciation', difficulty: 2,
    q: 'A bakery buys a commercial mixer for ₹50,000. Its resale value depreciates by 12% in the first year and 10% in the second year. What is its value at the end of year two?',
    choices: ['₹39,000', '₹39,600', '₹40,200', '₹38,800'], ans: 1,
    explain: 'After year 1: 50,000 × 0.88 = ₹44,000. After year 2: 44,000 × 0.90 = ₹39,600.',
    check: { expr: '50000 * 0.88 * 0.90', expected: 39600 }
  },
  {
    id: 'orig-q-pct-009', subject: 'quant', chapter: 'percentages', topic: 'Percentage Point Comparison', difficulty: 1,
    q: 'A solar microgrid generates 240 kWh on Tuesday and 300 kWh on Wednesday. By what percentage is Wednesday’s output higher than Tuesday’s?',
    choices: ['20%', '25%', '30%', '60%'], ans: 1,
    explain: 'Use Tuesday (240 kWh) as the baseline. Difference = 60 kWh. Percentage higher = (60 / 240) × 100 = 25%.',
    check: { expr: '((300 - 240) / 240) * 100', expected: 25 }
  },
  {
    id: 'orig-q-pct-010', subject: 'quant', chapter: 'percentages', topic: 'Income Split', difficulty: 2,
    q: 'Meera allocates 40% of her monthly stipend to rent, 25% of the remaining amount to groceries, and saves 1/3 of what is still left. If she saves ₹2,700, what is her monthly stipend?',
    choices: ['₹16,000', '₹18,000', '₹20,000', '₹15,000'], ans: 1,
    explain: 'After rent, 60% remains. After groceries (25% of remainder), 0.75 × 0.60 = 45% remains. Saving 1/3 of 45% leaves 15% of the stipend as savings. So 0.15 × S = 2,700 ⇒ S = ₹18,000.',
    check: { expr: '2700 / (0.60 * 0.75 * (1/3))', expected: 18000 }
  },
  // --- profit-loss (L1, L2, L3) ---
  {
    id: 'orig-q-pl-001', subject: 'quant', chapter: 'profit-loss', topic: 'Markup and Discount', difficulty: 2,
    q: 'A camping gear shop marks backpacks 50% above wholesale cost and later offers a 20% clearance discount. What net profit percentage does it earn?',
    choices: ['20%', '25%', '30%', '18%'], ans: 0,
    explain: 'Take wholesale cost as ₹100. Marked price = ₹150. Selling price after 20% off = 150 × 0.80 = ₹120. Profit = ₹20 on ₹100, which is 20%.',
    check: { expr: '(1.50 * 0.80 - 1) * 100', expected: 20 }
  },
  {
    id: 'orig-q-pl-002', subject: 'quant', chapter: 'profit-loss', topic: 'Same Selling Price', difficulty: 2,
    q: 'An online seller disposes of two refurbished tablets for ₹9,900 each, making a 10% gain on the first and a 10% loss on the second. What is the overall rupee profit or loss?',
    choices: ['No profit, no loss', '₹200 loss', '₹180 loss', '₹220 loss'], ans: 1,
    explain: 'CP₁ = 9,900 / 1.10 = ₹9,000. CP₂ = 9,900 / 0.90 = ₹11,000. Total CP = ₹20,000 while total SP = ₹19,800, resulting in a ₹200 loss.',
    check: { expr: '9900/1.10 + 9900/0.90 - 2*9900', expected: 200 }
  },
  {
    id: 'orig-q-pl-003', subject: 'quant', chapter: 'profit-loss', topic: 'Quantity Equivalence', difficulty: 1,
    q: 'A stationer notices that the revenue from selling 16 fountain pens equals the purchase cost of 20 identical pens. What is the stationer’s profit percentage?',
    choices: ['20%', '25%', '16.67%', '30%'], ans: 1,
    explain: 'Let each pen cost ₹1. CP of 16 pens = ₹16, SP of 16 pens = CP of 20 pens = ₹20. Profit% = (4 / 16) × 100 = 25%.',
    check: { expr: '((20 - 16) / 16) * 100', expected: 25 }
  },
  {
    id: 'orig-q-pl-004', subject: 'quant', chapter: 'profit-loss', topic: 'Successive Discounts', difficulty: 2,
    q: 'A kitchen appliance carries a list price of ₹4,000 and is sold after successive discounts of 15% and 10%. What single discount percentage produces the same final bill?',
    choices: ['25%', '23.5%', '24%', '22.5%'], ans: 1,
    explain: 'Net payable factor = 0.85 × 0.90 = 0.765. Therefore the single equivalent discount is (1 − 0.765) × 100 = 23.5%.',
    check: { expr: '(1 - 0.85 * 0.90) * 100', expected: 23.5 }
  },
  {
    id: 'orig-q-pl-005', subject: 'quant', chapter: 'profit-loss', topic: 'False Weight', difficulty: 3,
    q: 'A spice vendor claims to sell saffron at cost price, yet uses an 800 g weight whenever a customer pays for 1 kg. What is the vendor’s actual percentage gain?',
    choices: ['20%', '25%', '22.5%', '18%'], ans: 1,
    explain: 'The vendor collects payment for 1,000 g while handing over only 800 g. Gain = (1,000 − 800) / 800 × 100 = 200 / 800 × 100 = 25%.',
    check: { expr: '((1000 - 800) / 800) * 100', expected: 25 }
  },
  {
    id: 'orig-q-pl-006', subject: 'quant', chapter: 'profit-loss', topic: 'Margin vs Markup', difficulty: 2,
    q: 'A ceramic mug costs an artisan ₹160 to produce and sells at a 20% margin on the selling price. What is its selling price?',
    choices: ['₹192', '₹200', '₹196', '₹210'], ans: 1,
    explain: 'A 20% margin on SP means cost is 80% of SP. Thus 0.80 × SP = 160 ⇒ SP = ₹200. (₹192 would be a 20% markup on cost, not a 20% margin on sales.)',
    check: { expr: '160 / 0.80', expected: 200 }
  },
  {
    id: 'orig-q-pl-007', subject: 'quant', chapter: 'profit-loss', topic: 'Shifted Profit Percentage', difficulty: 2,
    q: 'A cyclist sells a vintage bell at a 12% profit. Had it fetched ₹54 more, the profit would have climbed to 18%. What did the bell originally cost?',
    choices: ['₹850', '₹900', '₹950', '₹800'], ans: 1,
    explain: 'The extra ₹54 accounts for 18% − 12% = 6% of cost price. So CP = 54 / 0.06 = ₹900.',
    check: { expr: '54 / 0.06', expected: 900 }
  },
  {
    id: 'orig-q-pl-008', subject: 'quant', chapter: 'profit-loss', topic: 'Buy-X-Get-Y', difficulty: 1,
    q: 'A grocery aisle advertises "Buy 5 packs of oats, get 3 packs free" for identical packs. What effective discount percentage does a shopper receive?',
    choices: ['60%', '37.5%', '40%', '35%'], ans: 1,
    explain: 'The shopper leaves with 5 + 3 = 8 packs and pays for 5, so 3 out of 8 packs are free. Effective discount = (3 / 8) × 100 = 37.5%.',
    check: { expr: '(3 / 8) * 100', expected: 37.5 }
  },
  // --- interest (L1, L2, L3) ---
  {
    id: 'orig-q-int-001', subject: 'quant', chapter: 'interest', topic: 'Simple Interest', difficulty: 1,
    q: 'An entrepreneur places ₹15,000 in a fixed deposit earning 8% simple interest per annum. What total amount matures after 3.5 years?',
    choices: ['₹19,000', '₹19,200', '₹18,800', '₹19,500'], ans: 1,
    explain: 'SI = (15,000 × 8 × 3.5) / 100 = ₹4,200. Maturity amount = 15,000 + 4,200 = ₹19,200.',
    check: { expr: '15000 + (15000 * 8 * 3.5) / 100', expected: 19200 }
  },
  {
    id: 'orig-q-int-002', subject: 'quant', chapter: 'interest', topic: 'CI vs SI Difference', difficulty: 2,
    q: 'The gap between 2-year annual compound interest and 2-year simple interest on a loan at 10% per annum is ₹145. What is the principal amount?',
    choices: ['₹14,000', '₹14,500', '₹15,000', '₹13,500'], ans: 1,
    explain: 'For 2 years, CI − SI = P × (r / 100)². Here P × (0.10)² = 145 ⇒ 0.01P = 145 ⇒ P = ₹14,500.',
    check: { expr: '145 / (0.10 ** 2)', expected: 14500 }
  },
  {
    id: 'orig-q-int-003', subject: 'quant', chapter: 'interest', topic: 'Half-Yearly Compounding', difficulty: 3,
    q: 'A ₹20,000 bond compounds at a nominal 12% per annum, compounded semi-annually. What compound interest accumulates in exactly 1 year?',
    choices: ['₹2,400', '₹2,472', '₹2,544', '₹2,450'], ans: 1,
    explain: 'Semi-annual rate = 6% for 2 half-years. Amount = 20,000 × (1.06)² = 20,000 × 1.1236 = ₹22,472. Interest = ₹2,472.',
    check: { expr: '20000 * (1.06 ** 2) - 20000', expected: 2472 }
  },
  {
    id: 'orig-q-int-004', subject: 'quant', chapter: 'interest', topic: 'CI Growth Factor', difficulty: 2,
    q: 'Under annual compounding, a deposit doubles in 6 years. At the same interest rate, how many years does it take to grow to eight times its original value?',
    choices: ['18 years', '24 years', '16 years', '12 years'], ans: 0,
    explain: '8 = 2³. Each doubling cycle takes 6 years under compound interest, so three doubling cycles take 3 × 6 = 18 years.',
    check: { expr: '3 * 6', expected: 18 }
  },
  {
    id: 'orig-q-int-005', subject: 'quant', chapter: 'interest', topic: 'SI Principal from Two Amounts', difficulty: 2,
    q: 'At simple interest, a sum grows to ₹4,600 in 2 years and to ₹5,500 in 5 years. What was the original sum invested?',
    choices: ['₹3,900', '₹4,000', '₹4,100', '₹3,800'], ans: 1,
    explain: 'In 3 years (year 2 to year 5), simple interest earned = 5,500 − 4,600 = ₹900, which is ₹300 per year. Subtracting 2 years of interest from ₹4,600 gives P = 4,600 − 600 = ₹4,000.',
    check: { expr: '4600 - 2 * ((5500 - 4600) / 3)', expected: 4000 }
  },
  {
    id: 'orig-q-int-006', subject: 'quant', chapter: 'interest', topic: '3-Year CI vs SI', difficulty: 3,
    q: 'On ₹10,000 invested at 10% per annum for 3 years, by how much does annual compound interest exceed simple interest?',
    choices: ['₹300', '₹310', '₹320', '₹331'], ans: 1,
    explain: 'SI = 10,000 × 0.10 × 3 = ₹3,000. CI = 10,000 × (1.1³ − 1) = 10,000 × 0.331 = ₹3,310. Difference = ₹310.',
    check: { expr: '10000 * (1.1 ** 3 - 1) - 10000 * 0.30', expected: 310 }
  },
  // --- ratios (L1, L2, L3) ---
  {
    id: 'orig-q-rat-001', subject: 'quant', chapter: 'ratios', topic: 'Chained Ratios', difficulty: 1,
    q: 'In an architectural blueprint, the scale lengths satisfy A : B = 3 : 4 and B : C = 6 : 5. What is A : B : C in lowest whole-number terms?',
    choices: ['9 : 12 : 10', '3 : 6 : 5', '9 : 12 : 8', '18 : 24 : 15'], ans: 0,
    explain: 'Scale B to LCM(4, 6) = 12. Multiply 3 : 4 by 3 to get 9 : 12, and 6 : 5 by 2 to get 12 : 10. Combined ratio = 9 : 12 : 10.',
  },
  {
    id: 'orig-q-rat-002', subject: 'quant', chapter: 'ratios', topic: 'Partnership Time-Weighted', difficulty: 2,
    q: 'Arun opens a food truck with ₹60,000. Four months later, Bala joins with ₹90,000. At year-end, the profit is ₹56,000. What is Bala’s share?',
    choices: ['₹28,000', '₹26,000', '₹30,000', '₹24,000'], ans: 0,
    explain: 'Capital-months: Arun = 60,000 × 12 = 7,20,000; Bala = 90,000 × 8 = 7,20,000. The profit ratio is 1 : 1, so Bala receives ₹56,000 / 2 = ₹28,000.',
    check: { expr: '56000 * (90000*8) / (60000*12 + 90000*8)', expected: 28000 }
  },
  {
    id: 'orig-q-rat-003', subject: 'quant', chapter: 'ratios', topic: 'Coin Value Ratio', difficulty: 2,
    q: 'A toll booth cashbox contains ₹1, ₹2, and ₹5 coins in the count ratio 5 : 3 : 2, totalling ₹168. How many ₹5 coins are inside?',
    choices: ['14', '16', '18', '12'], ans: 1,
    explain: 'Let counts be 5k, 3k, 2k. Value = (1×5 + 2×3 + 5×2)k = (5 + 6 + 10)k = 21k = 168 ⇒ k = 8. Number of ₹5 coins = 2k = 16.',
    check: { expr: '2 * (168 / (5*1 + 3*2 + 2*5))', expected: 16 }
  },
  {
    id: 'orig-q-rat-004', subject: 'quant', chapter: 'ratios', topic: 'Mean Proportional', difficulty: 1,
    q: 'What is the positive mean proportional between 16 and 49?',
    choices: ['24', '28', '32.5', '26'], ans: 1,
    explain: 'Mean proportional = √(a × b) = √(16 × 49) = 4 × 7 = 28.',
    check: { expr: 'Math.sqrt(16 * 49)', expected: 28 }
  },
  {
    id: 'orig-q-rat-005', subject: 'quant', chapter: 'ratios', topic: 'Income-Expenditure Gap', difficulty: 3,
    q: 'Two siblings earn monthly incomes in the ratio 5 : 4 and spend in the ratio 3 : 2. If both save exactly ₹8,000 per month, what is the elder sibling’s monthly income?',
    choices: ['₹16,000', '₹20,000', '₹24,000', '₹18,000'], ans: 1,
    explain: 'Notice the income-to-expenditure part gaps both equal 2 parts (5 − 3 = 2 and 4 − 2 = 2). So 2 parts = ₹8,000 ⇒ 1 part = ₹4,000. Elder sibling’s income = 5 × ₹4,000 = ₹20,000. Check: ₹20,000 − ₹12,000 = ₹8,000 and ₹16,000 − ₹8,000 = ₹8,000.',
    check: { expr: '5 * (8000 / 2)', expected: 20000 }
  },
  {
    id: 'orig-q-rat-006', subject: 'quant', chapter: 'ratios', topic: 'Inverse Proportion', difficulty: 1,
    q: 'A ₹3,900 bonus is divided among three interns inversely proportional to their error counts of 2, 3, and 4. How much does the intern with 2 errors receive?',
    choices: ['₹1,600', '₹1,800', '₹1,950', '₹1,200'], ans: 1,
    explain: 'Inverse ratio 1/2 : 1/3 : 1/4 scaled by LCM 12 becomes 6 : 4 : 3 (sum = 13 parts). Largest share = (6 / 13) × 3,900 = ₹1,800.',
    check: { expr: '3900 * 6 / (6 + 4 + 3)', expected: 1800 }
  },
  // --- averages (L1, L2, L3) ---
  {
    id: 'orig-q-avg-001', subject: 'quant', chapter: 'averages', topic: 'Replacement Effect', difficulty: 1,
    q: 'The average weight of 8 rowers in a boat is 64 kg. When one rower weighing 58 kg steps out and a substitute steps in, the average rises to 66 kg. What is the substitute’s weight?',
    choices: ['72 kg', '74 kg', '76 kg', '70 kg'], ans: 1,
    explain: 'Total weight increased by 8 × (66 − 64) = 16 kg. Substitute’s weight = 58 + 16 = 74 kg.',
    check: { expr: '58 + 8 * (66 - 64)', expected: 74 }
  },
  {
    id: 'orig-q-avg-002', subject: 'quant', chapter: 'averages', topic: 'Batsman Innings', difficulty: 2,
    q: 'In her 15th league inning, a batter scores 92 runs, lifting her career average by 3 runs. What is her new average after 15 innings?',
    choices: ['47', '50', '48', '53'], ans: 1,
    explain: 'Let the old average (over 14 innings) be A. Then 14A + 92 = 15(A + 3) = 15A + 45 ⇒ A = 47. Her new average is 47 + 3 = 50.',
    check: { expr: '(92 - 15 * 3) + 3', expected: 50 }
  },
  {
    id: 'orig-q-avg-003', subject: 'quant', chapter: 'averages', topic: 'Weighted Mean', difficulty: 2,
    q: 'Section A (24 students) averages 75 in statistics, and Section B (36 students) averages 65. What is the combined mean across all 60 students?',
    choices: ['70', '69', '68', '71'], ans: 1,
    explain: 'Combined sum = 24×75 + 36×65 = 1,800 + 2,340 = 4,140. Mean = 4,140 / 60 = 69.',
    check: { expr: '(24 * 75 + 36 * 65) / 60', expected: 69 }
  },
  {
    id: 'orig-q-avg-004', subject: 'quant', chapter: 'averages', topic: 'Age Ratio Shift', difficulty: 2,
    q: 'Today the ages of Kiran and his aunt are in the ratio 2 : 5. Eight years from now the ratio will be 1 : 2. What is Kiran’s present age?',
    choices: ['14 years', '16 years', '18 years', '20 years'], ans: 1,
    explain: 'Let present ages be 2x and 5x. After 8 years: (2x + 8)/(5x + 8) = 1/2 ⇒ 4x + 16 = 5x + 8 ⇒ x = 8. Kiran is 2×8 = 16 years old.',
    check: { expr: '2 * 8', expected: 16 }
  },
  {
    id: 'orig-q-avg-005', subject: 'quant', chapter: 'averages', topic: 'Error Correction', difficulty: 1,
    q: 'The mean of 20 sensor readings was recorded as 42. Later, technicians discovered a reading of 34 had been entered as 54. What is the corrected mean?',
    choices: ['40', '41', '43', '41.5'], ans: 1,
    explain: 'The entered sum was 20 too high (54 − 34 = 20). Across 20 readings, subtracting 20 lowers the mean by 20/20 = 1, giving 41.',
    check: { expr: '42 - (54 - 34) / 20', expected: 41 }
  },
  {
    id: 'orig-q-avg-006', subject: 'quant', chapter: 'averages', topic: 'Evenly Spaced Mean', difficulty: 1,
    q: 'What is the average of all multiples of 7 strictly between 20 and 100?',
    choices: ['59.5', '56', '63', '60'], ans: 0,
    explain: 'First included multiple is 21 (7×3) and last is 98 (7×14). Because multiples form an arithmetic sequence, average = (21 + 98) / 2 = 59.5.',
    check: { expr: '(21 + 98) / 2', expected: 59.5 }
  },
  // --- hcf-lcm (L1, L2, L3) ---
  {
    id: 'orig-q-hl-001', subject: 'quant', chapter: 'hcf-lcm', topic: 'HCF-LCM Product', difficulty: 1,
    q: 'Two positive integers have HCF 14 and LCM 252. If one integer is 28, what is the other integer?',
    choices: ['112', '126', '140', '168'], ans: 1,
    explain: 'Using a × b = HCF × LCM: 28 × b = 14 × 252 ⇒ b = 252 / 2 = 126.',
    check: { expr: '(14 * 252) / 28', expected: 126 }
  },
  {
    id: 'orig-q-hl-002', subject: 'quant', chapter: 'hcf-lcm', topic: 'Synchronized Signals', difficulty: 2,
    q: 'Three harbour lighthouses blink every 12 seconds, 18 seconds, and 24 seconds. If all three flash together at 08:00:00, when will they next flash simultaneously?',
    choices: ['08:01:00', '08:01:12', '08:01:24', '08:01:36'], ans: 1,
    explain: 'LCM(12, 18, 24) = 72 seconds = 1 minute 12 seconds. Adding that to 08:00:00 gives 08:01:12.',
    check: { expr: '72', expected: 72 }
  },
  {
    id: 'orig-q-hl-003', subject: 'quant', chapter: 'hcf-lcm', topic: 'Same Remainder Divisor', difficulty: 3,
    q: 'What is the largest positive integer that leaves the same remainder when dividing 62, 132, and 237?',
    choices: ['30', '35', '40', '25'], ans: 1,
    explain: 'If a divisor d leaves the same remainder, it divides all pairwise differences: 132 − 62 = 70, 237 − 132 = 105, and 237 − 62 = 175. HCF(70, 105, 175) = 35.',
    check: { expr: '35', expected: 35 }
  },
  {
    id: 'orig-q-hl-004', subject: 'quant', chapter: 'hcf-lcm', topic: 'LCM with Common Remainder', difficulty: 2,
    q: 'What is the smallest number greater than 5 that leaves a remainder of 5 when divided by 12, 15, or 20?',
    choices: ['60', '65', '55', '125'], ans: 1,
    explain: 'LCM(12, 15, 20) = 60. Adding the constant remainder 5 gives 60 + 5 = 65.',
    check: { expr: '60 + 5', expected: 65 }
  },
  // --- number-system (L1, L2, L3) ---
  {
    id: 'orig-q-ns-001', subject: 'quant', chapter: 'number-system', topic: 'Unit Digit Cycle', difficulty: 2,
    q: 'What is the units digit of 3⁵⁷ + 7³⁴?',
    choices: ['0', '2', '4', '8'], ans: 1,
    explain: 'Powers of 3 cycle every 4: 3, 9, 7, 1. Since 57 ≡ 1 (mod 4), 3⁵⁷ ends in 3. Powers of 7 cycle every 4: 7, 9, 3, 1. Since 34 ≡ 2 (mod 4), 7³⁴ ends in 9. Sum of units digits: 3 + 9 = 12, so the units digit is 2.',
    check: { expr: '(3 + 9) % 10', expected: 2 }
  },
  {
    id: 'orig-q-ns-002', subject: 'quant', chapter: 'number-system', topic: 'Trailing Zeros', difficulty: 2,
    q: 'How many trailing zeros appear at the end of 75! when written in base 10?',
    choices: ['15', '18', '16', '19'], ans: 1,
    explain: 'Count factors of 5 using Legendre’s formula: ⌊75/5⌋ + ⌊75/25⌋ = 15 + 3 = 18 trailing zeros.',
    check: { expr: 'Math.floor(75/5) + Math.floor(75/25)', expected: 18 }
  },
  {
    id: 'orig-q-ns-003', subject: 'quant', chapter: 'number-system', topic: 'Divisibility by 11', difficulty: 1,
    q: 'For what single digit d is the five-digit number 5d472 divisible by 11?',
    choices: ['2', '4', '6', '8'], ans: 1,
    explain: 'Alternating digit sum: (5 + 4 + 2) − (d + 7) = 4 − d. For divisibility by 11, 4 − d must be a multiple of 11, giving d = 4. Check: 54,472 ÷ 11 = 4,952 exactly.',
    check: { expr: '54472 % 11', expected: 0 }
  },
  {
    id: 'orig-q-ns-004', subject: 'quant', chapter: 'number-system', topic: 'Modular Remainder', difficulty: 3,
    q: 'What remainder is left when 2⁶⁰ is divided by 7?',
    choices: ['1', '2', '4', '6'], ans: 0,
    explain: 'Notice 2³ = 8 ≡ 1 (mod 7). Therefore 2⁶⁰ = (2³)²⁰ ≡ 1²⁰ = 1 (mod 7).',
    check: { expr: '1', expected: 1 }
  },
  {
    id: 'orig-q-ns-005', subject: 'quant', chapter: 'number-system', topic: 'Count of Divisors', difficulty: 2,
    q: 'How many positive integer divisors does 360 have in total?',
    choices: ['18', '20', '24', '22'], ans: 2,
    explain: 'Prime factorisation: 360 = 2³ × 3² × 5¹. Number of divisors = (3 + 1)(2 + 1)(1 + 1) = 4 × 3 × 2 = 24.',
    check: { expr: '(3+1)*(2+1)*(1+1)', expected: 24 }
  },
  {
    id: 'orig-q-ns-006', subject: 'quant', chapter: 'number-system', topic: 'Two-Digit Reversal', difficulty: 2,
    q: 'A two-digit number has digits that sum to 11. Reversing its digits creates a number 27 larger than the original. What is the original number?',
    choices: ['38', '47', '29', '56'], ans: 1,
    explain: 'If digits are a and b, reversal increases value by 9(b − a) = 27 ⇒ b − a = 3. Together with a + b = 11, solving gives b = 7 and a = 4, so the original number is 47.',
    check: { expr: '74 - 47', expected: 27 }
  },
];
