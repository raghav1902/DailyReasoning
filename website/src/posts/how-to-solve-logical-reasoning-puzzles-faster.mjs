export default {
  slug: 'how-to-solve-logical-reasoning-puzzles-faster',
  title: 'How to solve seating and logical reasoning puzzles faster',
  seoTitle: 'How to solve seating and reasoning puzzles faster',
  description: 'Solve seating, floor and box puzzles without erasing: fixed clues first, short forms, two cases side by side, and one puzzle worked out step by step.',
  keywords: 'how to solve seating arrangement faster, logical reasoning puzzle tricks, bank exam puzzle strategy, syllogism tricks, floor puzzle shorthand',
  category: 'Reasoning',
  color: 'logic',
  published: '2026-12-26',
  updated: '2027-01-02',
  featured: false,
  quickAnswer: 'Read all the clues once and write each in a short form. Place the clues that fix a seat or a floor first, then join the clues that share a name. When a clue leaves two places, draw both cases side by side instead of erasing. A "not" clue usually removes one of them. Check every clue once before you answer.',
  takeaways: [
    'Do not start with clue 1. Start with the clue that leaves the fewest places.',
    'Write every clue once in short form, so that you do not go back to the paragraph.',
    'Two small diagrams are quicker than one that you keep erasing.',
    'If nothing is fixed after 90 seconds in a bank paper, leave the set and come back.'
  ],
  sections: [
    {
      id: 'fixed-clues-first',
      heading: 'Start with the clue that fixes the most',
      html: `<p>Look through all the clues before you draw anything. Use them in this order:</p>
          <ol>
            <li><strong>Exact places:</strong> "P lives on floor 4", "T sits at the left end".</li>
            <li><strong>Long gaps:</strong> "three people sit between M and N". In a row of seven, very few places fit.</li>
            <li><strong>Neighbours:</strong> "E sits just to the right of B". Treat the two as one block.</li>
            <li><strong>"Not" clues:</strong> keep these for the end, to remove a case.</li>
          </ol>
          <p>Note which way people face before you write left or right. Someone who faces south has left and right the other way round from you.</p>`
    },
    {
      id: 'short-forms',
      heading: 'Short forms for clues',
      html: `<div class="table-wrap">
            <table>
              <thead>
                <tr><th scope="col">Clue</th><th scope="col">Write</th></tr>
              </thead>
              <tbody>
                <tr><td>A sits second to the right of B (facing north)</td><td><code>B _ A</code></td></tr>
                <tr><td>Two people sit between X and Y</td><td><code>X _ _ Y</code> or <code>Y _ _ X</code></td></tr>
                <tr><td>C is not next to D</td><td><code>C ≠ D</code></td></tr>
                <tr><td>A man, a woman, a married couple</td><td><code>A+</code>, <code>B−</code>, <code>A = B</code></td></tr>
                <tr><td>Floors</td><td>One column, with the top floor at the top</td></tr>
              </tbody>
            </table>
          </div>
          <p>Any signs will do. Use the same ones every time.</p>`
    },
    {
      id: 'worked-puzzle',
      heading: 'One puzzle, step by step',
      html: `<blockquote>Six friends A, B, C, D, E and F sit in a row facing north. (1) D sits at one end. (2) Two people sit between D and B. (3) E sits just to the right of B. (4) F sits just to the left of C. (5) A does not sit next to D. Who sits where?</blockquote>
          <ol>
            <li><strong>Clues 1, 2 and 3 fix three seats, in two possible ways.</strong> Draw both:
              <ul><li>Case 1: <code>D _ _ B E _</code></li><li>Case 2: <code>_ _ B E _ D</code></li></ul></li>
            <li><strong>Clue 4 gives a block, FC, which needs two empty seats side by side.</strong>
              <ul><li>Case 1: <code>D F C B E _</code>, so A takes the last seat.</li><li>Case 2: <code>F C B E _ D</code>, so A takes seat 5.</li></ul></li>
            <li><strong>Clue 5 removes one.</strong> In case 2, A sits next to D. That is not allowed.</li>
            <li><strong>Check all five clues on what is left.</strong> The order is <code>D F C B E A</code>.</li>
          </ol>
          <p>Nothing was erased. If you had tried only case 2, you would have reached the last clue and had to start again. Practise with these <a href="../questions/seating-arrangements.html">solved seating questions</a>.</p>`
    },
    {
      id: 'layouts',
      heading: 'What to draw for each kind of puzzle',
      html: `<div class="table-wrap">
            <table>
              <thead><tr><th scope="col">Puzzle</th><th scope="col">Draw</th><th scope="col">Be careful with</th></tr></thead>
              <tbody>
                <tr><td>Row</td><td>Numbered dashes, 1 to 7</td><td>North or south facing</td></tr>
                <tr><td>Circle</td><td>A circle with a small arrow at each seat</td><td>Facing the centre, your left is clockwise. Facing out, it is the other way.</td></tr>
                <tr><td>Floors and flats</td><td>A numbered column, with one more column for each flat</td><td>"Two floors above" means +2, with one floor between</td></tr>
                <tr><td>Boxes</td><td>Blocks without numbers, until you know the total</td><td>"Just above" and "above" are different</td></tr>
                <tr><td>Months or days</td><td>A list in order, with the number of days</td><td>"Fewer than 31 days" means February, April, June, September or November</td></tr>
              </tbody>
            </table>
          </div>`
    },
    {
      id: 'which-set-first',
      heading: 'Which puzzle to do first',
      html: `<p>Bank papers and CAT's data and reasoning section give you several sets. Look at each for about 10 seconds.</p>
          <ul>
            <li><strong>Do first:</strong> one thing to place (only seats, or only floors), everyone facing the same way, at least one exact place.</li>
            <li><strong>Do next:</strong> two things to place, such as seat and city.</li>
            <li><strong>Do last:</strong> three or more things, mixed facing, or many "if" and "either" clues.</li>
          </ul>
          <p>For how this fits into the whole section, see <a href="./how-to-save-time-in-competitive-exams.html#three-rounds">the three-round method</a>.</p>`
    },
    {
      id: 'short-questions',
      heading: 'Short reasoning questions',
      html: `<p>These take less time than a seating set, so do them first.</p>
          <ul>
            <li><strong>Blood relations:</strong> draw a small family tree, one generation to a line. Do not try to hold it in your head.</li>
            <li><strong>Directions:</strong> keep two totals, north-south and east-west. If you end 6 km north and 8 km east, the distance is <code>√(36 + 64) = 10 km</code>.</li>
            <li><strong>Ranking:</strong> if a person is 7th from the left and 12th from the right, the row has <code>7 + 12 − 1 = 18</code> people.</li>
            <li><strong>Syllogisms:</strong> "All A are B" does not mean all B are A. In bank papers, "only a few A are B" means some A are B and some A are not.</li>
            <li><strong>Mirror and folding questions:</strong> follow one corner or one arrow, not the whole shape. That is often enough to cross out two options.</li>
          </ul>
          <p>The rules are together on our <a href="../formulas/logical-reasoning-cheat-sheet.html">reasoning sheet</a>. For daily practice, the Deduction and Grids worlds in <a href="../app/">DailyReasoning</a> have puzzles of this kind.</p>`
    }
  ],
  faqs: [
    { q: 'How many puzzles should I practise in a day?', a: 'Two or three, of different kinds: a row, a circle and a floor puzzle, for example. Time each one. Afterwards, find the clue that opened it up, because that is what you will look for next time.' },
    { q: 'What should I do when the seats do not fit?', a: 'Go down your short list and tick each clue against the diagram. Usually you have missed a "not" clue or turned left and right around. If you cannot find it in half a minute, leave the set.' },
    { q: 'Can I draw a circle as a straight line?', a: 'Yes, if you remember that the two ends are neighbours. But a circle is safer when a clue says "opposite", since you can see it.' }
  ]
};
