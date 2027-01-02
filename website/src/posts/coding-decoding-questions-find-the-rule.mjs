export default {
  slug: 'coding-decoding-questions-find-the-rule',
  title: 'Coding-decoding: five checks that find the rule',
  seoTitle: 'Coding-decoding questions: five checks, solved',
  description: 'Stuck on a letter code? Run five checks in order: shift, opposite letters, reversal, changing shift, letter values. Solved examples and sentence codes.',
  keywords: 'coding decoding questions with answers, coding decoding tricks, EJOTY, opposite letters reasoning, sentence coding, letter shifting reasoning, coding decoding SSC CGL',
  category: 'Reasoning',
  color: 'logic',
  published: '2027-01-02',
  updated: '2027-01-02',
  featured: false,
  quickAnswer: 'Write the word and its code one above the other, and count the gap between the first letters and between the last letters. If both gaps are equal, it is a plain shift. If the two letters add up to 27, it is the opposite-letter code. If neither works, write the code backwards and count again.',
  sections: [
    {
      id: 'letter-numbers',
      heading: 'First, make letters into numbers',
      html: `<p>You need the place of any letter in about a second. Learn one word: <strong>EJOTY</strong>. Its letters are 5, 10, 15, 20 and 25. From C onwards, every letter is at most two steps from one of them. R? T is 20, so R is 18. H? J is 10, so H is 8.</p>
          <p>For opposite letters, A pairs with Z, B with Y, C with X. Their places always add up to <strong>27</strong>. The opposite of H (8) is 19, which is S.</p>
          <p>After Z, start again at A. Y moved by 3 is B.</p>`
    },
    {
      id: 'five-checks',
      heading: 'The five checks, in order',
      html: `<p>Each check takes a few seconds. Stop at the first one that fits <em>every</em> letter. Checking only the first letter is how most people pick a wrong option.</p>
          <h3>1. Is every letter moved by the same amount?</h3>
          <p>LAMP is written as NCOR. L to N is +2, A to C is +2, M to O is +2, P to R is +2. So DESK is <strong>FGUM</strong>.</p>
          <h3>2. Do the letters add up to 27?</h3>
          <p>FIRE is written as URIV. F is 6 and U is 21, which makes 27. I is 9 and R is 18, which makes 27 again. So COLD is <strong>XLOW</strong>. A quick sign of this code: letters from the start of the alphabet turn into letters from its end.</p>
          <h3>3. Does it work backwards?</h3>
          <p>RAIN is written as OJBS. R to O is −3, but A to J is +9. Nothing fits. Write the code backwards: SBJO. Now R to S, A to B, I to J and N to O are all +1. The rule is: move each letter by +1, then reverse. So MILK becomes NJML, and then <strong>LMJN</strong>.</p>
          <h3>4. Does the shift grow?</h3>
          <p>GOLD is written as HQOH. The gaps are +1, +2, +3 and +4. So SAND is <strong>TCQH</strong>. Also look for +1, −1, +1, −1.</p>
          <h3>5. Is the code a number?</h3>
          <p>If HEN is 27, try adding the places: 8 + 5 + 14 = 27. So OWL is 15 + 23 + 12 = <strong>50</strong>. If the sum does not fit, try it with the places counted from Z, then the sum multiplied by the number of letters.</p>`
    },
    {
      id: 'sentence-codes',
      heading: 'Sentence codes: look for the word that repeats',
      html: `<p>In these, each word has its own code and the order is mixed. Do not guess by place.</p>
          <div class="table-wrap"><table>
            <thead><tr><th scope="col">Sentence</th><th scope="col">Code</th></tr></thead>
            <tbody>
              <tr><td>bright red kite</td><td>mo ta ri</td></tr>
              <tr><td>red paper boat</td><td>ka ri lu</td></tr>
              <tr><td>paper kite shop</td><td>ta su ka</td></tr>
            </tbody>
          </table></div>
          <p>What is the code for "bright"?</p>
          <ul>
            <li>Sentences 1 and 2 share one word, red, and one code, ri. So red is ri.</li>
            <li>Sentences 1 and 3 share kite and ta. So kite is ta.</li>
            <li>In sentence 1, only mo is left. Bright is <strong>mo</strong>.</li>
          </ul>
          <p>You did not need the code for paper, boat or shop. Work only towards the word that is asked.</p>`
    },
    {
      id: 'use-the-options',
      heading: 'Use the options to save time',
      html: `<p>You often do not have to code the whole word. Code the first letter and cross out the options that do not match. Then code the last letter. Two letters usually leave one option.</p>
          <p>Be careful with one kind of wrong option: the right letters moved the wrong way, −2 in place of +2. Look at the direction once more before you mark.</p>`
    },
    {
      id: 'try-these',
      heading: 'Four to try',
      html: `<div class="faq-list">
            <details class="faq-item"><summary>If MOON is written as PRRQ, how is TREE written?</summary><div class="faq-answer"><strong>WUHH.</strong> Every letter moves by +3.</div></details>
            <details class="faq-item"><summary>If HAND is written as SZMW, how is JUMP written?</summary><div class="faq-answer"><strong>QFNK.</strong> Each letter and its code add up to 27: J 10 and Q 17, U 21 and F 6, M 13 and N 14, P 16 and K 11.</div></details>
            <details class="faq-item"><summary>If CAB is 6 and FAN is 21, what is JAR?</summary><div class="faq-answer"><strong>29.</strong> Add the places of the letters: 10 + 1 + 18.</div></details>
            <details class="faq-item"><summary>"Milk is hot" is 3 7 1, "tea is cold" is 9 1 5, and "hot tea shop" is 7 4 9. What is the code for shop?</summary><div class="faq-answer"><strong>4.</strong> Hot is 7, from the first and third. Tea is 9, from the second and third. In the third sentence, 4 is left.</div></details>
          </div>
          <p style="margin-top:22px">"Coding and de-coding" is in the Tier 1 and the Tier 2 syllabus of the <a href="https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf" target="_blank" rel="noopener">SSC CGL 2026 notice</a>. We also have <a href="../questions/number-series-and-coding-decoding.html">solved series and coding questions</a>, and the rules on one page in the <a href="../formulas/logical-reasoning-cheat-sheet.html">reasoning sheet</a>.</p>`
    }
  ],
  faqs: [
    { q: 'How long should one coding question take?', a: 'Give it about a minute. If all five checks fail, mark it and move on. A question with a strange rule carries the same marks as an easy one.' },
    { q: 'Do I have to write out the alphabet in the exam?', a: 'You can write A to M, and N to Z under it from right to left. Each letter then stands above its opposite. It takes about 15 seconds, and it is worth it if you still hesitate over EJOTY.' }
  ]
};
