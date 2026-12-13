import {questions} from './prep-questions.js';
import {trackQuestions} from './track-questions.js';

const lessons = [
  {
    pillar:'quant', title:'Quantitative exam practice', skillId:'math',
    concept:['When a question gives a total and a count, write both down before calculating an average. For an evenly spaced sequence, every pair of terms equally far from the ends has the same sum.'],
    formulas:[
      {name:'Successive percentage changes',expr:'final = initial × (1 + r₁) × (1 + r₂)',note:'Write each rate as a decimal. For a discount, use a negative rate. A second discount applies to the reduced price.'},
      {name:'Weighted mean',expr:'mean = Σ(value × count) / Σ(count)',note:'When groups have different sizes, use each group’s count as its weight.'},
      {name:'Share of a total',expr:'share (%) = 100 × part / total',note:'Use figures from the same period and in the same units. A chart labeled in thousands scales both numerator and denominator equally.'},
      {name:'Growth between periods',expr:'growth (%) = 100 × (new − old) / old',note:'Use the earlier period as the baseline. Percentage growth is undefined when the baseline is zero.'},
      {name:'Mean of an arithmetic sequence',expr:'Mean = (first + last) / 2',note:'Use the first and last included terms. Source: Aptitude For Placements, Averages-1.'},
      {name:'Factor pairs',expr:'a × b = N, so b = N / a',note:'Test positive divisors up to √N to enumerate each pair once. Source: Prepare General Aptitude, Numbers.'}
    ],
    examples:[{q:'Find the mean of the even integers strictly between 104 and 148.',steps:['The first included number is 106 and the last is 146.','Their midpoint is (106 + 146) / 2. Every symmetric pair has this midpoint.'],ans:'126'}]
  },
  {
    pillar:'logic', title:'Reasoning exam practice', skillId:'logic',
    concept:['Test whether a rule fits every transition in a series. For a family relationship, draw one link per statement and follow the links in the order asked.'],
    formulas:[{name:'Arithmetic progression',expr:'aₙ = a₁ + (n − 1)d',note:'Subtract each term from its successor to check for a constant difference.'},{name:'Geometric progression',expr:'aₙ = a₁ × rⁿ⁻¹',note:'For nonzero terms, divide successive terms to check the ratio. Source: CSE Aptitude Test Practice Hub, Logical Reasoning.'}],
    examples:[{q:'Continue the progression 1, 3, 9, 27.',steps:['Each term is three times the preceding term.','Multiply 27 by 3.'],ans:'81'}]
  },
  {
    pillar:'verbal', title:'Verbal exam practice', skillId:'words',
    concept:['Read the full sentence before looking at the options. Predict the intended meaning, then substitute each candidate and check that it preserves the meaning and grammar.'],
    formulas:[{name:'Synonym check',expr:'word → meaning in context → replacement',note:'A synonym must preserve the sense of the original sentence.'},{name:'Analogy check',expr:'A relates to B as C relates to D',note:'Describe the first relationship with a verb and test the second pair in the same direction.'}],
    examples:[{q:'A reviewer gave a candid account of the interview. What does candid mean here?',steps:['The adjective describes the way the reviewer spoke.','An honest, frank account preserves the intended meaning.'],ans:'Frank'}]
  },
  {
    group:'computing',pillar:'logic',skillId:'logic',title:'Computer fundamentals',
    concept:['Trace what happens to a document when you open, edit and save it. The processor runs instructions, RAM holds the working copy, and storage keeps the saved file when power is off.'],
    formulas:[{name:'Storage units',expr:'1 byte = 8 bits',note:'A bit holds one binary digit. Check whether a transfer rate is given in bits or bytes per second.'}],
    examples:[{q:'A file is 600 bytes. How many bits must be transferred?',steps:['Each byte contains eight bits.','Multiply 600 by 8.'],ans:'4,800 bits'}]
  },
  {
    group:'operations',pillar:'verbal',skillId:'words',title:'Workplace communication and office procedures',
    concept:['A customer asks whether an order shipped. Identify the record that establishes dispatch, check its date and reference number, then reply with the verified details. Different records answer different questions.'],
    formulas:[{name:'Purchasing records',expr:'order → delivery note → invoice → receipt',note:'The order requests goods, the delivery note lists goods sent, the invoice requests payment, and the receipt acknowledges payment.'}],
    examples:[{q:'A supplier sends an invoice for twelve boxes. Which record should the receiving clerk check before approving payment?',steps:['The invoice gives the quantity billed.','Compare it with the receiving record to confirm how many boxes actually arrived.'],ans:'The goods received note'}]
  },
  {
    group:'accounts',pillar:'quant',skillId:'math',title:'Accounting and financial statements',
    concept:['A sale on credit can increase profit before cash reaches the bank. Follow the transaction through receivables, then record the cash when the customer pays.'],
    formulas:[{name:'Accounting equation',expr:'Assets = liabilities + equity',note:'After a transaction, both sides of the balance sheet must still agree.'},{name:'Gross profit',expr:'Net sales − cost of goods sold',note:'Operating expenses are deducted later when calculating operating profit.'}],
    examples:[{q:'A business collects ₹3,600 on an invoice recorded last month. How do its assets change today?',steps:['Cash increases by ₹3,600.','Accounts receivable decreases by the same amount.'],ans:'Total assets stay the same.'}]
  },
  {
    group:'geography',pillar:'visual',skillId:'visual',title:'Map skills and physical geography',
    concept:['On a contour map each line joins points at one elevation. The contour interval tells you the vertical change between lines. The scale converts the spacing on paper into horizontal distance on the ground.'],
    formulas:[{name:'Map scale',expr:'Ground distance = map distance × scale denominator',note:'At 1 : 25,000, one centimetre on paper represents 25,000 centimetres on the ground.'},{name:'Gradient',expr:'Vertical change / horizontal distance',note:'Convert both measurements to the same unit before dividing.'}],
    examples:[{q:'Two points are 6 cm apart on a 1 : 25,000 map. How far apart are they on the ground?',steps:['Multiply 6 cm by 25,000 to get 150,000 cm.','Divide by 100,000 cm per kilometre.'],ans:'1.5 km'}]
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
