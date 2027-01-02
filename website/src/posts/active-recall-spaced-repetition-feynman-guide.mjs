export default {
  slug: 'active-recall-spaced-repetition-feynman-guide',
  title: 'Active recall, spaced repetition and the Feynman technique',
  seoTitle: 'Active recall, spaced repetition and Feynman technique',
  description: 'How to remember what you study: test yourself, review after 1, 3, 7 and 14 days, and explain it simply. With a three-box card system and a paper tracker.',
  keywords: 'active recall vs passive reading, spaced repetition schedule exams, Feynman technique study guide, Leitner system flashcards, how to remember what you study, 1 3 7 14 revision',
  category: 'Study Science',
  color: 'verbal',
  published: '2026-12-29',
  updated: '2027-01-02',
  featured: false,
  quickAnswer: 'Explain a new topic in simple words to find the gaps (the Feynman technique). Then close the book and write what you remember (active recall). Then do it again after about 1, 3, 7 and 14 days (spaced repetition). Testing yourself feels harder than reading your notes again, and that effort is what makes the memory last.',
  takeaways: [
    'In a well-known experiment, students who tested themselves remembered 61% after a week. Students who only read again remembered 40%.',
    'Reading again wins for the first few minutes, which is why it fools us.',
    'The 1-3-7-14 day plan is a simple rule of thumb, not a law. Spacing matters more than the exact days.',
    'If you cannot explain a formula simply, you will find it hard to use in a new kind of question.'
  ],
  sections: [
    {
      id: 'evidence',
      heading: 'What the research says',
      html: `<ul>
            <li><strong>Testing yourself.</strong> In a 2006 experiment, one group read a passage again and again, and another group kept writing down what they remembered. Five minutes later the readers were ahead, 81% to 75%. One week later the self-testers were far ahead, <a href="https://source.washu.edu/2006/03/repeated-testtaking-better-for-retention-than-repeated-studying/" target="_blank" rel="noopener">61% to 40%</a>.</li>
            <li><strong>Leaving gaps.</strong> A study of more than 1,350 people found that <a href="https://digitalcommons.usf.edu/psy_facpub/1766/" target="_blank" rel="noopener">the best gap depends on how far away the test is</a>. For a test one week later, the best gap was about 20 to 40% of that time, or roughly one and a half to three days. For a test a year later it was about 5 to 10%, or roughly three to five weeks.</li>
            <li><strong>Mixing topics.</strong> In 54 Class 7 maths classes in Florida, students whose homework mixed different kinds of problems scored <a href="https://ies.ed.gov/use-work/awards/efficacy-study-interleaved-mathematics-practice?ID=1790" target="_blank" rel="noopener">61% in a surprise test a month later</a>. Students who did one kind at a time scored 38%.</li>
          </ul>`
    },
    {
      id: 'weekly-workflow',
      heading: 'The method, step by step',
      html: `<ol>
            <li><strong>Learn.</strong> Read the topic once and work through the solved examples.</li>
            <li><strong>Explain.</strong> In three minutes, explain it aloud as if to a younger cousin. The place where you stop or reach for a big word is the part you do not know yet. Read that part again.</li>
            <li><strong>Recall.</strong> Close everything. Write all you remember on a blank sheet: formulas, steps, one example. Then open the book and correct it in another colour.</li>
            <li><strong>Practise.</strong> Solve 15 questions without looking. From the second review onwards, mix in questions from older topics.</li>
            <li><strong>Return.</strong> Repeat the recall step after 1, 3, 7 and 14 days. It takes ten minutes, not an hour.</li>
          </ol>`
    },
    {
      id: 'leitner-setup',
      heading: 'Three boxes for formulas, words and facts',
      html: `<p>This is called the Leitner system. You need paper cards and three envelopes. Write one question on the front of a card and one short answer on the back.</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th scope="col">Box</th><th scope="col">When you open it</th><th scope="col">What is in it</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>Every day</td><td>New cards, and every card you got wrong</td></tr>
                <tr><td>2</td><td>Every 3 days</td><td>Cards you got right once</td></tr>
                <tr><td>3</td><td>Once a week</td><td>Cards you got right twice in a row</td></tr>
              </tbody>
            </table>
          </div>
          <p>Right answer: the card moves up one box. Wrong answer: it goes back to Box 1, whichever box it came from. “I almost had it” counts as wrong. If cards pile up, do 25 a day until the pile is gone.</p>
          <p>If you prefer a phone, <a href="https://apps.ankiweb.net/" target="_blank" rel="noopener">Anki</a> sets the gaps for you. Our <a href="../formulas/index.html">formula sheets</a> are a good source for cards. In <a href="../app/">DailyReasoning</a>, questions you get wrong go into a review list and come back after 3, 10 and 30 days.</p>`
    },
    {
      id: 'sample-14-day-tracker',
      heading: 'A revision tracker on paper',
      html: `<p>Draw this at the back of your notebook. Write the dates on the day you learn the topic.</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th scope="col">Topic</th><th scope="col">Learnt</th><th scope="col">+1 day</th><th scope="col">+3 days</th><th scope="col">+7 days</th><th scope="col">+14 days</th></tr></thead>
              <tbody>
                <tr><td>Percentages</td><td>4 Jan</td><td>5 Jan, done</td><td>7 Jan, done</td><td>11 Jan</td><td>18 Jan</td></tr>
                <tr><td>Time, speed and distance</td><td>6 Jan</td><td>7 Jan, done</td><td>9 Jan, weak</td><td colspan="2">Start again from 9 Jan</td></tr>
                <tr><td>Time, speed and distance (again)</td><td>9 Jan</td><td>10 Jan</td><td>12 Jan</td><td>16 Jan</td><td>23 Jan</td></tr>
              </tbody>
            </table>
          </div>
          <p>If you get fewer than 8 out of 10 right in a review, call it weak and start that topic’s dates again. Strong topics then take very little time, and weak ones get more.</p>`
    },
    {
      id: 'worked-feynman-example',
      heading: 'An example: why the compound interest shortcut works',
      html: `<p>For two years, the difference between compound and simple interest is <code>P × (r/100)²</code>. Most people learn it by heart and then forget the square. Explain it instead:</p>
          <p>“I lend ₹1,000 at 10% for two years. With simple interest I get ₹100 each year. With compound interest the first year is the same, ₹100. In the second year I also get interest on that ₹100. Ten per cent of ₹100 is ₹10. So the difference is ₹10, which is 10% of 10% of ₹1,000. That is why the rate appears twice.”</p>
          <p>Now a changed question does not scare you. If the rate is 10% in the first year and 12% in the second, the difference is 12% of the first year’s ₹100, which is ₹12.</p>`
    },
    {
      id: 'subject-by-subject-recall',
      heading: 'How to use it in each subject',
      html: `<div class="table-wrap">
            <table>
              <thead><tr><th scope="col">Subject</th><th scope="col">How to test yourself</th><th scope="col">A question you should be able to explain</th></tr></thead>
              <tbody>
                <tr><td>Quant</td><td>Write all formulas of a chapter from memory, then solve mixed questions</td><td>For equal distances at speeds a and b, why is the average speed <code>2ab/(a+b)</code> and not <code>(a+b)/2</code>?</td></tr>
                <tr><td>Reasoning</td><td>Solve a puzzle you failed again after five days, with no notes</td><td>Why does “all A are B” not prove “all B are A”?</td></tr>
                <tr><td>English</td><td>Cards for words, idioms and grammar rules, each with your own sentence</td><td>Why can this sentence not open the paragraph?</td></tr>
                <tr><td>General awareness</td><td>Read two pages, close the book, write ten facts</td><td>Who does what: the Finance Commission and the RBI?</td></tr>
              </tbody>
            </table>
          </div>
          <p>Try it tonight. Pick one chapter from last week, set a timer for five minutes and write all you remember. What is missing is your study list for tomorrow.</p>`
    }
  ],
  faqs: [
    { q: 'My exam is 30 days away. Should I change the gaps?', a: 'Keep 1, 3, 7 and 14 days for topics you learn in the first two weeks. In the last ten days, stop adding new topics and review everything at shorter gaps, weakest first.' },
    { q: 'Should I write cards by hand or use an app?', a: 'Use whichever you will open every day. Writing by hand makes you keep the answer short. An app is easier once you have a few hundred cards.' },
    { q: 'Is it wrong to read my notes again?', a: 'No. Read them once to understand, and read the part you got wrong after each test. It becomes a waste of time only when reading is all you do.' }
  ]
};
