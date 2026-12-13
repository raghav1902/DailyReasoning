// Original practice and worked examples. Each problem returns a prompt, value and calculation.
import {extraLessons} from './extra-lessons.js';
const lessons = [
  {
    id: 'class-1', title: 'Counting on',
    concept: 'Start with the larger pile and count on once for each item you add.', rule: 'total = first group + second group',
    problems: [
      n => [`Mira has ${n} shells and finds 2 more. How many now?`, n+2, `${n} + 2`],
      n => [`There are ${n} red blocks and 3 blue blocks. How many blocks?`, n+3, `${n} + 3`],
      n => [`A row has ${n} beads. Add one at each end. How many now?`, n+2, `${n} + 1 + 1`]
    ]
  },
  {
    id: 'class-2', title: 'Tens and ones',
    concept: 'Bundle ten sticks into one ten. Loose sticks fill the ones place.', rule: 'number = 10 × tens + ones',
    problems: [
      n => [`What number has ${n} tens and 3 ones?`, 10*n+3, `10 × ${n} + 3`],
      n => [`How many tens are in ${10*n}?`, n, `Group ${10*n} in tens`],
      n => [`Add one ten to ${10*n}. What is the result?`, 10*n+10, `${10*n} + 10`]
    ]
  },
  {
    id: 'class-3', title: 'Equal groups',
    concept: 'Picture rows of seats. When every row has the same length, multiplication counts all the seats.', rule: 'total = groups × items per group',
    problems: [
      n => [`How many wheels on ${n} bicycles?`, 2*n, `${n} × 2`],
      n => [`Pack ${10*n} pencils into packets of ten. How many packets?`, n, `${10*n} ÷ 10`],
      n => [`There are ${n} tables with 4 seats each. Two seats are empty. How many are taken?`, 4*n-2, `4 × ${n} − 2`]
    ]
  },
  {
    id: 'class-4', title: 'Measuring a boundary',
    concept: 'Walk around a rectangle and count each side once. Opposite sides have equal lengths.', rule: 'perimeter = 2 × (length + width)',
    problems: [
      n => [`A square has side ${n} cm. What is its perimeter in cm?`, 4*n, `4 × ${n}`],
      n => [`A rectangle is ${n} m long and 3 m wide. How many metres around it?`, 2*(n+3), `2 × (${n} + 3)`],
      n => [`A square of side ${n} m has a 1 m gate. How many metres need fencing?`, 4*n-1, `4 × ${n} − 1`]
    ]
  },
  {
    id: 'class-5', title: 'Parts of a whole',
    concept: 'Divide the whole into equal groups first. Take as many groups as the numerator asks for.', rule: 'part = whole ÷ denominator × numerator',
    problems: [
      n => [`What is half of ${10*n}?`, 5*n, `${10*n} ÷ 2`],
      n => [`What is one fifth of ${10*n}?`, 2*n, `${10*n} ÷ 5`],
      n => [`A ribbon is ${10*n} cm long. How many cm are three fifths?`, 6*n, `${10*n} ÷ 5 × 3`]
    ]
  },
  {
    id: 'class-6', title: 'Fractions on a number line',
    concept: 'Split each unit into equal jumps. The denominator tells you how many jumps make one whole unit.', rule: 'number of jumps = whole units × denominator',
    problems: [
      n => [`How many half-unit jumps reach ${n} from zero?`, 2*n, `${n} × 2`],
      n => [`How many quarter-unit jumps reach ${n} from zero?`, 4*n, `${n} × 4`],
      n => [`Start at 1 and move to ${n} in thirds. How many jumps?`, 3*(n-1), `(${n} − 1) × 3`]
    ]
  },
  {
    id: 'class-7', title: 'Integers and direction',
    concept: 'Choose a direction for positive movement. A rise adds to your starting position, even when you begin below zero.', rule: 'final position = start + signed change',
    problems: [
      n => [`From −${n} metres a lift rises ${10*n} metres. Where does it finish in metres?`, 9*n, `−${n} + ${10*n}`],
      n => [`The temperature falls from ${n} °C to −2 °C. By how many degrees did it fall?`, n+2, `${n} − (−2)`],
      n => [`Start at −${n} on a line, move right 5 and left 2. Where are you?`, 3-n, `−${n} + 5 − 2`]
    ]
  },
  {
    id: 'class-8', title: 'Balancing an equation',
    concept: 'Think of both sides as pans of a balance. Undo each operation on both pans, working backwards.', rule: 'if ax + b = c, then x = (c − b) ÷ a for a ≠ 0',
    problems: [
      n => [`Solve x + 4 = ${10*n}.`, 10*n-4, `${10*n} − 4`],
      n => [`Solve 5x = ${10*n}.`, 2*n, `${10*n} ÷ 5`],
      n => [`Solve 2x + 4 = ${10*n}.`, 5*n-2, `(${10*n} − 4) ÷ 2`]
    ]
  },
  {
    id: 'class-9', title: 'Angles of a triangle',
    concept: 'Two known angles determine the third. A straight line through one vertex helps explain why the three interior angles add to a half turn.', rule: 'A + B + C = 180°',
    problems: [
      n => [`Two angles are ${10*n}° and 40°. Find the third in degrees.`, 140-10*n, `180 − ${10*n} − 40`],
      n => [`A right triangle has another angle of ${n}°. Find the remaining angle in degrees.`, 90-n, `90 − ${n}`],
      n => [`An isosceles triangle has vertex angle ${10*n}°. Find one base angle in degrees.`, (180-10*n)/2, `(180 − ${10*n}) ÷ 2`]
    ]
  },
  {
    id: 'class-10', title: 'Arithmetic progressions',
    concept: 'Compare neighbouring terms. With a constant difference, reaching the nth term takes n − 1 equal steps from the first.', rule: 'aₙ = a₁ + (n − 1)d',
    problems: [
      n => [`Start at 3 and add 2 each time. Find term ${n}.`, 2*n+1, `3 + (${n} − 1) × 2`],
      n => [`A sequence starts at ${n} and increases by 4. Find its fifth term.`, n+16, `${n} + 4 × 4`],
      n => [`Term ${n} is ${10*n} in a progression with difference 3. Find the first term.`, 7*n+3, `${10*n} − (${n} − 1) × 3`]
    ]
  },
  {
    id: 'class-11', title: 'Counting arrangements',
    concept: 'Fill one position at a time. After each choice, count how many options are still available for the next position.', rule: 'ordered pairs without replacement = n(n − 1)',
    problems: [
      n => [`Choose one of ${n} tops and one of 3 scarves. How many outfits?`, 3*n, `${n} × 3`],
      n => [`From ${n} runners choose a winner and runner-up. How many ordered results?`, n*(n-1), `${n} × (${n} − 1)`],
      n => [`Choose two different books from ${n} books. How many unordered pairs?`, n*(n-1)/2, `${n} × (${n} − 1) ÷ 2`]
    ]
  },
  {
    id: 'class-12', title: 'Rates of change',
    concept: 'The derivative measures the local slope of a curve. Differentiate the expression before substituting the requested point.', rule: 'if f(x) = x², then f′(x) = 2x',
    problems: [
      n => [`For f(x) = x² find the slope at x = ${n}.`, 2*n, `2 × ${n}`],
      n => [`For f(x) = 3x² find f′(${n}).`, 6*n, `6 × ${n}`],
      n => [`A position is t² + 3t metres. Find the speed in m/s at t = ${n} seconds.`, 2*n+3, `2 × ${n} + 3`]
    ]
  },
  {
    id: 'throughput', title: 'Processing rates',
    concept: 'A team screens applications in batches. Convert each batch into a rate before combining teams working over the same interval.', rule: 'output = rate × elapsed time',
    problems: [
      n => [`A reviewer checks ${10*n} forms per hour. How many in 90 minutes?`, 15*n, `${10*n} × 1.5`],
      n => [`Two queues clear ${10*n} and ${n} tickets per hour. How many in two hours together?`, 22*n, `2 × (${10*n} + ${n})`],
      n => [`Of ${10*n} entries per hour, one fifth need review. How many pass directly in three hours?`, 24*n, `3 × ${10*n} × 4 ÷ 5`]
    ]
  },
  {
    id: 'weighted', title: 'Weighted averages',
    concept: 'A small branch and a busy branch report separate averages. Reconstruct both totals before dividing by the combined number of observations.', rule: 'combined mean = sum of group totals ÷ combined count',
    problems: [
      n => [`One group of 10 averages ${n} and another of 10 averages ${10*n}. What is the combined mean?`, 5.5*n, `(10 × ${n} + 10 × ${10*n}) ÷ 20`],
      n => [`A batch of 5 averages ${10*n}. What is its total?`, 50*n, `5 × ${10*n}`],
      n => [`One branch has 20 orders averaging ${10*n} and another has 10 averaging ${n}. What is the combined mean?`, 7*n, `(20 × ${10*n} + 10 × ${n}) ÷ 30`]
    ]
  },
  {
    id: 'class-6-practice', title: 'Tiles and area',
    concept: 'Cover a rectangle in rows of unit squares. Every row has the same number of tiles.', rule: 'area = length × width',
    problems: [
      n => [`A mat has ${n} rows of 6 tiles each. How many tiles cover it?`, 6*n, `${n} × 6`],
      n => [`A rectangle covers ${10*n} square cm and is 5 cm wide. Find its length in cm.`, 2*n, `${10*n} ÷ 5`],
      n => [`Join two ${n} cm by 3 cm cards edge to edge without overlap. What area do they cover in square cm?`, 6*n, `2 × ${n} × 3`]
    ]
  },
  {
    id: 'class-7-practice', title: 'Comparing quantities',
    concept: 'Choose the whole before finding a percentage. Ten percent is one tenth of that whole.', rule: 'percentage = part ÷ whole × 100',
    problems: [
      n => [`How much is 10% of ${10*n} rupees?`, n, `${10*n} ÷ 10`],
      n => [`A club has 20 members and ${n} cycle to school. What percentage cycle?`, 5*n, `${n} ÷ 20 × 100`],
      n => [`A book costs ${10*n} rupees. What is its price after a 20% discount?`, 8*n, `${10*n} − 2 × ${n}`]
    ]
  },
  {
    id: 'class-8-practice', title: 'Powers and exponents',
    concept: 'Write the powers as repeated factors. When the base stays the same, count how many copies remain.', rule: 'bᵐ × bⁿ = bᵐ⁺ⁿ',
    problems: [
      n => [`Write 2^${n} × 2² as one power of 2. What is the exponent?`, n+2, `${n} + 2`],
      n => [`Write 3^${n} ÷ 3² as one power of 3. What is the exponent?`, n-2, `${n} − 2`],
      n => [`A square has side 10^${n} cm. Its area is 10 raised to which power in square cm?`, 2*n, `${n} + ${n}`]
    ]
  },
  {
    id: 'class-9-practice', title: 'Coordinates on a grid',
    concept: 'Read the horizontal coordinate first. Points on the same horizontal or vertical line differ in just one coordinate.', rule: 'horizontal distance = |x₂ − x₁|',
    problems: [
      n => [`How far apart are (−2, 1) and (${n}, 1) in grid units?`, n+2, `${n} − (−2)`],
      n => [`From (${n}, 3) move 4 units left. What is your new x-coordinate?`, n-4, `${n} − 4`],
      n => [`A rectangle spans x = 0 to ${n} and y = 1 to 4. What is its area in square units?`, 3*n, `${n} × (4 − 1)`]
    ]
  }
];

function buildLesson({id,title,concept,rule,problems,sources}) {
  const levels = {};
  for (let tier = 1; tier <= 3; tier++) {
    levels[tier] = Array.from({length:5}, (_,i) => {
      const probIdx = (tier - 1 + (i === 4 ? 1 : 0)) % problems.length;
      const n = i === 4 ? (tier === 3 ? 8 : tier + 1) : (tier + 1 + i);
      const [q,value,method] = problems[probIdx](n);
      const ans = (i + tier) % 4;
      const choices = Array.from({length:4}, (_,j)=>String(value + j - ans));
      return {q,choices,ans,explain:method+' = '+value+'.'};
    });
  }
  const examples = problems.map(problem=>{
    const [q,value,method] = problem(10);
    return {q,steps:[method+' = '+value+'.'],ans:String(value)};
  });
  return {id,title,sources,subtitle:examples[0].q,concept:[concept],pillar:'quant',skillId:'math',readTime:'2 min',
    formulas:[{name:title,expr:rule,note:concept}],noteTitle:'Remember',keyIdea:rule,examples,levels,drills:levels[1]};
}
export const pathLessons = [...lessons,...extraLessons].map(buildLesson);
for (const [schoolId,adultId] of [['class-7-applied','statistical-centre'],['class-10-applied','complement-events']]) {
  pathLessons.push({...pathLessons.find(ch=>ch.id===schoolId),id:adultId});
}
