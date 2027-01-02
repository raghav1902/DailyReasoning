export default {
  slug: 'how-to-score-high-in-aptitude-exams',
  title: 'How to score high in aptitude exams: accuracy, guessing and a plan',
  seoTitle: 'How to score high in aptitude and reasoning exams',
  description: 'See how accuracy changes your score, when a guess is worth taking under negative marking in SSC, bank, railway and CAT papers, and a 12-week study plan.',
  keywords: 'how to score good in exam, how to score high in aptitude exam, competitive exam strategy, increase mock test score, negative marking strategy',
  category: 'Exam Strategy',
  color: 'quant',
  published: '2026-12-21',
  updated: '2027-01-02',
  featured: false,
  quickAnswer: 'Get more of the questions you already attempt right before you try to attempt more. Under negative marking, guess only when you can rule out options: on a one-fourth penalty you need to be right more than 1 time in 5, and on a one-third penalty more than 1 time in 4. Build the score with a weekly loop of one chapter, timed practice, a mock and a review.',
  takeaways: [
    'On SSC CGL marking, going from 70% to 90% accuracy on 70 attempts adds 35 marks out of 200.',
    'A blind guess gains nothing on average in bank papers with five options, in RRB papers or in CAT.',
    'If you can rule out two options, a guess is worth taking in every exam on this page.',
    'If there is no negative marking, never leave a question blank.'
  ],
  sections: [
    {
      id: 'accuracy-vs-attempts',
      heading: 'What accuracy does to your score',
      html: `<p>Here is the arithmetic for one student on <a href="../exams/ssc-cgl.html">SSC CGL Tier 1</a> marking: +2 for a right answer and −0.50 for a wrong one. The numbers are an example, not a real person.</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th scope="col">What the student does</th><th scope="col">Right / wrong</th><th scope="col">Score out of 200</th></tr>
              </thead>
              <tbody>
                <tr><td>Attempts 70, gets 70% right</td><td>49 / 21</td><td>98 − 10.5 = <strong>87.5</strong></td></tr>
                <tr><td>Rushes 16 more and gets half of those right</td><td>57 / 29</td><td>114 − 14.5 = <strong>99.5</strong></td></tr>
                <tr><td>Stays at 70 attempts, gets 90% right</td><td>63 / 7</td><td>126 − 3.5 = <strong>122.5</strong></td></tr>
              </tbody>
            </table>
          </div>
          <p>Extra attempts did help, by 12 marks. Better accuracy helped by 35. So fix accuracy first. Once about 85% to 90% of your answers are right, work on attempting more.</p>
          <p>Most of the gain comes from careless errors. We have a separate guide on <a href="./how-to-stop-making-silly-mistakes-in-exams.html">how to stop silly mistakes</a>.</p>`
    },
    {
      id: 'guessing',
      heading: 'When to guess under negative marking',
      html: `<p>The table shows what one guess earns on average, in marks. "Average" means over many guesses. A single guess can still go wrong.</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th scope="col">Exam and marking</th><th scope="col">Blind guess</th><th scope="col">3 options left</th><th scope="col">2 options left</th><th scope="col">You gain if you are right more than</th></tr></thead>
              <tbody>
                <tr><td>SSC CGL Tier 1: +2 / −0.50, 4 options</td><td>+0.13</td><td>+0.33</td><td>+0.75</td><td>1 in 5</td></tr>
                <tr><td>IBPS PO, SBI PO Prelims: +1 / −0.25 on a 1-mark question, 5 options</td><td>0</td><td>+0.17</td><td>+0.38</td><td>1 in 5</td></tr>
                <tr><td>RRB NTPC, Group D; GATE 1-mark MCQ: +1 / −1/3, 4 options</td><td>0</td><td>+0.11</td><td>+0.33</td><td>1 in 4</td></tr>
                <tr><td>UPSC CSAT: +2.5 / −0.83, 4 options</td><td>0</td><td>+0.28</td><td>+0.83</td><td>1 in 4</td></tr>
                <tr><td>CAT, MCQ only: +3 / −1, 4 options</td><td>0</td><td>+0.33</td><td>+1.00</td><td>1 in 4</td></tr>
                <tr><td>No penalty, such as <a href="../exams/tcs-nqt.html">TCS NQT</a>: +1 / 0, 4 options</td><td>+0.25</td><td>+0.33</td><td>+0.50</td><td>Always gain</td></tr>
              </tbody>
            </table>
          </div>
          <p>What to do with this:</p>
          <ul>
            <li><strong>Two options left:</strong> pick one and move on.</li>
            <li><strong>One option ruled out:</strong> the gain is small. Guess if you have a reason to lean one way.</li>
            <li><strong>No idea:</strong> leave it blank if there is a penalty. In SSC CGL a blind guess earns a little on average, but the time is better spent on a question you can solve.</li>
            <li><strong>No penalty:</strong> keep the last minute to fill in every blank. In CAT, questions where you type the answer have no penalty either.</li>
          </ul>
          <p>You can put in your own numbers in the <a href="../tools/negative-marking-calculator.html">negative marking calculator</a>.</p>`
    },
    {
      id: 'weekly-loop',
      heading: 'A weekly loop that builds the score',
      html: `<ol>
            <li><strong>Learn one or two chapters.</strong> Start with the ones that help most. <a href="./best-topics-to-cover-before-exams.html">Our topic list</a> gives an order.</li>
            <li><strong>Solve 15 questions without a clock, then 15 with one.</strong> If fewer than 12 of the first 15 are right, learn the chapter again before you time yourself.</li>
            <li><strong>Take a mock</strong> with the real section times and marking, once the core chapters are done. Once a week is enough at first.</li>
            <li><strong>Review it the same day.</strong> Use the <a href="./mock-test-analysis-error-log-method.html">error-log method</a>.</li>
          </ol>
          <p>If you practise in <a href="../app/">DailyReasoning</a>, it has {{paperMocks}} full-length papers with a clock, and questions you get wrong come back after 3, 10 and 30 days.</p>`
    },
    {
      id: 'twelve-week-plan',
      heading: 'A 12-week plan',
      html: `<div class="table-wrap">
            <table>
              <thead><tr><th scope="col">Weeks</th><th scope="col">Main work</th><th scope="col">Move on when</th></tr></thead>
              <tbody>
                <tr><td>1 to 4</td><td>Core chapters: percentages, ratio, profit and loss, averages, time and work, speed, series, coding, syllogisms, basic grammar. Mostly without a clock.</td><td>About 85% of your answers in a chapter are right</td></tr>
                <tr><td>5 to 8</td><td>Timed sections of 15 to 25 minutes. Practise <a href="./how-to-save-time-in-competitive-exams.html#three-rounds">the three rounds</a>. One full mock a week.</td><td>You finish round 1 of each section in time</td></tr>
                <tr><td>9 to 12</td><td>Two full mocks a week, at the hour of your real exam. Repair the chapters that keep going wrong. No new chapters in the last week.</td><td>Exam day</td></tr>
              </tbody>
            </table>
          </div>
          <p>Have only a month, and a campus test ahead? Use the <a href="./30-day-placement-aptitude-study-plan.html">30-day placement plan</a> instead.</p>`
    },
    {
      id: 'weak-or-strong',
      heading: 'Weak section or strong section first?',
      html: `<p>Read the notice for your exam. Some exams, bank exams among them, can ask for a minimum mark in each section as well as in total. If yours does, bring the weak section up to a safe level first, because a high total will not save you there.</p>
          <p>If only the total counts, look for the cheapest marks. Often these are easy questions in a section you already like, which you did not reach. For last year's cutoff, go to the exam body's own website and look at your category. Do not rely on "expected cutoff" figures.</p>`
    }
  ],
  faqs: [
    { q: 'How many mock tests should I take before the exam?', a: 'As many as you can review properly. In the plan above, one a week for a month and then two a week for a month makes 12. Forty mocks without review mostly repeat the same errors.' },
    { q: 'How many months do I need?', a: 'It depends on where you start, so take one full mock now. If you already know the school maths, campus aptitude can take a month or two of daily work. SSC and bank exams have more to cover, so plan for several months.' },
    { q: 'Do I have to attempt every question to get a high score?', a: 'No. These papers are long on purpose, and a wrong answer can cost marks. In your mocks, find the number of attempts at which your net score is highest, and use that as your target.' }
  ]
};
