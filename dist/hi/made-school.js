/* Hindi for the class 1 to 12 questions that school-generators.js makes on the phone, written by hand.
 *
 * Hindi verbs follow the gender of the thing that is counted (कितने आम, कितनी पतंगें), so a question about things is written once and
 * spelled out for every thing: THINGS is the word, THINGS-OF the form before का/में/से, and [े|ी] the ending for a male|female word.
 * KEEP is the container in the same way: BOX in "in a box", BOXES for many, BOXES-OF before में, and <े|ी> for its ending. */
const THINGS = [
  ['mangoes', 'आम', 'आमों', 0], ['marbles', 'कंचे', 'कंचों', 0], ['stickers', 'स्टिकर', 'स्टिकरों', 0], ['shells', 'सीपियाँ', 'सीपियों', 1],
  ['buttons', 'बटन', 'बटनों', 0], ['pencils', 'पेंसिलें', 'पेंसिलों', 1], ['kites', 'पतंगें', 'पतंगों', 1], ['beads', 'मोती', 'मोतियों', 0],
  ['stamps', 'डाक टिकट', 'डाक टिकटों', 0], ['balloons', 'गुब्बारे', 'गुब्बारों', 0], ['toffees', 'टॉफ़ियाँ', 'टॉफ़ियों', 1], ['cards', 'कार्ड', 'कार्डों', 0]
];
const KEEP = [
  ['basket', 'baskets', 'टोकरी', 'टोकरियाँ', 'टोकरियों', 1], ['jar', 'jars', 'जार', 'जार', 'जारों', 0], ['box', 'boxes', 'डिब्बे', 'डिब्बे', 'डिब्बों', 0],
  ['bag', 'bags', 'थैले', 'थैले', 'थैलों', 0], ['tin', 'tins', 'टिन के डिब्बे', 'टिन के डिब्बे', 'टिन के डिब्बों', 0], ['tray', 'trays', 'ट्रे', 'ट्रे', 'ट्रे', 1]
];
const ending = (text, marks, female) => text.replace(marks, (_, m, f) => female ? f : m);
const things = (en, hi) => THINGS.map(([word, many, of, female]) => [en.replace(/THINGS/g, word),
  ending(hi, /\[([^\]|]*)\|([^\]]*)\]/g, female).replace(/THINGS-OF/g, of).replace(/THINGS/g, many)]);
const kept = (en, hi) => KEEP.flatMap(([one, more, inOne, many, inMany, female]) => things(en.replace(/BOXES/g, more).replace(/BOX/g, one),
  ending(hi, /<([^>|]*)\|([^>]*)>/g, female).replace(/BOXES-OF/g, inMany).replace(/BOXES/g, many).replace(/BOX/g, inOne)));
/* The same sentence for a few words: each(['Mon', 'सोमवार'], …) fills WORD. */
const each = (words, en, hi) => words.map(([a, b, c = b]) => [en.replace(/WORD/g, a), hi.replace(/WORD-OF/g, c).replace(/WORD/g, b)]);

const PLACES = [['ones', 'इकाई'], ['tens', 'दहाई'], ['hundreds', 'सैकड़ा', 'सैकड़े'], ['thousands', 'हज़ार'], ['ten thousands', 'दस हज़ार'], ['lakhs', 'लाख']];
const WEEK = [['Sunday', 'रविवार'], ['Monday', 'सोमवार'], ['Tuesday', 'मंगलवार'], ['Wednesday', 'बुधवार'], ['Thursday', 'गुरुवार'], ['Friday', 'शुक्रवार'], ['Saturday', 'शनिवार']];
const READ = [['Mon', 'सोमवार'], ['Tue', 'मंगलवार'], ['Wed', 'बुधवार'], ['Thu', 'गुरुवार'], ['Fri', 'शुक्रवार']];
const LAND = [['garden', 'एक बगीचा', 'एक वर्गाकार बगीचे'], ['field', 'एक खेत', 'एक वर्गाकार खेत'], ['carpet', 'एक कालीन', 'एक वर्गाकार कालीन'], ['poster', 'एक पोस्टर', 'एक वर्गाकार पोस्टर'], ['playground', 'खेल का एक मैदान', 'खेल के एक वर्गाकार मैदान']];
const MEET = [['a meeting', 'एक बैठक'], ['a wedding', 'एक शादी'], ['a reunion', 'एक मिलन समारोह'], ['a club evening', 'क्लब की एक शाम']];

export default [
  // Names
  ['Aarav', 'आरव'], ['Diya', 'दीया'], ['Rohan', 'रोहन'], ['Isha', 'ईशा'], ['Kabir', 'कबीर'], ['Meera', 'मीरा'], ['Arjun', 'अर्जुन'], ['Sana', 'सना'], ['Vikram', 'विक्रम'], ['Priya', 'प्रिया'],
  ['Nikhil', 'निखिल'], ['Kavya', 'काव्या'], ['Imran', 'इमरान'], ['Neha', 'नेहा'], ['Rahul', 'राहुल'], ['Anjali', 'अंजलि'], ['Sameer', 'समीर'], ['Pooja', 'पूजा'], ['Dev', 'देव'], ['Ritu', 'रितु'],
  // Things in the shop
  ['pencil', 'पेंसिल'], ['notebook', 'कॉपी'], ['ball', 'गेंद'], ['cap', 'टोपी'], ['toy car', 'खिलौना कार'], ['water bottle', 'पानी की बोतल'], ['kite', 'पतंग'], ['paint box', 'रंगों का डिब्बा'],
  // Groups for "Which one does not belong?"
  ['animals', 'जानवर'], ['fruits', 'फल'], ['colours', 'रंग'], ['vehicles', 'वाहन'], ['birds', 'पक्षी'], ['furniture', 'फ़र्नीचर'], ['vegetables', 'सब्ज़ियाँ'], ['shapes', 'आकृतियाँ'],
  ['Dog', 'कुत्ता'], ['Cow', 'गाय'], ['Lion', 'शेर'], ['Goat', 'बकरी'], ['Horse', 'घोड़ा'], ['Tiger', 'बाघ'],
  ['Apple', 'सेब'], ['Mango', 'आम'], ['Banana', 'केला'], ['Grape', 'अंगूर'], ['Papaya', 'पपीता'], ['Guava', 'अमरूद'],
  ['Red', 'लाल'], ['Blue', 'नीला'], ['Green', 'हरा'], ['Yellow', 'पीला'], ['Pink', 'गुलाबी'], ['Brown', 'भूरा'],
  ['Bus', 'बस'], ['Car', 'कार'], ['Train', 'ट्रेन'], ['Scooter', 'स्कूटर'], ['Truck', 'ट्रक'], ['Van', 'वैन'],
  ['Parrot', 'तोता'], ['Crow', 'कौआ'], ['Sparrow', 'गौरैया'], ['Pigeon', 'कबूतर'], ['Eagle', 'बाज़'], ['Duck', 'बत्तख'],
  ['Chair', 'कुर्सी'], ['Table', 'मेज़'], ['Bed', 'पलंग'], ['Sofa', 'सोफ़ा'], ['Desk', 'डेस्क'], ['Stool', 'स्टूल'],
  ['Carrot', 'गाजर'], ['Potato', 'आलू'], ['Onion', 'प्याज़'], ['Cabbage', 'पत्तागोभी'], ['Radish', 'मूली'], ['Peas', 'मटर'],
  ['Circle', 'वृत्त'], ['Square', 'वर्ग'], ['Triangle', 'त्रिभुज'], ['Rectangle', 'आयत'], ['Oval', 'अंडाकार'], ['Hexagon', 'षट्भुज'],
  // Units on their own. "15 m" has no word of two letters, so i18n.js never looks it up.
  ['{#} cm', '{#} सेमी'],

  // add
  ...things('{0} has {1} THINGS and {2} has {3}. How many THINGS are there altogether?', '{0} के पास {1} THINGS हैं और {2} के पास {3} THINGS हैं। दोनों के पास कुल कितन[े|ी] THINGS हैं?'),
  ...things('{0} has {1} THINGS and {2} has {3}. They find {4} more. How many THINGS are there altogether?', '{0} के पास {1} THINGS हैं और {2} के पास {3} THINGS हैं। उन्हें {4} THINGS और मिलत[े|ी] हैं। अब कुल कितन[े|ी] THINGS हैं?'),
  ...kept('There are {0} THINGS in one BOX and {1} in another. How many THINGS in all?', 'एक BOX में {0} THINGS हैं। एक और BOX में {1} THINGS हैं। कुल कितन[े|ी] THINGS हैं?'),
  ['Count on or add the ones first, then the tens: {0}.', 'आगे गिनें, या पहले इकाइयाँ और फिर दहाइयाँ जोड़ें: {0}।'],
  ['Add the ones first, then the tens: {0} + {1} = {2}.', 'पहले इकाइयाँ जोड़ें, फिर दहाइयाँ: {0} + {1} = {2}।'],

  // sub
  ...things('{0} had {1} THINGS and gave away {2}. How many are left?', '{0} के पास {1} THINGS थ[े|ीं]। उनमें से {2} किसी को देने के बाद कितन[े|ी] THINGS बच[े|ीं]?'),
  ...kept('A BOX holds {0} THINGS. {1} are already inside. How many more fit?', 'एक BOX में कुल {0} THINGS आ सकत[े|ी] हैं। उसमें {1} रखने के बाद और कितन[े|ी] THINGS आएँग[े|ी]?'),
  ...things('{0} counted {1} THINGS on Saturday and {2} on Sunday. How many more were there on Saturday?', '{0} ने शनिवार को {1} THINGS गिन[े|ीं] और रविवार को {2}। शनिवार को कितन[े|ी] THINGS ज़्यादा थ[े|ीं]?'),
  ['“How many more” means subtract: {0} − {1} = {2}.', '“कितना ज़्यादा” जानने के लिए घटाते हैं: {0} − {1} = {2}।'],

  // bond
  ['Count on from {0} to {1}. That is {2} steps.', '{0} से {1} तक आगे गिनें। कुल कदम: {2}।'],
  ['Count on from {0} to {1}: {2} steps.', '{0} से {1} तक आगे गिनें। कुल कदम: {2}।'],
  ...things('A tray has {0} places. {1} have THINGS in them. How many places are empty?', 'एक ट्रे में {0} खाने हैं। उनमें से {1} में THINGS रख[े|ी] हैं। कितने खाने खाली हैं?'),
  ...things('{0} wants {1} THINGS and has {2}. How many more are needed?', '{0} को {1} THINGS चाहिए, पर अभी {2} ही हैं। और कितन[े|ी] THINGS चाहिए?'),
  ...things('{0} wants {1} THINGS and has 1. How many more are needed?', '{0} को {1} THINGS चाहिए, पर अभी 1 ही है। और कितन[े|ी] THINGS चाहिए?'),

  // between
  ['Which is the biggest: {0}?', 'इनमें सबसे बड़ी संख्या कौन-सी है: {0}?'],
  ['Which is the smallest: {0}?', 'इनमें सबसे छोटी संख्या कौन-सी है: {0}?'],
  ['Compare the tens first, then the ones. {0} is the biggest.', 'पहले दहाई के अंक देखें, फिर इकाई के। सबसे बड़ी संख्या {0} है।'],
  ['Compare the tens first, then the ones. {0} is the smallest.', 'पहले दहाई के अंक देखें, फिर इकाई के। सबसे छोटी संख्या {0} है।'],
  ['Count on one more from {0} to reach {1}.', '{0} से एक आगे गिनें, तो {1} आता है।'],
  ['Count back one step from {0} to reach {1}.', '{0} से एक पीछे गिनें, तो {1} आता है।'],

  // days
  ...each(WEEK, 'Count on {0} from WORD: {1}.', 'WORD से {0} दिन आगे गिनें: {1}।'),
  ['It is 1 o’clock. What hour will it be {0} hour later?', 'अभी 1 बजा है। {0} घंटे बाद कितने बजेंगे?'],
  ['It is 1 o’clock. What hour will it be {0} hours later?', 'अभी 1 बजा है। {0} घंटे बाद कितने बजेंगे?'],
  ['Count on {0} from {1} around the clock.', 'घड़ी पर {1} से शुरू करें और {0} घंटे आगे गिनें।'],
  ['{0} has these coins: {1}. How much money is that?', '{0} के पास ये सिक्के हैं: {1}। कुल कितने रुपये हैं?'],

  // place
  ...PLACES.map(([en, hi]) => ['{#} ' + en, '{#} ' + hi]),
  ...each(PLACES, 'What is the value of the digit {0} in the WORD place of {1}?', '{1} में WORD-OF के स्थान पर लिखे अंक {0} का स्थानीय मान क्या है?'),
  ...each(PLACES, '{0} in the WORD place means {1} = {2}.', 'WORD-OF के स्थान पर {0} का मान है: {1} = {2}।'),
  ...each(PLACES, 'Only the WORD digit goes up by 1.', 'केवल WORD-OF का अंक 1 बढ़ता है।'),
  ['What is {0} more than {1}?', '{1} से {0} ज़्यादा कौन-सी संख्या है?'],
  ['What is 100 more than {1}?', '{1} से 100 ज़्यादा कौन-सी संख्या है?'],
  ['Which number has {0}?', 'किस संख्या में {0} हैं?'],
  ['Which number has {0} and {1}?', 'किस संख्या में {0} और {1} हैं?'],
  ['Put each digit in its place: {0}.', 'हर अंक को उसके स्थान पर लिखें: {0}।'],
  ['Round {0} to the nearest 10.', '{0} को सबसे पास की दहाई (10) तक पूर्णांकित करें।'],
  ['Round {0} to the nearest 100.', '{0} को सबसे पास के सैकड़े (100) तक पूर्णांकित करें।'],
  ['Round {0} to the nearest 1,000.', '{0} को सबसे पास के हज़ार (1,000) तक पूर्णांकित करें।'],
  ['Round {0} to the nearest 10,000.', '{0} को सबसे पास के दस हज़ार (10,000) तक पूर्णांकित करें।'],
  ['Round {0} to the nearest 1,00,000.', '{0} को सबसे पास के लाख (1,00,000) तक पूर्णांकित करें।'],
  ['Look at the digit to the right. {0} is closest to {1}.', 'जिस स्थान तक पूर्णांकित करना है, उसके दाईं ओर का अंक देखें। {0} के सबसे पास {1} है।'],

  // mul
  ...kept('There are {0} THINGS in each BOX. How many THINGS are in {1} BOXES?', 'हर BOX में {0} THINGS हैं। {1} BOXES-OF में कुल कितन[े|ी] THINGS हैं?'),
  ['{0} lots of {1}: count up in {2}s, or use {3} × {4} = {5}.', '{1} को {0} बार लें: {2}-{2} करके गिनें, या {3} × {4} = {5} लिखें।'],
  ['Chairs are set out in {0} rows of {1}. How many chairs are there?', 'कुर्सियाँ {0} पंक्तियों में लगी हैं। हर पंक्ति में {1} कुर्सियाँ हैं। कुल कितनी कुर्सियाँ हैं?'],
  ['Rows × chairs in a row = {0} × {1} = {2}.', 'पंक्तियाँ × हर पंक्ति की कुर्सियाँ = {0} × {1} = {2}।'],
  ...each([['bus', 'एक बस एक बार में {0} लोगों को ले जाती'], ['van', 'एक वैन एक बार में {0} लोगों को ले जाती'], ['boat', 'एक नाव एक बार में {0} लोगों को ले जाती'], ['train coach', 'ट्रेन का एक डिब्बा एक बार में {0} लोगों को ले जाता']], 'A WORD carries {0} people. How many people can {1} trips carry?', 'WORD है। {1} चक्करों में कुल कितने लोग जा सकते हैं?'),
  ['Trips × people on each trip: {0} × {1} = {2}.', 'चक्कर × हर चक्कर के लोग: {0} × {1} = {2}।'],

  // div
  ...kept('{0} THINGS are packed {1} to a BOX. How many are left over?', '{0} THINGS हैं। हर BOX में {1} THINGS रखते हैं। आख़िर में कितन[े|ी] THINGS बच जाएँग[े|ी]?'),
  ...kept('{0} THINGS are packed {1} to a BOX. How many BOXES are completely full?', '{0} THINGS हैं। हर BOX में {1} THINGS रखते हैं। कितन<े|ी> BOXES पूर<े|ी> भरेंग<े|ी>?'),
  ['{0} = {1} × {2} + {3}, so {4} are left.', '{0} = {1} × {2} + {3}, इसलिए शेष {4} है।'],
  ['{0} × {1} = {2}, and the {3} left over do not fill another.', '{0} × {1} = {2}। शेष {3} है, जो एक और भरने के लिए कम है।'],
  ['{0} children ride in cars that seat {1}. How many cars are needed?', '{0} बच्चे कारों से जा रहे हैं। हर कार में {1} बच्चे बैठ सकते हैं। कितनी कारें चाहिए?'],
  ['{0} full cars hold {1}. The other {2} need one more car.', '{0} भरी हुई कारों में {1} बच्चे बैठते हैं। बाकी {2} के लिए एक और कार चाहिए।'],
  ...things('{0} THINGS are shared equally among {1} children. How many does each get?', '{0} THINGS {1} बच्चों में बराबर-बराबर बाँट[े|ी] जात[े|ी] हैं। हर बच्चे को कितन[े|ी] THINGS मिलेंग[े|ी]?'),
  ...things('{0} puts {1} THINGS into bags of {2}. How many bags are filled?', '{0} ने {1} THINGS थैलियों में रख[े|ीं], हर थैली में {2}। कितनी थैलियाँ भर गईं?'),

  // measure
  ['A ribbon is {0} cm long. {1} cm is cut off. How much is left?', 'एक रिबन {0} सेमी लंबा है। उसमें से {1} सेमी काट लिया गया। कितना रिबन बचा?'],
  ['A rope is {0} m long. {1} m is cut off. How much is left?', 'एक रस्सी {0} मी लंबी है। उसमें से {1} मी काट ली गई। कितनी रस्सी बची?'],
  ['A stick is {0} cm long. {1} cm is cut off. How much is left?', 'एक छड़ी {0} सेमी लंबी है। उसमें से {1} सेमी काट ली गई। कितनी छड़ी बची?'],
  ['Take off the piece that was cut: {0} − {1} = {2} cm.', 'कटा हुआ टुकड़ा घटाएँ: {0} − {1} = {2} सेमी।'],
  ['Take off the piece that was cut: {0} − {1} = {2} m.', 'कटा हुआ टुकड़ा घटाएँ: {0} − {1} = {2} मी।'],
  ...each([['the length of a pencil', 'पेंसिल की लंबाई'], ['the width of your hand', 'अपनी हथेली की चौड़ाई'], ['the length of an eraser', 'रबड़ की लंबाई']],
    'Which unit is best for measuring WORD, if the choices are cm, m, km and kg?', 'WORD नापने के लिए कौन-सी इकाई सबसे सही है: सेमी (cm), मी (m), किमी (km) या किग्रा (kg)?'),
  ['Small lengths are measured in centimetres.', 'छोटी लंबाई सेंटीमीटर (cm) में नापी जाती है।'],

  // pict
  ...each(READ, 'Each ● stands for {0} books: {1}. How many books were read on WORD?', 'हर ● का मतलब {0} किताबें हैं: {1}। WORD को कितनी किताबें पढ़ी गईं?'),
  ['Count the dots, then use the key: {0} × {1} = {2} books.', 'उस दिन के बिंदु गिनें। हर बिंदु का मतलब {1} किताबें हैं: {0} × {1} = {2} किताबें।'],
  ['Count all the dots, then use the key: {0} × {1} = {2} books.', 'सारे बिंदु गिनें। हर बिंदु का मतलब {1} किताबें हैं: {0} × {1} = {2} किताबें।'],

  // time
  ['A film starts at {0} and ends at {1}. How many minutes long is it?', 'एक फ़िल्म {0} बजे शुरू होती है और {1} बजे ख़त्म होती है। फ़िल्म कितने मिनट की है?'],
  ['{0} leaves home at {1} and walks for {2} minutes. What time is it on arrival?', '{0} ने {1} बजे घर से पैदल चलना शुरू किया। पहुँचने में {2} मिनट लगे। पहुँचने पर क्या समय हुआ?'],

  // money
  ...each([['pencil', 'एक पेंसिल', 'ऐसी {1} पेंसिलों'], ['notebook', 'एक कॉपी', 'ऐसी {1} कॉपियों'], ['ball', 'एक गेंद', 'ऐसी {1} गेंदों'], ['cap', 'एक टोपी', 'ऐसी {1} टोपियों'], ['toy car', 'एक खिलौना कार', 'ऐसी {1} कारों'],
    ['water bottle', 'पानी की एक बोतल', 'ऐसी {1} बोतलों'], ['kite', 'एक पतंग', 'ऐसी {1} पतंगों'], ['paint box', 'रंगों के एक डिब्बे', 'ऐसे {1} डिब्बों']],
    'A WORD costs {0}. What do {1} of them cost?', 'WORD का दाम {0} है। WORD-OF का कुल दाम कितना होगा?'),
  ...each([['pencils', '{1} पेंसिलें खरीदीं', 'पेंसिल'], ['notebooks', '{1} कॉपियाँ खरीदीं', 'कॉपी'], ['balls', '{1} गेंदें खरीदीं', 'गेंद'], ['caps', '{1} टोपियाँ खरीदीं', 'टोपी'], ['toy cars', '{1} खिलौना कारें खरीदीं', 'कार'],
    ['water bottles', 'पानी की {1} बोतलें खरीदीं', 'बोतल'], ['kites', '{1} पतंगें खरीदीं', 'पतंग'], ['paint boxes', 'रंगों के {1} डिब्बे खरीदे', 'डिब्बे']],
    '{0} buys {1} WORD at {2} each and pays with {3}. How much change is due?', '{0} ने WORD। एक WORD-OF का दाम {2} है। दुकानदार को {3} दिए। कितने रुपये वापस मिलेंगे?'),
  ['A {0} costs {1} and a {2} costs {3}. What is the total bill?', 'एक {0} का दाम {1} है और एक {2} का दाम {3} है। दोनों का कुल दाम कितना है?'],
  ['A paint box costs {1} and a {2} costs {3}. What is the total bill?', 'रंगों के एक डिब्बे का दाम {1} है और एक {2} का दाम {3} है। दोनों का कुल दाम कितना है?'],
  ['A {0} costs {1} and a paint box costs {3}. What is the total bill?', 'एक {0} का दाम {1} है और रंगों के एक डिब्बे का दाम {3} है। दोनों का कुल दाम कितना है?'],
  ['A water bottle costs {1} and a {2} costs {3}. What is the total bill?', 'पानी की एक बोतल का दाम {1} है और एक {2} का दाम {3} है। दोनों का कुल दाम कितना है?'],
  ['A {0} costs {1} and a water bottle costs {3}. What is the total bill?', 'एक {0} का दाम {1} है और पानी की एक बोतल का दाम {3} है। दोनों का कुल दाम कितना है?'],
  ['A paint box costs {1} and a water bottle costs {3}. What is the total bill?', 'रंगों के एक डिब्बे का दाम {1} है और पानी की एक बोतल का दाम {3} है। दोनों का कुल दाम कितना है?'],
  ['A water bottle costs {1} and a paint box costs {3}. What is the total bill?', 'पानी की एक बोतल का दाम {1} है और रंगों के एक डिब्बे का दाम {3} है। दोनों का कुल दाम कितना है?'],
  ['Multiply the price by how many: {0} × {1} = {2}.', 'एक के दाम को चीज़ों की संख्या से गुणा करें: {0} × {1} = {2}।'],
  ['Cost {0}. Change = {1} − {2} = {3}.', 'कुल दाम {0} है। वापस मिलेंगे: {1} − {2} = {3}।'],

  // perim
  ...each(LAND, 'A WORD is {0} m long and {1} m wide. What is its perimeter?', 'WORD {0} मी लंबा और {1} मी चौड़ा है। उसका परिमाप कितना है?'),
  ...each(LAND, 'A WORD is {0} m long and {1} m wide. What is its area?', 'WORD {0} मी लंबा और {1} मी चौड़ा है। उसका क्षेत्रफल कितना है?'),
  ...each(LAND, 'A square WORD has a perimeter of {0} m. How long is one side?', 'WORD-OF का परिमाप {0} मी है। उसकी एक भुजा कितनी लंबी है?'),
  ['A rectangle has an area of {0} cm² and is {1} cm wide. How long is it?', 'एक आयत का क्षेत्रफल {0} सेमी² और चौड़ाई {1} सेमी है। उसकी लंबाई कितनी है?'],
  ['A square has 4 equal sides: {0} = {1} m.', 'वर्ग की चारों भुजाएँ बराबर होती हैं: {0} = {1} मी।'],
  ['Area = length × width = {0} × {1} = {2} m².', 'क्षेत्रफल = लंबाई × चौड़ाई = {0} × {1} = {2} मी²।'],

  // factor
  ['{0} × {1} = {2}, so {3} goes with {4}.', '{0} × {1} = {2}, इसलिए {4} का जोड़ीदार {3} है।'],
  ['Which of these is a multiple of {0}: {1}?', 'इनमें से कौन-सी संख्या {0} का गुणज है: {1}?'],
  ['{0} is in the {1} times table: {2} × {3} = {4}.', '{1} के पहाड़े में {0} आता है: {2} × {3} = {4}।'],
  ['The largest number that divides both is {0}.', 'दोनों को पूरा-पूरा भाग देने वाली सबसे बड़ी संख्या {0} है।'],

  // fracOf and fracOps
  ['Divide {0} into {1} equal parts of {2}. One part is {3}.', '{0} को {1} बराबर भागों में बाँटें। एक भाग {3} है।'],
  ['Divide {0} into {1} equal parts of {2}. Take {3} of them: {4}.', '{0} को {1} बराबर भागों में बाँटें। हर भाग {2} का होगा। ऐसे {3} भाग लें: {4}।'],
  ...things('{0} gives away {1} of {2} THINGS. How many are left?', '{0} के पास {2} THINGS थ[े|ीं]। उनका {1} भाग किसी को दे दिया। कितन[े|ी] THINGS बच[े|ीं]?'),
  ['Given away: {0}. Left: {1} − {2} = {3}.', 'दिया गया भाग: {0}। बाकी: {1} − {2} = {3}।'],
  ['Use a common denominator: {0}.', 'दोनों भिन्नों का हर समान बनाकर हल करें: {0}।'],
  ['Multiply the tops and the bottoms: {0}.', 'अंश को अंश से और हर को हर से गुणा करें: {0}।'],
  ['Turn the second fraction over and multiply: {0}.', 'दूसरी भिन्न को उलटकर गुणा करें: {0}।'],

  // dec
  ['How many m are there in {0} km?', '{0} किलोमीटर में कितने मीटर होते हैं?'],
  ['How many g are there in {0} kg?', '{0} किलोग्राम में कितने ग्राम होते हैं?'],
  ['How many cm are there in {0} m?', '{0} मीटर में कितने सेंटीमीटर होते हैं?'],
  ['How many mL are there in {0} litres?', '{0} लीटर में कितने मिलीलीटर होते हैं?'],
  ['1 km = {0} m, so multiply: {1} = {2}.', '1 किलोमीटर = {0} मीटर, इसलिए गुणा करें: {1} = {2}।'],
  ['1 kg = {0} g, so multiply: {1} = {2}.', '1 किलोग्राम = {0} ग्राम, इसलिए गुणा करें: {1} = {2}।'],
  ['1 m = {0} cm, so multiply: {1} = {2}.', '1 मीटर = {0} सेंटीमीटर, इसलिए गुणा करें: {1} = {2}।'],
  ['1 litre = {0} mL, so multiply: {1} = {2}.', '1 लीटर = {0} मिलीलीटर, इसलिए गुणा करें: {1} = {2}।'],

  // capacity and litres
  ['How many {0} mL glasses can be filled from {1} litre of juice?', '{1} लीटर जूस से {0} मिलीलीटर वाले कितने गिलास भरे जा सकते हैं?'],
  ['How many {0} mL glasses can be filled from {1} litres of juice?', '{1} लीटर जूस से {0} मिलीलीटर वाले कितने गिलास भरे जा सकते हैं?'],
  ['{0} L = {1} mL. {2} ÷ {3} = {4}.', '{0} लीटर = {1} मिलीलीटर। {2} ÷ {3} = {4}।'],
  ['A bucket holds {0} litres. {1} mL spills. How much is left, in mL?', 'एक बाल्टी में {0} लीटर पानी है। उसमें से {1} मिलीलीटर पानी गिर गया। अब कितने मिलीलीटर पानी बचा है?'],
  ['{0} + {1} = {2} mL.', '{0} + {1} = {2} मिलीलीटर।'],
  ['{0} − {1} = {2} mL.', '{0} − {1} = {2} मिलीलीटर।'],
  ['{0} × {1} = {2} mL.', '{0} × {1} = {2} मिलीलीटर।'],
  ['How many millilitres are there in {0} L {1} mL?', '{0} लीटर {1} मिलीलीटर में कुल कितने मिलीलीटर होते हैं?'],
  ['{0} L = {1} mL. Add {2} mL: {3} mL.', '{0} लीटर = {1} मिलीलीटर। इसमें {2} मिलीलीटर जोड़ें: {3} मिलीलीटर।'],
  ['One can holds {0} L {1} mL and another holds {2} L {3} mL. How many mL do they hold together?', 'एक डिब्बे में {0} लीटर {1} मिलीलीटर दूध आता है और दूसरे डिब्बे में {2} लीटर {3} मिलीलीटर। दोनों में मिलाकर कितने मिलीलीटर दूध आएगा?'],
  ['{0} pours {1} cups of {2} mL from a jug that holds {3} litres. How many mL are left?', 'एक जग में {3} लीटर पानी है। {0} ने उससे {2} मिलीलीटर वाले {1} कप भरे। जग में कितने मिलीलीटर पानी बचा?'],
  ['Poured out: {0} × {1} = {2} mL. Take that from {3} mL.', 'निकाला गया पानी: {0} × {1} = {2} मिलीलीटर। इसे {3} मिलीलीटर में से घटाएँ।'],
  ['A family drinks {0} mL of milk a day. How many mL is that in {1} days?', 'एक परिवार रोज़ {0} मिलीलीटर दूध पीता है। {1} दिनों में वह कुल कितने मिलीलीटर दूध पिएगा?'],

  // ratio
  ['Paint is mixed {0} part blue to {1} parts white. How many cups of white go with {2} cups of blue?', 'पेंट बनाने के लिए {0} भाग नीला और {1} भाग सफ़ेद रंग मिलाते हैं। {2} कप नीले रंग के साथ कितने कप सफ़ेद रंग लगेगा?'],
  ['Paint is mixed {0} parts blue to {1} parts white. How many cups of white go with {2} cups of blue?', 'पेंट बनाने के लिए {0} भाग नीला और {1} भाग सफ़ेद रंग मिलाते हैं। {2} कप नीले रंग के साथ कितने कप सफ़ेद रंग लगेगा?'],
  ['Blue was multiplied by {0}, so white is {1} × {2} = {3}.', 'नीले रंग को {0} से गुणा किया गया है, इसलिए सफ़ेद रंग = {1} × {2} = {3}।'],

  // ints
  ['Start at {0} and move {1} left: {2}.', '{0} से शुरू करें और {1} कदम बाईं ओर चलें: {2}।'],
  ['Start at {0} and move {1} right: {2}.', '{0} से शुरू करें और {1} कदम दाईं ओर चलें: {2}।'],
  ['Same signs give a positive answer: {0}.', 'दोनों के चिह्न समान हों, तो गुणनफल धनात्मक होता है: {0}।'],
  ['Different signs give a negative answer: {0}.', 'दोनों के चिह्न अलग हों, तो गुणनफल ऋणात्मक होता है: {0}।'],

  ['It is {0} °C at noon and {1} degrees colder at midnight. What is the midnight temperature?', 'दोपहर का तापमान {0} °C है। आधी रात को तापमान इससे {1} डिग्री कम हो जाता है। आधी रात का तापमान कितना है?'],
  ['Count down {0} from {1}, past zero: {2} °C.', '{1} से शुरू करें और {0} कदम नीचे जाएँ, शून्य से भी आगे: {2} °C।'],

  // sub1, pct and centre
  ['A ticket costs ₹{0} and {1} buys n tickets. Which expression gives the cost in rupees?', 'एक टिकट का दाम ₹{0} है। {1} ने n टिकट खरीदे। कुल दाम (रुपये में) किस व्यंजक से मिलेगा?'],
  ['{0}x means {1} times x: {2} × {3} + {4} = {5}.', '{0}x का मतलब है {1} × x: {2} × {3} + {4} = {5}।'],
  ['Cost = price × number = {0}n.', 'कुल दाम = एक टिकट का दाम × टिकटों की संख्या = {0}n।'],
  ['A ₹{0} item has {1}% off. What is the sale price?', '₹{0} की एक चीज़ पर {1}% की छूट है। छूट के बाद उसका दाम कितना है?'],

  ['Part ÷ whole × 100 = {0} ÷ {1} × 100 = {2}%.', 'हिस्सा ÷ कुल × 100 = {0} ÷ {1} × 100 = {2}%।'],
  ['Largest minus smallest: {0} − {1} = {2}.', 'सबसे बड़ी संख्या में से सबसे छोटी संख्या घटाएँ: {0} − {1} = {2}।'],

  // tax
  ...each([['fan', 'पंखे'], ['bag', 'बैग'], ['chair', 'कुर्सी'], ['lamp', 'लैंप'], ['heater', 'हीटर']], 'A WORD costs {0} plus {1}% GST. What is the total bill?', 'एक WORD का दाम {0} है और उस पर {1}% GST अलग से लगता है। कुल बिल कितना होगा?'),

  // scale and plan
  ['{0} cm is {1} lots of 2 cm: {2} × {3} = {4} km.', '{0} सेमी में 2 सेमी {1} बार आता है: {2} × {3} = {4} किमी।'],
  ['On a plan, 1 cm stands for {0} m. A room measures {1} cm by {2} cm on the plan. What is its real area?', 'एक नक्शे में 1 सेमी का मतलब {0} मी है। नक्शे में एक कमरा {1} सेमी लंबा और {2} सेमी चौड़ा है। कमरे का असली क्षेत्रफल कितना है?'],
  ['Real sides: {0} m and {1} m. Area = {2} × {3} = {4} m².', 'असली भुजाएँ: {0} मी और {1} मी। क्षेत्रफल = {2} × {3} = {4} मी²।'],
  ['On a plan, 1 cm stands for {0} m. A wall is {1} m long. How long is it on the plan?', 'एक नक्शे में 1 सेमी का मतलब {0} मी है। एक दीवार {1} मी लंबी है। नक्शे में वह कितनी लंबी होगी?'],
  ['A model car is built at a scale of 1 : {0}. The model is {1} cm long. How long is the real car, in metres?', 'एक कार का मॉडल 1 : {0} के पैमाने पर बना है। मॉडल {1} सेमी लंबा है। असली कार कितने मीटर लंबी है?'],
  ['A model ship is built at a scale of 1 : {0}. The model is {1} cm long. How long is the real ship, in metres?', 'एक जहाज़ का मॉडल 1 : {0} के पैमाने पर बना है। मॉडल {1} सेमी लंबा है। असली जहाज़ कितने मीटर लंबा है?'],
  ['A drawing uses 1 cm for {0} m. What is the real distance around a {1} cm by {2} cm rectangle on it?', 'एक चित्र में 1 सेमी का मतलब {0} मी है। चित्र में {1} सेमी लंबा और {2} सेमी चौड़ा आयत बना है। उस आयत का असली परिमाप कितना है?'],
  ['Around the drawing: {0} cm. Real distance: {1} × {2} = {3} m.', 'चित्र में परिमाप: {0} सेमी। असली परिमाप: {1} × {2} = {3} मी।'],

  // power and roots
  ['({0}){1} = {2}ⁿ. What is n?', '({0}){1} = {2}ⁿ। n का मान क्या है?'],
  ['A power of a power: multiply, {0} = {1}.', 'घात पर घात हो, तो घातांकों को गुणा करें: {0} = {1}।'],
  ['Same base, so add: {0} + {1} = {2}.', 'आधार समान है, इसलिए घातांक जोड़ें: {0} + {1} = {2}।'],
  ['Same base, so subtract: {0} − {1} = {2}.', 'आधार समान है, इसलिए घातांक घटाएँ: {0} − {1} = {2}।'],
  ['A square hall has an area of {0} m². How long is each side?', 'एक वर्गाकार हॉल का क्षेत्रफल {0} मी² है। उसकी हर भुजा कितनी लंबी है?'],

  // coord and slope
  ...each([['left', 'बाईं ओर'], ['right', 'दाईं ओर'], ['up', 'ऊपर की ओर'], ['down', 'नीचे की ओर']], 'Start at {0} and move {1} units WORD. Where are you now?', '{0} से शुरू करें और {1} इकाई WORD चलें। अब आप किस बिंदु पर हैं?'),
  ['Left and right change x: {0}.', 'बाएँ-दाएँ चलने से x बदलता है: {0}।'],
  ['Up and down change y: {0}.', 'ऊपर-नीचे चलने से y बदलता है: {0}।'],
  ['x is positive and y is positive.', 'x धनात्मक है और y भी धनात्मक है।'],
  ['x is positive and y is negative.', 'x धनात्मक है और y ऋणात्मक है।'],
  ['x is negative and y is positive.', 'x ऋणात्मक है और y धनात्मक है।'],
  ['x is negative and y is negative.', 'x ऋणात्मक है और y भी ऋणात्मक है।'],
  ['What is the slope of the line through ({0}, {1}) and ({2}, {3})?', '({0}, {1}) और ({2}, {3}) से होकर जाने वाली रेखा की ढाल क्या है?'],
  ...each([['{0}x + {1}', '{0}x + {1}'], ['{0}x − {1}', '{0}x − {1}'], ['x + {1}', 'x + {1}'], ['x − {1}', 'x − {1}']],
    'Where does the line y = WORD cross the y-axis?', 'रेखा y = WORD, y-अक्ष को किस मान पर काटती है?'),
  // A coefficient of 1 is not written, and a hole is never empty there.
  ['If p(x) = {0}x² − x + {1}, what is p({2})?', 'अगर p(x) = {0}x² − x + {1} है, तो p({2}) क्या है?'],
  ['Subtract: x = {0}, so x = {1}.', 'घटाएँ: x = {0}, इसलिए x = {1}।'],

  // circle and solid
  ['An arc makes an angle of {0}° at the centre. What angle does it make at the rest of the circle?', 'एक चाप वृत्त के केंद्र पर {0}° का कोण बनाता है। वह वृत्त के शेष भाग पर कितना कोण बनाएगा?'],
  ['A chord {0} cm long is {1} cm from the centre of a circle. What is the radius?', 'एक वृत्त में {0} सेमी लंबी जीवा केंद्र से {1} सेमी दूर है। वृत्त की त्रिज्या कितनी है?'],
  ['A cylinder has radius {0} cm and height {1} cm. Its volume is kπ cm³. What is k?', 'एक बेलन की त्रिज्या {0} सेमी और ऊँचाई {1} सेमी है। उसका आयतन kπ सेमी³ है। k का मान क्या है?'],
  ['A cone has radius {0} cm and height {1} cm. Its volume is kπ cm³. What is k?', 'एक शंकु की त्रिज्या {0} सेमी और ऊँचाई {1} सेमी है। उसका आयतन kπ सेमी³ है। k का मान क्या है?'],
  ['A sphere has radius {0} cm. Its volume is kπ cm³. What is k?', 'एक गोले की त्रिज्या {0} सेमी है। उसका आयतन kπ सेमी³ है। k का मान क्या है?'],
  ['A box measures {0} cm × {1} cm × {2} cm. What is its volume?', 'एक डिब्बे की लंबाई {0} सेमी, चौड़ाई {1} सेमी और ऊँचाई {2} सेमी है। उसका आयतन कितना है?'],
  ['Volume = length × width × height = {0} × {1} × {2} = {3} cm³.', 'आयतन = लंबाई × चौड़ाई × ऊँचाई = {0} × {1} × {2} = {3} सेमी³।'],
  ['A trapezium has parallel sides {0} cm and {1} cm, and height {2} cm. What is its area?', 'एक समलंब की समांतर भुजाएँ {0} सेमी और {1} सेमी हैं, और ऊँचाई {2} सेमी है। उसका क्षेत्रफल कितना है?'],
  ['½ × ({0} + {1}) × {2} = {3} cm².', '½ × ({0} + {1}) × {2} = {3} सेमी²।'],

  // ap and gp
  ['An arithmetic progression starts {0}, {1}, {2}, … What is term number {3}?', 'एक समांतर श्रेढ़ी {0}, {1}, {2}, … से शुरू होती है। इसका {3}वाँ पद क्या है?'],
  ['An arithmetic progression starts {0}, {1}, {2}, … What is term number 6?', 'एक समांतर श्रेढ़ी {0}, {1}, {2}, … से शुरू होती है। इसका छठा पद क्या है?'],
  ['A geometric progression starts {0}, … What is term number {1}?', 'एक गुणोत्तर श्रेढ़ी {0}, … से शुरू होती है। इसका {1}वाँ पद क्या है?'],
  ['A geometric progression starts {0}, … What is term number 4?', 'एक गुणोत्तर श्रेढ़ी {0}, … से शुरू होती है। इसका चौथा पद क्या है?'],
  ['A geometric progression starts {0}, … What is term number 6?', 'एक गुणोत्तर श्रेढ़ी {0}, … से शुरू होती है। इसका छठा पद क्या है?'],

  // trig. sin, cos and tan stand in the text itself, because English letters in a hole would keep the sentence in English.
  ['In a right triangle, sin θ = {0}. What is cos θ?', 'एक समकोण त्रिभुज में sin θ = {0} है। cos θ का मान क्या है?'],
  ['In a right triangle, sin θ = {0}. What is tan θ?', 'एक समकोण त्रिभुज में sin θ = {0} है। tan θ का मान क्या है?'],
  ...['sin 30° + cos 60°', 'tan 45° × sin 90°', '2 × sin 30°', 'tan² 60°', 'sin² 45°', '4 × cos² 30°', 'sin² 20° + cos² 20°', 'cos 0° + sin 0°', 'sin 0° + tan 0°'].map(x => ['What is the value of ' + x + '?', x + ' का मान क्या है?']),
  ['A {0} m ladder makes 30° with the ground. How high up the wall does it reach?', '{0} मी लंबी एक सीढ़ी ज़मीन से 30° का कोण बनाती है। वह दीवार पर कितनी ऊँचाई तक पहुँचती है?'],
  ['An {0} m ladder makes 30° with the ground. How high up the wall does it reach?', '{0} मी लंबी एक सीढ़ी ज़मीन से 30° का कोण बनाती है। वह दीवार पर कितनी ऊँचाई तक पहुँचती है?'],
  ['A tower’s top is seen at 45° from a point {0} m away. How tall is it?', 'एक मीनार से {0} मी दूर के बिंदु से उसकी चोटी 45° के उन्नयन कोण पर दिखती है। मीनार कितनी ऊँची है?'],

  // count and pairsOf
  ['A captain and a vice-captain are chosen from {0} people. In how many ways can this be done?', '{0} लोगों में से एक कप्तान और एक उप-कप्तान चुनना है। यह कितने तरीकों से हो सकता है?'],
  ['A president, a secretary and a treasurer are chosen from {0} people. In how many ways can this be done?', '{0} लोगों में से एक अध्यक्ष, एक सचिव और एक कोषाध्यक्ष चुनना है। यह कितने तरीकों से हो सकता है?'],
  ...each(MEET, 'At WORD, {0} people each shake hands once with everyone else. How many handshakes are there?', 'WORD में {0} लोग हैं। हर व्यक्ति बाकी सभी से एक-एक बार हाथ मिलाता है। कुल कितनी बार हाथ मिलाए गए?'),
  ...each(MEET, 'Everyone at WORD shook hands once with everyone else, making {0} handshakes. How many people were there?', 'WORD में हर व्यक्ति ने बाकी सभी से एक-एक बार हाथ मिलाया। कुल {0} बार हाथ मिलाए गए। वहाँ कितने लोग थे?'),
  ['{0} friends have all shaken hands. Then {1} more arrive and shake hands with everybody. How many new handshakes are there?', '{0} दोस्त आपस में हाथ मिला चुके हैं। फिर {1} दोस्त और आते हैं और सबसे हाथ मिलाते हैं। अब और कितनी बार हाथ मिलाए जाएँगे?'],
  ['{0} friends have all shaken hands. Then 1 more arrive and shake hands with everybody. How many new handshakes are there?', '{0} दोस्त आपस में हाथ मिला चुके हैं। फिर एक और दोस्त आकर सबसे हाथ मिलाता है। अब और कितनी बार हाथ मिलाए जाएँगे?'],
  ['{0} players from one team each shake hands with {1} players from the other. How many handshakes are there?', 'एक टीम के {0} खिलाड़ियों में से हर एक, दूसरी टीम के {1} खिलाड़ियों से हाथ मिलाता है। कुल कितनी बार हाथ मिलाए गए?'],
  ['{0} students each give a card to every other student. How many cards are given?', '{0} विद्यार्थियों में से हर एक, बाकी सभी को एक-एक कार्ड देता है। कुल कितने कार्ड दिए गए?'],
  ['All pairs of {0} people make {1}. The first {2} are already done, so {3} are new.', '{0} लोगों की कुल {1} जोड़ियाँ बनती हैं। इनमें से {2} पहले हाथ मिला चुकी हैं, इसलिए {3} जोड़ियाँ नई हैं।'],
  ['A card from one to the other is different from the card back, so do not halve: {0} = {1}.', 'दिया गया कार्ड और बदले में मिला कार्ड अलग-अलग गिने जाते हैं, इसलिए 2 से भाग न दें: {0} = {1}।'],

  // prob and cond
  ['A bag has {0} red, {1} blue and {2} green marbles. What is the probability of picking a blue one?', 'एक थैले में {0} लाल, {1} नीले और {2} हरे कंचे हैं। एक कंचा निकाला जाता है। उसके नीला होने की प्रायिकता क्या है?'],
  ['A bag has {0} red, {1} blue and 1 green marbles. What is the probability of picking a blue one?', 'एक थैले में {0} लाल कंचे, {1} नीले कंचे और 1 हरा कंचा है। एक कंचा निकाला जाता है। उसके नीला होने की प्रायिकता क्या है?'],
  ['A bag has {0} red, {1} blue and {2} green marbles. What is the probability that the one picked is not green?', 'एक थैले में {0} लाल, {1} नीले और {2} हरे कंचे हैं। एक कंचा निकाला जाता है। उसके हरा न होने की प्रायिकता क्या है?'],
  ['A bag has {0} red, {1} blue and 1 green marbles. What is the probability that the one picked is not green?', 'एक थैले में {0} लाल कंचे, {1} नीले कंचे और 1 हरा कंचा है। एक कंचा निकाला जाता है। उसके हरा न होने की प्रायिकता क्या है?'],
  ['Everything that is not green: 1 − {0} = {1}.', '1 में से हरे कंचे की प्रायिकता घटाएँ: 1 − {0} = {1}।'],
  ['The chance of rain is {0}%. What is the chance that it stays dry?', 'बारिश होने की संभावना {0}% है। बारिश न होने की संभावना कितनी है?'],
  ['Rain or no rain covers every case: 100 − {0} = {1}%.', 'बारिश होने और न होने की संभावना मिलाकर 100% होती है: 100 − {0} = {1}%।'],
  ...each([['an even number', 'सम संख्या'], ['a number above 4', '4 से बड़ी संख्या'], ['a prime number', 'अभाज्य संख्या'], ['a number less than 3', '3 से छोटी संख्या'], ['a six', '6'], ['a number that is not 1', '1 को छोड़कर कोई भी संख्या']],
    'A fair die is rolled. What is the probability of WORD?', 'एक निष्पक्ष पासा फेंका जाता है। उस पर WORD आने की प्रायिकता क्या है?'),
  ['{0} of the 6 faces fit: {1}.', '6 में से {0} फलक इस शर्त पर सही हैं: {1}।'],
  ['1 of the 6 faces fit: {1}.', '6 में से 1 फलक इस शर्त पर सही है: {1}।'],
  ['A and B are independent, with P(A) = {0} and P(B) = {1}. What is P(A and B)?', 'A और B स्वतंत्र घटनाएँ हैं। P(A) = {0} और P(B) = {1} है। P(A और B) कितनी है?'],
  ['A spinner has 4 equal parts. One pays ₹{0} and the rest pay nothing. A spin costs ₹{1}. What is the expected gain?', 'एक घूमने वाली चकरी के 4 बराबर भाग हैं। एक भाग पर ₹{0} मिलते हैं और बाकी पर कुछ नहीं। एक बार घुमाने का खर्च ₹{1} है। अपेक्षित लाभ कितना है?'],

  // inverse
  ['Which describes the relation {(1,1), (2,2), (3,3)} on {1, 2, 3}?', 'समुच्चय {1, 2, 3} पर संबंध {(1,1), (2,2), (3,3)} कैसा है?'],
  ['Which describes the relation “is taller than” on a group of people?', 'लोगों के एक समूह पर “से लंबा है” वाला संबंध कैसा है?'],
  ['Which describes the relation “is parallel to or the same line as” on lines in a plane?', 'एक तल की रेखाओं पर “के समांतर है या वही रेखा है” वाला संबंध कैसा है?'],
  ['Which describes the relation “is perpendicular to” on lines in a plane?', 'एक तल की रेखाओं पर “पर लंब है” वाला संबंध कैसा है?'],
  ['Which describes the relation “≤” on the real numbers?', 'वास्तविक संख्याओं पर “≤” वाला संबंध कैसा है?'],
  ['Which describes the relation “is a multiple of” on the natural numbers?', 'प्राकृत संख्याओं पर “का गुणज है” वाला संबंध कैसा है?'],
  ['Which describes the relation “has the same birthday as” on students?', 'विद्यार्थियों पर “का जन्मदिन उसी दिन है” वाला संबंध कैसा है?'],
  ['Which describes the relation “is strictly less than” on the integers?', 'पूर्णांकों पर “से छोटा है (बराबर नहीं)” वाला संबंध कैसा है?'],
  ['Test a R a, then swapping, then chaining. The relation is: {0}.', 'पहले a R a जाँचें, फिर a और b को आपस में बदलकर, फिर दो संबंधों को जोड़कर। यह संबंध है: {0}।'],

  // limit. The older rules for f(x) lost the power of x.
  ['What is the limit of (x² − {0}) ÷ (x − {1}) as x approaches {2}?', 'जब x का मान {2} की ओर जाता है, तो (x² − {0}) ÷ (x − {1}) की सीमा क्या है?'],
  ['What is the limit of {0} as x approaches {1}?', 'जब x का मान {1} की ओर जाता है, तो {0} की सीमा क्या है?'],
  ['If f(x) = {0}x{1}, what is f′({2})?', 'अगर f(x) = {0}x{1} है, तो f′({2}) का मान क्या है?'],
  ['f′(x) = {0}x{1}, so f′({2}) = {3}.', 'f′(x) = {0}x{1}, इसलिए f′({2}) = {3}।'],
  ['Find the slope of the tangent to y = x² + {0}x at x = {1}.', 'वक्र y = x² + {0}x के x = {1} वाले बिंदु पर स्पर्श रेखा की ढाल निकालें।'],

  // expected
  ['A fair coin pays ₹{0} for heads and ₹{1} for tails. What is the expected payout?', 'एक निष्पक्ष सिक्का उछालने पर चित के ₹{0} और पट के ₹{1} मिलते हैं। अपेक्षित राशि कितनी है?'],
  ['{0} of every {1} tickets win ₹{2}. What fair price for one raffle ticket would make the expected gain zero?', 'लॉटरी के हर {1} टिकटों में से {0} पर ₹{2} का इनाम है। एक टिकट का उचित दाम कितना हो कि अपेक्षित लाभ शून्य रहे?'],
  ['{0} of every {1} tickets wins ₹{2}. What fair price for one raffle ticket would make the expected gain zero?', 'लॉटरी के हर {1} टिकटों में से {0} पर ₹{2} का इनाम है। एक टिकट का उचित दाम कितना हो कि अपेक्षित लाभ शून्य रहे?'],
  ['{0} of every {1} cards win ₹{2}. What fair price for one scratch card would make the expected gain zero?', 'हर {1} स्क्रैच कार्डों में से {0} पर ₹{2} का इनाम है। एक कार्ड का उचित दाम कितना हो कि अपेक्षित लाभ शून्य रहे?'],
  ['{0} of every {1} cards wins ₹{2}. What fair price for one scratch card would make the expected gain zero?', 'हर {1} स्क्रैच कार्डों में से {0} पर ₹{2} का इनाम है। एक कार्ड का उचित दाम कितना हो कि अपेक्षित लाभ शून्य रहे?'],
  ['A fair die pays ₹{0} for each dot shown. What is the expected payout for one roll?', 'एक निष्पक्ष पासा फेंकने पर जितने बिंदु आते हैं, उनमें से हर बिंदु पर ₹{0} का इनाम है। एक बार फेंकने पर अपेक्षित राशि कितनी है?'],
  ['A game costs ₹{0} to play. The chance of winning ₹{1} is {2}. What is the expected gain over {3} games?', 'एक खेल को एक बार खेलने का खर्च ₹{0} है। ₹{1} जीतने की प्रायिकता {2} है। {3} बार खेलने पर अपेक्षित लाभ कितना है?'],

  // odd
  ['Which one does not belong: {0}?', 'इनमें से कौन-सा बाकी सबसे अलग है: {0}?'],
  ...each([['animals', 'एक जानवर है'], ['fruits', 'एक फल है'], ['colours', 'एक रंग है'], ['vehicles', 'एक वाहन है'], ['birds', 'एक पक्षी है'], ['furniture', 'फ़र्नीचर है'], ['vegetables', 'एक सब्ज़ी है'], ['shapes', 'एक आकृति है']],
    'The others are {0}. {1} is one of the WORD.', 'बाकी सब {0} हैं। {1} WORD।')
];
