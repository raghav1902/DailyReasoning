export default {
  slug: 'mental-math-shortcuts-for-competitive-exams',
  title: '15 mental maths shortcuts for competitive exams, with examples',
  seoTitle: '15 mental maths shortcuts for SSC, bank and CAT exams',
  description: '15 calculation shortcuts with worked examples: percentages, fractions, squares, km/h to m/s, CI minus SI, time and work, plus rounding for data questions.',
  keywords: 'mental math shortcuts for exams, fast calculation tricks aptitude, vedic math tricks competitive exams, percentage shortcut tricks, speed math IBPS SSC',
  category: 'Shortcuts',
  color: 'quant',
  published: '2026-12-25',
  updated: '2027-01-02',
  featured: false,
  quickAnswer: 'Learn the shortcuts that work on any number, not the ones that need a special number. The most useful are: x% of y equals y% of x, fractions for common percentages (12.5% = 1/8), squares of numbers ending in 5, multiplying by 5/18 to turn km/h into m/s, and P × (r/100)² for the gap between compound and simple interest over two years.',
  takeaways: [
    'Learn the fraction for each common percentage before anything else.',
    'Use the LCM of the days as the total work, and most fractions disappear.',
    'In data questions, look at the gap between the options before you divide.',
    'A shortcut is ready for the exam when you no longer have to think about it.'
  ],
  sections: [
    {
      id: 'percentage-shortcuts',
      heading: 'Percentages (1 to 5)',
      html: `<ol>
            <li><strong>Swap them.</strong> <code>x% of y = y% of x</code>. So 16% of 25 is 25% of 16, which is 4.</li>
            <li><strong>Break them up.</strong> 17% of 420 is 10% + 5% + 2%: <code>42 + 21 + 8.4 = 71.4</code>.</li>
            <li><strong>Use fractions.</strong> <code>12.5% = 1/8</code>, <code>14.29% = 1/7</code>, <code>16.67% = 1/6</code>, <code>37.5% = 3/8</code>, <code>66.67% = 2/3</code>. Practise them with the <a href="../tools/percentage-fraction-converter.html">percentage and fraction tool</a>.</li>
            <li><strong>Up r%, then down r%.</strong> The result is always a fall of <code>r²/100</code> per cent. Up 20% and down 20% is a 4% fall.</li>
            <li><strong>Price up, spending the same.</strong> If the price rises by r%, use less by <code>r/(100 + r)</code>. For a 25% rise, that is <code>25/125 = 20%</code> less.</li>
          </ol>`
    },
    {
      id: 'multiplication-squares',
      heading: 'Multiplication and squares (6 to 10)',
      html: `<ol start="6">
            <li><strong>Squares of numbers ending in 5.</strong> Multiply the first part by the next number, then write 25. For 75²: <code>7 × 8 = 56</code>, so 5,625.</li>
            <li><strong>Times 5.</strong> Halve the number, then multiply by 10. <code>468 × 5 = 2,340</code>.</li>
            <li><strong>Times 25.</strong> Divide by 4, then multiply by 100. <code>64 × 25 = 1,600</code>.</li>
            <li><strong>Two numbers equally far from a round number.</strong> <code>48 × 52 = 50² − 2² = 2,496</code>.</li>
            <li><strong>Two digits times 11.</strong> Put the sum of the digits in the middle: <code>53 × 11 = 583</code>. If the sum is 10 or more, carry 1: <code>78 × 11 = 858</code>.</li>
          </ol>
          <p>Also learn squares up to 30 and cubes up to 15. They are on our <a href="../cheat-sheets/squares-cubes-tables.html">squares, cubes and tables sheet</a>.</p>`
    },
    {
      id: 'word-problem-shortcuts',
      heading: 'Word problems (11 to 15)',
      html: `<ol start="11">
            <li><strong>km/h to m/s.</strong> Multiply by 5/18. Remember four pairs: 36 is 10, 54 is 15, 72 is 20, 90 is 25. So a 180 m train at 72 km/h crosses a 220 m platform in <code>400 ÷ 20 = 20</code> seconds.</li>
            <li><strong>CI minus SI for two years.</strong> It is <code>P × (r/100)²</code>. On ₹8,000 at 5%: <code>8,000 × 1/400 = ₹20</code>. This works only for two years with yearly compounding.</li>
            <li><strong>Time and work with the LCM.</strong> A takes 12 days and B takes 18. Take the total work as 36 units. A does 3 a day and B does 2, so together they need <code>36 ÷ 5 = 7.2</code> days.</li>
            <li><strong>Average speed over equal distances.</strong> It is <code>2ab/(a + b)</code>. Going at 30 and returning at 60 gives <code>3,600 ÷ 90 = 40</code> km/h, not 45.</li>
            <li><strong>Pie charts.</strong> 1% is 3.6°. So 10% is 36° and 25% is 90°.</li>
          </ol>
          <p>The full list of formulas is on the <a href="../formulas/quantitative-aptitude-formulas.html">quant formula sheet</a>.</p>`
    },
    {
      id: 'try-these',
      heading: 'Try these five without a pen',
      html: `<ol>
            <li>48% of 25</li>
            <li>85²</li>
            <li>39 × 41</li>
            <li>Price up 10%, then down 10%</li>
            <li>A does a job in 10 days and B in 15. How long together?</li>
          </ol>
          <p><strong>Answers:</strong> 12 (a quarter of 48); 7,225; 1,599 (1,600 − 1); a 1% fall; 6 days (30 units at 5 a day).</p>`
    },
    {
      id: 'divisibility',
      heading: 'Divisibility checks, for cancelling quickly',
      html: `<div class="table-wrap">
            <table>
              <thead><tr><th scope="col">Divide by</th><th scope="col">Check</th><th scope="col">Example</th></tr></thead>
              <tbody>
                <tr><td>3 or 9</td><td>The digits add up to a multiple of 3 or 9</td><td>4,329: digits add to 18, so it divides by 9</td></tr>
                <tr><td>4</td><td>The last two digits divide by 4</td><td>1,536: 36 divides by 4</td></tr>
                <tr><td>8</td><td>The last three digits divide by 8</td><td>7,512: 512 ÷ 8 = 64</td></tr>
                <tr><td>6</td><td>Even, and the digits add to a multiple of 3</td><td>414: even, digits add to 9</td></tr>
                <tr><td>11</td><td>Add every second digit, add the others, subtract. You get 0 or a multiple of 11.</td><td>2,728: (7 + 8) − (2 + 2) = 11</td></tr>
              </tbody>
            </table>
          </div>
          <p>Cancel before you multiply. In <code>(486 × 75) ÷ (18 × 25)</code>, 486 ÷ 18 is 27 and 75 ÷ 25 is 3, so the answer is 81.</p>`
    },
    {
      id: 'approximation',
      heading: 'Rounding in data interpretation',
      html: `<ul>
            <li><strong>Options far apart? Round.</strong> For <code>4,892 ÷ 19,840</code> with options 18%, 24.7%, 31% and 39%, use <code>4,900 ÷ 20,000 = 24.5%</code>. Only one option is near.</li>
            <li><strong>Use 10% and 1% steps.</strong> Is 312 more than 20% of 1,480? 10% is 148, so 20% is 296. Yes, and the extra 16 is about 1%, so the answer is close to 21%.</li>
            <li><strong>Compare fractions by cross-multiplying.</strong> For 13/19 and 17/24: <code>13 × 24 = 312</code> and <code>17 × 19 = 323</code>. So 17/24 is bigger.</li>
          </ul>
          <p>If two options are within 1% or 2% of each other, do the sum properly. Use your pen as well when a sum has several minus signs or steps. That is where <a href="./how-to-stop-making-silly-mistakes-in-exams.html">silly mistakes</a> come from.</p>`
    },
    {
      id: 'practice-plan',
      heading: 'Three weeks of practice, 10 minutes a day',
      html: `<ol>
            <li><strong>Week 1:</strong> fractions for percentages, and the four speed pairs.</li>
            <li><strong>Week 2:</strong> squares, cubes, and multiplying by 5, 25 and 11.</li>
            <li><strong>Week 3:</strong> choose one shortcut a day and use it in real questions. Time 10 questions at the start and the end of the week.</li>
          </ol>`
    }
  ],
  faqs: [
    { q: 'How far should I learn multiplication tables?', a: 'Up to 20 is a good target for SSC and bank exams. If that is far off, get up to 12 quite firm first, and then add one table a week.' },
    { q: 'Is Vedic maths worth learning for these exams?', a: 'A few of its methods are already in this list, such as squares ending in 5. Many others need numbers of a special shape, and exam questions rarely give you those. Learn fractions and cancelling first.' }
  ]
};
