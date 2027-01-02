export default {
  slug: 'blood-relation-questions-family-tree-method',
  title: 'Blood relation questions: draw the family, do not imagine it',
  seoTitle: 'Blood relation questions: family tree method, solved',
  description: 'Draw a small family tree and blood relation questions become easy. Signs to use, pointing-to-a-photo and coded questions solved, and the gender trap.',
  keywords: 'blood relation questions with answers, blood relation tricks, coded blood relation, pointing to a photograph questions, family tree reasoning, maternal uncle meaning',
  category: 'Reasoning',
  color: 'logic',
  published: '2027-01-02',
  updated: '2027-01-02',
  featured: false,
  quickAnswer: 'Draw it. Put parents above children, and brothers, sisters, husband and wife on the same line. Use a square for a man, a circle for a woman and a dotted shape when the question does not say. Then read the answer from the drawing, in the direction that the question asks.',
  takeaways: [
    'A name does not tell you if a person is a man or a woman. Only the clues do.',
    'In "pointing to a photo" questions, start from the word "my" and work outwards.',
    '"How is A related to B" wants the word that B would use for A.'
  ],
  sections: [
    {
      id: 'the-drawing',
      heading: 'Three rules for the drawing',
      html: `<ol>
            <li><strong>Height is generation.</strong> Parents go above, children below. Brothers, sisters, husband and wife go on one line.</li>
            <li><strong>Shape is gender.</strong> A square is a man, a circle is a woman, and a dotted circle is a person you do not know yet.</li>
            <li><strong>A double line is a marriage.</strong> A single line joins brothers and sisters, or a parent and a child.</li>
          </ol>
          <p>Here is a question solved with it. <strong>P is the brother of Q. Q is the mother of R. S is the father of R. T is the mother of S. How is T related to Q?</strong></p>
          <figure style="margin:26px 0"><svg viewBox="0 0 340 206" role="img" aria-label="Family tree. T, a woman, is above her son S. S is married to Q. P is the brother of Q. R is the child of Q and S." style="width:100%;max-width:440px" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M66 100H134M254 46V82M194 104V152"/><path d="M170 97H236M170 103H236"/><rect x="30" y="82" width="36" height="36" rx="3"/><circle cx="152" cy="100" r="18" stroke="var(--accent)" stroke-width="2.4"/><rect x="236" y="82" width="36" height="36" rx="3"/><circle cx="254" cy="28" r="18" stroke="var(--accent)" stroke-width="2.4"/><circle cx="194" cy="170" r="18" stroke-dasharray="4 4"/><g fill="currentColor" stroke="none" font-size="15" font-weight="600" text-anchor="middle"><text x="48" y="105">P</text><text x="152" y="105">Q</text><text x="254" y="105">S</text><text x="254" y="33">T</text><text x="194" y="175">R</text></g></svg><figcaption class="checked">R is dotted, because no clue says if R is a son or a daughter. This question does not need it.</figcaption></figure>
          <p>Q and S are the parents of R, so they are husband and wife. T is the mother of the husband. T is Q's <strong>mother-in-law</strong>. P was never needed. Extra people are common, so do not worry if one of your names is unused.</p>`
    },
    {
      id: 'pointing-to-a-photo',
      heading: '"Pointing to a photo": start from "my"',
      html: `<p>These sentences are built to be read backwards. Find the word "my" and replace one piece at a time.</p>
          <p><strong>Pointing to a boy in a photo, Neha says, "His mother is the only daughter of my mother." How is Neha related to the boy?</strong></p>
          <ol>
            <li>"My mother" is Neha's mother.</li>
            <li>"The only daughter of my mother" is Neha herself. This is the step that people miss. They look for a sister.</li>
            <li>So the sentence now says: "His mother is Neha."</li>
          </ol>
          <p>Neha is the boy's <strong>mother</strong>. Whenever you see "only son" or "only daughter", ask first if it is the speaker.</p>`
    },
    {
      id: 'mama-and-chacha',
      heading: 'The words in the paper and the words at home',
      html: `<p>Indian families have a separate word for almost every relative. English has fewer, and questions use that gap. If you think in the words you use at home, translate at the end.</p>
          <div class="table-wrap"><table>
            <thead><tr><th scope="col">At home</th><th scope="col">Who it is</th><th scope="col">In the paper</th></tr></thead>
            <tbody>
              <tr><td>Chacha, Tau</td><td>Father's brother</td><td>Uncle, or paternal uncle</td></tr>
              <tr><td>Mama</td><td>Mother's brother</td><td>Uncle, or maternal uncle</td></tr>
              <tr><td>Bua</td><td>Father's sister</td><td>Aunt, or paternal aunt</td></tr>
              <tr><td>Mausi</td><td>Mother's sister</td><td>Aunt, or maternal aunt</td></tr>
              <tr><td>Bhatija, Bhanja</td><td>Brother's son, sister's son</td><td>Nephew, for both</td></tr>
              <tr><td>Saala, Devar, Jeth, Jija</td><td>Wife's brother, husband's brother, sister's husband</td><td>Brother-in-law, for all</td></tr>
            </tbody>
          </table></div>
          <p>A cousin has no gender in English. If the options say "cousin", you do not need to know if the person is a boy or a girl.</p>`
    },
    {
      id: 'coded-relations',
      heading: 'Coded relations',
      html: `<p>Here the signs stand for relations. Suppose:</p>
          <ul>
            <li><strong>A + B</strong> means A is the father of B</li>
            <li><strong>A − B</strong> means A is the wife of B</li>
            <li><strong>A × B</strong> means A is the brother of B</li>
            <li><strong>A ÷ B</strong> means A is the daughter of B</li>
          </ul>
          <p><strong>P × Q − R + S. How is P related to S?</strong> Take two letters at a time and add each to the drawing. P is the brother of Q. Q is the wife of R. R is the father of S. So Q is the mother of S, and P is the mother's brother: the <strong>maternal uncle</strong>.</p>
          <p>When the question asks which expression means something, do not decode all four options. Look for the sign that fixes the gender of the first person. If the answer must be a man, every option that starts "A −" or "A ÷" is out at once.</p>`
    },
    {
      id: 'gender-trap',
      heading: 'When the answer is "cannot be determined"',
      html: `<p><strong>A is the child of B. B is the brother of C. How is A related to C?</strong></p>
          <p>Most people write nephew. But no clue says that A is a boy. A is a nephew or a niece, and if the options hold both, the answer is "cannot be determined". Your drawing protects you here, because A is still a dotted circle.</p>
          <p>Names are the same kind of trap. Kiran, Suman and Simran can be men or women. Use only what the clues say.</p>`
    },
    {
      id: 'try-these',
      heading: 'Four to try',
      html: `<div class="faq-list">
            <details class="faq-item"><summary>A is the father of B. B is the sister of C. C is the husband of D. How is A related to D?</summary><div class="faq-answer"><strong>Father-in-law.</strong> A is also the father of C, and C is the husband of D.</div></details>
            <details class="faq-item"><summary>Pointing to a woman, Arjun says, "Her father's only son is my father." How is she related to Arjun?</summary><div class="faq-answer"><strong>Aunt.</strong> Her father's only son is her brother, and he is Arjun's father. She is his father's sister, his bua.</div></details>
            <details class="faq-item"><summary>M is the daughter of N. N is the brother of K. How is K related to M?</summary><div class="faq-answer"><strong>Cannot be determined.</strong> K is the brother or the sister of M's father. K can be an uncle or an aunt.</div></details>
            <details class="faq-item"><summary>With the signs above, what is X to Z in X ÷ Y × Z?</summary><div class="faq-answer"><strong>Niece.</strong> X is the daughter of Y, and Y is the brother of Z.</div></details>
          </div>
          <p style="margin-top:22px">The <a href="https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf" target="_blank" rel="noopener">SSC CGL 2026 notice</a> does not use the words "blood relations". It lists "relationship concepts" under reasoning. Twelve more questions are in our <a href="../questions/blood-relations-and-syllogisms.html">solved reasoning set</a>.</p>`
    }
  ]
};
