import {questions} from './prep-questions.js';
import {trackQuestions} from './track-questions.js';

let sourceLabelMap = null;
function getSourceLabelMap() {
  if (sourceLabelMap) return sourceLabelMap;
  sourceLabelMap = new Map();
  for (const item of questions) {
    if (item.source && item.sourceLabel && !sourceLabelMap.has(item.source)) sourceLabelMap.set(item.source, item.sourceLabel);
  }
  for (const item of trackQuestions) {
    if (item.source && item.sourceLabel && !sourceLabelMap.has(item.source)) sourceLabelMap.set(item.source, item.sourceLabel);
  }
  return sourceLabelMap;
}

export function questionSourceLabel(q) {
  const publisher = typeof q.source === 'string' ? q.source.split(' · ')[0].trim() : '';
  if (q.sourceLabel && q.sourceLabel !== 'Online Exam Questions') return q.sourceLabel;
  // Older saved questions can still carry the publisher in place of the paper label.
  if (publisher === 'Online Exam Questions') {
    return getSourceLabelMap().get(q.source) || publisher;
  }
  return publisher || q.sourceLabel || '';
}

const lessons = [
  {
    pillar:'quant', title:'Quantitative exam practice', skillId:'math',
    concept:[
      'Begin by naming what is fixed and what changes: when a question gives a total and a count, write both down before dividing; for an evenly spaced sequence, opposite pairs from the ends share the same sum so the midpoint is the mean.',
      'Under exam time pressure, turn multi-step percentages into decimals, check denominators carefully (growth always divides by the older baseline), and estimate the ballpark size before computing.'
    ],
    trap:'Never average two percentages from groups of different sizes directly, and never apply two successive percentage changes by simply adding them—the second change acts on the updated value.',
    formulas:[
      {name:'Successive percentage changes',expr:'final = initial × (1 + r₁) × (1 + r₂)',note:'Write each rate as a decimal. For a discount, use a negative rate. A second discount applies to the reduced price.'},
      {name:'Weighted mean',expr:'mean = Σ(value × count) / Σ(count)',note:'When groups have different sizes, use each group’s count as its weight.'},
      {name:'Share of a total',expr:'share (%) = 100 × part / total',note:'Use figures from the same period and in the same units. A chart labeled in thousands scales both numerator and denominator equally.'},
      {name:'Growth between periods',expr:'growth (%) = 100 × (new − old) / old',note:'Use the earlier period as the baseline. Percentage growth is undefined when the baseline is zero.'},
      {name:'Mean of an arithmetic sequence',expr:'Mean = (first + last) / 2',note:'Use the first and last included terms. Source: Aptitude For Placements, Averages-1.'},
      {name:'Factor pairs',expr:'a × b = N, so b = N / a',note:'Test positive divisors up to √N to enumerate each pair once. Source: Prepare General Aptitude, Numbers.'}
    ],
    examples:[
      {q:'Find the mean of the even integers strictly between 104 and 148.',steps:['"Strictly between" excludes 104 and 148, so the first included even integer is 106 and the last is 146.','In any evenly spaced list, symmetric pairs add to the same total, so the average equals the midpoint: (106 + 146) ÷ 2 = 126.'],ans:'126'},
      {q:'A ₹1,000 jacket rises by 20% and is then discounted by 20%. What is the final price?',steps:['After a 20% rise: ₹1,000 × 1.20 = ₹1,200.','A 20% discount applies to the new ₹1,200 price (₹240 off), or multiply directly: 1,000 × 1.20 × 0.80 = ₹960.'],ans:'₹960'}
    ]
  },
  {
    pillar:'logic', title:'Reasoning exam practice', skillId:'logic',
    concept:[
      'Start from what is guaranteed: in a sequence, write the difference or ratio between every pair of neighbours before guessing; in family or seating puzzles, sketch one link per clue.',
      'For competitive reasoning sets, test your rule against all given terms—not just the first two—and verify left/right orientation relative to whether people face inward or outward.'
    ],
    trap:'Do not stop after matching two terms in a series or reverse the subject in a blood-relation question ("How is A related to B?" asks for A’s role, not B’s).',
    formulas:[
      {name:'Arithmetic progression',expr:'aₙ = a₁ + (n − 1)d',note:'Subtract each term from its successor to check for a constant difference.'},
      {name:'Geometric progression',expr:'aₙ = a₁ × rⁿ⁻¹',note:'For nonzero terms, divide successive terms to check the ratio. Source: CSE Aptitude Test Practice Hub, Logical Reasoning.'}
    ],
    examples:[
      {q:'Continue the progression 1, 3, 9, 27.',steps:['Check ratios between consecutive terms: 3 ÷ 1 = 3, 9 ÷ 3 = 3, and 27 ÷ 9 = 3.','Each term triples the previous one, so multiply 27 by 3 to get 81.'],ans:'81'},
      {q:'A sequence goes 5, 11, 23, 47, __. Find the next number.',steps:['Check differences: +6, +12, +24 (each gap doubles), or notice the ×2 + 1 rule: 5×2+1 = 11, 11×2+1 = 23, 23×2+1 = 47.','Apply the rule to 47: 47 × 2 + 1 = 95 (equivalently 47 + 48).'],ans:'95'}
    ]
  },
  {
    pillar:'verbal', title:'Verbal exam practice', skillId:'words',
    concept:[
      'Read the full sentence for tone and logical direction before looking at the options. Predict a simple word that fits the blank, then match it against the choices.',
      'In workplace and exam writing alike, eliminate choices that shift part of speech, break parallel structure, or distort the sentence’s cause-and-effect contrast.'
    ],
    trap:'Watch for contrast signals ("although", "yet", "however") that flip the expected direction, and never pick a familiar synonym without checking that it fits the exact context.',
    formulas:[
      {name:'Synonym check',expr:'word → meaning in context → replacement',note:'A synonym must preserve both the literal sense and tone of the original sentence.'},
      {name:'Analogy check',expr:'A relates to B as C relates to D',note:'Describe the first relationship with a precise verb and test the second pair in the exact same order.'}
    ],
    examples:[
      {q:'A reviewer gave a candid account of the interview. What does candid mean here?',steps:['Notice the noun "account" (report): the adjective describes how openly the reviewer spoke.','Substituting "frank" preserves the sense of an honest, unvarnished report.'],ans:'Frank'},
      {q:'Although the proposal was ambitious, the team’s timeline remained ___.',steps:['"Although" signals contrast between "ambitious" (big/stretchy) and the blank.','Look for a grounded, practical fit—such as "realistic"—that balances the ambition.'],ans:'Realistic'}
    ]
  },
  {
    group:'computing',pillar:'logic',skillId:'logic',title:'Computer fundamentals',
    concept:[
      'Trace what happens to a file when you open, edit, and save it: the CPU executes instructions, RAM holds your active working copy temporarily, and non-volatile storage keeps the saved file after power is off.',
      'For aptitude and IT literacy tests, separate input vs. output hardware, volatile vs. persistent memory, and bits (network speeds) vs. bytes (file sizes).'
    ],
    trap:'Confusing RAM with storage, or mixing up bits (b) and bytes (B) in transfer calculations: 1 byte equals 8 bits, so dividing bits by 8 gives bytes.',
    formulas:[
      {name:'Storage units',expr:'1 byte = 8 bits · 1 KB = 1,024 bytes (binary)',note:'A bit holds one binary digit (0 or 1). Check whether a transfer rate uses bits/sec or bytes/sec.'},
      {name:'Transfer time',expr:'time = (file size in bits) ÷ (speed in bits/sec)',note:'Convert MB or KB into bits (× 8) before dividing by Mbps or kbps.'}
    ],
    examples:[
      {q:'A file is 600 bytes. How many bits must be transferred?',steps:['Each byte contains 8 bits.','Multiply 600 bytes by 8 bits/byte to get 4,800 bits.'],ans:'4,800 bits'},
      {q:'Which loses its contents when a computer shuts down unexpectedly: RAM or SSD?',steps:['RAM is volatile working memory that needs constant electrical power to retain data.','An SSD is non-volatile storage, so saved files remain intact after power loss.'],ans:'RAM'}
    ]
  },
  {
    group:'operations',pillar:'verbal',skillId:'words',title:'Workplace communication and office procedures',
    concept:[
      'Match each workplace question to the exact record that proves it: when a client asks whether goods shipped, check the dispatch or delivery note with its date and reference number before replying.',
      'In office operations and business exams, separate internal controls (requisition, goods received note) from external billing (invoice, credit note, receipt) and route mail or visitors using clear escalation.'
    ],
    trap:'Do not approve an invoice solely from a purchase order—the invoice only shows what was billed, whereas the goods received note confirms what physically arrived in good condition.',
    formulas:[
      {name:'Purchasing records',expr:'requisition → order → delivery note → invoice → receipt',note:'Order requests goods; delivery note/GRN verifies physical receipt; invoice bills; receipt confirms payment.'},
      {name:'Communication rule',expr:'Verify fact → cite reference → state clear action',note:'Include date, reference ID, and next step so the recipient never has to follow up.'}
    ],
    examples:[
      {q:'A supplier sends an invoice for twelve boxes. Which record should the receiving clerk check before approving payment?',steps:['The invoice only states the quantity the supplier is billing for.','Compare it against the goods received note (GRN) to verify how many boxes physically arrived intact.'],ans:'The goods received note'},
      {q:'A customer overpaid an invoice by ₹500 due to returned items. Which document adjusts the amount owed?',steps:['An invoice increases what a buyer owes; a return or overcharge reduces it.','The seller issues a credit note to formally reduce the customer’s balance.'],ans:'Credit note'}
    ]
  },
  {
    group:'accounts',pillar:'quant',skillId:'math',title:'Accounting and financial statements',
    concept:[
      'Follow both sides of every transaction: under accrual accounting, a credit sale records revenue and accounts receivable today, and later cash collection swaps one asset (receivable) for another (cash).',
      'Always keep the balance sheet identity intact and distinguish capital expenditure (long-term assets) from revenue expenditure (day-to-day running costs) as well as markup (on cost) from margin (on selling price).'
    ],
    trap:'Collecting cash from a credit customer does NOT create new revenue or raise total assets—it converts an existing receivable into cash, leaving total assets unchanged.',
    formulas:[
      {name:'Accounting equation',expr:'Assets = Liabilities + Equity',note:'Every double-entry transaction changes at least two accounts so both sides stay equal.'},
      {name:'Gross profit & Margin vs. Markup',expr:'Gross Profit = Net Sales − COGS  |  Margin = Profit/Sales  |  Markup = Profit/Cost',note:'Operating expenses are deducted after gross profit to find operating profit.'}
    ],
    examples:[
      {q:'A business collects ₹3,600 on an invoice recorded last month. How do its assets change today?',steps:['Cash (an asset) increases by ₹3,600.','Accounts receivable (also an asset) decreases by ₹3,600, so total assets remain unchanged.'],ans:'Total assets stay the same.'},
      {q:'An item costs ₹80 and sells for ₹100. Compare its markup on cost and gross margin on sales.',steps:['Profit is ₹100 − ₹80 = ₹20. Markup on cost = 20 ÷ 80 = 25%.','Gross margin on sales = 20 ÷ 100 = 20%.'],ans:'25% markup; 20% margin'}
    ]
  },
  {
    group:'geography',pillar:'visual',skillId:'visual',title:'Map skills and physical geography',
    concept:[
      'Read the map legend, contour interval, and scale ratio first: contour lines join equal elevations (closely spaced lines mean steep slopes), while the scale converts paper centimetres into real ground kilometres.',
      'For time-zone and bearing questions, remember Earth rotates 360° in 24 hours (15° per hour, or 4 minutes per degree) and time moves ahead as you travel east.'
    ],
    trap:'Converting centimetres straight to kilometres without dividing by 100,000 (1 km = 1,000 m × 100 cm = 100,000 cm), or subtracting time instead of adding when moving eastward.',
    formulas:[
      {name:'Map scale',expr:'Ground distance = map distance × scale denominator',note:'At 1 : 25,000, 1 cm on paper = 25,000 cm = 250 m = 0.25 km on the ground.'},
      {name:'Gradient & Longitude time',expr:'Gradient = Vertical rise / Horizontal run  |  Time shift = Δlongitude × 4 min',note:'Match units before computing gradient; add time going East, subtract going West.'}
    ],
    examples:[
      {q:'Two points are 6 cm apart on a 1 : 25,000 map. How far apart are they on the ground?',steps:['Multiply 6 cm by the scale factor 25,000 to get 150,000 cm on the ground.','Divide by 100,000 cm/km to convert into kilometres: 150,000 ÷ 100,000 = 1.5 km.'],ans:'1.5 km'},
      {q:'When it is 12:00 noon at 0° GMT, what is the local time at 30°E?',steps:['Earth rotates 15° per hour, so 30° equals 30 ÷ 15 = 2 hours.','Because 30°E lies east of GMT, add 2 hours to get 14:00 (2:00 PM).'],ans:'14:00 (2:00 PM)'}
    ]
  }
];

export const prepChapters = lessons.map(lesson => {
  const group = lesson.group || lesson.pillar;
  const bank = (lesson.group ? trackQuestions : questions).filter(q => q.group === group);
  const levels = Object.fromEntries([1,2,3].map(t => [t,bank.slice((t-1)*5,t*5)]));
  return {...lesson,id:'prep-'+group,bank,levels,drills:levels[1],readTime:'3 min',
    subtitle:bank.length+' source questions with answer keys',noteTitle:'Practice method',
    keyIdea:lesson.concept[0].split('. ')[0]+'.'};
});

// Consecutive worlds in the same subject use disjoint blocks of 100.
export const worldSubjects = ['quant','logic','quant','quant','verbal','quant','quant','quant','quant','quant','verbal','verbal'];
export function examWorldQuestion(world,local) {
  const subject = worldSubjects[world];
  const chapter = prepChapters.find(ch => ch.pillar === subject);
  const offset = worldSubjects.slice(0,world).filter(s => s === subject).length * 100;
  return chapter?.bank[offset+local];
}
