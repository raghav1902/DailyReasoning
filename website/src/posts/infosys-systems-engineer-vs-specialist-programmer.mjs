export default {
  slug: 'infosys-systems-engineer-vs-specialist-programmer',
  title: 'Infosys has two tests. Find out which one is yours',
  seoTitle: 'Infosys Systems Engineer or Specialist Programmer test',
  description: 'Systems Engineer is 54 aptitude questions in 100 minutes. Specialist Programmer is three coding problems in three hours. How to prepare for each, with examples.',
  keywords: 'Infosys Systems Engineer vs Specialist Programmer, Infosys SE test pattern, Infosys SP exam, Infosys DSE test, Infosys pseudocode questions, Infosys puzzle questions',
  category: 'Placements',
  color: 'subjects',
  published: '2027-01-02',
  updated: '2027-01-02',
  order: 7,
  quickAnswer: 'Look at the role in your invitation. For Systems Engineer you get an aptitude test: 54 questions in 100 minutes, in five timed sections. For Specialist Programmer or Digital Specialist Engineer you get three coding problems in 180 minutes and no aptitude. Preparing for the wrong one is the costliest mistake. Infosys does not publish its pattern, so these numbers are reported ones.',
  takeaways: [
    'The two tests have nothing in common, except the company.',
    'In the Systems Engineer test, one maths question gets three and a half minutes, and one English question gets one.',
    'Trace pseudocode on paper, with one column for each variable.',
    'In the coding test, one problem that passes every check is better than three that are half done.'
  ],
  sections: [
    {
      id: 'which-one',
      heading: 'How to know which test you will get',
      html: `<p>Do not ask a friend in another college. Read the mail or the notice from your placement office, and look for the name of the role.</p>
<div class="table-wrap"><table><thead><tr><th scope="col">Role in the invitation</th><th scope="col">Your test</th><th scope="col">What to practise</th></tr></thead><tbody>
<tr><td>Systems Engineer (SE)</td><td>54 questions in 100 minutes, with options</td><td>Aptitude, English and pseudocode</td></tr>
<tr><td>Specialist Programmer (SP)</td><td>3 coding problems in 180 minutes</td><td>Data structures and algorithms</td></tr>
<tr><td>Digital Specialist Engineer (DSE)</td><td>The same coding test, reported with SP</td><td>Data structures and algorithms</td></tr>
</tbody></table></div>
<p>If the invitation names more than one role, ask the placement officer one question: “Is there an aptitude round?” The answer tells you which row is yours. Our sources are <a href="https://prepinsta.com/infosys-syllabus/" target="_blank" rel="noopener">PrepInsta</a> and <a href="https://infyskill.in/guides/infosys-exam-pattern" target="_blank" rel="noopener">InfySkill</a> for the first test, and <a href="https://prepinsta.com/infosys-sp-and-dse/recruitment-process/" target="_blank" rel="noopener">PrepInsta’s SP and DSE page</a> for the second.</p>`
    },
    {
      id: 'systems-engineer',
      heading: 'Systems Engineer: five sections, five speeds',
      html: `<div class="table-wrap"><table><thead><tr><th scope="col">Section</th><th scope="col">Questions</th><th scope="col">Time</th><th scope="col">For each question</th></tr></thead><tbody>
<tr><td>Logical reasoning</td><td>15</td><td>25 min</td><td>1 min 40 s</td></tr>
<tr><td>Mathematics</td><td>10</td><td>35 min</td><td>3 min 30 s</td></tr>
<tr><td>English</td><td>20</td><td>20 min</td><td>1 min</td></tr>
<tr><td>Pseudocode</td><td>5</td><td>10 min</td><td>2 min</td></tr>
<tr><td>Puzzles</td><td>4</td><td>10 min</td><td>2 min 30 s</td></tr>
</tbody></table></div>
<p>The last column says what kind of question to expect. Nobody gives you three and a half minutes for a simple percentage. The maths here is about counting, number systems and probability, where the first step takes some thought. So practise fewer maths questions, and harder ones.</p>
<p>A section closes when its time ends, and you cannot go back. No penalty is reported. Mark an answer on every question. Some candidates also report five grammar questions and a short essay of 10 minutes.</p>`
    },
    {
      id: 'three-examples',
      heading: 'One question of each hard kind',
      html: `<h3>Maths</h3>
<p><strong>How many even numbers with three digits have no repeated digit?</strong></p>
<p>The last digit decides the rest, and 0 is special, because a number cannot start with it. So make two cases.</p>
<ul><li><strong>It ends in 0:</strong> 9 choices for the first digit and 8 for the second. 9 × 8 = 72.</li><li><strong>It ends in 2, 4, 6 or 8:</strong> 4 choices for the end. The first digit cannot be 0 or the end digit, so 8 choices. The middle has 8 left. 4 × 8 × 8 = 256.</li></ul>
<p>In all, 72 + 256 = <strong>328</strong>.</p>
<h3>Pseudocode</h3>
<p><strong>What does this print?</strong></p>
<pre><code>n = 13, count = 0
while n &gt; 0
  if n mod 2 = 1 then count = count + 1
  n = whole part of (n / 2)
print count</code></pre>
<div class="table-wrap"><table><thead><tr><th scope="col">n at the start</th><th scope="col">Is it odd?</th><th scope="col">count</th><th scope="col">n after halving</th></tr></thead><tbody>
<tr><td>13</td><td>Yes</td><td>1</td><td>6</td></tr><tr><td>6</td><td>No</td><td>1</td><td>3</td></tr><tr><td>3</td><td>Yes</td><td>2</td><td>1</td></tr><tr><td>1</td><td>Yes</td><td>3</td><td>0</td></tr>
</tbody></table></div>
<p>It prints <strong>3</strong>. The program counts the ones in the binary form of 13, which is 1101. You do not need to know that to solve it. The table is enough. There are more of these in <a href="./pseudocode-questions-campus-tests-solved.html">our solved pseudocode questions</a>.</p>
<h3>Puzzle</h3>
<p><strong>Each letter is a different digit, and AB + BA = CAC. What are A, B and C?</strong></p>
<p>Two numbers of two digits add up to less than 200, so C is 1. The sum AB + BA is always 11 times (A + B). Now try the multiples of 11 that look like 1_1: only 121 fits, so A is 2. Then A + B = 11, and B is 9. Check: 29 + 92 = 121. So <strong>A = 2, B = 9 and C = 1</strong>.</p>`
    },
    {
      id: 'specialist-programmer',
      heading: 'Specialist Programmer: three problems, three hours',
      html: `<p>Here aptitude practice will not help you. The three problems are reported to go from easier to harder, on arrays and strings, greedy methods, trees, graphs and dynamic programming.</p>
<ol><li><strong>Read all three first.</strong> Ten minutes is fine. The order on the screen may not be the best order for you.</li><li><strong>Finish one fully.</strong> Each solution is run against hidden tests. Before you submit, try the smallest input, the largest one, and one with equal values.</li><li><strong>Then write a slow but correct answer to the second.</strong> It can pass the smaller tests. Make it faster only after it works.</li><li><strong>Keep the last 15 minutes free.</strong> Use them to check names, limits and the form of the output.</li></ol>
<p>Be ready to explain your code line by line. The interview that follows is reported to start from it.</p>`
    },
    {
      id: 'when-you-do-not-know',
      heading: 'If you do not know yet which one it is',
      html: `<p>Give two thirds of your time to coding and one third to aptitude. Coding takes longer to learn, and it also helps with the pseudocode section. On the day you get the role, change the plan.</p>
<p>DailyReasoning has the Systems Engineer test at full length, with its five clocks. It has no coding problems. For the other companies, see <a href="./infosys-wipro-accenture-capgemini-exam-patterns.html">what Wipro, Accenture, Cognizant and Capgemini ask</a>.</p>`
    }
  ],
  faqs: [
    { q: 'Is there negative marking in either test?', a: 'None is reported. In the Systems Engineer test, answer every question. In the coding test, a solution that passes only some of the checks is still worth submitting.' },
    { q: 'Which language can I use in the coding test?', a: 'The test shows you a list before you start. Use the one you know best, and practise in that one only.' }
  ]
};
