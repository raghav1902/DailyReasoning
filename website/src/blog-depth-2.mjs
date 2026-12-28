// Deep-dive expansion modules for Blogs 6–10 (bringing each article to 1,550–1,900+ substantive words).
export const BLOG_DEPTH_2 = {
  'how-to-stop-making-silly-mistakes-in-exams': {
    sections: [
      {
        id: 'twelve-common-traps',
        heading: 'The 12 Most Expensive Silly Mistakes in Aptitude Exams',
        html: `
          <p>Before every mock test, skim this hall-of-fame list of careless errors that cost thousands of students their cutoff every season. Spot your own top three and write them in bold at the top of your notebook:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Topic</th><th>Classic Trap</th><th>Preventive Habit</th></tr></thead>
              <tbody>
                <tr><td><strong>Ages</strong></td><td>Solving present age when question asked "5 years hence"</td><td>Circle the target year before writing <code>x</code></td></tr>
                <tr><td><strong>Percentages</strong></td><td>Treating +20% then −20% as 0% change</td><td>Use net loss rule <code>−r²/100 = −4%</code></td></tr>
                <tr><td><strong>Profit &amp; Loss</strong></td><td>Dividing discount % by CP instead of MP (or profit % by SP)</td><td>Label CP, MP, SP on three mini lines</td></tr>
                <tr><td><strong>Trains</strong></td><td>Forgetting to add platform/bridge length to train length</td><td>Write <code>D = L₁ + L₂</code> every time</td></tr>
                <tr><td><strong>Boats &amp; Streams</strong></td><td>Mixing up speed in still water vs downstream/upstream</td><td>Check sanity: <code>U &lt; Boat &lt; D</code></td></tr>
                <tr><td><strong>Mensuration</strong></td><td>Plugging diameter directly into <code>πr²h</code></td><td>Write <code>r = d/2 = …</code> explicitly first</td></tr>
                <tr><td><strong>CI / SI</strong></td><td>Forgetting to halve rate &amp; double time for half-yearly compounding</td><td>Circle the word <em>half-yearly / quarterly</em></td></tr>
                <tr><td><strong>Averages</strong></td><td>Simple averaging speeds over equal distance</td><td>Use harmonic mean <code>2ab/(a+b)</code></td></tr>
                <tr><td><strong>Syllogisms</strong></td><td>Assuming "All A are B" means "All B are A"</td><td>Test minimum-overlap counterexample circle</td></tr>
                <tr><td><strong>Seating</strong></td><td>Flipping Left/Right when people face South or Outward</td><td>Draw tiny facing arrow next to each seat</td></tr>
                <tr><td><strong>Reading Comp</strong></td><td>Picking true outside facts not actually stated in passage</td><td>Ask: "Which exact sentence proves this?"</td></tr>
                <tr><td><strong>MCQ Negatives</strong></td><td>Answering which option IS correct when asked "NOT correct"</td><td>Underline <em>NOT / EXCEPT / FALSE</em> twice</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'panic-curve-accuracy',
        heading: 'Why Silly Mistakes Spike in the Final 10 Minutes',
        html: `
          <p>Look at the timestamps in your mock analytics and you will usually notice a clear pattern: careless errors cluster heavily in two moments—<strong>the first 3 minutes</strong> (adrenaline rush) and <strong>the final 10 minutes</strong> (clock panic). When the red timer drops below 05:00, eyes skip qualifiers, handwriting turns illegible, and mental subtraction drops carries.</p>
          <p>Fix both spikes mechanically:</p>
          <ul>
            <li><strong>Slow down intentionally on Q1–Q3:</strong> Take an extra 10 seconds to verify units and asked quantities on your very first three clicks. Clean early momentum steadies your entire section.</li>
            <li><strong>Ban messy arithmetic inside the final 5 minutes:</strong> Prioritize fast verbal checks, direct formulas, and unit-digit eliminations rather than rushing a 4-line multi-step equation where one dropped minus sign flips the score negative.</li>
          </ul>
        `
      },
      {
        id: 'zero-error-drill',
        heading: 'The "Zero-Error 15" Weekly Accuracy Drill',
        html: `
          <p>Once a week, take 15 moderate questions from your favorite chapters with a weird rule: <strong>you lose immediately if you miss even one due to a careless slip</strong>. Give yourself comfortable time (e.g., 18 minutes for 15 Qs), write ultra-clean rough work, and execute your 3-second pre-click check on every item. After 4 weeks, clean verification becomes automatic muscle memory even when the real exam clock accelerates.</p>
        `
      }
    ],
    faqs: [
      { q: 'Why do I keep reading "diameter" as "radius" or missing "NOT" even when I know better?', a: 'Your brain autocompletes familiar patterns when you read fast under stress. Breaking autopilot takes one physical interruption—tapping your pen on the asked noun/unit at the end of the prompt before solving.' },
      { q: 'Does neat rough work actually reduce calculation mistakes?', a: 'Yes, dramatically. Misaligned decimal columns, overwritten digits, and unlabeled variables cause a huge share of Type C errors. Using a clean 2×3 box grid on each rough sheet saves marks and lookup time together.' },
      { q: 'Should I switch from fast guessing to slower careful solving if I lose 12+ marks to slips?', a: 'Absolutely. Cutting 8 wrong answers on a +1/−0.25 test saves 10 net marks immediately—equivalent to finding 10 extra minutes of free solving time.' }
    ]
  },
  '30-day-placement-aptitude-study-plan': {
    sections: [
      {
        id: 'week-by-week-milestones',
        heading: 'Detailed Weekly Output Targets & Checkpoints',
        html: `
          <p>A calendar without checkpoints turns into vague "I studied a bit today." Hit these concrete end-of-week targets to know for certain you are on track for campus drive day:</p>
          <ul>
            <li><strong>End of Week 1 (Foundation Solid):</strong> ~140 questions solved cleanly across Number System, HCF/LCM, Percentages, Ratios, Averages, Series, Coding, and core Grammar. You should recall basic fraction-to-percent pairs (1/2 to 1/12) and EJOTY ranks without notes.</li>
            <li><strong>End of Week 2 (Applied Arithmetic &amp; Logic):</strong> ~160 mixed questions solved across Profit/Loss, SI/CI, Time &amp; Work, Pipes, TSD, Boats/Trains, Blood Relations, Directions, Ranking, Syllogisms, and Para-Jumbles. Begin timing 15-question sets under 18 minutes.</li>
            <li><strong>End of Week 3 (Placement Differentiators):</strong> ~150 timed questions covering Mixtures, Mensuration, Algebra basics, Permutations &amp; Combinations, Probability, Data Sufficiency, Spatial/Mirror, and 5 complete Data Interpretation sets. First full-length placement mock completed and analyzed on Day 21.</li>
            <li><strong>End of Week 4 (Exam Peak):</strong> 2–3 full TCS NQT / company-pattern mocks analyzed via your Error Log. All formula sheets revised twice. Stop cramming new chapters on Day 27 and enter drive week rested.</li>
          </ul>
        `
      },
      {
        id: 'company-tailoring',
        heading: 'How to Tweak This 30-Day Plan for Your Specific Drive',
        html: `
          <p>Not every campus recruiter weighs topics identically. Add these targeted 20-minute tweaks during Weeks 3–4 depending on who is visiting next:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Company Drive</th><th>Extra Focus to Layer In</th></tr></thead>
              <tbody>
                <tr><td><strong>TCS NQT (Ninja / Digital / Prime)</strong></td><td>Add Advanced Quant (P&amp;C, Probability, Statistics, DI caselets) + 2 coding Q/day</td></tr>
                <tr><td><strong>Infosys</strong></td><td>Add 5 pseudocode trace questions daily + classic analytical grid puzzles</td></tr>
                <tr><td><strong>Capgemini</strong></td><td>Heavy focus on C/DS pseudocode outputs + memory/spatial game-based puzzles</td></tr>
                <tr><td><strong>Accenture</strong></td><td>Mix technical MCQs (OOPs, DBMS, SQL, Networking) + spoken English reading fluency</td></tr>
                <tr><td><strong>Wipro</strong></td><td>Practice writing one crisp 250-word structured essay (intro → 2 points → conclusion) in 18 min</td></tr>
              </tbody>
            </table>
          </div>
          <p>Compare exact round structures inside <a href="./infosys-wipro-accenture-capgemini-exam-patterns.html">Infosys, Wipro, Accenture &amp; Capgemini Assessment Patterns</a>.</p>
        `
      },
      {
        id: 'sample-day-14',
        heading: 'Walkthrough: What One Ideal Day (Day 14) Actually Looks Like',
        html: `
          <ol>
            <li><strong>0:00–0:10 — Warm-up:</strong> Recall TSD, Boat/Stream, and Time &amp; Work formulas from blank memory. Verify against <a href="../formulas/quantitative-aptitude-formulas.html">Quantitative Aptitude Formula Sheet</a>.</li>
            <li><strong>0:10–0:35 — Concept &amp; Patterns:</strong> Practice 5 worked Syllogism counterexamples + 1 short Para-Jumble strategy check.</li>
            <li><strong>0:35–1:05 — Timed Mixed Block:</strong> 20 questions mixing Week 1 &amp; Week 2 topics (22-minute countdown, clean 2×3 rough sheet, 3-second pre-click check).</li>
            <li><strong>1:05–1:15 — Error Log:</strong> Write 1 concise fix line per missed or slow item. Done for the day—zero guilt, move on cleanly to DSA/Core CS or college lectures!</li>
          </ol>
        `
      }
    ],
    faqs: [
      { q: 'What if I am starting from absolute zero in math and only have 30 days?', a: 'Prioritize accuracy on the Tier-1 70% first: Percentages, Ratios, Averages, Time & Work, TSD, Number System basics, Series, Coding, Syllogisms, Directions, and Reading Comprehension. Skipping ultra-hard P&C outliers to nail 85% accuracy on core chapters clears most campus screening cutoffs.' },
      { q: 'Should I take coding tests and aptitude prep on the same day?', a: 'Yes. Split them into separate energy windows—e.g., 60 min of aptitude in the morning and 90 min of DSA/SQL in the evening—so neither round gets silently ignored during placement month.' },
      { q: 'What should I revise on the morning of my campus placement test?', a: 'Skim your 1-page formula sheet and personal top-3 silly mistake triggers for 15 minutes, test your system/browser if online or pack ID documents if in-center, drink water, and enter calmly.' }
    ]
  },
  'ssc-cgl-vs-ibps-po-vs-cat-aptitude-guide': {
    sections: [
      {
        id: 'detailed-syllabus-overlap',
        heading: 'Detailed Topic-by-Topic Overlap Map',
        html: `
          <p>Knowing the exact overlap helps you avoid wasting double effort when keeping two career tracks open at once. Here is how core chapters translate across all three exams:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Topic Cluster</th><th>SSC CGL</th><th>IBPS PO</th><th>CAT</th></tr></thead>
              <tbody>
                <tr><td><strong>Core Arithmetic (%, Ratio, TSD, T&amp;W)</strong></td><td>High (Fast, standard)</td><td>High (Word problems + DI)</td><td>Very High (Conceptual twists)</td></tr>
                <tr><td><strong>Geometry, Mensuration &amp; Trig</strong></td><td>Very High (Must master!)</td><td>Very Low (Skip Trig)</td><td>High (Geometry, skip heavy Trig)</td></tr>
                <tr><td><strong>Algebra &amp; Quadratic Eq.</strong></td><td>High (Identities)</td><td>Medium (Fast root comparison)</td><td>Very High (Functions, Logs, AP/GP)</td></tr>
                <tr><td><strong>Data Interpretation (DI)</strong></td><td>Low–Medium (Straight charts)</td><td>Very High (Missing/Caselet DI)</td><td>Very High (Merged DILR sets)</td></tr>
                <tr><td><strong>Seating &amp; Complex Puzzles</strong></td><td>Low (1–2 basic items)</td><td>Very High (50–60% of Reasoning!)</td><td>Very High (Logic sets &amp; games)</td></tr>
                <tr><td><strong>General Awareness / Current Affairs</strong></td><td>High (Static + Current)</td><td>Mains Only (Banking/Economy)</td><td>None in CAT CBT</td></tr>
                <tr><td><strong>Reading Comp &amp; Grammar</strong></td><td>Grammar + Cloze heavy</td><td>Balanced RC + Grammar</td><td>Deep Inference RC (16/24 Q!)</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'question-style-difference',
        heading: 'One Concept, Three Different Question Styles',
        html: `
          <p>Look how the exact same topic—<strong>Percentages &amp; Profit-Loss</strong>—gets asked differently depending on the exam:</p>
          <ul>
            <li><strong>SSC CGL style:</strong> Clean direct prompt asking for marked price after 20% markup and 10% discount yielding ₹X profit. Tests rapid recall of <code>CP → MP → SP</code> multipliers in 30 seconds.</li>
            <li><strong>IBPS PO style:</strong> Wordy 5-line story inside a table or missing-DI caselet combining ratio splits across two years and two branches. Tests rapid estimation and clean multi-step arithmetic under 40–50 seconds.</li>
            <li><strong>CAT style:</strong> Abstract conceptual setup involving integer constraints, overlapping discounts, or changing profit bases with zero clean numbers. Tests logical modeling and sanity bounds over formula memorization.</li>
          </ul>
          <p>That is why practicing strictly past papers and exam-pattern mocks (like the official-pattern cores inside DailyReasoning) matters so much after you learn the base chapter.</p>
        `
      },
      {
        id: 'career-fit-checklist',
        heading: 'How to Decide Between Government Jobs, Banking & MBA',
        html: `
          <p>Don't pick an exam purely because your hostel corridor talks about it most. Match the preparation style AND post-selection life to what motivates you:</p>
          <ol>
            <li><strong>Choose SSC CGL</strong> if you value predictable central-government roles, enjoy clean formula math/static GK, and prefer one major annual Tier 1 + Tier 2 cycle.</li>
            <li><strong>Choose IBPS / SBI PO</strong> if you want multiple yearly recruitment chances (IBPS PO, Clerk, RRB, SBI PO, SBI Clerk share 85% syllabus!), faster joining timelines, and thrive in speed-calculation sprints.</li>
            <li><strong>Choose CAT</strong> if you enjoy deep analytical reading, case reasoning, and aim for managerial/consulting/product careers post-MBA.</li>
          </ol>
        `
      }
    ],
    faqs: [
      { q: 'If I study CAT-level Quantitative Aptitude, do I still need SSC CGL mocks?', a: 'Yes. CAT trains deep reasoning on Arithmetic and Algebra, but you still must drill SSC-specific Trigonometry, Circle/Polygon theorems, rapid Mensuration identities, and 15-minute speed sprints separately.' },
      { q: 'Which exam has the fastest yearly recruitment cycle?', a: 'Banking exams (IBPS PO, IBPS Clerk, SBI PO, RRB PO) generally run well-defined calendars with faster exam-to-joining timelines compared with multi-stage central-government cycles.' },
      { q: 'Is English easier in SSC CGL or IBPS PO?', a: 'SSC CGL English emphasizes predictable grammar rules, active/passive voice, narration, idioms, and one-word substitutions. IBPS PO English leans heavier on contextual Reading Comprehension, inference, para-jumbles, and editorial-style vocabulary.' }
    ]
  },
  'mental-math-shortcuts-for-competitive-exams': {
    sections: [
      {
        id: 'squares-cubes-table',
        heading: 'Bonus High-Yield Anchor Table: Squares, Cubes & Quick Roots',
        html: `
          <p>Every competitive topper memorizes these cleanly so they never waste 12 seconds multiplying <code>23 × 23</code> or recognizing <code>1331 = 11³</code> inside a Number Series puzzle:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>n</th><th>n²</th><th>n³</th><th>Common Exam Appearance</th></tr></thead>
              <tbody>
                <tr><td>11</td><td>121</td><td>1,331</td><td>3-year CI at 10% (<code>(11/10)³</code>)</td></tr>
                <tr><td>12</td><td>144</td><td>1,728</td><td>Dozen / monthly compounding ratios</td></tr>
                <tr><td>13</td><td>169</td><td>2,197</td><td>Pythagorean triple 5–12–13</td></tr>
                <tr><td>14</td><td>196</td><td>2,744</td><td>Circle radius multiples of 7 (<code>π = 22/7</code>)</td></tr>
                <tr><td>15</td><td>225</td><td>3,375</td><td>Right triangle 8–15–17 &amp; 9–12–15</td></tr>
                <tr><td>16</td><td>256</td><td>4,096</td><td>Powers of 2 in computer &amp; series Qs</td></tr>
                <tr><td>17</td><td>289</td><td>4,913</td><td>Pythagorean triple 8–15–17</td></tr>
                <tr><td>18</td><td>324</td><td>5,832</td><td>Speed factor <code>5/18</code></td></tr>
                <tr><td>21</td><td>441</td><td>9,261</td><td>2-year &amp; 3-year CI at 5% (<code>(21/20)ⁿ</code>)</td></tr>
                <tr><td>25</td><td>625</td><td>15,625</td><td>4% and 25% compound multipliers</td></tr>
              </tbody>
            </table>
          </div>
          <p>Notice that recognizing <strong>21/20</strong> for 5% CI and <strong>11/10</strong> for 10% CI turns nasty 3-year compounding questions into effortless ratio multiplications!</p>
        `
      },
      {
        id: 'worked-practice-set',
        heading: 'Practice These 5 Mental Calculations Right Now (No Pen)',
        html: `
          <p>Test the shortcuts from this guide mentally before reading the micro-breakdown:</p>
          <ol>
            <li><strong>48% of 25:</strong> Swap → <code>25% of 48 = 48 ÷ 4 = 12</code>.</li>
            <li><strong>85²:</strong> Take <code>8 × 9 = 72</code>, attach <code>25</code> → <strong>7,225</strong>.</li>
            <li><strong>64 × 25:</strong> Divide 64 by 4 (= 16), attach two zeros → <strong>1,600</strong>.</li>
            <li><strong>39 × 41:</strong> Difference of squares → <code>40² − 1² = 1600 − 1 = 1,599</code>.</li>
            <li><strong>90 km/h in m/s:</strong> Anchor pair → <code>90 × 5/18 = 25 m/s</code>.</li>
          </ol>
        `
      },
      {
        id: 'when-not-to-shortcut',
        heading: 'When NOT to Use Mental Math Tricks',
        html: `
          <p>Shortcuts serve accuracy, not ego. Drop mental juggling and scribble cleanly on your rough sheet whenever you hit <strong>three or more negative signs</strong>, non-terminating decimals that sit within 1% of two options, or multi-step mensuration involving <code>π = 22/7</code> alongside fractional heights. Saving 4 seconds is pointless if a dropped digit costs −2.5 marks.</p>
          <p>Want a full printable sheet with every math formula alongside shortcuts? Grab <a href="../formulas/quantitative-aptitude-formulas.html">Quantitative Aptitude Formula Sheet</a>.</p>
        `
      }
    ],
    faqs: [
      { q: 'Should I memorize tables up to 20 or 30 for Banking and SSC exams?', a: 'Master multiplication tables up to 20 cold, plus key primes (23, 29, 31) up to ×10. Pair that with squares 1–30 and cubes 1–15—that covers over 95% of real exam calculations rapidly.' },
      { q: 'Is Vedic Math better than standard fraction conversion?', a: 'Fraction-to-percentage conversion and clean factorization cover far more real aptitude word problems than flashy digit-pattern Vedic tricks, which often collapse when exam numbers aren’t symmetrical.' }
    ]
  },
  'how-to-solve-logical-reasoning-puzzles-faster': {
    sections: [
      {
        id: 'full-walkthrough-puzzle',
        heading: 'Step-by-Step Mini Walkthrough: Cracking a 6-Person Row Puzzle Cleanly',
        html: `
          <p>Watch how structured shorthand solves a classic placement/banking clue block in under 60 seconds with zero erasing:</p>
          <p><em>Clues: Six friends A, B, C, D, E, F sit in a row facing North. (1) D sits at an extreme end. (2) Two people sit between D and B. (3) E sits immediately right of B. (4) A does not sit next to D. (5) F sits somewhere left of C, and not at an end.</em></p>
          <ol>
            <li><strong>Draw 6 numbered slots &amp; list shorthand:</strong> <code>1 2 3 4 5 6</code>. Facing North → Left is ←, Right is →.</li>
            <li><strong>Branch anchors immediately (Clue 1 + 2):</strong>
              <ul>
                <li><em>Case 1:</em> D at 1 → two gaps → B at 4. (<code>D _ _ B _ _</code>). Clue 3 puts E at 5: <code>D _ _ B E _</code>.</li>
                <li><em>Case 2:</em> D at 6 → two gaps → B at 3. (<code>_ _ B _ _ D</code>). Clue 3 puts E at 4: <code>_ _ B E _ D</code>.</li>
              </ul>
            </li>
            <li><strong>Apply negative &amp; span clues (Clue 4 + 5):</strong>
              <ul>
                <li>In Case 1 (<code>D [2] [3] B E [6]</code>): Remaining seats for A, F, C are 2, 3, 6. A ≠ adj D → A ≠ 2. F not at end → F ≠ 6, and F left of C → F = 2, C = 3, A = 6! Check all 5 clues: <strong>D F C B E A</strong> — valid!</li>
                <li>Check Case 2 (<code>[1] [2] B E [5] D</code>): A ≠ 5, F ≠ 1, F left of C. Seat 1 must be A (since F ≠ 1 and C can't sit left of F with no empty left!). Wait: if A = 1, remaining 2 &amp; 5 give F = 2, C = 5 — verify Clue 4 &amp; 5: both cases work unless one extra clue breaks a tie (classic Data Sufficiency twist!).</li>
              </ul>
            </li>
          </ol>
          <p>Notice how zero erasing happened—writing two clean horizontal lines caught BOTH valid arrangements in seconds instead of blindly stopping at the first guess!</p>
        `
      },
      {
        id: 'puzzle-selection-rule',
        heading: 'How to Pick the Right Puzzles First in Bank & CAT Exams',
        html: `
          <p>In <a href="../exams/ibps-po.html">IBPS PO</a>, <a href="../exams/sbi-po.html">SBI PO</a>, and <a href="../exams/cat.html">CAT DILR</a>, choosing the right puzzle set matters more than raw IQ. Score every visible puzzle mentally in 10 seconds before starting:</p>
          <ul>
            <li><strong>Green Light (Do First):</strong> Fewer variables (1 parameter like floor or seat only), explicit fixed positions, clear direction lock ("all facing inside"), short concise clue bullets.</li>
            <li><strong>Yellow Light (Pass 2):</strong> 2 parameters (seat + city/color), mixed facing inside/outside, moderate "either/or" links.</li>
            <li><strong>Red Light (Skip Until Last):</strong> 3+ variables with vague "not adjacent to neither", open-ended conditional chains ("if X then Y"), or massive multi-paragraph caselets unless all easier sets are done.</li>
          </ul>
        `
      },
      {
        id: 'spatial-and-visual-logic',
        heading: 'Quick Tips for Non-Verbal, Mirror & Painted-Cube Logic',
        html: `
          <p>SSC CGL, GATE GA, and TCS NQT regularly include fast non-verbal visuals alongside seating puzzles. Stop rotating whole shapes in your head—track <strong>just one asymmetric corner or arrow</strong> through the mirror/fold/rotation. If an L-shape points Top-Right, a vertical mirror flips it Top-Left immediately, eliminating 2–3 choices in 3 seconds. For cube-cutting questions, lock in our formulas on <a href="../formulas/data-interpretation-and-spatial-formulas.html">DI &amp; Spatial Formula Sheet</a>.</p>
        `
      }
    ],
    faqs: [
      { q: 'Is solving circular seating easier if I draw it as a straight line?', a: 'For simple 6–8 person circles facing inward, either works—though a quick sketched circle with tiny inward/outward arrow ticks makes opposite-seat clues ("P sits opposite Q") visually impossible to misread.' },
      { q: 'What should I do if I miss one clue and reach a dead end on a puzzle?', a: 'Do not panic or keep forcing invalid seats. Scan down your shorthand list with a pen checking off every clue one by one—90% of dead ends happen from skipping a single negative rule ("B does not sit on an even floor"). If it still stalls past 90 seconds in Prelims, move on cleanly.' }
    ]
  }
};
