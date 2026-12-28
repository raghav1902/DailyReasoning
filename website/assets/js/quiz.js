(() => {
  'use strict';

  const root = document.querySelector('[data-mini-quiz]');
  if (!root) return;

  const POOL = {
    quant: [
      { q: 'What is 16% of 250?', o: ['32', '36', '40', '44'], a: 2, exp: 'Swap trick: 25% of 160 = 40.' },
      { q: 'A price rises +20% then drops −20%. Net change?', o: ['0%', '−2%', '−4%', '−5%'], a: 2, exp: 'Always −(r²/100)% = −4%.' },
      { q: 'Convert 72 km/h to m/s.', o: ['15 m/s', '18 m/s', '20 m/s', '24 m/s'], a: 2, exp: '72 × 5/18 = 20 m/s.' },
      { q: 'A finishes work in 12 days, B in 18 days. Together?', o: ['6.8 days', '7.2 days', '7.5 days', '8 days'], a: 1, exp: 'LCM = 36 units. Rates 3 + 2 = 5 → 36/5 = 7.2 days.' },
      { q: 'Find CI − SI on ₹8,000 at 5% for 2 years.', o: ['₹15', '₹20', '₹25', '₹40'], a: 1, exp: 'Δ₂ = P(r/100)² = 8000/400 = ₹20.' },
      { q: 'Equal-distance average speed for 40 km/h and 60 km/h?', o: ['45 km/h', '48 km/h', '50 km/h', '52 km/h'], a: 1, exp: '2ab/(a+b) = 4800/100 = 48 km/h.' },
      { q: 'Buy 3, Get 1 Free gives what effective discount?', o: ['20%', '25%', '30%', '33.3%'], a: 1, exp: 'free ÷ (paid + free) = 1/4 = 25%.' }
    ],
    logic: [
      { q: 'Next number: 3, 8, 15, 24, 35, ?', o: ['44', '46', '48', '50'], a: 2, exp: 'Gaps +5, +7, +9, +11, +13 → 48.' },
      { q: 'Clock hand angle at 4:20?', o: ['0°', '10°', '15°', '20°'], a: 1, exp: '|30(4) − 5.5(20)| = |120 − 110| = 10°.' },
      { q: 'Mirror clock shows 8:25. Actual time?', o: ['3:25', '3:35', '4:35', '3:45'], a: 1, exp: '11:60 − 8:25 = 3:35.' },
      { q: 'Neha ranks 12th from left and 19th from right. Total people?', o: ['29', '30', '31', '32'], a: 1, exp: '12 + 19 − 1 = 30.' },
      { q: 'Walk 6 km North then 8 km East. Shortest distance?', o: ['10 km', '12 km', '14 km', '9 km'], a: 0, exp: '√(6² + 8²) = 10 km.' },
      { q: 'Painted 4×4×4 cube: how many unit cubes have 0 faces painted?', o: ['4', '6', '8', '12'], a: 2, exp: '(n − 2)³ = 2³ = 8.' },
      { q: 'Opposite letter to C (3) in A↔Z pairs summing to 27?', o: ['W', 'X', 'Y', 'Z'], a: 1, exp: '27 − 3 = 24 → X.' }
    ],
    verbal: [
      { q: '"Neither the manager nor the employees ___ informed."', o: ['was', 'were', 'has been', 'is'], a: 1, exp: 'Neither…nor matches the nearer subject ("employees", plural).' },
      { q: '"Each of the players ___ submitted forms."', o: ['have', 'has', 'were', 'are'], a: 1, exp: '"Each" always takes a singular verb.' },
      { q: '"She enjoys swimming, cycling, and ___."', o: ['to run', 'run', 'running', 'ran'], a: 2, exp: 'Parallelism: match gerund forms.' },
      { q: '"He has lived here ___ 2021."', o: ['for', 'from', 'since', 'by'], a: 2, exp: '"Since" marks a starting point; "for" marks duration.' },
      { q: '"The news ___ surprising to all of us."', o: ['are', 'were', 'was', 'have been'], a: 2, exp: '"News" takes a singular verb.' },
      { q: '"___ people attended the event than expected."', o: ['Less', 'Fewer', 'Little', 'Least'], a: 1, exp: 'Use "fewer" for countable nouns like people.' }
    ]
  };
  POOL.mixed = [...POOL.quant, ...POOL.logic, ...POOL.verbal];

  const startScreen = root.querySelector('#mq-start');
  const playScreen = root.querySelector('#mq-play');
  const endScreen = root.querySelector('#mq-end');
  const elCat = root.querySelector('#mq-cat');
  const elTimer = root.querySelector('#mq-timer');
  const elProg = root.querySelector('#mq-prog');
  const elQ = root.querySelector('#mq-q');
  const elOpts = root.querySelector('#mq-opts');
  const elExp = root.querySelector('#mq-exp');
  const btnNext = root.querySelector('#mq-next');

  let items = [];
  let idx = 0;
  let score = 0;
  let secsLeft = 240;
  let timerId = null;
  let answered = false;

  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const pickFive = (cat) => {
    const arr = [...(POOL[cat] || POOL.mixed)];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, 5);
  };

  const finish = () => {
    clearInterval(timerId);
    playScreen.style.display = 'none';
    endScreen.style.display = 'block';
    const spent = 240 - secsLeft;
    const acc = Math.round((score / 5) * 100);
    root.querySelector('#mq-score').textContent = `${score} / 5`;
    root.querySelector('#mq-acc').textContent = `${acc}%`;
    root.querySelector('#mq-time').textContent = fmt(Math.max(1, spent));
    const linkMap = {
      quant: ['Review Quant Formula Sheet', '../formulas/quantitative-aptitude-formulas.html'],
      logic: ['Review Reasoning Cheat Sheet', '../formulas/logical-reasoning-cheat-sheet.html'],
      verbal: ['Review Verbal Grammar Sheet', '../formulas/verbal-ability-and-grammar-rules.html'],
      mixed: ['Open All Solved Question Packs', '../questions/index.html']
    };
    const [lbl, href] = linkMap[elCat.value] || linkMap.mixed;
    const rec = root.querySelector('#mq-rec');
    rec.innerHTML = `${acc >= 80 ? 'Strong pace and accuracy.' : 'Good warm-up. Check the missed rule below and drill one more round.'} Next step: <a href="${href}">${lbl} →</a>`;
  };

  const renderQ = () => {
    answered = false;
    elExp.style.display = 'none';
    btnNext.style.display = 'none';
    const cur = items[idx];
    elProg.textContent = `Question ${idx + 1} of 5`;
    elQ.textContent = cur.q;
    elOpts.innerHTML = '';
    cur.o.forEach((opt, j) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'quiz-opt';
      b.textContent = `${String.fromCharCode(65 + j)}) ${opt}`;
      b.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        if (j === cur.a) {
          score++;
          b.classList.add('right');
          elExp.className = 'result-note';
          elExp.textContent = `Correct! ${cur.exp}`;
        } else {
          b.classList.add('wrong');
          elOpts.querySelectorAll('.quiz-opt')[cur.a].classList.add('right');
          elExp.className = 'result-note warn';
          elExp.textContent = `Correct answer: ${cur.o[cur.a]}. ${cur.exp}`;
        }
        elExp.style.display = 'block';
        btnNext.textContent = idx === 4 ? 'See Score →' : 'Next Question →';
        btnNext.style.display = 'inline-flex';
      });
      elOpts.appendChild(b);
    });
  };

  const start = () => {
    items = pickFive(elCat.value);
    idx = 0;
    score = 0;
    secsLeft = 240;
    elTimer.textContent = fmt(secsLeft);
    startScreen.style.display = 'none';
    endScreen.style.display = 'none';
    playScreen.style.display = 'block';
    clearInterval(timerId);
    timerId = setInterval(() => {
      secsLeft--;
      elTimer.textContent = fmt(Math.max(0, secsLeft));
      if (secsLeft <= 0) finish();
    }, 1000);
    renderQ();
  };

  root.querySelector('#mq-begin').addEventListener('click', start);
  root.querySelector('#mq-retry').addEventListener('click', () => {
    endScreen.style.display = 'none';
    startScreen.style.display = 'block';
  });
  btnNext.addEventListener('click', () => {
    if (idx === 4) finish();
    else {
      idx++;
      renderQ();
    }
  });
})();
