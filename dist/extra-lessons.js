// Each row supplies a different problem type for the existing practice-level builder.
const statistics = [
  ['Read', 'OpenStax · Mean, Median and Mode', 'https://openstax.org/books/contemporary-mathematics/pages/8-3-mean-median-and-mode'],
  ['Watch', 'Khan Academy · Finding mean, median, and mode', 'https://www.youtube.com/watch?v=k3aKKasOmIw']
];
const probability = [['Read', 'OpenStax · Probability concepts', 'https://openstax.org/books/contemporary-mathematics/pages/7-key-concepts']];

const topics = [
  ['Finding the missing part', 'Hide some counters under a cup. Count on from the visible counters until you reach the total. Each count stands for one hidden counter.', 'hidden = total − visible', [
    n => [`There are ${n+3} buttons. You see 3. How many are hidden?`, n, `${n+3} − 3`],
    n => [`A frame holds 10 eggs. It has ${n} eggs. How many spaces are empty?`, 10-n, `10 − ${n}`],
    n => [`You need ${n+4} blocks. You have ${n} and find 1 more. How many do you still need?`, 3, `${n+4} − ${n+1}`]
  ]],
  ['Paying and making change', 'A price tag tells you what the shop keeps. Count up from that price to the amount you handed over. The gap is your change.', 'change = payment − cost', [
    n => [`Pay ₹20 for a pen costing ₹${n}. How many rupees come back?`,20-n,`20 − ${n}`],
    n => [`Two notebooks cost ₹${n} each. What is their total in rupees?`,2*n,`2 × ${n}`],
    n => [`Pay ₹30 for items costing ₹${n} and ₹5. How much change in rupees?`,25-n,`30 − (${n} + 5)`]
  ]],
  ['Reading a picture graph', 'Read the key first. A picture can stand for several votes. Compare rows by counting the extra pictures and then applying the key.', 'votes = symbols × votes per symbol', [
    n => [`Each star means 2 votes. How many votes do ${n} stars show?`,2*n,`${n} × 2`],
    n => [`Each dot means 3 riders. How many dots represent ${3*n} riders?`,n,`${3*n} ÷ 3`],
    n => [`Each leaf means 4 trees. One row has ${n+2} leaves and another has 2. How many more trees does the first show?`,4*n,`(${n+2} − 2) × 4`]
  ]],
  ['Elapsed time', 'Mark the start and finish on a timeline. When a trip crosses an hour, split it at the hour and add the two intervals.', 'duration = time before the hour + time after it', [
    n => [`Reading starts at 4:10 and ends at 4:${10+n}. How many minutes pass?`,n,`${10+n} − 10`],
    n => [`A bus leaves at 8:50 and arrives at 9:${10+n}. How many minutes is the trip?`,20+n,`10 + ${10+n}`],
    n => [`A film ends at 6:00 after ${20+n} minutes. How many minutes past 5 did it start?`,40-n,`60 − ${20+n}`]
  ]],
  ['Measuring capacity', 'A litre jug fills four 250 mL cups. Write every amount in millilitres before adding, subtracting or sharing.', '1 litre = 1,000 mL', [
    n => [`How many mL are in ${n} litres?`,1000*n,`${n} × 1,000`],
    n => [`How many full 250 mL cups can you pour from ${n} litres?`,4*n,`${n*1000} ÷ 250`],
    n => [`A jug holds ${n} litres. Pour out 350 mL. How many mL remain?`,1000*n-350,`${n*1000} − 350`]
  ]],
  ['Sharing in a ratio', 'Draw one box for each share. In a 2 to 3 split, five equal boxes together hold the whole amount. Find one box before filling either group.', 'one share = total ÷ sum of ratio parts', [
    n => [`Split ${5*n} beads in the ratio 2 to 3. How many are in the smaller pile?`,2*n,`${5*n} ÷ 5 × 2`],
    n => [`Mix 1 part syrup with 4 parts water. For ${n} cups of syrup, how many cups of water?`,4*n,`${n} × 4`],
    n => [`Red and blue counters are in the ratio 3 to 5. There are ${3*n} red. How many counters altogether?`,8*n,`${3*n} ÷ 3 × 8`]
  ]],
  ['Choosing a measure of centre', 'Three delivery times are 8, 9 and 43 minutes. Their mean is 20 minutes, yet two deliveries took under ten. Sort the times and the median, 9, tells you where the middle delivery falls. Use the mode when you need the most frequent observation.', 'mean = total ÷ count', [
    n => [`Find the mean of ${n}, ${n+2} and ${n+4}.`,n+2,`${3*n+6} ÷ 3`],
    n => [`Find the median waiting time in minutes: 40, ${n+1}, ${n}.`,n+1,`Order the times: ${n}, ${n+1}, 40. Middle value`],
    n => [`Four journeys average ${n+5} minutes. Three total ${3*n+12} minutes. How long was the fourth?`,n+8,`4 × ${n+5} − ${3*n+12}`]
  ], statistics],
  ['Reading a scale drawing', 'A scale states how much real distance each drawing unit represents. Match the units first. Areas involve two lengths, so both lengths must be scaled.', 'actual length = drawing length × scale factor', [
    n => [`On a plan 1 cm represents 3 m. How many metres does ${n} cm represent?`,3*n,`${n} × 3`],
    n => [`On a map 1 cm represents 5 km. How many cm represent ${5*n} km?`,n,`${5*n} ÷ 5`],
    n => [`A plan shows a ${n} cm by 2 cm garden. Each cm represents 2 m. Find its actual area in square metres.`,8*n,`(${n} × 2) × (2 × 2)`]
  ]],
  ['Slope from two points', 'Walk from one point to the other. Record how far you rise and how far you move to the right. A downward walk to the right gives a negative slope.', 'slope = change in y ÷ change in x', [
    n => [`A line rises ${3*n} units over 3 units to the right. Find its slope.`,n,`${3*n} ÷ 3`],
    n => [`A line runs from (1, ${2*n}) to (3, 0). Find its slope.`,-n,`(0 − ${2*n}) ÷ (3 − 1)`],
    n => [`Starting at (2, 5), move ${n} units right along a line of slope 3. What is the new y-coordinate?`,5+3*n,`5 + 3 × ${n}`]
  ]],
  ['Using the complement', 'A bag has winning and losing tickets. Every draw falls into exactly one group, so their probabilities add to one. For an “at least one” question, count the ways to get none first.', 'P(at least one) = 1 − P(none)', [
    n => [`A single draw has a ${5*n}% chance of winning. What percentage chance does losing have?`,100-5*n,`100 − ${5*n}`],
    n => [`Of 20 equally likely tickets, ${n} are blank. What percentage chance does a prize have?`,100-5*n,`(20 − ${n}) ÷ 20 × 100`],
    n => [`A fair coin and an independent spinner with ${2*n} equal sectors are used. Exactly one sector is gold. Of all equally likely pairs, how many show heads or gold or both?`,2*n+1,`${4*n} total pairs − ${2*n-1} tails/non-gold pairs`]
  ], probability],
  ['Counting pairs without order', 'A handshake between Mira and Dev counts once. Listing each person with every possible partner counts each handshake twice. Divide that list in half.', 'pairs = n(n − 1) ÷ 2', [
    n => [`Each of ${n} guests shakes hands with every other guest once. How many handshakes?`,n*(n-1)/2,`${n} × ${n-1} ÷ 2`],
    n => [`A new player joins ${n} players. How many new two-player teams become possible?`,n,`1 newcomer × ${n} partners`],
    n => [`Of ${n+2} people, two cannot attend. How many pairs can the remaining people form?`,n*(n-1)/2,`(${n+2} − 2) × ${n-1} ÷ 2`]
  ]],
  ['Expected value of a game', 'Imagine repeating a game many times. Weight each payout by its chance, then add. The long-run average can be an amount that no single play pays.', 'expected net gain = sum of weighted payouts − cost', [
    n => [`A fair coin pays ₹${2*n} for heads and zero for tails. Find the expected payout in rupees.`,n,`½ × ${2*n}`],
    n => [`One of four equal sectors pays ₹${4*n}. The others pay zero. A spin costs ₹2. Find expected net gain in rupees.`,n-2,`${4*n} ÷ 4 − 2`],
    n => [`Two equally likely prizes pay ₹${n} and ₹${n+6}. What entry fee in rupees makes expected net gain zero?`,n+3,`(${n} + ${n+6}) ÷ 2`]
  ]]
];

export const extraLessons = topics.map(([title,concept,rule,problems,sources], index) => ({
  id: 'class-' + (index + 1) + '-applied', title, concept, rule, problems, sources
}));
