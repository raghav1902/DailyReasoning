// 5 final original solved MCQ packs (+50 verified MCQs; total 158 solved MCQs across 15 packs).
export const QUESTION_PACKS_FINAL = [
  {
    slug: 'permutations-and-probability',
    color: 'quant',
    title: 'Permutations, Combinations & Probability — 10 Solved MCQs',
    shortTitle: 'P&C & Probability',
    seoTitle: '10 Solved Permutations, Combinations & Probability Questions | DailyReasoning',
    description: 'Practice factorials, anagram counts, nCr selection, coin/dice odds, and the complement rule P(at least one) = 1 − P(none).',
    keywords: 'permutations and combinations solved questions, probability MCQ with answers, anagram factorial formula, TCS NQT P&C questions',
    quickAnswer: 'Ten verified counting and probability questions solved using nCr for groups, n! ÷ (r₁!r₂!…) for repeated-letter anagrams, and P(at least one) = 1 − P(none).',
    items: [
      { q: 'How many distinct arrangements can be made from the letters of "BOOK"?', opts: ['6', '12', '18', '24'], ans: 'B) 12', sol: '4! ÷ 2! (two O’s) = 24 ÷ 2 = 12.' },
      { q: 'In how many ways can 3 students be chosen from 7 students (order does not matter)?', opts: ['21', '35', '42', '210'], ans: 'B) 35', sol: '7C3 = (7 × 6 × 5) ÷ (3 × 2 × 1) = 35.' },
      { q: 'In how many ways can 5 distinct books sit on a shelf?', opts: ['60', '100', '120', '150'], ans: 'C) 120', sol: '5! = 5 × 4 × 3 × 2 × 1 = 120.' },
      { q: 'Two fair coins are tossed. Probability of getting at least one Head?', opts: ['1/4', '1/2', '3/4', '1'], ans: 'C) 3/4', sol: 'Complement rule: 1 − P(no head = TT) = 1 − 1/4 = 3/4.' },
      { q: 'A standard die is rolled once. Probability of rolling a prime number?', opts: ['1/6', '1/3', '1/2', '2/3'], ans: 'C) 1/2', sol: 'Primes on a die are {2, 3, 5} → 3 ÷ 6 = 1/2. (1 is NOT prime.)' },
      { q: 'Two dice are rolled. Probability that the sum equals 7?', opts: ['1/9', '1/6', '5/36', '7/36'], ans: 'B) 1/6', sol: '6 favourable pairs: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) → 6/36 = 1/6.' },
      { q: 'A bag has 3 red and 5 blue balls. Probability of drawing 1 red ball?', opts: ['3/5', '3/8', '5/8', '1/2'], ans: 'B) 3/8', sol: '3 red ÷ 8 total balls = 3/8.' },
      { q: 'How many 3-digit numbers can be formed from digits {1, 2, 3, 4} without repetition?', opts: ['12', '16', '24', '64'], ans: 'C) 24', sol: '4 choices × 3 × 2 = 24.' },
      { q: 'A committee of 2 is selected from 4 men and 2 women. Probability both are women?', opts: ['1/15', '2/15', '1/6', '1/5'], ans: 'A) 1/15', sol: '2C2 ÷ 6C2 = 1 ÷ 15.' },
      { q: 'If the probability of rain tomorrow is 0.35, what is the probability it does NOT rain?', opts: ['0.35', '0.55', '0.65', '0.75'], ans: 'C) 0.65', sol: '1 − 0.35 = 0.65.' }
    ]
  },
  {
    slug: 'averages-and-ages',
    color: 'quant',
    title: 'Averages & Age Problems — 10 Solved Practice Questions',
    shortTitle: 'Averages & Ages',
    seoTitle: '10 Solved Averages & Age Word Problems With Shortcuts | DailyReasoning',
    description: 'Practice consecutive averages, replacement shifts (old + n×Δmean), and age-difference invariance across 10 original MCQs.',
    keywords: 'averages solved questions with tricks, age problems MCQ with answers, replacement average shortcut',
    quickAnswer: 'Ten solved MCQs using the replacement rule (new = old + count × Δmean) and the invariant that two people’s age difference stays constant forever.',
    items: [
      { q: 'Average of the first 9 positive multiples of 4 (4, 8, 12, …, 36)?', opts: ['16', '18', '20', '22'], ans: 'C) 20', sol: 'Equally spaced → (first + last) ÷ 2 = (4 + 36) ÷ 2 = 20.' },
      { q: 'Average weight of 6 students is 50 kg. When a teacher joins, average rises to 52 kg. Teacher’s weight?', opts: ['60 kg', '62 kg', '64 kg', '66 kg'], ans: 'C) 64 kg', sol: 'New = 50 + 7 × 2 = 64 kg (or 7×52 − 6×50 = 364 − 300 = 64).' },
      { q: 'Average of 5 numbers is 18. If one number (22) is replaced by 32, new average?', opts: ['19', '20', '21', '22'], ans: 'B) 20', sol: 'Total increases by +10 across 5 numbers → +2 average → 18 + 2 = 20.' },
      { q: 'Sum of ages of a father and son is 50 years. 5 years ago, father was 7× the son’s age. Son’s present age?', opts: ['8', '10', '12', '15'], ans: 'B) 10 years', sol: '5 yrs ago sum = 40. Ratio 7:1 → 8 parts = 40 → son was 5 → now 10.' },
      { q: 'A is 6 years older than B. After 10 years, what will A’s age minus B’s age be?', opts: ['6', '10', '16', 'Cannot say'], ans: 'A) 6 years', sol: 'Age difference never changes over time.' },
      { q: 'Ratio of ages of P and Q is 3:4. If Q is 8 years older than P, P’s age?', opts: ['18', '24', '28', '32'], ans: 'B) 24 years', sol: '1 part = 8 yrs → P = 3 × 8 = 24.' },
      { q: 'Average of 4 consecutive even numbers is 27. What is the largest number?', opts: ['28', '30', '32', '34'], ans: 'B) 30', sol: 'Numbers sit symmetrically around 27: 24, 26, 28, 30 → largest is 30.' },
      { q: 'A batsman’s average rises from 30 to 32 after scoring 52 in his 11th match. (Check: 10×30=300, +52=352, ÷11=32.) What was his total after 10 matches?', opts: ['280', '300', '310', '320'], ans: 'B) 300', sol: '10 × 30 = 300 runs.' },
      { q: 'Average age of 3 sisters is 14. Two of them are 11 and 15. Third sister’s age?', opts: ['14', '15', '16', '17'], ans: 'C) 16', sol: 'Total = 42. Third = 42 − (11 + 15) = 16.' },
      { q: 'Class A (20 students) averages 60; Class B (30 students) averages 70. Combined average?', opts: ['64', '65', '66', '67'], ans: 'C) 66', sol: '(20×60 + 30×70) ÷ 50 = 3300 ÷ 50 = 66.' }
    ]
  },
  {
    slug: 'geometry-and-mensuration',
    color: 'visual',
    title: 'Geometry & Mensuration (2D/3D) — 10 Solved Questions',
    shortTitle: 'Geometry & Mensuration',
    seoTitle: '10 Solved Geometry & Mensuration Questions (SSC, CAT, GATE) | DailyReasoning',
    description: 'Practice polygon angles, tangent-radius right angles, similar-triangle area scaling, rhombus area, cylinder volume, and sphere scaling.',
    keywords: 'geometry mensuration solved questions, regular polygon exterior angle, cylinder volume MCQ, similar triangles area ratio',
    quickAnswer: 'Ten solved questions covering exterior angle 360°/n, r² + t² = d², area ratio = (side ratio)², rhombus (d₁×d₂)/2, and volume scaling as k³.',
    items: [
      { q: 'Each exterior angle of a regular octagon (8 sides) is:', opts: ['36°', '40°', '45°', '60°'], ans: 'C) 45°', sol: '360° ÷ 8 = 45°. Interior = 180° − 45° = 135°.' },
      { q: 'A regular polygon has interior angle 150°. How many sides does it have?', opts: ['10', '12', '14', '15'], ans: 'B) 12 sides', sol: 'Exterior = 180° − 150° = 30° → n = 360° ÷ 30° = 12.' },
      { q: 'A tangent touches a circle of radius 6 cm from an external point 10 cm from the center. Tangent length?', opts: ['6 cm', '7 cm', '8 cm', '9 cm'], ans: 'C) 8 cm', sol: 'Tangent meets radius at 90°: √(10² − 6²) = √64 = 8 cm.' },
      { q: 'Two similar triangles have sides in ratio 2:5. Ratio of their areas?', opts: ['2:5', '4:10', '4:25', '8:125'], ans: 'C) 4:25', sol: 'Area scales as square of side ratio: 2² : 5² = 4 : 25.' },
      { q: 'Area of a rhombus whose diagonals measure 10 cm and 14 cm:', opts: ['60 cm²', '70 cm²', '120 cm²', '140 cm²'], ans: 'B) 70 cm²', sol: 'A = (d₁ × d₂) ÷ 2 = (10 × 14) ÷ 2 = 70 cm².' },
      { q: 'Volume of a cylinder with radius 7 cm and height 10 cm (π = 22/7):', opts: ['1,440 cm³', '1,540 cm³', '1,640 cm³', '1,740 cm³'], ans: 'B) 1,540 cm³', sol: 'πr²h = (22/7) × 7 × 7 × 10 = 154 × 10 = 1,540 cm³.' },
      { q: 'If the radius of a sphere doubles, its volume multiplies by:', opts: ['2', '4', '6', '8'], ans: 'D) 8', sol: 'Volume scales as linear factor³ → 2³ = 8.' },
      { q: 'A rectangle of perimeter 36 cm has length twice its breadth. Area?', opts: ['64 cm²', '72 cm²', '80 cm²', '84 cm²'], ans: 'B) 72 cm²', sol: '2(2b + b) = 36 → b = 6, l = 12 → Area = 12 × 6 = 72 cm².' },
      { q: 'Hypotenuse of a right triangle with legs 5 cm and 12 cm:', opts: ['13 cm', '14 cm', '15 cm', '17 cm'], ans: 'A) 13 cm', sol: 'Pythagorean triple 5–12–13.' },
      { q: 'Sum of interior angles of a pentagon (5 sides):', opts: ['360°', '450°', '540°', '720°'], ans: 'C) 540°', sol: '(n − 2) × 180° = 3 × 180° = 540°.' }
    ]
  },
  {
    slug: 'para-jumbles-practice',
    color: 'verbal',
    title: 'Para-Jumbles Practice — 10 Solved Ordering Questions',
    shortTitle: 'Para-Jumbles Practice',
    seoTitle: '10 Solved Para-Jumbles Questions With Mandatory Pair Tricks | DailyReasoning',
    description: 'Master sentence reordering using noun→pronoun links, contrast pivots (however/yet), and chronological flow across 10 solved questions.',
    keywords: 'para jumbles solved questions, sentence rearrangement MCQ, CAT SSC IBPS para jumble tricks',
    quickAnswer: 'Lock mandatory pairs first (full noun → pronoun like he/they/this), spot opening sentences with no unresolved pronouns, and place contrast pivots ("however", "yet") right after the claim they shift.',
    items: [
      { q: 'Order: (A) It reduces careless errors quickly. (B) Keep a short error log after mocks. (C) Review those rows every Sunday.', opts: ['BAC', 'ABC', 'CAB', 'BCA'], ans: 'A) BAC', sol: 'B introduces "error log"; A refers back to it with "It"; C closes with "those rows".' },
      { q: 'Order: (A) However, passive reading feels easy. (B) Active recall boosts long-term memory. (C) So students often skip self-testing.', opts: ['BAC', 'ABC', 'CBA', 'BCA'], ans: 'A) BAC', sol: 'B states the fact; A contrasts it with "However"; C states the result ("So").' },
      { q: 'Order: (A) First, scan for easy questions. (B) Next, solve marked medium items. (C) Use a 3-pass exam strategy.', opts: ['CAB', 'ABC', 'BAC', 'CBA'], ans: 'A) CAB', sol: 'C introduces the topic broadly; A ("First") and B ("Next") sequence it.' },
      { q: 'Order: (A) This is why 7–8 hours of sleep matters. (B) During rest, memories stabilize. (C) Exhausted brains make more unit slips.', opts: ['BCA', 'ABC', 'ACB', 'CBA'], ans: 'A) BCA', sol: 'B gives the mechanism, C adds the cost of skipping rest, and A concludes with "This is why".' },
      { q: 'Order: (A) They often scramble text across columns. (B) Avoid two-column graphic resumes. (C) ATS parsers read linearly top to bottom.', opts: ['BCA', 'ABC', 'CBA', 'BAC'], ans: 'A) BCA', sol: 'B states the advice; C explains how parsers work; A ("They") names the glitch.' },
      { q: 'Order: (A) Yet many candidates guess blindly. (B) Blind guessing on −⅓ papers yields zero average gain. (C) Saving blanks beats losing extra marks.', opts: ['BAC', 'ABC', 'CBA', 'BCA'], ans: 'A) BAC', sol: 'B gives the math; A contrasts with "Yet"; C concludes.' },
      { q: 'Order: (A) There are 1,200 puzzles across 12 worlds. (B) DailyReasoning runs offline. (C) That lets students practice on commutes.', opts: ['BAC', 'ABC', 'CAB', 'BCA'], ans: 'A) BAC', sol: 'B introduces the app; A adds scale; C ("That") refers to offline use.' },
      { q: 'Order: (A) Therefore, divide raw marks by shift percentile. (B) Exam shifts vary in difficulty. (C) Raw totals alone mislead shortlists.', opts: ['BCA', 'ABC', 'CBA', 'BAC'], ans: 'A) BCA', sol: 'B states the premise; C states the problem; A ("Therefore") offers normalization.' },
      { q: 'Order: (A) In contrast, SBI PO Prelims drops sectional cutoffs. (B) IBPS PO enforces sectional minimums. (C) Both still run 20-minute timers.', opts: ['BAC', 'ABC', 'BCA', 'CBA'], ans: 'A) BAC', sol: 'B sets the baseline; A contrasts with "In contrast"; C notes the shared rule.' },
      { q: 'Order: (A) Thus, write clean 2×3 grids on rough paper. (B) Messy notes waste minutes hunting old figures. (C) Organized space improves speed and accuracy.', opts: ['BAC', 'ABC', 'CBA', 'BCA'], ans: 'A) BAC', sol: 'B names the problem; A gives the fix ("Thus"); C states the payoff.' }
    ]
  },
  {
    slug: 'reading-comprehension-passages',
    color: 'verbal',
    title: 'Reading Comprehension Mini-Passages — 10 Solved Questions',
    shortTitle: 'Reading Comprehension',
    seoTitle: '10 Solved Reading Comprehension Questions (Inference & Main Idea) | DailyReasoning',
    description: 'Practice main idea, inference, tone, and extreme-word elimination across three short original exam-style passages (10 MCQs).',
    keywords: 'reading comprehension solved passages, RC inference questions MCQ, CAT IBPS SSC reading comprehension practice',
    quickAnswer: 'Always reject options containing extreme qualifiers ("always", "never", "solely") that exceed what the passage explicitly supports. Match main-idea answers to the full paragraph scope.',
    items: [
      { q: '[Passage 1: "Highlighting textbooks feels productive because familiar words look easy. Yet recognition differs from retrieval: exams demand pulling rules out without cues. Closed-book recall drills feel rougher, which is precisely why they stick longer."] Best main idea?', opts: ['Textbooks are useless', 'Closed-book recall outperforms passive highlighting', 'Exams only test speed', 'Highlighting always destroys memory'], ans: 'B) Closed-book recall outperforms passive highlighting', sol: 'Captures the full contrast without extreme words like "useless" or "always".' },
      { q: '[Passage 1] Why does highlighting mislead learners?', opts: ['Ink fades quickly', 'Familiar words create an illusion of recall', 'Teachers ban highlighters', 'Books have too few pages'], ans: 'B) Familiar words create an illusion of recall', sol: 'Directly supported by "recognition differs from retrieval".' },
      { q: '[Passage 1] The author’s tone is best described as:', opts: ['Sarcastic', 'Analytical and practical', 'Angry', 'Uncertain'], ans: 'B) Analytical and practical', sol: 'Explains a cognitive contrast plainly without emotion.' },
      { q: '[Passage 2: "Multi-shift competitive exams cannot guarantee identical difficulty across 30 sessions. Equipercentile normalization fixes this by matching a candidate’s shift rank rather than raw marks. Tough-shift scorers often see normalized totals rise, while easy-shift totals can dip slightly."] Why is normalization needed?', opts: ['To add bonus points for fast typing', 'To adjust for varying difficulty across shifts', 'To replace negative marking', 'To double exam fees'], ans: 'B) To adjust for varying difficulty across shifts', sol: 'Explicitly stated in sentence 1–2.' },
      { q: '[Passage 2] What can be validly inferred?', opts: ['Easy-shift scores always fail cutoffs', 'A lower raw score in a hard shift can beat a higher raw score in an easy shift', 'Raw marks never matter', 'All 30 shifts have identical averages'], ans: 'B) A lower raw score in a hard shift can beat a higher raw score in an easy shift', sol: 'Supported directly by comparing shift rank across unequal shifts.' },
      { q: '[Passage 2] Which option is an extreme-word trap?', opts: ['Tough-shift scorers often rise', 'Easy-shift totals can dip slightly', 'Easy-shift scores always fail cutoffs', 'Shifts vary in difficulty'], ans: 'C) Easy-shift scores always fail cutoffs', sol: 'Uses unsupported extreme word "always".' },
      { q: '[Passage 3: "Keeping a smartphone face-down on a study desk still taxes background attention. Moving it to another room removes the visual cue entirely. Paired with 50-minute work blocks and screen-free breaks, total output rises even with fewer hours at the desk."] Best inference?', opts: ['Phone apps should be banned nationally', 'Fewer focused hours can beat longer distracted hours', 'Breaks must include short videos', 'Desk lamps prevent distraction'], ans: 'B) Fewer focused hours can beat longer distracted hours', sol: 'Matches the final sentence directly.' },
      { q: '[Passage 3] What role does moving the phone to another room serve?', opts: ['Saves battery life', 'Removes the visual cue that triggers checking', 'Improves Wi-Fi speed', 'Replaces sleep'], ans: 'B) Removes the visual cue that triggers checking', sol: 'Stated plainly in sentence 2.' },
      { q: '[Passage 3] Which break habit aligns with the author’s advice?', opts: ['Scrolling reels for 5 minutes', 'Walking briefly away from screens', 'Checking Telegram groups', 'Reading exam rumors'], ans: 'B) Walking briefly away from screens', sol: 'Matches "screen-free breaks".' },
      { q: '[Passage 3] A suitable title for Passage 3 would be:', opts: ['Buying a Better Phone', 'Environment Over Willpower for Study Focus', 'Why Exams Should Be Cancelled', 'Midnight Study Marathons'], ans: 'B) Environment Over Willpower for Study Focus', sol: 'Summarizes the central mechanism accurately.' }
    ]
  }
];
