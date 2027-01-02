/* Five questions in four minutes. */
(() => {
  'use strict';
  const root = document.querySelector('[data-mini-quiz]');
  if (!root) return;
  // question, options, place of the right one, method
  const POOL = {
    quant: [
      ['What is 16% of 250?', ['32', '36', '40', '44'], 2, '16% of 250 is the same as 250% of 16, and that is 40.'],
      ['A price goes up by 20% and then down by 20%. What is the change in all?', ['No change', '2% less', '4% less', '5% less'], 2, 'Take ₹100. It becomes ₹120, and 20% of 120 is 24. So it ends at ₹96.'],
      ['How much is 72 km/h in metres per second?', ['15', '18', '20', '24'], 2, 'Multiply by 5 and divide by 18: 72 ÷ 18 = 4, and 4 × 5 = 20.'],
      ['A can finish a job in 12 days and B in 18 days. How long do they take together?', ['6.8 days', '7.2 days', '7.5 days', '8 days'], 1, 'Say the job has 36 parts. A does 3 parts a day and B does 2. Together 5 parts a day, so 36 ÷ 5 = 7.2 days.'],
      ['On ₹8,000 at 5% for 2 years, how much more is compound interest than simple interest?', ['₹15', '₹20', '₹25', '₹40'], 1, 'The first year earns ₹400. In the second year, compound interest adds 5% of that ₹400, which is ₹20.'],
      ['You go at 40 km/h and come back on the same road at 60 km/h. What is the average speed?', ['45 km/h', '48 km/h', '50 km/h', '52 km/h'], 1, 'Say the road is 120 km. You take 3 hours and then 2 hours. 240 km in 5 hours is 48 km/h.'],
      ['“Buy 3, get 1 free.” What discount is that?', ['20%', '25%', '30%', '33⅓%'], 1, 'You get 4 and pay for 3. One in four is free, and that is 25%.'],
      ['The average of five numbers is 20. One of them, 32, is taken out. What is the average of the other four?', ['16', '17', '18', '19'], 1, 'The total is 100. Without 32 it is 68, and 68 ÷ 4 = 17.'],
      ['A bag costs the shop ₹400 and is sold for ₹500. What is the profit per cent?', ['20%', '25%', '30%', '125%'], 1, 'The profit is ₹100 on a cost of ₹400. That is one fourth, or 25%.'],
      ['A train 150 m long passes a pole in 10 seconds. What is its speed?', ['45 km/h', '54 km/h', '60 km/h', '72 km/h'], 1, 'It moves its own length, 150 m, in 10 seconds. That is 15 m/s, and 15 × 18 ÷ 5 = 54 km/h.'],
      ['Two numbers are in the ratio 3 : 5 and add up to 64. What is the larger one?', ['24', '32', '40', '48'], 2, 'There are 8 parts in 64, so one part is 8. Five parts are 40.'],
      ['If 4 pens cost ₹60, what do 7 pens cost?', ['₹95', '₹100', '₹105', '₹110'], 2, 'One pen costs ₹15, and 7 × 15 = 105.']
    ],
    logic: [
      ['What comes next: 3, 8, 15, 24, 35, ?', ['44', '46', '48', '50'], 2, 'The steps are 5, 7, 9 and 11. The next step is 13, and 35 + 13 = 48.'],
      ['What is the angle between the hands of a clock at 4:20?', ['0°', '10°', '15°', '20°'], 1, 'The minute hand is at 4. In 20 minutes the hour hand has moved 10° past 4.'],
      ['In a mirror, a clock shows 8:25. What is the real time?', ['3:25', '3:35', '4:35', '3:45'], 1, 'Take the mirror time away from 11:60. 11:60 − 8:25 = 3:35.'],
      ['Neha is 12th from the left and 19th from the right in a row. How many people are in it?', ['29', '30', '31', '32'], 1, 'Add the two and take away 1, because Neha is counted twice: 12 + 19 − 1 = 30.'],
      ['You walk 6 km north and then 8 km east. How far are you from the start, in a straight line?', ['9 km', '10 km', '12 km', '14 km'], 1, '6, 8 and 10 make a right triangle: 36 + 64 = 100.'],
      ['A cube is painted outside and cut into 4 × 4 × 4 small cubes. How many have no paint?', ['4', '6', '8', '12'], 2, 'Take off one layer on each side. A cube of 2 × 2 × 2 is left, and that is 8.'],
      ['If A is opposite Z, and B is opposite Y, what is opposite C?', ['W', 'X', 'U', 'V'], 1, 'The places of a letter and its opposite add up to 27. C is 3, so the opposite is 24, and that is X.'],
      ['If CAT is written as DBU, how is DOG written?', ['EPH', 'EPG', 'CNF', 'FQI'], 0, 'Each letter moves one place ahead: D to E, O to P, G to H.'],
      ['Ravi is the son of Meena. The father of Meena is Mohan. What is Mohan to Ravi?', ['Father', 'Uncle', 'Grandfather', 'Brother'], 2, 'Mohan is the father of a parent of Ravi, so Mohan is the grandfather.'],
      ['You face north and turn right twice. Which way do you face now?', ['East', 'South', 'West', 'North'], 1, 'The first turn takes you to the east, and the second to the south.'],
      ['Which one does not belong: 27, 64, 100, 125?', ['27', '64', '100', '125'], 2, '27, 64 and 125 are the cubes of 3, 4 and 5. 100 is not a cube.'],
      ['A is taller than B. C is shorter than B. Who is the shortest?', ['A', 'B', 'C', 'It cannot be said'], 2, 'The order from tall to short is A, B, C.']
    ],
    verbal: [
      ['“Neither the manager nor the employees ___ informed.”', ['was', 'were', 'has been', 'is'], 1, 'With “neither … nor”, the verb follows the nearer word. “Employees” is plural, so “were”.'],
      ['“Each of the players ___ submitted the form.”', ['have', 'has', 'were', 'are'], 1, '“Each” is singular, even when many players are named after it.'],
      ['“She enjoys swimming, cycling and ___.”', ['to run', 'run', 'running', 'ran'], 2, 'Words in a list take the same form: swimming, cycling, running.'],
      ['“He has lived here ___ 2021.”', ['for', 'from', 'since', 'by'], 2, '“Since” goes with the point where it began. “For” goes with a length of time, such as five years.'],
      ['“The news ___ a surprise to all of us.”', ['are', 'were', 'was', 'have been'], 2, '“News” ends in s but is singular.'],
      ['“___ people came than we expected.”', ['Less', 'Fewer', 'Little', 'Least'], 1, 'Use “fewer” for things you can count, such as people.'],
      ['“He is good ___ maths.”', ['in', 'at', 'on', 'for'], 1, 'In English we are good at something.'],
      ['“If it rains, we ___ at home.”', ['will stay', 'would stay', 'stayed', 'had stayed'], 0, '“If” with the present tense takes “will” in the other half.'],
      ['Which word means the same as “rapid”?', ['Slow', 'Quick', 'Rare', 'Wide'], 1, 'Something rapid happens in a short time.'],
      ['Which word is spelled correctly?', ['Recieve', 'Seperate', 'Necessary', 'Occured'], 2, 'The others are receive, separate and occurred.'],
      ['“One of my friends ___ in Pune.”', ['live', 'lives', 'are living', 'have lived'], 1, 'The verb goes with “one”, and not with “friends”.']
    ]
  };
  POOL.mixed = [...POOL.quant, ...POOL.logic, ...POOL.verbal];
  const NEXT = { quant: ['the maths formula sheet', '../formulas/quantitative-aptitude-formulas.html'], logic: ['the reasoning sheet', '../formulas/logical-reasoning-cheat-sheet.html'], verbal: ['the English grammar sheet', '../formulas/verbal-ability-and-grammar-rules.html'], mixed: ['the solved questions', '../questions/index.html'] };

  const $ = (id) => root.querySelector(`#mq-${id}`), fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const screens = ['start', 'play', 'end'], show = (name) => screens.forEach((s) => { $(s).hidden = s !== name; });
  let items = [], at = 0, score = 0, left = 240, timer = 0;

  function finish(late) {
    clearInterval(timer); show('end');
    $('score').textContent = `${score} / 5`; $('time').textContent = fmt(240 - left); $('done').textContent = late ? 'Time is up' : 'Done';
    const [name, href] = NEXT[$('cat').value], a = document.createElement('a');
    a.href = href; a.textContent = name;
    $('rec').replaceChildren(score === 5 ? 'All five. Try another subject, or look at ' : score > 2 ? 'Good. For the ones you missed, look at ' : 'These need some time. Start with ', a, '.');
    $('done').focus({ preventScroll: true });
  }
  function ask() {
    const [q, options, right, method] = items[at];
    $('prog').textContent = `Question ${at + 1} of 5`; $('q').textContent = q; $('exp').hidden = true; $('next').hidden = true;
    $('opts').replaceChildren(...options.map((o, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'quiz-opt'; b.textContent = `${'ABCD'[i]}. ${o}`;
      b.addEventListener('click', () => {
        [...$('opts').children].forEach((x, j) => { x.disabled = true; if (j === right) x.classList.add('right'); });
        if (i === right) score++; else b.classList.add('wrong');
        $('exp').className = i === right ? 'result-note' : 'result-note warn';
        $('exp').textContent = `${i === right ? 'Right.' : `It is ${'ABCD'[right]}.`} ${method}`;
        $('exp').hidden = false; $('next').hidden = false; $('next').textContent = at === 4 ? 'See my score' : 'Next question'; $('next').focus({ preventScroll: true });
      });
      return b;
    }));
    if (at) $('q').focus({ preventScroll: true });
  }
  $('begin').addEventListener('click', () => {
    const all = [...POOL[$('cat').value]];
    for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
    items = all.slice(0, 5); at = 0; score = 0; left = 240; $('timer').textContent = fmt(left); show('play'); ask();
    const end = Date.now() + 240000;
    clearInterval(timer);
    timer = setInterval(() => { left = Math.max(0, Math.round((end - Date.now()) / 1000)); $('timer').textContent = fmt(left); if (!left) finish(true); }, 500);
  });
  $('next').addEventListener('click', () => { if (at === 4) finish(); else { at++; ask(); } });
  $('retry').addEventListener('click', () => { show('start'); $('begin').focus({ preventScroll: true }); });
})();
