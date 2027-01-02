export default {
  slug: 'mock-test-analysis-error-log-method',
  title: 'How to analyse mock tests with an error log',
  seoTitle: 'How to analyse mock tests: the error-log method',
  description: 'Review a mock test in 60 minutes: sort each wrong, slow and guessed question into four groups, write one line for each, and solve it again on Sunday.',
  keywords: 'how to analyze mock tests, how to analyse mock tests, mock test error log method, mistake notebook competitive exams, how to improve mock test score, post mock review',
  category: 'Exam Strategy',
  color: 'visual',
  published: '2026-12-26',
  updated: '2027-01-02',
  featured: false,
  quickAnswer: 'Review each mock on the same day. Solve every wrong and skipped question again before you look at the solution. Then sort each one into four groups: you did not know it, you slipped, it took too long, or you guessed. Write one line for each with the rule that would have saved you, and solve those questions again on Sunday.',
  takeaways: [
    'Give the review about as much time as a one-hour mock.',
    'Solve the question again before you read the solution.',
    'Right answers that took too long, and lucky guesses, go in the log too.',
    'The biggest group in your log tells you what to do next week.'
  ],
  sections: [
    {
      id: 'four-groups',
      heading: 'Four groups for every question you did not do well',
      html: `<div class="table-wrap">
            <table>
              <thead>
                <tr><th scope="col">Group</th><th scope="col">What happened</th><th scope="col">What to do</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Gap</strong></td><td>You did not know the rule or how to start</td><td>Learn that part again and solve 10 questions on it this week</td></tr>
                <tr><td><strong>Slip</strong></td><td>You knew it, but misread or miscalculated</td><td>Find which <a href="./how-to-stop-making-silly-mistakes-in-exams.html">kind of slip</a> it was</td></tr>
                <tr><td><strong>Too slow</strong></td><td>It took more than twice the time it should</td><td>Look for a shorter way in the solution, or decide to skip that type</td></tr>
                <tr><td><strong>Guess</strong></td><td>You got it right but cannot say why</td><td>Treat it as a gap. Next time the guess may fail.</td></tr>
              </tbody>
            </table>
          </div>`
    },
    {
      id: 'workflow',
      heading: 'The 60-minute review',
      html: `<p>Take a short break after the mock, then sit down with it the same day, while you still remember what you were thinking.</p>
          <ol>
            <li><strong>10 minutes:</strong> write down your score, how many you attempted, how many were right, and the time for each section.</li>
            <li><strong>25 minutes:</strong> solve the wrong and skipped questions again with no clock and no solutions. You will get some of them right now. Those were slips or timing, not gaps.</li>
            <li><strong>15 minutes:</strong> read the solutions, also for the questions you got right but slowly.</li>
            <li><strong>10 minutes:</strong> write the log, one line for each question.</li>
          </ol>
          <p>For a two-hour paper such as CAT, allow about 90 minutes.</p>`
    },
    {
      id: 'template',
      heading: 'What to write in the log',
      html: `<div class="table-wrap">
            <table>
              <thead><tr><th scope="col">Mock</th><th scope="col">Topic</th><th scope="col">Group</th><th scope="col">What went wrong</th><th scope="col">Rule for next time</th></tr></thead>
              <tbody>
                <tr><td>4</td><td>Boats</td><td>Slip</td><td>Gave downstream speed as still-water speed</td><td>Still water is between upstream and downstream</td></tr>
                <tr><td>4</td><td>Number system</td><td>Gap</td><td>Could not find the zeros at the end of 100!</td><td>Count the fives: <code>20 + 4 = 24</code></td></tr>
                <tr><td>4</td><td>Seating</td><td>Too slow</td><td>4 minutes on one case that was wrong</td><td>Draw both cases. Leave after 90 seconds.</td></tr>
                <tr><td>4</td><td>Para-jumble</td><td>Guess</td><td>Chose by feel</td><td>Match "this" or "they" to the noun before it</td></tr>
              </tbody>
            </table>
          </div>
          <p>Keep it to one line each. Nobody reads a page of copied solutions again. A notebook or a spreadsheet will both do, and there is a <a href="../downloads/error-log-printable.html">log sheet you can print</a>.</p>
          <p>If you take your mocks in <a href="../app/">DailyReasoning</a>, questions you get wrong go into a review list and come back after 3, 10 and 30 days. The app cannot know why you missed a question, so the "what went wrong" column is still yours to fill.</p>`
    },
    {
      id: 'sunday',
      heading: 'Solve them again on Sunday',
      html: `<p>Take 45 minutes. Cover the last column and solve that week's questions on a blank sheet.</p>
          <ul>
            <li>Right and quick: put a tick beside it. You are done with it.</li>
            <li>Right but slow, or wrong again: put a star and try it again next Sunday.</li>
          </ul>
          <p>Before the next mock, read only the last column of the log. It should take under 10 minutes.</p>`
    },
    {
      id: 'stuck-score',
      heading: 'When your score stays the same for three mocks',
      html: `<p>Put the last three logs side by side and count each group. One bad mock tells you little, since some papers are harder than others. Three of them show a pattern.</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th scope="col">What you see</th><th scope="col">What to change</th></tr></thead>
              <tbody>
                <tr><td>Mostly gaps, in the same two chapters</td><td>Stop mocks for a few days and learn those chapters again</td></tr>
                <tr><td>Mostly slips</td><td>No new chapters this week. Do a slow, careful set of 15 each day.</td></tr>
                <tr><td>Mostly too slow, or easy questions you never reached</td><td>Practise <a href="./how-to-save-time-in-competitive-exams.html#three-rounds">the three rounds</a> on single sections</td></tr>
                <tr><td>Many wrong guesses</td><td>Check <a href="./how-to-score-high-in-aptitude-exams.html#guessing">when a guess is worth taking</a> in your exam</td></tr>
                <tr><td>Errors bunch up near the end of a section</td><td>Leave one or two long questions earlier, so that you do not have to rush</td></tr>
              </tbody>
            </table>
          </div>`
    },
    {
      id: 'common-mistakes',
      heading: 'Three ways a review goes wrong',
      html: `<ul>
            <li><strong>Reading the solution first.</strong> It looks obvious once you see it, so you think you knew it. Solve first.</li>
            <li><strong>A full mock every day.</strong> You leave no time to repair anything. Two mocks a week, both reviewed, is plenty.</li>
            <li><strong>Waiting until the syllabus is complete.</strong> Take one early mock to see where you stand, even if the score is low.</li>
          </ul>`
    }
  ],
  faqs: [
    { q: 'Should general awareness mistakes go in the same log?', a: 'Keep them apart. A wrong fact needs only the right fact, so a list or flash cards works better. Mixing dates and capitals with maths rules makes both harder to revise.' },
    { q: 'My score fell sharply just before the exam. What should I do?', a: 'First see whether that paper was harder, by comparing your rank or percentile if you have one. Then look for tiredness and slips. Do not start new chapters. Review that one paper, sleep properly and take a short section the next day.' }
  ]
};
