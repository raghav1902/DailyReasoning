(() => {
  'use strict';

  // ==========================================================
  // 1. NEGATIVE MARKING & BREAK-EVEN CALCULATOR
  // ==========================================================
  const nmForm = document.querySelector('[data-nm-calc]');
  if (nmForm) {
    const presets = {
      'ssc-cgl': { pos: 2, neg: 0.5, total: 100, options: 4, note: 'SSC CGL Tier 1: 100 questions, 2 marks each, 0.50 off for a wrong answer.' },
      'ssc-chsl': { pos: 2, neg: 0.5, total: 100, options: 4, note: 'SSC CHSL Tier 1: 100 questions, 2 marks each, 0.50 off for a wrong answer.' },
      'rrb-ntpc': { pos: 1, neg: 1 / 3, total: 100, options: 4, note: 'RRB NTPC CBT 1 and Group D: 1 mark each, one third off for a wrong answer.' },
      'ibps-po': { pos: 1, neg: 0.25, total: 100, options: 5, note: 'IBPS PO Prelims: five options in each question, one fourth of the marks off for a wrong answer.' },
      'sbi-po': { pos: 1, neg: 0.25, total: 100, options: 5, note: 'SBI PO Prelims: five options in each question, one fourth of the marks off for a wrong answer.' },
      'cat-mcq': { pos: 3, neg: 1, total: 68, options: 4, note: 'CAT: 1 mark off for a wrong answer in questions with options. Questions where you type the answer have no penalty.' },
      'xat': { pos: 1, neg: 0.25, total: 95, options: 5, note: 'XAT Part 1: 0.25 off for a wrong answer, and 0.10 off for each blank after the first 12.' },
      'gate-1m': { pos: 1, neg: 1 / 3, total: 65, options: 4, note: 'GATE 1-mark questions with one right option. The other two question types have no penalty.' },
      'gate-2m': { pos: 2, neg: 2 / 3, total: 65, options: 4, note: 'GATE 2-mark questions with one right option. The other two question types have no penalty.' },
      'upsc-csat': { pos: 2.5, neg: 2.5 / 3, total: 80, options: 4, note: 'UPSC CSAT: one third of the marks off for a wrong answer. You need 66 out of 200 to qualify.' },
      'cuet-gat': { pos: 5, neg: 1, total: 50, options: 4, note: 'CUET UG General Aptitude Test: 50 questions, 5 marks each, 1 off for a wrong answer.' },
      'afcat': { pos: 3, neg: 1, total: 100, options: 4, note: 'AFCAT: 100 questions, 3 marks each, 1 off for a wrong answer.' },
      'nda-math': { pos: 2.5, neg: 2.5 / 3, total: 120, options: 4, note: 'NDA Maths: 120 questions, 2.5 marks each, one third off for a wrong answer.' },
      'tcs-nqt': { pos: 1, neg: 0, total: 80, options: 4, note: 'TCS NQT: no penalty. Answer every question before the time ends.' },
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
      const short = (x) => Number(x.toFixed(2)).toString(), sign = (x) => (Math.abs(x) < 0.005 ? '0' : `${x > 0 ? '+' : '−'}${Math.abs(x).toFixed(2)}`), need = Math.ceil((neg / (pos + neg)) * 100);

      nmForm.querySelector('#nm-net').textContent = `${short(net)} / ${short(maxScore)}`;
      nmForm.querySelector('#nm-acc').textContent = `${Math.round(accuracy)}%`;
      nmForm.querySelector('#nm-lost').textContent = short(penaltyLost);
      nmForm.querySelector('#nm-skip').textContent = skipped;
      nmForm.querySelector('#nm-ev-blind').textContent = sign(evBlind);
      nmForm.querySelector('#nm-ev-5050').textContent = sign(ev5050);

      const verdict = nmForm.querySelector('#nm-verdict'), bad = attempted > total;
      verdict.className = bad ? 'result-note warn' : 'result-note';
      verdict.textContent = bad
        ? `Right and wrong together are ${attempted}, but the paper has only ${total} questions. Please check the numbers.`
        : neg === 0
          ? 'A wrong answer costs nothing here, so do not leave any question blank.'
          : `You gain from guesses if more than ${need} out of 100 are right. ${evBlind > 0.005 ? 'Even a blind guess brings a little on average, and removing one option makes it clearly worth it.' : 'A blind guess brings nothing on average. Guess when you can remove at least one option.'}`;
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
        elNote.textContent = 'Type the marks, the penalty and the number of options of your exam.';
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
  const pfRoot = document.querySelector('[data-pf-tool]')?.parentElement;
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
      qPrompt.textContent = askFrac ? `What is ${current[0]} as a percentage?` : `Which fraction is ${current[1]}?`;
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
            qFeedback.textContent = `Right. ${current[0]} is ${current[1]}.`;
          } else {
            b.classList.add('wrong');
            qOpts.querySelectorAll('.quiz-opt').forEach((o) => {
              if (o.textContent === ans) o.classList.add('right');
            });
            qFeedback.textContent = `Not this time. ${current[0]} is ${current[1]}.`;
          }
          qScore.textContent = `${score} right out of ${totalQ}`;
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

      const sec = (x) => (x >= 100 ? `${Math.floor(x / 60)} min ${Math.round(x % 60)} s` : `${Math.round(x)} s`);
      tbForm.querySelector('#tb-sec-all').textContent = sec(secAll);
      tbForm.querySelector('#tb-sec-target').textContent = sec(secTarget);
      tbForm.querySelector('#tb-bail').textContent = sec(bail);
      [['#tb-p1', p1], ['#tb-p2', p2], ['#tb-p3', p3]].forEach(([id, v]) => { tbForm.querySelector(id).textContent = sec(v * 60); });
      elNote.textContent = target < q ? `If you choose ${target} of the ${q} questions, each one gets ${Math.round(secTarget - secAll)} seconds more than if you try them all.` : 'You plan to try every question. Lower the number to see how much time you gain for each one.';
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
    // Each part: maths or main subject, the other subject, a page that helps.
    const examTopics = {
      'ssc-cgl': [
        ['Number system, percentages, ratio and averages', 'Series, coding and syllogisms', '../formulas/quantitative-aptitude-formulas.html', 'Maths formula sheet'],
        ['Profit and loss, interest, time and work, speed', 'Family relations, directions and grammar rules', '../formulas/logical-reasoning-cheat-sheet.html', 'Reasoning sheet'],
        ['Geometry, mensuration, algebra and trigonometry', 'Figures and paper folding, cloze tests and passages', '../exams/ssc-cgl.html', 'SSC CGL pattern'],
        ['Full Tier 1 papers, 15 minutes for each section', 'Your list of mistakes, formulas and general awareness', '../blog/mock-test-analysis-error-log-method.html', 'How to review a mock paper']
      ],
      'ibps-po': [
        ['Simplification, quadratic equations, percentages and ratio', 'Syllogisms, inequalities and simple coding', '../formulas/quantitative-aptitude-formulas.html', 'Maths formula sheet'],
        ['Tables, bar charts and pie charts, with arithmetic', 'Seating in rows and circles', '../blog/how-to-solve-logical-reasoning-puzzles-faster.html', 'How to solve seating puzzles'],
        ['Data in text form, interest, speed and mixtures', 'Floor and box puzzles, reading passages', '../exams/ibps-po.html', 'IBPS PO pattern'],
        ['Full Prelims papers, 20 minutes for each section', 'Your list of mistakes, and when to guess', '../tools/negative-marking-calculator.html', 'Negative marking calculator']
      ],
      'cat': [
        ['Arithmetic: percentages, ratio, averages, speed and work', 'One long article and one passage every day', '../formulas/quantitative-aptitude-formulas.html', 'Maths formula sheet'],
        ['Algebra, logarithms, progressions and numbers', 'Arrangements, tables and Venn diagrams', '../exams/cat.html', 'CAT pattern'],
        ['Geometry, mensuration, counting and probability', 'Choosing data sets in 40 minutes, sentence order', '../blog/ssc-cgl-vs-ibps-po-vs-cat-aptitude-guide.html', 'SSC CGL, IBPS PO and CAT compared'],
        ['Full papers of 120 minutes', 'Every wrong answer, and the easy sets you left', '../blog/mock-test-analysis-error-log-method.html', 'How to review a mock paper']
      ],
      'tcs-nqt': [
        ['Number system, HCF and LCM, percentages and ratio', 'Series, coding and finding grammar mistakes', '../blog/30-day-placement-aptitude-study-plan.html', '30-day placement plan'],
        ['Profit and loss, speed, work, averages and ages', 'Syllogisms, family relations and passages', '../exams/tcs-nqt.html', 'TCS NQT pattern'],
        ['Counting, probability, data and pseudocode', 'Arrays, strings and SQL on a coding site, and your resume', '../blog/ats-fresher-resume-mistakes-placements.html', 'Resume mistakes to avoid'],
        ['Full papers with the clock of each section', 'Two coding questions a day, and answers for the interview', '../blog/hr-interview-questions-freshers-star-method.html', 'Interview answers for freshers']
      ],
      'gate-ga': [
        ['Ratio, percentages, powers and averages', 'Grammar and completing sentences', '../formulas/quantitative-aptitude-formulas.html', 'Maths formula sheet'],
        ['Geometry, probability and charts', 'Syllogisms and short arguments', '../exams/gate-ga.html', 'GATE General Aptitude pattern'],
        ['Figures, mirrors and painted cubes', 'Ten questions in 20 minutes', '../formulas/data-interpretation-and-spatial-formulas.html', 'Data and shapes sheet'],
        ['Full papers, with General Aptitude done first', 'Which questions have a penalty and which do not', '../tools/negative-marking-calculator.html', 'Negative marking calculator']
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
          const html = `<li><h3>Days ${startDay} to ${endDay}</h3><p>${t[0]}</p><p>${t[1]}</p><p class="muted">About ${Math.round(hrsPhase)} hours. Read: <a href="${t[2]}">${t[3]}</a></p></li>`;
          startDay = endDay + 1;
          return html;
        })
        .join('');

      elOut.innerHTML = `<p class="result-note">You have about ${Math.round(totalHrs)} hours. Each day, give a fifth of the time to learning, three fifths to solving with a clock, and a fifth to your mistakes.</p><ol class="plan">${phasesHtml}</ol>`;
    };

    btnGen.addEventListener('click', renderPlan);
    elExam.addEventListener('change', renderPlan);
    renderPlan();
  }
})();
