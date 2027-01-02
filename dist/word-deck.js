/* The words for the cards in word-cards.js.
 * A line is: word | kind (v verb, n noun, a adjective) | sense | meaning | Hindi | example.
 * Words with the same sense mean nearly the same, so they are never options for one another. Give a new word the sense of its neighbours, or a new one.
 * ONE_WORD_HI and IDIOM_HI hold the Hindi of the lists in word-bank.js, by their English word or phrase. */
const rows = (text, level) => text.trim().split('\n').map(line => line.split('|').map(x => x.trim())).map(([word, kind, sense, en, hi, example]) => ({ word, kind, sense, en, hi, example, level }));

/* Class 6 and up. */
const SCHOOL = rows(`
ancient|a|old|very old|प्राचीन, बहुत पुराना|We saw an ancient temple near the river.
annual|a|time|happening once a year|सालाना|The annual sports day is in December.
anxious|a|fear|worried about what may happen|चिंतित|She was anxious before the result.
appreciate|v|value|see that something is good and be thankful for it|सराहना करना|I appreciate your help.
arrogant|a|proud|too proud, thinking others are lower|घमंडी|Nobody liked his arrogant answer.
assist|v|help|help someone do a task|मदद करना|A nurse assists the doctor.
avoid|v|avoid|keep away from something|बचना, टालना|Avoid oily food before a race.
brave|a|bold|ready to face danger|बहादुर|The brave girl saved a child.
calm|a|quiet|peaceful and not excited|शांत|Stay calm during an earthquake.
capable|a|able|having the skill to do something|सक्षम|She is capable of winning.
cautious|a|careful|careful about danger|सावधान|Be cautious on a wet road.
collapse|v|fall|fall down suddenly|ढह जाना|The old wall collapsed in the rain.
compete|v|contest|try to win against others|मुक़ाबला करना|Ten teams compete for the cup.
conceal|v|hide|keep something from being seen|छिपाना|He concealed the letter in a book.
confident|a|sure|sure of yourself|आत्मविश्वासी|Practice makes you confident.
consume|v|use|eat, drink or use up|खपत करना, खाना|Old fans consume more power.
courteous|a|polite|polite and showing respect|विनम्र, शिष्ट|The guard was courteous to everyone.
cruel|a|cruel|causing pain and not caring|क्रूर|It is cruel to beat an animal.
damp|a|wet|slightly wet|नम, सीला|The walls were damp after the rain.
decay|v|rot|become bad slowly|सड़ना|Sugar makes teeth decay.
defeat|v|win|win against someone|हराना|Our school defeated last year’s champions.
deny|v|refuse|say that something is not true|इनकार करना|He denied breaking the window.
descend|v|down|go down|नीचे उतरना|The plane began to descend.
destroy|v|ruin|damage something so that it is gone|नष्ट करना|Fire destroyed the shop.
eager|a|keen|wanting very much to do something|उत्सुक|The children were eager to start.
enormous|a|big|very big|विशाल|An enormous ship entered the port.
essential|a|needed|needed, that you cannot do without|ज़रूरी, आवश्यक|Water is essential for life.
excellent|a|good|very good|बहुत अच्छा, उत्कृष्ट|Her handwriting is excellent.
exhausted|a|tired|very tired|थका हुआ|We were exhausted after the climb.
expand|v|grow|become or make bigger|फैलना, बढ़ाना|Metals expand when they are heated.
fertile|a|farm|good for growing crops|उपजाऊ|The plains of the Ganga are fertile.
fierce|a|violent|angry and ready to attack|भयंकर, उग्र|A fierce dog guards the house.
generous|a|giving|happy to give to others|उदार|A generous man paid her fees.
genuine|a|true|real, not false|असली|This is a genuine gold coin.
grateful|a|thanks|feeling thanks|आभारी|I am grateful to my teacher.
habitat|n|place|the natural home of a plant or animal|प्राकृतिक आवास|The forest is the habitat of the tiger.
hesitate|v|wait|wait before acting because you are not sure|हिचकिचाना|Do not hesitate to ask a question.
humble|a|modest|not proud|विनम्र, सादा|He stayed humble after his success.
identical|a|same|exactly the same|एक जैसा, समान|The twins wore identical shirts.
ignore|v|neglect|take no notice of something|अनदेखा करना|She ignored the noise and studied.
immense|a|big|extremely large|अपार, बहुत बड़ा|The Sun gives immense energy.
inspire|v|urge|make someone want to do something good|प्रेरित करना|Her story inspired the whole class.
invade|v|attack|enter a country by force|हमला करके घुसना|The army invaded from the north.
jealous|a|envy|unhappy because someone else has more|ईर्ष्यालु|He was jealous of his cousin’s bicycle.
loyal|a|faith|always true to a person or group|वफ़ादार|A dog is loyal to its owner.
migrate|v|move|move from one place to live in another|एक जगह से दूसरी जगह जाना, प्रवास करना|Many birds migrate to India in winter.
obstacle|n|block|something that stops your way|बाधा, रुकावट|A fallen tree was the obstacle on the road.
obvious|a|clear|easy to see or understand|साफ़, स्पष्ट|The answer was obvious.
precious|a|value|worth a lot|क़ीमती|Time is precious in an exam.
predict|v|future|say what will happen later|भविष्यवाणी करना|Scientists predict more rain this week.
preserve|v|keep|keep something safe and unchanged|सुरक्षित रखना|Salt helps to preserve pickles.
rapid|a|fast|very fast|तेज़|The city has seen rapid growth.
rare|a|few|not seen or found often|दुर्लभ|The museum has a rare stamp.
reluctant|a|unwilling|not willing to do something|अनिच्छुक|He was reluctant to sing.
reveal|v|show|make something known that was hidden|ज़ाहिर करना|The magician did not reveal his trick.
scatter|v|spread|throw or move in many directions|बिखेरना, बिखरना|The wind scattered the papers.
sincere|a|honest|meaning what you say|सच्चा, ईमानदार|She gave a sincere apology.
sufficient|a|enough|as much as is needed|पर्याप्त|We have sufficient food for two days.
temporary|a|short|lasting only for a short time|अस्थायी|They live in a temporary shelter.
vacant|a|empty|empty, not being used|ख़ाली|Two seats are vacant.
victory|n|success|a win in a war or contest|जीत|The victory was celebrated all night.
wander|v|move|walk with no fixed place to go|भटकना, घूमना|A cow wandered onto the field.
`, 1);

/* The words that come back in SSC, bank, railway, CLAT and campus papers. */
const EXAM = rows(`
aberration|n|odd|something that is not normal|असामान्य बात|His one bad score was an aberration.
abhor|v|hate|hate very strongly|घृणा करना|She abhors any kind of violence.
abolish|v|end|end a law or custom for good|समाप्त करना|The state abolished the old tax.
absolve|v|free|free from blame or guilt|दोषमुक्त करना|The report absolved the driver.
abstain|v|avoid|choose not to do or have something|परहेज़ करना|Three members abstained from voting.
accolade|n|praise|a prize or praise for good work|सम्मान, प्रशंसा|The film won many accolades.
acrimonious|a|bitter|full of anger and bitterness|कटु|The meeting ended in an acrimonious fight.
acumen|n|sense|the ability to judge well and quickly|कुशाग्र बुद्धि|Her business acumen saved the firm.
adamant|a|stubborn|refusing to change your mind|अड़ा हुआ, ज़िद्दी|He was adamant that he had paid.
adulterate|v|impure|make something impure by adding cheap things|मिलावट करना|The shop adulterated milk with water.
adversity|n|trouble|a time of great difficulty|मुसीबत, विपत्ति|True friends stay in adversity.
aggravate|v|worse|make a problem worse|और बिगाड़ना|Scratching will aggravate the wound.
alacrity|n|keen|quick and cheerful readiness|तत्परता|She accepted the job with alacrity.
allege|v|say|say something without proof|आरोप लगाना|They allege that the vote was unfair.
alleviate|v|less|make pain or a problem smaller|राहत देना|This balm alleviates back pain.
altruism|n|kind|care for others without thinking of yourself|परोपकार|Blood donation is an act of altruism.
ambiguous|a|unclear|having more than one meaning|अस्पष्ट, दोहरे अर्थ वाला|The rule is ambiguous, so people argue.
ameliorate|v|better|make a bad situation better|सुधारना|New drains ameliorated life in the slum.
anomaly|n|odd|something that does not fit the pattern|विसंगति|The data shows one anomaly in June.
antagonist|n|enemy|a person who opposes another|विरोधी|The antagonist of the story is a greedy king.
apathy|n|uncaring|lack of interest or care|उदासीनता|Voter apathy led to a low turnout.
appease|v|calm|calm someone by giving what they want|मनाना, शांत करना|The manager appeased the angry customers.
apprise|v|inform|tell someone what has happened|सूचित करना|Please apprise the office of any delay.
arbitrary|a|unfair|based on a whim, not on reason|मनमाना|The fine was arbitrary.
ardent|a|keen|very eager and full of feeling|उत्साही, प्रबल|He is an ardent fan of cricket.
articulate|a|speech|able to speak clearly and well|साफ़ बोलने वाला|An articulate speaker needs few words.
ascertain|v|find|find out for certain|पता लगाना|The police are trying to ascertain the cause.
assiduous|a|work|working hard and with care|परिश्रमी|Assiduous study brings marks.
audacity|n|bold|boldness, often rude|दुस्साहस|He had the audacity to ask for more money.
augment|v|grow|make larger by adding|बढ़ाना|She augments her income by teaching.
authentic|a|true|real and proved to be so|प्रामाणिक|Experts said the letter was authentic.
avarice|n|greed|too much love of money|लालच|Avarice ruined the trader.
aversion|n|hate|a strong dislike|अरुचि, नफ़रत|He has an aversion to early mornings.
banal|a|dull|ordinary and boring|घिसा-पिटा|The film had a banal story.
belittle|v|insult|make someone seem small|नीचा दिखाना|Do not belittle a beginner.
belligerent|a|violent|ready to fight|झगड़ालू, आक्रामक|The belligerent driver shouted at everyone.
benevolent|a|kind|kind and wanting to help|दयालु, परोपकारी|A benevolent trust runs the school.
blatant|a|clear|done openly and without shame|खुल्लमखुल्ला|It was a blatant lie.
bolster|v|support|make stronger by giving support|मज़बूत करना, सहारा देना|The win bolstered the team’s hopes.
brevity|n|brief|the quality of being short|संक्षिप्तता|Brevity is the strength of this essay.
callous|a|cruel|not caring about the pain of others|संवेदनहीन|The callous guard laughed at them.
candid|a|honest|honest and direct|स्पष्टवादी|Give me your candid opinion.
capitulate|v|yield|stop fighting and give in|आत्मसमर्पण करना|The fort capitulated after a month.
capricious|a|change|changing without reason|मनमौजी|The weather in the hills is capricious.
castigate|v|scold|criticise or punish severely|कड़ी निंदा करना|The judge castigated the police.
catastrophe|n|disaster|a sudden and terrible disaster|भीषण आपदा|The flood was a catastrophe for the farmers.
chronic|a|time|lasting for a long time|पुराना, लंबे समय का|She has a chronic cough.
clandestine|a|secret|done in secret|गुप्त|They held a clandestine meeting at night.
coerce|v|force|make someone do something by force|मजबूर करना|He was coerced into signing the paper.
coherent|a|clear|clear and well connected|सुसंगत|Write a coherent paragraph.
commemorate|v|honour|remember a person or event with respect|याद में मनाना|The stamp commemorates the freedom fighters.
complacent|a|satisfied|too pleased with yourself to try harder|आत्मसंतुष्ट|Do not become complacent after one good mock.
comply|v|obey|do what a rule asks|पालन करना|All firms must comply with the law.
compulsory|a|needed|that must be done by rule|अनिवार्य|Helmets are compulsory.
concede|v|yield|admit that something is true or lost|मान लेना, स्वीकार करना|He conceded defeat before midnight.
conciliate|v|calm|win over an angry person|मनाना, सुलह कराना|The union leader tried to conciliate both sides.
condone|v|forgive|accept a wrong act without punishing it|अनदेखा करके माफ़ करना|The school does not condone cheating.
congenial|a|pleasant|pleasant and friendly|अनुकूल, मिलनसार|The office has a congenial mood.
conspicuous|a|clear|easily noticed|साफ़ दिखने वाला|The red poster was conspicuous.
contempt|n|hate|the feeling that someone deserves no respect|तिरस्कार|She looked at the cheat with contempt.
contentious|a|dispute|likely to cause an argument|विवादास्पद|Land is a contentious issue in the village.
convalesce|v|heal|get well slowly after an illness|बीमारी के बाद ठीक होना|He is convalescing at home.
conviction|n|sure|a strong belief|दृढ़ विश्वास|She spoke with conviction.
copious|a|many|large in quantity|प्रचुर|He took copious notes in class.
cordial|a|pleasant|warm and friendly|सौहार्दपूर्ण|The two countries have cordial relations.
corroborate|v|prove|support a statement with proof|पुष्टि करना|The camera corroborated her story.
credulous|a|trust|too ready to believe anything|भोला, आसानी से मानने वाला|The credulous man sent money to a stranger.
culminate|v|finish|reach the highest or final point|चरम पर पहुँचना|The protest culminated in a march.
culpable|a|guilty|deserving blame|दोषी|The owner was found culpable for the fire.
cumbersome|a|heavy|heavy and hard to handle|बोझिल, भारी-भरकम|The old machine is cumbersome.
curtail|v|less|cut short or reduce|कम करना, कटौती करना|The trip was curtailed by rain.
cynical|a|doubt|believing that people are selfish|दूसरों की नीयत पर शक करने वाला|He is cynical about political promises.
debacle|n|failure|a complete failure|करारी हार, विफलता|The match was a debacle for the home team.
decipher|v|find|work out the meaning of something hard to read|समझ लेना, कूट खोलना|No one can decipher this handwriting.
decorum|n|polite|polite and proper behaviour|मर्यादा, शिष्टाचार|Keep decorum in the courtroom.
defer|v|delay|put off to a later time|टालना, स्थगित करना|The bank deferred the interview.
deleterious|a|harm|harmful to health or progress|हानिकारक|Smoke has a deleterious effect on the lungs.
denounce|v|scold|say in public that something is wrong|सार्वजनिक निंदा करना|Leaders denounced the attack.
deplete|v|use|use up until little is left|ख़त्म करना, घटाना|Wells are depleting the ground water.
deplore|v|regret|feel or say that something is very bad|खेद या निंदा व्यक्त करना|We deplore the waste of food.
deride|v|mock|laugh at someone in an unkind way|मज़ाक उड़ाना|They derided his accent.
desolate|a|empty|empty and without people|सुनसान, उजाड़|We drove through a desolate valley.
deter|v|stop|make someone decide not to do something|रोकना, हतोत्साहित करना|Cameras deter thieves.
deteriorate|v|worse|become worse|बिगड़ना|His health deteriorated in summer.
detrimental|a|harm|causing harm|नुक़सानदेह|Lack of sleep is detrimental to memory.
didactic|a|teach|meant to teach a lesson|शिक्षाप्रद|The Panchatantra is a didactic work.
diligent|a|work|careful and hard-working|मेहनती|A diligent student checks each answer.
discern|v|see|see or understand with some effort|पहचानना, भाँपना|I could discern a boat in the fog.
disparage|v|insult|speak of someone as having little worth|अनादर करना|He disparages every new idea.
disparity|n|difference|a great difference|असमानता|There is a disparity in their pay.
disseminate|v|spread|spread news or ideas widely|फैलाना, प्रसार करना|Radio disseminates weather warnings.
dormant|a|asleep|not active now but able to become so|सुप्त, निष्क्रिय|The volcano has been dormant for years.
dubious|a|doubt|doubtful, not to be trusted|संदिग्ध|The offer looks dubious.
eccentric|a|odd|strange in behaviour|सनकी, अजीब|The eccentric artist painted his car daily.
eclectic|a|variety|taking from many different sources|विविध स्रोतों वाला|She has an eclectic taste in music.
efface|v|remove|rub out or remove completely|मिटाना|Time has effaced the writing on the stone.
elated|a|happy|very happy and excited|अति प्रसन्न|She was elated at her selection.
elicit|v|find|draw out an answer or a fact|निकलवाना|The question elicited a smile.
eloquent|a|speech|speaking in a way that moves people|वाक्पटु|Her eloquent speech won the debate.
emulate|v|copy|try to do as well as someone you admire|अनुकरण करना|Young players emulate their captain.
endorse|v|support|say in public that you support something|समर्थन करना|The party endorsed her name.
enigma|n|puzzle|a person or thing that is hard to understand|पहेली, रहस्य|The ancient script is still an enigma.
ephemeral|a|short|lasting a very short time|क्षणिक|Fame on the internet is ephemeral.
equanimity|n|calm|calmness in a hard time|धैर्य, समभाव|He took the bad news with equanimity.
equivocal|a|unclear|not clear on purpose|गोलमोल|The minister gave an equivocal reply.
eradicate|v|end|get rid of completely|जड़ से मिटाना|India eradicated polio.
erudite|a|learned|having great knowledge from study|विद्वान|The erudite professor knew six languages.
esoteric|a|few|understood only by a few people|केवल कुछ लोगों की समझ का, गूढ़|He writes on esoteric points of grammar.
euphoria|n|happy|a feeling of great joy|अत्यधिक ख़ुशी|There was euphoria after the World Cup win.
exacerbate|v|worse|make a bad thing even worse|और गंभीर बनाना|Hot wind exacerbated the forest fire.
exemplary|a|good|so good that others should copy it|अनुकरणीय|She was praised for exemplary courage.
exonerate|v|free|declare someone free from blame|निर्दोष ठहराना|New proof exonerated the clerk.
expedite|v|fast|make something happen faster|जल्दी कराना|Online forms expedite the process.
extol|v|praise|praise highly|गुणगान करना|The poem extols the beauty of Kashmir.
extravagant|a|waste|spending more than is needed|फ़िज़ूलख़र्च|An extravagant wedding left them in debt.
fallacy|n|mistake|a false idea that many believe|भ्रांति, ग़लत धारणा|It is a fallacy that more hours always mean more marks.
fastidious|a|careful|hard to please about small details|नुक्ताचीनी करने वाला|He is fastidious about clean shoes.
feasible|a|possible|possible and practical to do|व्यावहारिक, संभव|A bridge here is not feasible.
fervent|a|keen|having strong and warm feeling|उत्कट, जोशीला|She made a fervent appeal for peace.
fiasco|n|failure|a total failure, often funny or shameful|नाकामी|The show was a fiasco when the lights failed.
flamboyant|a|showy|bright and made to be noticed|भड़कीला|He wore a flamboyant jacket.
foster|v|support|help something grow|बढ़ावा देना|Games foster team spirit.
frugal|a|save|careful with money|मितव्ययी|A frugal life helped her save.
futile|a|useless|having no result|व्यर्थ|It is futile to argue with a machine.
garrulous|a|talk|talking too much about small things|बातूनी|The garrulous barber knew all the news.
germane|a|relevant|connected to the subject|प्रासंगिक|That point is not germane to the debate.
gregarious|a|social|liking to be with others|मिलनसार, झुंड में रहने वाला|Elephants are gregarious animals.
gullible|a|trust|easily cheated|आसानी से ठगा जाने वाला|Gullible buyers paid for a fake plan.
hackneyed|a|dull|used so often that it is not interesting|घिसा हुआ|Avoid hackneyed phrases in an essay.
hapless|a|unlucky|having bad luck|अभागा|The hapless passengers waited all night.
harbinger|n|future|a sign of what is coming|आगमन का सूचक|The first mango is a harbinger of summer.
haughty|a|proud|proud and unfriendly to others|अहंकारी|Her haughty manner kept people away.
hinder|v|stop|make it hard for someone to go on|बाधा डालना|Noise hinders my reading.
homage|n|honour|respect shown in public|श्रद्धांजलि|The nation paid homage to the soldiers.
hostile|a|enemy|unfriendly and ready to oppose|शत्रुतापूर्ण|The team faced a hostile crowd.
hypocrisy|n|false|saying one thing and doing another|पाखंड|Preaching honesty and taking bribes is hypocrisy.
impartial|a|fair|not favouring any side|निष्पक्ष|An umpire must be impartial.
impeccable|a|good|without any fault|त्रुटिहीन|Her record is impeccable.
impediment|n|block|something that slows or stops progress|अड़चन|Lack of money was no impediment to her.
imperative|a|needed|very important and urgent|अत्यावश्यक|It is imperative to read the instructions.
impetuous|a|rash|acting quickly without thinking|जल्दबाज़, उतावला|An impetuous guess costs a mark.
implicit|a|hidden|suggested but not said|निहित|There was an implicit warning in his voice.
impromptu|a|sudden|done without planning|बिना तैयारी का|He gave an impromptu speech.
inadvertent|a|mistake|not done on purpose|अनजाने में हुआ|It was an inadvertent error.
incessant|a|time|going on without a stop|लगातार|Incessant rain flooded the streets.
indigenous|a|local|belonging naturally to a place|स्वदेशी, देशज|The navy launched an indigenous ship.
indispensable|a|needed|too important to do without|अपरिहार्य|A phone has become indispensable.
inevitable|a|sure|certain to happen|अवश्यंभावी|After such play, defeat was inevitable.
infallible|a|sure|never making a mistake|जिससे कभी चूक न हो|No machine is infallible.
ingenious|a|clever|clever and showing new ideas|चतुराई भरा|She found an ingenious way to lift water.
innocuous|a|safe|not harmful|हानिरहित|It was an innocuous remark.
insipid|a|dull|without taste or interest|फीका, नीरस|The soup was insipid.
instigate|v|urge|make others start trouble|उकसाना|He was accused of instigating the fight.
intrepid|a|bold|without fear|निडर|The intrepid climber went on alone.
jeopardise|v|danger|put in danger|ख़तरे में डालना|One careless post can jeopardise a career.
jubilant|a|happy|very glad because of a success|हर्षित|Jubilant fans danced on the road.
judicious|a|wise|showing good judgement|विवेकपूर्ण|Make judicious use of your time.
laconic|a|brief|using very few words|कम शब्दों में कहने वाला|His laconic reply was “No”.
laudable|a|praise|deserving praise|प्रशंसनीय|Cleaning the lake is a laudable effort.
lenient|a|soft|not strict in punishing|नरम, उदार|The teacher was lenient with late homework.
lethargic|a|lazy|without energy|सुस्त|Hot afternoons make me lethargic.
loathe|v|hate|dislike with disgust|नफ़रत करना|I loathe waiting in a queue.
lucid|a|clear|easy to understand|सुबोध, स्पष्ट|He gave a lucid explanation.
lucrative|a|profit|bringing in a lot of money|लाभदायक|She left a lucrative job to teach.
malign|v|insult|say bad and untrue things about someone|बदनाम करना|He sued the man who maligned him.
mandatory|a|needed|ordered by law or rule|अनिवार्य|An identity card is mandatory at the centre.
meticulous|a|careful|very careful about every detail|बारीकी से काम करने वाला|He keeps meticulous accounts.
mitigate|v|less|make the effect of something less serious|प्रभाव कम करना|Trees mitigate the heat of cities.
mundane|a|dull|ordinary, of everyday life|साधारण, रोज़मर्रा का|Filing is a mundane task.
negligent|a|careless|not taking proper care|लापरवाह|The negligent nurse gave the wrong tablet.
nefarious|a|evil|wicked or against the law|दुष्टतापूर्ण|The gang’s nefarious plan failed.
novice|n|new|a person new to a skill|नौसिखिया|A novice should start with easy levels.
obliterate|v|ruin|destroy so that nothing is left|पूरी तरह मिटा देना|The storm obliterated the village.
obscure|a|unclear|hard to see or understand|अस्पष्ट, कम जाना हुआ|The poem has an obscure meaning.
obsolete|a|old|no longer in use|अप्रचलित|The telegram is obsolete now.
obstinate|a|stubborn|not willing to change a view|हठी|The obstinate boy refused to say sorry.
opulent|a|rich|rich and costly|वैभवशाली|The king lived in an opulent palace.
ostentatious|a|showy|meant to show off wealth|दिखावटी|The ostentatious house has gold taps.
ostracise|v|remove|keep someone out of a group|बहिष्कार करना|The village ostracised the family.
panacea|n|cure|a cure for every problem|रामबाण इलाज|Money is not a panacea.
paradox|n|puzzle|a statement that seems to go against itself but may be true|विरोधाभास|It is a paradox that resting more can help you do more.
paramount|a|first|more important than anything else|सर्वोपरि|Safety is paramount.
parsimonious|a|save|too unwilling to spend money|कंजूस|The parsimonious owner never fixed the roof.
perilous|a|danger|very dangerous|ख़तरनाक|They made a perilous journey by boat.
perplex|v|puzzle|make someone confused|उलझन में डालना|The last question perplexed everyone.
persevere|v|work|keep trying in spite of difficulty|डटे रहना|Those who persevere clear the exam.
pertinent|a|relevant|directly connected to the matter|प्रासंगिक, संबंधित|She asked a pertinent question.
plausible|a|possible|seeming likely to be true|विश्वास करने योग्य|His excuse was plausible.
pragmatic|a|wise|dealing with things in a practical way|व्यावहारिक|Take a pragmatic view of the cut-off.
precarious|a|danger|not safe or steady|अनिश्चित, डाँवाडोल|The ladder was in a precarious position.
precipitate|v|cause|make something bad happen suddenly|अचानक कारण बनना|The price rise precipitated a strike.
prodigal|a|waste|wasting money|अपव्ययी|The prodigal son spent all he had.
prolific|a|many|producing a lot|बहुत रचना या उत्पादन करने वाला|She is a prolific writer of stories.
prudent|a|wise|careful and sensible|समझदार|It is prudent to keep some savings.
quell|v|stop|put an end to something by force|दबा देना|The police quelled the riot.
ratify|v|approve|approve formally|औपचारिक मंज़ूरी देना|Parliament ratified the treaty.
rebuke|v|scold|speak to someone sharply for a fault|फटकारना|The coach rebuked him for coming late.
recluse|n|alone|a person who lives away from others|एकांतवासी|The writer became a recluse.
redundant|a|extra|more than is needed|अनावश्यक|“Return back” has a redundant word.
relinquish|v|yield|give up a right or post|छोड़ देना, त्यागना|He relinquished his claim to the land.
remorse|n|regret|deep regret for a wrong act|पछतावा|The thief showed no remorse.
replenish|v|fill|fill again|फिर से भरना|Rain replenishes the lakes.
repudiate|v|refuse|refuse to accept or support|अस्वीकार करना|He repudiated the charge.
rescind|v|cancel|take back a law or an order|रद्द करना, वापस लेना|The order was rescinded in a week.
resilient|a|strong|able to recover quickly|जल्दी उबरने वाला|The resilient town was rebuilt in a year.
reticent|a|quiet|not saying much|कम बोलने वाला|He is reticent about his family.
revere|v|honour|respect deeply|श्रद्धा रखना|The villagers revere the old teacher.
ruthless|a|cruel|without pity|निर्दयी|The ruthless king taxed the poor.
sagacious|a|wise|wise and far-sighted|दूरदर्शी, बुद्धिमान|The sagacious minister avoided a war.
sanguine|a|hope|hopeful that things will go well|आशावादी|She is sanguine about her chances.
scrupulous|a|honest|very careful to do what is right|ईमानदार और सावधान|A scrupulous trader gives the full weight.
serene|a|quiet|calm and peaceful|शांत, निर्मल|The lake was serene at dawn.
skeptical|a|doubt|not easily convinced|संशयी|I am skeptical of quick-money schemes.
spurious|a|false|false though it looks real|नक़ली|The police seized spurious medicines.
squander|v|waste|waste money or time|गँवाना, उड़ाना|He squandered an hour on one question.
stagnant|a|still|not moving or growing|ठहरा हुआ|Mosquitoes breed in stagnant water.
steadfast|a|faith|firm and not changing|अटल, दृढ़|She was steadfast in her aim.
stringent|a|strict|very strict|कड़ा|The bank has stringent rules for loans.
subjugate|v|win|bring under control by force|अधीन करना|The empire subjugated its neighbours.
substantiate|v|prove|give facts to prove something|प्रमाणित करना|Can you substantiate this claim?
succinct|a|brief|short and clear|संक्षिप्त और स्पष्ट|Write a succinct summary.
superfluous|a|extra|not needed because there is enough|फ़ालतू|Cut the superfluous lines from the essay.
surreptitious|a|secret|done quietly so that no one sees|चोरी-छिपे किया गया|He took a surreptitious look at his phone.
taciturn|a|quiet|speaking very little by nature|मितभाषी|The taciturn farmer only nodded.
tangible|a|real|that can be touched or clearly seen|ठोस, मूर्त|The plan brought tangible results.
tedious|a|dull|long and boring|उबाऊ|Copying the list was tedious.
tenacious|a|stubborn|holding on and not giving up|दृढ़, डटा रहने वाला|A tenacious player never stops running.
terse|a|brief|short in words, often rude|संक्षिप्त, रूखा|She sent a terse reply.
thwart|v|stop|stop a plan from working|विफल करना|The guards thwarted the robbery.
tranquil|a|quiet|quiet and restful|शांत, स्थिर|We stayed in a tranquil village.
transient|a|short|passing quickly|अस्थायी, क्षणभंगुर|The pain was transient.
trivial|a|small|of little importance|तुच्छ, मामूली|Do not fight over trivial matters.
turbulent|a|violent|full of sudden and violent change|अशांत, उथल-पुथल भरा|The 1940s were turbulent years.
ubiquitous|a|everywhere|found everywhere|सर्वव्यापी|Mobile phones are ubiquitous.
unanimous|a|agree|with everyone agreeing|सर्वसम्मत|The decision was unanimous.
unprecedented|a|new|never seen before|अभूतपूर्व|The city had unprecedented rain.
unscrupulous|a|evil|ready to do wrong to gain something|बेईमान|Unscrupulous agents sell fake tickets.
vacillate|v|change|keep changing your mind|डगमगाना, दुविधा में रहना|He vacillated between two careers.
venerate|v|honour|regard with deep respect|पूजना, आदर करना|People venerate the saint.
verbose|a|talk|using more words than needed|शब्दों से भरा|A verbose answer hides the point.
viable|a|possible|able to work or succeed|टिकाऊ, करने योग्य|Solar power is a viable choice here.
vindicate|v|prove|show that someone was right|सही साबित करना|The result vindicated her method.
volatile|a|change|likely to change suddenly|अस्थिर|Onion prices are volatile.
voracious|a|keen|wanting a lot of something, such as food or books|भुक्खड़, अत्यधिक चाह वाला|She is a voracious reader.
wane|v|less|become smaller or weaker|घटना, क्षीण होना|Interest in the show waned.
zealous|a|keen|full of energy for a cause|जोशीला|Zealous workers planted a thousand trees.
zenith|n|top|the highest point|शिखर, चरम बिंदु|The empire was at its zenith under Akbar.
`, 2);

export const DECK = [...SCHOOL, ...EXAM];

export const ONE_WORD_HI = {
  Astronomer: 'खगोलशास्त्री', Cannibal: 'नरभक्षी', Incorrigible: 'जो सुधर न सके', Bibliophile: 'पुस्तक-प्रेमी', Polyglot: 'बहुभाषी', Somnambulist: 'नींद में चलने वाला', Atheist: 'नास्तिक', Optimist: 'आशावादी',
  Archaeologist: 'पुरातत्वविद', Philatelist: 'डाक टिकट जमा करने वाला', Numismatist: 'सिक्के जमा करने वाला', Dermatologist: 'त्वचा का डॉक्टर', Ophthalmologist: 'आँखों का डॉक्टर', Cardiologist: 'दिल का डॉक्टर', Pedestrian: 'पैदल चलने वाला',
  Emigrant: 'अपना देश छोड़कर दूसरे देश में बसने वाला', Novice: 'नौसिखिया', Philanthropist: 'दानवीर, परोपकारी', Misanthrope: 'मानव जाति से नफ़रत करने वाला', Ambidextrous: 'दोनों हाथों से काम करने वाला', Recluse: 'एकांतवासी', Vegetarian: 'शाकाहारी',
  Democracy: 'लोकतंत्र', Autocracy: 'निरंकुश शासन', Oligarchy: 'कुछ लोगों का शासन', Bureaucracy: 'नौकरशाही', Anarchy: 'अराजकता', Regicide: 'राजा की हत्या', Fratricide: 'भाई की हत्या', Genocide: 'नरसंहार',
  Autobiography: 'आत्मकथा', Biography: 'जीवनी', Bibliography: 'संदर्भ ग्रंथ सूची', Extempore: 'बिना तैयारी का भाषण', Posthumous: 'मरणोपरांत', Panacea: 'रामबाण इलाज', Hydrophobia: 'पानी का डर', Acrophobia: 'ऊँचाई का डर', Claustrophobia: 'बंद जगह का डर',
  Invisible: 'अदृश्य', Inaudible: 'जो सुनाई न दे', Illegible: 'जो पढ़ा न जा सके', Inevitable: 'अवश्यंभावी', Invincible: 'अजेय', Fragile: 'नाज़ुक', Inflammable: 'ज्वलनशील',
  Apiary: 'मधुमक्खी पालने की जगह', Aviary: 'पक्षीशाला', Aquarium: 'मछलीघर', Hangar: 'विमान रखने की जगह', Arsenal: 'शस्त्रागार', Granary: 'अन्न भंडार', Mortuary: 'मुर्दाघर', Archive: 'अभिलेखागार',
  Amphibian: 'उभयचर', Biennial: 'दो साल में एक बार होने वाला', Annual: 'सालाना', Centenary: 'शताब्दी', Antonym: 'विलोम शब्द', Palindrome: 'उल्टा-सीधा एक जैसा पढ़ा जाने वाला', Contemporary: 'समकालीन',
  Biology: 'जीव विज्ञान', Psychology: 'मनोविज्ञान', Etymology: 'शब्दों की उत्पत्ति का अध्ययन', Antidote: 'विष की काट', Ephemeral: 'क्षणिक', Omnipresent: 'सर्वव्यापी', Omniscient: 'सर्वज्ञ', Omnipotent: 'सर्वशक्तिमान'
};

export const IDIOM_HI = {
  'a piece of cake': 'बहुत आसान काम', 'break the ice': 'बातचीत की शुरुआत करना', 'hit the nail on the head': 'बिल्कुल सही बात कहना', 'once in a blue moon': 'बहुत कम, कभी-कभार', 'burn the midnight oil': 'देर रात तक काम करना',
  'let the cat out of the bag': 'राज़ खोल देना', 'at the eleventh hour': 'बिल्कुल आख़िरी समय पर', 'beat around the bush': 'मुद्दे की बात न करके घुमाना', 'cost an arm and a leg': 'बहुत महँगा होना', 'turn a deaf ear': 'अनसुना कर देना',
  'bite the bullet': 'मुश्किल का हिम्मत से सामना करना', 'call it a day': 'उस दिन का काम बंद करना', 'a blessing in disguise': 'बुरी लगने वाली बात जो अच्छी निकले', 'add fuel to the fire': 'आग में घी डालना', 'back to square one': 'फिर से शुरुआत पर लौटना',
  'bury the hatchet': 'झगड़ा ख़त्म करना', 'by leaps and bounds': 'बहुत तेज़ी से, दिन दूनी रात चौगुनी', 'cry over spilt milk': 'जो हो चुका उस पर पछताना', 'get cold feet': 'घबराकर पीछे हटना', 'in black and white': 'लिखित रूप में',
  'keep an eye on': 'नज़र रखना', 'kill two birds with one stone': 'एक तीर से दो निशाने', 'leave no stone unturned': 'कोई कसर न छोड़ना', 'make both ends meet': 'मुश्किल से गुज़ारा करना', 'nip in the bud': 'शुरुआत में ही रोक देना',
  'on cloud nine': 'बहुत ख़ुश होना', 'pull someone’s leg': 'मज़ाक में छेड़ना', 'rain cats and dogs': 'मूसलाधार बारिश होना', 'red-handed': 'रंगे हाथों', 'sit on the fence': 'किसी का पक्ष न लेना',
  'spill the beans': 'गुप्त बात बता देना', 'take with a pinch of salt': 'पूरा भरोसा न करना', 'the ball is in your court': 'अब फ़ैसला तुम्हें करना है', 'the last straw': 'वह आख़िरी बात जिसके बाद सहना मुश्किल हो', 'throw in the towel': 'हार मान लेना',
  'under the weather': 'थोड़ा बीमार', 'a white elephant': 'महँगी पर बेकार चीज़', 'an apple of discord': 'झगड़े की जड़', 'at sixes and sevens': 'अस्त-व्यस्त', 'blow one’s own trumpet': 'अपने मुँह मियाँ मिट्ठू बनना',
  'burn one’s fingers': 'जल्दबाज़ी का नुक़सान उठाना', 'a wild goose chase': 'बेकार की खोज', 'build castles in the air': 'हवाई क़िले बनाना', 'cut a sorry figure': 'बुरा प्रभाव छोड़ना', 'play second fiddle': 'दूसरे दर्जे की भूमिका निभाना',
  'turn over a new leaf': 'नई अच्छी शुरुआत करना', 'steal the show': 'सबका ध्यान खींच लेना', 'smell a rat': 'गड़बड़ी का शक होना', 'through thick and thin': 'सुख-दुख में साथ', 'to the letter': 'अक्षरशः, हर बात में',
  'barking up the wrong tree': 'ग़लत व्यक्ति या चीज़ के पीछे पड़ना', 'between a rock and a hard place': 'आगे कुआँ पीछे खाई', 'call the shots': 'फ़ैसले अपने हाथ में रखना', 'cut corners': 'समय या पैसा बचाने के लिए घटिया काम करना', 'down to earth': 'सादा और व्यावहारिक',
  'face the music': 'अपने किए का नतीजा भुगतना', 'go the extra mile': 'उम्मीद से ज़्यादा मेहनत करना', 'in the same boat': 'एक जैसी मुश्किल में', 'jump the gun': 'समय से पहले कदम उठाना', 'keep one’s chin up': 'मुश्किल में हिम्मत रखना',
  'miss the boat': 'देर करके मौक़ा गँवाना', 'under your nose': 'ठीक आँखों के सामने', 'out of the blue': 'अचानक', 'pull strings': 'जान-पहचान से काम निकलवाना', 'see eye to eye': 'पूरी तरह सहमत होना',
  'speak of the devil': 'नाम लिया और आ गया', 'take the bull by the horns': 'समस्या का सीधा सामना करना', 'the tip of the iceberg': 'बड़ी समस्या का छोटा सा दिखता हिस्सा', 'twist someone’s arm': 'ज़ोर देकर मनवाना', 'water under the bridge': 'बीती बात जो अब मायने नहीं रखती'
};
