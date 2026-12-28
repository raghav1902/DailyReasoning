(() => {
  'use strict';

  // ==========================================================
  // 1. NEGATIVE MARKING & BREAK-EVEN CALCULATOR
  // ==========================================================
  const nmForm = document.querySelector('[data-nm-calc]');
  if (nmForm) {
    const presets = {
      'ssc-cgl': { pos: 2, neg: 0.5, total: 100, options: 4, note: 'SSC CGL Tier 1: +2 correct, −0.50 wrong (100 Q / 200 M).' },
      'ibps-po': { pos: 1, neg: 0.25, total: 100, options: 5, note: 'IBPS PO Prelims: +1 correct, −0.25 wrong (5 options in Banking exams).' },
      'sbi-po': { pos: 1, neg: 0.25, total: 100, options: 5, note: 'SBI PO Prelims: +1 correct, −0.25 wrong (5 options, no sectional cutoff).' },
      'cat-mcq': { pos: 3, neg: 1, total: 68, options: 4, note: 'CAT MCQ: +3 correct, −1 wrong (TITA non-MCQs carry 0 penalty).' },
      'rrb-ntpc': { pos: 1, neg: 1 / 3, total: 100, options: 4, note: 'RRB NTPC / Group D: +1 correct, −⅓ wrong.' },
      'gate-1m': { pos: 1, neg: 1 / 3, total: 65, options: 4, note: 'GATE 1-mark MCQ: +1 correct, −⅓ wrong (MSQ/NAT carry 0 penalty).' },
      'gate-2m': { pos: 2, neg: 2 / 3, total: 65, options: 4, note: 'GATE 2-mark MCQ: +2 correct, −⅔ wrong (MSQ/NAT carry 0 penalty).' },
      'upsc-csat': { pos: 2.5, neg: 2.5 / 3, total: 80, options: 4, note: 'UPSC CSAT Paper II: +2.5 correct, −0.833 (⅓) wrong. Need 66/200 to qualify.' },
      'cuet-gat': { pos: 5, neg: 1, total: 50, options: 4, note: 'CUET UG GAT (Code 501): +5 correct, −1 wrong (50 compulsory Q).' },
      'ssc-chsl': { pos: 2, neg: 0.5, total: 100, options: 4, note: 'SSC CHSL Tier 1: +2 correct, −0.50 wrong.' },
      'afcat': { pos: 3, neg: 1, total: 100, options: 4, note: 'AFCAT: +3 correct, −1 wrong.' },
      'nda-math': { pos: 2.5, neg: 2.5 / 3, total: 120, options: 4, note: 'NDA Paper I Math: +2.5 correct, −0.833 wrong.' },
      'xat': { pos: 1, neg: 0.25, total: 95, options: 5, note: 'XAT Part 1: +1 correct, −0.25 wrong (also −0.10 per unattempted beyond 8 skipped!).' },
      'tcs-nqt': { pos: 1, neg: 0, total: 80, options: 4, note: 'TCS NQT: zero negative marking. Answer every MCQ before the timer ends.' },
      'custom': null
    };

    const elPreset = nmForm.querySelector('#nm-preset');
    const elTotal = nmForm.querySelector('#nm-total');
    const elCorrect = nmForm.querySelector('#nm-correct');
    const elWrong = nmForm.querySelector('#nm-wrong');
    const elPos = nmForm.querySelector('#nm-pos');
    const elNeg = nmForm.querySelector('#nm-neg');
    const elOpts = nmForm.querySelector('#nm-options');
    const elNote = nmForm.querySelector('#nm-preset-note');

    const updateNm = () => {
      const total = Math.max(1, Number(elTotal.value) || 0);
      const correct = Math.max(0, Number(elCorrect.value) || 0);
      const wrong = Math.max(0, Number(elWrong.value) || 0);
      const pos = Math.max(0.01, Number(elPos.value) || 0);
      const neg = Math.max(0, Number(elNeg.value) || 0);
      const opts = Math.max(2, Number(elOpts.value) || 4);

      const attempted = correct + wrong;
      const skipped = Math.max(0, total - attempted);
      const net = correct * pos - wrong * neg;
      const maxScore = total * pos;
      const accuracy = attempted > 0 ? (correct / attempted) * 100 : 0;
      const penaltyLost = wrong * neg;
      const evBlind = (1 / opts) * pos - ((opts - 1) / opts) * neg;
      const ev5050 = 0.5 * pos - 0.5 * neg;
      const breakEven = neg / (pos + neg) * 100;

      nmForm.querySelector('#nm-net').textContent = `${net.toFixed(2)} / ${maxScore.toFixed(0)}`;
      nmForm.querySelector('#nm-acc').textContent = `${accuracy.toFixed(1)}%`;
      nmForm.querySelector('#nm-lost').textContent = `−${penaltyLost.toFixed(2)}`;
      nmForm.querySelector('#nm-skip').textContent = `${skipped} Q`;
      nmForm.querySelector('#nm-ev-blind').textContent = `${evBlind >= 0 ? '+' : ''}${evBlind.toFixed(2)}`;
      nmForm.querySelector('#nm-ev-5050').textContent = `${ev5050 >= 0 ? '+' : ''}${ev5050.toFixed(2)}`;
      nmForm.querySelector('#nm-breakeven').textContent = `${breakEven.toFixed(1)}%`;

      const verdict = nmForm.querySelector('#nm-verdict');
      if (attempted > total) {
        verdict.className = 'result-note warn';
        verdict.textContent = `Check your counts: Correct (${correct}) + Wrong (${wrong}) = ${attempted}, which exceeds Total Questions (${total}).`;
      } else if (neg === 0) {
        verdict.className = 'result-note';
        verdict.textContent = 'Zero negative marking here. Every blank answer leaves expected marks on the table, so pick your best option for all skipped questions.';
      } else if (evBlind > 0) {
        verdict.className = 'result-note';
        verdict.textContent = `You only need to be right >${breakEven.toFixed(1)}% of the time to break even. Ruling out even one wrong option strongly tilts the odds in your favor.`;
      } else {
        verdict.className = 'result-note warn';
        verdict.textContent = `Blind 1-in-${opts} guessing averages ${evBlind.toFixed(2)} marks per guess. Skip pure blanks; only guess when you narrow choices down to 2 (expected value: +${ev5050.toFixed(2)}).`;
      }
    };

    elPreset.addEventListener('change', () => {
      const p = presets[elPreset.value];
      if (p) {
        elPos.value = Number(p.pos.toFixed(3));
        elNeg.value = Number(p.neg.toFixed(3));
        elTotal.value = p.total;
        elOpts.value = p.options;
        elNote.textContent = p.note;
      } else {
        elNote.textContent = 'Enter your own positive, negative, and option counts below.';
      }
      updateNm();
    });

    [elTotal, elCorrect, elWrong, elPos, elNeg, elOpts].forEach((el) => el.addEventListener('input', updateNm));
    elNote.textContent = presets[elPreset.value].note;
    updateNm();
  }

  // ==========================================================
  // 2. PERCENTAGE <-> FRACTION CONVERTER + SPEED QUIZ
  // ==========================================================
  const pfRoot = document.querySelector('[data-pf-tool]');
  if (pfRoot) {
    const pctIn = pfRoot.querySelector('#pf-pct');
    const numIn = pfRoot.querySelector('#pf-num');
    const denIn = pfRoot.querySelector('#pf-den');
    const outDec = pfRoot.querySelector('#pf-dec');
    const outPct = pfRoot.querySelector('#pf-out-pct');
    const outFrac = pfRoot.querySelector('#pf-out-frac');
    const outPie = pfRoot.querySelector('#pf-pie');

    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

    const fromPct = () => {
      const p = parseFloat(pctIn.value);
      if (Number.isNaN(p)) return;
      const dec = p / 100;
      const scale = 10000;
      const rawN = Math.round(p * 100);
      const g = Math.abs(gcd(rawN, scale)) || 1;
      outDec.textContent = dec.toFixed(4).replace(/\.?0+$/, '');
      outPct.textContent = `${p}%`;
      outFrac.textContent = `${rawN / g} / ${scale / g}`;
      outPie.textContent = `${(p * 3.6).toFixed(1)}°`;
    };

    const fromFrac = () => {
      const n = parseFloat(numIn.value);
      const d = parseFloat(denIn.value);
      if (Number.isNaN(n) || Number.isNaN(d) || d === 0) return;
      const dec = n / d;
      const pct = dec * 100;
      pctIn.value = pct.toFixed(2).replace(/\.?0+$/, '');
      outDec.textContent = dec.toFixed(4).replace(/\.?0+$/, '');
      outPct.textContent = `${pct.toFixed(2).replace(/\.?0+$/, '')}%`;
      outFrac.textContent = `${n} / ${d}`;
      outPie.textContent = `${(pct * 3.6).toFixed(1)}°`;
    };

    pctIn.addEventListener('input', fromPct);
    numIn.addEventListener('input', fromFrac);
    denIn.addEventListener('input', fromFrac);
    fromFrac();

    // Speed Quiz
    const bank = [
      ['1/6', '16.67%'], ['1/7', '14.28%'], ['1/8', '12.5%'], ['1/9', '11.11%'],
      ['1/11', '9.09%'], ['1/12', '8.33%'], ['1/15', '6.67%'], ['1/16', '6.25%'],
      ['3/8', '37.5%'], ['5/8', '62.5%'], ['7/8', '87.5%'], ['2/3', '66.67%'],
      ['5/6', '83.33%'], ['2/7', '28.57%'], ['3/7', '42.85%'], ['4/9', '44.44%'],
      ['3/4', '75%'], ['4/5', '80%'], ['1/14', '7.14%'], ['1/20', '5%']
    ];
    let score = 0;
    let totalQ = 0;
    let current = null;
    const qPrompt = pfRoot.querySelector('#pq-prompt');
    const qOpts = pfRoot.querySelector('#pq-opts');
    const qScore = pfRoot.querySelector('#pq-score');
    const qFeedback = pfRoot.querySelector('#pq-feedback');
    const nextBtn = pfRoot.querySelector('#pq-next');

    const loadQuizQ = () => {
      qFeedback.textContent = '';
      current = bank[Math.floor(Math.random() * bank.length)];
      const askFrac = Math.random() > 0.45;
      qPrompt.textContent = askFrac ? `What is ${current[0]} as a percentage?` : `Which fraction equals ${current[1]}?`;
      const ans = askFrac ? current[1] : current[0];
      const pool = bank.map((b) => (askFrac ? b[1] : b[0])).filter((x) => x !== ans);
      const picks = [ans];
      while (picks.length < 4 && pool.length) {
        const i = Math.floor(Math.random() * pool.length);
        picks.push(pool.splice(i, 1)[0]);
      }
      picks.sort(() => Math.random() - 0.5);
      qOpts.innerHTML = '';
      picks.forEach((p) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'quiz-opt';
        b.textContent = p;
        b.addEventListener('click', () => {
          if (qOpts.dataset.done === '1') return;
          qOpts.dataset.done = '1';
          totalQ++;
          if (p === ans) {
            score++;
            b.classList.add('right');
            qFeedback.textContent = `Correct: ${current[0]} = ${current[1]}.`;
          } else {
            b.classList.add('wrong');
            qOpts.querySelectorAll('.quiz-opt').forEach((o) => {
              if (o.textContent === ans) o.classList.add('right');
            });
            qFeedback.textContent = `Missed: ${current[0]} = ${current[1]}.`;
          }
          qScore.textContent = `Score: ${score} / ${totalQ}`;
        });
        qOpts.appendChild(b);
      });
      qOpts.dataset.done = '0';
    };
    nextBtn.addEventListener('click', loadQuizQ);
    loadQuizQ();
  }

  // ==========================================================
  // 3. EXAM TIME BUDGET CALCULATOR
  // ==========================================================
  const tbForm = document.querySelector('[data-tb-calc]');
  if (tbForm) {
    const presets = {
      'ssc-cgl': { q: 25, m: 15, target: 22, label: 'SSC CGL Tier 1 (per section)' },
      'ibps-po': { q: 35, m: 20, target: 26, label: 'IBPS PO Prelims (Quant / Reasoning)' },
      'cat': { q: 22, m: 40, target: 14, label: 'CAT (DILR / QA 40-min section)' },
      'tcs-nqt': { q: 20, m: 25, target: 20, label: 'TCS NQT Foundation (Numerical / Reasoning)' },
      'rrb-ntpc': { q: 60, m: 70, target: 52, label: 'RRB NTPC Math + Reasoning (leaving 20m for GA)' },
      'cuet-gat': { q: 50, m: 60, target: 42, label: 'CUET UG General Aptitude Test' },
      'upsc-csat': { q: 80, m: 120, target: 48, label: 'UPSC CSAT Paper II (selective high-accuracy plan)' }
    };
    const elP = tbForm.querySelector('#tb-preset');
    const elQ = tbForm.querySelector('#tb-q');
    const elM = tbForm.querySelector('#tb-m');
    const elT = tbForm.querySelector('#tb-target');
    const elNote = tbForm.querySelector('#tb-note');

    const updateTb = () => {
      const q = Math.max(1, Number(elQ.value) || 1);
      const m = Math.max(1, Number(elM.value) || 1);
      const target = Math.max(1, Math.min(q, Number(elT.value) || q));
      const secAll = (m * 60) / q;
      const secTarget = (m * 60) / target;
      const p1 = m * 0.42;
      const p2 = m * 0.40;
      const p3 = m * 0.18;
      const bail = Math.max(20, Math.round(secTarget * 0.72));

      tbForm.querySelector('#tb-sec-all').textContent = `${secAll.toFixed(0)} sec`;
      tbForm.querySelector('#tb-sec-target').textContent = `${secTarget.toFixed(0)} sec`;
      tbForm.querySelector('#tb-bail').textContent = `${bail} sec`;
      tbForm.querySelector('#tb-p1').textContent = `${p1.toFixed(1)} min`;
      tbForm.querySelector('#tb-p2').textContent = `${p2.toFixed(1)} min`;
      tbForm.querySelector('#tb-p3').textContent = `${p3.toFixed(1)} min`;
      elNote.textContent = `If you deliberately target ${target} clean attempts out of ${q} questions in ${m} minutes, you buy ${(secTarget - secAll).toFixed(0)} extra seconds per question compared with rushing every item.`;
    };

    elP.addEventListener('change', () => {
      const p = presets[elP.value];
      if (p) {
        elQ.value = p.q;
        elM.value = p.m;
        elT.value = p.target;
      }
      updateTb();
    });
    [elQ, elM, elT].forEach((e) => e.addEventListener('input', updateTb));
    updateTb();
  }

  // ==========================================================
  // 4. STUDY PLAN GENERATOR
  // ==========================================================
  const spForm = document.querySelector('[data-sp-gen]');
  if (spForm) {
    const examTopics = {
      'ssc-cgl': [
        ['Number System, Percentages, Ratios & Averages', 'Series, Coding-Decoding & Syllogisms', '../formulas/quantitative-aptitude-formulas.html'],
        ['Profit/Loss, SI/CI, Time & Work, TSD', 'Blood Relations, Directions & Grammar Rules', '../formulas/logical-reasoning-cheat-sheet.html'],
        ['Geometry, Mensuration, Algebra & Trigonometry', 'Non-verbal mirror/folding + Cloze & RC', '../exams/ssc-cgl.html'],
        ['Full 60-min Tier 1 Mocks (15 min/sec) + Error Log', 'Revise formulas & typing fluency if Tier 2 near', '../blog/how-normalization-works-ssc-rrb-ibps.html']
      ],
      'ibps-po': [
        ['Simplification, Quadratics, Percentages & Ratios', 'Syllogisms, Inequalities & Basic Coding', '../formulas/quantitative-aptitude-formulas.html'],
        ['Data Interpretation (Tables, Bar/Pie) & Arithmetic', 'Linear & Circular Seating Puzzles (with shorthand)', '../blog/how-to-solve-logical-reasoning-puzzles-faster.html'],
        ['Caselet/Missing DI, SI/CI, TSD & Mixtures', 'Floor, Box & Variable Puzzles + Reading Comp', '../exams/ibps-po.html'],
        ['Full 60-min Prelims Mocks (20 min/sec) + Error Log', 'Review 50/50 guessing odds & −0.25 accuracy', '../tools/negative-marking-calculator.html']
      ],
      'cat': [
        ['Core Arithmetic (%, Ratios, Averages, TSD, T&W)', 'Daily editorial reading + 1 RC passage', '../formulas/quantitative-aptitude-formulas.html'],
        ['Algebra (Equations, Logs, AP/GP) & Numbers', 'DILR basics: Arrangements, Tables & Venn sets', '../exams/cat.html'],
        ['Geometry, Mensuration & P&C/Probability', 'Timed 40-min DILR set selection + Para-Jumbles', '../blog/ssc-cgl-vs-ibps-po-vs-cat-aptitude-guide.html'],
        ['Full 120-min Mocks (VARC → DILR → QA) + TITA drills', 'Analyze every wrong MCQ & skipped easy set', '../blog/mock-test-analysis-error-log-method.html']
      ],
      'tcs-nqt': [
        ['Number System, HCF/LCM, Percentages & Ratios', 'Series, Coding & Grammar Error Spotting', '../blog/30-day-placement-aptitude-study-plan.html'],
        ['Profit/Loss, TSD, Time & Work, Averages & Ages', 'Syllogisms, Blood Relations & RC passages', '../exams/tcs-nqt.html'],
        ['P&C, Probability, DI & Pseudocode Tracing', 'Arrays/Strings/SQL/OOPs + ATS Resume check', '../blog/ats-fresher-resume-mistakes-placements.html'],
        ['Full Foundation + Advanced Timed Mocks (0 penalty!)', 'HR STAR Stories + 2 coding Q/day warm-up', '../blog/hr-interview-questions-freshers-star-method.html']
      ],
      'gate-ga': [
        ['Ratios, Percentages, Exponents & Averages', 'Grammar & Sentence Completion rules', '../formulas/quantitative-aptitude-formulas.html'],
        ['Geometry, Probability & Data Interpretation charts', 'Analytical deductions & Syllogisms', '../exams/gate-ga.html'],
        ['Spatial rotation, Mirror & Painted Cube formulas', 'Timed 10-Q GA sets targeting 22 min total', '../formulas/data-interpretation-and-spatial-formulas.html'],
        ['Full 3-hr Mock Integration (protect 15 GA marks)', 'Review MCQ −⅓/−⅔ vs NAT 0 penalty rule', '../tools/negative-marking-calculator.html']
      ]
    };

    const elExam = spForm.querySelector('#sp-exam');
    const elDays = spForm.querySelector('#sp-days');
    const elHrs = spForm.querySelector('#sp-hours');
    const elOut = spForm.querySelector('#sp-output');
    const btnGen = spForm.querySelector('#sp-generate');

    const renderPlan = () => {
      const days = Math.max(7, Math.min(365, Number(elDays.value) || 30));
      const hrs = Math.max(1, Math.min(12, Number(elHrs.value) || 2));
      const totalHrs = days * hrs;
      const tracks = examTopics[elExam.value] || examTopics['ssc-cgl'];
      const weights = [0.28, 0.27, 0.25, 0.20];
      let startDay = 1;

      const phasesHtml = tracks
        .map((t, i) => {
          const span = i === tracks.length - 1 ? days - startDay + 1 : Math.max(2, Math.round(days * weights[i]));
          const endDay = Math.min(days, startDay + span - 1);
          const hrsPhase = (endDay - startDay + 1) * hrs;
          const html = `<div class="plan-phase">
            <h4>Phase ${i + 1}: Days ${startDay}–${endDay} (${hrsPhase.toFixed(0)} hrs total)</h4>
            <p><strong>Quant / Core:</strong> ${t[0]}<br><strong>Reasoning / Verbal / Mock:</strong> ${t[1]}<br><strong>Suggested Guide:</strong> <a href="${t[2]}">Open linked reference →</a></p>
          </div>`;
          startDay = endDay + 1;
          return html;
        })
        .join('');

      elOut.innerHTML = `<p class="result-note">Total planned budget: <strong>${totalHrs.toFixed(0)} focused hours</strong> across ${days} days (${hrs} hrs/day). Split each day roughly <strong>20% concept reading, 60% timed solving, and 20% error review</strong>.</p><div style="margin-top:16px">${phasesHtml}</div>`;
    };

    btnGen.addEventListener('click', renderPlan);
    elExam.addEventListener('change', renderPlan);
    renderPlan();
  }
})();
