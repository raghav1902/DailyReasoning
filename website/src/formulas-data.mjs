// Our own formula sheets. The chapter names match the lessons of the app (dist/formula-sheets.js).
// Each row: what it gives you, the formula, and when to use it.
const sheet = (chapter, title, rows, more = {}) => ({ chapter, title, entries: rows.map(([name, expr, tip]) => ({ name, expr, tip })), ...more });
export const FORMULA_GROUPS = [
  {
    slug: 'quantitative-aptitude-formulas', color: 'quant', shortTitle: 'Maths', title: 'Maths formula sheet',
    seoTitle: 'Quantitative aptitude formula sheet to print, 14 topics', description: 'Maths formulas for SSC, bank, railway, CAT and campus tests, from percentages to geometry, each with a line on when to use it. Free to print.',
    anchorTable: {
      heading: 'Fractions and speeds to know by heart',
      headers: ['Fraction', 'Per cent', 'Decimal', 'km/h and m/s'],
      rows: [['1/2', '50%', '0.5', '18 km/h = 5 m/s'], ['1/3', '33.33%', '0.333', '36 km/h = 10 m/s'], ['1/4', '25%', '0.25', '54 km/h = 15 m/s'], ['1/5', '20%', '0.2', '72 km/h = 20 m/s'], ['1/6', '16.67%', '0.167', '90 km/h = 25 m/s'], ['1/7', '14.29%', '0.143', '108 km/h = 30 m/s'], ['1/8', '12.5%', '0.125', '126 km/h = 35 m/s'], ['1/9', '11.11%', '0.111', '144 km/h = 40 m/s'], ['1/11', '9.09%', '0.091', 'To m/s: × 5 ÷ 18'], ['1/12', '8.33%', '0.083', 'To km/h: × 18 ÷ 5']]
    },
    sheets: [
      sheet('percentages', 'Percentages', [
        ['After a change of r%', 'new = old × (1 ± r/100)', 'For two changes one after the other, multiply twice. Do not add the two percentages.'],
        ['The number before the change', 'old = new ÷ (1 ± r/100)', 'After 20% off, 80% is left. So divide by 0.8.'],
        ['How much less to use when the price goes up by r%', 'r ÷ (100 + r) × 100', 'This keeps the total spending the same. For 25% it is 20%.']
      ], { shortcut: 'x% of y is the same as y% of x. So 16% of 25 is 25% of 16, which is 4.', trap: 'Up 20% and then down 20% does not bring you back. You lose 4%.' }),
      sheet('profit-loss', 'Profit, loss and discount', [
        ['Selling price after a markup m% and a discount d%', 'SP = CP × (1 + m/100) × (1 − d/100)', 'SP is the selling price and CP is the cost price.'],
        ['Profit per cent', 'profit ÷ CP × 100', 'It is always counted on the cost, unless the question says something else.'],
        ['Profit as a part of sales', 'profit ÷ SP × 100', 'A profit of 20% of sales is 25% of the cost.'],
        ['Discount in “buy some, get some free”', 'free ÷ (paid + free) × 100', 'Divide by all the things you take home.']
      ], { shortcut: 'When only a percentage is asked, take the cost as ₹100.', trap: 'With a false weight, divide by what was really given, such as 800 g, and not by 1,000 g.' }),
      sheet('interest', 'Simple and compound interest', [
        ['Simple interest', 'SI = P × r × t ÷ 100', 'P is the sum, r the yearly rate and t the years. It is the same amount every year.'],
        ['Amount with compound interest', 'A = P × (1 + r/100)ᵗ', 'For half-yearly compounding, take half the rate and two times the number of periods.'],
        ['Compound minus simple, for 2 years', 'P × (r/100)²', 'This is one year of interest on the interest of the first year.']
      ]),
      sheet('ratios', 'Ratio and partnership', [
        ['Joining A : B and B : C', 'make B the same in both', 'Multiply each ratio so that B becomes the LCM of its two values.'],
        ['Share of profit', 'money × months', 'Multiply what each partner put in by the time it stayed in the business.'],
        ['The number between a and b in proportion', '√(a × b)', 'Between 4 and 9 it is 6, because 4 : 6 is the same as 6 : 9.']
      ]),
      sheet('averages', 'Averages and ages', [
        ['Average of numbers with equal steps', '(first + last) ÷ 2', 'It works for 4, 8, 12 … 36, and for any such list.'],
        ['When one item is changed', 'new item = old item + count × change in average', 'If the average of 5 numbers goes up by 2, the new item is larger by 10.'],
        ['Two ages', 'the gap never changes', 'A gap of 6 years now is a gap of 6 years in any other year.']
      ]),
      sheet('hcf-lcm', 'HCF and LCM', [
        ['Product of two numbers', 'a × b = HCF × LCM', 'This is true for two numbers only, and not for three.'],
        ['Largest divisor that leaves the same remainder', 'HCF of the gaps between the numbers', 'For 43, 91 and 183 the gaps are 48, 92 and 140, and the answer is 4.'],
        ['Number that leaves the remainder r each time', 'LCM of the divisors + r', 'Use it when every divisor leaves the same remainder.']
      ]),
      sheet('number-system', 'Number system', [
        ['How many divisors a number has', '(a + 1)(b + 1) …', 'First write it as pᵃ × qᵇ. 72 is 2³ × 3², so it has 4 × 3 = 12 divisors.'],
        ['Zeros at the end of n!', 'n ÷ 5 + n ÷ 25 + n ÷ 125 …', 'Keep only the whole part of each. 100! ends in 20 + 4 = 24 zeros.'],
        ['Can 11 divide it?', 'add every second digit, and take one sum from the other', 'If the result is 0 or a multiple of 11, it can.']
      ]),
      sheet('tsd', 'Speed, trains and boats', [
        ['From km/h to m/s', 'km/h × 5 ÷ 18', 'To go back, multiply by 18 and divide by 5.'],
        ['Average speed for two equal distances', '2ab ÷ (a + b)', 'It is always a little less than the plain average of a and b.'],
        ['Speed of the boat', '(with the current + against it) ÷ 2', 'This is the speed in still water.'],
        ['Speed of the current', '(with the current − against it) ÷ 2', 'If the two speeds are 18 and 10, the current is 4 and the boat 14.']
      ], { trap: 'To cross a platform, a train must cover its own length and the length of the platform.' }),
      sheet('time-work', 'Time and work, pipes', [
        ['Parts of the job', 'job = LCM of the days', 'If A needs 12 days and B 18, say the job has 36 parts.'],
        ['Parts done in a day', 'job ÷ days', 'Here A does 3 a day and B does 2, so together they do 5.'],
        ['A pipe and a leak', 'parts in − parts out', 'The tank fills only if more comes in than goes out.'],
        ['More workers, other jobs', 'W₁ × D₁ ÷ J₁ = W₂ × D₂ ÷ J₂', 'W is workers, D is days and J is the size of the job.']
      ]),
      sheet('mixtures', 'Mixtures', [
        ['Ratio of cheap to dear', '(dear − mean) : (mean − cheap)', 'The price of the mixture, the mean, must lie between the two.'],
        ['What is left after taking out and refilling n times', 'V × (1 − x/V)ⁿ', 'V is what the vessel holds, and x is what is taken out each time.']
      ]),
      sheet('algebra', 'Algebra and progressions', [
        ['Square with its reciprocal', 'x² + 1/x² = (x + 1/x)² − 2', 'If you know x − 1/x, square it and add 2.'],
        ['Sum of the roots', '−b/a', 'For ax² + bx + c = 0.'],
        ['Product of the roots', 'c/a', 'You can check your two roots with the sum and the product in seconds.'],
        ['Sum of numbers with equal steps', 'n × (first + last) ÷ 2', 'n is how many numbers there are.']
      ]),
      sheet('probability', 'Counting and probability', [
        ['At least one', '1 − chance of none', 'It is nearly always shorter than adding all the cases.'],
        ['Choosing r out of n', 'n! ÷ (r! × (n − r)!)', 'Use it when the order does not matter.'],
        ['Arranging letters when some repeat', 'n! ÷ (repeats!)', 'For BOOK it is 4! ÷ 2! = 12.']
      ]),
      sheet('mensuration', 'Areas and volumes', [
        ['Area of a rhombus', 'd₁ × d₂ ÷ 2', 'd₁ and d₂ are the two diagonals.'],
        ['Volume of a cylinder', 'πr²h', 'The area of the circle, times the height.'],
        ['When every length becomes k times as large', 'area × k², volume × k³', 'Two times the radius gives eight times the volume.']
      ]),
      sheet('geometry', 'Geometry', [
        ['Outer angle of a regular shape', '360° ÷ number of sides', 'The inner angle is 180° minus this.'],
        ['Tangent of a circle', 'radius² + tangent² = distance²', 'The tangent and the radius meet at 90°. The distance is from the centre to the outer point.'],
        ['Areas of two shapes that look alike', 'area₁ ÷ area₂ = (side₁ ÷ side₂)²', 'Sides in the ratio 2 : 5 give areas in the ratio 4 : 25.']
      ])
    ]
  },
  {
    slug: 'logical-reasoning-cheat-sheet', color: 'logic', shortTitle: 'Reasoning', title: 'Reasoning sheet',
    seoTitle: 'Reasoning formulas: clocks, calendars, coding, syllogism', description: 'Short rules for number series, coding, directions, clocks, calendars, syllogisms, rows and data sufficiency, each with an example. Free to print.',
    sheets: [
      sheet('number-series', 'Number and letter series', [
        ['First look', 'write the gap between neighbours', 'If the gaps show no rule, write the gaps of the gaps.'],
        ['Numbers that go up and down', 'read every second number', 'Two series are often mixed in one line.'],
        ['Near a square or a cube', 'n² ± 1, n³ ± n', 'Keep 1, 4, 9, 16 … and 1, 8, 27, 64 … in your head.']
      ]),
      sheet('coding-directions', 'Coding and directions', [
        ['Places of the letters', 'E 5, J 10, O 15, T 20, Y 25', 'Remember the word EJOTY, and count from the nearest one.'],
        ['Opposite letters', 'the two places add up to 27', 'C is 3, so its opposite is 24, which is X.'],
        ['Straight way back to the start', '√(east–west² + north–south²)', 'Add up the two directions separately first.'],
        ['Shadow in the morning', 'points west', 'In the evening it points east.']
      ]),
      sheet('clocks-calendars', 'Clocks and calendars', [
        ['Angle between the hands', '30 × hours − 5.5 × minutes', 'Leave out the minus sign. If it is more than 180°, take it away from 360°.'],
        ['Clock in a mirror', '11:60 − the time you see', 'For a time from 12:00 to 12:59, take it away from 23:60.'],
        ['Leap year', '4 divides it', 'A year that ends in 00 must be divided by 400. So 2000 was one, and 1900 was not.']
      ]),
      sheet('deduction', 'Syllogisms and rows', [
        ['People in a row', 'place from the left + place from the right − 1', 'The person is counted from both sides, so take away 1.'],
        ['“All A are B”', 'some B are A', 'It does not mean that all B are A. Draw circles and try to break the conclusion.'],
        ['“Only a few A are B”', 'some are, and some are not', 'Both halves are true at the same time.']
      ]),
      sheet('data-sufficiency', 'Data sufficiency', [
        ['Order of work', 'I alone, then II alone, then both', 'Forget statement I while you look at statement II.'],
        ['What is enough', 'exactly one answer', 'If x can be 3 or −3, it is not enough. A certain “no” is as good as a certain “yes”.']
      ])
    ]
  },
  {
    slug: 'verbal-ability-and-grammar-rules', color: 'verbal', shortTitle: 'English', title: 'English grammar and reading sheet',
    seoTitle: 'English grammar rules for SSC and bank exams', description: 'The grammar rules that exams test most, and short methods for para jumbles, word pairs and reading passages. One sheet, free to print.',
    sheets: [
      sheet('grammar-spot', 'Find the mistake', [
        ['Neither … nor, either … or', 'the verb follows the nearer word', 'Neither the manager nor the employees were told.'],
        ['Each, every, either, neither', 'singular verb', 'Each of the players has a number. “Of the players” does not change it.'],
        ['Words in a list', 'the same form for all', 'She likes swimming, cycling and running.'],
        ['Comparing', 'a thing with the same kind of thing', 'The battery lasts longer than that of the old model.']
      ]),
      sheet('para-jumbles', 'Putting sentences in order', [
        ['Names and the words that replace them', 'the name comes first', '“He”, “it” and “this” point back to something. Find it, and join the two sentences.'],
        ['However, yet, but', 'goes against the sentence before', '“So”, “therefore” and “that is why” give a result.'],
        ['The first sentence', 'points back to nothing', 'If a sentence begins with “this” or “they”, it is not the first.']
      ]),
      sheet('word-relations', 'Words and pairs', [
        ['Before you read the options', 'think of your own word', 'Is it a good word, a bad one or neutral? Leave the options that do not fit.'],
        ['A is to B as C is to ?', 'make a sentence with A and B', '“A painter makes a painting.” Keep the order: a poet makes a poem, and not the other way round.']
      ]),
      sheet('reading-comp', 'Reading passages', [
        ['Main idea', 'covers the whole passage', 'An option that fits one paragraph only is too narrow.'],
        ['What follows', 'the passage must support it', 'What you know from elsewhere does not count.']
      ], { trap: 'Be careful with “always”, “never”, “only” and “all”. The passage rarely goes that far.' })
    ]
  },
  {
    slug: 'data-interpretation-and-spatial-formulas', color: 'visual', shortTitle: 'Data and shapes', title: 'Data, shapes, computers and maps',
    seoTitle: 'Pie chart, painted cube and data formulas on one sheet', description: 'Pie chart angles, growth in per cent, painted cubes, download time, profit on sales, map scale and time zones, on one sheet. Free to print.',
    sheets: [
      sheet('data-interpretation', 'Charts and tables', [
        ['Angle in a pie chart', 'per cent × 3.6°', 'To go back, divide the angle by 3.6. 10% is 36° and 25% is 90°.'],
        ['Growth', '(new − old) ÷ old × 100', 'The earlier year always goes below the line.']
      ]),
      sheet('spatial-mirror', 'Painted cube, cut into n × n × n', [
        ['3 painted faces', '8', 'These are the corners.'],
        ['2 painted faces', '12 × (n − 2)', 'They lie along the 12 edges, without the corners.'],
        ['1 painted face', '6 × (n − 2)²', 'They lie in the middle of the 6 faces.'],
        ['No paint', '(n − 2)³', 'Take off the outer layer. The four numbers add up to n³.']
      ]),
      sheet('prep-computing', 'Computers', [
        ['Time to download', 'MB × 8 ÷ Mbps', 'The answer is in seconds. One byte is 8 bits.'],
        ['Searching in a sorted list', 'about log₂ n steps', 'Each step halves the list, so 1,000 names need about 10 steps.']
      ]),
      sheet('prep-accounts', 'Accounts', [
        ['Balance sheet', 'assets = liabilities + capital', 'Every entry keeps the two sides equal.'],
        ['Gross margin', '(net sales − cost of goods sold) ÷ net sales', 'It is a part of the sales, and not of the cost.']
      ]),
      sheet('prep-geography', 'Maps and time', [
        ['Distance on the ground', 'cm on the map × scale ÷ 1,00,000', 'The answer is in km, because 1 km is 1,00,000 cm.'],
        ['Difference in time', 'degrees of longitude × 4 minutes', 'Add when you go east, and take away when you go west.']
      ])
    ]
  }
];
