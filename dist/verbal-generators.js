// Original verbal practice. Every sentence, passage and word group here was written for this app.
import {BOYS, GIRLS, NAMES, cap, fmt, num} from './gen-tools.js';

const lines = text => text.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
// word | meaning | opposite | family. Words from one family never sit in the same question as rival options.
const ADJ = lines(`
abrasive|harsh|gentle|harsh
abstruse|obscure|simple|unclear
acerbic|bitter|sweet|harsh
affable|good-natured|unfriendly|kind
agile|quick-moving|clumsy|quick
aloof|distant|sociable|cold
ambiguous|unclear|definite|unclear
apathetic|uninterested|concerned|cold
arid|dry|wet|dry
articulate|well-spoken|tongue-tied|speech
authentic|real|counterfeit|true
banal|commonplace|original|dull
belligerent|warlike|peace-loving|anger
bleak|dismal|bright|sad
boisterous|noisy|quiet|noise
callous|unfeeling|compassionate|cold
capricious|changeable|constant|change
cogent|convincing|unconvincing|true
colossal|immense|tiny|size
complacent|self-satisfied|anxious|pride
congenial|pleasant|disagreeable|kind
conspicuous|noticeable|hidden|seen
cordial|warm-hearted|icy|kind
cryptic|puzzling|straightforward|unclear
cumbersome|unwieldy|manageable|size
defiant|rebellious|submissive|rebel
derelict|neglected|well-kept|ruin
devout|deeply religious|irreverent|faith
dogmatic|rigidly opinionated|open-minded|fixed
dormant|inactive|awake|sleep
drab|colourless|colourful|dull
dubious|doubtful|certain|doubt
durable|long-lasting|flimsy|strong
earnest|sincere|flippant|true
eccentric|odd|conventional|odd
elated|overjoyed|dejected|joy
evasive|avoiding direct answers|forthright|unclear
exorbitant|overpriced|reasonable|money
exquisite|extremely beautiful|unattractive|beauty
fallacious|based on error|logically sound|error
fastidious|fussy|easy-going|care
fervent|passionate|half-hearted|passion
fickle|inconstant|loyal|change
formidable|intimidating|unthreatening|fear
gallant|chivalrous|cowardly|brave
garrulous|talkative|reserved|speech
gaudy|tastelessly bright|tasteful|show
gregarious|fond of company|solitary|social
gullible|easily deceived|sceptical|trust
haphazard|unplanned|systematic|chance
haughty|proud|modest|pride
hazardous|dangerous|safe|danger
hesitant|undecided|decisive|doubt
illicit|unlawful|legal|law
impeccable|flawless|faulty|perfect
imperative|essential|optional|need
impromptu|unrehearsed|prepared|chance
incessant|non-stop|occasional|time
indifferent|unconcerned|enthusiastic|cold
inept|incompetent|capable|skill
ingenious|inventive|unimaginative|skill
insipid|tasteless|flavourful|dull
intricate|complicated|uncomplicated|complex
irate|furious|calm|anger
jovial|merry|sombre|joy
judicious|sensible|foolish|wise
laconic|using few words|long-winded|speech
lavish|sumptuous|sparse|money
lethargic|sluggish|energetic|slow
malleable|easily shaped|unbending|change
meticulous|very careful|careless|care
moribund|dying|flourishing|ruin
nebulous|hazy|well-defined|unclear
nocturnal|active at night|active by day|sleep
notorious|infamous|unknown|fame
oblique|indirect|direct|unclear
obsequious|over-eager to please|assertive|social
ominous|threatening|reassuring|fear
ornate|heavily decorated|plain|show
paltry|pitifully small|substantial|size
parched|very thirsty|soaked|dry
pensive|deep in thought|thoughtless|thought
pertinent|relevant|irrelevant|point
placid|untroubled|agitated|calm
plausible|likely to be true|far-fetched|true
potent|powerful|powerless|strong
pragmatic|practical|idealistic|wise
precarious|unstable|secure|danger
prolific|highly productive|unproductive|amount
prosaic|unpoetic|poetic|dull
punctual|on time|late|time
quaint|charmingly old-fashioned|up-to-date|old
rampant|uncontrolled|restrained|amount
redundant|no longer needed|necessary|need
resilient|quick to recover|easily broken|strong
reticent|unwilling to speak|outspoken|speech
rudimentary|basic|sophisticated|basic
rustic|of the countryside|urban|place
scrupulous|honest and careful|dishonest|true
shrill|high-pitched|deep-toned|noise
sluggish|slow-moving|brisk|slow
solemn|grave|light-hearted|sad
spurious|not genuine|bona fide|error
stagnant|motionless|flowing|slow
steadfast|unwavering|wavering|fixed
strenuous|requiring great effort|effortless|effort
sullen|gloomy and silent|sunny|sad
superficial|shallow|profound|depth
tacit|unspoken|stated aloud|speech
tangible|touchable|abstract|real
terse|curt|wordy|speech
thrifty|careful with money|wasteful|money
timid|shy|self-assured|fear
transient|passing|everlasting|time
turbulent|stormy|tranquil|calm
ubiquitous|found everywhere|scarce|amount
uncouth|bad-mannered|refined|social
versatile|many-sided|limited|skill
viable|workable|impracticable|real
vigilant|watchful|inattentive|care
volatile|unpredictable|steady|change
voracious|greedy|abstemious|amount`);
const VERB = lines(`
abolish|do away with|establish|end
accelerate|speed up|slow down|speed
accumulate|gather|scatter|gather
admonish|scold|commend|blame
alleviate|relieve|worsen|ease
amend|revise|leave unchanged|alter
antagonise|make hostile|win over|anger
applaud|clap for|jeer at|praise
augment|add to|take away from|grow
baffle|bewilder|enlighten|confuse
banish|exile|welcome|send
bolster|support|undermine|help
chastise|punish|reward|blame
clarify|make clear|obscure|explain
coax|persuade gently|deter|urge
collaborate|work together|work alone|join
compel|drive|dissuade|urge
concede|admit|dispute|yield
consolidate|combine|break up|join
curtail|cut short|prolong|shrink
decline|refuse|consent|refuse
degrade|humiliate|dignify|insult
deplete|use up|replenish|shrink
detest|loathe|adore|hate
deteriorate|become worse|improve|worsen
dilute|water down|concentrate|weaken
disclose|make known|withhold|tell
dwindle|shrink away|swell|shrink
elevate|raise|lower|raise
emulate|imitate|differ from|copy
endorse|approve|disapprove|agree
eradicate|wipe out|introduce|end
exaggerate|overstate|understate|tell
expedite|hurry along|hinder|speed
flourish|thrive|wither|grow
forgo|do without|insist on|yield
hamper|obstruct|assist|block
ignite|set alight|extinguish|fire
impede|get in the way of|facilitate|block
implore|beg|command|urge
initiate|set going|conclude|start
instigate|provoke|prevent|start
invigorate|energise|exhaust|energy
jettison|throw away|retain|send
kindle|spark|smother|fire
lament|mourn|rejoice|sad
magnify|enlarge|diminish|grow
meander|wander|go straight|move
nurture|care for|neglect|help
oblige|do a favour for|inconvenience|help
overlook|fail to notice|spot|see
pacify|soothe|enrage|calm
perplex|puzzle|make plain to|confuse
persevere|keep trying|quit|persist
ponder|think over|ignore|think
procure|obtain|give away|get
prohibit|forbid|permit|refuse
ransack|search violently|tidy|search
ratify|approve formally|veto|agree
refute|prove wrong|confirm|deny
relinquish|let go of|hold on to|yield
renounce|formally give up|claim|yield
rescind|cancel|enact|end
retaliate|strike back|forgive|fight
revere|deeply respect|scorn|praise
scrutinise|examine closely|glance at|see
segregate|keep apart|integrate|split
squander|waste|save|spend
subside|die down|intensify|calm
succumb|give way|resist|yield
suppress|hold back|release|hide
tarnish|stain|polish|spoil
thwart|frustrate|enable|block
unveil|uncover|cover up|show
vacate|move out of|occupy|move
vindicate|clear of blame|convict|free
waive|choose not to enforce|enforce|yield`);
const NOUN = lines(`
abundance|plentiful supply|shortage|amount
acclaim|public praise|criticism|praise
adversary|opponent|ally|enemy
altruism|selflessness|selfishness|kind
animosity|ill will|goodwill|hate
anomaly|irregularity|norm|odd
apprehension|unease|confidence|fear
brevity|shortness|lengthiness|length
candour|openness|secrecy|true
catastrophe|disaster|blessing|harm
clemency|mercy|harshness|kind
composure|self-control|panic|calm
consensus|general agreement|disagreement|agree
decorum|proper behaviour|impropriety|manners
despair|hopelessness|hope|sad
dexterity|nimble-fingered skill|clumsiness|skill
discord|strife|harmony|fight
diversity|variety|uniformity|range
enmity|hatred|friendship|hate
fallacy|mistaken belief|truth|error
fatigue|tiredness|vigour|energy
hindrance|obstacle|aid|block
humility|modesty|arrogance|pride
integrity|honesty|corruption|true
lethargy|lack of energy|liveliness|energy
malice|wish to do harm|benevolence|hate
notoriety|bad reputation|good name|fame
opulence|great wealth|poverty|money
predecessor|one who came before|successor|order
prelude|introduction|epilogue|start
prudence|good judgement|recklessness|wise
remorse|deep regret|shamelessness|sad
scarcity|lack|plenty|amount
serenity|peacefulness|turmoil|calm
turmoil|great confusion|orderliness|confuse
valour|bravery|cowardice|brave
zenith|highest point|lowest point|top`);
const SETS = [['adj', ADJ], ['verb', VERB], ['noun', NOUN]];
const pickSet = t => { const r = t.rand(); return SETS[r < .52 ? 0 : r < .84 ? 1 : 2][1]; };
const apart = (t, list, used, n) => { const out = []; for (const x of t.shuffle(list)) if (![...used, ...out].some(y => y[3] === x[3] || y[1] === x[1] || y[2] === x[2])) { out.push(x); if (out.length === n) break; } return out; };

const CONFUSED = lines(`
affect|effect|The late nights began to ___ her marks.|“Affect” is the verb here; “effect” is usually the noun.
effect|affect|The new timetable had a good ___ on attendance.|After “a good” a noun is needed: “effect”.
its|it’s|The company moved ___ office last month.|“Its” shows ownership; “it’s” means “it is”.
it’s|its|I think ___ going to rain before noon.|“It’s” is short for “it is”.
their|there|The players left ___ kit in the bus.|“Their” shows who owns the kit.
there|their|Is ___ a chemist near the station?|“There” introduces something that exists.
principal|principle|The ___ reason for the delay was fog.|“Principal” means main; a “principle” is a rule or belief.
principle|principal|She refused the gift as a matter of ___.|A “principle” is a rule you live by.
stationery|stationary|Order more ___ for the exam hall: pens, paper and files.|“Stationery” is writing material; “stationary” means not moving.
stationary|stationery|The bus hit a ___ car at the signal.|“Stationary” means not moving.
advice|advise|My aunt gave me sound ___ about savings.|“Advice” is the noun; “advise” is the verb.
advise|advice|Doctors ___ patients to walk every day.|“Advise” is the verb.
lose|loose|Try not to ___ your entry ticket.|“Lose” means misplace; “loose” means not tight.
loose|lose|One screw on the shelf is ___.|“Loose” means not tight.
fewer|less|There are ___ buses on Sundays.|Use “fewer” with things you can count.
less|fewer|This tap uses ___ water than the old one.|Use “less” with things you cannot count.
complement|compliment|The mint chutney is a perfect ___ to the kebabs.|A “complement” completes something; a “compliment” is praise.
compliment|complement|He blushed at the ___ about his singing.|A “compliment” is praise.
accept|except|We cannot ___ cheques at this counter.|“Accept” means take; “except” means leaving out.
except|accept|Everyone came ___ Rohan.|“Except” means leaving out.
than|then|This route is shorter ___ the other one.|Comparisons use “than”.
then|than|Heat the oil, and ___ add the seeds.|“Then” shows what happens next.
desert|dessert|Camels cross the ___ with little water.|A “desert” is dry land; a “dessert” is a sweet dish.
dessert|desert|We shared a mango ___ after dinner.|A “dessert” is a sweet dish.
quiet|quite|Keep ___ while the baby sleeps.|“Quiet” means silent; “quite” means fairly.
quite|quiet|The second paper was ___ easy.|“Quite” means fairly.
altogether|all together|The bill came to ₹940 ___.|“Altogether” means in total.
beside|besides|She sat ___ her grandfather.|“Beside” means next to; “besides” means in addition to.
besides|beside|___ maths, he enjoys history.|“Besides” means in addition to.
site|cite|The building ___ is closed to visitors.|A “site” is a place; to “cite” is to quote.
cite|site|Always ___ the source of your figures.|To “cite” is to name a source.
council|counsel|The town ___ voted for a new park.|A “council” is a group; “counsel” is advice.
eminent|imminent|An ___ surgeon opened the new wing.|“Eminent” means respected; “imminent” means about to happen.
imminent|eminent|Dark clouds showed that a storm was ___.|“Imminent” means about to happen.
elicit|illicit|The teacher asked questions to ___ ideas.|To “elicit” is to draw out; “illicit” means unlawful.
illusion|allusion|The wet road was only an optical ___.|An “illusion” deceives the eye; an “allusion” is an indirect mention.
allusion|illusion|The speech made an ___ to an old folk tale.|An “allusion” is an indirect mention.
passed|past|The parade ___ our school at ten.|“Passed” is the verb.
past|passed|Walk ___ the bakery and turn left.|“Past” shows movement beyond a point.
whose|who’s|___ umbrella is this?|“Whose” asks about ownership.
who’s|whose|___ coming to the rehearsal tonight?|“Who’s” is short for “who is”.
farther|further|The well is ___ from the house than the pump.|“Farther” is about physical distance.
historic|historical|The signing of the treaty was a ___ moment.|“Historic” means important in history.
economical|economic|A small car is more ___ to run.|“Economical” means not wasteful.
economic|economical|The minister spoke about ___ growth.|“Economic” means to do with the economy.
principled|principal|He is a ___ leader who never lies to voters.|“Principled” means having strong moral rules.
ensure|insure|Double-check the lock to ___ it is shut.|“Ensure” means make certain.
insure|ensure|You must ___ the scooter before you ride it.|“Insure” means buy cover against loss.
lie|lay|You look pale; go and ___ down.|“Lie” needs no object; you “lay” something down.
lay|lie|Please ___ the plates on the table.|You “lay” an object down.
rise|raise|Prices usually ___ before the festival.|“Rise” needs no object.
raise|rise|If you know the answer, ___ your hand.|You “raise” something.
practice|practise|Daily ___ made her a better swimmer.|“Practice” is the noun in British and Indian English.`);
const IDIOMS = lines(`
a blessing in disguise|something good that first seemed bad
a drop in the ocean|a tiny part of what is needed
a feather in one’s cap|an achievement to be proud of
a hard nut to crack|a difficult problem or person
a storm in a teacup|great fuss over a small matter
a white elephant|a costly possession of little use
add fuel to the fire|make a bad situation worse
at the eleventh hour|at the last possible moment
back to square one|back to the beginning with no progress
bark up the wrong tree|follow a mistaken line of thought
be on cloud nine|be extremely happy
beat about the bush|avoid coming to the point
bite off more than one can chew|take on more than one can manage
break the ice|ease the tension when people first meet
burn bridges|end ties so that going back is impossible
burn the midnight oil|study or work late into the night
by the skin of one’s teeth|only just
call it a day|stop working for now
cost an arm and a leg|be very expensive
cry over spilt milk|regret what cannot be undone
cut corners|do something cheaply or carelessly
face the music|accept the unpleasant results of one’s actions
get cold feet|lose courage at the last minute
give the cold shoulder|deliberately ignore someone
hit the nail on the head|describe exactly what is right
in a nutshell|in very few words
in hot water|in trouble
keep an eye on|watch carefully
kill two birds with one stone|achieve two aims with a single action
leave no stone unturned|try every possible way
let the cat out of the bag|reveal a secret by mistake
make a mountain out of a molehill|exaggerate a small problem
miss the boat|be too late for an opportunity
once in a blue moon|very rarely
play it by ear|decide as things happen
pull someone’s leg|tease someone in fun
put all one’s eggs in one basket|risk everything on a single plan
read between the lines|find a meaning that is not stated
ring a bell|sound familiar
sit on the fence|refuse to take sides
steal the show|win the most attention
take the bull by the horns|deal with a difficulty directly
the ball is in your court|it is your turn to act
the tip of the iceberg|a small visible part of a larger problem
throw in the towel|admit defeat
turn a blind eye|pretend not to notice
turn over a new leaf|begin to behave better
under the weather|slightly ill`);

/* Grammar rules. Each builds a correct sentence, one wrong form and the reason. */
const HEAD = ['box','list','bunch','set','pile','packet','row','collection'], ITEMS = ['old coins','blue tiles','ripe bananas','exam papers','spare keys','wooden chairs','library cards','school badges','paper lamps','garden tools'];
const STATE = [['is','are','on the shelf'],['was','were','in the hall'],['has','have','been checked'],['belongs','belong','to the museum'],['needs','need','to be counted'],['looks','look','very old']];
const JOBS = ['clerk','engineer','nurse','driver','teacher','guard','painter','pilot','farmer','editor'], GROUPS = ['players','students','visitors','workers','members','children','singers','guests'];
const MASS = [['furniture','furnitures'],['luggage','luggages'],['information','informations'],['equipment','equipments'],['homework','homeworks'],['advice','advices'],['machinery','machineries'],['scenery','sceneries'],['news','newses'],['traffic','traffics']];
const AN = [['hour','a'],['honest answer','a'],['umbrella','a'],['MBA graduate','a'],['heir','a'],['egg','a'],['university','an'],['European city','an'],['one-day match','an'],['useful tool','an'],['uniform','an'],['X-ray','a'],['SMS','a'],['unit test','an'],['honour','a']];
const VERBS3 = [['go','went','gone'],['write','wrote','written'],['see','saw','seen'],['take','took','taken'],['eat','ate','eaten'],['begin','began','begun'],['break','broke','broken'],['choose','chose','chosen'],['speak','spoke','spoken'],['give','gave','given'],['drive','drove','driven'],['steal','stole','stolen']];
const OBJ = {go:'to the market', write:'a letter', see:'that film', take:'the last bus', eat:'lunch', begin:'the project', break:'the record', choose:'a team', speak:'to the manager', give:'a speech', drive:'to Pune', steal:'the show'};
const RULES = [
  t => { const h = t.pick(HEAD), i = t.pick(ITEMS), [s, p, r] = t.pick(STATE); return [['The ' + h + ' of ' + i, s, r], p, `The subject is “${h}”, which is singular, so the verb is “${s}”. Ignore “${i}”.`, 'Subject and verb']; },
  t => { const j = t.pick(GROUPS), [s, p, r] = t.pick([['has','have','a locker'],['was','were','given a badge'],['is','are','ready to start'],['wants','want','to win'],['needs','need','a ticket']]), w = t.pick(['Each of the ','Every one of the ','Neither of the two ','One of the ']); return [[w + j, s, r], p, `“${w.trim().split(' ')[0]}” is singular, so use “${s}”.`, 'Subject and verb']; },
  t => { const [a, b] = t.some(JOBS, 2), [s, p, r] = t.pick([['is','are','at fault'],['was','were','on duty'],['has','have','the key'],['knows','know','the code']]), pl = t.rand() < .5; return [[`Neither the ${a} nor the ${b}${pl ? 's' : ''}`, pl ? p : s, r], pl ? s : p, `With “neither … nor”, the verb agrees with the nearer subject, “${b}${pl ? 's' : ''}”.`, 'Subject and verb']; },
  t => { const [m, bad] = t.pick(MASS), n = t.pick(GROUPS); const [a, b] = t.pick([['All the', 'was moved on Monday'],['The', 'has surprised the ' + n],['Most of the', 'was useful to the ' + n]]); return [[a, m, b], bad, `“${cap(m)}” cannot be counted, so it has no plural form.`, 'Nouns']; },
  t => { const [w, bad] = t.pick(AN), good = bad === 'a' ? 'an' : 'a', n = t.pick(NAMES), v = t.pick(['It took ' + n, n + ' was waiting for', n + ' asked about', n + ' mentioned']); return [[v, good, w], bad, `Choose by sound: “${w}” begins with ${good === 'an' ? 'a vowel' : 'a consonant'} sound, so it takes “${good}”.`, 'Articles']; },
  t => { const [b, p, pp] = t.pick(VERBS3), n = t.pick(NAMES), k = t.pick(['has already','has never','had just','has finally']); return [[`${n} ${k}`, pp, OBJ[b]], p, `After “has” or “had” use the past participle: “${pp}”.`, 'Verb forms']; },
  t => { const [b, p, pp] = t.pick(VERBS3), n = t.pick(NAMES), k = t.pick(['last week','yesterday','two days ago','in 2019','last Sunday']); return [[n, p, OBJ[b] + ' ' + k], 'has ' + pp, `“${cap(k)}” is a finished time, so use the simple past “${p}”.`, 'Tenses']; },
  t => { const n = t.pick(NAMES), y = t.int(2, 20), s = t.rand() < .5, u = t.pick(['days','weeks','months','years']); const d = t.pick(['Monday','last March','2015','the monsoon','childhood']), a = t.pick(['has lived here','has worked at the bank','has studied French','has known the family']); return [[`${n} ${a}`, s ? 'since' : 'for', s ? d : `${y} ${u}`], s ? 'for' : 'since', s ? `Use “since” with a starting point (${d}).` : `Use “for” with a length of time (${y} ${u}).`, 'Tenses']; },
  t => { const [a, b] = t.pick([['taller','more taller'],['faster','more faster'],['cheaper','more cheaper'],['easier','more easier'],['better','more better'],['heavier','more heavier'],['brighter','more brighter']]), [x, y] = t.pick([['This route is much','than the old one'],['The second plan is','than the first'],['Your answer is','than mine'],['The new model is','than last year’s']]); if (/route/.test(x) && /tall|heav|bright/.test(a)) return null; return [[x, a, y], b, `“${cap(a)}” is already comparative, so “more” is not needed.`, 'Comparison']; },
  t => { const n = t.pick(NAMES), [a, bad] = t.pick([['me','I'],['him','he'],['her','she'],['them','they'],['us','we']]), v = t.pick([`The prize was shared between ${n} and`,`The manager thanked ${n} and`,`This secret is only for ${n} and`,`The guide waited for ${n} and`]); return [[v, a, t.pick(['at the end','after the event','this morning','before lunch'])], bad, `The pronoun is an object here, so use “${a}”, not “${bad}”.`, 'Pronouns']; },
  t => { const v = t.pick(VERBS3), n = t.pick(NAMES), c = t.pick(['had more time','were in charge','knew the way','lived nearby','had the money']); return [[`If ${n} ${c}, we`, 'would ' + v[0], OBJ[v[0]] + ' together'], 'will ' + v[0], `An imaginary “if” clause in the past form takes “would”: “would ${v[0]}”.`, 'Conditionals']; },
  t => { const n = t.pick(NAMES), [g, w] = t.pick([['swimming','to swim'],['reading','to read'],['cooking','to cook'],['running','to run'],['painting','to paint'],['singing','to sing'],['travelling','to travel']]), v = t.pick(['enjoys','avoids','is fond of','gave up','is good at','looks forward to']); return [[`${n} ${v}`, g, t.pick(['in the evenings','with friends','on holidays','before breakfast'])], w, `“${cap(v)}” is followed by the -ing form: “${g}”.`, 'Gerunds']; },
  t => { const j = t.pick(GROUPS), m = t.rand() < .5, [x, y] = m ? ['many', 'much'] : ['much', 'many'], nn = m ? j : t.pick(['water','rice','money','sugar','noise','time','patience']); return [['There was not enough space because', m ? `too ${x}` : `too ${x}`, m ? `${nn} came` : `${nn} had been used`], `too ${y}`, m ? `“${cap(nn)}” can be counted, so use “many”.` : `“${cap(nn)}” cannot be counted, so use “much”.`, 'Quantifiers']; },
  t => { const n = t.pick(NAMES), l = t.some(['swim','paint','cook','sing','dance','ride','write','draw'], 3), ing = {swim:'swimming',paint:'painting',cook:'cooking',sing:'singing',dance:'dancing',ride:'riding',write:'writing',draw:'drawing'}; return [[`${n} likes ${ing[l[0]]}, ${ing[l[1]]} and`, ing[l[2]], t.pick(['at weekends','after school','in the holidays'])], 'to ' + l[2], `Items in a list keep the same form: ${ing[l[0]]}, ${ing[l[1]]} and ${ing[l[2]]}.`, 'Parallel structure']; }
];
const build = t => { let r = null; for (let i = 0; i < 20 && !r; i++) r = t.pick(RULES)(t); return r; };

const SVO = [['the cook','make','made','made','the soup'],['the guard','lock','locked','locked','the gate'],['the class','plant','planted','planted','ten trees'],['a dog','chase','chased','chased','the thief'],['the engineer','repair','repaired','repaired','the bridge'],['the judge','announce','announced','announced','the result'],['my uncle','build','built','built','this house'],['the editor','check','checked','checked','every page'],['the team','win','won','won','the final'],['the farmer','sell','sold','sold','the crop'],['a storm','damage','damaged','damaged','the roof'],['the tailor','stitch','stitched','stitched','the uniforms'],['the bank','approve','approved','approved','the loan'],['the scientist','test','tested','tested','the samples'],['the company','launch','launched','launched','a new phone'],['the pilot','land','landed','landed','the plane'],['the children','decorate','decorated','decorated','the stage'],['the doctor','examine','examined','examined','the patients'],['a volunteer','teach','taught','taught','the evening class'],['the mechanic','clean','cleaned','cleaned','the engine']];
const many = s => /ten trees|uniforms|samples|patients/.test(s), pluralS = s => /children/.test(s);
const third = v => /(ch|sh|s|x)$/.test(v) ? v + 'es' : v + 's';
const TENSE = [
  ['present simple', (s, v) => pluralS(s) ? v[0] : third(v[0]), p => p ? 'are' : 'is'],
  ['past simple', (s, v) => v[1], p => p ? 'were' : 'was'],
  ['future', (s, v) => 'will ' + v[0], () => 'will be'],
  ['present perfect', (s, v) => (pluralS(s) ? 'have ' : 'has ') + v[2], p => p ? 'have been' : 'has been'],
  ['past perfect', (s, v) => 'had ' + v[2], () => 'had been'],
  ['modal', (s, v) => 'must ' + v[0], () => 'must be'],
  ['past continuous', (s, v) => (pluralS(s) ? 'were ' : 'was ') + ingOf(v[0]), p => p ? 'were being' : 'was being']
];
const ingOf = v => ({make:'making',win:'winning',chase:'chasing',damage:'damaging',decorate:'decorating',announce:'announcing',approve:'approving',examine:'examining'}[v] || v + 'ing');
const REPORT = lines(`
I am busy|was busy
I will call you|would call me
I have finished the work|had finished the work
I can swim across the lake|could swim across the lake
I need a new bag|needed a new bag
I am learning the guitar|was learning the guitar
I must leave early|had to leave early
I may be late|might be late
I like this song|liked that song
I have lost my keys|had lost {p} keys
I will come tomorrow|would come the next day
I am leaving today|was leaving that day`);

/* Five sentences whose order is fixed by names, pronouns and time words. */
const STORIES = lines(`
Meena found an old radio in her grandfather’s cupboard.|It was covered in dust and made no sound at all.|She carried it to a repair shop near the bus stand.|The mechanic there replaced one tiny wire and switched it on.|That evening the whole family listened to a cricket match on it.
A small bakery opened on our street last winter.|At first, only a few neighbours bought its bread.|One of them posted a photo of its cinnamon rolls online.|Within a week, that photo had brought long queues.|To cope with those queues, the owner hired two more bakers.
Most deserts are cold at night.|This is because dry air cannot hold heat for long.|Without that heat, the sand cools soon after sunset.|Animals there have adapted to such sharp changes.|Some of them, for example, stay in burrows until the weather is mild.
The village had only one well.|When it dried up in May, people walked two miles for water.|Tired of these walks, a group of students drew up a plan.|Their plan was to collect rain from every school roof.|By the next summer, the stored rain had filled three large tanks.
Rafiq wanted to run a marathon.|He began by jogging just ten minutes a day.|After a month, those ten minutes felt easy.|So he added five more minutes every week.|A year later, he crossed the finish line with a smile.
Paper was once made mostly from rags.|As books became popular, rags grew scarce.|This shortage pushed inventors to look for another material.|They eventually found that wood pulp worked well.|Today, nearly all paper begins as that same pulp.
Our science teacher brought a glass jar to class.|Inside it was a single green caterpillar.|We fed it fresh leaves every morning.|After two weeks, it stopped eating and spun a cocoon.|From that cocoon, a yellow butterfly finally emerged.
The museum bought a painting for a small price.|Nobody knew who had painted it.|While cleaning it, an expert noticed faint letters in a corner.|Those letters turned out to be the signature of a famous artist.|The museum has since moved the work to its main hall.
Bees visit flowers to collect nectar.|As they do so, pollen sticks to their legs.|They carry this pollen to the next flower.|There, some of it rubs off and helps seeds to form.|Without these visits, many fruits would never grow.
Anil missed the last train home.|With no other choice, he decided to wait at the station.|There he met a retired teacher who was also stranded.|The two of them talked about books until sunrise.|They have exchanged letters ever since that night.
The company asked its staff to test a four-day week.|During the trial, meetings were cut to half an hour.|These shorter meetings left more time for real work.|As a result, output did not fall at all.|Pleased with this outcome, the directors made the change permanent.
A lighthouse once stood on that rock.|Its lamp had to be lit by hand each evening.|The keeper who lit it lived there alone.|When electricity arrived, his job was no longer needed.|He then turned the empty tower into a small library.
Kavya planted a mango seed behind her house.|For three months, nothing seemed to happen.|Then one morning, a thin red shoot appeared.|She built a fence around it to keep goats away.|That shoot is now a tree taller than the roof.
The first bicycles had no pedals.|Riders pushed them along with their feet.|In the next designs, pedals were fixed to the front wheel.|These were faster but very hard to balance.|Only when a chain drove the back wheel did cycling become easy.
A power cut stopped the school play halfway.|The audience sat in complete darkness.|Then a parent switched on the torch in her phone.|One by one, others did the same.|By the light of those phones, the actors finished the show.
Honey can last for many years.|One reason is that it contains very little water.|Germs need water to grow, so they cannot survive in it.|It is also slightly acidic, which stops them further.|For both these reasons, a sealed jar rarely spoils.
The city closed one busy road to cars on Sundays.|Shopkeepers there feared they would lose customers.|Instead, families came to walk and cycle on it.|Many of these families stopped to eat and shop.|The same shopkeepers now want the road closed on Saturdays too.
Tara’s first speech went badly.|She forgot her lines and left the stage in tears.|Her coach told her to practise in front of a mirror.|She followed this advice for a month.|At the next contest, she spoke without a single note.
Glaciers begin as ordinary snow.|Year after year, new snow falls on top of the old.|Its weight presses the lower layers into ice.|Once this ice is thick enough, it starts to slide downhill.|As it slides, it carves valleys out of solid rock.
Our library used to charge fines for late books.|Many readers stopped coming because of them.|Last year, the librarian removed these fines completely.|To everyone’s surprise, more books came back on time.|Several of the lost readers have also returned.`);
const order5 = p => p.map(i => 'PQRST'[i]).join('');

/* Passages with changing facts, so the reader has to read them each time. */
const PASSAGES = [
  t => { const p = t.pick(['Navgaon','Rampur','Silvassa Road','Hillview','Lakshmipur','Greenfield']), a = 10 * t.int(12, 40), u = t.pick([20,25,40,50]), b = a * (100 + u) / 100, h = t.int(7, 9), w = t.pick([['a children’s corner','parents'],['free internet desks','job seekers'],['a quiet study room','exam students'],['a daily newspaper table','retired residents']]);
    return {text:`Until last year, the public library in ${p} closed at ${h - 2} in the evening, and only about ${a} people used it each day. The new librarian extended the hours to ${h} p.m. and opened ${w[0]}. She did not buy a single new book in that time.\n\nDaily visits have since climbed to about ${b}. The librarian says the late hours helped, but she gives more credit to ${w[1]}, who now make up most of the evening crowd. The council, which had been thinking of shutting the building, has dropped the idea.`,
      ask:[['What was the percentage rise in daily visits?', u + '%', [u + 10 + '%', b - a + '%', u - 10 + '%'], `Visits rose from ${a} to ${b}, a rise of ${b - a}. ${b - a} ÷ ${a} = ${u}%.`], ['According to the librarian, what helped the most?', cap(w[1]) + ' coming in the evening', ['A large order of new books','A grant from the council','Closing the library earlier'], `The passage says she “gives more credit to ${w[1]}”. No new books were bought.`], ['What can be inferred about the council?', 'It now sees the library as worth keeping', ['It paid for new books','It asked for shorter hours','It plans to move the library'], 'It had considered closing the building but “has dropped the idea” after visits rose.'], ['Which change did the librarian NOT make?', 'She bought new books', ['She extended the opening hours',`She opened ${w[0]}`,'She kept the library open in the evening'], 'The passage states that she “did not buy a single new book”.']]}; },
  t => { const c = t.pick(['tea','coffee','millet','turmeric','vanilla']), r = t.pick(['hill farmers','a farmers’ cooperative','twelve families','a women’s group']), y = t.int(3, 6), l = t.pick([10,15,20]), g = t.pick([25,30,40]);
    return {text:`When ${r} stopped using chemical fertiliser on their ${c} plots, the first harvest shrank by ${l}%. Neighbours called the move foolish. The growers kept going, partly because they had saved the money they used to spend on chemicals.\n\nBy year ${y}, the soil held water better and the harvest had returned to its old size. More important, buyers were paying ${g}% extra for the crop. The neighbours who had laughed are now asking for advice, although the growers warn them that the early years are hard.`,
      ask:[['Why were the growers able to continue after the first harvest?', 'They were saving money on chemicals', ['Their harvest grew at once','Their neighbours lent them money','Buyers paid extra from the first year'], 'The passage says they kept going “partly because they had saved the money they used to spend on chemicals”.'], ['What is the main idea of the passage?', 'A costly change can pay off for those who are patient', ['Chemical fertiliser always ruins soil','Neighbours should not give opinions',`Growing ${c} is easier than other crops`], 'The harvest fell first, then recovered and sold for more. The lesson is about patience.'], ['Which word best describes the neighbours’ attitude over time?', 'Mocking at first, then curious', ['Helpful throughout','Curious at first, then angry','Indifferent throughout'], 'They “called the move foolish”, and later were “asking for advice”.'], [`If the crop used to sell for ₹100 a kilo, what do buyers pay by year ${y}?`, `₹${100 + g}`, [`₹${100 + l}`,`₹${100 - l}`,`₹${100 + g + l}`], `Buyers pay ${g}% extra: ₹100 + ₹${g} = ₹${100 + g}.`]]}; },
  t => { const n = t.pick(NAMES), a = t.pick(['chess','the violin','swimming','coding','pottery']), m = t.int(4, 9), k = t.pick([15,20,25,30]);
    return {text:`${n} used to practise ${a} for three hours every Sunday and forget much of it by the next weekend. A coach suggested ${k} minutes a day instead. The weekly total was actually lower than before, and ${n} doubted that it would help.\n\nAfter ${m} weeks the difference was obvious. The coach explained that each short session makes the brain recall the last one, and it is this act of recalling, not the number of hours, that makes a skill stick.`,
      ask:[['What does the coach believe makes a skill last?', 'Recalling it again and again', ['Practising for longer at one time','Resting for a full week','Watching experts'], 'The last sentence says recalling, “not the number of hours”, makes a skill stick.'], ['How much time did the new plan take each week?', `${k * 7} minutes`, [`${k * 5} minutes`,`${k * 7 + 60} minutes`,'180 minutes'], `${k} minutes × 7 days = ${k * 7} minutes, against 180 minutes on Sundays.`], ['Which statement does the passage support?', 'Shorter, regular practice can beat one long session', ['More hours always bring better results','Sunday is the worst day to practise','Coaches should set longer sessions'], 'The total time fell, yet the results improved.'], ['Why did the old method work badly?', 'Much was forgotten between sessions', ['The sessions were too short','There was no coach on Sundays','The skill was too easy'], `${n} would “forget much of it by the next weekend”.`]]}; },
  t => { const c = t.pick(['Port Avila','Marlow','Suryapur','Eastbay','Kotagiri']), b = t.pick([30,40,50,60]), d = t.pick([10,12,15,18]);
    return {text:`${c} gave its residents free bus rides for a year. Officials expected people to leave their cars at home. Bus use did jump by ${b}%, but traffic fell by only ${d === 10 ? 'two' : 'three'}%.\n\nA survey showed why. Most of the new passengers had walked or cycled before. Car owners said that price had never been their problem: they wanted buses that came more often. The city has now brought back a small fare and is using the money to run a bus every ${d} minutes.`,
      ask:[['Who made up most of the new bus passengers?', 'People who used to walk or cycle', ['People who used to drive','Tourists','People who had moved to the city'], 'The survey says most new passengers “had walked or cycled before”.'], ['What did car owners want?', 'More frequent buses', ['Free tickets','Wider roads','Cheaper fuel'], 'They “wanted buses that came more often”.'], ['Why did the city bring back a fare?', 'To pay for more frequent buses', ['To reduce the number of passengers','To punish car owners','To build new roads'], `The money is used “to run a bus every ${d} minutes”.`], ['What is the best title for the passage?', 'When Free Is Not Enough', ['The End of the Car','How to Build a Bus','Why Walking Is Healthy'], 'Free rides did not solve the traffic problem, because frequency mattered more than price.']]}; },
  t => { const s = t.pick(['a glue','a dye','a plastic','a paint']), p = t.pick(['Dr Iyer','Dr Fernandes','Dr Bose','Dr Khan']), y = t.int(3, 8), u = t.pick(['a removable label','a medical patch','a bookmark that never slips','a wall hook']);
    return {text:`${p} was trying to make ${s} stronger than any on sale. The first result was so weak that a child could peel it off. Most of the team wanted to throw the sample away.\n\n${p} kept it in a drawer instead, with a note that read: “Useless for now.” ${cap(['','','','three','four','five','six','seven','eight'][y])} years later, a colleague needed something that would hold lightly and leave no mark. The failed sample became ${u}, which today earns more than the strong version ever did.`,
      ask:[['What does the note “Useless for now” suggest about the scientist?', 'An open mind about future uses', ['Anger at the team','A wish to stop working','Certainty that the sample had no value'], '“For now” leaves room for a later use.'], ['Why was the sample valuable to the colleague?', 'It held lightly and left no mark', ['It was stronger than others','It was cheap to throw away','It changed colour'], 'The colleague needed exactly those two qualities.'], ['What lesson does the passage teach?', 'A failure for one purpose may suit another', ['Strong products always sell best','Teams should always agree','Old samples should be thrown away'], 'The weak sample failed its first aim but succeeded in another.'], [`How long did the sample wait before it was used?`, `${y} years`, [`${y + 1} years`,`${y - 1} years`,`${y + 2} years`], 'The second paragraph gives the time.']]}; },
  t => { const an = t.pick(['otters','vultures','sparrows','hornbills','frogs']), r = t.pick(['the river valley','the northern forest','the old wetlands','the coastal marshes']), q = t.pick(['a third','half','a quarter']), y = t.int(5, 12);
    return {text:`The number of ${an} in ${r} fell by ${q} in just ${y} years. Hunting was the first suspect, yet it had been banned long before the decline began. Researchers then tested the water and found a farm chemical in every sample.\n\nThe chemical does not kill ${an} directly. It kills the small creatures they feed on. Once farms near ${r} switched to another product, the numbers stopped falling. They have not yet risen, and the researchers say it is too early to celebrate.`,
      ask:[['Why was hunting ruled out as the cause?', 'It had been banned before the decline', ['Hunters denied it','The animals were too fast','The water was clean'], 'The ban came “long before the decline began”.'], ['How did the chemical harm the animals?', 'It destroyed their food supply', ['It poisoned them directly','It dried up the water','It drove away tourists'], 'It “kills the small creatures they feed on”.'], ['Which word best describes the researchers’ tone at the end?', 'Cautious', ['Joyful','Furious','Bored'], 'They say “it is too early to celebrate”.'], ['What has happened since farms changed the product?', 'The fall has stopped, with no rise so far', ['The numbers have doubled','The numbers are still falling','The animals have left the area'], 'The passage says the numbers “stopped falling” but “have not yet risen”.']]}; }
];

export const VERBAL = {
  vocab: [
    [1, t => { const L = pickSet(t), w = t.pick(L), o = apart(t, L, [w], 3); return {topic:'Synonyms', q:`Which of these is closest in meaning to “${w[0]}”?`, a:cap(w[1]), w:o.map(x => cap(x[1])), e:`“${cap(w[0])}” means ${w[1]}. Its opposite is “${w[2]}”.`}; }],
    [1, t => { const L = pickSet(t), w = t.pick(L), o = apart(t, L, [w], 3); return {topic:'Antonyms', q:`Which of these is most nearly the opposite of “${w[0]}”?`, a:cap(w[2]), w:[cap(w[1]), ...o.slice(0, 2).map(x => cap(x[2]))], e:`“${cap(w[0])}” means ${w[1]}, so the opposite is “${w[2]}”. Watch out: “${w[1]}” is the meaning, not the opposite.`}; }],
    [2, t => { const L = pickSet(t), [a, b] = apart(t, L, [], 2), opp = t.rand() < .5, i = opp ? 2 : 1; return {topic:'Analogies', q:`${a[0].toUpperCase()} : ${a[i].toUpperCase()} :: ${b[0].toUpperCase()} : ?`, a:cap(b[i]), w:[cap(b[3 - i]), ...apart(t, L, [a, b], 2).map(x => cap(x[i]))], e:`The first pair are ${opp ? 'opposites' : 'similar in meaning'}. ${opp ? 'The opposite of' : 'A word close to'} “${b[0]}” is “${b[i]}”.`}; }],
    [2, t => { const L = pickSet(t), p = apart(t, L, [], 4), opp = t.rand() < .5, f = (x, k) => `${cap(x[0])} – ${x[k]}`, names = t.shuffle(p.map(x => `“${x[0]}”`)); return {topic:'Word pairs', q:`Look at ${names.slice(0, 3).join(', ')} and ${names[3]}. Which one is paired with ${opp ? 'its opposite' : 'its meaning'}?`, a:f(p[0], opp ? 2 : 1), w:p.slice(1).map(x => f(x, opp ? 1 : 2)), e:`“${cap(p[0][0])}” means ${p[0][1]}, and its opposite is “${p[0][2]}”. The other three words are paired with ${opp ? 'their meanings' : 'their opposites'}.`}; }]
  ],
  usage: [
    [1, t => { const [a, b, s, e] = t.pick(CONFUSED), more = t.some(CONFUSED.filter(x => x[0] !== a && x[0] !== b && x[1] !== a), 2).map(x => x[0]), up = s.startsWith('___'); return {topic:'Confusing words', q:`Choose the right word: ${s}`, a:up ? cap(a) : a, w:[b, ...more].map(x => up ? cap(x) : x), e:`The sentence needs “${a}”, not “${b}”. ${e}`}; }],
    [1, t => { const [i, m] = t.pick(IDIOMS), n = t.pick(NAMES), o = t.some(IDIOMS.filter(x => x[0] !== i), 3), rev = t.rand() < .5; return rev ? {topic:'Idioms', q:`Which idiom means “${m}”?`, a:cap(i), w:o.map(x => cap(x[0])), e:`“${cap(i)}” means ${m}.`} : {topic:'Idioms', q:`${n} used the phrase “${i}”. What did ${n} mean?`, a:cap(m), w:o.map(x => cap(x[1])), e:`“${cap(i)}” means ${m}.`}; }],
    [1, t => { const p = t.some(CONFUSED, 4), i = 0, fill = (x, k) => cap(x[2].replace('___', x[k])); return {topic:'Correct sentence', q:`These sentences test ${t.shuffle(p.map(x => t.shuffle([x[0], x[1]]).join('/'))).join(', ')}. Which sentence is correct?`, a:fill(p[i], 0), w:p.slice(1).map(x => fill(x, 1)), e:`${p[i][3]} The other sentences should use ${p.slice(1).map(x => '“' + x[0] + '”').join(', ')}.`}; }]
  ],
  grammar: [
    [1, t => { const r = build(t); if (!r) return null; const [[a, b, c], bad, why, topic] = r, extra = t.shuffle({'Subject and verb':['being','to be','having been'],Tenses:['since from','during','will have'],Articles:['the most','some','any'],Nouns:['informations','peoples','stuffs'],'Verb forms':['be','being','to have'],Pronouns:['mine','itself','whose'],Comparison:['most','the more','very'],Conditionals:['had','can have','must'],Gerunds:['swims','for doing','did'],Quantifiers:['too few of','a number','so little of'],'Parallel structure':['had done','was done','to be doing']}[topic]).slice(0, 2); return {topic, q:`Fill in the blank: ${a} ___ ${c}.`, a:b, w:[bad, ...extra], e:why}; }],
    [2, t => { const r = build(t); if (!r) return null; const wrong = t.rand() < .75, [[a, b, c], bad, why] = r, x = wrong ? bad : b, A = a.split(' '), Z = c.split(' '), at = t.pick([A.length > 3 ? 2 : 1, 1, Z.length > 2 ? 0 : 1]), h = Math.ceil(A.length / 2), g = Math.ceil(Z.length / 2), parts = at === 2 ? [A.slice(0, h).join(' '), A.slice(h).join(' '), `${x} ${c}`] : at === 0 ? [`${a} ${x}`, Z.slice(0, g).join(' '), Z.slice(g).join(' ')] : [a, x, c], keep = [...parts.map((p, i) => `(${i + 1}) ${p}`), 'No error'], good = wrong ? keep[at] : keep[3]; return {topic:'Spot the error', q:`Which part of this sentence has an error? ${keep.slice(0, 3).join(' / ')}.`, a:good, w:keep.filter(z => z !== good), keep, e:(wrong ? `In part ${at + 1}, “${bad}” should be “${b}”. ` : 'The sentence is correct. ') + why}; }],
    [2, t => { const [s, v, p, pp, o] = t.pick(SVO), T = t.pick(TENSE), V = [v, p, pp], sent = `${cap(s)} ${T[1](s, V)} ${o}.`, pas = x => `${cap(o)} ${x[2](many(o))} ${pp} by ${s}.`; return {topic:'Active and passive', q:`Change to the passive: “${sent}”`, a:pas(T), w:t.some(TENSE.filter(x => x[0] !== T[0]).map(pas), 3), e:`The object “${o}” comes first and the tense stays ${T[0]}: “${T[2](many(o))} ${pp}”.`}; }],
    [2, t => { const [d, r] = t.pick(REPORT), g = t.rand() < .5, n = t.pick(g ? BOYS : GIRLS), he = g ? 'he' : 'she', his = g ? 'his' : 'her', good = r.replace('{p}', his), S = x => `${n} said that ${x}.`, base = d.replace(/^I /, '').replace(/\bmy\b/, his).replace(/^am /, 'is '); return {topic:'Reported speech', q:`${n} said, “${d}.” How is this reported?`, a:S(`${he} ${good}`), w:[S(`${he} ${base}`), S(`I ${good}`), S(`${he} has been ${good.replace(/^(was|had|would|could|might|needed|liked) ?/, '')}`)], e:`The tense moves one step back and “I” becomes “${he}”: “${he} ${good}”.`}; }]
  ],
  jumble: [
    [1, t => { const s = t.pick(STORIES), m = t.shuffle([0,1,2,3,4]); if (m.every((x, i) => x === i)) return null; const at = m.map((x, i) => [x, i]).sort((a, b) => a[0] - b[0]).map(x => x[1]), a = order5(at), w = new Set(); for (let i = 0; i < 12 && w.size < 3; i++) { const c = [...at], j = t.int(0, 3); [c[j], c[j + 1]] = [c[j + 1], c[j]]; if (t.rand() < .5) { const k = t.int(0, 4), l = t.int(0, 4); [c[k], c[l]] = [c[l], c[k]]; } const z = order5(c); if (z !== a) w.add(z); } return {topic:'Para-jumbles', q:`Put these sentences in order. ${m.map((x, i) => 'PQRST'[i] + '. ' + s[x]).join(' ')}`, a, w:[...w], e:`The paragraph opens with “${s[0]}” Each sentence then picks up something from the one before it: ${at.map(i => 'PQRST'[i]).join(' → ')}.`}; }],
    [1, t => { const s = t.pick(STORIES), i = t.int(1, 3), k = t.pick(['next','first','last']); const a = k === 'next' ? s[i + 1] : k === 'first' ? s[0] : s[4], w = s.filter(x => x !== a && x !== (k === 'next' ? s[i] : s[2])); return {topic:'Sentence order', q:k === 'next' ? `These sentences form one story. Which one comes straight after “${s[i]}”?` : `A short story includes the sentence “${s[2]}” Which of these sentences ${k === 'first' ? 'begins' : 'ends'} it?`, a, w:t.some(w, 3), e:k === 'next' ? `It follows on from “${s[i]}” and leads to the rest of the story.` : `In full: ${s.join(' ')}`}; }],
    [2, t => { const s = t.pick(STORIES), o = t.pick(STORIES), i = t.int(0, 2); if (s === o) return null; const l = s.slice(i, i + 3), bad = o[t.int(1, 3)], at = t.int(1, 3), all = [...l.slice(0, at), bad, ...l.slice(at)], L = ['P','Q','R','S']; return {topic:'Odd sentence out', q:`One of these sentences does not belong with the others. Which one? ${all.map((x, j) => L[j] + '. ' + x).join(' ')}`, a:L[at], w:L.filter((_, j) => j !== at), keep:L, e:`Without ${L[at]}, the rest run together: ${l.join(' ')}`}; }]
  ],
  reading: [
    [1, t => { const p = t.pick(PASSAGES)(t), [q, a, w, e] = t.pick(p.ask); return {topic:'Reading comprehension', passage:p.text, q, a, w, e}; }]
  ]
};
