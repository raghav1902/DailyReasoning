// Each row supplies a different problem type for the existing practice-level builder.
const statistics = [
  ['Read', 'OpenStax · Mean, Median and Mode', 'https://openstax.org/books/contemporary-mathematics/pages/8-3-mean-median-and-mode'],
  ['Watch', 'Khan Academy · Finding mean, median, and mode', 'https://www.youtube.com/watch?v=k3aKKasOmIw']
];
const probability = [['Read', 'OpenStax · Probability concepts', 'https://openstax.org/books/contemporary-mathematics/pages/7-key-concepts']];

const topics = [
  ['Finding the missing part', [
    'Hide some counters under a cup. Count on from the visible counters until you reach the total—each step stands for one hidden counter.',
    'Quick check: add your answer back to the visible count to verify it equals the whole.'
  ], 'hidden = total − visible', [
    n => [`There are ${n+3} buttons. You see 3. How many are hidden?`, n, `${n+3} − 3`],
    n => [`A frame holds 10 eggs. It has ${n} eggs. How many spaces are empty?`, 10-n, `10 − ${n}`],
    n => [`You need ${n+4} blocks. You have ${n} and find 1 more. How many do you still need?`, 3, `${n+4} − (${n} + 1)`]
  ], undefined, 'Do not stop after subtracting only the first visible group—combine everything you already have before subtracting from the target.'],
  ['Paying and making change', [
    'A price tag shows what the shop keeps. Count up from the total cost to the amount you handed over—that gap is your change.',
    'When buying multiple items, total the bill first before subtracting from the payment.'
  ], 'change = payment − cost', [
    n => [`Pay ₹20 for a pen costing ₹${n}. How many rupees come back?`,20-n,`20 − ${n}`],
    n => [`Two notebooks cost ₹${n} each. What is their total in rupees?`,2*n,`2 × ${n}`],
    n => [`Pay ₹30 for items costing ₹${n} and ₹5. How much change in rupees?`,25-n,`30 − (${n} + 5)`]
  ], undefined, 'Remember to multiply unit price by quantity—or add both items together—before subtracting from the note you paid with.'],
  ['Reading a picture graph', [
    'Read the key first, because a single picture can stand for 2, 3, or more items.',
    'To compare two rows quickly, count only the difference in symbols and multiply that difference by the key.'
  ], 'votes = symbols × votes per symbol', [
    n => [`Each star means 2 votes. How many votes do ${n} stars show?`,2*n,`${n} × 2`],
    n => [`Each dot means 3 riders. How many dots represent ${3*n} riders?`,n,`${3*n} ÷ 3`],
    n => [`Each leaf means 4 trees. One row has ${n+2} leaves and another has 2. How many more trees does the first show?`,4*n,`(${n+2} − 2) × 4`]
  ], undefined, 'Never count each picture as 1 without checking the key—and verify whether the question asks for symbols or actual items.'],
  ['Elapsed time', [
    'Mark the start and finish on a timeline. Whenever a trip crosses an hour boundary, split it at the hour and add the two pieces.',
    'Working backward from an end time? Subtract minutes up to the hour first, then any remaining minutes before it.'
  ], 'duration = time before the hour + time after it', [
    n => [`Reading starts at 4:10 and ends at 4:${10+n}. How many minutes pass?`,n,`${10+n} − 10`],
    n => [`A bus leaves at 8:50 and arrives at 9:${10+n}. How many minutes is the trip?`,20+n,`10 + ${10+n}`],
    n => [`A film ends at 6:00 after ${20+n} minutes. How many minutes past 5 did it start?`,40-n,`60 − ${20+n}`]
  ], undefined, 'Time uses 60 minutes per hour, not 100—never subtract clock digits like ordinary decimals (e.g., 9:15 − 8:50 is 25 min, not 65).'],
  ['Measuring capacity', [
    'A 1-litre jug fills four 250 mL cups. Convert every measurement into millilitres first so all quantities share the same unit.',
    'In everyday and lab work, converting larger units down to millilitres avoids awkward decimals.'
  ], '1 litre = 1,000 mL', [
    n => [`How many mL are in ${n} litres?`,1000*n,`${n} × 1,000`],
    n => [`How many full 250 mL cups can you pour from ${n} litres?`,4*n,`${n*1000} ÷ 250`],
    n => [`A jug holds ${n} litres. Pour out 350 mL. How many mL remain?`,1000*n-350,`${n*1000} − 350`]
  ], undefined, 'Never subtract millilitres directly from litres without multiplying litres by 1,000 first.'],
  ['Sharing in a ratio', [
    'Picture one equal box for each ratio part. In a 2 : 3 split, 5 equal boxes together hold the total—find one box first.',
    'Check whether the number you are given is the total of all parts or just one side of the ratio.'
  ], 'one share = total ÷ sum of ratio parts', [
    n => [`Split ${5*n} beads in the ratio 2 to 3. How many are in the smaller pile?`,2*n,`${5*n} ÷ 5 × 2`],
    n => [`Mix 1 part syrup with 4 parts water. For ${n} cups of syrup, how many cups of water?`,4*n,`${n} × 4`],
    n => [`Red and blue counters are in the ratio 3 to 5. There are ${3*n} red. How many counters altogether?`,8*n,`${3*n} ÷ 3 × 8`]
  ], undefined, 'Do not divide by the sum of parts when the clue only gives one group’s count—divide by that specific group’s parts instead.'],
  ['Choosing a measure of centre', [
    'Three delivery times are 8, 9, and 43 minutes: their mean is 20 minutes even though two took under 10. Sort the list and the median (9) shows the typical middle delivery, while the mode marks the most common value.',
    'In workplace reporting and exam data questions, pick median over mean whenever an extreme outlier skews the average.'
  ], 'mean = total ÷ count', [
    n => [`Find the mean of ${n}, ${n+2} and ${n+4}.`,n+2,`${3*n+6} ÷ 3`],
    n => [`Find the median waiting time in minutes: 40, ${n+1}, ${n}.`,n+1,`Order the times: ${n}, ${n+1}, 40 → middle value`],
    n => [`Four journeys average ${n+5} minutes. Three total ${3*n+12} minutes. How long was the fourth?`,n+8,`4 × ${n+5} − (${3*n+12})`]
  ], statistics, 'Always sort the numbers from smallest to largest before picking the median—picking the middle of an unsorted list is a classic trap.'],
  ['Reading a scale drawing', [
    'A scale tells you how much real distance each drawing unit represents. Convert or match units before multiplying.',
    'For rectangular areas on a scale plan, scale BOTH length and width first—multiplying area by the linear scale once undercounts by another factor of the scale.'
  ], 'actual length = drawing length × scale factor', [
    n => [`On a plan 1 cm represents 3 m. How many metres does ${n} cm represent?`,3*n,`${n} × 3`],
    n => [`On a map 1 cm represents 5 km. How many cm represent ${5*n} km?`,n,`${5*n} ÷ 5`],
    n => [`A plan shows a ${n} cm by 2 cm garden. Each cm represents 2 m. Find its actual area in square metres.`,8*n,`(${n} × 2) × (2 × 2)`]
  ], undefined, 'For area on a scale drawing, scale each dimension separately (area scales by the square of the linear scale factor, not linearly).'],
  ['Slope from two points', [
    'Walk left-to-right from the first point to the second: rise is the vertical change (y₂ − y₁) and run is the horizontal change (x₂ − x₁). A drop as you move right gives a negative slope.',
    'Quick sign check: lines tilting up to the right have positive slope; lines tilting down to the right have negative slope.'
  ], 'slope = (y₂ − y₁) ÷ (x₂ − x₁)', [
    n => [`A line rises ${3*n} units over 3 units to the right. Find its slope.`,n,`${3*n} ÷ 3`],
    n => [`A line runs from (1, ${2*n}) to (3, 0). Find its slope.`,-n,`(0 − ${2*n}) ÷ (3 − 1)`],
    n => [`Starting at (2, 5), move ${n} units right along a line of slope 3. What is the new y-coordinate?`,5+3*n,`5 + 3 × ${n}`]
  ], undefined, 'Keep the two points in the same subtraction order for top and bottom, and never put horizontal run on top of vertical rise.', true],
  ['Using the complement', [
    'Every outcome either satisfies the condition or does not, so their probabilities always sum to 1 (or 100%).',
    'For "at least one" exam questions, counting the single "none" case and subtracting from 1 is much faster and less error-prone than adding overlapping cases.'
  ], 'P(at least one) = 1 − P(none)', [
    n => [`A single draw has a ${5*n}% chance of winning. What percentage chance does losing have?`,100-5*n,`100 − ${5*n}`],
    n => [`Of 20 equally likely tickets, ${n} are blank. What percentage chance does a prize have?`,100-5*n,`(20 − ${n}) ÷ 20 × 100`],
    n => [`A fair coin and an independent spinner with ${2*n} equal sectors are used. Exactly one sector is gold. Of all equally likely pairs, how many show heads or gold or both?`,2*n+1,`${4*n} total pairs − ${2*n-1} tails/non-gold pairs`]
  ], probability, 'Do not simply add P(A) + P(B) for "A or B"—that double-counts where both happen together. Subtract the "neither" case from the total instead.'],
  ['Counting pairs without order', [
    'A handshake between Mira and Dev is the same pair as Dev and Mira. Multiplying n × (n − 1) counts every pair twice, so divide by 2.',
    'Whenever someone new joins an existing group of n people, they form exactly n new pairs.'
  ], 'pairs = n(n − 1) ÷ 2', [
    n => [`Each of ${n} guests shakes hands with every other guest once. How many handshakes?`,n*(n-1)/2,`${n} × ${n-1} ÷ 2`],
    n => [`A new player joins ${n} players. How many new two-player teams become possible?`,n,`1 newcomer × ${n} partners`],
    n => [`Of ${n+2} people, two cannot attend. How many pairs can the remaining people form?`,n*(n-1)/2,`(${n+2} − 2) × ${n-1} ÷ 2`]
  ], undefined, 'Do not multiply n × n (people do not shake hands with themselves) and remember to divide by 2 when order does not matter.'],
  ['Expected value of a game', [
    'Imagine playing the same game thousands of times: multiply each payout by its probability and add them up to find the long-run average.',
    'In finance, insurance, and risk decisions, expected value lets you compare uncertain payoffs—and subtracting the entry fee gives expected net gain.'
  ], 'expected net gain = Σ(payout × probability) − cost', [
    n => [`A fair coin pays ₹${2*n} for heads and zero for tails. Find the expected payout in rupees.`,n,`½ × ${2*n}`],
    n => [`One of four equal sectors pays ₹${4*n}. The others pay zero. A spin costs ₹2. Find expected net gain in rupees.`,n-2,`${4*n} ÷ 4 − 2`],
    n => [`Two equally likely prizes pay ₹${n} and ₹${n+6}. What entry fee in rupees makes expected net gain zero?`,n+3,`(${n} + ${n+6}) ÷ 2`]
  ], undefined, 'Expected value is a weighted average, not a simple average of prizes when probabilities differ—and always subtract the ticket cost when asked for net gain.', true]
];

export const extraLessons = topics.map(([title,concept,rule,problems,sources,trap,allowNegative = false], index) => ({
  id: 'class-' + (index + 1) + '-applied', title, concept, rule, problems, sources, trap, allowNegative
}));
