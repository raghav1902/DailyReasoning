export default {
  slug: 'percentage-questions-what-is-the-base',
  title: 'Percentage questions: ask "percent of what?" first',
  seoTitle: 'Percentage questions: six kinds, solved step by step',
  description: 'Most percentage mistakes come from using the wrong base. Six kinds of question solved: price and use, discounts, votes, pass marks, and points vs percent.',
  keywords: 'percentage questions with solutions, percentage tricks for SSC CGL, successive percentage change, price increase consumption decrease, percentage election questions, percentage points',
  category: 'Shortcuts',
  color: 'quant',
  published: '2027-01-02',
  updated: '2027-01-02',
  featured: false,
  quickAnswer: 'Before you calculate, name the base: the thing that is 100%. The same ₹25 is 25% of ₹100 but 20% of ₹125. When the base changes in the middle of a question, multiply instead of adding. And when you are given the result, divide to go back.',
  takeaways: [
    'Write "= 100%" next to the base before anything else.',
    'Going up 25% and coming back needs 20%, because the base is now bigger.',
    'Two changes, one after the other, multiply. They do not add.',
    'From 40% to 50% is 10 percentage points, and an increase of 25%.'
  ],
  sections: [
    {
      id: 'the-base-moves',
      heading: 'The price goes up. How much less should you buy?',
      html: `<p><strong>Cooking oil becomes 25% dearer. By what percent must a family cut its use to spend the same?</strong></p>
          <figure style="margin:26px 0"><svg viewBox="0 0 340 122" role="img" aria-label="Two bars. The old price is 100. The new price is 125. The extra 25 is one quarter of the old bar but one fifth of the new bar." style="width:100%;max-width:440px"><g fill="var(--accent)"><rect x="8" y="22" width="256" height="26" rx="4" opacity=".55"/><rect x="8" y="80" width="256" height="26" rx="4" opacity=".55"/><rect x="266" y="80" width="64" height="26" rx="4"/></g><g fill="currentColor" font-size="13"><text x="8" y="14">Old price, 100</text><text x="8" y="72">New price, 125</text><text x="330" y="72" text-anchor="end">25 more</text></g></svg><figcaption class="checked">The same 25 is a quarter of the old bar and a fifth of the new one.</figcaption></figure>
          <p>The rise of 25 was measured on 100. The cut is measured on 125. So it is 25 ÷ 125 = <strong>20%</strong>.</p>
          <p>"A earns 25% more than B. By what percent does B earn less than A?" is the same question in other clothes, with the same answer.</p>
          <p>These pairs are worth knowing by heart. Read each line in both directions.</p>
          <div class="table-wrap"><table>
            <thead><tr><th scope="col">Up by</th><th scope="col">Come back by</th><th scope="col">As fractions</th></tr></thead>
            <tbody>
              <tr><td>10%</td><td>9 1/11%</td><td>1/10, 1/11</td></tr>
              <tr><td>20%</td><td>16⅔%</td><td>1/5, 1/6</td></tr>
              <tr><td>25%</td><td>20%</td><td>1/4, 1/5</td></tr>
              <tr><td>33⅓%</td><td>25%</td><td>1/3, 1/4</td></tr>
              <tr><td>50%</td><td>33⅓%</td><td>1/2, 1/3</td></tr>
            </tbody>
          </table></div>
          <p>Look at the last column. The number below the line always goes up by one.</p>`
    },
    {
      id: 'one-change-after-another',
      heading: 'One change after another',
      html: `<p><strong>A fee goes up by 20% and is then cut by 10%. What is the change in all?</strong></p>
          <p>It is not +10%, because the 10% is taken from the bigger fee. Multiply: 1.2 × 0.9 = 1.08. The fee is <strong>8% higher</strong>.</p>
          <p>The order does not matter. Cutting by 10% first and then adding 20% gives 0.9 × 1.2, which is the same 1.08.</p>`
    },
    {
      id: 'going-back',
      heading: 'Going back to the start',
      html: `<p><strong>After a 15% discount, a bag costs ₹1,360. What was the marked price?</strong></p>
          <p>The tempting way is to add 15% of 1,360, which gives ₹1,564. That is wrong, because the discount was 15% of the marked price, and you do not have that yet. ₹1,360 is the 85% that is left. So the full price is 1,360 ÷ 85 × 100 = <strong>₹1,600</strong>.</p>`
    },
    {
      id: 'gap-questions',
      heading: 'Votes and pass marks: find what the gap is worth',
      html: `<p>In these, you are given a gap as a number, and you can find the same gap as a percent. Put the two together.</p>
          <p><strong>Two candidates stand in an election. The winner gets 56% of the valid votes and wins by 1,440 votes. How many valid votes were there?</strong> The other gets 44%. The gap is 12%, and 12% is 1,440. So 1% is 120, and the total is <strong>12,000</strong>.</p>
          <p><strong>The pass mark is 35%. A student gets 28% and fails by 42 marks. What are the full marks?</strong> The gap is 7%, and 7% is 42. So 1% is 6, and the paper is out of <strong>600</strong>.</p>`
    },
    {
      id: 'percentage-points',
      heading: 'Percent and percentage points',
      html: `<p>A bank's share of customers goes from 40% to 50%. It went up by <strong>10 percentage points</strong>. It went up by <strong>25 percent</strong>, because 10 is a quarter of 40. Data interpretation sets like this trap. "By what percent did the share increase" wants 25.</p>`
    },
    {
      id: 'turn-it-round',
      heading: 'A small gift: turn it round',
      html: `<p>x% of y is always the same as y% of x. So 36% of 25 is 25% of 36, which is a quarter of 36: <strong>9</strong>. Before you multiply, look if the other way is easier. Our <a href="../tools/percentage-fraction-converter.html">percent and fraction tool</a> has the list of fractions to learn.</p>`
    },
    {
      id: 'try-these',
      heading: 'Four to try',
      html: `<div class="faq-list">
            <details class="faq-item"><summary>A number goes up by 40% and becomes 490. What was it?</summary><div class="faq-answer"><strong>350.</strong> 490 is 140%. Divide by 1.4.</div></details>
            <details class="faq-item"><summary>A earns 20% less than B. By what percent does B earn more than A?</summary><div class="faq-answer"><strong>25%.</strong> If B earns 100, A earns 80. The gap of 20 is now measured on 80.</div></details>
            <details class="faq-item"><summary>60% of a class are girls. 25% of the girls and 50% of the boys wear glasses. What percent of the class wears glasses?</summary><div class="faq-answer"><strong>35%.</strong> Take 100 students: 15 of the 60 girls and 20 of the 40 boys.</div></details>
            <details class="faq-item"><summary>The price of rice falls by 20%, so ₹480 now buys 3 kg more. What is the new price of 1 kg?</summary><div class="faq-answer"><strong>₹32.</strong> The family saves 20% of 480, which is ₹96, and that money buys the extra 3 kg at the new price. Check: 480 ÷ 40 = 12 kg, and 480 ÷ 32 = 15 kg.</div></details>
          </div>
          <p style="margin-top:22px">Percentage is in the maths syllabus of both tiers of <a href="https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf" target="_blank" rel="noopener">SSC CGL 2026</a>, and profit, discount, interest and data questions are all built on it. Continue with <a href="../questions/percentages-and-profit-loss.html">solved percentage and profit questions</a>.</p>`
    }
  ]
};
