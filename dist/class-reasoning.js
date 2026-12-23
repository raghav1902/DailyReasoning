// Grade-band Logical Reasoning and Verbal Ability lessons for Classes 1–12.

export const classReasoningLessons = [
  {
    id: 'class-logic-primary',
    title: 'Patterns and odd one out',
    pillar: 'logic',
    skillId: 'logic',
    rule: 'Check what repeats or grows by the same step',
    concept: [
      'Before choosing the next item in a pattern, say the rule out loud: does the number go up by 2 each time, or do two shapes trade places?',
      'To spot the odd one out in a group of four, find what three items share (all fruits, all even numbers, or all 4-sided shapes) and pick the one that breaks the group rule.'
    ],
    trap: 'Do not look only at the last item—check at least three neighbours to make sure your pattern rule fits every step.',
    formulas: [
      { name: 'Repeating pattern', expr: 'A, B, A, B → next is A', note: 'Find the shortest block that repeats without changing.' },
      { name: 'Odd one out', expr: '3 share one group trait · 1 differs', note: 'Check category, size, or odd/even property.' }
    ],
    examples: [
      { q: 'What comes next: 2, 4, 6, 8, __?', steps: ['Check the jump between numbers: 2 → 4 (+2), 4 → 6 (+2), 6 → 8 (+2).', 'Add 2 to 8 to get 10.'], ans: '10' },
      { q: 'Which word does NOT belong: Apple, Banana, Chair, Mango?', steps: ['Apple, Banana, and Mango are all fruits.', 'Chair is furniture, so Chair is the odd one out.'], ans: 'Chair' },
      { q: 'Continue the shape pattern: Circle, Square, Circle, Square, __.', steps: ['The two-shape block Circle–Square repeats.', 'After Square, the block starts again with Circle.'], ans: 'Circle' }
    ],
    levels: {
      1: [
        { q: 'What comes next: 5, 10, 15, 20, __?', choices: ['22', '25', '30', '24'], ans: 1, explain: 'Each step adds 5: 20 + 5 = 25.' },
        { q: 'Which item does NOT belong: Dog, Cat, Bus, Cow?', choices: ['Dog', 'Cat', 'Bus', 'Cow'], ans: 2, explain: 'Dog, Cat, and Cow are animals; Bus is a vehicle.' },
        { q: 'Continue the pattern: Star, Moon, Star, Moon, __.', choices: ['Sun', 'Star', 'Moon', 'Cloud'], ans: 1, explain: 'The repeating pair is Star, Moon, so Star comes next.' },
        { q: 'What comes next: 1, 3, 5, 7, __?', choices: ['8', '9', '10', '11'], ans: 1, explain: 'These are odd numbers increasing by +2 each time: 7 + 2 = 9.' },
        { q: 'Which number is the odd one out: 2, 4, 7, 8?', choices: ['2', '4', '7', '8'], ans: 2, explain: '2, 4, and 8 are even numbers; 7 is the only odd number.' }
      ],
      2: [
        { q: 'What comes next: 20, 18, 16, 14, __?', choices: ['13', '12', '10', '11'], ans: 1, explain: 'The pattern counts down by 2 each step: 14 − 2 = 12.' },
        { q: 'Complete the pattern: A, B, C, A, B, C, A, __.', choices: ['A', 'B', 'C', 'D'], ans: 1, explain: 'The three-letter block A, B, C repeats, so B follows A.' },
        { q: 'Which shape does NOT belong: Square, Triangle, Rectangle, Blue?', choices: ['Square', 'Triangle', 'Rectangle', 'Blue'], ans: 3, explain: 'Square, Triangle, and Rectangle are shapes, while Blue is a colour.' },
        { q: 'Find the missing number: 3, 6, __, 12, 15.', choices: ['8', '9', '10', '11'], ans: 1, explain: 'Each step adds 3: 6 + 3 = 9, and 9 + 3 = 12.' },
        { q: 'Maya is taller than Kabir. Kabir is taller than Anu. Who is shortest?', choices: ['Maya', 'Kabir', 'Anu', 'Cannot tell'], ans: 2, explain: 'Order from tallest to shortest is Maya → Kabir → Anu, so Anu is shortest.' }
      ],
      3: [
        { q: 'What comes next: 1, 2, 4, 7, 11, __?', choices: ['14', '15', '16', '17'], ans: 2, explain: 'The jumps grow by 1 each time (+1, +2, +3, +4, +5): 11 + 5 = 16.' },
        { q: 'Three friends stand in a line. Dev is in front of Riya, and Sam is behind Riya. Who is first?', choices: ['Dev', 'Riya', 'Sam', 'None'], ans: 0, explain: 'Front to back order is Dev, then Riya, then Sam, so Dev is first.' },
        { q: 'Which does NOT belong: Spoon, Fork, Plate, Pillow?', choices: ['Spoon', 'Fork', 'Plate', 'Pillow'], ans: 3, explain: 'Spoon, Fork, and Plate are used for eating; Pillow belongs on a bed.' },
        { q: 'Continue the alternating pattern: 10, 1, 10, 2, 10, 3, 10, __.', choices: ['10', '4', '5', '3'], ans: 1, explain: 'Every second number stays 10, while the other numbers count 1, 2, 3, 4.' },
        { q: 'If Monday is Day 1 and Tuesday is Day 2, what day is Day 5?', choices: ['Thursday', 'Friday', 'Saturday', 'Wednesday'], ans: 1, explain: 'Counting from Monday (1): Tuesday (2), Wednesday (3), Thursday (4), Friday (5).' }
      ]
    }
  },
  {
    id: 'class-logic-upper',
    title: 'Number puzzles and directions',
    pillar: 'logic',
    skillId: 'logic',
    rule: 'Track turns and step differences one move at a time',
    concept: [
      'When solving compass problems, picture facing North first: one right turn faces East, another right turn faces South, and a third faces West.',
      'For growing number sequences, write the difference between adjacent terms beneath the gaps—second-step patterns reveal themselves immediately.'
    ],
    trap: 'Do not confuse left and right after turning around—always turn relative to the direction you currently face.',
    formulas: [
      { name: 'Compass turns', expr: 'N →(R) E →(R) S →(R) W →(R) N', note: 'Four 90° turns bring you back to your starting direction.' },
      { name: 'Code shift', expr: 'A=1, B=2, C=3, ... Z=26', note: 'Check if every letter shifts by the same number of places.' }
    ],
    examples: [
      { q: 'You face North and turn right once. Which direction are you facing?', steps: ['On a compass, East is 90° clockwise (to the right) of North.', 'Turning right from North leaves you facing East.'], ans: 'East' },
      { q: 'Find the next number: 4, 7, 11, 16, 22, __.', steps: ['Write the gaps: +3, +4, +5, +6.', 'The next gap is +7, so 22 + 7 = 29.'], ans: '29' },
      { q: 'If CAT is coded as DBU (each letter +1), how is DOG coded?', steps: ['Shift each letter forward by 1: D→E, O→P, G→H.', 'Combining them gives EPH.'], ans: 'EPH' }
    ],
    levels: {
      1: [
        { q: 'You face East and turn left 90°. Which direction do you face now?', choices: ['North', 'South', 'West', 'East'], ans: 0, explain: 'Turning 90° anti-clockwise (left) from East points North.' },
        { q: 'Find the next number: 6, 12, 18, 24, __.', choices: ['28', '30', '32', '26'], ans: 1, explain: 'Each step adds 6: 24 + 6 = 30.' },
        { q: 'If A = 1, B = 2, C = 3, what is the sum of B + C?', choices: ['4', '5', '6', '7'], ans: 1, explain: 'B = 2 and C = 3, so 2 + 3 = 5.' },
        { q: 'Which word does NOT belong: Circle, Cube, Sphere, Cylinder?', choices: ['Circle', 'Cube', 'Sphere', 'Cylinder'], ans: 0, explain: 'Cube, Sphere, and Cylinder are 3D solids; Circle is a flat 2D shape.' },
        { q: 'Today is Wednesday. What day will it be 3 days later?', choices: ['Friday', 'Saturday', 'Sunday', 'Thursday'], ans: 1, explain: 'Count 3 days after Wednesday: Thursday (1), Friday (2), Saturday (3).' }
      ],
      2: [
        { q: 'Walk 4 km North, then 3 km East. Which direction are you from the start?', choices: ['North-West', 'North-East', 'South-East', 'South-West'], ans: 1, explain: 'Moving North and then East puts you North-East of your starting point.' },
        { q: 'Find the next term: 3, 6, 12, 24, __.', choices: ['36', '42', '48', '30'], ans: 2, explain: 'Each number doubles the previous one: 24 × 2 = 48.' },
        { q: 'If PEN is coded as QFO (+1 per letter), how is BOOK coded?', choices: ['CPPL', 'CNNL', 'CQQL', 'BPPL'], ans: 0, explain: 'Shift each letter by +1: B→C, O→P, O→P, K→L → CPPL.' },
        { q: 'In a row of 9 children, Tara is 4th from the left. What is her position from the right?', choices: ['5th', '6th', '7th', '4th'], ans: 1, explain: 'Position from right = 9 − 4 + 1 = 6th (5 children sit to her right).' },
        { q: 'Find the missing number: 50, 45, 39, 32, __.', choices: ['24', '25', '26', '23'], ans: 0, explain: 'Differences are −5, −6, −7; next subtract 8: 32 − 8 = 24.' }
      ],
      3: [
        { q: 'Ravi faces South, turns right, then turns right again. Which direction does he face now?', choices: ['North', 'East', 'West', 'South'], ans: 0, explain: 'Two 90° right turns equal a 180° half-turn, reversing South to North.' },
        { q: 'Find the missing number: 2, 5, 11, 23, __.', choices: ['44', '46', '47', '49'], ans: 2, explain: 'Each step doubles and adds 1 (×2 + 1): 23 × 2 + 1 = 47.' },
        { q: 'If 14th March is a Monday, what day is 21st March?', choices: ['Sunday', 'Monday', 'Tuesday', 'Wednesday'], ans: 1, explain: '21 − 14 = 7 days, which is exactly 1 full week later, so it is Monday again.' },
        { q: 'Four boxes hold Red, Blue, Green, and Yellow balls. Red is heavier than Blue; Green is lighter than Blue; Yellow is heavier than Red. Which is heaviest?', choices: ['Red', 'Blue', 'Green', 'Yellow'], ans: 3, explain: 'Order from heaviest to lightest: Yellow > Red > Blue > Green, so Yellow is heaviest.' },
        { q: 'If SUN = 54 (19 + 21 + 14), what is CAT (C=3, A=1, T=20)?', choices: ['23', '24', '25', '26'], ans: 1, explain: 'Add the alphabet positions: 3 + 1 + 20 = 24.' }
      ]
    }
  },
  {
    id: 'class-logic-middle',
    title: 'Series, coding and compass logic',
    pillar: 'logic',
    skillId: 'logic',
    rule: 'Write letter shifts and net North-South / East-West moves',
    concept: [
      'When someone walks along several compass legs, combine North with South and East with West separately before finding the final straight-line distance.',
      'In letter-and-number coding, test whether the shift stays constant (+2), alternates (+1, −1), or reverses word order.'
    ],
    trap: 'Never add East and North distances directly—perpendicular legs form a right triangle where the hypotenuse is shorter than the sum of legs.',
    formulas: [
      { name: 'Net displacement', expr: 'd = √(Δx² + Δy²)', note: 'Find net East-West (Δx) and North-South (Δy) first.' },
      { name: '3-4-5 right triangle', expr: '3² + 4² = 5²', note: 'Common scaled right triangles: 3-4-5, 6-8-10, 5-12-13.' }
    ],
    examples: [
      { q: 'Walk 6 m East, then 8 m North. How far are you from the starting point?', steps: ['East and North legs meet at 90°.', 'Use Pythagoras: √(6² + 8²) = √(36 + 64) = √100 = 10 m.'], ans: '10 m' },
      { q: 'Find the next number: 3, 7, 13, 21, 31, __.', steps: ['Differences between terms are +4, +6, +8, +10.', 'Add the next even difference +12: 31 + 12 = 43.'], ans: '43' },
      { q: 'If MIND is coded as NJOE, how is LOGIC coded?', steps: ['Every letter shifts forward by +1 (M→N, I→J, N→O, D→E).', 'Apply +1 to LOGIC: L→M, O→P, G→H, I→J, C→D → MPHJD.'], ans: 'MPHJD' }
    ],
    levels: {
      1: [
        { q: 'Find the next term: 4, 9, 16, 25, __.', choices: ['32', '34', '36', '49'], ans: 2, explain: 'These are squares 2², 3², 4², 5², so next is 6² = 36.' },
        { q: 'Walk 5 m North, 4 m East, then 5 m South. How far are you from start?', choices: ['4 m', '5 m', '9 m', '14 m'], ans: 0, explain: '5 m North and 5 m South cancel out, leaving 4 m East of the start.' },
        { q: 'If BIRD is coded as CJSE (+1 shift), how is FISH coded?', choices: ['GJTI', 'GJSH', 'FITI', 'HJTI'], ans: 0, explain: 'Shift each letter +1: F→G, I→J, S→T, H→I → GJTI.' },
        { q: 'Which term does NOT fit the pattern: 2, 6, 12, 20, 29, 42?', choices: ['6', '12', '29', '42'], ans: 2, explain: 'Differences should be +4, +6, +8, +10, +12 (so 20 + 10 = 30, not 29).' },
        { q: 'Pointing to a photo, Kabir says, "He is the only son of my father." Who is in the photo?', choices: ['Kabir himself', 'Kabir’s brother', 'Kabir’s cousin', 'Kabir’s uncle'], ans: 0, explain: 'The only son of Kabir’s father is Kabir himself.' }
      ],
      2: [
        { q: 'Walk 8 m West, then 6 m South. What is the shortest distance back to start?', choices: ['10 m', '12 m', '14 m', '2 m'], ans: 0, explain: 'By Pythagoras, √(8² + 6²) = √100 = 10 m.' },
        { q: 'If CODE is written backward as EDOC, how is SMART written using the same rule?', choices: ['TRAMS', 'TARMS', 'TSMAR', 'MRATS'], ans: 0, explain: 'Reversing the letters of SMART gives TRAMS.' },
        { q: 'Find the missing term: B2, D4, F6, H8, __.', choices: ['I9', 'J10', 'K11', 'J12'], ans: 1, explain: 'Letters skip one each step (B, D, F, H, J) and numbers match position (2, 4, 6, 8, 10) → J10.' },
        { q: 'All roses are flowers. Some flowers are red. Which MUST be true?', choices: ['All roses are red', 'Some roses are red', 'All roses are flowers', 'No flower is red'], ans: 2, explain: 'Only "All roses are flowers" is guaranteed directly by the first statement.' },
        { q: 'Four books are stacked. Maths is above Science; English is below History; Science is above History. Which is on top?', choices: ['Maths', 'Science', 'History', 'English'], ans: 0, explain: 'Top to bottom order is Maths > Science > History > English, so Maths is on top.' }
      ],
      3: [
        { q: 'A clock shows 3:00. What is the angle between the hour and minute hands?', choices: ['60°', '90°', '120°', '45°'], ans: 1, explain: 'Each hour mark is 30° apart; 3 hours × 30° = 90°.' },
        { q: 'Find the next number: 1, 1, 2, 3, 5, 8, 13, __.', choices: ['18', '20', '21', '26'], ans: 2, explain: 'Each term equals the sum of the previous two (Fibonacci): 8 + 13 = 21.' },
        { q: 'In a code, +1 and −1 alternate: CAT → DZU (C+1, A−1, T+1). How is DOG coded?', choices: ['EPH', 'ENF', 'ENH', 'CPF'], ans: 2, explain: 'Apply +1, −1, +1: D+1=E, O−1=N, G+1=H → ENH.' },
        { q: 'A is B’s sister. C is B’s mother. D is C’s father. How is A related to D?', choices: ['Daughter', 'Granddaughter', 'Sister', 'Niece'], ans: 1, explain: 'D is C’s father and C is A’s mother, so A is D’s granddaughter.' },
        { q: 'How many squares are on a 2×2 grid (including the big outer square)?', choices: ['4', '5', '6', '8'], ans: 1, explain: 'There are four 1×1 small squares plus one 2×2 outer square = 5 squares total.' }
      ]
    }
  },
  {
    id: 'class-logic-senior',
    title: 'Deduction, sets and truth logic',
    pillar: 'logic',
    skillId: 'logic',
    rule: 'Only accept conclusions true in EVERY valid diagram',
    concept: [
      'A deductive conclusion is valid only if there is zero counterexample consistent with all premises. Draw overlapping circles (Venn diagrams) to test edge cases.',
      'For conditional statements ("If P, then Q"), the contrapositive ("If not Q, then not P") is always logically equivalent, whereas the converse ("If Q, then P") is NOT.'
    ],
    trap: 'Never assume "If P then Q" implies "If Q then P"—rain makes the ground wet, yet a wet ground could come from a sprinkler.',
    formulas: [
      { name: 'Contrapositive rule', expr: '(P ⇒ Q) ⇔ (¬Q ⇒ ¬P)', note: 'Flip AND negate both sides to preserve truth.' },
      { name: 'Set inclusion (2 sets)', expr: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', note: 'Subtract the overlap once so it is not counted twice.' }
    ],
    examples: [
      { q: 'Premise: "If a number ends in 0, it is divisible by 5." Which statement must be true?', steps: ['Use the contrapositive (flip and negate both parts).', '"If a number is not divisible by 5, it does not end in 0" must always hold.'], ans: 'If not divisible by 5, it does not end in 0' },
      { q: 'In a class of 30, 18 play chess and 16 play carrom. Every student plays at least one. How many play both?', steps: ['Add individual counts: 18 + 16 = 34.', 'Subtract total students to find overlap: 34 − 30 = 4.'], ans: '4' },
      { q: 'All laptops are devices. No device is fragile. What follows?', steps: ['Laptops lie inside Devices, which sits completely outside Fragile.', 'Therefore, no laptop is fragile.'], ans: 'No laptop is fragile' }
    ],
    levels: {
      1: [
        { q: 'All squares are rectangles. All rectangles have 4 sides. What MUST follow?', choices: ['All 4-sided shapes are squares', 'All squares have 4 sides', 'No rectangle is a square', 'Some squares have 3 sides'], ans: 1, explain: 'By chain inclusion (Squares ⊂ Rectangles ⊂ 4-sided shapes), all squares have 4 sides.' },
        { q: 'In a club of 25, 15 take Robotics and 14 take Debate (everyone joins at least one). How many join both?', choices: ['2', '4', '5', '6'], ans: 1, explain: 'n(A ∩ B) = 15 + 14 − 25 = 4.' },
        { q: 'Premise: "If it is a weekday, the library opens at 8 AM." Today the library did NOT open at 8 AM. What follows?', choices: ['Today is not a weekday', 'Today is Monday', 'The library is closed forever', 'It is raining'], ans: 0, explain: 'By contrapositive (¬Q ⇒ ¬P), if it did not open at 8 AM, today cannot be a weekday.' },
        { q: 'Some athletes are scholars. All scholars read daily. Which MUST be true?', choices: ['All athletes read daily', 'Some athletes read daily', 'No scholar is an athlete', 'All readers are athletes'], ans: 1, explain: 'The athletes who are scholars must also read daily, so at least some athletes read daily.' },
        { q: 'Question: Is x > 5? Statement I: x > 7. Statement II: x < 10. Which is sufficient?', choices: ['Statement I alone', 'Statement II alone', 'Both needed together', 'Neither is sufficient'], ans: 0, explain: 'Any number > 7 is automatically > 5, so Statement I alone guarantees Yes; II allows x = 2 or 8.' }
      ],
      2: [
        { q: 'In a survey of 40 students, 22 like Physics, 18 like Chemistry, and 6 like both. How many like NEITHER?', choices: ['4', '6', '8', '10'], ans: 1, explain: 'Union = 22 + 18 − 6 = 34 students like at least one; 40 − 34 = 6 like neither.' },
        { q: 'No metal is a gas. Some conductors are gases. Which conclusion is valid?', choices: ['No metal is a conductor', 'Some conductors are not metals', 'All metals are conductors', 'All conductors are gases'], ans: 1, explain: 'The conductors that are gases cannot be metals, so some conductors are not metals.' },
        { q: 'Three switches A, B, C control a lamp. Exactly one of these statements is true: (1) A is on, (2) B is off, (3) A is off. Which statement must be false?', choices: ['(2) must be false', '(1) must be false', '(3) must be false', 'Both (1) and (3) are true'], ans: 0, explain: 'One of (1) or (3) is always true since A is either on or off; since only one statement is true, (2) must be false.' },
        { q: 'Which statement is logically equivalent to "If P, then Q"?', choices: ['If Q, then P', 'If not P, then not Q', 'If not Q, then not P', 'P and not Q'], ans: 2, explain: 'Only the contrapositive (If not Q, then not P) is always logically equivalent to If P, then Q.' },
        { q: 'Question: What is integer n? I: n² = 16. II: n > 0. Which is sufficient?', choices: ['I alone', 'II alone', 'I and II together', 'Neither'], ans: 2, explain: 'I alone gives +4 or −4; combining with II (n > 0) uniquely gives n = 4.' }
      ],
      3: [
        { q: 'At a science fair, 50 students attend: 30 enter Coding, 25 enter Design, and 5 enter neither. How many enter BOTH?', choices: ['5', '10', '12', '15'], ans: 1, explain: '45 students enter at least one event, so Both = 30 + 25 − 45 = 10.' },
        { q: 'Only members can reserve courts. Priya reserved a court. Which MUST follow?', choices: ['All members reserve courts', 'Priya is a member', 'Non-members never visit', 'Priya plays every day'], ans: 1, explain: '"Only members can reserve" means reserving ⇒ member. Since Priya reserved, Priya is a member.' },
        { q: 'Four runners P, Q, R, S finish without ties. P beats Q; R beats S; S beats P. Who finished 1st?', choices: ['P', 'Q', 'R', 'S'], ans: 2, explain: 'Order is R > S > P > Q, so R finished 1st.' },
        { q: 'If "All A are B" is FALSE, which statement MUST be true?', choices: ['No A is B', 'Some A are not B', 'All B are A', 'Some B are not A'], ans: 1, explain: 'The logical negation of "All A are B" is "At least one A is not B" (Some A are not B).' },
        { q: 'Statement: "Every candidate who scored 90%+ was shortlisted." Which contradicts this?', choices: ['Meera scored 85% and was shortlisted', 'Arjun scored 92% and was not shortlisted', 'Dev scored 80% and was not shortlisted', 'All shortlisted candidates scored 90%+'], ans: 1, explain: 'Finding even one 90%+ scorer (Arjun at 92%) who was not shortlisted disproves the universal claim.' }
      ]
    }
  },
  {
    id: 'class-verbal-primary',
    title: 'Word pairs and opposites',
    pillar: 'verbal',
    skillId: 'words',
    rule: 'Match the word meaning or exact opposite in context',
    concept: [
      'Antonyms are true opposites—like Hot and Cold, or Fast and Slow—while synonyms share nearly the same meaning, like Big and Large.',
      'When filling a blank in a short sentence, read the whole sentence aloud in your head to check which word fits the meaning.'
    ],
    trap: 'Do not pick a word just because it rhymes or looks similar—check whether the prompt asks for a SAME meaning or an OPPOSITE.',
    formulas: [
      { name: 'Opposite check', expr: 'Happy ↔ Sad · Early ↔ Late', note: 'Opposite words sit at opposite ends of a scale.' },
      { name: 'Category match', expr: 'Robin : Bird :: Oak : Tree', note: 'Match the exact item-to-group link.' }
    ],
    examples: [
      { q: 'What is the opposite of "Empty"?', steps: ['"Empty" means nothing is inside.', 'The opposite—completely filled—is "Full".'], ans: 'Full' },
      { q: 'Choose the word closest in meaning to "Quick":', steps: ['"Quick" describes moving or acting in very little time.', '"Fast" shares the same meaning.'], ans: 'Fast' },
      { q: 'Complete the sentence: "Put on your coat because it is ___ outside."', steps: ['You wear a coat to stay warm.', '"Cold" fits the reason for wearing a coat.'], ans: 'Cold' }
    ],
    levels: {
      1: [
        { q: 'What is the opposite of "Tall"?', choices: ['Long', 'Short', 'Wide', 'High'], ans: 1, explain: 'Short is the direct opposite of Tall.' },
        { q: 'Choose the word closest in meaning to "Glad":', choices: ['Angry', 'Happy', 'Tired', 'Quiet'], ans: 1, explain: 'Glad and Happy both mean feeling pleased.' },
        { q: 'Fill the blank: "The sun rises in the ___."', choices: ['Night', 'Morning', 'Winter', 'Box'], ans: 1, explain: 'The sun rises at the start of the day in the morning.' },
        { q: 'Which word is an animal?', choices: ['Table', 'Mango', 'Tiger', 'Cloud'], ans: 2, explain: 'Tiger is an animal; the others are furniture, fruit, and weather.' },
        { q: 'What is the opposite of "Open"?', choices: ['Near', 'Closed', 'Clean', 'Bright'], ans: 1, explain: 'Closed is the opposite of Open.' }
      ],
      2: [
        { q: 'Bird is to Fly as Fish is to ___.', choices: ['Walk', 'Swim', 'Climb', 'Jump'], ans: 1, explain: 'Birds move through air by flying; fish move through water by swimming.' },
        { q: 'What is the opposite of "Polite"?', choices: ['Kind', 'Rude', 'Neat', 'Brave'], ans: 1, explain: 'Rude means impolite, the opposite of Polite.' },
        { q: 'Choose the word closest in meaning to "Tiny":', choices: ['Huge', 'Small', 'Loud', 'Heavy'], ans: 1, explain: 'Tiny means very small.' },
        { q: 'Fill the blank: "We use an umbrella when it ___."', choices: ['Rains', 'Sleeps', 'Reads', 'Sings'], ans: 0, explain: 'An umbrella keeps you dry when it rains.' },
        { q: 'What is the plural of "Child"?', choices: ['Childs', 'Children', 'Childes', 'Childrens'], ans: 1, explain: 'Child has the irregular plural Children.' }
      ],
      3: [
        { q: 'Doctor : Hospital :: Teacher : ___.', choices: ['Market', 'School', 'Station', 'Garden'], ans: 1, explain: 'A doctor works in a hospital; a teacher works in a school.' },
        { q: 'Choose the best word: "The tortoise moved slowly, ___ the hare ran fast."', choices: ['while', 'because', 'so', 'unless'], ans: 0, explain: '"While" shows contrast between the slow tortoise and fast hare.' },
        { q: 'What is the opposite of "Ancient"?', choices: ['Old', 'Modern', 'Broken', 'Quiet'], ans: 1, explain: 'Ancient means very old; Modern means new or present-day.' },
        { q: 'Choose the word closest in meaning to "Brave":', choices: ['Scared', 'Courageous', 'Careless', 'Slow'], ans: 1, explain: 'Brave and Courageous both mean facing fear with strength.' },
        { q: 'Which sentence is written correctly?', choices: ['She have two pens.', 'She has two pens.', 'She having two pens.', 'She are two pens.'], ans: 1, explain: 'With singular subject "She", use the singular verb "has".' }
      ]
    }
  },
  {
    id: 'class-verbal-upper',
    title: 'Analogies and context clues',
    pillar: 'verbal',
    skillId: 'words',
    rule: 'Name the link between pair 1, then test pair 2 in the same order',
    concept: [
      'When solving word analogies (A : B :: C : D), build a short bridge sentence for A and B first—such as "A is a tool used by B"—then plug C and D into the exact same sentence.',
      'Unknown words in a paragraph leave clues nearby: look for examples, definitions, or contrast words like "however" and "unlike".'
    ],
    trap: 'Keep the direction identical: "Brush : Painter" (tool : user) matches "Hammer : Carpenter", NOT "Carpenter : Hammer".',
    formulas: [
      { name: 'Analogy bridge', expr: 'A [verb] B :: C [same verb] D', note: 'Never reverse the order of the second pair.' },
      { name: 'Contrast clue', expr: '"Unlike" / "However" → opposite trait', note: 'Contrast words flip the tone of the missing word.' }
    ],
    examples: [
      { q: 'Pen : Write :: Knife : ___.', steps: ['Bridge: A Pen is used to Write.', 'Apply the same bridge: A Knife is used to Cut.'], ans: 'Cut' },
      { q: '"Unlike his noisy brother, Aarav was very ___ in class." Pick the best fit.', steps: ['"Unlike" signals an opposite to "noisy".', '"Quiet" is the direct opposite of noisy.'], ans: 'Quiet' },
      { q: 'What does "fragile" mean in: "Handle the fragile glass vase gently so it does not break"?', steps: ['The clue "so it does not break" explains what fragile means.', '"Fragile" means easily broken.'], ans: 'Easily broken' }
    ],
    levels: {
      1: [
        { q: 'Library : Books :: Bakery : ___.', choices: ['Bread', 'Shoes', 'Paint', 'Bricks'], ans: 0, explain: 'A library holds books; a bakery makes and sells bread.' },
        { q: 'What does "arid" mean in: "Cacti grow in arid deserts with almost no rain"?', choices: ['Very dry', 'Freezing cold', 'Flooded', 'Crowded'], ans: 0, explain: 'The phrase "with almost no rain" shows arid means very dry.' },
        { q: 'Chapter : Book :: Room : ___.', choices: ['Roof', 'House', 'Door', 'Window'], ans: 1, explain: 'A chapter is a part inside a book; a room is a part inside a house.' },
        { q: 'Choose the closest synonym for "Generous":', choices: ['Selfish', 'Giving', 'Silent', 'Careful'], ans: 1, explain: 'A generous person gladly shares and gives to others.' },
        { q: 'Pick the correct word: "Neither Maya nor her friends ___ late today."', choices: ['was', 'were', 'is', 'has'], ans: 1, explain: 'With "Neither ... nor", the verb agrees with the closer noun "friends" (plural → were).' }
      ],
      2: [
        { q: 'Thermometer : Temperature :: Clock : ___.', choices: ['Weight', 'Time', 'Length', 'Speed'], ans: 1, explain: 'A thermometer measures temperature; a clock measures time.' },
        { q: '"The trail looked daunting at first, yet the hikers reached the summit easily." What does daunting mean?', choices: ['Intimidating', 'Invisible', 'Short', 'Flat'], ans: 0, explain: '"Yet ... reached easily" contrasts with daunting, meaning intimidating or hard at first.' },
        { q: 'Seed : Tree :: Caterpillar : ___.', choices: ['Leaf', 'Butterfly', 'Nest', 'Branch'], ans: 1, explain: 'A seed grows into a tree; a caterpillar develops into a butterfly.' },
        { q: 'Which word is an ANTONYM of "Scarce"?', choices: ['Rare', 'Plentiful', 'Tiny', 'Hidden'], ans: 1, explain: 'Scarce means hard to find; Plentiful means abundant.' },
        { q: 'Choose the best connector: "We packed extra water ___ the afternoon hike was long."', choices: ['although', 'because', 'unless', 'however'], ans: 1, explain: '"Because" connects the action (packing water) to its cause (the long hike).' }
      ],
      3: [
        { q: 'Chef : Recipe :: Architect : ___.', choices: ['Blueprint', 'Stove', 'Hammer', 'Brick'], ans: 0, explain: 'A chef follows or designs a recipe; an architect designs a blueprint.' },
        { q: 'Pick the sentence with correct punctuation and clarity:', choices: ['After eating the dog slept.', 'After eating, the dog slept.', 'After, eating the dog slept.', 'After eating the dog, slept.'], ans: 1, explain: 'A comma after the introductory phrase "After eating," separates it cleanly from the main clause.' },
        { q: 'In "The scientist remained sceptical until repeated tests confirmed the result", sceptical means:', choices: ['Doubtful', 'Delighted', 'Hasty', 'Unaware'], ans: 0, explain: 'Needing repeated tests before believing shows the scientist was doubtful.' },
        { q: 'Whisper : Shout :: Breeze : ___.', choices: ['Rain', 'Gale', 'Cloud', 'Frost'], ans: 1, explain: 'Whisper is a soft sound and shout is loud; breeze is a light wind and gale is a strong wind.' },
        { q: 'Arrange the sentences to make a clear story: (1) Soon the kettle whistled. (2) Mira filled the kettle with water. (3) She poured hot water into her mug.', choices: ['1-2-3', '2-1-3', '3-2-1', '2-3-1'], ans: 1, explain: 'First fill the kettle (2), then wait for it to whistle (1), then pour the hot water (3).' }
      ]
    }
  },
  {
    id: 'class-verbal-middle',
    title: 'Sentence logic and grammar checks',
    pillar: 'verbal',
    skillId: 'words',
    rule: 'Match the true subject to its verb and preserve contrast signals',
    concept: [
      'Ignore prepositional phrases between a subject and its verb: in "The box of apples is heavy", the true subject is "box" (singular), not "apples".',
      'Watch transition words carefully: "although" and "despite" signal contrast, whereas "therefore" and "consequently" signal a direct result.'
    ],
    trap: 'Do not match the verb to the nearest noun inside an "of ..." phrase—find the core subject before choosing singular or plural.',
    formulas: [
      { name: 'Subject-verb rule', expr: 'Each / Everyone / Either + singular verb', note: 'Indefinite pronouns like "each" take singular verbs (is, has).' },
      { name: 'Transition logic', expr: 'Cause → Therefore → Effect · A → Although → Opposite B', note: 'Pick connectors that match the cause-or-contrast relation.' }
    ],
    examples: [
      { q: 'Choose the right verb: "Each of the students ___ a notebook."', steps: ['Ignore "of the students"; the subject is singular "Each".', 'Singular "Each" takes "has".'], ans: 'has' },
      { q: '"___ the rain was heavy, the match continued." Choose the best opener.', steps: ['Heavy rain normally stops a match, yet it continued—that is a contrast.', '"Although" introduces a contrast clause.'], ans: 'Although' },
      { q: 'Which word best replaces "brief" in "Give a brief summary"?', steps: ['"Brief" means short and to the point.', '"Concise" preserves that exact meaning.'], ans: 'Concise' }
    ],
    levels: {
      1: [
        { q: 'Choose the correct verb: "The basket of oranges ___ on the table."', choices: ['sit', 'sits', 'are sitting', 'were'], ans: 1, explain: 'The true subject is singular "basket", so use singular "sits".' },
        { q: '"The streets were icy; ___, drivers slowed down." Pick the right connector.', choices: ['however', 'therefore', 'although', 'instead'], ans: 1, explain: 'Icy streets caused drivers to slow down, so use cause-effect connector "therefore".' },
        { q: 'Choose the closest synonym for "Reluctant":', choices: ['Eager', 'Hesitant', 'Certain', 'Careless'], ans: 1, explain: 'Reluctant means unwilling or hesitant.' },
        { q: 'Which sentence uses parallel structure?', choices: ['She likes hiking, swimming, and to bike.', 'She likes hiking, swimming, and biking.', 'She likes to hike, swimming, and bike.', 'She likes hike, swim, and biking.'], ans: 1, explain: 'All three activities share the same -ing form: hiking, swimming, and biking.' },
        { q: 'Pick the sentence with no spelling or word error:', choices: ['Their going to the lab now.', 'They’re going to the lab now.', 'There going to the lab now.', 'Theyre going to the lab now.'], ans: 1, explain: '"They’re" is the contraction for "They are".' }
      ],
      2: [
        { q: 'Find the error: "Every one of the painted tiles (A) were (B) arranged along (C) the border (D)."', choices: ['Part A', 'Part B', 'Part C', 'Part D'], ans: 1, explain: 'The subject "Every one" is singular, so Part B should be "was", not "were".' },
        { q: 'Order these sentences cleanly: (1) Finally, test the bridge with weights. (2) Sketch the span first. (3) Build the frame from craft sticks.', choices: ['1-2-3', '2-3-1', '3-2-1', '2-1-3'], ans: 1, explain: 'Sketch first (2), build next (3), and test at the end ("Finally", 1).' },
        { q: '"Even though the clue seemed ___ at first, a careful look revealed a clear pattern."', choices: ['obvious', 'obscure', 'bright', 'simple'], ans: 1, explain: '"Even though" contrasts the blank with "a clear pattern", so "obscure" (unclear) fits.' },
        { q: 'Choose the clearest wording without unnecessary repetition:', choices: ['The consensus of opinion among everyone agreed.', 'The team reached a consensus.', 'In my personal opinion I think that...', 'Return back again to the start.'], ans: 1, explain: '"Consensus" already means shared opinion; "The team reached a consensus" removes redundancy.' },
        { q: 'Which pair has the same relationship as "Scarcity : Abundance"?', choices: ['Joy : Happiness', 'Clarity : Confusion', 'Speed : Velocity', 'Dawn : Morning'], ans: 1, explain: 'Scarcity and Abundance are antonyms, just as Clarity and Confusion are antonyms.' }
      ],
      3: [
        { q: 'Choose the right verb: "Neither the coach nor the players ___ satisfied with the draw."', choices: ['was', 'were', 'is', 'has been'], ans: 1, explain: 'With "neither ... nor", the verb matches the closer subject "players" (plural → were).' },
        { q: 'Read: "City buses switched to electric batteries. Noise along main roads dropped by a third." What can be inferred?', choices: ['Electric buses eliminated all traffic', 'Switching buses likely helped reduce road noise', 'No cars use main roads now', 'Electric buses are always faster'], ans: 1, explain: 'Only a supported link to reduced noise fits without overclaiming "all traffic" or "always".' },
        { q: 'Order into a paragraph: (1) Thus, small daily habits beat rare cramming. (2) Memory fades quickly without review. (3) Short spaced sessions rebuild recall each time.', choices: ['2-3-1', '1-2-3', '3-1-2', '2-1-3'], ans: 0, explain: 'State the problem (2), explain the fix (3), and conclude with "Thus" (1).' },
        { q: 'Choose the word that fits BOTH blanks: "The umpire made a ___ decision" and "She has ___ hair and blue eyes".', choices: ['sharp', 'fair', 'broad', 'loud'], ans: 1, explain: '"Fair" has two meanings here: a fair decision is a just one, and fair hair is light in colour.' },
        { q: 'In "The speaker’s concise remarks left plenty of time for questions", what does concise mean?', choices: ['Long-winded', 'Brief and clear', 'Confusing', 'Unprepared'], ans: 1, explain: 'Leaving time for questions shows the remarks were brief and clear (concise).' }
      ]
    }
  },
  {
    id: 'class-verbal-senior',
    title: 'Argument structure and inference',
    pillar: 'verbal',
    skillId: 'words',
    rule: 'Separate what the passage proves from outside assumptions',
    concept: [
      'A valid inference must follow strictly from the evidence in the passage—reject choices containing extreme words ("always", "never", "proves") when the text states a moderate trend.',
      'To spot an argument’s hidden assumption, look for the unstated bridge connecting the given evidence to the author’s conclusion.'
    ],
    trap: 'Do not pick a true-sounding real-world statement if the passage itself does not support it.',
    formulas: [
      { name: 'Inference test', expr: 'Evidence ⟹ Conclusion (zero extra leaps)', note: 'Avoid "only", "all", and "never" unless stated explicitly.' },
      { name: 'Assumption bridge', expr: 'Premise + [Hidden Assumption] = Conclusion', note: 'Negating a required assumption makes the argument fall apart.' }
    ],
    examples: [
      { q: 'Passage: "Solar panel costs fell 60% over ten years, and rooftop installations tripled." What is best supported?', steps: ['Avoid absolute claims not in text (like "coal disappeared").', 'Lower costs coincided with much wider rooftop adoption.'], ans: 'Falling panel costs accompanied rapid growth in rooftop installations' },
      { q: 'Argument: "Town X added bike lanes and bike commutes rose. Thus bike lanes reduce car traffic." What is assumed?', steps: ['Rising bike commutes only cut car traffic if riders switched from cars rather than walking or taking buses.', 'So the author assumes new cyclists would otherwise have driven cars.'], ans: 'Many new cyclists previously travelled by car' },
      { q: 'Which sentence is most concise and active?', steps: ['Active voice names who acts without extra filler words.', '"The committee approved the budget" beats wordy passive forms.'], ans: 'The committee approved the budget.' }
    ],
    levels: {
      1: [
        { q: '"Libraries that extended evening hours saw 35% more student visits." Which inference is safest?', choices: ['All students prefer studying at night', 'Longer hours attracted substantially more student visits', 'Morning library visits dropped to zero', 'Every library should open 24 hours'], ans: 1, explain: 'Only "longer hours attracted more student visits" stays faithful to the 35% figure without extreme leaps.' },
        { q: 'Choose the word that best fits: "Rather than ___ the debate, the new data settled it quickly."', choices: ['prolonging', 'ending', 'solving', 'clarifying'], ans: 0, explain: '"Rather than" contrasts the blank with "settled it quickly", so "prolonging" (extending) fits.' },
        { q: 'Which option weakens: "Our store’s sales rose in December, proving our new logo brought more shoppers"?', choices: ['Logos use two colours', 'Every store sees higher holiday shopping in December', 'The store opens at 9 AM', 'Customers like receipts'], ans: 1, explain: 'Seasonal December shopping offers an alternative cause, weakening the logo claim.' },
        { q: 'Identify the main purpose of a topic sentence in a paragraph:', choices: ['List every statistic at once', 'State the central claim the paragraph develops', 'Replace the conclusion', 'Add unrelated background'], ans: 1, explain: 'A topic sentence introduces the central idea supported by the rest of the paragraph.' },
        { q: 'Which transition signals a counter-example?', choices: ['Consequently', 'Furthermore', 'Conversely', 'Specifically'], ans: 2, explain: '"Conversely" introduces an opposite or contrasting case.' }
      ],
      2: [
        { q: 'Argument: "Students who take handwritten notes score higher on recall tests; therefore laptops harm learning." What assumption is hidden?', choices: ['Laptops are heavier than notebooks', 'Note-taking format—not other differences between students—drove the score gap', 'All exams are multiple choice', 'Handwriting is always neat'], ans: 1, explain: 'To conclude laptops cause lower scores, the author must assume no confounding factor explains the gap.' },
        { q: 'Order these sentences: (1) Yet early trials showed high battery drain. (2) Engineers then redesigned the sleep chip. (3) The wearable promised week-long tracking. (4) As a result, battery life doubled.', choices: ['3-1-2-4', '1-3-2-4', '3-2-1-4', '2-1-3-4'], ans: 0, explain: 'Introduce the goal (3), pivot with "Yet" to the problem (1), show the fix (2), and end with "As a result" (4).' },
        { q: 'In "The report’s findings were corroborated by three independent labs", corroborated means:', choices: ['Contradicted', 'Confirmed', 'Delayed', 'Ignored'], ans: 1, explain: 'Independent labs backing up a finding confirm (corroborate) it.' },
        { q: 'Which choice best removes wordiness from "Due to the fact that it rained, the event was postponed"?', choices: ['Because of the fact of rain, postponement happened.', 'Because it rained, the event was postponed.', 'Owing to rain occurring, postponed was the event.', 'The event, due to raining, got postponed.'], ans: 1, explain: '"Because it rained" replaces the bloated phrase "Due to the fact that" directly.' },
        { q: 'Analogy: Hypothesis : Experiment :: Blueprint : ___?', choices: ['Rubble', 'Construction', 'Paint', 'Tool'], ans: 1, explain: 'A hypothesis guides an experiment; a blueprint guides construction.' }
      ],
      3: [
        { q: 'Read: "City A banned single-use plastic bags and saw litter drop 40%, though paper-bag manufacturing rose." Which conclusion is valid?', choices: ['Plastic bans have zero trade-offs', 'The ban reduced litter while shifting demand toward paper bags', 'Paper bags cause no emissions', 'All cities should copy City A immediately'], ans: 1, explain: 'A balanced reading captures both the 40% litter drop and the trade-off in paper-bag production.' },
        { q: 'Which finding would MOST strengthen: "Sleep deprivation slows reaction time in drivers"?', choices: ['Many people drink coffee in the morning', 'Controlled simulator tests show slower braking as hours awake increase', 'Some highways have speed cameras', 'New cars have brighter headlights'], ans: 1, explain: 'Controlled trials linking increased wakefulness directly to slower braking confirm the causal claim.' },
        { q: 'Spot the flaw: "Since 90% of top pianists own a metronome, buying a metronome guarantees piano mastery."', choices: ['Metronomes are expensive', 'It confuses correlation/tool ownership with guaranteed cause', 'Not all pianists play jazz', 'Metronomes measure tempo'], ans: 1, explain: 'Owning a tool common among experts does not by itself cause or guarantee mastery.' },
        { q: 'Choose the most precise tone word for a neutral scientific summary:', choices: ['Shockingly', 'Observed', 'Miraculously', 'Ridiculously'], ans: 1, explain: 'Scientific writing uses objective verbs like "observed" rather than emotional adverbs.' },
        { q: 'Order: (1) Without a shared standard, measurements could not be compared. (2) Early merchants weighed grain using local stones. (3) Standardized weights solved this by fixing one reference mass.', choices: ['2-1-3', '1-2-3', '3-1-2', '2-3-1'], ans: 0, explain: 'Describe the historical practice (2), identify the problem ("this", 1), then present the solution (3).' }
      ]
    }
  }
];
