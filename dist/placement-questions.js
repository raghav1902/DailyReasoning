// Curated, verified Placement Prep question banks for company-tagged mock sets.
// Each item: { id, company, topic, q, choices: [4 distinct], ans: 0..3, explain }

export const PLACEMENT_QUESTIONS = {
  'tcs-nqt-sample': [
    {
      id: 'tcs-s-01',
      company: 'TCS NQT',
      topic: 'Percentages',
      q: 'A candidate scored 30% in an exam and failed by 25 marks. Another candidate scored 42% and got 35 marks more than the passing marks. What are the maximum marks?',
      choices: ['550', '600', '450', '500'],
      ans: 3,
      explain: 'Difference in percentage = 42% − 30% = 12%. Difference in marks = 35 − (−25) = 60 marks. So 12% of Max = 60, which gives Max = (60 × 100) / 12 = 500.'
    },
    {
      id: 'tcs-s-02',
      company: 'TCS NQT',
      topic: 'Ratios & Proportions',
      q: 'The ratio of monthly incomes of A and B is 5 : 4 and their expenditures are in the ratio 3 : 2. If each saves ₹4,000 per month, find A’s monthly income.',
      choices: ['₹12,000', '₹10,000', '₹15,000', '₹8,000'],
      ans: 1,
      explain: 'Let incomes be 5x and 4x, and expenditures be 3y and 2y. Notice 5x − 3y = 4000 and 4x − 2y = 4000. Subtracting gives x − y = 0, so x = y. Then 2x = 4000 ⇒ x = 2000. A’s income = 5 × 2000 = ₹10,000.'
    },
    {
      id: 'tcs-s-03',
      company: 'TCS NQT',
      topic: 'Number Series',
      q: 'Find the next number in the series: 7, 15, 32, 67, 138, ?',
      choices: ['279', '283', '281', '276'],
      ans: 2,
      explain: 'Each term follows (previous × 2) + n where n = 1, 2, 3, 4, 5: 7×2+1 = 15, 15×2+2 = 32, 32×2+3 = 67, 67×2+4 = 138. Next: 138×2+5 = 281.'
    },
    {
      id: 'tcs-s-04',
      company: 'TCS NQT',
      topic: 'Syllogisms',
      q: 'Statements: All servers are nodes. Some nodes are gateways. Conclusions: (I) Some servers are gateways. (II) Some gateways are nodes.',
      choices: ['Both I and II follow', 'Only I follows', 'Only II follows', 'Neither I nor II follows'],
      ans: 2,
      explain: 'From "Some nodes are gateways", its converse "Some gateways are nodes" (II) always follows. Servers lie inside nodes, which does not force any overlap between servers and gateways, so (I) does not follow.'
    },
    {
      id: 'tcs-s-05',
      company: 'TCS NQT',
      topic: 'Percentages',
      q: 'If the price of petrol rises by 25%, by what percentage must a motorist reduce consumption so that total expenditure remains unchanged?',
      choices: ['15%', '20%', '25%', '22.5%'],
      ans: 1,
      explain: 'Required reduction = [r / (100 + r)] × 100% = (25 / 125) × 100% = 20%.'
    },
    {
      id: 'tcs-s-06',
      company: 'TCS NQT',
      topic: 'Ratios & Proportions',
      q: 'A 60-litre mixture contains milk and water in the ratio 2 : 1. How many litres of water must be added to make the ratio 1 : 2?',
      choices: ['30 litres', '75 litres', '45 litres', '60 litres'],
      ans: 3,
      explain: 'Initially, milk = 40 L and water = 20 L. To make milk : water = 1 : 2 with milk unchanged at 40 L, total water must be 80 L. Water to add = 80 − 20 = 60 litres.'
    },
    {
      id: 'tcs-s-07',
      company: 'TCS NQT',
      topic: 'Number Series',
      q: 'Find the missing term in the series: 3, 12, 27, 48, 75, ?, 147',
      choices: ['104', '108', '96', '112'],
      ans: 1,
      explain: 'Terms are 3×1², 3×2², 3×3², 3×4², 3×5², 3×6², 3×7². The missing 6th term is 3 × 36 = 108.'
    },
    {
      id: 'tcs-s-08',
      company: 'TCS NQT',
      topic: 'Syllogisms',
      q: 'Statements: No router is a switch. All switches are hubs. Conclusions: (I) No router is a hub. (II) Some hubs are not routers.',
      choices: ['Only I follows', 'Neither I nor II follows', 'Only II follows', 'Both I and II follow'],
      ans: 2,
      explain: 'All switches are hubs and no switch is a router, so the hubs that are switches cannot be routers; thus "Some hubs are not routers" (II) follows. Other hubs could still be routers, so (I) does not follow.'
    },
    {
      id: 'tcs-s-09',
      company: 'TCS NQT',
      topic: 'Percentages',
      q: 'A town’s population increases by 10% in the first year and decreases by 10% in the second year. If the population at the end of two years is 99,000, what was the initial population?',
      choices: ['1,00,000', '99,000', '1,01,000', '98,000'],
      ans: 0,
      explain: 'Net multiplier = 1.10 × 0.90 = 0.99. Initial population = 99,000 / 0.99 = 1,00,000.'
    },
    {
      id: 'tcs-s-10',
      company: 'TCS NQT',
      topic: 'Ratios & Proportions',
      q: 'Three partners A, B, and C invest ₹12,000, ₹15,000, and ₹18,000 respectively for a year. Out of a total profit of ₹9,000, what is B’s share?',
      choices: ['₹3,000', '₹3,600', '₹2,400', '₹4,000'],
      ans: 0,
      explain: 'Investment ratio = 12 : 15 : 18 = 4 : 5 : 6 (sum = 15 parts). B’s share = (5 / 15) × 9,000 = ₹3,000.'
    }
  ],
  'tcs-nqt-mock-1': [
    {
      id: 'tcs-m1-01',
      company: 'TCS NQT',
      topic: 'Quantitative Aptitude',
      q: 'Two trains 140 m and 160 m long run on parallel tracks in opposite directions at 54 km/h and 36 km/h. How long will they take to cross each other completely?',
      choices: ['14 s', '15 s', '10 s', '12 s'],
      ans: 3,
      explain: 'Relative speed = 54 + 36 = 90 km/h = 90 × (5/18) = 25 m/s. Total distance = 140 + 160 = 300 m. Time = 300 / 25 = 12 s.'
    },
    {
      id: 'tcs-m1-02',
      company: 'TCS NQT',
      topic: 'Quantitative Aptitude',
      q: 'A sum of money doubles itself in 8 years at simple interest. In how many years will it become 4 times itself at the same rate?',
      choices: ['24 years', '16 years', '20 years', '32 years'],
      ans: 0,
      explain: 'To double, interest earned equals principal P in 8 years (rate = 12.5% p.a.). To become 4P, interest needed is 3P, which takes 3 × 8 = 24 years.'
    },
    {
      id: 'tcs-m1-03',
      company: 'TCS NQT',
      topic: 'Quantitative Aptitude',
      q: 'A trader marks an item 40% above cost price and allows a 20% discount. What is his net profit percentage?',
      choices: ['16%', '10%', '12%', '20%'],
      ans: 2,
      explain: 'Let CP = 100. MP = 140. SP = 140 × 0.80 = 112. Profit = 112 − 100 = 12%.'
    },
    {
      id: 'tcs-m1-04',
      company: 'TCS NQT',
      topic: 'Quantitative Aptitude',
      q: 'Pipe A can fill a tank in 12 hours and Pipe B in 18 hours. Both are opened together, and after 4 hours Pipe A is closed. How many more hours will Pipe B take to fill the remaining tank?',
      choices: ['7 hours', '6 hours', '9 hours', '8 hours'],
      ans: 3,
      explain: 'Let capacity = LCM(12, 18) = 36 units. Rates: A = 3 u/h, B = 2 u/h. In 4 hours together: 4 × (3 + 2) = 20 units filled. Remaining = 16 units. B alone takes 16 / 2 = 8 hours.'
    },
    {
      id: 'tcs-m1-05',
      company: 'TCS NQT',
      topic: 'Quantitative Aptitude',
      q: 'Find the remainder when 7^101 is divided by 6.',
      choices: ['5', '4', '1', '2'],
      ans: 2,
      explain: 'Since 7 ≡ 1 (mod 6), 7^101 ≡ 1^101 ≡ 1 (mod 6). The remainder is 1.'
    },
    {
      id: 'tcs-m1-06',
      company: 'TCS NQT',
      topic: 'Logical Reasoning',
      q: 'Pointing to a photograph, Riya said, "He is the only son of my grandfather’s only son." How is the person in the photograph related to Riya?',
      choices: ['Father', 'Brother', 'Uncle', 'Cousin'],
      ans: 1,
      explain: 'Riya’s grandfather’s only son is Riya’s father. The only son of Riya’s father is Riya’s brother.'
    },
    {
      id: 'tcs-m1-07',
      company: 'TCS NQT',
      topic: 'Logical Reasoning',
      q: 'In a certain code, SYSTEM is written as SYSMET and NEARER is written as AENRER. How is FRACTION written in that code?',
      choices: ['ARFCNOIT', 'CARFTION', 'NOITCARF', 'CARFNOIT'],
      ans: 3,
      explain: 'Each word is split into two equal halves and each half is reversed: FRAC | TION → CARF | NOIT → CARFNOIT.'
    },
    {
      id: 'tcs-m1-08',
      company: 'TCS NQT',
      topic: 'Logical Reasoning',
      q: 'Arjun walks 10 m North, turns right and walks 15 m, then turns right and walks 10 m, and finally turns left and walks 5 m. How far and in which direction is he from the start?',
      choices: ['20 m East', '10 m North', '20 m West', '15 m East'],
      ans: 0,
      explain: 'North 10 m and South 10 m cancel out vertically. Horizontally he moves 15 m East + 5 m East = 20 m East.'
    },
    {
      id: 'tcs-m1-09',
      company: 'TCS NQT',
      topic: 'Logical Reasoning',
      q: 'Find the odd one out among the following number pairs: 16–64, 25–125, 36–216, 49–294.',
      choices: ['16–64', '25–125', '36–216', '49–294'],
      ans: 3,
      explain: 'Each pair follows n² – n³: 4²–4³ = 16–64, 5²–5³ = 25–125, 6²–6³ = 36–216. For 7, 7³ = 343, not 294.'
    },
    {
      id: 'tcs-m1-10',
      company: 'TCS NQT',
      topic: 'Verbal Ability',
      q: 'Choose the word closest in meaning to "MITIGATE":',
      choices: ['Aggravate', 'Alleviate', 'Proliferate', 'Instigate'],
      ans: 1,
      explain: '"Mitigate" means to make less severe or painful. "Alleviate" is the closest synonym; the others mean worsen, provoke, or multiply.'
    },
    {
      id: 'tcs-m1-11',
      company: 'TCS NQT',
      topic: 'Verbal Ability',
      q: 'Identify the grammatically correct sentence:',
      choices: ['Neither of the two proposals is ready for review.', 'Neither of the two proposal is ready for review.', 'Neither of the two proposals are ready for review.', 'Neither of the two proposals were ready for review.'],
      ans: 0,
      explain: '"Neither of + plural noun" takes a singular verb ("is").'
    },
    {
      id: 'tcs-m1-12',
      company: 'TCS NQT',
      topic: 'Verbal Ability',
      q: 'Select the best option to complete the sentence: "Although the API documentation was ___, the onboarding team still needed two walkthroughs."',
      choices: ['outdated', 'fragmented', 'comprehensive', 'ambiguous'],
      ans: 2,
      explain: '"Although" signals contrast with needing two walkthroughs, so the documentation must have been thorough ("comprehensive").'
    },
    {
      id: 'tcs-m1-13',
      company: 'TCS NQT',
      topic: 'Data Interpretation',
      q: 'A firm’s quarterly revenues (in ₹ lakh) were Q1: 40, Q2: 50, Q3: 45, Q4: 65. What is the percentage increase from Q1 to Q4?',
      choices: ['50%', '62.5%', '55%', '65%'],
      ans: 1,
      explain: 'Increase = 65 − 40 = 25. Percentage increase = (25 / 40) × 100% = 62.5%.'
    },
    {
      id: 'tcs-m1-14',
      company: 'TCS NQT',
      topic: 'Data Interpretation',
      q: 'Using the same quarterly revenues (Q1: 40, Q2: 50, Q3: 45, Q4: 65 ₹ lakh), what share of annual revenue came from Q2?',
      choices: ['27.5%', '25%', '20%', '22.5%'],
      ans: 1,
      explain: 'Annual total = 40 + 50 + 45 + 65 = 200. Q2 share = (50 / 200) × 100% = 25%.'
    },
    {
      id: 'tcs-m1-15',
      company: 'TCS NQT',
      topic: 'Data Interpretation',
      q: 'In a campus drive, 120 students applied: 45% cleared Aptitude, and 2/3 of those who cleared Aptitude also cleared the Technical round. How many cleared the Technical round?',
      choices: ['44', '40', '36', '32'],
      ans: 2,
      explain: 'Cleared Aptitude = 45% of 120 = 54. Cleared Technical = (2/3) × 54 = 36.'
    }
  ],
  'infosys-sp-mock-1': [
    {
      id: 'inf-m1-01',
      company: 'Infosys SP',
      topic: 'Cryptarithmetic & Puzzles',
      q: 'In the addition SEND + MORE = MONEY (distinct digits for distinct letters, M ≠ 0), what is the value of M + O?',
      choices: ['3', '2', '4', '1'],
      ans: 3,
      explain: 'In the unique solution 9567 + 1085 = 10652, M = 1 (carry into ten-thousands) and O = 0. Therefore M + O = 1 + 0 = 1.'
    },
    {
      id: 'inf-m1-02',
      company: 'Infosys SP',
      topic: 'Cryptarithmetic & Puzzles',
      q: 'If TWO + TWO = FOUR with distinct digits for distinct letters (T ≠ 0, F ≠ 0) and O = 4, what is the maximum possible value of F?',
      choices: ['1', '3', '2', '4'],
      ans: 0,
      explain: 'The sum of two 3-digit numbers is at most 999 + 999 = 1998, so the leading thousands digit F of the 4-digit result must be 1.'
    },
    {
      id: 'inf-m1-03',
      company: 'Infosys SP',
      topic: 'Cryptarithmetic & Puzzles',
      q: 'Five friends P, Q, R, S, T sit in a row facing North. Q sits next to P and R. S sits at the extreme right. T sits immediately to the left of S. Who sits at the extreme left?',
      choices: ['P', 'Q', 'R', 'Cannot be determined'],
      ans: 3,
      explain: 'T and S occupy positions 4 and 5 (_ _ _ T S). Q is between P and R in positions 1–3, which allows either P Q R T S or R Q P T S. So the extreme left cannot be uniquely determined.'
    },
    {
      id: 'inf-m1-04',
      company: 'Infosys SP',
      topic: 'Cryptarithmetic & Puzzles',
      q: 'A 3×3×3 cube is painted blue on all six faces and cut into 27 unit cubes. How many unit cubes have exactly two faces painted?',
      choices: ['16', '8', '12', '6'],
      ans: 2,
      explain: 'On an n×n×n cube, cubes with exactly 2 painted faces lie on the 12 edges (excluding corners): 12 × (n − 2) = 12 × (3 − 2) = 12.'
    },
    {
      id: 'inf-m1-05',
      company: 'Infosys SP',
      topic: 'Syllogisms',
      q: 'Statements: All compilers are translators. Some translators are debuggers. No debugger is a linker. Conclusions: (I) Some translators are not linkers. (II) Some compilers are debuggers.',
      choices: ['Neither I nor II follows', 'Only II follows', 'Only I follows', 'Both I and II follow'],
      ans: 2,
      explain: 'Translators that are debuggers cannot be linkers, so "Some translators are not linkers" (I) follows. Compilers and debuggers need not overlap, so (II) does not follow.'
    },
    {
      id: 'inf-m1-06',
      company: 'Infosys SP',
      topic: 'Syllogisms',
      q: 'Statements: Some APIs are RESTful. All RESTful services are stateless. Conclusions: (I) Some APIs are stateless. (II) All stateless services are APIs.',
      choices: ['Only I follows', 'Only II follows', 'Neither I nor II follows', 'Both I and II follow'],
      ans: 0,
      explain: 'APIs that are RESTful must also be stateless, so (I) follows. "All stateless services are APIs" (II) is an invalid reversal.'
    },
    {
      id: 'inf-m1-07',
      company: 'Infosys SP',
      topic: 'Syllogisms',
      q: 'Statements: All arrays are lists. All lists are collections. No collection is a scalar. Conclusions: (I) No array is a scalar. (II) Some collections are arrays.',
      choices: ['Only II follows', 'Both I and II follow', 'Only I follows', 'Neither I nor II follows'],
      ans: 1,
      explain: 'Arrays ⊂ Lists ⊂ Collections, and Collections ∩ Scalars = ∅, so no array is a scalar (I) and some collections are arrays (II).'
    },
    {
      id: 'inf-m1-08',
      company: 'Infosys SP',
      topic: 'Probability',
      q: 'Two fair six-sided dice are rolled together. What is the probability that the sum of the numbers is 9?',
      choices: ['1/12', '1/9', '1/6', '5/36'],
      ans: 1,
      explain: 'Total outcomes = 36. Pairs summing to 9 are (3,6), (4,5), (5,4), (6,3) — 4 outcomes. Probability = 4/36 = 1/9.'
    },
    {
      id: 'inf-m1-09',
      company: 'Infosys SP',
      topic: 'Probability',
      q: 'A bag contains 4 red, 5 blue, and 3 green balls. If two balls are drawn at random without replacement, what is the probability that both are blue?',
      choices: ['25/144', '1/6', '5/33', '10/66'],
      ans: 2,
      explain: 'Total balls = 12. P(both blue) = (5/12) × (4/11) = 20/132 = 5/33.'
    },
    {
      id: 'inf-m1-10',
      company: 'Infosys SP',
      topic: 'Probability',
      q: 'In how many ways can the letters of the word "SCALE" be arranged if the vowels must always stay together?',
      choices: ['72', '36', '24', '48'],
      ans: 3,
      explain: 'Vowels are A, E (2 letters). Treat (AE) as 1 block alongside S, C, L → 4 units arranged in 4! = 24 ways. Within the block, A and E arrange in 2! = 2 ways. Total = 24 × 2 = 48.'
    },
    {
      id: 'inf-m1-11',
      company: 'Infosys SP',
      topic: 'Probability',
      q: 'A fair coin is tossed 3 times. What is the probability of getting at least two heads?',
      choices: ['1/2', '5/8', '1/4', '3/8'],
      ans: 0,
      explain: 'Total outcomes = 8. Favorable (2 or 3 heads): HHT, HTH, THH, HHH = 4 outcomes. Probability = 4/8 = 1/2.'
    },
    {
      id: 'inf-m1-12',
      company: 'Infosys SP',
      topic: 'Reading Comprehension',
      q: 'According to the passage, why do distributed systems use idempotency keys?',
      choices: ['To eliminate network timeouts completely', 'To compress large network payloads', 'To encrypt payment credentials in transit', 'To prevent duplicate side effects when requests are retried'],
      ans: 3,
      explain: 'The passage states that idempotency keys let the server recognize a retry after a timeout and return the original result instead of charging twice.'
    },
    {
      id: 'inf-m1-13',
      company: 'Infosys SP',
      topic: 'Reading Comprehension',
      q: 'What trade-off does the author highlight regarding in-memory caching?',
      choices: ['Higher CPU usage versus lower network bandwidth', 'Simpler code versus slower startup time', 'Lower latency versus risk of serving stale data', 'Better security versus higher storage cost'],
      ans: 2,
      explain: 'The passage contrasts dramatic latency reduction with the risk of stale data when writes do not promptly invalidate or refresh keys.'
    },
    {
      id: 'inf-m1-14',
      company: 'Infosys SP',
      topic: 'Reading Comprehension',
      q: 'Which practice does the passage implicitly support?',
      choices: ['Keeping pull requests small enough for thorough review', 'Skipping code reviews for urgent hotfixes', 'Replacing human reviewers with linters', 'Merging all feature branches once a month'],
      ans: 0,
      explain: 'Since large pull requests cause reviewers to skim, keeping pull requests concise preserves review effectiveness.'
    },
    {
      id: 'inf-m1-15',
      company: 'Infosys SP',
      topic: 'Cryptarithmetic & Puzzles',
      q: 'How many 3-digit numbers can be formed using the digits 1, 2, 3, 4, 5 without repetition that are divisible by 5?',
      choices: ['24', '12', '16', '20'],
      ans: 1,
      explain: 'For divisibility by 5, the units digit must be 5 (1 choice). The hundreds and tens digits are chosen from the remaining 4 digits in 4 × 3 = 12 ways.'
    }
  ],
  'wipro-nlth-mock-1': [
    {
      id: 'wip-m1-01',
      company: 'Wipro NLTH',
      topic: 'Averages',
      q: 'The average weight of 15 students in a batch is 52 kg. When a new student joins, the average becomes 52.5 kg. What is the weight of the new student?',
      choices: ['64 kg', '62 kg', '60 kg', '58 kg'],
      ans: 2,
      explain: 'Total weight of 15 students = 15 × 52 = 780 kg. Total weight of 16 students = 16 × 52.5 = 840 kg. New student’s weight = 840 − 780 = 60 kg.'
    },
    {
      id: 'wip-m1-02',
      company: 'Wipro NLTH',
      topic: 'Averages',
      q: 'A batsman’s average in 10 innings is 38. How many runs must he score in his 11th inning to raise his average to 41?',
      choices: ['68', '74', '77', '71'],
      ans: 3,
      explain: 'Total runs for 10 innings = 380. Target total for 11 innings = 11 × 41 = 451. Required runs = 451 − 380 = 71.'
    },
    {
      id: 'wip-m1-03',
      company: 'Wipro NLTH',
      topic: 'Averages',
      q: 'Find the average of the first 15 positive multiples of 6.',
      choices: ['48', '51', '42', '45'],
      ans: 0,
      explain: 'Multiples of 6 form an arithmetic progression from 6 to 90. Average = (first + last) / 2 = (6 + 90) / 2 = 48.'
    },
    {
      id: 'wip-m1-04',
      company: 'Wipro NLTH',
      topic: 'Time & Work',
      q: 'A can complete a task in 15 days and B can complete it in 20 days. They work together for 4 days, after which A leaves. In how many more days will B finish the remaining work?',
      choices: ['10 days', '8 days', '10 2/3 days', '12 days'],
      ans: 2,
      explain: 'Total work = LCM(15, 20) = 60 units. Rates: A = 4 u/day, B = 3 u/day. In 4 days together: 4 × 7 = 28 units. Remaining = 32 units. B takes 32 / 3 = 10 2/3 days.'
    },
    {
      id: 'wip-m1-05',
      company: 'Wipro NLTH',
      topic: 'Time & Work',
      q: 'If 12 engineers can build a module in 18 days working 8 hours a day, how many days will 16 engineers take working 6 hours a day?',
      choices: ['20 days', '16 days', '15 days', '18 days'],
      ans: 3,
      explain: 'Total person-hours = 12 × 18 × 8 = 1728. With 16 engineers at 6 h/day: days = 1728 / (16 × 6) = 1728 / 96 = 18 days.'
    },
    {
      id: 'wip-m1-06',
      company: 'Wipro NLTH',
      topic: 'Time & Work',
      q: 'A is twice as efficient as B. Together they finish a job in 14 days. How many days would A alone take?',
      choices: ['28 days', '21 days', '24 days', '35 days'],
      ans: 1,
      explain: 'Let B’s rate = 1 u/day and A’s rate = 2 u/day. Total work = 14 × (2 + 1) = 42 units. A alone takes 42 / 2 = 21 days.'
    },
    {
      id: 'wip-m1-07',
      company: 'Wipro NLTH',
      topic: 'Coding-Decoding',
      q: 'In a code language, CLOUD is written as DMPVE. How is STORM written in that code?',
      choices: ['TUPSN', 'TUPNS', 'UVPSN', 'TUQSN'],
      ans: 0,
      explain: 'Each letter shifts forward by +1: S→T, T→U, O→P, R→S, M→N ⇒ TUPSN.'
    },
    {
      id: 'wip-m1-08',
      company: 'Wipro NLTH',
      topic: 'Coding-Decoding',
      q: 'If "cat" is coded as 24 and "dog" is coded as 26 (using A=1, B=2, ..., Z=26), what is the code for "fox"?',
      choices: ['42', '45', '48', '51'],
      ans: 1,
      explain: 'Sum of letter positions: C(3)+A(1)+T(20) = 24; D(4)+O(15)+G(7) = 26. For FOX: F(6)+O(15)+X(24) = 45.'
    },
    {
      id: 'wip-m1-09',
      company: 'Wipro NLTH',
      topic: 'Coding-Decoding',
      q: 'In a certain language, "fast data link" is coded as "ko pa ri" and "secure data hub" is coded as "pa nu ze". What is the code for "data"?',
      choices: ['pa', 'ri', 'nu', 'ko'],
      ans: 0,
      explain: 'The only word common to both phrases is "data", and the only common code token is "pa".'
    },
    {
      id: 'wip-m1-10',
      company: 'Wipro NLTH',
      topic: 'Coding-Decoding',
      q: 'If A + B means A is the mother of B, A × B means A is the father of B, and A − B means A is the brother of B, what does P + Q − R mean?',
      choices: ['P is the aunt of R', 'R is the mother of P', 'P is the sister of R', 'P is the mother of R'],
      ans: 3,
      explain: 'Q − R means Q is R’s brother, and P + Q means P is Q’s mother. Therefore P is also R’s mother.'
    },
    {
      id: 'wip-m1-11',
      company: 'Wipro NLTH',
      topic: 'Verbal Grammar',
      q: 'Choose the sentence with correct preposition usage:',
      choices: ['She insisted to review the test cases before deployment.', 'She insisted for reviewing the test cases before deployment.', 'She insisted on reviewing the test cases before deployment.', 'She insisted at reviewing the test cases before deployment.'],
      ans: 2,
      explain: 'The verb "insist" pairs idiomatically with the preposition "on" followed by a gerund ("insisted on reviewing").'
    },
    {
      id: 'wip-m1-12',
      company: 'Wipro NLTH',
      topic: 'Verbal Grammar',
      q: 'Identify the error-free sentence:',
      choices: ['Each of the interns have submitted their report.', 'Each of the interns are submitting their report.', 'Each of the interns has submitted their report.', 'Each of the intern has submitted their report.'],
      ans: 2,
      explain: '"Each of + plural noun (interns)" requires a singular verb ("has").'
    },
    {
      id: 'wip-m1-13',
      company: 'Wipro NLTH',
      topic: 'Verbal Grammar',
      q: 'Choose the most accurate antonym for "EPHEMERAL":',
      choices: ['Brief', 'Permanent', 'Fleeting', 'Fragile'],
      ans: 1,
      explain: '"Ephemeral" means lasting for a very short time; its direct antonym is "Permanent".'
    },
    {
      id: 'wip-m1-14',
      company: 'Wipro NLTH',
      topic: 'Verbal Grammar',
      q: 'Fill in the blank: "Had the server been restarted earlier, the outage ___ prevented."',
      choices: ['will be', 'would be', 'had been', 'would have been'],
      ans: 3,
      explain: 'Third conditional (unreal past): "Had + subject + past participle" pairs with "would have been + past participle".'
    },
    {
      id: 'wip-m1-15',
      company: 'Wipro NLTH',
      topic: 'Averages',
      q: 'The average of 5 consecutive odd numbers is 27. What is the largest of these numbers?',
      choices: ['31', '33', '35', '29'],
      ans: 0,
      explain: 'In 5 consecutive odd numbers, the average (27) is the middle (3rd) number. The numbers are 23, 25, 27, 29, 31. The largest is 31.'
    }
  ],
  'accenture-cognitive-mock': [
    {
      id: 'acc-m1-01',
      company: 'Accenture',
      topic: 'Critical Reasoning',
      q: 'Statement: Remote work reduced office electricity costs by 35%, yet overall company IT support tickets rose by 20%. Which conclusion is best supported?',
      choices: ['The company should immediately ban remote work.', 'Remote employees work fewer hours than office staff.', 'Electricity costs are unrelated to office occupancy.', 'Lower facility costs can coincide with higher remote-support demand.'],
      ans: 3,
      explain: 'The statement directly shows facility savings alongside increased IT support volume without proving reduced hours or justifying a ban.'
    },
    {
      id: 'acc-m1-02',
      company: 'Accenture',
      topic: 'Critical Reasoning',
      q: 'Every microservice that handles payments must pass security audit S1. Service X failed audit S1. Which statement must be true?',
      choices: ['All services that pass S1 handle payments.', 'Service X handles user profiles.', 'Service X has a memory leak.', 'Service X is not permitted to handle payments.'],
      ans: 3,
      explain: 'Contrapositive of "Handles payments → Passes S1" is "Fails S1 → Does not/cannot handle payments".'
    },
    {
      id: 'acc-m1-03',
      company: 'Accenture',
      topic: 'Critical Reasoning',
      q: 'A team notices bug reports spike every Monday morning. Before concluding that weekend deployments cause the spike, what should they check first?',
      choices: ['Whether users simply report weekend bugs on Monday morning', 'Whether QA engineers take Tuesday off', 'Whether the office Wi-Fi is faster on Fridays', 'Whether developers prefer dark mode IDEs'],
      ans: 0,
      explain: 'Reporting lag (users logging issues at the start of the workweek) is a primary alternative explanation that must be ruled out.'
    },
    {
      id: 'acc-m1-04',
      company: 'Accenture',
      topic: 'Flowchart Logic',
      q: 'In a flowchart: Start with x = 4, y = 1. While x > 1: set y = y × x, then x = x − 1. Print y. What is printed?',
      choices: ['36', '12', '48', '24'],
      ans: 3,
      explain: 'Iterations: x=4 → y=4, x=3; x=3 → y=12, x=2; x=2 → y=24, x=1. Loop ends (x > 1 is false), printing 24.'
    },
    {
      id: 'acc-m1-05',
      company: 'Accenture',
      topic: 'Flowchart Logic',
      q: 'A pseudocode loop runs: sum = 0; for i = 1 to 5: if i % 2 == 1 then sum = sum + i else sum = sum − i. What is the final value of sum?',
      choices: ['−3', '3', '1', '2'],
      ans: 1,
      explain: 'i=1(+1)=1, i=2(−2)=−1, i=3(+3)=2, i=4(−4)=−2, i=5(+5)=3. Final sum is 3.'
    },
    {
      id: 'acc-m1-06',
      company: 'Accenture',
      topic: 'Flowchart Logic',
      q: 'Given an array [5, 2, 8, 1, 4], how many swaps does a single pass of Bubble Sort (left to right, ascending) perform?',
      choices: ['5', '3', '4', '2'],
      ans: 1,
      explain: 'Compare (5,2)→swap [2,5,8,1,4]; (5,8)→no swap; (8,1)→swap [2,5,1,8,4]; (8,4)→swap [2,5,1,4,8]. Total = 3 swaps.'
    },
    {
      id: 'acc-m1-07',
      company: 'Accenture',
      topic: 'Flowchart Logic',
      q: 'A function f(n) returns 1 if n <= 1, else n + f(n − 2). What does f(6) return?',
      choices: ['15', '12', '13', '9'],
      ans: 2,
      explain: 'f(6) = 6 + f(4) = 6 + 4 + f(2) = 6 + 4 + 2 + f(0) = 6 + 4 + 2 + 1 = 13.'
    },
    {
      id: 'acc-m1-08',
      company: 'Accenture',
      topic: 'Computer Fundamentals',
      q: 'Which data structure follows the Last-In, First-Out (LIFO) principle and is used to manage function call frames?',
      choices: ['Queue', 'Binary Heap', 'Stack', 'Hash Table'],
      ans: 2,
      explain: 'A Stack is LIFO; each function call pushes a frame onto the call stack and pops it on return.'
    },
    {
      id: 'acc-m1-09',
      company: 'Accenture',
      topic: 'Computer Fundamentals',
      q: 'In relational databases, which SQL clause filters grouped rows after an aggregation like COUNT() or SUM()?',
      choices: ['WHERE', 'HAVING', 'ORDER BY', 'GROUP BY'],
      ans: 1,
      explain: 'WHERE filters individual rows before grouping; HAVING filters groups after aggregation.'
    },
    {
      id: 'acc-m1-10',
      company: 'Accenture',
      topic: 'Computer Fundamentals',
      q: 'Which HTTP status code indicates that a client’s request succeeded and a new resource was created?',
      choices: ['304 Not Modified', '409 Conflict', '200 OK', '201 Created'],
      ans: 3,
      explain: '201 Created specifically indicates successful creation of a new resource.'
    },
    {
      id: 'acc-m1-11',
      company: 'Accenture',
      topic: 'Computer Fundamentals',
      q: 'What is the worst-case time complexity of binary search on a sorted array of n elements?',
      choices: ['O(1)', 'O(n log n)', 'O(log n)', 'O(n)'],
      ans: 2,
      explain: 'Binary search halves the search interval on each comparison, taking at most O(log n) steps.'
    },
    {
      id: 'acc-m1-12',
      company: 'Accenture',
      topic: 'Verbal',
      q: 'Choose the best replacement for the underlined phrase: "The deployment script failed because of a missing comma, which caused an unexpected syntax error."',
      choices: ['No improvement needed', 'who caused an unexpected syntax error', 'causing an unexpected syntax error', 'that caused an unexpected syntax error'],
      ans: 0,
      explain: 'The original sentence uses a non-restrictive relative clause (", which caused...") clearly and grammatically.'
    },
    {
      id: 'acc-m1-13',
      company: 'Accenture',
      topic: 'Verbal',
      q: 'Select the word most nearly opposite in meaning to "CONCISE":',
      choices: ['Precise', 'Verbose', 'Coherent', 'Succinct'],
      ans: 1,
      explain: '"Concise" means brief and clear; "Verbose" means using more words than needed.'
    },
    {
      id: 'acc-m1-14',
      company: 'Accenture',
      topic: 'Verbal',
      q: 'Arrange the parts to form a coherent sentence: (P) automated tests (Q) catch regressions (R) before code reaches production (S) run on every commit.',
      choices: ['P-S-Q-R', 'P-Q-S-R', 'Q-P-S-R', 'S-P-Q-R'],
      ans: 0,
      explain: '"Automated tests (P) run on every commit (S) catch regressions (Q) before code reaches production (R)."'
    },
    {
      id: 'acc-m1-15',
      company: 'Accenture',
      topic: 'Critical Reasoning',
      q: 'If all cloud regions in Zone A are encrypted and Region R1 is in Zone A, which of the following must be true?',
      choices: ['Region R1 is encrypted.', 'No other zone is encrypted.', 'All encrypted regions are in Zone A.', 'Region R1 has zero downtime.'],
      ans: 0,
      explain: 'Universal instantiation: since every region in Zone A is encrypted and R1 is in Zone A, R1 must be encrypted.'
    }
  ]
};
