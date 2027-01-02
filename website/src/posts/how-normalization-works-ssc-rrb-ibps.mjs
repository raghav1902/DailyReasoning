export default {
  slug: 'how-normalization-works-ssc-rrb-ibps',
  title: 'How normalization works in SSC, RRB and IBPS exams',
  seoTitle: 'How normalization works in SSC, RRB and IBPS exams',
  description: 'The equipercentile method SSC now uses, the RRB percentile score and the IBPS rule, in simple steps with a worked example you can check on paper.',
  keywords: 'how normalization works SSC CGL, SSC equipercentile normalization formula, RRB NTPC percentile score calculation, IBPS normalization rules, tough shift vs easy shift marks',
  category: 'Exams',
  color: 'logic',
  published: '2026-12-29',
  updated: '2027-01-02',
  featured: false,
  quickAnswer: 'When an exam runs in many shifts, each shift gets a different paper. Normalization makes the marks fair to compare. SSC finds your percentile in your own shift, finds the marks with the same percentile in every other shift, and takes the average. RRB ranks people by their percentile in the shift. IBPS also uses an equipercentile method. In all three, what counts is how you did against the people in your own shift.',
  takeaways: [
    'SSC stopped using its older formula in June 2025. Many videos and calculators still explain the old one.',
    'Lower marks in a hard shift can become higher normalized marks than more marks in an easy shift.',
    'There are no extra marks for accuracy. Only your marks after negative marking are used.',
    'You cannot work out your normalized marks yourself, because you need the marks of everyone in every shift.'
  ],
  sections: [
    {
      id: 'why-normalization-exists',
      heading: 'Why raw marks cannot be compared',
      html: `<p>A big exam cannot seat everyone at once. SSC CGL 2025 ran in <a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2171927" target="_blank" rel="noopener">45 shifts over 15 days</a>. Each shift had its own paper, and no two papers are exactly equal. If the average in one shift is 112 and in another 148, then 130 marks is well above average in the first and below average in the second. Normalization corrects for this.</p>`
    },
    {
      id: 'ssc-equipercentile',
      heading: 'SSC: the equipercentile method',
      html: `<p>SSC announced this method in a <a href="https://www.freepressjournal.in/education/ssc-introduces-new-normalisation-method-for-multi-shift-exams-adopts-equipercentile-system" target="_blank" rel="noopener">notice dated 2 June 2025</a>, and the <a href="https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf" target="_blank" rel="noopener">SSC CGL 2026 notice</a> refers to it. <a href="https://www.pw.live/ssc/exams/ssc-gd-marks-normalisation-2026" target="_blank" rel="noopener">It works in three steps</a>.</p>
          <h3>Step 1: your percentile in your shift</h3>
          <p>Count the people in your shift whose marks are equal to yours or lower. Divide by everyone who appeared in that shift.</p>
          <p><code>P = m ÷ N</code></p>
          <p>If 10,000 people appeared and 8,500 of them have your marks or less, P = 0.85.</p>
          <h3>Step 2: the matching marks in the other shifts</h3>
          <p>Now find the marks that have the same percentile, 0.85, in every other shift. Often nobody sits exactly there. Then the marks are taken from the two nearest points, in proportion:</p>
          <p><code>X = x₁ + (P − p₁) ÷ (p₂ − p₁) × (x₂ − x₁)</code></p>
          <p>Suppose that in another shift 130 marks has percentile 0.84 and 132 marks has 0.86. Your 0.85 is halfway between them, so the matching marks are 130 + ½ × 2 = <strong>131</strong>.</p>
          <h3>Step 3: the average</h3>
          <p>Add your own marks and the matching marks from every other shift. Divide by the number of shifts. That average is your normalized score.</p>`
    },
    {
      id: 'worked-numeric-example',
      heading: 'Worked example: 126 marks beats 142',
      html: `<p>These numbers are made up, with only three shifts, so that you can check the sums.</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th scope="col">Candidate</th><th scope="col">Raw marks</th><th scope="col">Percentile in own shift</th><th scope="col">Matching marks in shifts 1, 2, 3</th><th scope="col">Normalized</th></tr></thead>
              <tbody>
                <tr><td><strong>Asha</strong>, shift 1 (hard)</td><td>126</td><td>0.92</td><td>126, 146, 136</td><td>408 ÷ 3 = <strong>136</strong></td></tr>
                <tr><td><strong>Ravi</strong>, shift 2 (easy)</td><td>142</td><td>0.88</td><td>120, 142, 131</td><td>393 ÷ 3 = <strong>131</strong></td></tr>
              </tbody>
            </table>
          </div>
          <p>Ravi has 16 more raw marks. But Asha did better than 92% of a hard shift, while Ravi did better than 88% of an easy one. After normalization Asha is 5 marks ahead. Asha gained 10 marks and Ravi lost 11.</p>`
    },
    {
      id: 'rrb-and-ibps',
      heading: 'RRB and IBPS',
      html: `<h3>RRB (NTPC, Group D, ALP)</h3>
          <p>RRB uses <a href="https://testbook.com/news/railway-rrb-normalization-method-2026-out/" target="_blank" rel="noopener">two numbers</a>, set out in its notice of 4 November 2024.</p>
          <ul>
            <li><strong>Percentile score, for the merit list.</strong> It is the number of people in your shift with your marks or less, divided by everyone who appeared in it, times 100. It is kept to five decimal places so that fewer people tie. If 94,182 of 1,00,000 people have your marks or less, your score is 94.18200.</li>
            <li><strong>Normalized marks, for the minimum pass marks.</strong> The shift with the highest average becomes the base shift, and your percentile is turned into marks on that shift's scale.</li>
          </ul>
          <p>The top scorer of every shift gets 100. If two people have the same score, the older one is placed first.</p>
          <h3>IBPS (PO and Clerk)</h3>
          <p>The IBPS notices for 2026 (<a href="https://www.bankersadda.com/wp-content/uploads/multisite/2026/07/31234357/Notification_CRP_CSA_XVI-Final.pdf" target="_blank" rel="noopener">copy of the Clerk notice</a>) say that scores from different sessions are adjusted with an equipercentile method, after the cut for wrong answers. IBPS does not publish the working for each candidate. Your score card shows the result.</p>`
    },
    {
      id: 'shift-percentile-calculator-table',
      heading: 'Percentile is not percentage',
      html: `<p>A percentage is your share of the total marks. A percentile is the share of people you are level with or ahead of. In a shift of 1,00,000 people:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th scope="col">Percentile</th><th scope="col">People at or below your marks</th><th scope="col">People above you</th></tr></thead>
              <tbody>
                <tr><td>99.5</td><td>99,500</td><td>500</td></tr>
                <tr><td>98</td><td>98,000</td><td>2,000</td></tr>
                <tr><td>95</td><td>95,000</td><td>5,000</td></tr>
                <tr><td>90</td><td>90,000</td><td>10,000</td></tr>
                <tr><td>75</td><td>75,000</td><td>25,000</td></tr>
              </tbody>
            </table>
          </div>
          <p>So 75 percentile is not "75 marks". It means that one person in four did better.</p>`
    },
    {
      id: 'smart-exam-tactics-norm',
      heading: 'What to do in the exam and after it',
      html: `<ul>
            <li><strong>If the paper feels hard,</strong> it is hard for your whole shift. Do not guess to reach a fixed number of attempts. Take the questions you can do.</li>
            <li><strong>If the paper feels easy,</strong> check your sums. Many people will be close to your marks, so one careless mistake moves you down further.</li>
            <li><strong>When the answer key comes,</strong> work out your raw marks: +2 and −0.50 in SSC CGL Tier 1, +1 and −1/3 in the RRB exams. If you find a wrong key, object inside the window with proof from a standard book.</li>
            <li><strong>Do not wait for the result.</strong> Websites that guess your normalized marks do not have the full data. Start on the next stage.</li>
          </ul>
          <p>Use our <a href="../tools/negative-marking-calculator.html">negative marking calculator</a> to count your raw marks and to see when a guess is worth it.</p>`
    }
  ],
  faqs: [
    { q: 'Can normalization reduce my marks?', a: 'Yes. If your shift was easier than the others, the matching marks in the other shifts are lower than yours, so the average comes down. In the example above, 142 became 131.' },
    { q: 'Why did SSC change the old formula?', a: 'The old formula, used from 2019, depended on the average of the top 0.1% and on the spread of marks in each shift. A few very high scores could move everyone. The new one compares your position with the whole shift.' },
    { q: 'Can I ask for an easier shift?', a: 'No. The exam body assigns your shift. Two people with the same percentile in their own shifts end up with the same or nearly the same result, so the shift itself matters less than people fear.' }
  ]
};
