// Original Quick-Reference Formula Sheets mapped to DailyReasoning chapters.
// Written from mathematical first principles; no third-party layout or text copied.
export const FORMULA_SHEETS = [
  {
    subject: 'quant', chapter: 'percentages', title: 'Percentages & Rate Shifts',
    shortcut: 'x% of y = y% of x — swap numbers when one ends in a clean fraction (e.g. 16% of 25 = 25% of 16 = 4).',
    trap: 'A +20% jump followed by a −20% drop is NOT 0% — it is always −(r²/100) = −4%.',
    entries: [
      { name: 'Growth factor', expr: 'final = base × (1 ± r/100)', tip: 'Combine successive changes by multiplying factors, never adding raw rates.' },
      { name: 'Reverse base', expr: 'base = final ÷ (1 ± r/100)', tip: 'A 20% discount leaves 80%, so divide by 0.80 rather than adding 20%.' },
      { name: 'Offsetting usage drop', expr: 'drop% = [r / (100 + r)] × 100', tip: 'When price jumps by r%, trim quantity by this share to freeze total spend.' }
    ]
  },
  {
    subject: 'quant', chapter: 'profit-loss', title: 'Profit, Loss, Margin & Markup',
    shortcut: 'Assume CP = ₹100 whenever the question asks only for a final percentage.',
    trap: 'False-weight gain divides by actual weight handed over (e.g. 800 g), NOT the promised 1,000 g.',
    entries: [
      { name: 'Markup vs. discount', expr: 'SP = CP × (1 + m) × (1 − d)', tip: 'Treat markup m and discount d as consecutive multipliers on CP.' },
      { name: 'Margin vs. markup', expr: 'margin = profit ÷ SP | markup = profit ÷ CP', tip: 'A 20% margin on sales requires a 25% markup on cost.' },
      { name: 'Effective free-item discount', expr: 'discount% = free ÷ (paid + free) × 100', tip: 'Always divide by total units received, not only units paid for.' }
    ]
  },
  {
    subject: 'quant', chapter: 'interest', title: 'Simple & Compound Interest',
    entries: [
      { name: 'Simple interest amount', expr: 'A = P × (1 + r·t / 100)', tip: 'Interest stays flat every period because it applies only to principal P.' },
      { name: 'Compound amount', expr: 'A = P × (1 + r/n)^(n·t)', tip: 'For half-yearly compounding use n = 2; for quarterly use n = 4.' },
      { name: 'Two-year CI minus SI', expr: 'Δ₂ = P × (r / 100)²', tip: 'The extra amount is simply one year of interest earned on year 1’s interest.' }
    ]
  },
  {
    subject: 'quant', chapter: 'ratios', title: 'Ratios, Partnership & Proportion',
    entries: [
      { name: 'Chain merge', expr: 'scale shared term to LCM', tip: 'To join A:B and B:C, bring both B entries to the same least common multiple.' },
      { name: 'Time-weighted profit', expr: 'share ∝ capital × active months', tip: 'Multiply each partner’s investment by how long it stayed in the business.' },
      { name: 'Mean proportional', expr: 'm = √(a × b)', tip: 'Valid for positive quantities a and b in continued proportion a : m = m : b.' }
    ]
  },
  {
    subject: 'quant', chapter: 'averages', title: 'Averages & Age Balances',
    entries: [
      { name: 'Arithmetic sequence mean', expr: 'mean = (first + last) ÷ 2', tip: 'Holds whenever consecutive terms share a fixed step.' },
      { name: 'Replacement shift', expr: 'new item = old item + count × Δmean', tip: 'Positive Δmean adds weight/score; negative Δmean subtracts it.' },
      { name: 'Age gap invariant', expr: 'A(t) − B(t) = constant', tip: 'The difference between two people’s ages never changes over time.' }
    ]
  },
  {
    subject: 'quant', chapter: 'hcf-lcm', title: 'HCF & LCM Identities',
    entries: [
      { name: 'Two-number product', expr: 'a × b = HCF(a,b) × LCM(a,b)', tip: 'Holds strictly for two positive integers, not three or more.' },
      { name: 'Same remainder divisor', expr: 'HCF(|a−b|, |b−c|, |a−c|)', tip: 'Subtracting pairwise cancels out the unknown common remainder.' },
      { name: 'Minimum common remainder', expr: 'LCM(divisors) + r', tip: 'Works when every divisor leaves the same remainder r.' }
    ]
  },
  {
    subject: 'quant', chapter: 'number-system', title: 'Number System & Divisibility',
    entries: [
      { name: 'Divisor count', expr: 'τ(pᵃqᵇ…) = (a+1)(b+1)…', tip: 'Factor into distinct primes first, then multiply shifted exponents.' },
      { name: 'Trailing zeros in n!', expr: '⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + …', tip: 'Factors of 2 are plentiful, so factors of 5 cap the zero count.' },
      { name: 'Divisibility by 11', expr: '(sum odd positions) − (sum even positions) ≡ 0 (mod 11)', tip: 'Zero or any multiple of 11 confirms divisibility.' }
    ]
  },
  {
    subject: 'quant', chapter: 'tsd', title: 'Speed, Trains & Boats',
    shortcut: 'Memorise key pairs: 36 km/h = 10 m/s, 54 km/h = 15 m/s, 72 km/h = 20 m/s, 90 km/h = 25 m/s.',
    trap: 'When a train crosses a platform or tunnel, distance is train length + platform length — never just one.',
    entries: [
      { name: 'Unit conversion', expr: 'km/h × 5/18 = m/s', tip: 'Invert to 18/5 when converting m/s back to km/h.' },
      { name: 'Equal-distance average', expr: 'v_avg = 2ab ÷ (a + b)', tip: 'Always strictly less than the arithmetic mean when a ≠ b.' },
      { name: 'Boat and current', expr: 'boat = (D+U)/2 | current = (D−U)/2', tip: 'D is downstream speed; U is upstream speed.' }
    ]
  },
  {
    subject: 'quant', chapter: 'time-work', title: 'Time, Work & Pipes',
    entries: [
      { name: 'LCM unit method', expr: 'work = LCM(times) | rate = work ÷ time', tip: 'Avoids messy fractions by assigning integer units per day or hour.' },
      { name: 'Inlet with drain', expr: 'net rate = fill rate − drain rate', tip: 'A tank fills only when net rate stays positive.' },
      { name: 'Worker-day balance', expr: '(W₁ × D₁) ÷ O₁ = (W₂ × D₂) ÷ O₂', tip: 'Keep total output O in the denominator whenever workloads differ.' }
    ]
  },
  {
    subject: 'quant', chapter: 'mixtures', title: 'Mixtures & Alligation',
    entries: [
      { name: 'Alligation ratio', expr: 'cheap : dear = (d − m) : (m − c)', tip: 'Mean m must lie strictly between cheap value c and dear value d.' },
      { name: 'Repeated replacement', expr: 'remaining = V × (1 − x/V)ⁿ', tip: 'Here x is replaced per cycle for n identical cycles.' }
    ]
  },
  {
    subject: 'quant', chapter: 'algebra', title: 'Algebra, Roots & Progressions',
    entries: [
      { name: 'Reciprocal square', expr: 'x² + x⁻² = (x + x⁻¹)² − 2', tip: 'With a minus sign inside, add 2 instead of subtracting.' },
      { name: 'Vieta root relations', expr: 'α + β = −b/a | αβ = c/a', tip: 'For ax² + bx + c = 0, read sums and products without factoring.' },
      { name: 'AP sum', expr: 'Sₙ = (n/2) × [2a + (n−1)d]', tip: 'Equivalent to n × (first + last) ÷ 2.' }
    ]
  },
  {
    subject: 'quant', chapter: 'probability', title: 'Counting & Probability',
    entries: [
      { name: 'Complement rule', expr: 'P(at least one) = 1 − P(none)', tip: 'Usually much faster than summing every favourable case.' },
      { name: 'Repeated-letter anagrams', expr: 'n! ÷ (r₁! × r₂! × …)', tip: 'Divide by factorials of identical-item counts.' }
    ]
  },
  {
    subject: 'quant', chapter: 'mensuration', title: 'Mensuration (2D & 3D)',
    entries: [
      { name: 'Rhombus area', expr: 'A = (d₁ × d₂) ÷ 2', tip: 'Uses the two perpendicular diagonals directly.' },
      { name: 'Cylinder volume', expr: 'V = πr²h', tip: 'Area scales as linear scale²; volume scales as linear scale³.' }
    ]
  },
  {
    subject: 'quant', chapter: 'geometry', title: 'Geometry Core Theorems',
    entries: [
      { name: 'Regular polygon angles', expr: 'exterior = 360°/n | interior = 180° − ext', tip: 'Work via the exterior angle to avoid memorising big sums.' },
      { name: 'Tangent–radius right angle', expr: 'r² + t² = d²', tip: 'A tangent meets the radius at 90° at the point of contact.' },
      { name: 'Similar area scaling', expr: 'A₁/A₂ = (s₁/s₂)²', tip: 'Side ratios square for area ratios.' }
    ]
  },
  {
    subject: 'logic', chapter: 'number-series', title: 'Number & Letter Series Patterns',
    entries: [
      { name: 'Second-order differences', expr: 'Δ₁, Δ₂ = constant or linear', tip: 'Always write the gap between adjacent terms first; if irregular, take the gap of the gaps.' },
      { name: 'Interleaved series', expr: 'check odd and even positions separately', tip: 'When values jump up and down alternately, split into two independent sequences.' },
      { name: 'Powers near index', expr: 'n² ± c  |  n³ ± n', tip: 'Scan for values close to squares (1,4,9,16…) and cubes (1,8,27,64…).' }
    ]
  },
  {
    subject: 'logic', chapter: 'coding-directions', title: 'Coding, Directions & Blood Relations',
    entries: [
      { name: 'Alphabet position sum', expr: 'opposite letters sum to 27 (A↔Z)', tip: 'Use EJOTY (5, 10, 15, 20, 25) to locate any letter rank instantly.' },
      { name: 'Pythagoras shortest distance', expr: 'd = √(ΔEW² + ΔNS²)', tip: 'Track net East–West and North–South totals separately before taking the root.' },
      { name: 'Morning vs evening shadow', expr: 'AM: shadow points W · PM: shadow points E', tip: 'Draw the person’s facing arrow first, then read left or right from that arrow.' }
    ]
  },
  {
    subject: 'logic', chapter: 'clocks-calendars', title: 'Clocks & Calendars',
    entries: [
      { name: 'Hand angle', expr: 'θ = |30H − 5.5M|', tip: 'Take 360° − θ if the result exceeds 180°.' },
      { name: 'Mirror clock time', expr: 'actual = 11:60 − seen', tip: 'For 12:xx, subtract from 23:60.' },
      { name: 'Gregorian leap rule', expr: 'divisible by 4, except centuries unless ÷ 400', tip: '1900 is common; 2000 is leap.' }
    ]
  },
  {
    subject: 'logic', chapter: 'data-sufficiency', title: 'Data Sufficiency Checklist',
    entries: [
      { name: 'Test each alone first', expr: 'I alone → II alone → I + II', tip: 'Never carry facts from Statement I while evaluating Statement II alone.' },
      { name: 'Uniqueness rule', expr: '1 exact value = sufficient; ±k = NOT sufficient', tip: 'Yes/No questions are sufficient if a statement proves a definite "No" as well as a definite "Yes".' }
    ]
  },
  {
    subject: 'verbal', chapter: 'word-relations', title: 'Synonyms, Antonyms & Analogies',
    entries: [
      { name: 'Tone and polarity test', expr: 'predict (+ / − / neutral) before options', tip: 'Eliminate choices whose emotional tone contradicts the context sentence.' },
      { name: 'Bridge sentence for analogies', expr: 'define "A [verb] B", apply to C : D', tip: 'Keep the exact part of speech and direction (creator→work ≠ work→creator).' }
    ]
  },
  {
    subject: 'verbal', chapter: 'grammar-spot', title: 'Grammar & Sentence Correction',
    entries: [
      { name: 'Neither…nor agreement', expr: 'verb matches the nearer subject', tip: 'Check plural/singular on the noun closest to the verb.' },
      { name: 'Indefinite singular subjects', expr: 'each, every, either, neither → singular verb', tip: 'Ignore plural nouns inside prepositional phrases like "of the players".' },
      { name: 'Parallelism & comparisons', expr: 'match gerund/infinitive forms & like-with-like', tip: 'Compare battery life to "that of" the old model, not to the old model itself.' }
    ]
  },
  {
    subject: 'verbal', chapter: 'para-jumbles', title: 'Para-Jumbles & Coherence',
    entries: [
      { name: 'Mandatory pairs', expr: 'full noun → pronoun ("he/they/this")', tip: 'Lock linked pairs together before hunting for the opening sentence.' },
      { name: 'Contrast & result pivots', expr: 'however/yet = shift · therefore/thus = effect', tip: 'Opening sentences introduce the subject broadly without unresolved pronouns.' }
    ]
  },
  {
    subject: 'verbal', chapter: 'reading-comp', title: 'Reading Comprehension Strategy',
    entries: [
      { name: 'Main idea scope', expr: 'covers all paragraphs, not one example', tip: 'Reject options that are too narrow or repeat a single minor statistic.' },
      { name: 'Extreme-word trap', expr: 'beware: always, never, proves, solely', tip: 'Valid inferences stay strictly within what the passage supports.' }
    ]
  },
  {
    subject: 'logic', chapter: 'deduction', title: 'Syllogisms, Ranking & Logic',
    entries: [
      { name: 'Line total from both ends', expr: 'N = left + right − 1', tip: 'Subtract 1 so the anchored person is counted once.' },
      { name: 'All-A-are-B trap', expr: 'All A are B ↛ All B are A', tip: 'Check counterexample Venn diagrams before accepting a conclusion.' }
    ]
  },
  {
    subject: 'visual', chapter: 'spatial-mirror', title: 'Painted Cube Breakdown (n×n×n)',
    entries: [
      { name: '3 painted faces (corners)', expr: '8 (for n ≥ 2)', tip: 'A cube always has 8 corners.' },
      { name: '2 painted faces (edges)', expr: '12 × (n − 2)', tip: 'Each of the 12 edges loses its 2 corner cubes.' },
      { name: '1 / 0 painted faces', expr: '6(n−2)² | (n−2)³', tip: 'All four counts always sum back to n³.' }
    ]
  },
  {
    subject: 'visual', chapter: 'data-interpretation', title: 'Data Interpretation Ratios',
    entries: [
      { name: 'Pie sector angle', expr: 'angle = share% × 3.6°', tip: '1% of any pie chart equals 3.6 degrees.' },
      { name: 'Percentage growth', expr: '(new − old) ÷ old × 100', tip: 'Always keep the earlier period in the denominator.' }
    ]
  },
  {
    subject: 'subjects', chapter: 'prep-computing', title: 'Computing Essentials',
    entries: [
      { name: 'Transfer time', expr: 'seconds = (MB × 8) ÷ Mbps', tip: 'Match bits to bits before dividing.' },
      { name: 'Binary search bound', expr: 'O(log n)', tip: 'Halving the search window gives logarithmic runtime.' }
    ]
  },
  {
    subject: 'subjects', chapter: 'prep-accounts', title: 'Accounting Essentials',
    entries: [
      { name: 'Balance sheet identity', expr: 'Assets = Liabilities + Equity', tip: 'Every double-entry posting preserves equality.' },
      { name: 'Gross margin', expr: '(Net Sales − COGS) ÷ Net Sales', tip: 'Always expressed over net sales revenue.' }
    ]
  },
  {
    subject: 'subjects', chapter: 'prep-geography', title: 'Maps & Solar Time',
    entries: [
      { name: 'Ground distance', expr: 'map cm × scale ÷ 100,000 = km', tip: 'There are 100,000 centimetres in 1 kilometre.' },
      { name: 'Longitude clock shift', expr: 'Δt = Δlongitude × 4 min', tip: 'Add moving east; subtract moving west.' }
    ]
  }
];
