export default {
  slug: 'syllogism-questions-method-with-examples',
  title: 'Syllogism questions: try to break the conclusion',
  seoTitle: 'Syllogism questions: method with solved examples',
  description: 'A conclusion follows only if no drawing can make it false. Learn the method with solved syllogisms, either-or pairs and possibility questions.',
  keywords: 'syllogism questions with answers, syllogism tricks, either or syllogism, only a few syllogism, possibility syllogism, syllogism for SSC CGL and bank exams',
  category: 'Reasoning',
  color: 'logic',
  published: '2027-01-02',
  updated: '2027-01-02',
  featured: false,
  quickAnswer: 'Draw the statements as circles, then try to draw them again so that the conclusion is false. If you manage it, the conclusion does not follow. If it stays true in every drawing that fits, it follows. What you know about real buses, roses or doctors does not count.',
  sections: [
    {
      id: 'one-drawing-is-not-enough',
      heading: 'Why one drawing is not enough',
      html: `<p>Most wrong answers come from a correct drawing. You draw the circles once, see that the conclusion is true in your picture, and mark it. But the question asks if it is true in <em>every</em> picture that fits.</p>
          <p>Take these statements: <strong>All buses are vehicles. Some vehicles are red.</strong> Is it certain that some buses are red?</p>
          <figure style="margin:26px 0"><svg viewBox="0 0 340 196" role="img" aria-label="Two drawings that both fit the statements. In the first, the red circle overlaps the buses circle. In the second, it does not." style="width:100%;max-width:520px" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="82" cy="84" r="66"/><circle cx="58" cy="98" r="25"/><circle cx="104" cy="70" r="33" stroke="var(--accent)" stroke-width="2.4"/><circle cx="244" cy="84" r="66"/><circle cx="220" cy="98" r="25"/><circle cx="300" cy="50" r="33" stroke="var(--accent)" stroke-width="2.4"/><g fill="currentColor" stroke="none" font-size="13" text-anchor="middle"><text x="56" y="107">buses</text><text x="108" y="66">red</text><text x="82" y="142">vehicles</text><text x="218" y="107">buses</text><text x="312" y="45">red</text><text x="244" y="142">vehicles</text><text x="82" y="184">Some buses are red</text><text x="244" y="184">No bus is red</text></g></svg><figcaption class="checked">Both drawings obey both statements. The second one breaks the conclusion, so it does not follow.</figcaption></figure>
          <p>So do not look for a drawing that agrees. Look for one that disagrees. It is quicker too, because one such drawing ends the question.</p>`
    },
    {
      id: 'turn-it-around',
      heading: 'What you may turn around',
      html: `<p>Many conclusions are only a statement read backwards. Learn these four and you can settle them without drawing.</p>
          <div class="table-wrap"><table>
            <thead><tr><th scope="col">Statement</th><th scope="col">Backwards, this is certain</th><th scope="col">This is not</th></tr></thead>
            <tbody>
              <tr><td>All A are B</td><td>Some B are A</td><td>All B are A</td></tr>
              <tr><td>No A is B</td><td>No B is A</td><td></td></tr>
              <tr><td>Some A are B</td><td>Some B are A</td><td>Some A are not B</td></tr>
              <tr><td>Some A are not B</td><td>Nothing</td><td>Some B are not A</td></tr>
            </tbody>
          </table></div>
          <p>Look at the third row. In daily speech, "some students passed" hints that some failed. In a syllogism it does not. "Some" means at least one, and perhaps all. Papers also take it that every group named has at least one member.</p>`
    },
    {
      id: 'solved-examples',
      heading: 'Two solved examples',
      html: `<h3>Only one follows</h3>
          <p><strong>Statements:</strong> No mango is a stone. All stones are heavy.<br><strong>Conclusions:</strong> I. No mango is heavy. II. Some heavy things are not mangoes.</p>
          <p>Try to break I. Draw the heavy circle large enough to hold the stones and a few mangoes too. No statement stops you, so I does not follow.</p>
          <p>Try to break II. The stones are inside "heavy", and no stone is a mango. However you draw it, the stones are heavy things that are not mangoes. You cannot break II. <strong>Only II follows.</strong></p>
          <h3>Either one or the other</h3>
          <p><strong>Statements:</strong> All roses are flowers. Some flowers are dry.<br><strong>Conclusions:</strong> I. Some roses are dry. II. No rose is dry.</p>
          <p>You can break I, and you can break II. It is tempting to mark "neither". But look at the two together: if it is false that some roses are dry, then no rose is dry. One of them must be true in any drawing. The answer is <strong>either I or II follows</strong>.</p>
          <p>Mark "either" only when all three of these are true:</p>
          <ol>
            <li>Neither conclusion follows by itself.</li>
            <li>Both speak about the same two groups, in the same order or in one that can be turned around.</li>
            <li>They are a pair where one must be true: <strong>some</strong> with <strong>no</strong>, or <strong>all</strong> with <strong>some are not</strong>.</li>
          </ol>`
    },
    {
      id: 'only-a-few-and-possibility',
      heading: '"Only a few" and "is a possibility"',
      html: `<p><strong>"Only a few A are B"</strong> says two things at once: some A are B, and some A are not B. Write both down before you draw.</p>
          <p>Example: only a few chairs are tables, and all tables are wooden. Some chairs are tables, so those chairs are wooden, and "some chairs are wooden" follows. But "all chairs are tables" is now impossible, because the first statement already says that some are not.</p>
          <p><strong>"All A being B is a possibility"</strong> turns the test around. Now one drawing that agrees is enough. All tigers are animals, and some animals are wild. Can all tigers be wild? Nothing stops you from drawing the tigers inside "wild", so yes, it is possible.</p>
          <div class="tip-box"><p style="margin:0"><strong>Keep the two tests apart.</strong> "Follows" needs every drawing. "Is a possibility" needs one.</p></div>`
    },
    {
      id: 'try-these',
      heading: 'Four to try',
      html: `<p>Choose from: only I, only II, both, neither, either. Draw first, then open the answer.</p>
          <div class="faq-list">
            <details class="faq-item"><summary>All keys are metal. No metal is soft. I. No key is soft. II. Some metal things are keys.</summary><div class="faq-answer"><strong>Both.</strong> The keys sit inside metal, and metal never touches soft. II is the first statement turned around.</div></details>
            <details class="faq-item"><summary>Some books are novels. Some novels are old. I. Some books are old. II. Some old things are novels.</summary><div class="faq-answer"><strong>Only II.</strong> The novels that are books and the novels that are old can be different novels. II is the second statement turned around.</div></details>
            <details class="faq-item"><summary>No cup is a plate. Some plates are steel. I. Some steel things are not cups. II. No cup is steel.</summary><div class="faq-answer"><strong>Only I.</strong> The steel plates are steel and are not cups. But nothing stops another steel thing from being a cup.</div></details>
            <details class="faq-item"><summary>All lamps are bright. Some bright things are costly. I. All lamps are costly. II. Some lamps are not costly.</summary><div class="faq-answer"><strong>Either I or II.</strong> You can break each one alone, and they are an "all" and "some are not" pair about the same two groups.</div></details>
          </div>
          <p style="margin-top:22px">Syllogistic reasoning is named in the Tier 1 syllabus of the <a href="https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf" target="_blank" rel="noopener">SSC CGL 2026 notice</a> (paragraph 13.10). For more, open our <a href="../questions/blood-relations-and-syllogisms.html">solved reasoning questions</a>.</p>`
    }
  ],
  faqs: [
    { q: 'Should I use circles or rules?', a: 'Start with circles until you trust them. After some weeks you will see the turned-around conclusions at once, and you will draw only for the rest.' },
    { q: 'Two "some" statements are given. Can anything follow?', a: 'Nothing that joins the two outer groups. "Some A are B" and "some B are C" never prove anything about A and C. Only the statements turned around can follow.' },
    { q: 'What if a statement is false in real life, such as "all cats are trees"?', a: 'Accept it. The question tests what follows from the statements and not if they are true.' }
  ]
};
