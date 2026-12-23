// Original practice and worked examples. Each problem returns a prompt, value and calculation.
import {extraLessons} from './extra-lessons.js';
import {classReasoningLessons} from './class-reasoning.js';
import {schoolLessons} from './school-lessons.js';
const lessons = [
  {
    id: 'class-1', title: 'Counting on',
    concept: ['Start with the larger pile and count on once for each item you add.', 'Counting on from the bigger number saves time and cuts counting mistakes.'],
    trap: 'Do not re-count the starting group from 1—start directly at the first number and count only the added items.',
    rule: 'total = first group + second group',
    problems: [
      n => [`Mira has ${n} shells and finds 2 more. How many now?`, n+2, `${n} + 2`],
      n => [`There are ${n} red blocks and 3 blue blocks. How many blocks?`, n+3, `${n} + 3`],
      n => [`A row has ${n} beads. Add one at each end. How many now?`, n+2, `${n} + 1 + 1`]
    ]
  },
  {
    id: 'class-2', title: 'Tens and ones',
    concept: ['Bundle ten sticks into one ten; any loose sticks fill the ones place.', 'Reading tens and ones separately makes two-digit mental math fast.'],
    trap: 'Remember that 4 tens stands for 40, not 4—never add the tens digit and ones digit together as single ones.',
    rule: 'number = 10 × tens + ones',
    problems: [
      n => [`What number has ${n} tens and 3 ones?`, 10*n+3, `10 × ${n} + 3`],
      n => [`How many tens are in ${10*n}?`, n, `${10*n} ÷ 10`],
      n => [`Add one ten to ${10*n}. What is the result?`, 10*n+10, `${10*n} + 10`]
    ]
  },
  {
    id: 'class-3', title: 'Equal groups',
    concept: ['Picture rows of seats: when every row has the same size, multiplication counts all the seats at once.', 'Check whether a word problem asks for the total items or the number of equal packets.'],
    trap: 'Look for leftover adjustments ("two seats are empty")—multiply the equal groups first, then subtract or add the extra.',
    rule: 'total = groups × items per group',
    problems: [
      n => [`How many wheels on ${n} bicycles?`, 2*n, `${n} × 2`],
      n => [`Pack ${10*n} pencils into packets of ten. How many packets?`, n, `${10*n} ÷ 10`],
      n => [`There are ${n} tables with 4 seats each. Two seats are empty. How many are taken?`, 4*n-2, `4 × ${n} − 2`]
    ]
  },
  {
    id: 'class-4', title: 'Measuring a boundary',
    concept: ['Walk around the outside of a shape and add each edge once; opposite sides of a rectangle match.', 'For fencing or framing with an opening (like a gate), find the full perimeter first, then subtract the gap.'],
    trap: 'Do not confuse perimeter (distance around the edge) with area (length × width)—and never forget the factor of 2 in 2 × (L + W).',
    rule: 'perimeter = 2 × (length + width)',
    problems: [
      n => [`A square has side ${n} cm. What is its perimeter in cm?`, 4*n, `4 × ${n}`],
      n => [`A rectangle is ${n} m long and 3 m wide. How many metres around it?`, 2*(n+3), `2 × (${n} + 3)`],
      n => [`A square of side ${n} m has a 1 m gate. How many metres need fencing?`, 4*n-1, `4 × ${n} − 1`]
    ]
  },
  {
    id: 'class-5', title: 'Parts of a whole',
    concept: ['Divide the whole by the denominator to find the size of 1 equal part, then multiply by the numerator.', 'Splitting into one unit-fraction first makes mental fraction calculations effortless.'],
    trap: 'Never divide by the numerator or multiply by the denominator—the bottom number tells how many equal slices make the whole.',
    rule: 'part = whole ÷ denominator × numerator',
    problems: [
      n => [`What is half of ${10*n}?`, 5*n, `${10*n} ÷ 2`],
      n => [`What is one fifth of ${10*n}?`, 2*n, `${10*n} ÷ 5`],
      n => [`A ribbon is ${10*n} cm long. How many cm are three fifths?`, 6*n, `${10*n} ÷ 5 × 3`]
    ]
  },
  {
    id: 'class-6', title: 'Fractions on a number line',
    concept: ['Split each whole unit on the number line into equal jumps; the denominator tells how many jumps fill 1 whole.', 'When starting from a point other than 0, count the whole units between start and finish before multiplying.'],
    trap: 'Check the starting point carefully—moving from 1 to n covers (n − 1) whole units, not n.',
    rule: 'number of jumps = whole units × denominator',
    problems: [
      n => [`How many half-unit jumps reach ${n} from zero?`, 2*n, `${n} × 2`],
      n => [`How many quarter-unit jumps reach ${n} from zero?`, 4*n, `${n} × 4`],
      n => [`Start at 1 and move to ${n} in thirds. How many jumps?`, 3*(n-1), `(${n} − 1) × 3`]
    ]
  },
  {
    id: 'class-7', title: 'Integers and direction', allowNegative: true,
    concept: ['Pick one positive direction (up or right) and one negative direction (down or left). Rising adds to your starting position, even below zero.', 'To find how far temperature fell or rose, measure the total gap across zero rather than subtracting magnitudes carelessly.'],
    trap: 'Moving from +a down to −b crosses zero, so the total drop is a + b, not a − b.',
    rule: 'final position = start + signed change',
    problems: [
      n => [`From −${n} metres a lift rises ${10*n} metres. Where does it finish in metres?`, 9*n, `−${n} + ${10*n}`],
      n => [`The temperature falls from ${n} °C to −2 °C. By how many degrees did it fall?`, n+2, `${n} − (−2)`],
      n => [`Start at −${n} on a line, move right 5 and left 2. Where are you?`, 3-n, `−${n} + 5 − 2`]
    ]
  },
  {
    id: 'class-8', title: 'Balancing an equation',
    concept: ['Picture both sides of the equals sign as balanced pans: whatever operation you apply to one side, apply to the other.', 'Undo addition or subtraction before undoing multiplication or division to isolate x cleanly.'],
    trap: 'Never add or subtract a number on only one side of the equation, and always substitute your answer back into the original equation to verify.',
    rule: 'if ax + b = c, then x = (c − b) ÷ a for a ≠ 0',
    problems: [
      n => [`Solve x + 4 = ${10*n}.`, 10*n-4, `${10*n} − 4`],
      n => [`Solve 5x = ${10*n}.`, 2*n, `${10*n} ÷ 5`],
      n => [`Solve 2x + 4 = ${10*n}.`, 5*n-2, `(${10*n} − 4) ÷ 2`]
    ]
  },
  {
    id: 'class-9', title: 'Angles of a triangle',
    concept: ['The three interior angles of any flat triangle always add up to 180° (a straight line).', 'In a right triangle one angle is already 90°, so the other two add to 90°; in an isosceles triangle the two base angles are equal.'],
    trap: 'Do not confuse the single vertex angle with the two equal base angles in an isosceles triangle.',
    rule: 'A + B + C = 180°',
    problems: [
      n => [`Two angles are ${10*n}° and 40°. Find the third in degrees.`, 140-10*n, `180 − ${10*n} − 40`],
      n => [`A right triangle has another angle of ${n}°. Find the remaining angle in degrees.`, 90-n, `90 − ${n}`],
      n => [`An isosceles triangle has vertex angle ${10*n}°. Find one base angle in degrees.`, (180-10*n)/2, `(180 − ${10*n}) ÷ 2`]
    ]
  },
  {
    id: 'class-10', title: 'Arithmetic progressions',
    concept: ['Check the gap between adjacent terms: when the step d stays constant, reaching the nth term from the 1st term takes (n − 1) jumps.', 'To work backward from the nth term to the 1st term, subtract (n − 1) × d.'],
    trap: 'Using n steps instead of (n − 1) steps from the first term is the most common off-by-one error in AP questions.',
    rule: 'aₙ = a₁ + (n − 1)d',
    problems: [
      n => [`Start at 3 and add 2 each time. Find term ${n}.`, 2*n+1, `3 + (${n} − 1) × 2`],
      n => [`A sequence starts at ${n} and increases by 4. Find its fifth term.`, n+16, `${n} + 4 × 4`],
      n => [`Term ${n} is ${10*n} in a progression with difference 3. Find the first term.`, 7*n+3, `${10*n} − (${n} − 1) × 3`]
    ]
  },
  {
    id: 'class-11', title: 'Counting arrangements',
    concept: ['Fill one slot at a time and multiply the number of available choices at each step.', 'Ask whether order matters (winner vs. runner-up = ordered) or does not matter (two books on a trip = unordered, so divide by 2).'],
    trap: 'When choosing distinct items without replacement, remember to reduce the remaining options by 1 for the second choice—and divide by 2 if order does not matter.',
    rule: 'ordered pairs without replacement = n(n − 1)',
    problems: [
      n => [`Choose one of ${n} tops and one of 3 scarves. How many outfits?`, 3*n, `${n} × 3`],
      n => [`From ${n} runners choose a winner and runner-up. How many ordered results?`, n*(n-1), `${n} × (${n} − 1)`],
      n => [`Choose two different books from ${n} books. How many unordered pairs?`, n*(n-1)/2, `${n} × (${n} − 1) ÷ 2`]
    ]
  },
  {
    id: 'class-12', title: 'Rates of change',
    concept: ['The derivative f′(x) gives the exact slope—or instantaneous rate of change—of a curve at any point x.', 'Differentiate the formula first using the power rule, and only substitute the numerical x or t value afterward.'],
    trap: 'Never substitute x = value into f(x) before differentiating—the derivative of a constant number would wrongly look like 0.',
    rule: 'if f(x) = x², then f′(x) = 2x',
    problems: [
      n => [`For f(x) = x² find the slope at x = ${n}.`, 2*n, `2 × ${n}`],
      n => [`For f(x) = 3x² find f′(${n}).`, 6*n, `6 × ${n}`],
      n => [`A position is t² + 3t metres. Find the speed in m/s at t = ${n} seconds.`, 2*n+3, `2 × ${n} + 3`]
    ]
  },
  {
    id: 'throughput', title: 'Processing rates',
    concept: ['Turn every team or queue into a per-hour (or per-minute) rate before adding them together.', 'In operations and workplace capacity planning, convert partial hours like 90 minutes into 1.5 hours before multiplying by an hourly rate.'],
    trap: 'Never multiply an hourly rate directly by minutes (90), and check whether the question asks for total processed or only items passing directly.',
    rule: 'output = rate × elapsed time',
    problems: [
      n => [`A reviewer checks ${10*n} forms per hour. How many in 90 minutes?`, 15*n, `${10*n} × 1.5`],
      n => [`Two queues clear ${10*n} and ${n} tickets per hour. How many in two hours together?`, 22*n, `2 × (${10*n} + ${n})`],
      n => [`Of ${10*n} entries per hour, one fifth need review. How many pass directly in three hours?`, 24*n, `3 × ${10*n} × 4 ÷ 5`]
    ]
  },
  {
    id: 'weighted', title: 'Weighted averages',
    concept: ['When two teams or branches have different headcounts, reconstruct each group’s total (count × average) first, then divide the grand total by the combined count.', 'Notice the combined average always sits closer to the larger group’s average.'],
    trap: 'Never take the simple average of two group averages unless both groups have the exact same size.',
    rule: 'combined mean = sum of group totals ÷ combined count',
    problems: [
      n => [`One group of 10 averages ${n} and another of 10 averages ${10*n}. What is the combined mean?`, 5.5*n, `(10 × ${n} + 10 × ${10*n}) ÷ 20`],
      n => [`A batch of 5 averages ${10*n}. What is its total?`, 50*n, `5 × ${10*n}`],
      n => [`One branch has 20 orders averaging ${10*n} and another has 10 averaging ${n}. What is the combined mean?`, 7*n, `(20 × ${10*n} + 10 × ${n}) ÷ 30`]
    ]
  },
  {
    id: 'class-6-practice', title: 'Tiles and area',
    concept: ['Cover a rectangle in neat rows of unit squares: total tiles equals rows × tiles per row.', 'If you know the total area and one side, divide area by that side to recover the missing dimension.'],
    trap: 'Do not confuse area (square units: multiply length × width) with perimeter (linear units: add all sides).',
    rule: 'area = length × width',
    problems: [
      n => [`A mat has ${n} rows of 6 tiles each. How many tiles cover it?`, 6*n, `${n} × 6`],
      n => [`A rectangle covers ${10*n} square cm and is 5 cm wide. Find its length in cm.`, 2*n, `${10*n} ÷ 5`],
      n => [`Join two ${n} cm by 3 cm cards edge to edge without overlap. What area do they cover in square cm?`, 6*n, `2 × ${n} × 3`]
    ]
  },
  {
    id: 'class-7-practice', title: 'Comparing quantities',
    concept: ['Identify the original whole (100%) before computing a percentage. Dividing by 10 gives 10% instantly.', 'For a 20% discount, you can either subtract 20% from the price or multiply directly by 0.80.'],
    trap: 'Always place the original base in the denominator—never confuse the discount amount with the final sale price.',
    rule: 'percentage = part ÷ whole × 100',
    problems: [
      n => [`How much is 10% of ${10*n} rupees?`, n, `${10*n} ÷ 10`],
      n => [`A club has 20 members and ${n} cycle to school. What percentage cycle?`, 5*n, `${n} ÷ 20 × 100`],
      n => [`A book costs ${10*n} rupees. What is its price after a 20% discount?`, 8*n, `${10*n} − 2 × ${n}`]
    ]
  },
  {
    id: 'class-8-practice', title: 'Powers and exponents',
    concept: ['An exponent counts how many copies of the base are multiplied together. Multiplying matching bases adds exponents; dividing subtracts them.', 'Always keep the shared base unchanged when combining exponents.'],
    trap: 'Never multiply the bases together (2³ × 2² is 2⁵, not 4⁵) and never multiply the exponents when multiplying powers of the same base.',
    rule: 'bᵐ × bⁿ = bᵐ⁺ⁿ',
    problems: [
      n => [`Write 2^${n} × 2² as one power of 2. What is the exponent?`, n+2, `${n} + 2`],
      n => [`Write 3^${n+1} ÷ 3² as one power of 3. What is the exponent?`, n-1, `${n+1} − 2`],
      n => [`A square has side 10^${n} cm. Its area is 10 raised to which power in square cm?`, 2*n, `${n} + ${n}`]
    ]
  },
  {
    id: 'class-9-practice', title: 'Coordinates on a grid', allowNegative: true,
    concept: ['In an ordered pair (x, y), read the horizontal x-coordinate first and the vertical y-coordinate second.', 'When two points share the same y-coordinate, the horizontal distance between them is simply |x₂ − x₁|.'],
    trap: 'Moving from a negative x-coordinate across 0 to a positive x-coordinate adds their magnitudes—never forget the sign in x₂ − (−x₁).',
    rule: 'horizontal distance = |x₂ − x₁|',
    problems: [
      n => [`How far apart are (−2, 1) and (${n}, 1) in grid units?`, n+2, `${n} − (−2)`],
      n => [`From (${n}, 3) move 4 units left. What is your new x-coordinate?`, n-4, `${n} − 4`],
      n => [`A rectangle spans x = 0 to ${n} and y = 1 to 4. What is its area in square units?`, 3*n, `${n} × (4 − 1)`]
    ]
  },
  {
    id: 'class-1-practice', title: 'Number bonds to 10',
    concept: ['Pairs that add to 10—like 3 + 7 and 4 + 6—let you add and subtract mentally without counting one by one.', 'Subtracting from 10 first helps you check how many more items fill a ten-frame.'],
    trap: 'Keep both parts adding up to the whole target (10)—do not double the given part.',
    rule: 'missing partner = 10 − known part',
    problems: [
      n => [`How many more make 10 if you already have ${n}?`, 10-n, `10 − ${n}`],
      n => [`A tray has 10 slots and ${n} are filled. How many slots are open?`, 10-n, `10 − ${n}`],
      n => [`Add ${n} + 0 + 2. What is the total?`, n+2, `${n} + 2`]
    ]
  },
  {
    id: 'class-2-practice', title: 'Skip counting and place value',
    concept: ['Skip counting by 2s, 5s, or 10s jumps by equal steps on the number line.', 'In a two-digit number, the left digit shows how many tens and the right digit shows extra ones.'],
    trap: 'Check whether the step is +2, +5, or +10 before filling the next number in a skip-count chain.',
    rule: 'next term = current + constant step',
    problems: [
      n => [`Count by 5s from 0. What is step ${n}?`, 5*n, `${n} × 5`],
      n => [`What number has ${n} tens and 6 ones?`, 10*n+6, `10 × ${n} + 6`],
      n => [`Start at 2 and skip count by 2s (${n} jumps of 2). Where do you land?`, 2+2*n, `2 + 2 × ${n}`]
    ]
  },
  {
    id: 'class-3-practice', title: 'Division and fair sharing',
    concept: ['Division splits a total into equal groups or tells how many items each person gets when shared fairly.', 'You can check any division answer by multiplying: groups × items per group = total.'],
    trap: 'Never mix up the number of groups with the size of each group—multiply back to verify.',
    rule: 'share = total ÷ number of equal groups',
    problems: [
      n => [`Share ${4*n} stickers equally among 4 friends. How many does each get?`, n, `${4*n} ÷ 4`],
      n => [`Pack ${5*n} apples into bags of 5. How many bags are filled?`, n, `${5*n} ÷ 5`],
      n => [`There are ${6*n} chairs arranged in 3 equal rows. How many chairs in each row?`, 2*n, `${6*n} ÷ 3`]
    ]
  },
  {
    id: 'class-4-practice', title: 'Factors and multiples',
    concept: ['A multiple of a number lands cleanly in its times table; a factor divides that number with zero remainder.', 'Every even number is divisible by 2, and any number ending in 0 or 5 is divisible by 5.'],
    trap: 'Factors are always less than or equal to the number itself, whereas multiples grow by multiplying by 1, 2, 3, and so on.',
    rule: 'if a × b = N, then a and b are factors of N',
    problems: [
      n => [`Count in sixes from zero. What number do you reach after ${n} jumps?`, 6*n, `6 × ${n}`],
      n => [`How many times does 3 divide into ${3*n} evenly?`, n, `${3*n} ÷ 3`],
      n => [`A pattern adds 2 each step starting at 2 (2, 4, 6, ...). What is term ${n+1}?`, 2*(n+1), `2 × (${n} + 1)`]
    ]
  },
  {
    id: 'class-5-practice', title: 'Decimals and metric units',
    concept: ['Each decimal place to the right is ten times smaller: 0.1 is one tenth, and 0.01 is one hundredth.', 'To convert metres to centimetres multiply by 100; to convert kilograms to grams multiply by 1,000.'],
    trap: 'Multiply or divide by 100 for metres ↔ centimetres, not 10—there are 100 cm in 1 metre.',
    rule: '1 m = 100 cm · 1 kg = 1,000 g',
    problems: [
      n => [`How many centimetres are in ${n} metres?`, 100*n, `${n} × 100`],
      n => [`How many tenths make ${n} whole units?`, 10*n, `${n} × 10`],
      n => [`A rope is ${n} metres and 25 cm long. What is its length in centimetres?`, 100*n+25, `${n} × 100 + 25`]
    ]
  },
  {
    id: 'class-10-practice', title: 'Quadratic roots and tangents', allowNegative: false,
    concept: ['For ax² + bx + c = 0, the sum of roots is −b/a and the product of roots is c/a—no factoring needed.', 'On a circle, a tangent meets the radius at a clean 90° right angle, forming right triangles with the centre.'],
    trap: 'Do not forget the minus sign in −b/a for the sum of roots, and remember the angle between radius and tangent is always 90°.',
    rule: 'α + β = −b/a · αβ = c/a',
    problems: [
      n => [`In x² − ${n}x + ${n-1} = 0, what is the sum of the two roots?`, n, `−(−${n}) ÷ 1`],
      n => [`In x² − ${n+3}x + ${3*n} = 0, what is the product of the two roots?`, 3*n, `${3*n} ÷ 1`],
      n => [`A tangent meets a circle radius at 90°. If another angle in that right triangle is ${5*n}°, find the third angle in degrees.`, 90-5*n, `90 − ${5*n}`]
    ]
  },
  {
    id: 'class-11-practice', title: 'Sequences and probability',
    concept: ['In a geometric progression, multiply each term by the same ratio r to reach the next term.', 'For equally likely outcomes, divide the count of favourable outcomes by the total sample space.'],
    trap: 'Do not add the common ratio instead of multiplying in a geometric sequence, and always count the full sample space in the denominator.',
    rule: 'P(event) = favourable ÷ total',
    problems: [
      n => [`A geometric sequence starts at ${n} and doubles each step. What is the 3rd term?`, 4*n, `${n} × 2²`],
      n => [`A bag has ${n} red and ${n} blue marbles. If you pick 1, how many total equally likely outcomes are there?`, 2*n, `${n} + ${n}`],
      n => [`A cell culture starts at 3 and doubles every hour. How many cells are present after ${n} hours?`, 3*Math.pow(2,n), `3 × 2^${n}`]
    ]
  },
  {
    id: 'class-12-practice', title: 'Determinants and integrals', allowNegative: true,
    concept: ['For a 2×2 matrix [[a, b], [c, d]], the determinant is ad − bc (main diagonal minus anti-diagonal).', 'The definite integral of a linear function gives the signed area under the line segment.'],
    trap: 'Subtract bc in ad − bc (do not add them), and evaluate upper limit minus lower limit when computing definite integrals.',
    rule: 'det([[a, b], [c, d]]) = ad − bc',
    problems: [
      n => [`Find the determinant of [[${n}, 2], [1, 3]].`, 3*n-2, `(${n} × 3) − (2 × 1)`],
      n => [`Find the determinant of [[4, ${n}], [2, 5]].`, 20-2*n, `(4 × 5) − (${n} × 2)`],
      n => [`Evaluate the integral ∫₀^${n} 2x dx (equal to x² from 0 to ${n}).`, n*n, `${n}² − 0²`]
    ]
  }
];

function numericChoices(value, ansSlot, allowNegative) {
  const step = Math.abs(value) >= 100 ? 10 : Math.abs(value) >= 20 ? 2 : 1;
  const candidates = [
    value + step,
    value - step,
    value + 2 * step,
    value - 2 * step,
    value + 3 * step,
    value + 1,
    value - 1,
    value + 4
  ];
  const distractors = [];
  for (const cand of candidates) {
    if (cand === value) continue;
    if (!allowNegative && cand < 0) continue;
    if (!distractors.includes(cand)) distractors.push(cand);
    if (distractors.length === 3) break;
  }
  let extra = 1;
  while (distractors.length < 3) {
    const cand = value + extra * step;
    if (cand !== value && (allowNegative || cand >= 0) && !distractors.includes(cand)) distractors.push(cand);
    extra++;
  }
  const choices = Array(4);
  choices[ansSlot] = String(value);
  let idx = 0;
  for (let j = 0; j < 4; j++) {
    if (j !== ansSlot) choices[j] = String(distractors[idx++]);
  }
  return choices;
}

// Each review combines a new transfer problem with a core and an applied skill.
const reviewProblems = [
  n => [`A tray holds ${n} apples. Add 3 apples and give 1 away. How many remain?`, n+2, `${n} + 3 − 1`],
  n => [`You have ${n} ten-rupee coins and 5 one-rupee coins. After spending ₹3, how many rupees remain?`, 10*n+2, `10 × ${n} + 5 − 3`],
  n => [`A chart uses one dot for every 3 books. Two shelves each have ${n} dots. How many books do the shelves hold together?`, 6*n, `2 × ${n} × 3`],
  n => [`A beetle walks around a square of side ${n} cm at 2 cm per minute. How many minutes does one lap take?`, 2*n, `4 × ${n} ÷ 2`],
  n => [`A tank holds ${n} litres when full. How many millilitres does it contain when one quarter full?`, 250*n, `${n} × 1000 ÷ 4`],
  n => [`A rectangle has width ${n} cm. Its length and width are in the ratio 3 to 1. Find its area in square centimetres.`, 3*n*n, `(3 × ${n}) × ${n}`],
  n => [`Three morning temperatures were −${n} °C, 0 °C and ${n+3} °C. What was their mean in °C?`, 1, `(−${n} + 0 + ${n+3}) ÷ 3`],
  n => [`A straight path is drawn to a scale of 1 cm to 4 m. After walking 3 m along it, ${4*n-3} m remain. How long is the whole path on the drawing in cm?`, n, `(3 + ${4*n-3}) ÷ 4`],
  n => [`A line passes through (0, 2) and (${n}, ${2+4*n}). How much does y increase for each unit increase in x?`, 4, `(${2+4*n} − 2) ÷ ${n}`],
  n => [`A bag has 20 tickets numbered 2, 4, 6, …, 40. One is drawn at random, with each ticket equally likely. What percentage have a number greater than ${2*n}?`, 100-5*n, `(20 − ${n}) ÷ 20 × 100`],
  n => [`From ${n+1} club members, choose a pair and name one of them chair. How many outcomes are possible?`, (n+1)*n, `${n+1} possible chairs × ${n} remaining partners`],
  n => [`Two equally likely routes have distances t² and 3t² metres after t seconds. What is the expected instantaneous speed at t = ${n} seconds, in m/s?`, 4*n, `(2 × ${n} + 6 × ${n}) ÷ 2`]
];

const reviewHints = [
  'Count on for the apples added, then count back for the apple given away.',
  'Find the total value of the coins before subtracting the price.',
  'Count the dots on both shelves, then use the chart key.',
  'Find the perimeter, then divide the distance by the speed.',
  'Convert litres to millilitres, then take one quarter.',
  'Use the ratio to find the length, then multiply by the width.',
  'Add the signed temperatures and divide by the three mornings.',
  'Add the two real distances, then divide by the metres represented by one centimetre.',
  'Divide the change in y by the change in x.',
  'Count the tickets above the cutoff, then divide by 20 and multiply by 100.',
  'Choose the chair first, then choose a different partner.',
  'Differentiate each distance to get its speed. Average the two speeds because the routes are equally likely.'
];

// Two per class: the idea from the first lesson, then the idea from the applied lesson. The questions are new, so revision is not a repeat of those lessons.
const recallProblems = [
  [n => [`A nest has ${n} eggs. The hen lays 4 more. How many eggs are there now?`, n+4, `${n} + 4`, 'Say the first number, then count on once for each new egg.'],
   n => [`A box has room for 12 crayons. It has ${n} inside. How many more will fit?`, 12-n, `12 − ${n}`, 'Count on from the crayons inside until you reach 12.']],
  [n => [`Asha ties ${n} bundles of ten sticks and has 7 loose sticks. How many sticks are there?`, 10*n+7, `10 × ${n} + 7`, 'Count the bundles as tens, then add the loose sticks.'],
   n => [`A toy costs ₹${n+10}. You pay with a ₹50 note. How many rupees come back?`, 40-n, `50 − ${n+10}`, 'Count up from the price to the amount you paid.']],
  [n => [`Each van carries 6 people. How many people fill ${n} vans?`, 6*n, `${n} × 6`, 'Every van holds the same number, so multiply the vans by the people in each.'],
   n => [`On a picture graph each sun means 5 days. How many days do ${n} suns show?`, 5*n, `${n} × 5`, 'Read the key first, then multiply it by the number of pictures.']],
  [n => [`A photo is ${n+4} cm long and ${n} cm wide. How many cm of ribbon go once around it?`, 4*n+8, `2 × (${n+4} + ${n})`, 'Add the length and the width, then double the total because each side appears twice.'],
   n => [`A match starts at 3:45 and ends at 4:${n+10}. How many minutes does it last?`, n+25, `15 + ${n+10}`, 'Count the minutes up to 4:00, then add the minutes after it.']],
  [n => [`A school has ${8*n} pupils in one class. Three quarters of them walk to school. How many walk?`, 6*n, `${8*n} ÷ 4 × 3`, 'Divide by 4 to find one quarter, then take three of them.'],
   n => [`How many 200 mL glasses can you fill from ${n} litres of juice?`, 5*n, `${1000*n} ÷ 200`, 'Change the litres to millilitres, then divide by the size of one glass.']],
  [n => [`How many jumps of one fifth take you from 0 to ${n}?`, 5*n, `${n} × 5`, 'Five jumps of one fifth make 1 whole.'],
   n => [`Boys and girls in a club are in the ratio 3 to 2. The club has ${5*n} members. How many are girls?`, 2*n, `${5*n} ÷ 5 × 2`, 'The ratio has 5 equal parts in all. Find one part, then take two.']],
  [n => [`A diver is at −${n} metres and swims 6 metres further down. How many metres below the surface is the diver now?`, n+6, `${n} + 6`, 'Going down moves further from zero, so add the two distances.'],
   n => [`Five players score ${n+6}, ${n}, ${n+2}, ${n+9} and ${n+1} goals. What is the median?`, n+2, `Order the scores: ${n}, ${n+1}, ${n+2}, ${n+6}, ${n+9} → middle value`, 'Put the scores in order. The median is the one in the middle.']],
  [n => [`Solve 3x − 2 = ${3*n+1}.`, n+1, `(${3*n+1} + 2) ÷ 3`, 'Undo the subtraction first, then divide both sides by 3.'],
   n => [`A model bridge uses 1 cm for every 6 m. The model is ${n} cm long. How many metres long is the real bridge?`, 6*n, `${n} × 6`, 'Each centimetre on the model stands for 6 real metres, so multiply.']],
  [n => [`A triangle has angles of ${5*n+30}° and ${5*n+50}°. Find the third angle in degrees.`, 100-10*n, `180 − ${5*n+30} − ${5*n+50}`, 'The three angles add up to 180°, so take away the two you know.'],
   n => [`A line passes through (1, 3) and (3, ${2*n+3}). Find its slope.`, n, `(${2*n+3} − 3) ÷ (3 − 1)`, 'Divide the change in y by the change in x, taking the points in the same order.']],
  [n => [`A hall has ${n+10} seats in the first row and 2 more in each row behind it. How many seats are in the sixth row?`, n+20, `${n+10} + 5 × 2`, 'The sixth row is five steps after the first, so add the difference five times.'],
   n => [`The chance of rain tomorrow is ${3*n}%. What is the percentage chance of no rain?`, 100-3*n, `100 − ${3*n}`, 'It either rains or it does not, so the two chances add up to 100%.']],
  [n => [`A locker code is one of ${n} letters followed by one of 10 digits. How many codes are possible?`, 10*n, `${n} × 10`, 'Every letter can go with every digit, so multiply the choices.'],
   n => [`In a league ${n+2} teams each play every other team once. How many matches are there?`, (n+2)*(n+1)/2, `${n+2} × ${n+1} ÷ 2`, 'Multiplying counts each match twice, once for each team, so halve it.']],
  [n => [`For f(x) = x³ find f′(${n}).`, 3*n*n, `3 × ${n}²`, 'The power rule gives f′(x) = 3x². Put the value of x into it.'],
   n => [`A spinner pays ₹${3*n} with probability ⅓ and nothing otherwise. Find the expected payout in rupees.`, n, `⅓ × ${3*n}`, 'Multiply the payout by its probability. The other outcome adds zero.']]
];

const revisionLessons = extraLessons.map((applied, index) => {
  const grade = index + 1;
  const core = lessons.find(lesson => lesson.id === 'class-' + grade);
  const reviewed = [core, applied];
  // Each problem carries its own rule into the worked solution.
  const problems = [...recallProblems[index], n => [...reviewProblems[index](n), reviewHints[index]]];
  return {
    id: 'class-' + grade + '-revision', title: 'Class ' + grade + ' revision',
    concept: reviewed.map(lesson => lesson.concept[0]), rule: core.rule,
    trap: applied.trap, problems
  };
});

function buildLesson({id,title,concept,trap,rule,problems,sources,allowNegative=false,pillar='quant',skillId='math',formulas=null,examples=null,levels=null}) {
  const concepts = Array.isArray(concept) ? concept : [concept];
  let builtLevels = levels;
  if (!builtLevels) {
    builtLevels = {};
    for (let tier = 1; tier <= 3; tier++) {
      builtLevels[tier] = Array.from({length:5}, (_,i) => {
        const slot = (tier - 1) * 5 + i;
        const probIdx = slot % problems.length;
        const n = 2 + Math.floor(slot / problems.length);
        const res = problems[probIdx](n);
        if (res && !Array.isArray(res) && res.q) return res;
        const [q,value,method,hint = concepts[0]] = res;
        const ans = (i + tier) % 4;
        const choices = numericChoices(value, ans, allowNegative);
        return {q,choices,ans,explain:`${hint}\n${method} = ${value}.`};
      });
    }
  }
  const builtExamples = examples || problems.map(problem=>{
    const [q,value,method,hint = concepts[0]] = problem(8);
    return {q,steps:[hint,`Compute ${method} = ${value}.`],ans:String(value)};
  });
  const formulaList = formulas || [{name:title,expr:rule,note:concepts[0]}];
  return {id,title,sources,subtitle:concepts[0],concept:concepts,trap,pillar,skillId,readTime:'2 min',
    formulas:formulaList,noteTitle:'Remember',keyIdea:rule,examples:builtExamples,levels:builtLevels,drills:builtLevels[1]};
}
export const pathLessons = [...lessons,...extraLessons,...schoolLessons,...revisionLessons,...classReasoningLessons].map(buildLesson);
for (const [schoolId,adultId] of [['class-7-applied','statistical-centre'],['class-10-applied','complement-events']]) {
  pathLessons.push({...pathLessons.find(ch=>ch.id===schoolId),id:adultId});
}
