// Original Quick-Reference Formula Sheets aligned 1:1 with DailyReasoning (dist/formula-sheets.js).
export const FORMULA_GROUPS = [
  {
    slug: 'quantitative-aptitude-formulas',
    subject: 'quant',
    color: 'quant',
    title: 'Quantitative Aptitude Formula Sheet',
    shortTitle: 'Quantitative Aptitude',
    seoTitle: 'Quantitative Aptitude Formula Sheet (PDF Printable Cheat Sheet) | DailyReasoning',
    description: 'Complete printable Quantitative Aptitude formula sheet covering Percentages, Profit & Loss, SI/CI, Ratios, Averages, HCF/LCM, Number System, TSD, Time & Work, Mixtures, Algebra, Probability, Mensuration & Geometry.',
    keywords: 'quantitative aptitude formula sheet, aptitude formulas PDF, SSC CGL math formulas, CAT quant formula sheet, bank exam math shortcuts, printable math cheat sheet',
    quickAnswer: 'This printable Quantitative Aptitude cheat sheet collects the 14 highest-weightage chapters tested in SSC CGL, IBPS PO, SBI PO, CAT, TCS NQT, GATE GA, and UPSC CSAT—complete with copyable formulas, exam-hall shortcuts, common traps, and a quick fraction-to-percentage table.',
    anchorTable: {
      heading: 'Speed Anchor Table: Fraction ↔ Percentage & Speed Conversions',
      headers: ['Fraction', 'Percent', 'Decimal', 'Speed Pair (km/h → m/s)'],
      rows: [
        ['1 / 2', '50%', '0.50', '18 km/h = 5 m/s'],
        ['1 / 3', '33.33%', '0.333', '36 km/h = 10 m/s'],
        ['1 / 4', '25%', '0.25', '54 km/h = 15 m/s'],
        ['1 / 5', '20%', '0.20', '72 km/h = 20 m/s'],
        ['1 / 6', '16.67%', '0.167', '90 km/h = 25 m/s'],
        ['1 / 7', '14.28%', '0.143', '108 km/h = 30 m/s'],
        ['1 / 8', '12.5%', '0.125', '126 km/h = 35 m/s'],
        ['1 / 9', '11.11%', '0.111', '144 km/h = 40 m/s'],
        ['1 / 11', '9.09%', '0.091', 'Convert: × 5/18'],
        ['1 / 12', '8.33%', '0.083', 'Reverse: × 18/5']
      ]
    },
    sheets: [
      {
        chapter: 'percentages',
        title: 'Percentages & Rate Shifts',
        shortcut: 'x% of y = y% of x — swap numbers when one ends in a clean fraction (e.g. 16% of 25 = 25% of 16 = 4).',
        trap: 'A +20% jump followed by a −20% drop is NOT 0% — it is always −(r²/100) = −4%.',
        entries: [
          { name: 'Growth factor', expr: 'final = base × (1 ± r/100)', tip: 'Combine successive changes by multiplying factors, never adding raw rates.' },
          { name: 'Reverse base', expr: 'base = final ÷ (1 ± r/100)', tip: 'A 20% discount leaves 80%, so divide by 0.80 rather than adding 20%.' },
          { name: 'Offsetting usage drop', expr: 'drop% = [r / (100 + r)] × 100', tip: 'When price jumps by r%, trim quantity by this share to freeze total spend.' }
        ]
      },
      {
        chapter: 'profit-loss',
        title: 'Profit, Loss, Margin & Markup',
        shortcut: 'Assume CP = ₹100 whenever the question asks only for a final percentage.',
        trap: 'False-weight gain divides by actual weight handed over (e.g. 800 g), NOT the promised 1,000 g.',
        entries: [
          { name: 'Markup vs. discount', expr: 'SP = CP × (1 + m) × (1 − d)', tip: 'Treat markup m and discount d as consecutive multipliers on CP.' },
          { name: 'Margin vs. markup', expr: 'margin = profit ÷ SP | markup = profit ÷ CP', tip: 'A 20% margin on sales requires a 25% markup on cost.' },
          { name: 'Effective free-item discount', expr: 'discount% = free ÷ (paid + free) × 100', tip: 'Always divide by total units received, not only units paid for.' }
        ]
      },
      {
        chapter: 'interest',
        title: 'Simple & Compound Interest',
        entries: [
          { name: 'Simple interest amount', expr: 'A = P × (1 + r·t / 100)', tip: 'Interest stays flat every period because it applies only to principal P.' },
          { name: 'Compound amount', expr: 'A = P × (1 + r/n)^(n·t)', tip: 'For half-yearly compounding use n = 2; for quarterly use n = 4.' },
          { name: 'Two-year CI minus SI', expr: 'Δ₂ = P × (r / 100)²', tip: 'The extra amount is simply one year of interest earned on year 1’s interest.' }
        ]
      },
      {
        chapter: 'ratios',
        title: 'Ratios, Partnership & Proportion',
        entries: [
          { name: 'Chain merge', expr: 'scale shared term to LCM', tip: 'To join A:B and B:C, bring both B entries to the same least common multiple.' },
          { name: 'Time-weighted profit', expr: 'share ∝ capital × active months', tip: 'Multiply each partner’s investment by how long it stayed in the business.' },
          { name: 'Mean proportional', expr: 'm = √(a × b)', tip: 'Valid for positive quantities a and b in continued proportion a : m = m : b.' }
        ]
      },
      {
        chapter: 'averages',
        title: 'Averages & Age Balances',
        entries: [
          { name: 'Arithmetic sequence mean', expr: 'mean = (first + last) ÷ 2', tip: 'Holds whenever consecutive terms share a fixed step.' },
          { name: 'Replacement shift', expr: 'new item = old item + count × Δmean', tip: 'Positive Δmean adds weight/score; negative Δmean subtracts it.' },
          { name: 'Age gap invariant', expr: 'A(t) − B(t) = constant', tip: 'The difference between two people’s ages never changes over time.' }
        ]
      },
      {
        chapter: 'hcf-lcm',
        title: 'HCF & LCM Identities',
        entries: [
          { name: 'Two-number product', expr: 'a × b = HCF(a,b) × LCM(a,b)', tip: 'Holds strictly for two positive integers, not three or more.' },
          { name: 'Same remainder divisor', expr: 'HCF(|a−b|, |b−c|, |a−c|)', tip: 'Subtracting pairwise cancels out the unknown common remainder.' },
          { name: 'Minimum common remainder', expr: 'LCM(divisors) + r', tip: 'Works when every divisor leaves the same remainder r.' }
        ]
      },
      {
        chapter: 'number-system',
        title: 'Number System & Divisibility',
        entries: [
          { name: 'Divisor count', expr: 'τ(pᵃqᵇ…) = (a+1)(b+1)…', tip: 'Factor into distinct primes first, then multiply shifted exponents.' },
          { name: 'Trailing zeros in n!', expr: '⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + …', tip: 'Factors of 2 are plentiful, so factors of 5 cap the zero count.' },
          { name: 'Divisibility by 11', expr: '(sum odd pos.) − (sum even pos.) ≡ 0 (mod 11)', tip: 'Zero or any multiple of 11 confirms divisibility.' }
        ]
      },
      {
        chapter: 'tsd',
        title: 'Speed, Trains & Boats',
        shortcut: 'Memorise: 36 km/h = 10 m/s, 54 = 15 m/s, 72 = 20 m/s, 90 = 25 m/s.',
        trap: 'When a train crosses a platform or tunnel, distance is train length + platform length — never just one.',
        entries: [
          { name: 'Unit conversion', expr: 'km/h × 5/18 = m/s', tip: 'Invert to 18/5 when converting m/s back to km/h.' },
          { name: 'Equal-distance average', expr: 'v_avg = 2ab ÷ (a + b)', tip: 'Always strictly less than the arithmetic mean when a ≠ b.' },
          { name: 'Boat and current', expr: 'boat = (D+U)/2 | current = (D−U)/2', tip: 'D is downstream speed; U is upstream speed.' }
        ]
      },
      {
        chapter: 'time-work',
        title: 'Time, Work & Pipes',
        entries: [
          { name: 'LCM unit method', expr: 'work = LCM(times) | rate = work ÷ time', tip: 'Avoids messy fractions by assigning integer units per day or hour.' },
          { name: 'Inlet with drain', expr: 'net rate = fill rate − drain rate', tip: 'A tank fills only when net rate stays positive.' },
          { name: 'Worker-day balance', expr: '(W₁ × D₁) ÷ O₁ = (W₂ × D₂) ÷ O₂', tip: 'Keep total output O in the denominator whenever workloads differ.' }
        ]
      },
      {
        chapter: 'mixtures',
        title: 'Mixtures & Alligation',
        entries: [
          { name: 'Alligation ratio', expr: 'cheap : dear = (d − m) : (m − c)', tip: 'Mean m must lie strictly between cheap value c and dear value d.' },
          { name: 'Repeated replacement', expr: 'remaining = V × (1 − x/V)ⁿ', tip: 'Here x is replaced per cycle for n identical cycles.' }
        ]
      },
      {
        chapter: 'algebra',
        title: 'Algebra, Roots & Progressions',
        entries: [
          { name: 'Reciprocal square', expr: 'x² + x⁻² = (x + x⁻¹)² − 2', tip: 'With a minus sign inside, add 2 instead of subtracting.' },
          { name: 'Vieta root relations', expr: 'α + β = −b/a | αβ = c/a', tip: 'For ax² + bx + c = 0, read sums and products without factoring.' },
          { name: 'AP sum', expr: 'Sₙ = (n/2) × [2a + (n−1)d]', tip: 'Equivalent to n × (first + last) ÷ 2.' }
        ]
      },
      {
        chapter: 'probability',
        title: 'Counting & Probability',
        entries: [
          { name: 'Complement rule', expr: 'P(at least one) = 1 − P(none)', tip: 'Usually much faster than summing every favourable case.' },
          { name: 'Repeated-letter anagrams', expr: 'n! ÷ (r₁! × r₂! × …)', tip: 'Divide by factorials of identical-item counts.' }
        ]
      },
      {
        chapter: 'mensuration',
        title: 'Mensuration (2D & 3D)',
        entries: [
          { name: 'Rhombus area', expr: 'A = (d₁ × d₂) ÷ 2', tip: 'Uses the two perpendicular diagonals directly.' },
          { name: 'Cylinder volume', expr: 'V = πr²h', tip: 'Area scales as linear scale²; volume scales as linear scale³.' }
        ]
      },
      {
        chapter: 'geometry',
        title: 'Geometry Core Theorems',
        entries: [
          { name: 'Regular polygon angles', expr: 'exterior = 360°/n | interior = 180° − ext', tip: 'Work via the exterior angle to avoid memorising big sums.' },
          { name: 'Tangent–radius right angle', expr: 'r² + t² = d²', tip: 'A tangent meets the radius at 90° at the point of contact.' },
          { name: 'Similar area scaling', expr: 'A₁/A₂ = (s₁/s₂)²', tip: 'Side ratios square for area ratios.' }
        ]
      }
    ]
  },
  {
    slug: 'logical-reasoning-cheat-sheet',
    subject: 'logic',
    color: 'logic',
    title: 'Logical Reasoning Formula & Cheat Sheet',
    shortTitle: 'Logical Reasoning',
    seoTitle: 'Logical Reasoning Cheat Sheet: Clocks, Calendars, Syllogisms & Coding | DailyReasoning',
    description: 'Printable Logical Reasoning formula sheet covering Number Series, Coding-Decoding (EJOTY), Directions, Clocks & Calendars, Syllogisms, Ranking, and Data Sufficiency.',
    keywords: 'logical reasoning cheat sheet, clocks and calendars formula, syllogism rules PDF, EJOTY coding decoding trick, reasoning formulas for SSC IBPS',
    quickAnswer: 'Master high-speed Logical Reasoning with these verified rules: Clock hand angle θ = |30H − 5.5M|, Mirror clock = 11:60 − seen time, Opposite alphabet pairs sum to 27 (A↔Z), Shortest distance = √(ΔEW² + ΔNS²), and Line Total = Left + Right − 1.',
    sheets: [
      {
        chapter: 'number-series',
        title: 'Number & Letter Series Patterns',
        entries: [
          { name: 'Second-order differences', expr: 'Δ₁, Δ₂ = constant or linear', tip: 'Always write the gap between adjacent terms first; if irregular, take the gap of the gaps.' },
          { name: 'Interleaved series', expr: 'check odd and even positions separately', tip: 'When values jump up and down alternately, split into two independent sequences.' },
          { name: 'Powers near index', expr: 'n² ± c  |  n³ ± n', tip: 'Scan for values close to squares (1, 4, 9, 16…) and cubes (1, 8, 27, 64…).' }
        ]
      },
      {
        chapter: 'coding-directions',
        title: 'Coding, Directions & Blood Relations',
        shortcut: 'Use EJOTY (E=5, J=10, O=15, T=20, Y=25) to locate any letter rank instantly.',
        entries: [
          { name: 'Alphabet position sum', expr: 'opposite letters sum to 27 (A↔Z)', tip: 'Example: C(3) ↔ X(24), M(13) ↔ N(14).' },
          { name: 'Pythagoras shortest distance', expr: 'd = √(ΔEW² + ΔNS²)', tip: 'Track net East–West and North–South totals separately before taking the root.' },
          { name: 'Morning vs evening shadow', expr: 'AM: shadow points W · PM: shadow points E', tip: 'Draw the person’s facing arrow first, then read left or right from that arrow.' }
        ]
      },
      {
        chapter: 'clocks-calendars',
        title: 'Clocks & Calendars',
        trap: 'Century years like 1900 are NOT leap years unless divisible by 400 (like 2000).',
        entries: [
          { name: 'Hand angle', expr: 'θ = |30H − 5.5M|', tip: 'Take 360° − θ if the result exceeds 180°.' },
          { name: 'Mirror clock time', expr: 'actual = 11:60 − seen', tip: 'For 12:xx, subtract from 23:60.' },
          { name: 'Gregorian leap rule', expr: '÷ 4, except centuries unless ÷ 400', tip: '1900 is common (365 days); 2000 is leap (366 days).' }
        ]
      },
      {
        chapter: 'deduction',
        title: 'Syllogisms, Ranking & Logic',
        entries: [
          { name: 'Line total from both ends', expr: 'N = left + right − 1', tip: 'Subtract 1 so the anchored person is counted once.' },
          { name: 'All-A-are-B trap', expr: 'All A are B ↛ All B are A', tip: 'Check counterexample Venn diagrams before accepting a conclusion.' }
        ]
      },
      {
        chapter: 'data-sufficiency',
        title: 'Data Sufficiency Checklist',
        entries: [
          { name: 'Test each alone first', expr: 'I alone → II alone → I + II', tip: 'Never carry facts from Statement I while evaluating Statement II alone.' },
          { name: 'Uniqueness rule', expr: '1 exact value = sufficient; ±k = NOT sufficient', tip: 'Yes/No questions are sufficient if a statement proves a definite "No" as well as a definite "Yes".' }
        ]
      }
    ]
  },
  {
    slug: 'verbal-ability-and-grammar-rules',
    subject: 'verbal',
    color: 'verbal',
    title: 'Verbal Ability & Grammar Rules Sheet',
    shortTitle: 'Verbal & Grammar',
    seoTitle: 'Verbal Ability & Grammar Rules Cheat Sheet for Competitive Exams | DailyReasoning',
    description: 'High-yield Verbal Ability cheat sheet for SSC, IBPS, CAT & placements: Subject-Verb Agreement, Parallelism, Para-Jumbles, Analogies & Reading Comprehension traps.',
    keywords: 'verbal ability cheat sheet, grammar rules competitive exams, error spotting rules, para jumbles tricks, reading comprehension tips',
    quickAnswer: 'Score higher in Verbal Ability by locking in four repeatable rules: match verbs to the true subject (neither…nor takes the nearer subject), build mandatory noun→pronoun pairs in Para-Jumbles, keep analogy direction exact, and eliminate Reading Comprehension options containing extreme words like "always", "never", or "solely".',
    sheets: [
      {
        chapter: 'grammar-spot',
        title: 'Grammar & Sentence Correction',
        entries: [
          { name: 'Neither…nor agreement', expr: 'verb matches the nearer subject', tip: 'Check plural/singular on the noun closest to the verb.' },
          { name: 'Indefinite singular subjects', expr: 'each, every, either, neither → singular verb', tip: 'Ignore plural nouns inside prepositional phrases like "of the players".' },
          { name: 'Parallelism & comparisons', expr: 'match gerund/infinitive & like-with-like', tip: 'Compare battery life to "that of" the old model, not to the old model itself.' }
        ]
      },
      {
        chapter: 'para-jumbles',
        title: 'Para-Jumbles & Coherence',
        entries: [
          { name: 'Mandatory pairs', expr: 'full noun → pronoun ("he/they/this")', tip: 'Lock linked pairs together before hunting for the opening sentence.' },
          { name: 'Contrast & result pivots', expr: 'however/yet = shift · therefore/thus = effect', tip: 'Opening sentences introduce the subject broadly without unresolved pronouns.' }
        ]
      },
      {
        chapter: 'word-relations',
        title: 'Synonyms, Antonyms & Analogies',
        entries: [
          { name: 'Tone and polarity test', expr: 'predict (+ / − / neutral) before options', tip: 'Eliminate choices whose emotional tone contradicts the context sentence.' },
          { name: 'Bridge sentence', expr: 'define "A [verb] B", apply to C : D', tip: 'Keep the exact part of speech and direction (creator→work ≠ work→creator).' }
        ]
      },
      {
        chapter: 'reading-comp',
        title: 'Reading Comprehension Strategy',
        trap: 'Watch for extreme modifiers ("always", "never", "proves", "solely")—they usually signal a false inference.',
        entries: [
          { name: 'Main idea scope', expr: 'covers all paragraphs, not one example', tip: 'Reject options that are too narrow or repeat a single minor statistic.' },
          { name: 'Inference boundary', expr: 'supported strictly by passage text', tip: 'Ignore outside world knowledge—answer only what the author implies.' }
        ]
      }
    ]
  },
  {
    slug: 'data-interpretation-and-spatial-formulas',
    subject: 'visual',
    color: 'visual',
    title: 'Data Interpretation, Spatial & CS/Geo Essentials',
    shortTitle: 'DI, Spatial & Essentials',
    seoTitle: 'Data Interpretation, Painted Cube & Spatial Formula Sheet | DailyReasoning',
    description: 'Printable cheat sheet for Data Interpretation (pie chart degrees, % growth), Painted Cube (n×n×n) formulas, Computing/Transfer Time, Accounting Identity & Solar Time.',
    keywords: 'data interpretation formulas, pie chart degree formula, painted cube formula, spatial reasoning cheat sheet, computer aptitude formulas',
    quickAnswer: 'Core DI and Spatial shortcuts in one glance: Pie chart sector angle = share% × 3.6°, Growth% = (new − old) ÷ old × 100, and for a painted n×n×n cube: 3-face corners = 8, 2-face edges = 12(n−2), 1-face centers = 6(n−2)², and 0-face inner cubes = (n−2)³.',
    sheets: [
      {
        chapter: 'data-interpretation',
        title: 'Data Interpretation Ratios',
        shortcut: '1% of any pie chart = 3.6°, 10% = 36°, 25% = 90°.',
        entries: [
          { name: 'Pie sector angle', expr: 'angle = share% × 3.6°', tip: 'Divide degrees by 3.6 to recover percentage instantly.' },
          { name: 'Percentage growth', expr: '(new − old) ÷ old × 100', tip: 'Always keep the earlier period in the denominator.' }
        ]
      },
      {
        chapter: 'spatial-mirror',
        title: 'Painted Cube Breakdown (n×n×n)',
        entries: [
          { name: '3 painted faces (corners)', expr: '8 (for n ≥ 2)', tip: 'A cube always has 8 corners.' },
          { name: '2 painted faces (edges)', expr: '12 × (n − 2)', tip: 'Each of the 12 edges loses its 2 corner cubes.' },
          { name: '1 / 0 painted faces', expr: '6(n−2)² | (n−2)³', tip: 'All four counts always sum back to n³.' }
        ]
      },
      {
        chapter: 'prep-computing',
        title: 'Computing Essentials',
        entries: [
          { name: 'Transfer time', expr: 'seconds = (MB × 8) ÷ Mbps', tip: 'Match bits to bits before dividing.' },
          { name: 'Binary search bound', expr: 'O(log n)', tip: 'Halving the search window gives logarithmic runtime.' }
        ]
      },
      {
        chapter: 'prep-accounts',
        title: 'Accounting Essentials',
        entries: [
          { name: 'Balance sheet identity', expr: 'Assets = Liabilities + Equity', tip: 'Every double-entry posting preserves equality.' },
          { name: 'Gross margin', expr: '(Net Sales − COGS) ÷ Net Sales', tip: 'Always expressed over net sales revenue.' }
        ]
      },
      {
        chapter: 'prep-geography',
        title: 'Maps & Solar Time',
        entries: [
          { name: 'Ground distance', expr: 'map cm × scale ÷ 100,000 = km', tip: 'There are 100,000 centimetres in 1 kilometre.' },
          { name: 'Longitude clock shift', expr: 'Δt = Δlongitude × 4 min', tip: 'Add moving east; subtract moving west.' }
        ]
      }
    ]
  }
];
