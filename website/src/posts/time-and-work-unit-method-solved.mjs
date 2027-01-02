export default {
  slug: 'time-and-work-unit-method-solved',
  title: 'Time and work without fractions: the unit method',
  seoTitle: 'Time and work: unit (LCM) method, solved examples',
  description: 'Turn the job into units and time and work sums lose their fractions. Solved: two workers, someone leaves, alternate days, leaks, and sharing the pay.',
  keywords: 'time and work questions with solutions, time and work LCM method, pipes and cisterns tricks, alternate days work problem, time and work SSC CGL, work and wages',
  category: 'Shortcuts',
  color: 'quant',
  published: '2027-01-02',
  updated: '2027-01-02',
  featured: false,
  quickAnswer: 'Take the LCM of the days as the size of the job. If A needs 12 days and B needs 18, call the job 36 units. A then does 3 units a day and B does 2. Together they do 5 units a day, so they need 36 ÷ 5 = 7.2 days. Every other kind of question uses the same two numbers: units in the job and units a day.',
  sections: [
    {
      id: 'make-the-job-into-units',
      heading: 'Make the job into units',
      html: `<p>School teaches this with fractions: 1/12 + 1/18, and so on. It is correct, and it is slow. Say that the job is packing boxes. Choose a number of boxes that divides well, which is the LCM, and count boxes.</p>
          <figure style="margin:26px 0"><svg viewBox="0 0 340 84" role="img" aria-label="A bar of 36 units. Seven full days of 5 units fill 35 of them. One unit is left for day 8." style="width:100%;max-width:460px"><g fill="var(--accent)"><rect x="8" y="26" width="43" height="30" rx="4"/><rect x="53" y="26" width="43" height="30" rx="4" opacity=".72"/><rect x="98" y="26" width="43" height="30" rx="4"/><rect x="143" y="26" width="43" height="30" rx="4" opacity=".72"/><rect x="188" y="26" width="43" height="30" rx="4"/><rect x="233" y="26" width="43" height="30" rx="4" opacity=".72"/><rect x="278" y="26" width="43" height="30" rx="4"/></g><rect x="323" y="26" width="9" height="30" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><g fill="currentColor" font-size="13"><text x="8" y="16">Day 1</text><text x="278" y="16">Day 7</text><text x="8" y="76">5 units a day</text><text x="332" y="76" text-anchor="end">1 unit left</text></g></svg><figcaption class="checked">36 units at 5 a day. After 7 days 1 unit is left, and that takes one fifth of a day.</figcaption></figure>
          <div class="tip-box"><p style="margin:0"><strong>Check before you mark.</strong> Two people together take less time than the faster one, but more than half of that time. Here the answer must be between 6 and 12 days. That alone often removes two options.</p></div>`
    },
    {
      id: 'someone-leaves',
      heading: 'Someone leaves in the middle',
      html: `<p><strong>A can do a job in 20 days and B in 30. They start together, and A leaves after 6 days. How many days does the whole job take?</strong></p>
          <ul>
            <li>Job: 60 units. A does 3 a day and B does 2.</li>
            <li>First 6 days: 6 × 5 = 30 units.</li>
            <li>Left: 30 units, and B alone does 2 a day, so 15 more days.</li>
          </ul>
          <p>The whole job takes <strong>21 days</strong>. The option 15 will be there too. Read again if the question asks for the total or for the days after A left.</p>`
    },
    {
      id: 'alternate-days',
      heading: 'They work on alternate days',
      html: `<p><strong>A needs 9 days alone and B needs 12. They work one day each in turn, and A starts. When is the job finished?</strong></p>
          <ul>
            <li>Job: 36 units. A does 4 and B does 3, so a pair of days does 7.</li>
            <li>Five pairs: 35 units in 10 days.</li>
            <li>Left: 1 unit. It is A's turn, and A does 4 a day, so ¼ day.</li>
          </ul>
          <p>Answer: <strong>10¼ days</strong>. Always ask whose turn it is at the end. If B had started, the last unit would be B's, and it would take ⅓ day.</p>`
    },
    {
      id: 'pipes-and-leaks',
      heading: 'A leak is a worker who undoes the work',
      html: `<p><strong>A pipe fills a tank in 8 hours. A leak can empty the full tank in 12 hours. With both open, how long does it take to fill?</strong></p>
          <p>Tank: 24 units. The pipe puts in 3 an hour, and the leak takes out 2. So 1 unit stays each hour, and the tank needs <strong>24 hours</strong>. Pipes and cisterns is not a new chapter. It is this one with a minus sign.</p>`
    },
    {
      id: 'speed-and-groups',
      heading: 'When no days are given',
      html: `<p><strong>P works twice as fast as Q. Together they need 14 days. How long does P need alone?</strong> Give Q 1 unit a day and P 2. Together 3 a day for 14 days makes a job of 42 units. P alone needs 42 ÷ 2 = <strong>21 days</strong>.</p>
          <p><strong>15 workers finish a wall in 12 days at 8 hours a day. How many days do 10 workers need at 9 hours a day?</strong> The job is 15 × 12 × 8 = 1,440 worker-hours. The new group does 10 × 9 = 90 a day. So <strong>16 days</strong>.</p>
          <p>In both, you build the size of the job from what you know and then divide by the new speed.</p>`
    },
    {
      id: 'try-these',
      heading: 'Four to try',
      html: `<div class="faq-list">
            <details class="faq-item"><summary>A needs 15 days and B needs 10. How long do they need together?</summary><div class="faq-answer"><strong>6 days.</strong> 30 units, at 2 + 3 = 5 a day.</div></details>
            <details class="faq-item"><summary>A and B together need 12 days. A alone needs 20. How long does B need alone?</summary><div class="faq-answer"><strong>30 days.</strong> 60 units. Together 5 a day, A does 3, so B does 2.</div></details>
            <details class="faq-item"><summary>Two pipes fill a tank in 6 and 9 hours. A drain empties it in 18 hours. All three are open. How long does it take to fill?</summary><div class="faq-answer"><strong>4½ hours.</strong> 18 units, at 3 + 2 − 1 = 4 an hour.</div></details>
            <details class="faq-item"><summary>A needs 12 days and B needs 15. With C's help they finish in 5 days and are paid ₹6,000. What is C's share?</summary><div class="faq-answer"><strong>₹1,500.</strong> 60 units in 5 days is 12 a day. A does 5 and B does 4, so C does 3. Pay follows work: 3/12 of ₹6,000.</div></details>
          </div>
          <p style="margin-top:22px">"Time &amp; Work" is named in the maths syllabus of both tiers in the <a href="https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf" target="_blank" rel="noopener">SSC CGL 2026 notice</a>. Trains and boats are in our <a href="../questions/time-speed-distance-and-work.html">solved speed and work questions</a>.</p>`
    }
  ],
  faqs: [
    { q: 'Does it have to be the LCM?', a: 'No. Any number that all the days divide will work, such as 12 × 18 = 216. The LCM only keeps the numbers small.' },
    { q: 'What if the days have a fraction, such as 7½ days?', a: 'Choose a job that divides by it. For 7½ and 10 days, take 30 units: one does 4 a day and the other does 3.' }
  ]
};
