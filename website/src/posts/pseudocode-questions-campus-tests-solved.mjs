export default {
  slug: 'pseudocode-questions-campus-tests-solved',
  title: 'Pseudocode questions in campus tests, solved line by line',
  seoTitle: 'Pseudocode questions with answers for campus tests',
  description: 'You do not need to know a language to solve pseudocode questions. Learn to trace loops, mod and div, arrays and recursion, with solved programs to try.',
  keywords: 'pseudocode questions with answers, pseudocode for Infosys, Accenture pseudocode questions, Capgemini pseudocode, trace table, pseudocode recursion questions, campus placement pseudocode',
  category: 'Placements',
  color: 'visual',
  published: '2027-01-02',
  updated: '2027-01-02',
  featured: false,
  quickAnswer: 'Be the computer. Make one column for each variable, go line by line, and write the new value each time one changes. Most wrong options are made from four slips: one loop too many or too few, mod and div mixed up, multiplication done after addition, and an array counted from 1 when it starts at 0.',
  sections: [
    {
      id: 'the-signs',
      heading: 'Six signs to know first',
      html: `<div class="table-wrap"><table>
            <thead><tr><th scope="col">You see</th><th scope="col">It means</th><th scope="col">Example</th></tr></thead>
            <tbody>
              <tr><td>x = 5</td><td>Put 5 into x. The old value is gone</td><td></td></tr>
              <tr><td>x == 5</td><td>Ask if x is equal to 5</td><td></td></tr>
              <tr><td>mod, or %</td><td>The remainder</td><td>47 mod 6 is 5</td></tr>
              <tr><td>div, or / with whole numbers</td><td>Divide and drop the fraction</td><td>47 div 6 is 7</td></tr>
              <tr><td>for i = 1 to 4</td><td>i is 1, 2, 3 and also 4</td><td>4 turns</td></tr>
              <tr><td>a[0]</td><td>The first item of the list, when counting starts at 0</td><td></td></tr>
            </tbody>
          </table></div>
          <p>Warm up with one line: what is <strong>47 mod 6 + 47 div 6 * 2</strong>? Multiplication comes before addition, so it is 5 + 14 = <strong>19</strong>. The option 24 is for people who added first.</p>`
    },
    {
      id: 'while-loop',
      heading: 'A while loop that takes a number apart',
      html: `<pre class="tip-box">n = 5274
s = 0
while n &gt; 0
    d = n mod 10
    if d mod 2 == 0
        s = s + d
    n = n div 10
print s</pre>
          <p>n mod 10 is the last digit. n div 10 removes it. Once you know this pair, you will see it again and again.</p>
          <div class="table-wrap"><table>
            <thead><tr><th scope="col">n at the start</th><th scope="col">d</th><th scope="col">Even?</th><th scope="col">s</th><th scope="col">n after</th></tr></thead>
            <tbody>
              <tr><td>5274</td><td>4</td><td>Yes</td><td>4</td><td>527</td></tr>
              <tr><td>527</td><td>7</td><td>No</td><td>4</td><td>52</td></tr>
              <tr><td>52</td><td>2</td><td>Yes</td><td>6</td><td>5</td></tr>
              <tr><td>5</td><td>5</td><td>No</td><td>6</td><td>0</td></tr>
            </tbody>
          </table></div>
          <p>It prints <strong>6</strong>, the sum of the even digits. Saying in words what a program does is the best check you have.</p>`
    },
    {
      id: 'nested-loops',
      heading: 'A loop inside a loop: count, do not trace',
      html: `<pre class="tip-box">c = 0
for i = 1 to 4
    for j = i to 4
        c = c + 1
print c</pre>
          <p>Here nothing depends on c, so you only need to know how often the inner line runs. For i = 1, j goes from 1 to 4: 4 times. For i = 2, 3 times. Then 2, then 1. That makes <strong>10</strong>. The option 16 is for people who did not see that j starts at i.</p>`
    },
    {
      id: 'the-last-value',
      heading: 'The value after the loop ends',
      html: `<pre class="tip-box">i = 1
while i &lt; 5
    i = i + 1
print i</pre>
          <p>The loop stops because i is no longer less than 5. So i must be <strong>5</strong>, and not 4. Whenever a program prints the loop variable after the loop, ask which value made it stop.</p>`
    },
    {
      id: 'recursion',
      heading: 'A function that calls itself',
      html: `<pre class="tip-box">function f(n)
    if n &lt;= 1
        return 1
    return n + f(n - 2)
print f(7)</pre>
          <p>Write the calls down the page until one gives a plain number. Then put the numbers back.</p>
          <p>f(7) = 7 + f(5)<br>f(5) = 5 + f(3)<br>f(3) = 3 + f(1)<br>f(1) = 1</p>
          <p>So f(7) = 7 + 5 + 3 + 1 = <strong>16</strong>. If the calls seem to go on for ever, you have missed the line that stops them. Find that line first.</p>`
    },
    {
      id: 'bits',
      heading: 'AND, OR and XOR',
      html: `<p>Write both numbers in binary, one under the other. For 12 and 10, that is 1100 and 1010.</p>
          <ul>
            <li><strong>AND</strong> keeps a 1 where both have it: 1000, which is 8.</li>
            <li><strong>OR</strong> keeps a 1 where at least one has it: 1110, which is 14.</li>
            <li><strong>XOR</strong> keeps a 1 where they differ: 0110, which is 6.</li>
          </ul>
          <p>A check: AND and XOR always add up to OR. Here 8 + 6 = 14.</p>`
    },
    {
      id: 'try-these',
      heading: 'Three to try',
      html: `<p>Use paper, with one column for each variable.</p>
          <pre class="tip-box">a = [4, 9, 2, 7]
s = 0
for i = 0 to 3
    if i mod 2 == 1
        s = s + a[i]
print s</pre>
          <div class="faq-list"><details class="faq-item"><summary>What does it print?</summary><div class="faq-answer"><strong>16.</strong> The test is on the position i and not on the value. Positions 1 and 3 hold 9 and 7.</div></details></div>
          <pre class="tip-box">x = 5
c = 0
while x &gt; 1
    if x mod 2 == 0
        x = x div 2
    else
        x = x * 3 + 1
    c = c + 1
print c</pre>
          <div class="faq-list"><details class="faq-item"><summary>What does it print?</summary><div class="faq-answer"><strong>5.</strong> x goes 5, 16, 8, 4, 2, 1. Count the steps between them, not the numbers.</div></details></div>
          <pre class="tip-box">function g(n)
    if n == 0
        return 0
    d = n mod 10
    return d + g(n div 10)
print g(4096)</pre>
          <div class="faq-list"><details class="faq-item"><summary>What does it print?</summary><div class="faq-answer"><strong>19.</strong> It adds the digits: 6 + 9 + 0 + 4.</div></details></div>
          <p style="margin-top:22px">Which companies ask this, and how many minutes they give, is in our <a href="./infosys-wipro-accenture-capgemini-exam-patterns.html">comparison of four campus tests</a>. If your test has a coding round as well, practise that in a real language on a coding site. Tracing helps you read code, but it does not teach you to write it.</p>`
    }
  ],
  faqs: [
    { q: 'I am not from a computer branch. Can I still do these?', a: 'Yes. These questions use a small set of ideas: change a value, ask a question, repeat. A week of tracing three or four programs a day covers most of what you need.' },
    { q: 'Does counting start at 0 or at 1?', a: 'It depends on the question. Many papers start arrays at 0, as C and Java do, but some say that the first position is 1. Look for that line before you trace.' },
    { q: 'How much time should one question take?', a: 'A short program takes about a minute and a loop with a table about two. If a loop runs more than ten times, look for a pattern instead of writing every row.' }
  ]
};
