// Exam vocabulary. Meanings are kept distinct so that entries can serve as wrong options for one another.
const rows = text => text.trim().split('\n').map(line => line.split('|').map(x => x.trim()));
export const WORDS = {
  synonyms: rows(`
abandon|Give up
abate|Lessen
adept|Skilful
adverse|Unfavourable
amiable|Friendly
ample|Plentiful
apprehend|Arrest
arduous|Difficult
astute|Shrewd
audacious|Daring
austere|Severe
benevolent|Kind
brittle|Fragile
candid|Frank
cease|Stop
coerce|Force
commence|Begin
concise|Brief
condemn|Denounce
copious|Abundant
covert|Secret
credible|Believable
dearth|Scarcity
defer|Postpone
deft|Nimble
desolate|Deserted
diligent|Hard-working
discern|Perceive
docile|Obedient
eloquent|Fluent
elusive|Hard to catch
eminent|Distinguished
enormous|Huge
ephemeral|Short-lived
erroneous|Mistaken
esteem|Respect
exempt|Excused
feeble|Weak
ferocious|Fierce
fortify|Strengthen
frugal|Thrifty
futile|Pointless
genuine|Authentic
hasten|Hurry
hostile|Aggressive
immaculate|Spotless
imminent|About to happen
impartial|Unbiased
indolent|Lazy
inevitable|Unavoidable
intrepid|Fearless
jeopardy|Danger
lucid|Clear
lucrative|Profitable
meagre|Scanty
mitigate|Make less severe
mundane|Ordinary
novice|Beginner
obsolete|Outdated
obstinate|Stubborn
opulent|Luxurious
perilous|Risky
placate|Calm down
prudent|Wise
rectify|Correct
reluctant|Unwilling
robust|Sturdy
serene|Peaceful
surplus|Excess
tedious|Tiresome
tentative|Provisional
trivial|Unimportant
unanimous|In full agreement
vacant|Empty
verify|Confirm
vivid|Bright and clear
wary|Cautious
zealous|Enthusiastic`),
  antonyms: rows(`
accept|Reject
admire|Despise
advance|Retreat
ancient|Modern
arrogant|Humble
artificial|Natural
ascend|Descend
assemble|Disperse
barren|Fertile
bold|Timid
boon|Curse
cautious|Reckless
compulsory|Voluntary
condense|Expand
conceal|Reveal
confess|Deny
construct|Demolish
cruel|Merciful
deficit|Surplus
diligent|Lazy
encourage|Dishearten
expensive|Cheap
explicit|Vague
export|Import
extravagant|Economical
flexible|Rigid
frequent|Rare
generous|Miserly
genuine|Fake
gloomy|Cheerful
guilty|Innocent
hostile|Friendly
include|Exclude
increase|Reduce
inferior|Superior
initial|Final
junior|Senior
liberty|Slavery
lenient|Strict
literate|Uneducated
major|Minor
maximum|Minimum
minute|Gigantic
monotonous|Varied
natural|Man-made
obey|Defy
optimistic|Pessimistic
permanent|Temporary
praise|Criticise
prosperity|Poverty
public|Private
remember|Forget
rural|Urban
scarce|Abundant
shallow|Deep
smooth|Rough
solid|Hollow
transparent|Opaque
triumph|Defeat
victory|Loss
wisdom|Foolishness`),
  oneWord: rows(`
a person who studies stars and planets|Astronomer
a person who eats human flesh|Cannibal
a person who cannot be corrected|Incorrigible
a person who loves books|Bibliophile
a person who speaks many languages|Polyglot
a person who walks in sleep|Somnambulist
a person who does not believe in God|Atheist
a person who looks on the bright side|Optimist
a person who studies ancient remains|Archaeologist
a person who collects stamps|Philatelist
a person who collects coins|Numismatist
a person who treats skin diseases|Dermatologist
a person who treats eye diseases|Ophthalmologist
a person who treats heart diseases|Cardiologist
a person who travels on foot|Pedestrian
a person who leaves their country to settle elsewhere|Emigrant
a person new to a trade or skill|Novice
a person who donates to help others|Philanthropist
a person who hates mankind|Misanthrope
a person who can use both hands equally well|Ambidextrous
a person who lives alone and avoids others|Recluse
a person who eats only plant food|Vegetarian
government by the people|Democracy
government by one ruler with total power|Autocracy
government by a few|Oligarchy
government by officials|Bureaucracy
a state without any government or order|Anarchy
the killing of a king|Regicide
the killing of one’s brother|Fratricide
the killing of a whole race|Genocide
a life history written by oneself|Autobiography
a life history written by another person|Biography
a list of books used for a piece of work|Bibliography
a speech made without preparation|Extempore
a book published after its author’s death|Posthumous
a remedy for all diseases|Panacea
fear of water|Hydrophobia
fear of heights|Acrophobia
fear of closed spaces|Claustrophobia
something that cannot be seen|Invisible
something that cannot be heard|Inaudible
something that cannot be read|Illegible
something that cannot be avoided|Inevitable
something that cannot be conquered|Invincible
something that can be easily broken|Fragile
something that can catch fire easily|Inflammable
a place where bees are kept|Apiary
a place where birds are kept|Aviary
a place where fish are kept|Aquarium
a place where aircraft are kept|Hangar
a place where weapons are stored|Arsenal
a place where grain is stored|Granary
a place where dead bodies are kept|Mortuary
a place for storing public records|Archive
an animal that lives on land and in water|Amphibian
happening once in two years|Biennial
happening every year|Annual
a hundredth anniversary|Centenary
a word opposite in meaning to another|Antonym
a sentence that reads the same backwards|Palindrome
belonging to the same period of time|Contemporary
the study of living things|Biology
the study of the mind|Psychology
the study of the origin of words|Etymology
a medicine that counters poison|Antidote
that which lasts for a very short time|Ephemeral
one who is present everywhere|Omnipresent
one who knows everything|Omniscient
one who is all-powerful|Omnipotent`),
  idioms: rows(`
a piece of cake|Something very easy
break the ice|Start a conversation in a tense situation
hit the nail on the head|Say exactly the right thing
once in a blue moon|Very rarely
burn the midnight oil|Work late into the night
let the cat out of the bag|Reveal a secret
at the eleventh hour|At the last possible moment
beat around the bush|Avoid the main point
cost an arm and a leg|Be very expensive
turn a deaf ear|Refuse to listen
bite the bullet|Face something difficult bravely
call it a day|Stop working for now
a blessing in disguise|Something good that seemed bad at first
add fuel to the fire|Make a bad situation worse
back to square one|Return to the starting point
bury the hatchet|End a quarrel
by leaps and bounds|Very rapidly
cry over spilt milk|Regret what cannot be undone
get cold feet|Become too nervous to act
in black and white|In written form
keep an eye on|Watch carefully
kill two birds with one stone|Achieve two aims with one action
leave no stone unturned|Try every possible way
make both ends meet|Live within one’s income
nip in the bud|Stop something at an early stage
on cloud nine|Extremely happy
pull someone’s leg|Tease someone playfully
rain cats and dogs|Rain very heavily
red-handed|In the act of doing wrong
sit on the fence|Avoid taking sides
spill the beans|Disclose confidential information
take with a pinch of salt|Not believe completely
the ball is in your court|It is your turn to decide
the last straw|The final problem that makes things unbearable
throw in the towel|Admit defeat
under the weather|Slightly ill
a white elephant|A costly but useless possession
an apple of discord|A cause of quarrel
at sixes and sevens|In disorder
blow one’s own trumpet|Praise oneself
burn one’s fingers|Suffer because of a rash act
a wild goose chase|A useless search
build castles in the air|Make impractical plans
cut a sorry figure|Make a poor impression
play second fiddle|Take a less important role
turn over a new leaf|Change one’s behaviour for the better
steal the show|Win the most attention
smell a rat|Suspect something is wrong
through thick and thin|In good times and bad
to the letter|In every detail
barking up the wrong tree|Accusing or pursuing the wrong thing
between a rock and a hard place|Facing two equally tough choices
call the shots|Be in control and make decisions
cut corners|Save time or money by lowering quality
down to earth|Practical and modest
face the music|Accept the consequences of one’s actions
go the extra mile|Make more effort than expected
in the same boat|In the same difficult situation
jump the gun|Act too early before the right time
keep one’s chin up|Stay hopeful during hard times
miss the boat|Lose an opportunity by being too late
under your nose|Right in front of you, unnoticed
out of the blue|Completely unexpectedly
pull strings|Use personal influence to get something
see eye to eye|Agree completely with someone
speak of the devil|Appear just as someone mentions you
take the bull by the horns|Confront a problem directly
the tip of the iceberg|Only a small visible part of a bigger issue
twist someone’s arm|Persuade someone strongly to agree
water under the bridge|Past trouble that no longer matters`),
  spelling: rows(`
a place where people stay|Accommodation|Accomodation|Acommodation|Accommadation
something you gain by effort|Achievement|Acheivement|Achievment|Acheivment
the date marked each year|Anniversary|Aniversary|Anniversery|Aniversery
a group formed to decide matters|Committee|Commitee|Comittee|Committie
aware of what is happening|Conscious|Concious|Consious|Conscius
certain; without doubt|Definitely|Definately|Definitly|Defanitely
to cause shame|Embarrass|Embarass|Embarras|Emberrass
the surroundings we live in|Environment|Enviroment|Environmant|Envirnment
to be more than a limit|Exceed|Excede|Exeed|Exceede
ruling body of a country|Government|Goverment|Governmant|Govermant
to cause trouble repeatedly|Harass|Harrass|Haras|Harras
free from others’ control|Independent|Independant|Indipendent|Independint
a building full of books|Library|Libary|Librery|Liberary
a permit to drive or trade|Licence|Lisence|Licance|Lisense
the upkeep of something|Maintenance|Maintainance|Maintenence|Maintanance
a thousand years|Millennium|Millenium|Milennium|Milenium
needed; essential|Necessary|Neccessary|Necesary|Neccesary
an event that happens|Occurrence|Occurence|Occurrance|Ocurrence
to like better|Preference|Preferance|Prefference|Prefrence
a right given to a few|Privilege|Priviledge|Privelege|Privilige
the way a word is spoken|Pronunciation|Pronounciation|Pronunciasion|Pronuciation
a list of questions|Questionnaire|Questionaire|Questionnare|Questionnair
to be given something|Receive|Recieve|Receeve|Receve
to suggest as good|Recommend|Recomend|Reccomend|Reccommend
a place to eat out|Restaurant|Restaurent|Resturant|Restarant
a regular beat in music|Rhythm|Rythm|Rhythem|Rythem
a yearly plan of times|Schedule|Shedule|Schedual|Scedule
apart from others|Separate|Seperate|Separete|Seprate
done well, as planned|Successful|Succesful|Successfull|Sucessful
something unexpected|Surprise|Suprise|Surprize|Surprice
the day after today|Tomorrow|Tommorow|Tommorrow|Tomorow
an empty space|Vacuum|Vaccum|Vaccuum|Vacume
to recognise or accept as true|Acknowledge|Acknowlege|Aknowledge|Acknowledje
done without planning; by chance|Accidentally|Accidentaly|Accidently|Acidentally
a reason given to support or oppose an idea|Argument|Arguement|Argumant|Arguemant
a schedule of months and days|Calendar|Calender|Calandar|Calander
a group of similar things|Category|Catagory|Categary|Catigory
a grave or public burial ground|Cemetery|Cemetary|Cemetory|Semetery
a coworker at the same office|Colleague|Coleague|Colleage|Collegue
the inner sense of right and wrong|Conscience|Consience|Conscence|Consciance
agreement of a group|Consensus|Concensus|Consencus|Consenssus
training to follow rules and self-control|Discipline|Dicipline|Disipline|Discepline
to describe something as larger than it really is|Exaggerate|Exagerate|Exagerrate|Exaggarate
the state of being real or alive|Existence|Existance|Existense|Existince
from or belonging to another country|Foreign|Foriegn|Forein|Forign
the promise of quality|Guarantee|Garantee|Guarentee|Gaurantee
the formal order of rank|Hierarchy|Heirarchy|Hierachy|Hiararchy
the quality of being honest|Integrity|Integrety|Intigrity|Intergrity
the act of passing judgement|Judgment|Judgmant|Judgemnt|Jugement
information or understanding gained|Knowledge|Knowlege|Knoledge|Nowledge
free time away from work or duty|Leisure|Liesure|Leasure|Leisur
a person who links two groups to cooperate|Liaison|Liason|Liaizon|Liasan
a very small size|Miniature|Miniture|Miniatur|Minature
showing mischievous playfulness|Mischievous|Mischevious|Mischivous|Mischievus
easy to see or observe|Noticeable|Noticable|Noteicable|Noticible
happening from time to time|Occasionally|Occasionaly|Ocassionally|Occassionally
lines that stay the same distance apart|Parallel|Paralell|Parrallel|Paralel
steady effort despite trouble|Perseverance|Perseverence|Perserverance|Persaverance
relating to the body rather than the mind|Physical|Phisical|Physcial|Physicial
holding ownership of something|Possession|Posession|Possesion|Posesion
a formal reference or citation|Reference|Referance|Refference|Refrence
relating to the topic|Relevant|Relevent|Relavant|Relevint
an experienced military officer|Sergeant|Sargeant|Sergent|Seargeant
up to the point in time when|Until|Untill|Untile|Untl`),
  prepositions: rows(`
She is good ___ mathematics.|at|in|on|with
He was accused ___ theft.|of|for|with|by
They arrived ___ the airport at noon.|at|to|in|on
The bridge was built ___ 1998.|in|on|at|since
I have lived here ___ ten years.|for|since|from|by
We have been waiting ___ 9 o’clock.|since|for|from|by
She is married ___ a doctor.|to|with|by|of
He is afraid ___ the dark.|of|from|with|by
The train leaves ___ 6:15 a.m.|at|on|in|by the
Our exam is ___ Monday.|on|at|in|by the
He congratulated me ___ my success.|on|for|about|with
She prefers tea ___ coffee.|to|than|over than|from
The room was filled ___ smoke.|with|by|of|from
He insisted ___ paying the bill.|on|for|to|at
They agreed ___ my proposal.|to|on to|at|by
The child depends ___ its parents.|on|in|of|from
I am looking forward ___ meeting you.|to|for|at|on
He died ___ malaria.|of|by|with|for
She is capable ___ doing the work.|of|to|for|in
The shop is closed ___ Sundays.|on|in|at|for
He apologised ___ being late.|for|of|on|at
The thief broke ___ the house.|into|in to be|at|onto
We should abide ___ the rules.|by|with|to|for
The manager was angry ___ him.|with|on|of|to
This medicine is good ___ a cold.|for|to|of|at
She takes ___ her mother in looks.|after|over|up|off
The meeting was put ___ until Friday.|off|out|up|down
He gave ___ smoking last year.|up|in|out|off
Please switch ___ the lights when you leave.|off|out of|down|over
There is no exception ___ this rule.|to|of|from|for
He is senior ___ me by two years.|to|than|from|of
The book consists ___ ten chapters.|of|in|with|from
I ran ___ an old friend at the market.|into|over|on|onto
We were prevented ___ entering the hall.|from|to|of|by
She was absent ___ class yesterday.|from|in|of|at
He is addicted ___ video games.|to|with|for|at
She is aware ___ the new policy.|of|about|for|with
They blamed the loss ___ poor planning.|on|for|to|with
Please comply ___ the safety instructions.|with|to|by|for
He deals ___ rare books and maps.|in|at|on|for
She is eligible ___ the scholarship.|for|to|of|with
We are grateful ___ your timely help.|for|of|at|from
He is jealous ___ his cousin’s success.|of|from|with|for
She laughed ___ the funny cartoon.|at|on|to|with
The team is proud ___ its victory.|of|for|with|at
He recovered ___ the fever quickly.|from|of|by|with
She relies ___ public transport daily.|on|at|to|with
They are responsible ___ the project.|for|to|of|at
The decision resulted ___ a delay.|in|from|to|for
He is satisfied ___ his exam score.|with|by|at|for
She is similar ___ her twin sister.|to|with|like|as
Please subscribe ___ our weekly newsletter.|to|for|with|on
He succeeded ___ solving the riddle.|in|at|on|for
She is tired ___ repeating the warning.|of|from|with|for
They voted ___ the new library plan.|for|to|at|by
He was warned ___ the slippery road.|about|for|from|to
She is anxious ___ her interview results.|about|of|to|on
The vase is made ___ clear glass.|of|by|with|in
He borrowed a pen ___ his classmate.|from|to|with|at
She cares deeply ___ stray animals.|about|of|to|with
The train passed ___ a long tunnel.|through|over|onto|among
Please divide the cake ___ four children.|among|between|into|over
Share the prize equally ___ the two winners.|between|among|to|with
He jumped ___ the swimming pool.|into|in|at|onto
The painting hangs ___ the fireplace.|above|upon|between|through
We walked ___ the riverbank at sunset.|along|into|between|among
She hid the key ___ the heavy mat.|under|into|among|through
He reached home ___ sunset.|before|along|among|across
They travelled ___ the desert by jeep.|across|among|between|under
She waited ___ the bus stop for ten minutes.|at|into|from|upon`),
  grammar: [
    ['Neither of the two answers ___ correct.', 'is', ['are','were','have been'], '“Neither” is singular, so it takes a singular verb.'],
    ['Each of the players ___ given a medal.', 'was', ['were','have been','are'], '“Each” is singular, whatever noun follows it.'],
    ['If I ___ you, I would accept the offer.', 'were', ['am','was being','be'], 'An imaginary condition uses “were” for every subject.'],
    ['By the time we reached the station, the train ___.', 'had left', ['has left','leaves','was leaving'], 'The earlier of two past actions takes the past perfect.'],
    ['She has been working here ___ 2019.', 'since', ['for','from','during'], '“Since” marks the starting point of an action.'],
    ['He asked me where ___.', 'I lived', ['did I live','do I live','I did lived'], 'An indirect question uses normal word order.'],
    ['The news ___ broadcast at nine every night.', 'is', ['are','were','have been'], '“News” is uncountable and takes a singular verb.'],
    ['One of my friends ___ abroad.', 'lives', ['live','are living','have lived'], 'The subject is “one”, so the verb is singular.'],
    ['He is ___ honest man.', 'an', ['a','the most','some'], 'The “h” in “honest” is silent, so the word starts with a vowel sound.'],
    ['She is the ___ of the two sisters.', 'taller', ['tallest','more taller','most tall'], 'Compare two people with the comparative form.'],
    ['No sooner had he left ___ it started to rain.', 'than', ['when','then','that'], '“No sooner” is always followed by “than”.'],
    ['Hardly had we sat down ___ the bell rang.', 'when', ['than','then','that'], '“Hardly” pairs with “when”.'],
    ['You had better ___ a doctor.', 'see', ['to see','seeing','saw'], '“Had better” takes the base form of the verb.'],
    ['He is used to ___ early.', 'getting up', ['get up','got up','gets up'], '“Used to” meaning “accustomed to” takes an -ing form.'],
    ['The jury ___ divided in their opinions.', 'were', ['was','is','has been'], 'A collective noun is plural when its members act separately.'],
    ['Bread and butter ___ my usual breakfast.', 'is', ['are','were','have been'], 'Two nouns that form one item take a singular verb.'],
    ['I would rather you ___ now.', 'left', ['leave','will leave','have left'], '“Would rather” with a new subject takes the past tense.'],
    ['Not only the students but also the teacher ___ present.', 'was', ['were','are','have been'], 'The verb agrees with the nearer subject, “teacher”.'],
    ['Many a soldier ___ lost his life.', 'has', ['have','are','were'], '“Many a” takes a singular verb.'],
    ['The letter ___ yesterday.', 'was posted', ['is posted','has posted','posted'], 'A completed past action in the passive uses “was” + past participle.'],
    ['She speaks English ___ than her brother.', 'better', ['good','best','more better'], '“Better” is the comparative of “well”.'],
    ['Unless you ___ hard, you will not pass.', 'work', ['do not work','will work','worked'], '“Unless” already means “if not”, so no second negative is needed.'],
    ['The furniture ___ delivered this morning.', 'was', ['were','are','have been'], '“Furniture” is uncountable and takes a singular verb.'],
    ['He as well as his friends ___ coming.', 'is', ['are','were','have been'], '“As well as” does not change the subject; it is still “he”.'],
    ['Let’s go for a walk, ___?', 'shall we', ['will you','do we','aren’t we'], 'The question tag for “Let’s” is “shall we”.'],
    ['She hardly ever eats meat, ___?', 'does she', ['doesn’t she','is she','has she'], '“Hardly ever” is negative, so the tag is positive.'],
    ['Everyone in the room ___ quiet during the speech.', 'was', ['were','are','have been'], '“Everyone” is a singular indefinite pronoun.'],
    ['Scarcely had she entered ___ the lights went out.', 'when', ['than','then','that'], '“Scarcely” pairs with “when”, just like “hardly”.'],
    ['He bought ___ university textbook yesterday.', 'a', ['an','some','few'], '“University” starts with a consonant /j/ sound, so use “a”.'],
    ['Ten kilometres ___ a long distance to walk.', 'is', ['are','were','have been'], 'A single measured distance takes a singular verb.'],
    ['Either Ravi or his brothers ___ responsible.', 'are', ['is','was','has been'], 'With “either…or”, the verb agrees with the nearer subject, “brothers”.'],
    ['She denied ___ the secret to anyone.', 'telling', ['to tell','tell','told'], 'The verb “deny” is followed by a gerund (-ing form).'],
    ['He avoided ___ late for the meeting.', 'arriving', ['to arrive','arrive','arrived'], '“Avoid” takes a gerund (-ing form), not an infinitive.'],
    ['We look forward to ___ from you soon.', 'hearing', ['hear','heard','hears'], 'In “look forward to”, “to” is a preposition followed by -ing.'],
    ['It is high time we ___ our bags.', 'packed', ['pack','will pack','have packed'], '“It is high time” is followed by the past simple tense.'],
    ['He is too tired ___ the journey tonight.', 'to continue', ['continuing','continue','continued'], 'The pattern “too + adjective + to + base verb” expresses excess.'],
    ['No other city in the state is as ___ as this one.', 'clean', ['cleaner','cleanest','more clean'], '“As…as” uses the positive degree of the adjective.'],
    ['She made him ___ his mistake.', 'admit', ['to admit','admitting','admitted'], 'Active “make + object” takes a bare infinitive (without “to”).'],
    ['The scissors ___ lying on the top shelf.', 'are', ['is','was','has been'], '“Scissors” is always treated as a plural noun.'],
    ['Mathematics ___ his favourite subject.', 'is', ['are','were','have been'], 'Subject names ending in -s take a singular verb.'],
    ['Had he studied harder, he ___ the exam.', 'would have passed', ['will pass','would pass','passed'], 'Third conditional uses “had + past participle” with “would have + past participle”.'],
    ['A pair of shoes ___ kept near the door.', 'is', ['are','were','have been'], 'The subject is the singular noun “pair”.'],
    ['The captain, together with his crew, ___ safe.', 'is', ['are','were','have been'], '“Together with” does not make a singular subject plural.'],
    ['She would rather read ___ watch television.', 'than', ['to','then','over'], '“Would rather” uses “than” to compare two choices.'],
    ['He has ___ knowledge of French.', 'little', ['few','many','several'], '“Knowledge” is uncountable, so use “little”, not “few”.'],
    ['There are ___ apples left in the basket.', 'a few', ['a little','little','much'], '“Apples” is countable plural, so use “a few”.'],
    ['My cousin is ___ MBA graduate.', 'an', ['a','any','many'], '“MBA” begins with the vowel sound /em/, so use “an”.'],
    ['She prefers walking ___ driving in heavy traffic.', 'to', ['than','over than','from'], '“Prefer” pairs with “to”, not “than”.'],
    ['He kept on ___ despite the noise.', 'working', ['work','to work','worked'], '“Keep on” is followed by a gerund (-ing form).'],
    ['Neither the manager nor the clerk ___ aware of the change.', 'was', ['were','are','have been'], 'Both subjects are singular, so use a singular verb.'],
    ['I have not seen him ___ three weeks.', 'for', ['since','from','during'], '“For” expresses a duration of time (“three weeks”).'],
    ['The teacher ordered the students ___ quietly.', 'to sit', ['sit','sitting','sat'], 'Reported commands use “order + object + to-infinitive”.'],
    ['He sings well, ___?', 'doesn’t he', ['isn’t he','does he','didn’t he'], 'A positive present-simple statement takes a negative “do/does” tag.'],
    ['She seldom misses a deadline, ___?', 'does she', ['doesn’t she','is she','has she'], '“Seldom” is negative in meaning, so the tag is positive.'],
    ['The committee ___ agreed on the final budget.', 'has', ['have','are','were'], 'When a collective noun acts as one unit, use a singular verb.'],
    ['Slow and steady ___ the race.', 'wins', ['win','are winning','have won'], 'Two paired ideas forming one saying take a singular verb.']
  ]
};

// Wrong options come from the same kind of word, so the answer cannot be spotted from grammar alone.
const set = text => new Set(text.split(' '));
const VERBS = set('abandon abate apprehend cease coerce commence condemn defer discern fortify hasten mitigate placate rectify verify accept admire advance ascend assemble condense conceal confess construct encourage export include increase obey praise remember');
const NOUNS = set('dearth esteem jeopardy novice surplus boon deficit liberty prosperity triumph victory wisdom');
// Meanings too close to sit in the same question.
const CLOSE = ['Friendly,Kind,Peaceful,Merciful,Cheerful', 'Weak,Fragile,Scanty', 'Skilful,Shrewd,Wise,Nimble,Cautious,Thrifty', 'Plentiful,Abundant,Huge,Gigantic,Excess,Luxurious', 'Fearless,Daring', 'Lazy,Tiresome', 'Fierce,Aggressive,Severe',
  'Frank,Clear,Bright and clear,Authentic', 'Brief,Short-lived', 'Give up,Stop,Postpone', 'Lessen,Make less severe,Calm down', 'Unimportant,Ordinary,Pointless', 'Deserted,Empty', 'Unfavourable,Difficult,Severe,Risky,Aggressive', 'Secret,Hard to catch', 'Stubborn,Unwilling', 'Arrest,Force',
  'Humble,Timid,Miserly', 'Defeat,Loss,Poverty', 'Rare,Minor,Minimum,Temporary', 'Cheap,Economical,Miserly', 'Dishearten,Criticise,Despise', 'Reject,Deny,Defy,Exclude', 'Demolish,Disperse,Reduce', 'Strict,Rigid,Rough', 'Vague,Opaque,Hollow', 'Retreat,Descend', 'Fake,Man-made,Natural', 'Obedient,Peaceful', 'Enthusiastic,Hard-working', 'Surplus,Excess'].map(x => new Set(x.split(',')));
const wordClass = w => VERBS.has(w) ? 'verb' : NOUNS.has(w) ? 'noun' : 'adjective';
const defClass = d => /^(a person|one who)/.test(d) ? 'person' : /^something that/.test(d) ? 'thing' : /^(a life|a list|a speech|a book|a word|a sentence)/.test(d) ? 'text' : /^(happening|a hundredth|belonging|that which)/.test(d) ? 'time' : /^(government|a state)/.test(d) ? 'rule' : d.split(' ').slice(0, 2).join(' ');
const close = (a, b) => CLOSE.some(s => s.has(a) && s.has(b));
export function wordPeers(kind, [w, m]) {
  if (kind === 'oneWord') {
    const same = WORDS.oneWord.filter(x => x[1] !== m && defClass(x[0]) === defClass(w));
    return same.length >= 3 ? same : WORDS.oneWord.filter(x => x[1] !== m && !['person', 'thing', 'time'].includes(defClass(x[0])));
  }
  // Nouns are few, so both lists are used for them.
  const pool = wordClass(w) === 'noun' ? [...WORDS.synonyms, ...WORDS.antonyms] : WORDS[kind];
  return pool.filter((x, i) => x[0] !== w && x[1] !== m && wordClass(x[0]) === wordClass(w) && !close(x[1], m) && pool.findIndex(y => y[1] === x[1]) === i);
}
