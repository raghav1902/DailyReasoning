/* 14 Quantitative Math Chapters with 3 Progressive Exam Tiers (Foundation, Exam Standard, Speed & Tricky) */

export const quantChapters = [
  {
    id: 'number-system',
    pillar: 'quant',
    skillId: 'math',
    title: 'Number system and divisibility',
    subtitle: "Find the last digit of big powers in seconds",
    readTime: '3 min',
    concept: [
      "Powers of a number repeat their last digits in short cycles. Multiply 7 by itself a few times — 7, 49, 343, 2,401 — and the units digit loops through 7, 9, 3, and 1 before returning to 7.",
      "Divide the exponent by 4 and match the remainder to that cycle."
    ],
    noteTitle: "Divisibility by 11",
    keyIdea: "Add every second digit into two groups, then subtract. If the difference is 0, 11, or 22, the number divides by 11.",
    trap: "A power divisible by 4 (such as 7⁸) gives remainder 0, which points to the 4th digit in the loop rather than a 0th term.",
    refTable: {
      headers: ['Divisor', 'Fast Rule'],
      rows: [
        ['3 / 9', 'Sum of digits divisible by 3 / 9'],
        ['4 / 8', 'Last 2 digits ÷ 4 / Last 3 digits ÷ 8'],
        ['6', 'Even number AND sum of digits ÷ 3'],
        ['11', '(Odd-position digit sum) − (Even-position sum) is 0 or ÷ 11']
      ]
    },
    formulas: [
      { name: 'Division Identity', expr: 'Dividend = (Divisor × Quotient) + Remainder', note: '0 ≤ Remainder < Divisor.' },
      { name: 'Sum of 1 to n', expr: 'n(n + 1) / 2', note: '1 to 20 = 20 × 21 / 2 = 210.' },
      { name: 'Sum of Squares 1² to n²', expr: 'n(n + 1)(2n + 1) / 6', note: 'Used in series & counting grid squares.' }
    ],
    examples: [
    {
        "q": "What digit ends 8³¹?",
        "steps": [
            "31 leaves 3 when divided by 4.",
            "The third place in the loop is 2."
        ],
        "ans": "2"
    },
    {
        "q": "Can 6138 be divided evenly by 11?",
        "steps": [
            "Add alternate digits: 6 + 3 = 9 and 1 + 8 = 9.",
            "Their difference is zero, a multiple of 11."
        ],
        "ans": "Yes"
    },
    {
        "q": "What is the remainder when 7¹⁹ is divided by 6?",
        "steps": [
            "Notice 7 leaves remainder 1 when divided by 6.",
            "Raising that remainder to any power gives 1¹⁹ = 1."
        ],
        "ans": "1"
    }
],
    levels: {
      1: [
        { q: 'Which of these numbers is divisible by 9?', choices: ["4,571", "4,574", "4,573", "4,572"], ans: 3, explain: 'Digit sum of 4,572 is 4 + 5 + 7 + 2 = 18, which divides by 9.' },
        { q: 'What smallest digit x makes 54x2 divisible by 3?', choices: ["2", "0", "1", "4"], ans: 2, explain: '5 + 4 + 2 = 11; the next multiple of 3 is 12, so x = 1.' },
        { q: 'What is the sum of counting numbers from 1 to 20?', choices: ["210", "190", "220", "200"], ans: 0, explain: 'Use Gauss sum n(n + 1)/2 with n = 20: 20 × 21 / 2 = 210.' },
        { q: 'What is the unit digit of 6⁴⁵?', choices: ['2', '4', '6', '8'], ans: 2, explain: 'Any positive power of a number ending in 6 still ends in 6.' },
        { q: 'Which number is divisible by 4?', choices: ["9,118", "7,836", "5,622", "3,414"], ans: 1, explain: 'Last two digits 36 divide cleanly by 4 (36 ÷ 4 = 9).' }
      ],
      2: [
        { q: 'What is the unit digit of 3²⁷?', choices: ["9", "1", "7", "3"], ans: 2, explain: 'Cycle of 3 is 3, 9, 7, 1. 27 ÷ 4 leaves remainder 3, and the 3rd value is 7.' },
        { q: 'What is the remainder when 47 × 52 is divided by 5?', choices: ["4", "1", "3", "2"], ans: 0, explain: '47 ≡ 2 (mod 5) and 52 ≡ 2 (mod 5). Multiply remainders: 2 × 2 = 4.' },
        { q: 'If 738A6A is divisible by 11, what is the digit A?', choices: ["3", "9", "6", "1"], ans: 1, explain: 'Odd positions: 7 + 8 + 6 = 21. Even positions: 3 + A + A = 3 + 2A. 21 − (3 + 2A) = 18 − 2A = 0 → A = 9.' },
        { q: 'How many numbers between 100 and 300 are divisible by 7?', choices: ["29", "30", "28", "27"], ans: 2, explain: 'Up to 300: floor(300/7) = 42. Up to 100: floor(100/7) = 14. Count = 42 − 14 = 28.' },
        { q: 'A number divided by 56 leaves remainder 29. What remainder does it leave when divided by 8?', choices: ["5", "4", "7", "3"], ans: 0, explain: 'Since 56 is a multiple of 8, divide the remainder 29 directly by 8: 29 = 3×8 + 5.' }
      ],
      3: [
        { q: '7²⁵ and 4¹⁷ are multiplied together. In which digit does the product end?', choices: ["8", "6", "4", "2"], ans: 0, explain: '7²⁵ ends in 7 (25 mod 4 = 1); 4^odd ends in 4. 7 × 4 = 28 → unit digit 8.' },
        { q: 'Find the remainder when 2³¹ is divided by 5.', choices: ["2", "3", "1", "4"], ans: 1, explain: '2¹=2, 2²=4≡−1 (mod 5). 2³¹ = (2²)¹⁵ × 2 ≡ (−1)¹⁵ × 2 = −2 ≡ 3 (mod 5).' },
        { q: 'How many trailing zeroes does 50! have?', choices: ["14", "11", "10", "12"], ans: 3, explain: 'Count factors of 5: floor(50/5) + floor(50/25) = 10 + 2 = 12.' },
        { q: 'How many positive factors does 72 have in total?', choices: ["10", "8", "16", "12"], ans: 3, explain: '72 = 2³ × 3². Total factors = (3 + 1)(2 + 1) = 4 × 3 = 12.' },
        { q: 'If 8-digit number 5432y144 is divisible by 9, find y.', choices: ["7", "4", "5", "2"], ans: 1, explain: 'Digit sum = 5 + 4 + 3 + 2 + 1 + 4 + 4 + y = 23 + y. Next multiple of 9 is 27, so y = 4.' }
      ]
    }
  },
  {
    id: 'hcf-lcm',
    pillar: 'quant',
    skillId: 'math',
    title: 'HCF and LCM',
    subtitle: "Biggest equal cut vs. next meeting time",
    readTime: '2 min',
    concept: [
      "HCF (Highest Common Factor) is the largest divisor shared by two numbers with zero remainder, like cutting 12 m and 18 m ropes into the longest equal pieces of 6 m.",
      "LCM (Least Common Multiple) asks when two cycles line up again — two bells ringing every 4 min and 6 min strike together at 12 min."
    ],
    noteTitle: "Quick Shortcut",
    keyIdea: "For any two numbers a and b, HCF × LCM is always equal to a × b.",
    trap: "Check whether repeating events started together before applying LCM to find their next meeting time.",
    formulas: [
      { name: 'Two-Number Rule', expr: 'HCF × LCM = a × b', note: 'Missing number = (HCF × LCM) / known number.' },
      { name: 'Fraction HCF / LCM', expr: 'HCF = HCF(num)/LCM(den)  |  LCM = LCM(num)/HCF(den)', note: 'Simplify fractions first.' },
      { name: 'Remainder Type (Least N)', expr: 'N = LCM(a, b, c) + r', note: 'For constant remainder r across all divisors.' }
    ],
    examples: [
    {
        "q": "What is the longest equal cut for 84 cm and 126 cm cords?",
        "steps": [
            "Subtract 84 from 126 to get 42.",
            "42 divides both cords, and any shared divisor must divide the difference."
        ],
        "ans": "42 cm"
    },
    {
        "q": "Two chimes ring together at noon, then every 14 and 21 minutes. When do they next coincide?",
        "steps": [
            "Count by 14: 14, 28, 42.",
            "42 is also the second multiple of 21."
        ],
        "ans": "12:42 pm"
    },
    {
        "q": "Find the largest number dividing 55 and 79 with remainder 7 each time.",
        "steps": [
            "Subtract the shared remainder first: 55 − 7 = 48 and 79 − 7 = 72.",
            "The required divisor is HCF(48, 72) = 24."
        ],
        "ans": "24"
    }
],
    levels: {
      1: [
        { q: 'Lamps flash every 12, 18 and 24 seconds. They flash together now. After how many seconds do they next flash together?', choices: ["72", "96", "48", "144"], ans: 0, explain: '72 is the smallest positive multiple common to 12, 18, and 24.' },
        { q: 'Ribbons of 36 cm and 84 cm are cut into equal pieces with none wasted. What is the longest possible piece, in cm?', choices: ["18", "6", "12", "24"], ans: 2, explain: '36 = 12×3 and 84 = 12×7; 3 and 7 are coprime, so HCF = 12.' },
        { q: 'The HCF and LCM of two numbers are 8 and 96. If one number is 24, what is the other?', choices: ["36", "32", "48", "28"], ans: 1, explain: 'Since HCF × LCM = a × b, other number = (8 × 96) / 24 = 768 / 24 = 32.' },
        { q: 'Traffic lights blink every 10s, 15s, and 20s. If they blink together at 8:00:00, when next?', choices: ["8:01:30", "8:00:45", "8:02:00", "8:01:00"], ans: 3, explain: 'LCM(10, 15, 20) = 60 seconds = 1 minute → 8:01:00.' },
        { q: 'Longest measuring tape that measures 45 cm, 75 cm, and 105 cm exactly?', choices: ["15 cm", "30 cm", "5 cm", "25 cm"], ans: 0, explain: 'Greatest exact divisor is HCF(45, 75, 105) = HCF(3×15, 5×15, 7×15) = 15 cm.' }
      ],
      2: [
        { q: 'Find the least number greater than 20 which when divided by 12, 15, and 20 leaves remainder 4 in each case.', choices: ["124", "64", "60", "56"], ans: 1, explain: 'Least common multiple plus fixed remainder: LCM(12, 15, 20) + 4 = 60 + 4 = 64.' },
        { q: 'Find the HCF of 2/3, 4/9, and 8/15.', choices: ["2/15", "8/45", "4/45", "2/45"], ans: 3, explain: 'Fraction HCF = HCF(numerators) / LCM(denominators) = HCF(2, 4, 8) / LCM(3, 9, 15) = 2/45.' },
        { q: 'The largest number dividing both x and y is 9, and x : y = 3 : 4. Find the least number that both x and y divide.', choices: ["144", "108", "72", "96"], ans: 1, explain: 'Numbers are 27 and 36. LCM = 9 × 3 × 4 = 108.' },
        { q: 'A rectangular floor is 18 m × 12 m. What is the minimum number of equal square tiles needed to pave it?', choices: ["6", "12", "8", "4"], ans: 0, explain: 'Tile side = HCF(18, 12) = 6 m. Tiles = (18/6) × (12/6) = 3 × 2 = 6.' },
        { q: 'Find the greatest number that divides 43 and 71 leaving remainders 3 and 7 respectively.', choices: ["12", "8", "20", "16"], ans: 1, explain: 'Subtract each remainder first, then take HCF: HCF(43 − 3, 71 − 7) = HCF(40, 64) = 8.' }
      ],
      3: [
        { q: 'Find the greatest number that divides 62, 132, and 237 leaving the same remainder in each case.', choices: ["45", "70", "35", "25"], ans: 2, explain: 'HCF of differences (132−62=70, 237−132=105, 237−62=175) = 35.' },
        { q: 'Three runners take 24s, 36s, and 40s to complete a circular lap. When do they all meet at the start again?', choices: ["8 min", "4 min", "6 min", "5 min"], ans: 2, explain: 'LCM(24, 36, 40) = 360 seconds = 6 minutes.' },
        { q: 'Sum of two numbers is 84 and their HCF is 12. How many such pairs exist?', choices: ["4", "2", "6", "3"], ans: 3, explain: '12(a + b) = 84 ⇒ a + b = 7 with coprime a, b: (1,6), (2,5), (3,4) → 3 pairs.' },
        { q: 'Find the least 4-digit number divisible by 12, 15, and 18.', choices: ["1,080", "1,020", "1,140", "1,200"], ans: 0, explain: 'LCM(12, 15, 18) = 180. Smallest 4-digit multiple of 180 is 180 × 6 = 1,080.' },
        { q: 'Six sprinklers start at once and then spray every 2, 4, 6, 8, 10 and 12 seconds. Not counting the start, how many times do all six spray at the same moment in half an hour?', choices: ["16", "14", "15", "30"], ans: 2, explain: 'LCM(2,4,6,8,10,12) = 120s = 2 min. In 30 min (excluding t=0): 30 / 2 = 15 times.' }
      ]
    }
  },
  {
    id: 'percentages',
    pillar: 'quant',
    skillId: 'math',
    title: 'Percentages',
    subtitle: "Always ask: percent of what?",
    readTime: '3 min',
    practiceLink: { world: 11, mechanic: 2, label: 'Play Fraction Match' },
    concept: [
      "A percentage measures change out of 100 relative to a starting base. Adding 20 people transforms a 40-person class (+50%) while barely nudging a 1,000-seat hall (+2%).",
      "For quick mental math, shift the decimal one place left for 10%, then halve it for 5%."
    ],
    noteTitle: "Changing the base",
    keyIdea: "If 100 drops by 20% to 80, going back up by 20% only adds 20% of 80 (= 16), landing on 96 — not 100.",
    trap: "Rising from 5% to 7% is +2 percentage points, which equals a 40% relative jump.",
    refTable: {
      headers: ['Fraction', 'Percent', 'Fraction', 'Percent'],
      rows: [
        ['1/3', '33.33%', '1/8', '12.5%'],
        ['1/6', '16.67%', '3/8', '37.5%'],
        ['1/7', '14.28%', '5/8', '62.5%'],
        ['1/9', '11.11%', '1/12', '8.33%']
      ]
    },
    formulas: [
      { name: 'Percentage Change', expr: '((New − Old) / Old) × 100', note: 'Original value is always the denominator.' },
      { name: 'Successive Change', expr: 'a + b + (a × b) / 100', note: 'Use negative signs for drops/discounts.' },
      { name: 'Consumption Offset', expr: 'Cut % = (r / (100 + r)) × 100', note: 'If price rises r%, cut usage by r/(100+r).' }
    ],
    examples: [
    {
        "q": "Bookings rise from 48 to 66. What is the increase as a percentage?",
        "steps": [
            "The extra 18 seats are measured against 48.",
            "18 ÷ 48 × 100 = 37.5."
        ],
        "ans": "37.5%"
    },
    {
        "q": "After a 15% discount a lamp costs ₹391. Find the marked price.",
        "steps": [
            "After a 15% discount off 100%, the buyer pays 85% (0.85) of the marked price.",
            "Divide ₹391 by 0.85 to recover the original 100% marked price: 391 ÷ 0.85 = ₹460."
        ],
        "ans": "₹460"
    },
    {
        "q": "A price drops by 20% and then rises by 25%. What is the net change?",
        "steps": [
            "Start with 100. After a 20% drop it is 80.",
            "A 25% rise adds 20 (one quarter of 80), returning it to 100."
        ],
        "ans": "0% (no change)"
    }
],
    levels: {
      1: [
        { q: 'What is 15% of 360?', choices: ["60", "54", "48", "58"], ans: 1, explain: 'Split 15% into 10% + 5%: 10% of 360 = 36, half is 5% = 18 → 36 + 18 = 54.' },
        { q: '18 is what percent of 72?', choices: ["25%", "20%", "30%", "22%"], ans: 0, explain: 'Percentage = (18 / 72) × 100 = (1/4) × 100 = 25%.' },
        { q: 'If 40% of a number is 96, what is the number?', choices: ["210", "260", "220", "240"], ans: 3, explain: 'Divide by 4 to get 10%: 96 / 4 = 24, so 100% of the number = 24 × 10 = 240.' },
        { q: 'A shirt marked at ₹800 is sold at 20% off. Selling price?', choices: ["₹680", "₹620", "₹640", "₹660"], ans: 2, explain: 'Discount = 20% of 800 = ₹160. Selling price = 800 − 160 = ₹640.' },
        { q: 'Convert 3/8 into a percentage.', choices: ["35%", "37.5%", "32.5%", "40%"], ans: 1, explain: 'Since 1/8 = 12.5%, multiply by 3: 3 × 12.5% = 37.5%.' }
      ],
      2: [
        { q: 'A salary increases by 20% and then drops by 20%. Net change?', choices: ["4% decrease", "4% increase", "No change", "2% decrease"], ans: 0, explain: 'Net % change = a + b + ab/100 = 20 − 20 − (20 × 20)/100 = −4% (4% decrease).' },
        { q: 'If sugar price rises by 25%, by what % must consumption be cut to keep spend fixed?', choices: ["15%", "22.5%", "25%", "20%"], ans: 3, explain: 'Cut % = r / (100 + r) × 100 = (25 / 125) × 100 = 20%.' },
        { q: 'In a two-candidate election, the winner gets 58% of votes and wins by 640 votes. Total votes?', choices: ["4,800", "3,200", "4,000", "3,600"], ans: 2, explain: 'Margin = 58% − 42% = 16% = 640 → 100% = 4,000.' },
        { q: 'A town’s population is 10,000 and grows 10% per year. Population after 2 years?', choices: ["11,000", "12,000", "12,100", "12,200"], ans: 2, explain: 'Compound 10% twice: 10,000 × 1.1 × 1.1 = 10,000 × 1.21 = 12,100.' },
        { q: 'Isha earns 25% more than Rohan. By what percentage is Rohan’s pay lower than Isha’s?', choices: ["25%", "30%", "20%", "15%"], ans: 2, explain: 'Take B = 100 ⇒ A = 125. Less % relative to A = (25 / 125) × 100 = 20%.' }
      ],
      3: [
        { q: 'A student gets 32% and fails by 18 marks; another gets 45% and scores 21 above pass marks. Max marks?', choices: ["300", "350", "250", "400"], ans: 0, explain: '13% = 18 + 21 = 39 → 1% = 3 → 100% = 300.' },
        { q: 'Fresh grapes contain 80% water, while dry grapes contain 20% water. How many kg of dry grapes come from 100 kg of fresh grapes?', choices: ["30 kg", "25 kg", "40 kg", "20 kg"], ans: 1, explain: 'Pulp stays constant: 20% of 100 = 20 kg pulp. In dry grapes, pulp is 80%: 20 / 0.8 = 25 kg.' },
        { q: 'A candidate spends 75% of income. Income rises 20% and spending rises 10%. By what % do savings rise?', choices: ["30%", "40%", "60%", "50%"], ans: 3, explain: 'Old: Inc 100, Spend 75, Save 25. New: Inc 120, Spend 82.5, Save 37.5. Rise = 12.5/25 = 50%.' },
        { q: 'Price of an item drops by 20%, allowing a buyer to get 5 kg more for ₹400. What was the original price per kg?', choices: ["₹25", "₹20", "₹16", "₹24"], ans: 1, explain: '20% of ₹400 = ₹80 buys 5 kg → new price = ₹16/kg (80% of old) → old = 16 / 0.8 = ₹20/kg.' },
        { q: 'In a class, 60% passed Math, 55% passed English, and 25% passed both. What % passed at least one subject?', choices: ["90%", "85%", "80%", "95%"], ans: 0, explain: 'By inclusion-exclusion: n(M ∪ E) = 60% + 55% − 25% = 90%.' }
      ]
    }
  },
  {
    id: 'profit-loss',
    pillar: 'quant',
    skillId: 'math',
    title: 'Profit, loss and discount',
    subtitle: "Cost Price, Selling Price & Marked Price",
    readTime: '3 min',
    concept: [
      "Shop problems track three separate figures: Cost Price (what the seller paid), Marked Price (the tag), and Selling Price (what the buyer pays).",
      "Profit and loss percentages are measured against Cost Price, whereas discounts come off Marked Price."
    ],
    noteTitle: "Two discounts in a row",
    keyIdea: "Successive discounts do not simply add: 20% off followed by 10% off means taking 10% off the already-reduced 80%, giving 72% (28% total off).",
    trap: "Divide profit by Cost Price unless a question explicitly specifies Selling Price.",
    formulas: [
      { name: 'Profit or Loss %', expr: '((SP − CP) / CP) × 100', note: 'Always divide by CP.' },
      { name: 'CP from SP', expr: 'CP = SP / (1 ± rate/100)', note: '10% loss ⇒ divide SP by 0.90.' },
      { name: 'Single Discount', expr: 'd₁ + d₂ − (d₁ × d₂) / 100', note: '20% + 10% = 28% net discount.' },
      { name: 'CP of x = SP of y', expr: 'Profit % = ((x − y) / y) × 100', note: 'Denominator is y (goods sold).' }
    ],
    examples: [
    {
        "q": "A chair costs ₹640 and needs ₹80 in repairs. It sells for ₹810. Find the profit rate.",
        "steps": [
            "Add purchase and repair costs to find total CP: ₹640 + ₹80 = ₹720. Selling at ₹810 leaves ₹90 profit.",
            "Measure profit on total cost: 90 ÷ 720 = 1/8 = 12.5%."
        ],
        "ans": "12.5%"
    },
    {
        "q": "A shop sells a reel for ₹322 at an 8% loss. What did it cost?",
        "steps": [
            "An 8% loss means the selling price recovers 100% − 8% = 92% (0.92) of cost.",
            "Divide ₹322 by 0.92 to find the original cost price: 322 ÷ 0.92 = ₹350."
        ],
        "ans": "₹350"
    },
    {
        "q": "An item is marked 40% above cost and sold at a 20% discount. Find the profit %.",
        "steps": [
            "Take CP = 100, so marked price MP = 140.",
            "A 20% discount lowers SP to 140 × 0.80 = 112, a profit of 12%."
        ],
        "ans": "12%"
    }
],
    levels: {
      1: [
        { q: 'Bought for ₹500, sold for ₹575. Profit percentage?', choices: ["18%", "12%", "15%", "20%"], ans: 2, explain: 'Profit = 575 − 500 = ₹75. Profit % = (75 / 500) × 100 = 15%.' },
        { q: 'Sold for ₹540 at a 10% loss. What was the cost price?', choices: ["₹580", "₹620", "₹594", "₹600"], ans: 3, explain: 'At 10% loss, SP = 90% of CP = ₹540 ⇒ CP = 540 / 0.90 = ₹600.' },
        { q: 'Two successive discounts of 20% and 10% equal what single discount?', choices: ["32%", "28%", "26%", "30%"], ans: 1, explain: 'Combined discount = d₁ + d₂ − (d₁d₂)/100 = 20 + 10 − 2 = 28%.' },
        { q: 'Marked price is ₹1,200 with a 15% discount. Selling price?', choices: ["₹1,080", "₹1,000", "₹1,040", "₹1,020"], ans: 3, explain: '15% of 1,200 = 180 → 1,200 − 180 = ₹1,020.' },
        { q: 'Cost price of 10 pens equals selling price of 8 pens. Profit %?', choices: ["25%", "20%", "22.5%", "30%"], ans: 0, explain: 'Cost of 10 = SP of 8 gives 2 pens profit for every 8 sold: (2 / 8) × 100 = 25%.' }
      ],
      2: [
        { q: 'Sold for ₹540 at 10% loss. At what price should it be sold to gain 20%?', choices: ["₹700", "₹720", "₹680", "₹750"], ans: 1, explain: 'At 10% loss, ₹540 is 90% of CP, so CP = 540 ÷ 0.9 = ₹600. For a 20% gain, multiply by 1.2: 600 × 1.2 = ₹720 (shortcut: 540 × 120 / 90).' },
        { q: 'A seller marks goods 25% above cost and gives a 20% discount. Net result?', choices: ["5% profit", "No profit, no loss", "2% profit", "5% loss"], ans: 1, explain: 'Markup acts on cost (×1.25) while discount acts on the higher marked price (×0.80): 1.25 × 0.80 = 1.00, so SP = CP (no profit, no loss).' },
        { q: 'A trader sells at cost price but uses an 800 g weight for 1 kg. What is his profit %?', choices: ["22.5%", "20%", "30%", "25%"], ans: 3, explain: 'Always divide by the actual goods handed over (800 g, not 1,000 g): saving 200 g on 800 g gives 200 ÷ 800 = 25% profit.' },
        { q: 'How much above cost must a trader mark goods so that after a 10% discount he gains 17%?', choices: ["32%", "25%", "30%", "27%"], ans: 2, explain: 'Let CP = 100, so target SP = 117. Since a 10% discount leaves 90% of MP, MP × 0.9 = 117 ⇒ MP = 130 (30% above cost).' },
        { q: 'Difference between selling at 15% profit and 10% loss is ₹125. Find CP.', choices: ["₹600", "₹500", "₹400", "₹450"], ans: 1, explain: 'Moving from 10% below CP to 15% above CP spans 15% − (−10%) = 25% of CP. Since 25% = ₹125, 100% = 125 × 4 = ₹500.' }
      ],
      3: [
        { q: 'Two bikes are sold for ₹48,000 each: one at 20% gain and one at 20% loss. Overall result?', choices: ["4% loss", "No profit, no loss", "2% loss", "4% gain"], ans: 0, explain: 'Equal SP with +r% and −r% always gives (r²/100)% loss = 4% loss.' },
        { q: 'A merchant buys 100 items at ₹50 each. He sells 60 at 20% profit and 40 at 10% loss. Overall profit %?', choices: ["6%", "12%", "8%", "10%"], ans: 2, explain: 'Total CP = 5,000. SP = 60×60 + 40×45 = 3,600 + 1,800 = 5,400 → 400/5,000 = 8%.' },
        { q: 'Successive discounts of 20%, 25%, and 10% equal what single discount?', choices: ["46%", "55%", "44%", "48%"], ans: 0, explain: 'Multiply the remaining price fractions instead of adding discounts: 0.80 × 0.75 × 0.90 = 0.54 (54% paid), so total discount = 100% − 54% = 46%.' },
        { q: 'By selling 33 metres of cloth, a shopkeeper gains the selling price of 11 metres. Profit %?', choices: ["33.33%", "66.67%", "50%", "25%"], ans: 2, explain: 'SP(33) − CP(33) = SP(11) ⇒ CP(33) = SP(22) → Profit = 11/22 = 50%.' },
        { q: 'A trader marks goods 40% above CP and gives 25% discount while using a 900g weight instead of 1kg. Net profit %?', choices: ["16.67%", "12.5%", "25%", "20%"], ans: 0, explain: 'Effective price factor = (1.40 × 0.75) / 0.90 = 1.05 / 0.90 = 7/6 → +1/6 = 16.67%.' }
      ]
    }
  },
  {
    id: 'interest',
    pillar: 'quant',
    skillId: 'math',
    title: 'Simple and compound interest',
    subtitle: "Flat yearly growth vs. interest on interest",
    readTime: '3 min',
    concept: [
      "Simple interest (SI) earns a fixed amount on the original principal each year: ₹1,000 at 10% pays ₹100 in Year 1, Year 2, and Year 3.",
      "Compound interest (CI) adds earned interest back into the balance, so Year 2 earns 10% on ₹1,100 (₹110) and grows faster over time."
    ],
    noteTitle: "Part-year time",
    keyIdea: "If time is given in months, divide by 12 to turn it into years before using P × R × T / 100.",
    trap: "Half-yearly compounding halves the annual rate and doubles the count of compounding periods.",
    formulas: [
      { name: 'Simple Interest', expr: 'SI = (P × R × T) / 100', note: 'Amount = P + SI.' },
      { name: 'Compound Amount', expr: 'A = P(1 + R/100)ᵀ', note: 'CI = A − P.' },
      { name: '2-Year CI − SI', expr: 'Diff₂ = P(R / 100)²', note: '3-Year Diff₃ = Diff₂ × (3 + R/100).' }
    ],
    examples: [
    {
        "q": "Find simple interest on ₹3600 at 7% for 18 months.",
        "steps": [
            "One year earns ₹252.",
            "Another half year adds ₹126."
        ],
        "ans": "₹378"
    },
    {
        "q": "₹800 earns 5% compounded yearly. What is the second year's interest?",
        "steps": [
            "First year: 5% of ₹800 = ₹40 interest, raising the balance to ₹840.",
            "Under compound interest, year 2 earns 5% on the updated ₹840 balance: 0.05 × ₹840 = ₹42."
        ],
        "ans": "₹42"
    },
    {
        "q": "What principal amounts to ₹650 in 3 years at 10% p.a. simple interest?",
        "steps": [
            "Three years add 3 × 10% = 30% interest, so the amount is 130% of P.",
            "Divide ₹650 by 1.30 to get P = ₹500."
        ],
        "ans": "₹500"
    }
],
    levels: {
      1: [
        { q: 'Simple interest on ₹4,000 at 6% p.a. for 2 years?', choices: ["₹480", "₹520", "₹460", "₹420"], ans: 0, explain: 'Use SI = (P × R × T) / 100: (4,000 × 6 × 2) / 100 = ₹480.' },
        { q: 'Compound interest on ₹2,000 at 10% p.a. for 2 years?', choices: ["₹400", "₹440", "₹410", "₹420"], ans: 3, explain: 'Amount after 2 years at 10% CI = 2,000 × 1.1² = ₹2,420. CI = 2,420 − 2,000 = ₹420.' },
        { q: 'At what simple interest rate does a sum double in 8 years?', choices: ["10%", "15%", "12.5%", "12%"], ans: 2, explain: 'Doubling earns 100% interest over 8 years, so annual SI rate = 100 / 8 = 12.5%.' },
        { q: 'Simple interest on ₹2,500 at 8% p.a. for 3 years?', choices: ["₹500", "₹600", "₹550", "₹650"], ans: 1, explain: 'SI = (P × R × T) / 100 = (2,500 × 8 × 3) / 100 = ₹600.' },
        { q: 'What amount does ₹1,000 become in 2 years at 10% p.a. simple interest?', choices: ["₹1,200", "₹1,250", "₹1,100", "₹1,210"], ans: 0, explain: '2 years SI at 10% = ₹200. Final amount = 1,000 + 200 = ₹1,200.' }
      ],
      2: [
        { q: 'Difference between CI and SI on ₹5,000 at 10% p.a. for 2 years?', choices: ["₹25", "₹75", "₹50", "₹100"], ans: 2, explain: '2-year CI − SI difference = P × (r/100)² = 5,000 × (10/100)² = ₹50.' },
        { q: '₹1,000 at 20% p.a. compounded half-yearly for 1 year becomes?', choices: ['₹1,200', '₹1,210', '₹1,220', '₹1,240'], ans: 1, explain: '10% per half-year for 2 periods: 1,000 × 1.1² = ₹1,210.' },
        { q: 'Compound interest turns ₹1 into ₹2 every 5 years. After how many years has it turned into ₹8?', choices: ["12 years", "15 years", "10 years", "20 years"], ans: 1, explain: '8 = 2³, meaning 3 doubling cycles of 5 years each → 3 × 5 = 15 years.' },
        { q: 'If CI − SI for 2 years at 5% p.a. is ₹15, find the principal.', choices: ["₹6,000", "₹4,000", "₹7,500", "₹5,000"], ans: 0, explain: 'P × (5/100)² = 15 ⇒ P / 400 = 15 ⇒ P = ₹6,000.' },
        { q: 'At simple interest a deposit is worth twice as much after 6 years. After how many years, from the start, is it worth three times as much?', choices: ["15 years", "9 years", "12 years", "18 years"], ans: 2, explain: 'Gain 100% takes 6 years; tripling needs 200% gain = 12 years.' }
      ],
      3: [
        { q: 'Difference between CI and SI on ₹10,000 at 10% p.a. for 3 years?', choices: ["₹320", "₹331", "₹300", "₹310"], ans: 3, explain: '3-year CI − SI = P(r/100)²(3 + r/100) = 10,000 × 0.01 × 3.1 = ₹310.' },
        { q: 'A sum grows to ₹4,840 in 2 years and ₹5,324 in 3 years at CI. Find the annual rate.', choices: ["8%", "12%", "10%", "12.5%"], ans: 2, explain: '1-year growth = (5,324 − 4,840)/4,840 = 484/4,840 = 10%.' },
        { q: 'Simple interest on a sum is 4/9 of the principal, and rate % equals number of years. Find the rate.', choices: ["6%", "6.67%", "8%", "5%"], ans: 1, explain: '(P × R × R)/100 = (4/9)P ⇒ R² = 400/9 ⇒ R = 20/3 = 6.67%.' },
        { q: 'Find CI on ₹16,000 at 20% p.a. for 9 months compounded quarterly.', choices: ["₹2,522", "₹2,720", "₹2,600", "₹2,400"], ans: 0, explain: 'Rate = 5% per quarter, 3 quarters: 16,000 × (1.05³ − 1) = 16,000 × 0.157625 = ₹2,522.' },
        { q: 'A loan of ₹2,100 is repaid in 2 equal annual instalments at 10% CI. Value of each instalment?', choices: ["₹1,150", "₹1,250", "₹1,200", "₹1,210"], ans: 3, explain: 'x/1.1 + x/1.21 = 2,100 ⇒ 2.1x/1.21 = 2,100 ⇒ x = ₹1,210.' }
      ]
    }
  },
  {
    id: 'ratios',
    pillar: 'quant',
    skillId: 'math',
    title: 'Ratio, proportion and partnership',
    subtitle: "Turn ratios into equal-sized parts",
    readTime: '2 min',
    concept: [
      "Treat a ratio like 4 : 7 as 4 equal boxes for A and 7 identical boxes for B.",
      "Once you know that B has 30 more than A, the 3 extra boxes equal 30, so each box holds 10 (giving A = 40 and B = 70)."
    ],
    noteTitle: "Joining two ratios",
    keyIdea: "To combine A:B = 2:3 and B:C = 4:5, scale both so the shared letter B matches (here B = 12, giving 8:12:15).",
    trap: "Scaling a ratio works by multiplication or division, never by adding a constant to both terms.",
    formulas: [
      { name: 'Splitting T in a : b', expr: 'Share₁ = T × a/(a+b)', note: 'Find 1 part = T / (a + b) first.' },
      { name: 'Proportion Rule', expr: 'a : b :: c : d  ⇒  a × d = b × c', note: 'Mean proportional of a, b is √(ab).' },
      { name: 'Partnership Profit', expr: 'P₁ : P₂ = (I₁ × T₁) : (I₂ × T₂)', note: 'If time is equal, P₁ : P₂ = I₁ : I₂.' }
    ],
    examples: [
    {
        "q": "Two shelves hold books in a 4:7 ratio. The larger has 18 more. How many are on the smaller shelf?",
        "steps": [
            "Three shares account for 18 books, so one share is 6.",
            "The smaller shelf holds four shares."
        ],
        "ans": "24 books"
    },
    {
        "q": "Share 117 tickets in the ratio 2:3:4. How many go to the middle group?",
        "steps": [
            "Nine shares account for all 117 tickets.",
            "Three shares equal 3 × 13."
        ],
        "ans": "39 tickets"
    },
    {
        "q": "If A : B = 2 : 3 and B : C = 4 : 5, what is A : B : C?",
        "steps": [
            "Match the shared term B using LCM(3, 4) = 12.",
            "Scale A : B to 8 : 12 and B : C to 12 : 15."
        ],
        "ans": "8 : 12 : 15"
    }
],
    levels: {
      1: [
        { q: 'Divide 420 in the ratio 3 : 4. Larger share?', choices: ["280", "180", "240", "210"], ans: 2, explain: 'Total parts = 3 + 4 = 7. Larger share (4 parts) = 420 × (4 / 7) = 240.' },
        { q: 'For every 3 red beads there are 4 blue, and for every 2 blue there are 5 green. What is red to green?', choices: ["3 : 10", "3 : 5", "2 : 5", "6 : 15"], ans: 0, explain: 'Scale B:C to 4:10 → A:B:C = 3:4:10 → A:C = 3 : 10.' },
        { q: 'Two numbers are in ratio 5 : 7 and differ by 18. Smaller number?', choices: ["35", "45", "63", "54"], ans: 1, explain: 'Difference is 7 − 5 = 2 parts = 18 ⇒ 1 part = 9. Smaller (5 parts) = 5 × 9 = 45.' },
        { q: 'If 6 : x :: 12 : 28, find x.', choices: ["18", "16", "12", "14"], ans: 3, explain: 'Product of means = product of extremes: 12x = 6 × 28 ⇒ x = 168 / 12 = 14.' },
        { q: 'A 30 L mix has milk and water in ratio 4 : 1. Litres of water?', choices: ["6 L", "8 L", "10 L", "5 L"], ans: 0, explain: 'Water is 1 out of 4 + 1 = 5 parts: 30 × (1 / 5) = 6 L.' }
      ],
      2: [
        { q: 'x sits between 9 and 25 so that 9 : x = x : 25. What is the positive value of x?', choices: ["12", "18", "17", "15"], ans: 3, explain: 'Mean proportional between a and b is √(ab) = √(9 × 25) = 3 × 5 = 15.' },
        { q: 'A puts ₹5,000 for 6 months and B puts ₹3,000 for 10 months. Profit ratio?', choices: ["2 : 1", "3 : 5", "1 : 1", "5 : 3"], ans: 2, explain: '5,000×6 = 30,000; 3,000×10 = 30,000 → 1 : 1.' },
        { q: 'A bag has ₹1, ₹2, and ₹5 coins in ratio 4 : 3 : 2 totaling ₹100. How many ₹5 coins?', choices: ["8", "10", "12", "6"], ans: 1, explain: '4 + 6 + 10 = ₹20 per unit; 100/20 = 5 units → 2 × 5 = 10 coins.' },
        { q: 'Two numbers are in ratio 3 : 5. Adding 9 to both makes the ratio 12 : 17. Smaller number?', choices: ["18", "15", "21", "12"], ans: 1, explain: '(3x + 9)/(5x + 9) = 12/17 ⇒ 51x + 153 = 60x + 108 ⇒ 9x = 45 ⇒ x = 5 → Smaller = 3 × 5 = 15.' },
        { q: 'A starts a business with ₹12,000; after 4 months B joins with ₹18,000. At year end, how is ₹4,000 profit split?', choices: ["₹2,400 and ₹1,600", "₹1,600 and ₹2,400", "₹2,500 and ₹1,500", "₹2,000 each"], ans: 3, explain: '12,000×12 = 144,000 and 18,000×8 = 144,000 → 1:1 → ₹2,000 each.' }
      ],
      3: [
        { q: 'Incomes of A and B are in ratio 3 : 2, expenses 5 : 3. Each saves ₹2,000. A’s income?', choices: ["₹12,000", "₹14,000", "₹10,000", "₹15,000"], ans: 0, explain: '(3x − 2000)/(2x − 2000) = 5/3 ⇒ 9x − 6000 = 10x − 10000 ⇒ x = 4000 → A = 3×4000 = ₹12,000.' },
        { q: 'If 1/A : 1/B : 1/C = 2 : 3 : 5, then what is A : B : C?', choices: ["15 : 10 : 6", "6 : 10 : 15", "10 : 15 : 6", "5 : 3 : 2"], ans: 0, explain: 'Take reciprocals 1/2 : 1/3 : 1/5 and multiply by LCM(2,3,5)=30 → 15 : 10 : 6.' },
        { q: 'A, B, C share ₹5,200 such that 2A = 3B = 4C. Find A’s share.', choices: ["₹1,600", "₹2,400", "₹2,600", "₹2,000"], ans: 1, explain: 'A:B:C = 1/2 : 1/3 : 1/4 = 6 : 4 : 3 (13 parts). A = 5,200 × 6/13 = ₹2,400.' },
        { q: 'Two liquids have densities of 1.9 and 0.9 g/mL. Assuming volumes add, what volume ratio of denser to lighter liquid gives 1.5 g/mL?', choices: ["2 : 3", "3 : 4", "3 : 2", "4 : 3"], ans: 2, explain: 'Mix 3 mL and 2 mL. Their mass is 5.7 + 1.8 = 7.5 g. The density is 7.5 / 5 = 1.5 g/mL.' },
        { q: 'A invests ₹10,000 for 12 months; B invests ₹20,000 for 6 months; C invests ₹15,000 for 8 months. C’s share of ₹9,000 profit?', choices: ["₹4,000", "₹3,500", "₹3,000", "₹2,500"], ans: 2, explain: 'Products: 120k : 120k : 120k = 1 : 1 : 1 → ₹3,000 each.' }
      ]
    }
  },
  {
    id: 'averages',
    pillar: 'quant',
    skillId: 'math',
    title: 'Averages and age problems',
    subtitle: "Multiply average by count to get the sum",
    readTime: '2 min',
    concept: [
      "Convert any average straight into a sum using Total = Average × Count: five numbers averaging 20 always sum to 100.",
      "With the total in hand, adding a newcomer or swapping one member becomes simple arithmetic."
    ],
    noteTitle: "Age gaps never change",
    keyIdea: "The age difference between two people stays the exact same forever, even as their age ratio changes over the years.",
    trap: "Find each group's sum before combining averages from groups of unequal size.",
    formulas: [
      { name: 'Sum & Midpoint', expr: 'Sum = Avg × Count  |  Spaced Avg = (First + Last)/2', note: 'Works for any arithmetic progression.' },
      { name: 'Replacement Shift', expr: 'New − Old = Count × (Δ Avg)', note: 'If avg of 8 rises by 2, new = old + 16.' },
      { name: 'Group Age Shift', expr: 'Future Sum = Present Sum + (n × years)', note: 'Subtract n × years when going back.' }
    ],
    examples: [
    {
        "q": "Seven deliveries average 26 minutes. An eighth takes 34. Find the new mean.",
        "steps": [
            "The first seven took 182 minutes altogether.",
            "216 minutes divided by eight gives 27."
        ],
        "ans": "27 minutes"
    },
    {
        "q": "Four sacks average 17 kg. One weighing 14 kg is removed. Find the remaining mean.",
        "steps": [
            "The original load weighed 68 kg.",
            "54 kg divided among three sacks gives 18."
        ],
        "ans": "18 kg"
    },
    {
        "q": "A car goes 60 km at 30 km/h and returns 60 km at 60 km/h. Find the average speed.",
        "steps": [
            "Total distance is 120 km; trip times are 2 h and 1 h (3 h total).",
            "Divide 120 km by 3 h to get 40 km/h — never average the two speeds directly."
        ],
        "ans": "40 km/h"
    }
],
    levels: {
      1: [
        { q: 'Average of 14, 18, 22, 26, and 30?', choices: ["20", "25", "22", "24"], ans: 2, explain: 'In an evenly spaced sequence (+4 each step), opposite pairs balance around the middle value: 22.' },
        { q: 'Average of 5 test scores is 72. Total score?', choices: ["360", "355", "370", "350"], ans: 0, explain: 'Reconstruct the sum by multiplying the average by the count: Total = 72 × 5 = 360.' },
        { q: 'Average age of 4 friends is 20. A 5th friend aged 30 joins. New average?', choices: ["25", "23", "21", "22"], ans: 3, explain: 'Sum of first 4 = 4 × 20 = 80. New average = (80 + 30) / 5 = 110 / 5 = 22.' },
        { q: 'What is the average of the first 5 multiples of 6?', choices: ["20", "15", "21", "18"], ans: 3, explain: 'First 5 multiples are 6, 12, 18, 24, 30; middle term of evenly spaced list = 18.' },
        { q: 'A is 24 and B is 16. What was their age difference 10 years ago?', choices: ["4", "8", "6", "10"], ans: 1, explain: 'Age difference stays 24 − 16 = 8 forever.' }
      ],
      2: [
        { q: 'Average of 6 numbers is 15. Replacing one with 27 raises the average to 17. Old number?', choices: ['13', '15', '17', '19'], ans: 1, explain: 'Total rises by 6 × (17 − 15) = 12, so old number = 27 − 12 = 15.' },
        { q: 'A batter averages 40 across 9 innings. Runs needed in 10th inning to raise average to 43?', choices: ["73", "60", "70", "65"], ans: 2, explain: 'Target 10-inning total = 43 × 10 = 430; current 9-inning total = 40 × 9 = 360. Runs needed = 430 − 360 = 70.' },
        { q: 'Father is 4 times as old as son today. In 6 years, he will be 3 times as old. Son’s present age?', choices: ["14", "12", "16", "10"], ans: 1, explain: 'Let son = x, father = 4x. In 6 years: 4x + 6 = 3(x + 6) ⇒ x = 12.' },
        { q: 'Average of 11 numbers is 50. Average of first 6 is 49 and last 6 is 52. Find the 6th number.', choices: ["52", "58", "56", "54"], ans: 2, explain: '6th number is counted twice: (6 × 49 + 6 × 52) − (11 × 50) = 606 − 550 = 56.' },
        { q: 'Average weight of 8 people increases by 2 kg when a 50 kg person is replaced. New weight?', choices: ["62 kg", "64 kg", "68 kg", "66 kg"], ans: 3, explain: 'Total weight increases by 8 × 2 = 16 kg, so new person = 50 + 16 = 66 kg.' }
      ],
      3: [
        { q: '3 years ago, the average age of a 5-member family was 17. A baby was born, and the average of all 6 today is still 17. Baby’s age?', choices: ["2 years", "1 year", "4 years", "3 years"], ans: 0, explain: '5 members today sum to 5×17 + 15 = 100. 6 members today sum to 6×17 = 102 → baby = 2 years.' },
        { q: 'Present ages of A and B are in ratio 4 : 5. After 8 years the ratio becomes 5 : 6. Find A’s present age.', choices: ["40", "24", "32", "28"], ans: 2, explain: 'Each increases by 1 part = 8 years → A = 4 × 8 = 32.' },
        { q: 'Average of 20 numbers is 0. At most how many of them can be strictly greater than zero?', choices: ["19", "20", "18", "10"], ans: 0, explain: '19 positive numbers (say +1 each) balanced by one −19 gives sum 0 → 19.' },
        { q: 'Average marks of 40 students is 65. Later one score of 48 was misread as 84. Correct average?', choices: ["64.1", "64.5", "63.9", "65.9"], ans: 0, explain: 'Excess = 84 − 48 = 36. Decrease per student = 36 / 40 = 0.9 → 65 − 0.9 = 64.1.' },
        { q: 'The average age of a husband and wife at marriage 5 years ago was 23. Today with a child, the average of all 3 is 20. Child’s age?', choices: ["3 years", "4 years", "5 years", "2 years"], ans: 1, explain: 'Couple today = 46 + 10 = 56. All 3 today = 60 → Child = 4 years.' }
      ]
    }
  },
  {
    id: 'tsd',
    pillar: 'quant',
    skillId: 'math',
    title: 'Time, speed, trains and boats',
    subtitle: "Distance = Speed × Time",
    readTime: '3 min',
    concept: [
      "Compute average speed by dividing Total Distance by Total Time rather than averaging two speeds directly.",
      "Keep units consistent: multiply km/h by 5/18 to get m/s, and multiply m/s by 18/5 to return to km/h."
    ],
    noteTitle: "Train crossing a platform",
    keyIdea: "A train finishes crossing a platform only when its last coach leaves, so total distance = Train length + Platform length.",
    trap: "Relative speed is the sum of speeds for opposite directions and the difference for the same direction.",
    formulas: [
      { name: 'Unit Conversion', expr: 'km/h × (5/18) = m/s', note: '54 km/h = 15 m/s; 72 km/h = 20 m/s.' },
      { name: 'Round-Trip Average Speed', expr: '2xy / (x + y)', note: 'Only when forward and return distances match.' },
      { name: 'Train Crossing', expr: 'Time = (L₁ + L₂) / Relative Speed', note: 'Pole has L₂ = 0.' },
      { name: 'Boats & Streams', expr: 'b = (D + U)/2,   s = (D − U)/2', note: 'D = downstream speed, U = upstream speed.' }
    ],
    examples: [
    {
        "q": "A courier rides 9 km in 30 minutes and 15 km in 50 minutes. Find the average speed.",
        "steps": [
            "Together the legs cover 24 km in 80 minutes.",
            "80 minutes is 4/3 hour, so divide 24 by 4/3."
        ],
        "ans": "18 km/h"
    },
    {
        "q": "Two walkers 19.5 km apart approach at 4 and 2.5 km/h. When do they meet?",
        "steps": [
            "Because they walk toward each other, add their speeds: the gap shrinks by 4 + 2.5 = 6.5 km every hour.",
            "Divide total distance by closing speed: 19.5 ÷ 6.5 = 3 hours."
        ],
        "ans": "3 hours"
    },
    {
        "q": "A 150 m train passes a pole in 10 s. How long does it take to cross a 300 m platform?",
        "steps": [
            "Train speed = 150 ÷ 10 = 15 m/s.",
            "To clear the platform it travels 150 + 300 = 450 m, taking 450 ÷ 15 = 30 s."
        ],
        "ans": "30 seconds"
    }
],
    levels: {
      1: [
        { q: 'Convert 54 km/h into m/s.', choices: ["18 m/s", "15 m/s", "20 m/s", "12 m/s"], ans: 1, explain: 'Multiply km/h by 5/18 to get m/s: 54 × (5/18) = 3 × 5 = 15 m/s.' },
        { q: 'A cyclist rides 90 km in 2.5 hours. Speed?', choices: ["32 km/h", "36 km/h", "34 km/h", "40 km/h"], ans: 1, explain: 'Speed = Distance / Time = 90 / 2.5 = 36 km/h.' },
        { q: 'A 150 m train travels at 15 m/s. Time to pass a pole?', choices: ["12 s", "15 s", "10 s", "8 s"], ans: 2, explain: 'Passing a pole covers train length 150 m: Time = 150 / 15 = 10 s.' },
        { q: 'A car runs at 60 km/h. How far does it go in 40 minutes?', choices: ['35 km', '40 km', '45 km', '50 km'], ans: 1, explain: '40 min = 40/60 hour = 2/3 hour. Distance = 60 × (2/3) = 40 km.' },
        { q: 'Still-water boat speed is 12 km/h and stream is 3 km/h. Downstream speed?', choices: ["15 km/h", "18 km/h", "9 km/h", "12 km/h"], ans: 0, explain: 'Downstream speed adds stream speed to boat speed: 12 + 3 = 15 km/h.' }
      ],
      2: [
        { q: 'Walk to a shop at 4 km/h and return at 6 km/h. Average speed?', choices: ["4.8 km/h", "4.5 km/h", "5.2 km/h", "5.0 km/h"], ans: 0, explain: 'Equal distances use harmonic mean 2ab / (a + b) = (2 × 4 × 6) / (4 + 6) = 4.8 km/h.' },
        { q: 'A 150 m train runs at 54 km/h. Time to cross a 300 m platform?', choices: ["25 s", "20 s", "30 s", "35 s"], ans: 2, explain: 'Speed = 54 × 5/18 = 15 m/s; total distance = 150 + 300 = 450 m → 450 / 15 = 30 s.' },
        { q: 'Two cars 260 km apart drive toward each other at 60 km/h and 70 km/h. When do they meet?', choices: ["2 hours", "3 hours", "2.5 hours", "1.5 hours"], ans: 0, explain: 'Opposite directions add speeds: 60 + 70 = 130 km/h → Time = 260 / 130 = 2 hours.' },
        { q: 'With the current a boat covers 16 km each hour. Against it, 10 km each hour. How fast would it go on a lake?', choices: ["3 km/h", "14 km/h", "12 km/h", "13 km/h"], ans: 3, explain: 'Still-water speed = (Downstream + Upstream) / 2 = (16 + 10) / 2 = 13 km/h.' },
        { q: 'Walking at 3/4 of usual speed, a person is 20 minutes late. Usual time?', choices: ["45 min", "80 min", "60 min", "75 min"], ans: 2, explain: 'Time ratio 4:3, difference 1 part = 20 min → usual = 3×20 = 60 min.' }
      ],
      3: [
        { q: 'Two trains 140 m and 160 m long run in opposite directions at 50 km/h and 58 km/h. Time to cross?', choices: ["10 s", "15 s", "8 s", "12 s"], ans: 0, explain: 'Total length = 300 m; relative speed = (50 + 58) × 5/18 = 30 m/s → Time = 300 / 30 = 10 s.' },
        { q: 'Excluding stoppages, a bus speed is 54 km/h; including stoppages, 45 km/h. How many minutes per hour does it stop?', choices: ["12 min", "9 min", "8 min", "10 min"], ans: 3, explain: '(54 − 45) / 54 × 60 = (9/54) × 60 = 10 minutes.' },
        { q: 'A thief is 200 m ahead of a policeman. Thief runs at 10 km/h and police at 12 km/h. Time to catch?', choices: ["5 min", "8 min", "6 min", "4 min"], ans: 2, explain: 'Relative speed = 2 km/h = 2000 m / 60 min = 100/3 m/min. Time = 200 / (100/3) = 6 min.' },
        { q: 'A boat takes 3 hours downstream and 5 hours upstream for the same 30 km trip. Stream speed?', choices: ["1.5 km/h", "3 km/h", "2.5 km/h", "2 km/h"], ans: 3, explain: 'D = 30/3 = 10, U = 30/5 = 6 → s = (10 − 6)/2 = 2 km/h.' },
        { q: 'When Anya finishes 100 m, Bela has run 90 m. When Bela finishes 100 m, Chitra has run 90 m. How far behind is Chitra when Anya finishes 100 m?', choices: ["20 m", "19 m", "18 m", "21 m"], ans: 1, explain: 'When A=100, B=90. B:C = 100:90 = 10:9, so when B=90, C=81. A beats C by 100 − 81 = 19 m.' }
      ]
    }
  },
  {
    id: 'time-work',
    pillar: 'quant',
    skillId: 'math',
    title: 'Time, work and pipes',
    subtitle: "Skip fractions using the LCM unit trick",
    readTime: '2 min',
    concept: [
      "Avoid adding fractions like 1/12 + 1/15 by picking a whole-number job size from the LCM of the days — for 12 days and 15 days, set the task to 60 bricks.",
      "A lays 5 bricks a day and B lays 4, so together they lay 9 a day and finish in 60 ÷ 9 days."
    ],
    noteTitle: "Pipes & leaks",
    keyIdea: "Treat a filling pipe as positive units/hour and a leaking drain pipe as negative units/hour, then add them.",
    trap: "Subtract work completed before a mid-job change when someone joins or leaves early.",
    formulas: [
      { name: 'LCM Unit Method', expr: 'Time = Total Units / Net Rate', note: 'Subtract drain rates from inlet rates.' },
      { name: 'Two-Worker Shortcut', expr: '(a × b) / (a + b)', note: 'Combined time for A (a days) and B (b days).' },
      { name: 'MDH Chain Rule', expr: '(M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂', note: 'Workers × Days × Hours per work unit stays fixed.' }
    ],
    examples: [
    {
        "q": "One pump fills a tank in 9 hours, another in 18. How long together?",
        "steps": [
            "Use 18 units for a full tank. The pumps add 2 and 1 per hour.",
            "18 units at 3 per hour take 6 hours."
        ],
        "ans": "6 hours"
    },
    {
        "q": "A printer runs at 14 pages per minute. A second joins at 9 after 3 minutes. When are 157 pages done?",
        "steps": [
            "The first 3 minutes produce 42 pages.",
            "The remaining 115 take 5 minutes at 23 per minute."
        ],
        "ans": "8 minutes"
    },
    {
        "q": "A finishes a job in 12 days and B in 18 days. After 4 days together, what fraction remains?",
        "steps": [
            "Combined rate is 1/12 + 1/18 = 5/36 of the job per day.",
            "In 4 days they complete 20/36 = 5/9, leaving 4/9."
        ],
        "ans": "4/9"
    }
],
    levels: {
      1: [
        { q: 'A paints a room in 10 hours and B in 15 hours. Together?', choices: ["8 hours", "7 hours", "6 hours", "5 hours"], ans: 2, explain: 'Take total work = LCM(10, 15) = 30 units. Rates: A = 3, B = 2 → 30 / (3 + 2) = 6 hours.' },
        { q: '8 workers build a wall in 12 days. How many days for 6 workers?', choices: ["15 days", "16 days", "18 days", "14 days"], ans: 1, explain: 'Total worker-days stay constant: (8 × 12) / 6 = 96 / 6 = 16 days.' },
        { q: 'A finishes a job in 20 days. After 5 days alone, what fraction remains?', choices: ["1/4", "2/3", "3/4", "1/2"], ans: 2, explain: 'Done in 5 days = 5/20 = 1/4 of work, so remaining = 1 − 1/4 = 3/4.' },
        { q: 'Pipe A fills a tank in 6 hours, drain B empties it in 12 hours. Both open?', choices: ["12 hours", "18 hours", "10 hours", "8 hours"], ans: 0, explain: 'Take capacity = 12 units: A fills +2/hr, B drains −1/hr → net +1/hr → 12 / 1 = 12 hours.' },
        { q: 'A does a job in 12 days and B in 12 days. Together?', choices: ["12 days", "4 days", "8 days", "6 days"], ans: 3, explain: 'Two equal workers double the rate, halving the time: 12 / 2 = 6 days.' }
      ],
      2: [
        { q: 'A works twice as fast as B. Together they finish in 8 days. A alone?', choices: ["10 days", "24 days", "16 days", "12 days"], ans: 3, explain: 'Rates 2+1=3/day × 8 = 24 units → A alone = 24/2 = 12 days.' },
        { q: 'A pipe fills a tank in 6 hours, but with a leak it takes 8 hours. Time for leak alone to empty it?', choices: ["30 hours", "20 hours", "24 hours", "16 hours"], ans: 2, explain: '24 units: pipe +4/hr, net +3/hr ⇒ leak −1/hr → 24 hours.' },
        { q: 'A takes 10 days, B takes 15 days. Both work 3 days, then A leaves. Total days?', choices: ["10.5 days", "11 days", "9 days", "12 days"], ans: 0, explain: '30 units: 3×5 = 15 done, B finishes 15 in 7.5d → 10.5 days.' },
        { q: 'A+B take 12 days, B+C take 15 days, C+A take 20 days. A, B, C together?', choices: ["10 days", "8 days", "12 days", "15 days"], ans: 0, explain: 'LCM=60: 2(A+B+C) = 5+4+3 = 12 → A+B+C = 6/day → 10 days.' },
        { q: '10 men working 6 hours/day finish in 12 days. How many days for 12 men working 5 hours/day?', choices: ["15 days", "14 days", "12 days", "10 days"], ans: 2, explain: 'Total man-hours stay equal (M₁H₁D₁ = M₂H₂D₂): (10 × 6 × 12) / (12 × 5) = 12 days.' }
      ],
      3: [
        { q: 'A (12d) and B (15d) work on alternate days starting with A. Days to finish?', choices: ["13 days", "14 days", "13.5 days", "13.25 days"], ans: 3, explain: 'LCM=60: A=5, B=4. 2-day cycle = 9 units. 6 cycles (12d) = 54 units. Day 13 A adds 5 (59). Day 14 B finishes 1/4 day → 13.25 days.' },
        { q: '3 men or 5 women finish a job in 12 days. How many days for 6 men and 5 women?', choices: ["8 days", "4 days", "6 days", "5 days"], ans: 1, explain: '3 men = 5 women ⇒ 6 men + 5 women = 15 women. 5 women take 12d → 15 take 12×5/15 = 4 days.' },
        { q: 'A is 40% more efficient than B. Together they finish in 10 days. How long would B take alone?', choices: ["24 days", "20 days", "28 days", "25 days"], ans: 0, explain: 'B=5u, A=7u → total 12u × 10 = 120u. B alone = 120/5 = 24 days.' },
        { q: 'Pipes A (12 min) and B (15 min) fill a tank, while C (10 min) empties it. All three open for 2 min, then C is closed. Total time to fill?', choices: ["9 min", "8 min", "10 min", "7 min"], ans: 1, explain: 'LCM=60: A=+5, B=+4, C=−6. First 2 min net +3/min = 6 units. Remaining 54 units filled by A+B (+9/min) in 6 min → Total = 2 + 6 = 8 min.' },
        { q: 'A (10 days) and B (15 days) undertake a job for ₹3,000. With C’s help they finish in 5 days. What is C’s share?', choices: ["₹600", "₹500", "₹750", "₹400"], ans: 1, explain: 'In 5 days: A does 5/10 = 1/2, B does 5/15 = 1/3 → C does 1 − 5/6 = 1/6 → ₹3,000 × 1/6 = ₹500.' }
      ]
    }
  },
  {
    id: 'mixtures',
    pillar: 'quant',
    skillId: 'math',
    title: 'Mixtures and alligation',
    subtitle: "Follow the pure ingredient, not just total litres",
    readTime: '3 min',
    concept: [
      "Adding pure water to a salt solution raises the total volume while the mass of salt stays fixed.",
      "When blending two prices such as ₹30/kg and ₹50/kg to reach ₹38/kg, cross-subtract with Alligation (50 − 38 = 12 and 38 − 30 = 8) for a 12 : 8 = 3 : 2 ratio."
    ],
    noteTitle: "Repeated remove & refill",
    keyIdea: "Each time you pour out a fraction (say 1/4) and refill with water, 3/4 of the original ingredient remains.",
    trap: "The target mean in Alligation must lie strictly between the cheaper and costlier values.",
    formulas: [
      { name: 'Alligation Ratio', expr: 'Q_cheap / Q_dear = (d − m) / (m − c)', note: 'Works for prices, % concentrations, speeds, or averages.' },
      { name: 'Repeated Replacement', expr: 'Final = Initial × (1 − x / V)ⁿ', note: 'x drawn & replaced with another liquid n times.' }
    ],
    examples: [
    {
        "q": "Add 7 L of water to 13 L of a 20% solution. Find the new concentration.",
        "steps": [
            "The mixture contains 2.6 L of solute.",
            "That amount in 20 L gives 2.6 ÷ 20."
        ],
        "ans": "13%"
    },
    {
        "q": "A 24 L vessel contains equal parts juice and water. Replace 6 L with water. How much juice remains?",
        "steps": [
            "The 6 L removed contains 3 L of juice.",
            "The refill adds water only. Subtract 3 from the initial 12."
        ],
        "ans": "9 L"
    },
    {
        "q": "In what ratio should 20% and 50% salt solutions be mixed to get a 30% solution?",
        "steps": [
            "Apply alligation: (50 − 30) : (30 − 20) = 20 : 10.",
            "Simplify the ratio to 2 : 1 (twice as much of the weaker solution)."
        ],
        "ans": "2 : 1"
    }
],
    levels: {
      1: [
        { q: '12 L of pure milk is mixed with 3 L of water. What % of the mixture is water?', choices: ["30%", "20%", "15%", "25%"], ans: 1, explain: 'Total mixture = 12 + 3 = 15 L; water % = (3 / 15) × 100 = 20%.' },
        { q: 'Mix 2 kg of ₹30/kg rice with 3 kg of ₹40/kg rice. Average price per kg?', choices: ["₹35", "₹34", "₹36", "₹37"], ans: 2, explain: 'Total cost = 2×30 + 3×40 = ₹180 for 5 kg → 180 / 5 = ₹36/kg.' },
        { q: 'A 40 L mix has milk and water in ratio 3 : 1. Litres of milk?', choices: ["28 L", "32 L", "25 L", "30 L"], ans: 3, explain: 'Milk takes 3 out of 3 + 1 = 4 parts: 40 × (3 / 4) = 30 L.' },
        { q: 'A 20 L drink is 25% juice by volume. How many litres of juice does it contain?', choices: ["6 L", "8 L", "5 L", "4 L"], ans: 2, explain: 'Juice volume = 25% of 20 L = (1/4) × 20 = 5 L.' },
        { q: 'Equal amounts of ₹40/kg and ₹60/kg wheat are mixed. Mean price?', choices: ["₹52", "₹50", "₹48", "₹55"], ans: 1, explain: 'For a 1 : 1 mix, average price is the midpoint: (40 + 60) / 2 = ₹50/kg.' }
      ],
      2: [
        { q: 'In what ratio must ₹30/kg tea and ₹50/kg tea mix to yield a ₹38/kg blend?', choices: ["3 : 2", "4 : 3", "2 : 3", "3 : 4"], ans: 0, explain: 'By alligation cross-rule: (50 − 38) : (38 − 30) = 12 : 8 = 3 : 2.' },
        { q: 'In what ratio must 15% and 40% sugar solutions mix to form a 25% solution?', choices: ["3 : 2", "3 : 5", "2 : 3", "5 : 3"], ans: 0, explain: '(40 − 25) : (25 − 15) = 15 : 10 = 3 : 2.' },
        { q: 'A 45 L milk-water mix has ratio 4 : 1. How much water must be added to make it 3 : 2?', choices: ['10 L', '12 L', '15 L', '18 L'], ans: 2, explain: 'Milk = 36 L, water = 9 L. 36/(9+w) = 3/2 ⇒ 9+w = 24 ⇒ w = 15 L.' },
        { q: 'Two alloys A and B have gold:copper in ratios 3:2 and 1:4. Mixed equally, new ratio?', choices: ["3 : 2", "2 : 3", "1 : 2", "4 : 5"], ans: 1, explain: 'Gold = 3/5 + 1/5 = 4/5; Copper = 2/5 + 4/5 = 6/5 → 4:6 = 2 : 3.' },
        { q: 'Milk at ₹60/L is mixed with free water to sell at ₹48/L at cost. Milk : water ratio?', choices: ["4 : 3", "3 : 1", "4 : 1", "5 : 1"], ans: 2, explain: 'By alligation with water cost ₹0: (48 − 0) : (60 − 48) = 48 : 12 = 4 : 1.' }
      ],
      3: [
        { q: 'From 40 L of pure milk, 4 L is drawn and replaced with water twice. Milk left?', choices: ['32 L', '32.4 L', '33.6 L', '34 L'], ans: 1, explain: 'Replacement formula V(1 − x/V)ⁿ: 40 × (1 − 4/40)² = 40 × 0.81 = 32.4 L.' },
        { q: 'A 60 L mix contains 20% water. How much pure water must be added to make water 40%?', choices: ["24 L", "15 L", "18 L", "20 L"], ans: 3, explain: 'Milk stays 48 L = 60% of new total ⇒ new total = 80 L ⇒ add 20 L.' },
        { q: 'Mixing ₹72/kg and ₹90/kg coffee sells at ₹96/kg for 20% profit. Mixing ratio?', choices: ["5 : 4", "3 : 4", "4 : 5", "4 : 3"], ans: 0, explain: 'Mean CP = 96/1.2 = ₹80. (90−80) : (80−72) = 10 : 8 = 5 : 4.' },
        { q: 'From 50 L pure wine, 10 L is replaced with water, done 3 times total. Wine left?', choices: ["27.2 L", "24.5 L", "28.8 L", "25.6 L"], ans: 3, explain: 'Each step keeps 40/50 = 4/5 of wine: 50 × (4/5)³ = 50 × 64/125 = 25.6 L.' },
        { q: 'A jar has milk and water in ratio 5 : 3. What fraction of mixture must be drawn and replaced with water to make it 1 : 1?', choices: ["1/5", "2/5", "1/8", "1/4"], ans: 0, explain: 'Milk drops from 5/8 to 1/2 (4/8). Fraction removed = (5/8 − 4/8) / (5/8) = 1/5.' }
      ]
    }
  },
  {
    id: 'algebra',
    pillar: 'quant',
    skillId: 'math',
    title: 'Algebra, equations and indices',
    subtitle: "Turn word sentences into simple x equations",
    readTime: '3 min',
    concept: [
      "Assign x to the unknown value and translate each phrase in order, turning '5 more than twice x' into 2x + 5.",
      "Substituting your solution back into the original wording catches sign flips right away."
    ],
    noteTitle: "Squaring creates two roots",
    keyIdea: "If x² = 36, then x can be either +6 or −6 — always check if negative answers make sense in the problem.",
    trap: "Discard any solution that makes a denominator zero.",
    formulas: [
      { name: 'Reciprocal Squares', expr: 'x + 1/x = k  ⇒  x² + 1/x² = k² − 2', note: 'For x − 1/x = k, use k² + 2.' },
      { name: 'Reciprocal Cubes', expr: 'x + 1/x = k  ⇒  x³ + 1/x³ = k³ − 3k', note: 'If x − 1/x = k, then x³ − 1/x³ = k³ + 3k.' },
      { name: 'Quadratic Roots', expr: 'α + β = −b/a,   αβ = c/a', note: 'For ax² + bx + c = 0 with a ≠ 0, α and β denote its two roots, counted with multiplicity.' }
    ],
    examples: [
    {
        "q": "A number tripled and reduced by 8 gives 43. Find the number.",
        "steps": [
            "Translate the sentence left to right: 3x − 8 = 43, then add 8 to both sides to isolate 3x.",
            "3x = 51, so divide by 3 to get x = 17 (check: 3×17 − 8 = 43)."
        ],
        "ans": "17"
    },
    {
        "q": "For x + y = 13 and xy = 30, find x² + y².",
        "steps": [
            "Expand (x + y)² to get x² + 2xy + y².",
            "Subtract 60 from 169."
        ],
        "ans": "109"
    },
    {
        "q": "If x + 1/x = 4, what is x² + 1/x²?",
        "steps": [
            "Square both sides: x² + 2 + 1/x² = 16.",
            "Subtract the cross term 2 to get 14."
        ],
        "ans": "14"
    }
],
    levels: {
      1: [
        { q: 'Solve: 3x + 7 = 22', choices: ["5", "3", "6", "4"], ans: 0, explain: 'Subtract 7 from both sides: 3x = 15, then divide by 3 ⇒ x = 5.' },
        { q: 'Evaluate: 2³ × 2⁴', choices: ["64", "256", "128", "96"], ans: 2, explain: 'Add exponents with the same base (aᵐ × aⁿ = a^(m+n)): 2^(3+4) = 2⁷ = 128.' },
        { q: 'If a = 5 and b = 3, find a² − b².', choices: ["18", "14", "12", "16"], ans: 3, explain: 'Difference of squares (a + b)(a − b): (5 + 3)(5 − 3) = 8 × 2 = 16.' },
        { q: 'Simplify: √144 + √81', choices: ["23", "21", "19", "25"], ans: 1, explain: 'Since 12² = 144 and 9² = 81: √144 + √81 = 12 + 9 = 21.' },
        { q: 'Sum of two consecutive integers is 37. Larger integer?', choices: ["17", "19", "18", "20"], ans: 1, explain: 'Let integers be n and n + 1: 2n + 1 = 37 ⇒ n = 18, so larger = 19.' }
      ],
      2: [
        { q: 'If x + 1/x = 5, find x² + 1/x².', choices: ["27", "21", "25", "23"], ans: 3, explain: 'Using x² + 1/x² = k² − 2 (with k = 5): 5² − 2 = 25 − 2 = 23.' },
        { q: 'What is the sum of the roots of x² − 7x + 12 = 0?', choices: ["7", "−7", "12", "−12"], ans: 0, explain: 'For ax² + bx + c = 0, sum of roots = −b/a = −(−7)/1 = 7.' },
        { q: 'Compare: x² − 5x + 6 = 0 and y² − 9y + 20 = 0.', choices: ["x = y", "x < y", "x > y", "No relation"], ans: 1, explain: 'Factor both: (x−2)(x−3)=0 gives x ∈ {2, 3}; (y−4)(y−5)=0 gives y ∈ {4, 5}, so x < y.' },
        { q: 'If 3^(x−1) = 81, find x.', choices: ["5", "6", "4", "3"], ans: 0, explain: 'Write 81 as 3⁴ so powers match: x − 1 = 4 ⇒ x = 5.' },
        { q: '2 pens and 3 pencils cost ₹46; 2 pens and 1 pencil cost ₹30. Cost of 1 pencil?', choices: ["₹10", "₹6", "₹7", "₹8"], ans: 3, explain: 'Subtract the second equation from the first: 2 pencils = 46 − 30 = ₹16 ⇒ 1 pencil = ₹8.' }
      ],
      3: [
        { q: 'If x + 1/x = 4, find x³ + 1/x³.', choices: ["48", "64", "52", "60"], ans: 2, explain: 'Using x³ + 1/x³ = k³ − 3k (with k = 4): 4³ − 3(4) = 64 − 12 = 52.' },
        { q: 'Compare: x² = 16 and y² − 9y + 20 = 0.', choices: ["x > y", "No relation", "x ≤ y", "x < y"], ans: 2, explain: 'x = −4, +4 and y = 4, 5. −4 < 4, 5 and +4 = 4, +4 < 5 ⇒ x ≤ y.' },
        { q: 'If a + b = 9 and ab = 14, find a² + b².', choices: ["55", "53", "51", "67"], ans: 1, explain: 'Use a² + b² = (a + b)² − 2ab = 9² − 2(14) = 81 − 28 = 53.' },
        { q: 'Evaluate (25)^(3/2).', choices: ["100", "625", "125", "75"], ans: 2, explain: 'Take the square root first (denominator 2), then cube: (√25)³ = 5³ = 125.' },
        { q: 'For what value of k do 2x + 3y = 7 and 4x + ky = 14 have infinitely many solutions?', choices: ["6", "4", "5", "9"], ans: 0, explain: 'Coincident lines match all ratios a₁/a₂ = b₁/b₂ = c₁/c₂: 2/4 = 3/k = 7/14 ⇒ k = 6.' }
      ]
    }
  },
  {
    id: 'probability',
    pillar: 'quant',
    skillId: 'math',
    title: 'Probability and permutations',
    subtitle: "Probability = Favourable ÷ Total outcomes",
    readTime: '3 min',
    concept: [
      "Every probability lies between 0 (impossible) and 1 (certain), counting individual items rather than just colours — a bag with 3 red balls and 1 green ball gives P(green) = 1/4.",
      "When drawing without replacement, update the remaining count on the second pick (only 3 balls stay in the bag)."
    ],
    noteTitle: "The 'At Least One' shortcut",
    keyIdea: "Instead of counting many winning cases, find the chance of NONE happening and subtract from 1: P(at least 1) = 1 − P(none).",
    trap: "Multiply probabilities for independent 'AND' events, and add probabilities for mutually exclusive 'OR' events.",
    formulas: [
      { name: 'Permutations & Combinations', expr: 'nPr = n!/(n−r)!  |  nCr = n!/(r!(n−r)!)', note: 'Quick pair count: nC2 = n(n − 1)/2.' },
      { name: 'Complement Rule', expr: 'P(at least 1) = 1 − P(none)', note: 'Standard 52-card deck: 4 suits × 13 ranks (26 red, 26 black).' }
    ],
    examples: [
    {
        "q": "Draw twice without replacement from 5 black and 3 white buttons. Chance both are white?",
        "steps": [
            "The first white has probability 3/8.",
            "Two whites remain among seven. Multiply 3/8 by 2/7."
        ],
        "ans": "3/28"
    },
    {
        "q": "Two fair coins are tossed. What is the chance of exactly one tail?",
        "steps": [
            "List HH, HT, TH, TT.",
            "Two of the four outcomes qualify."
        ],
        "ans": "1/2"
    },
    {
        "q": "Two fair dice are thrown. What is the probability that the sum is 9?",
        "steps": [
            "List the matching pairs: (3, 6), (4, 5), (5, 4), (6, 3) — 4 outcomes.",
            "Divide by 36 equally likely pairs: 4/36 = 1/9."
        ],
        "ans": "1/9"
    }
],
    levels: {
      1: [
        { q: 'A fair coin is tossed twice. Probability of at least one Head?', choices: ["1/4", "1", "3/4", "1/2"], ans: 2, explain: 'Complement of no Heads (TT, probability 1/4): 1 − P(TT) = 1 − 1/4 = 3/4.' },
        { q: 'A die is rolled once. Probability of an even prime number?', choices: ["2/3", "1/3", "1/6", "1/2"], ans: 2, explain: 'Among 1..6, 2 is the only even prime number, giving probability 1/6.' },
        { q: 'How many 3-letter codes can be formed from A, B, C, D without repetition?', choices: ["12", "16", "64", "24"], ans: 3, explain: 'Multiply available choices at each slot: 4 × 3 × 2 = 24.' },
        { q: 'From 5 players, how many 2-player teams can be chosen?', choices: ["15", "8", "20", "10"], ans: 3, explain: 'Order does not matter, so use combinations: ⁵C₂ = (5 × 4) / 2 = 10.' },
        { q: 'Bag has 3 red and 5 blue balls. Probability of drawing a red ball?', choices: ["5/8", "3/5", "3/8", "1/3"], ans: 2, explain: '3 red out of 3 + 5 = 8 total balls → 3/8.' }
      ],
      2: [
        { q: 'Two fair dice are rolled. Probability that the sum is 9?', choices: ["1/9", "5/36", "1/6", "1/12"], ans: 0, explain: 'Favorable pairs {(3,6), (4,5), (5,4), (6,3)} = 4 out of 36 outcomes = 4/36 = 1/9.' },
        { q: 'How many distinct arrangements can be made from the letters of "BOOK"?', choices: ['6', '12', '18', '24'], ans: 1, explain: '4 letters with two identical O’s: divide 4! by 2! = 24 / 2 = 12.' },
        { q: 'One card is drawn from a 52-card deck. Probability it is a King or a Heart?', choices: ["1/4", "17/52", "4/13", "19/52"], ans: 2, explain: '13 Hearts + 3 other Kings = 16 cards → 16/52 = 4/13.' },
        { q: 'In a room of 8 people, everyone shakes hands once with everyone else. Total handshakes?', choices: ['24', '28', '32', '56'], ans: 1, explain: 'Each pair of people shakes hands once: ⁸C₂ = (8 × 7) / 2 = 28.' },
        { q: 'A lock takes a 3-digit code. Each digit is from 1 to 5 and may be used again. How many codes are possible?', choices: ["125", "100", "60", "120"], ans: 0, explain: 'Each of the 3 places has 5 choices: 5 × 5 × 5 = 125.' }
      ],
      3: [
        { q: 'In how many ways can 5 boys and 3 girls sit in a row if all 3 girls stay together?', choices: ["4,320", "720", "1,440", "5,040"], ans: 0, explain: 'Treat the 3 girls as 1 block (6 items = 6! ways) × 3! arrangements inside = 720 × 6 = 4,320.' },
        { q: 'A committee of 3 is chosen from 4 men and 3 women. How many committees have at least 1 woman?', choices: ["25", "30", "34", "31"], ans: 3, explain: 'Subtract all-men teams from all combinations: ⁷C₃ − ⁴C₃ = 35 − 4 = 31.' },
        { q: 'Two dice are rolled. Probability that the product of faces is odd?', choices: ["1/4", "1/2", "1/3", "3/4"], ans: 0, explain: 'Both dice must be odd: (3/6) × (3/6) = 1/4.' },
        { q: 'A and B independently answer a yes/no question. A is correct 75% of the time and B 80%. What is the probability their answers differ?', choices: ["45%", "35%", "30%", "40%"], ans: 1, explain: '0.75×0.20 + 0.25×0.80 = 0.15 + 0.20 = 35%.' },
        { q: 'Tiles numbered 1 to 5 are used to build 3-digit numbers, one tile per place. How many of those numbers are even?', choices: ['12', '24', '36', '48'], ans: 1, explain: 'Units digit must be 2 or 4 (2 choices); remaining 2 digits = 4 × 3 = 12 → 24.' }
      ]
    }
  },
  {
    id: 'mensuration',
    pillar: 'quant',
    skillId: 'math',
    title: 'Mensuration (2D and 3D)',
    subtitle: "Perimeter (edge), Area (surface), Volume (space)",
    readTime: '3 min',
    concept: [
      "Choose the formula from what is being measured: fencing around a garden uses Perimeter (m), painting a wall uses Area (m²), and filling a tank uses Volume (m³).",
      "Convert mixed measurements like metres and centimetres into one shared unit before multiplying."
    ],
    noteTitle: "Scaling shapes",
    keyIdea: "If you double every side of a shape, its Area becomes 4× bigger (2²) and its Volume becomes 8× bigger (2³).",
    trap: "Halve any given diameter first so you don't plug d into a radius (r) formula.",
    refTable: {
      headers: ['Shape', 'CSA / Perimeter', 'Volume / Area'],
      rows: [
        ['Circle (r)', '2πr', 'πr²'],
        ['Cube (a)', 'TSA = 6a²', 'a³'],
        ['Cylinder (r, h)', 'CSA = 2πrh', 'πr²h'],
        ['Cone (r, h, l)', 'CSA = πrl', '(1/3)πr²h'],
        ['Sphere (r)', 'TSA = 4πr²', '(4/3)πr³']
      ]
    },
    formulas: [
      { name: 'Square Diagonal', expr: 'd = a√2,  Area = d² / 2', note: 'Useful when diagonal is given instead of side.' },
      { name: 'Equilateral Triangle', expr: 'Area = (√3 / 4) a²', note: 'Height = (√3 / 2) a.' },
      { name: 'Outer Path Area', expr: '(L + 2w)(B + 2w) − L×B', note: 'Uniform path of width w outside an L × B rectangle.' }
    ],
    examples: [
    {
        "q": "How much edging surrounds a 17 m by 6 m plot with a 2 m opening?",
        "steps": [
            "The full perimeter is twice 23 m.",
            "Leave out 2 m for the opening."
        ],
        "ans": "44 m"
    },
    {
        "q": "A box has internal dimensions 25 × 16 × 9 cm. What volume will it hold in litres?",
        "steps": [
            "Multiply the three dimensions to get 3600 cubic centimetres.",
            "Divide by 1000 to convert to litres."
        ],
        "ans": "3.6 L"
    },
    {
        "q": "If a circle’s radius is doubled, by what percentage does its area increase?",
        "steps": [
            "Area scales with the square of the radius: (2r)² = 4r², so area becomes 4×.",
            "Growth over the original 1× area is 3×, which is 300% (not 100%)."
        ],
        "ans": "300%"
    }
],
    levels: {
      1: [
        { q: 'Find the perimeter of a square of side 12 cm.', choices: ["48 cm", "36 cm", "144 cm", "44 cm"], ans: 0, explain: 'Perimeter of a square = 4 × side = 4 × 12 = 48 cm.' },
        { q: 'Area of a rectangle 15 m long and 8 m wide?', choices: ["46 m²", "120 m²", "140 m²", "100 m²"], ans: 1, explain: 'Rectangle area = length × breadth = 15 × 8 = 120 m².' },
        { q: 'Area of a circle with radius 7 cm (use π = 22/7)?', choices: ["154 cm²", "132 cm²", "308 cm²", "44 cm²"], ans: 0, explain: 'Circle area = πr² = (22/7) × 7 × 7 = 154 cm².' },
        { q: 'Volume of a cube with edge 5 cm?', choices: ["75 cm³", "25 cm³", "150 cm³", "125 cm³"], ans: 3, explain: 'Multiply length × width × height, which are all 5 cm in a cube: Volume = 5³ = 5 × 5 × 5 = 125 cm³.' },
        { q: 'Area of a triangle with base 10 cm and height 6 cm?', choices: ["120 cm²", "16 cm²", "60 cm²", "30 cm²"], ans: 3, explain: 'Triangle area = (1/2) × base × height = (1/2) × 10 × 6 = 30 cm².' }
      ],
      2: [
        { q: 'A rectangle has area 168 cm² and breadth 12 cm. Find its perimeter.', choices: ["52 cm", "60 cm", "48 cm", "56 cm"], ans: 0, explain: 'Length = 168/12 = 14 cm. Perimeter = 2(14 + 12) = 52 cm.' },
        { q: 'A pipe-shaped candle is 10 cm tall with a radius of 7 cm. How much wax does it contain? (π = 22/7)', choices: ['770 cm³', '1,100 cm³', '1,540 cm³', '2,200 cm³'], ans: 2, explain: 'Cylinder volume = πr²h = (22/7) × 7² × 10 = 154 × 10 = 1,540 cm³.' },
        { q: 'Total surface area of a cube is 216 cm². What is its volume?', choices: ['125 cm³', '196 cm³', '216 cm³', '256 cm³'], ans: 2, explain: '6a² = 216 ⇒ a² = 36 ⇒ a = 6 → Volume = 6³ = 216 cm³.' },
        { q: 'Diagonal of a square is 10√2 cm. Find its area.', choices: ['50 cm²', '100 cm²', '141 cm²', '200 cm²'], ans: 1, explain: 'Area = d² / 2 = (10√2)² / 2 = 200 / 2 = 100 cm².' },
        { q: 'A paper cup is shaped like a cone, 12 cm deep with a 7 cm radius at the top. How much water fills it? (π = 22/7)', choices: ["462 cm³", "308 cm³", "616 cm³", "1,848 cm³"], ans: 2, explain: 'Cone volume = (1/3)πr²h = (1/3) × (22/7) × 49 × 12 = 616 cm³.' }
      ],
      3: [
        { q: 'If the radius of a circle doubles, by what percentage does its area increase?', choices: ["200%", "400%", "300%", "100%"], ans: 2, explain: 'Area becomes 2² = 4 times (400% of old), so the increase is 300%.' },
        { q: 'A metal sphere of radius 3 cm is melted into small spheres of radius 1 cm. How many small spheres?', choices: ["18", "9", "36", "27"], ans: 3, explain: 'Sphere volume scales with r³, so count = R³ / r³ = (3 / 1)³ = 27.' },
        { q: 'A 10 m × 8 m garden has a 2 m wide path all around outside it. Area of the path?', choices: ["88 m²", "96 m²", "80 m²", "72 m²"], ans: 0, explain: '(14 × 12) − (10 × 8) = 168 − 80 = 88 m².' },
        { q: 'Curved surface area of a cylinder is 440 cm² and height is 10 cm (π = 22/7). Radius?', choices: ["14 cm", "7 cm", "10.5 cm", "3.5 cm"], ans: 1, explain: 'Curved surface area = 2πrh: 2 × (22/7) × r × 10 = 440 ⇒ r = 7 cm.' },
        { q: 'All three sides of a tile measure 6 cm. What area does the tile cover?', choices: ["12√3 cm²", "9√3 cm²", "18√3 cm²", "6√3 cm²"], ans: 1, explain: 'Equilateral area = (√3 / 4) × side² = (√3 / 4) × 36 = 9√3 cm².' }
      ]
    }
  },
  {
    id: 'geometry',
    pillar: 'quant',
    skillId: 'math',
    title: 'Geometry basics',
    subtitle: "Angles on lines, triangles, and circles",
    readTime: '3 min',
    concept: [
      "Most angle questions rely on three sums: 180° along a straight line, 180° inside a triangle, and 360° around a point.",
      "When a transversal cuts two parallel lines, matching Z-angles and F-angles are equal, letting you carry known angles across the figure."
    ],
    noteTitle: "Exterior angle shortcut",
    keyIdea: "Extending one side of a triangle creates an outside angle equal to the sum of the two opposite inside angles.",
    trap: "Rely on stated values and angle rules rather than how a sketch looks, keeping in mind that the longest side always faces the largest angle.",
    formulas: [
      { name: 'Polygon Interior Sum', expr: '(n − 2) × 180°', note: 'Each regular interior angle = (n−2)×180 / n.' },
      { name: 'Polygon Diagonals', expr: 'n(n − 3) / 2', note: 'Octagon (n=8) has 8 × 5 / 2 = 20 diagonals.' },
      { name: 'Intersecting Chords', expr: 'AP × PB = CP × PD', note: 'Use when chords AB and CD meet at P inside the circle. Each product uses the two segments of one chord.' }
    ],
    examples: [
    {
        "q": "An exterior angle is 127°. One distant interior angle is 54°. Find the other.",
        "steps": [
            "An exterior angle equals the sum of the two opposite interior angles, so those two angles add to 127°.",
            "Subtract the known interior angle: 127° − 54° = 73°."
        ],
        "ans": "73°"
    },
    {
        "q": "An isosceles triangle has a 46° angle between its equal sides. Find a base angle.",
        "steps": [
            "Interior angles sum to 180°, so the two equal base angles share 180° − 46° = 134°.",
            "Divide equally by 2: 134° ÷ 2 = 67°."
        ],
        "ans": "67°"
    },
    {
        "q": "Each interior angle of a regular polygon is 135°. How many sides does it have?",
        "steps": [
            "Its exterior angle is 180° − 135° = 45°.",
            "Exterior angles always sum to 360°, so 360° ÷ 45° = 8 sides."
        ],
        "ans": "8 sides"
    }
],
    levels: {
      1: [
        { q: 'Two angles of a triangle are 55° and 65°. Third angle?', choices: ['50°', '60°', '65°', '70°'], ans: 1, explain: 'Triangle angles sum to 180°: 180° − (55° + 65°) = 60°.' },
        { q: 'What is the complement of 38°?', choices: ["62°", "42°", "52°", "142°"], ans: 2, explain: 'Complementary angles sum to 90°: 90 − 38 = 52°.' },
        { q: 'What is the supplement of 115°?', choices: ["55°", "65°", "85°", "75°"], ans: 1, explain: 'Supplementary angles sum to 180°: 180 − 115 = 65°.' },
        { q: 'Sum of interior angles of a pentagon (5 sides)?', choices: ["360°", "540°", "720°", "450°"], ans: 1, explain: 'Polygon angle sum = (n − 2) × 180° = (5 − 2) × 180° = 540°.' },
        { q: 'A right triangle has legs 6 cm and 8 cm. Length of hypotenuse?', choices: ["10 cm", "14 cm", "12 cm", "9 cm"], ans: 0, explain: 'By Pythagoras theorem: √(6² + 8²) = √(36 + 64) = √100 = 10 cm.' }
      ],
      2: [
        { q: 'An exterior angle of a triangle is 110° and one interior opposite angle is 45°. Other opposite interior angle?', choices: ["55°", "70°", "75°", "65°"], ans: 3, explain: 'Exterior angle equals the sum of two opposite interior angles: 110° − 45° = 65°.' },
        { q: 'Two parallel lines cut by a transversal form co-interior angles 2x and 3x. Find x.', choices: ["36°", "60°", "45°", "30°"], ans: 0, explain: 'Co-interior angles sum to 180°: 5x = 180° ⇒ x = 36°.' },
        { q: 'What is each interior angle of a regular hexagon (6 sides)?', choices: ["135°", "108°", "144°", "120°"], ans: 3, explain: 'Each regular interior angle = (n − 2) × 180° / n = (4 × 180°) / 6 = 120°.' },
        { q: 'A circle has radius 5 cm. A chord is 3 cm from the center. Length of the chord?', choices: ["4 cm", "6 cm", "10 cm", "8 cm"], ans: 3, explain: 'Half-chord = √(25 − 9) = 4 → full chord = 8 cm.' },
        { q: 'Tangent PT touches a circle of radius 5 cm at T. Center O is 13 cm from P. Length of PT?', choices: ["14 cm", "12 cm", "8 cm", "10 cm"], ans: 1, explain: '∠OTP = 90°, so PT = √(13² − 5²) = 12 cm.' }
      ],
      3: [
        { q: 'Two similar triangles have sides in ratio 3 : 5. Ratio of their areas?', choices: ['3 : 5', '6 : 10', '9 : 25', '27 : 125'], ans: 2, explain: 'Area ratio = (side ratio)² = 3² : 5² = 9 : 25.' },
        { q: 'In ΔABC, ∠A = 70°. Internal bisectors of ∠B and ∠C meet at I. Find ∠BIC.', choices: ["125°", "140°", "110°", "120°"], ans: 0, explain: 'Incenter angle identity ∠BIC = 90° + ∠A/2 = 90° + 70°/2 = 125°.' },
        { q: 'Chords AB and CD intersect inside a circle at P. AP = 4, PB = 9, CP = 6. Find PD.', choices: ["5", "4", "6", "8"], ans: 2, explain: 'Intersecting chord theorem (AP × PB = CP × PD): 4 × 9 = 6 × PD ⇒ PD = 6.' },
        { q: 'How many diagonals does an octagon (8 sides) have?', choices: ["20", "24", "28", "16"], ans: 0, explain: 'Number of diagonals = n(n − 3)/2 = 8 × (8 − 3) / 2 = 20.' },
        { q: 'A chord subtends 100° at the center of a circle. Angle subtended on the major arc?', choices: ["80°", "100°", "50°", "40°"], ans: 2, explain: 'Inscribed angle = half central angle = 100° / 2 = 50°.' }
      ]
    }
  }
];
