import {evenOut} from './gen-tools.js';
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
      q: 'A dairy tank holds 60 litres, with 2 parts milk to 1 part water. How much water turns this into 1 part milk to 2 parts water?',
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
      q: 'Meera’s deposit grows to twice its size in 8 years at simple interest. How long, from the start, until it is 4 times its size?',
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
      q: 'A report uses the word “mitigate”. Which option could replace it?',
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
    },
    {
      id: 'tcs-m1-16',
      company: 'TCS NQT',
      topic: 'Quantitative Aptitude',
      q: 'What is the remainder when 7^100 is divided by 13?',
      choices: ['9', '3', '5', '11'],
      ans: 0,
      explain: 'By Fermat’s Little Theorem, 7^12 ≡ 1 (mod 13). Since 100 = 12 × 8 + 4, 7^100 ≡ 7^4 (mod 13). Now 7^2 = 49 ≡ 10 ≡ −3 (mod 13), so 7^4 ≡ (−3)^2 = 9 (mod 13).'
    },
    {
      id: 'tcs-m1-17',
      company: 'TCS NQT',
      topic: 'Quantitative Aptitude',
      q: 'Two trains of lengths 180 m and 220 m run on parallel tracks. Moving in opposite directions they cross in 10 seconds, and moving in the same direction the faster overtakes the slower in 40 seconds. What is the speed of the faster train in km/h?',
      choices: ['72 km/h', '90 km/h', '84 km/h', '108 km/h'],
      ans: 1,
      explain: 'Total length = 180 + 220 = 400 m. Opposite relative speed = 400 / 10 = 40 m/s; same-direction relative speed = 400 / 40 = 10 m/s. Faster train speed = (40 + 10) / 2 = 25 m/s = 25 × (18/5) = 90 km/h.'
    },
    {
      id: 'tcs-m1-18',
      company: 'TCS NQT',
      topic: 'Quantitative Aptitude',
      q: 'A sum of ₹16,400 is borrowed at 5% per annum compound interest and repaid in two equal annual installments. What is the amount of each installment?',
      choices: ['₹8,610', '₹9,030', '₹8,820', '₹8,410'],
      ans: 2,
      explain: 'Let each installment be X. Present value: X / (21/20) + X / (21/20)^2 = 16,400 ⇒ X × (20/21 + 400/441) = 16,400 ⇒ (820/441)X = 16,400 ⇒ X = 20 × 441 = ₹8,820.'
    },
    {
      id: 'tcs-m1-19',
      company: 'TCS NQT',
      topic: 'Logical Reasoning',
      q: 'Six engineers P, Q, R, S, T, U sit around a circular table facing the center. P sits opposite T. Q is immediately to the right of T. S sits between P and Q. R is not adjacent to T. Who sits opposite Q?',
      choices: ['P', 'S', 'U', 'R'],
      ans: 3,
      explain: 'Place T and P opposite each other. Q sits next to T (on T’s right), and S sits between P and Q, leaving two adjacent seats on the other side of T for R and U. Since R is not adjacent to T, R takes the seat next to P, which is directly opposite Q.'
    },
    {
      id: 'tcs-m1-20',
      company: 'TCS NQT',
      topic: 'Data Interpretation',
      q: 'In a 40-student batch, the average score of the top 15 students is 84 and the average score of the bottom 15 students is 52. If the overall batch average is 69, what is the average score of the middle 10 students?',
      choices: ['72', '70', '74', '68'],
      ans: 0,
      explain: 'Total batch score = 40 × 69 = 2,760. Top 15 sum = 15 × 84 = 1,260; bottom 15 sum = 15 × 52 = 780. Middle 10 sum = 2,760 − (1,260 + 780) = 720, so their average is 720 / 10 = 72.'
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
      q: 'Arjun throws two fair dice once. What is the chance that they total exactly 9?',
      choices: ['1/12', '1/9', '1/6', '5/36'],
      ans: 1,
      explain: 'Total outcomes = 36. Pairs summing to 9 are (3,6), (4,5), (5,4), (6,3) — 4 outcomes. Probability = 4/36 = 1/9.'
    },
    {
      id: 'inf-m1-09',
      company: 'Infosys SP',
      topic: 'Probability',
      q: 'A drawer has 4 red, 5 blue and 3 green socks. Two are pulled out in the dark, one after the other. What is the probability that both are blue?',
      choices: ['25/144', '1/6', '5/33', '5/36'],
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
      q: 'Three friends each flip a fair coin. What is the probability that two or more of the coins land heads?',
      choices: ['1/2', '5/8', '1/4', '3/8'],
      ans: 0,
      explain: 'Total outcomes = 8. Favorable (2 or 3 heads): HHT, HTH, THH, HHH = 4 outcomes. Probability = 4/8 = 1/2.'
    },
    {
      id: 'inf-m1-12',
      company: 'Infosys SP',
      topic: 'Reading Comprehension',
      passage: 'Reliable services are built from small habits. A payment request can time out after the server has already charged the card, so clients attach an idempotency key: when the same key arrives again, the server returns the first result instead of charging twice. Caching data in memory cuts response time sharply, but a cached copy can be out of date if a write does not clear it.\n\nPeople need the same care as machines. When a pull request runs to a thousand lines, reviewers begin to skim, and mistakes pass through. Reviewers find far more problems when a change is short enough to read in one sitting.',
      q: 'According to the passage, why do distributed systems use idempotency keys?',
      choices: ['To eliminate network timeouts completely', 'To compress large network payloads', 'To encrypt payment credentials in transit', 'To prevent duplicate side effects when requests are retried'],
      ans: 3,
      explain: 'The passage states that idempotency keys let the server recognize a retry after a timeout and return the original result instead of charging twice.'
    },
    {
      id: 'inf-m1-13',
      company: 'Infosys SP',
      topic: 'Reading Comprehension',
      passage: 'Reliable services are built from small habits. A payment request can time out after the server has already charged the card, so clients attach an idempotency key: when the same key arrives again, the server returns the first result instead of charging twice. Caching data in memory cuts response time sharply, but a cached copy can be out of date if a write does not clear it.\n\nPeople need the same care as machines. When a pull request runs to a thousand lines, reviewers begin to skim, and mistakes pass through. Reviewers find far more problems when a change is short enough to read in one sitting.',
      q: 'What trade-off does the author highlight regarding in-memory caching?',
      choices: ['Higher CPU usage versus lower network bandwidth', 'Simpler code versus slower startup time', 'Lower latency versus risk of serving stale data', 'Better security versus higher storage cost'],
      ans: 2,
      explain: 'The passage contrasts dramatic latency reduction with the risk of stale data when writes do not promptly invalidate or refresh keys.'
    },
    {
      id: 'inf-m1-14',
      company: 'Infosys SP',
      topic: 'Reading Comprehension',
      passage: 'Reliable services are built from small habits. A payment request can time out after the server has already charged the card, so clients attach an idempotency key: when the same key arrives again, the server returns the first result instead of charging twice. Caching data in memory cuts response time sharply, but a cached copy can be out of date if a write does not clear it.\n\nPeople need the same care as machines. When a pull request runs to a thousand lines, reviewers begin to skim, and mistakes pass through. Reviewers find far more problems when a change is short enough to read in one sitting.',
      q: 'Which practice does the passage implicitly support?',
      choices: ['Keeping pull requests small enough for thorough review', 'Skipping code reviews for urgent hotfixes', 'Replacing human reviewers with linters', 'Merging all feature branches once a month'],
      ans: 0,
      explain: 'Since large pull requests cause reviewers to skim, keeping pull requests concise preserves review effectiveness.'
    },
    {
      id: 'inf-m1-15',
      company: 'Infosys SP',
      topic: 'Cryptarithmetic & Puzzles',
      q: 'Five cards are numbered 1 to 5. Three are placed side by side to make a 3-digit number. How many of the possible numbers are multiples of 5?',
      choices: ['24', '12', '16', '20'],
      ans: 1,
      explain: 'For divisibility by 5, the units digit must be 5 (1 choice). The hundreds and tens digits are chosen from the remaining 4 digits in 4 × 3 = 12 ways.'
    },
    {
      id: 'inf-m1-16',
      company: 'Infosys SP',
      topic: 'Cryptarithmetic & Puzzles',
      q: 'In the cryptarithmetic equation AB × C = DEE where A, B, C, D, E are distinct non-zero digits, if C = 7 and E = 6, what is A + B + D?',
      choices: ['11', '13', '15', '12'],
      ans: 1,
      explain: 'DEE = D66 must be divisible by 7 with a 2-digit quotient AB. Testing D = 1..9 gives 266 / 7 = 38 (A = 3, B = 8, D = 2, all distinct non-zero). Thus A + B + D = 3 + 8 + 2 = 13.'
    },
    {
      id: 'inf-m1-17',
      company: 'Infosys SP',
      topic: 'Probability',
      q: 'Box A has 3 red and 2 blue balls. Box B has 2 red and 4 blue balls. One box is chosen at random and a ball drawn from it is red. What is the probability that it came from Box A?',
      choices: ['3/5', '5/14', '9/14', '7/12'],
      ans: 2,
      explain: 'P(R|A) = 3/5 and P(R|B) = 2/6 = 1/3, with P(A) = P(B) = 1/2. By Bayes’ theorem, P(A|R) = (3/5) / (3/5 + 1/3) = (9/15) / (14/15) = 9/14.'
    },
    {
      id: 'inf-m1-18',
      company: 'Infosys SP',
      topic: 'Cryptarithmetic & Puzzles',
      q: 'Three developers X, Y, Z are each either a truth-teller (always true) or a liar (always false). X says: "Y and Z are both liars." Y says: "X is a liar." Z says: "Y is a liar." Who is/are truth-teller(s)?',
      choices: ['Only X', 'Only Z', 'X and Y', 'Only Y'],
      ans: 3,
      explain: 'If X were a truth-teller, Y and Z would both be liars, making Z’s statement ("Y is a liar") true—a contradiction. Thus X is a liar, which makes Y’s statement true (Y is a truth-teller), and Z’s statement false (Z is a liar). Only Y is a truth-teller.'
    },
    {
      id: 'inf-m1-19',
      company: 'Infosys SP',
      topic: 'Probability',
      q: 'Four letters are placed at random into 4 addressed envelopes, one letter per envelope. What is the probability that no letter goes into its correct envelope?',
      choices: ['3/8', '1/4', '1/3', '5/12'],
      ans: 0,
      explain: 'The number of derangements of 4 items is D(4) = 4! × (1 − 1 + 1/2! − 1/3! + 1/4!) = 9. Out of 4! = 24 total permutations, the probability is 9 / 24 = 3/8.'
    },
    {
      id: 'inf-m1-20',
      company: 'Infosys SP',
      topic: 'Syllogisms',
      q: 'Statements: Only a few queries are indexed. All indexed items are cached. No cached item is volatile. Conclusions: (I) Some queries are not volatile. (II) All queries being cached is a possibility.',
      choices: ['Only I follows', 'Both I and II follow', 'Only II follows', 'Neither I nor II follows'],
      ans: 1,
      explain: '"Only a few queries are indexed" implies some queries are indexed and some are not. The indexed queries are cached and thus not volatile, so (I) follows. Non-indexed queries can still be cached without violating any statement, so (II) is also a valid possibility.'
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
      q: 'Kabir works at double Dev’s speed. Side by side they paint a school in 14 days. How long would Kabir need on his own?',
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
      q: 'In a family code, + reads “is the mother of”, × reads “is the father of” and − reads “is the brother of”. What does P + Q − R tell you?',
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
      q: 'Choose the best version of the words after the comma: "The deployment script failed because of a missing comma, which caused an unexpected syntax error."',
      choices: ['No improvement needed', 'who caused an unexpected syntax error', 'and it causing an unexpected syntax error', 'what caused an unexpected syntax error'],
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
  ],
  'product-hard-mock-1': [
    {
      id: 'prod-h1-01',
      company: 'Product & Tier-1',
      topic: 'Combinatorics & Probability',
      q: 'How many 4-digit numbers have strictly increasing digits from left to right (e.g., 1359)?',
      choices: ['126', '210', '252', '84'],
      ans: 0,
      explain: 'Zero cannot appear in a strictly increasing 4-digit number. Any choice of 4 distinct digits from {1..9} determines a unique strictly increasing order, giving C(9, 4) = (9 × 8 × 7 × 6) / 24 = 126.'
    },
    {
      id: 'prod-h1-02',
      company: 'Product & Tier-1',
      topic: 'Number Theory & Modular Math',
      q: 'What are the last two digits of 3^2024?',
      choices: ['21', '81', '41', '61'],
      ans: 1,
      explain: 'By Euler’s theorem, φ(100) = 40 so 3^40 ≡ 1 (mod 100). Since 2024 = 40 × 50 + 24, 3^2024 ≡ 3^24 = (3^4)^6 = 81^6 (mod 100). Expanding (80 + 1)^6 ≡ 6 × 80 + 1 = 481 ≡ 81 (mod 100).'
    },
    {
      id: 'prod-h1-03',
      company: 'Product & Tier-1',
      topic: 'Game Theory & Deduction',
      q: 'Alice and Bob play a game with a pile of 53 stones. On each turn, a player may remove 1, 2, 3, or 4 stones, and the player who takes the last stone wins. Alice goes first. How many stones should Alice take on her first move to guarantee a win?',
      choices: ['1', '2', '3', '4'],
      ans: 2,
      explain: 'Any multiple of 5 (= 1 + 4) is a losing position because whatever the opponent takes (k), you can take (5 − k) to land on the next lower multiple of 5. Since 53 ≡ 3 (mod 5), Alice must take 3 stones to leave 50.'
    },
    {
      id: 'prod-h1-04',
      company: 'Product & Tier-1',
      topic: 'Algorithmic & Graph Logic',
      q: 'A simple undirected graph has 10 vertices and 3 connected components. What is the maximum possible number of edges in this graph?',
      choices: ['21', '36', '24', '28'],
      ans: 3,
      explain: 'To maximize edges across 3 components, isolate 2 components with 1 vertex each (0 edges) and place the remaining 8 vertices in a complete graph K_8, which has C(8, 2) = (8 × 7) / 2 = 28 edges.'
    },
    {
      id: 'prod-h1-05',
      company: 'Product & Tier-1',
      topic: 'Combinatorics & Probability',
      q: 'In how many ways can 10 identical coins be distributed among 4 distinct boxes such that every box receives at least 1 coin?',
      choices: ['84', '120', '286', '56'],
      ans: 0,
      explain: 'Place 1 coin in each of the 4 boxes first, leaving 6 identical coins to distribute freely among 4 boxes. By stars and bars, the count is C(6 + 4 − 1, 4 − 1) = C(9, 3) = 84.'
    },
    {
      id: 'prod-h1-06',
      company: 'Product & Tier-1',
      topic: 'Number Theory & Modular Math',
      q: 'Find the smallest positive integer N that leaves remainders 2, 3, and 4 when divided by 3, 4, and 5 respectively.',
      choices: ['119', '59', '29', '61'],
      ans: 1,
      explain: 'In each case, divisor − remainder = 1. Thus N + 1 is divisible by LCM(3, 4, 5) = 60, so the smallest positive solution is N = 60 − 1 = 59.'
    },
    {
      id: 'prod-h1-07',
      company: 'Product & Tier-1',
      topic: 'Algorithmic & Graph Logic',
      q: 'What is the minimum number of comparisons needed in the worst case to find both the maximum and minimum of 100 distinct elements?',
      choices: ['198', '150', '148', '197'],
      ans: 2,
      explain: 'Compare the first pair (1 comparison) to initialize min and max. For each of the remaining 49 pairs, compare them with each other (1), then the larger with max (1) and the smaller with min (1): 1 + 49 × 3 = 148 comparisons.'
    },
    {
      id: 'prod-h1-08',
      company: 'Product & Tier-1',
      topic: 'Game Theory & Deduction',
      q: 'You have 12 coins: 11 of identical weight and 1 counterfeit (either heavier or lighter). Using a two-pan balance scale with no weights, what is the minimum number of weighings needed to guarantee identifying both the counterfeit coin and whether it is heavier or lighter?',
      choices: ['5', '4', '2', '3'],
      ans: 3,
      explain: 'There are 24 possible outcomes (12 coins × 2 directions). Two weighings yield at most 3^2 = 9 outcomes, whereas 3 weighings yield 3^3 = 27 ≥ 24 outcomes, and a balanced 4-vs-4 first weighing solves it in 3 weighings.'
    },
    {
      id: 'prod-h1-09',
      company: 'Product & Tier-1',
      topic: 'Combinatorics & Probability',
      q: 'A fair coin is tossed repeatedly until two consecutive heads (HH) appear. What is the expected number of tosses?',
      choices: ['6', '4', '5', '8'],
      ans: 0,
      explain: 'Let E0 be the expected tosses from start and E1 after one H. Then E0 = 1 + (1/2)E0 + (1/2)E1 ⇒ E0 = 2 + E1, and E1 = 1 + (1/2)(0) + (1/2)E0. Substituting gives E0 = 3 + (1/2)E0 ⇒ E0 = 6.'
    },
    {
      id: 'prod-h1-10',
      company: 'Product & Tier-1',
      topic: 'Number Theory & Modular Math',
      q: 'How many trailing zeroes does 125! (125 factorial) have?',
      choices: ['30', '31', '28', '32'],
      ans: 1,
      explain: 'Trailing zeroes equal the exponent of 5 in 125!: floor(125/5) + floor(125/25) + floor(125/125) = 25 + 5 + 1 = 31.'
    },
    {
      id: 'prod-h1-11',
      company: 'Product & Tier-1',
      topic: 'Algorithmic & Graph Logic',
      q: 'A full binary tree has 15 internal nodes (every internal node has exactly 2 children). How many leaf nodes does the tree have?',
      choices: ['15', '30', '16', '14'],
      ans: 2,
      explain: 'In any non-empty full binary tree, the number of leaves L exceeds the number of internal nodes I by 1: L = I + 1 = 15 + 1 = 16.'
    },
    {
      id: 'prod-h1-12',
      company: 'Product & Tier-1',
      topic: 'Game Theory & Deduction',
      q: 'Five rational, greedy pirates A, B, C, D, E (A most senior) split 100 gold coins. The senior surviving pirate proposes a split; if at least 50% of survivors (including the proposer) approve, it passes; otherwise the proposer is thrown overboard. How many coins does A keep?',
      choices: ['96', '99', '97', '98'],
      ans: 3,
      explain: 'Working backward: (D,E) → (100,0); (C,D,E) → (99,0,1); (B,C,D,E) → (99,0,1,0); (A,B,C,D,E) → A needs 2 other votes and bribes C and E with 1 coin each: (98, 0, 1, 0, 1). A keeps 98.'
    },
    {
      id: 'prod-h1-13',
      company: 'Product & Tier-1',
      topic: 'Combinatorics & Probability',
      q: 'From a standard 52-card deck, 2 cards are drawn without replacement. Given that at least one of them is an Ace, what is the probability that both are Aces?',
      choices: ['1/33', '1/17', '1/221', '2/33'],
      ans: 0,
      explain: 'Total 2-card hands with at least one Ace = C(52, 2) − C(48, 2) = 1,326 − 1,128 = 198. Hands with 2 Aces = C(4, 2) = 6. Probability = 6 / 198 = 1/33.'
    },
    {
      id: 'prod-h1-14',
      company: 'Product & Tier-1',
      topic: 'Number Theory & Modular Math',
      q: 'How many positive divisors does 720 have?',
      choices: ['24', '30', '36', '28'],
      ans: 1,
      explain: 'Prime factorization: 720 = 2^4 × 3^2 × 5^1. The number of positive divisors is (4 + 1)(2 + 1)(1 + 1) = 5 × 3 × 2 = 30.'
    },
    {
      id: 'prod-h1-15',
      company: 'Product & Tier-1',
      topic: 'Algorithmic & Graph Logic',
      q: 'A directed acyclic graph has 6 vertices labeled 1 to 6, with a directed edge from i to j for every pair i < j. How many distinct directed paths lead from vertex 1 to vertex 6?',
      choices: ['15', '32', '16', '24'],
      ans: 2,
      explain: 'Every subset of the 4 intermediate vertices {2, 3, 4, 5}, sorted in ascending order, defines a unique valid path from 1 to 6. Thus there are 2^4 = 16 paths.'
    },
    {
      id: 'prod-h1-16',
      company: 'Product & Tier-1',
      topic: 'Game Theory & Deduction',
      q: 'In a 100-meter race, A beats B by 20 meters and B beats C by 20 meters (all running at constant speeds). By how many meters does A beat C?',
      choices: ['40 m', '32 m', '38 m', '36 m'],
      ans: 3,
      explain: 'Speed ratios: B/A = 80/100 = 0.8 and C/B = 80/100 = 0.8, so C/A = 0.8 × 0.8 = 0.64. When A finishes 100 m, C has run 64 m, so A beats C by 100 − 64 = 36 m.'
    },
    {
      id: 'prod-h1-17',
      company: 'Product & Tier-1',
      topic: 'Combinatorics & Probability',
      q: 'How many distinct arrangements of the letters of the word "BANANA" have no two N’s adjacent?',
      choices: ['40', '60', '30', '20'],
      ans: 0,
      explain: 'Total arrangements of BANANA = 6! / (3! × 2!) = 60. Arrangements with NN together (treating NN as one block among B, A, A, A, [NN]) = 5! / 3! = 20. Non-adjacent = 60 − 20 = 40.'
    },
    {
      id: 'prod-h1-18',
      company: 'Product & Tier-1',
      topic: 'Number Theory & Modular Math',
      q: 'If x + 1/x = 3, what is the value of x^4 + 1/x^4?',
      choices: ['49', '47', '45', '51'],
      ans: 1,
      explain: 'Squaring x + 1/x = 3 gives x^2 + 2 + 1/x^2 = 9, so x^2 + 1/x^2 = 7. Squaring again gives x^4 + 2 + 1/x^4 = 49, so x^4 + 1/x^4 = 47.'
    },
    {
      id: 'prod-h1-19',
      company: 'Product & Tier-1',
      topic: 'Algorithmic & Graph Logic',
      q: 'A recursive function satisfies T(1) = 1 and T(n) = 2 × T(n/2) + n for powers of 2. What is T(16)?',
      choices: ['64', '96', '80', '72'],
      ans: 2,
      explain: 'Computing bottom-up: T(1) = 1, T(2) = 2(1) + 2 = 4, T(4) = 2(4) + 4 = 12, T(8) = 2(12) + 8 = 32, T(16) = 2(32) + 16 = 80.'
    },
    {
      id: 'prod-h1-20',
      company: 'Product & Tier-1',
      topic: 'Game Theory & Deduction',
      q: 'Two missiles start 120 km apart and travel directly toward each other at 40 km/h and 80 km/h. A drone flies back and forth between them at 150 km/h until they collide. What total distance does the drone cover?',
      choices: ['120 km', '180 km', '100 km', '150 km'],
      ans: 3,
      explain: 'Closing speed = 40 + 80 = 120 km/h, so the missiles collide in 120 / 120 = 1 hour. Flying continuously at 150 km/h for 1 hour, the drone covers 150 km.'
    }
  ],
  'cognizant-genc-mock-1': [
    {
      id: 'cog-g1-01',
      company: 'Cognizant GenC',
      topic: 'Percentages & Profit',
      q: 'An engineer’s monthly salary of ₹40,000 is raised by 15% and later cut by 10%. What is the new monthly salary?',
      choices: ['₹41,400', '₹42,000', '₹41,000', '₹40,600'],
      ans: 0,
      explain: 'After a 15% raise, salary = 40,000 × 1.15 = ₹46,000. After a 10% cut, salary = 46,000 × 0.90 = ₹41,400.'
    },
    {
      id: 'cog-g1-02',
      company: 'Cognizant GenC',
      topic: 'Percentages & Profit',
      q: 'A headset sold for ₹690 earns a 15% profit. What would the profit percentage be if it were sold for ₹750?',
      choices: ['20%', '25%', '22.5%', '30%'],
      ans: 1,
      explain: 'Cost price = 690 ÷ 1.15 = ₹600. At ₹750, profit = ₹150, which is (150 ÷ 600) × 100% = 25%.'
    },
    {
      id: 'cog-g1-03',
      company: 'Cognizant GenC',
      topic: 'Time, Work & TSD',
      q: 'Asha needs 15 days to catalogue a library and Bilal needs 20. After 4 days of working side by side, what fraction is still to be done?',
      choices: ['7/15', '1/2', '8/15', '3/5'],
      ans: 2,
      explain: 'Combined rate = 1/15 + 1/20 = 7/60 per day. In 4 days they complete 28/60 = 7/15. Remaining work = 1 − 7/15 = 8/15.'
    },
    {
      id: 'cog-g1-04',
      company: 'Cognizant GenC',
      topic: 'Time, Work & TSD',
      q: 'A boat moves at 18 km/h in still water and the stream flows at 6 km/h. How long does it take to go 48 km downstream and return 48 km upstream?',
      choices: ['5 h', '5.5 h', '7 h', '6 h'],
      ans: 3,
      explain: 'Downstream speed = 18 + 6 = 24 km/h (time = 48 ÷ 24 = 2 h). Upstream speed = 18 − 6 = 12 km/h (time = 48 ÷ 12 = 4 h). Total = 6 h.'
    },
    {
      id: 'cog-g1-05',
      company: 'Cognizant GenC',
      topic: 'Syllogisms & Coding',
      q: 'These numbers follow one rule: 4, 9, 25, 49, 121. Which number continues the list?',
      choices: ['169', '144', '196', '161'],
      ans: 0,
      explain: 'These are squares of consecutive prime numbers: 2², 3², 5², 7², 11². The next prime is 13, and 13² = 169.'
    },
    {
      id: 'cog-g1-06',
      company: 'Cognizant GenC',
      topic: 'Syllogisms & Coding',
      q: 'In a code language, NODE is written as PQFG. How is DATA written in the same code?',
      choices: ['ECVB', 'FCVC', 'FCVB', 'FDVC'],
      ans: 1,
      explain: 'Each letter shifts +2 places forward: D→F, A→C, T→V, A→C, giving FCVC.'
    },
    {
      id: 'cog-g1-07',
      company: 'Cognizant GenC',
      topic: 'Percentages & Profit',
      q: 'A 45-litre mixture holds acid and water in the ratio 4 : 5. If 5 litres of acid are added, what is the new ratio of acid to water?',
      choices: ['2 : 1', '4 : 3', '1 : 1', '5 : 4'],
      ans: 2,
      explain: 'Initial acid = 4/9 × 45 = 20 L; water = 25 L. Adding 5 L acid gives 25 L acid and 25 L water, a 1 : 1 ratio.'
    },
    {
      id: 'cog-g1-08',
      company: 'Cognizant GenC',
      topic: 'Verbal & DI',
      q: 'The average of 6 numbers is 32. When one number is removed, the average of the remaining 5 becomes 30. What number was removed?',
      choices: ['38', '40', '44', '42'],
      ans: 3,
      explain: 'Original sum = 6 × 32 = 192. Remaining sum = 5 × 30 = 150. Removed number = 192 − 150 = 42.'
    },
    {
      id: 'cog-g1-09',
      company: 'Cognizant GenC',
      topic: 'Percentages & Profit',
      q: 'Find the compound interest on ₹5,000 at 20% per annum for 2 years, compounded annually.',
      choices: ['₹2,200', '₹2,000', '₹2,400', '₹2,100'],
      ans: 0,
      explain: 'Amount = 5,000 × (1.20)² = 5,000 × 1.44 = ₹7,200. Compound interest = 7,200 − 5,000 = ₹2,200.'
    },
    {
      id: 'cog-g1-10',
      company: 'Cognizant GenC',
      topic: 'Syllogisms & Coding',
      q: 'Statements: All coders are testers. No tester is an intern. Conclusions: (I) No coder is an intern. (II) Some testers are coders.',
      choices: ['Only I follows', 'Both I and II follow', 'Only II follows', 'Neither follows'],
      ans: 1,
      explain: 'Coders sit inside testers, which have zero overlap with interns, so (I) follows. Converting “All coders are testers” also guarantees (II).'
    },
    {
      id: 'cog-g1-11',
      company: 'Cognizant GenC',
      topic: 'Syllogisms & Coding',
      q: 'Pointing to a photograph, Neha says, “He is the only son of my father’s father.” How is the man related to Neha?',
      choices: ['Brother', 'Grandfather', 'Father', 'Uncle'],
      ans: 2,
      explain: '“My father’s father” is Neha’s paternal grandfather. His only son is Neha’s father.'
    },
    {
      id: 'cog-g1-12',
      company: 'Cognizant GenC',
      topic: 'Time, Work & TSD',
      q: 'A jar has 4 red sweets and 6 blue ones. You take one without looking. What is the probability that it is red?',
      choices: ['1/3', '3/5', '1/2', '2/5'],
      ans: 3,
      explain: 'Total balls = 4 + 6 = 10. Probability of drawing a red ball = 4/10 = 2/5.'
    },
    {
      id: 'cog-g1-13',
      company: 'Cognizant GenC',
      topic: 'Verbal & DI',
      q: 'Identify the grammatically correct sentence among the options below.',
      choices: ['Neither of the servers is responding.', 'Neither of the servers are responding.', 'Neither of the server are responding.', 'Neither of the server respond.'],
      ans: 0,
      explain: '“Neither of” takes a plural noun (“servers”) and a singular verb (“is”).'
    },
    {
      id: 'cog-g1-14',
      company: 'Cognizant GenC',
      topic: 'Verbal & DI',
      q: 'A report uses the word “pragmatic”. Which option could replace it?',
      choices: ['Dreamy', 'Practical', 'Stubborn', 'Careless'],
      ans: 1,
      explain: '“Pragmatic” means dealing with things sensibly and realistically, i.e., practical.'
    },
    {
      id: 'cog-g1-15',
      company: 'Cognizant GenC',
      topic: 'Verbal & DI',
      q: 'Quarterly revenues of a startup were ₹20L, ₹25L, ₹30L, and ₹45L across Q1–Q4. What was the average quarterly revenue?',
      choices: ['₹25L', '₹28L', '₹30L', '₹32L'],
      ans: 2,
      explain: 'Total revenue = 20 + 25 + 30 + 45 = ₹120L. Average = 120 ÷ 4 = ₹30L.'
    }
  ],
  'capgemini-mock-1': [
    {
      id: 'cap-m1-01',
      company: 'Capgemini',
      topic: 'Quant Fundamentals',
      q: 'A city’s population of 80,000 increases by 5% every year. What is the population after 2 years?',
      choices: ['88,000', '88,200', '88,400', '84,000'],
      ans: 1,
      explain: 'Population after 2 years = 80,000 × 1.05 × 1.05 = 80,000 × 1.1025 = 88,200.'
    },
    {
      id: 'cap-m1-02',
      company: 'Capgemini',
      topic: 'Quant Fundamentals',
      q: 'The HCF and LCM of two numbers are 6 and 180 respectively. If one number is 36, find the other.',
      choices: ['24', '36', '30', '45'],
      ans: 2,
      explain: 'Product of two numbers = HCF × LCM, so the other number = (6 × 180) ÷ 36 = 30.'
    },
    {
      id: 'cap-m1-03',
      company: 'Capgemini',
      topic: 'Quant Fundamentals',
      q: 'Nikhil wants his savings to become twice as large in 8 years at simple interest. What yearly rate does he need?',
      choices: ['10%', '15%', '11.5%', '12.5%'],
      ans: 3,
      explain: 'To double, interest earned equals principal (SI = P). Rate = (100 × P) ÷ (P × 8) = 12.5% p.a.'
    },
    {
      id: 'cap-m1-04',
      company: 'Capgemini',
      topic: 'Quant Fundamentals',
      q: 'Pipe A fills a tank in 10 hours, while a leak empties a full tank in 15 hours. If both are open together, how long does it take to fill the tank?',
      choices: ['30 hours', '25 hours', '20 hours', '35 hours'],
      ans: 0,
      explain: 'Net fill rate = 1/10 − 1/15 = 1/30 of the tank per hour, so it fills in 30 hours.'
    },
    {
      id: 'cap-m1-05',
      company: 'Capgemini',
      topic: 'Seating & Direction',
      q: 'Tiles are laid in growing patterns of 2, 6, 12, 20 and 30. How many tiles does the next pattern need?',
      choices: ['40', '42', '44', '38'],
      ans: 1,
      explain: 'Each term follows n × (n + 1): 1×2, 2×3, 3×4, 4×5, 5×6. Next is 6 × 7 = 42.'
    },
    {
      id: 'cap-m1-06',
      company: 'Capgemini',
      topic: 'Seating & Direction',
      q: 'Arjun walks 8 km east and then turns right and walks 6 km south. How far is he from his starting point?',
      choices: ['14 km', '12 km', '10 km', '8 km'],
      ans: 2,
      explain: 'The path forms a right triangle with legs 8 km and 6 km. Distance = √(8² + 6²) = √100 = 10 km.'
    },
    {
      id: 'cap-m1-07',
      company: 'Capgemini',
      topic: 'Quant Fundamentals',
      q: 'In how many distinct ways can all the letters of the word CODE be arranged?',
      choices: ['12', '16', '20', '24'],
      ans: 3,
      explain: 'All 4 letters are unique, so total arrangements = 4! = 4 × 3 × 2 × 1 = 24.'
    },
    {
      id: 'cap-m1-08',
      company: 'Capgemini',
      topic: 'Quant Fundamentals',
      q: 'A round tin is 10 cm tall and its base has a radius of 7 cm. How much can it hold? (Use π = 22/7.)',
      choices: ['1,540 cm³', '1,440 cm³', '1,500 cm³', '1,620 cm³'],
      ans: 0,
      explain: 'Volume = πr²h = (22/7) × 7 × 7 × 10 = 22 × 70 = 1,540 cm³.'
    },
    {
      id: 'cap-m1-09',
      company: 'Capgemini',
      topic: 'Pseudocode & Binary',
      q: 'What are x and y after this pseudocode runs? x = 3; y = 5; x = x + y; y = x − y; x = x − y',
      choices: ['x = 3, y = 5', 'x = 5, y = 3', 'x = 8, y = 3', 'x = 5, y = 8'],
      ans: 1,
      explain: 'Step by step: x becomes 8; then y = 8 − 5 = 3; finally x = 8 − 3 = 5. The values swap.'
    },
    {
      id: 'cap-m1-10',
      company: 'Capgemini',
      topic: 'Pseudocode & Binary',
      q: 'What is the decimal number 45 written in binary?',
      choices: ['101011', '110101', '101101', '100111'],
      ans: 2,
      explain: '45 = 32 + 8 + 4 + 1 = 2⁵ + 2³ + 2² + 2⁰, which writes as 101101 in binary.'
    },
    {
      id: 'cap-m1-11',
      company: 'Capgemini',
      topic: 'Quant Fundamentals',
      q: 'If 12 workers can build a wall in 10 days, how many days will 15 workers take at the same pace?',
      choices: ['6 days', '9 days', '7 days', '8 days'],
      ans: 3,
      explain: 'Total work = 12 × 10 = 120 worker-days. With 15 workers: 120 ÷ 15 = 8 days.'
    },
    {
      id: 'cap-m1-12',
      company: 'Capgemini',
      topic: 'Seating & Direction',
      q: 'Five friends sit in a row facing north: A is immediately left of B, C is immediately right of B, D is immediately right of C, and E is immediately left of A. Who sits in the middle?',
      choices: ['B', 'A', 'C', 'D'],
      ans: 0,
      explain: 'From left to right the order is E, A, B, C, D. The 3rd (middle) seat belongs to B.'
    },
    {
      id: 'cap-m1-13',
      company: 'Capgemini',
      topic: 'Seating & Direction',
      q: 'A lesson begins at exactly 3 o’clock. How many degrees lie between the two clock hands?',
      choices: ['60°', '90°', '75°', '120°'],
      ans: 1,
      explain: 'At 3:00 the minute hand points at 12 and the hour hand points at 3 — a quarter turn, or 90°.'
    },
    {
      id: 'cap-m1-14',
      company: 'Capgemini',
      topic: 'Verbal Accuracy',
      q: 'Choose the right word: “Scarcely had the presentation begun ___ the screen froze.”',
      choices: ['than', 'then', 'when', 'that'],
      ans: 2,
      explain: '“Scarcely” and “hardly” always pair with “when”, never “than”.'
    },
    {
      id: 'cap-m1-15',
      company: 'Capgemini',
      topic: 'Verbal Accuracy',
      q: 'What does the idiom “cut corners” mean?',
      choices: ['Arrive early', 'Work overtime', 'Cancel a plan', 'Lower quality to save time or cost'],
      ans: 3,
      explain: 'To “cut corners” is to do something hastily or cheaply by skipping important steps.'
    }
  ]
};

// Number answers fall anywhere by size, not only in the middle.
Object.values(PLACEMENT_QUESTIONS).flat().forEach(evenOut);
