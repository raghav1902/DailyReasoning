// Batch 4: Original Verbal Ability (Word Relations, Grammar Spot, Para-Jumbles, Reading Comprehension)
export const BATCH_VERBAL = [
  // --- word-relations ---
  {
    id: 'orig-v-wr-001', subject: 'verbal', chapter: 'word-relations', topic: 'Contextual Synonym', difficulty: 1,
    q: 'Choose the word closest in meaning to "pragmatic" in the sentence: "The committee favoured a pragmatic repair plan over a costly redesign."',
    choices: ['idealistic', 'practical', 'hasty', 'ornate'], ans: 1,
    explain: 'A pragmatic approach focuses on what works realistically in practice, making "practical" the closest match.',
  },
  {
    id: 'orig-v-wr-002', subject: 'verbal', chapter: 'word-relations', topic: 'Antonym', difficulty: 1,
    q: 'Select the best antonym for the word "ephemeral".',
    choices: ['brief', 'enduring', 'fragile', 'vivid'], ans: 1,
    explain: '"Ephemeral" means lasting for a very short time; its direct opposite is "enduring".',
  },
  {
    id: 'orig-v-wr-003', subject: 'verbal', chapter: 'word-relations', topic: 'Tool-to-User Analogy', difficulty: 1,
    q: 'Complete the analogy: Cartographer : Atlas :: Composer : ?',
    choices: ['Auditorium', 'Score', 'Batons', 'Metronome'], ans: 1,
    explain: 'A cartographer creates an atlas; in the same creator-to-work relationship, a composer creates a musical score.',
  },
  {
    id: 'orig-v-wr-004', subject: 'verbal', chapter: 'word-relations', topic: 'Degree Analogy', difficulty: 2,
    q: 'Complete the analogy: Drizzle : Downpour :: Breeze : ?',
    choices: ['Humidity', 'Gale', 'Frost', 'Fog'], ans: 1,
    explain: 'A downpour is an intense form of drizzle; similarly, a gale is a much stronger form of a breeze.',
  },
  {
    id: 'orig-v-wr-005', subject: 'verbal', chapter: 'word-relations', topic: 'Nuanced Synonym', difficulty: 2,
    q: 'In "The witness gave a laconic reply to the lengthy question," the word "laconic" means:',
    choices: ['evasive', 'using very few words', 'emotional', 'repetitive'], ans: 1,
    explain: '"Laconic" describes speech that is terse, concise, and economical with words.',
  },
  // --- grammar-spot ---
  {
    id: 'orig-v-gr-001', subject: 'verbal', chapter: 'grammar-spot', topic: 'Subject-Verb Agreement', difficulty: 1,
    q: 'Choose the grammatically correct sentence.',
    choices: [
      'Neither the manager nor the analysts were aware of the outage.',
      'Neither the manager nor the analysts was aware of the outage.',
      'Neither the manager nor the analysts has been aware of the outage.',
      'Neither the manager nor the analysts is aware of the outage.'
    ], ans: 0,
    explain: 'With "neither…nor", the verb agrees with the nearer subject ("analysts", plural), so "were" is correct.',
  },
  {
    id: 'orig-v-gr-002', subject: 'verbal', chapter: 'grammar-spot', topic: 'Parallel Structure', difficulty: 2,
    q: 'Select the option that fixes the faulty parallelism: "The internship taught Maya drafting reports, to test APIs, and how she should run standups."',
    choices: [
      'drafting reports, testing APIs, and running standups',
      'to draft reports, testing APIs, and running standups',
      'drafting reports, API testing, and to run standups',
      'reports drafting, to test APIs, and standups running'
    ], ans: 0,
    explain: 'All three items in a series must share the same grammatical form (gerund phrases: drafting, testing, running).',
  },
  {
    id: 'orig-v-gr-003', subject: 'verbal', chapter: 'grammar-spot', topic: 'Collective/Indefinite Singular', difficulty: 1,
    q: 'Fill in the blank: "Each of the sealed envelopes _____ stamped with the archive date."',
    choices: ['were', 'was', 'have been', 'are'], ans: 1,
    explain: 'The true subject is the singular indefinite pronoun "Each", not the plural noun "envelopes", so it takes "was".',
  },
  {
    id: 'orig-v-gr-004', subject: 'verbal', chapter: 'grammar-spot', topic: 'Comparison Logic', difficulty: 2,
    q: 'Which sentence uses a correct comparison?',
    choices: [
      'The battery life of the new tablet lasts longer than the older model.',
      'The battery life of the new tablet is longer than that of the older model.',
      'The battery life of the new tablet is more longer than the older model.',
      'The battery life of the new tablet lasts long than the older model.'
    ], ans: 1,
    explain: 'Compare like with like: battery life with "that of" (the battery life of) the older model, not with the whole device.',
  },
  {
    id: 'orig-v-gr-005', subject: 'verbal', chapter: 'grammar-spot', topic: 'Preposition Precision', difficulty: 1,
    q: 'Choose the right preposition: "The new safety rule complies _____ the updated municipal building code."',
    choices: ['to', 'with', 'for', 'against'], ans: 1,
    explain: 'Standard idiomatic English uses "comply with" (whereas "adhere" takes "to").',
  },
  // --- para-jumbles ---
  {
    id: 'orig-v-pj-001', subject: 'verbal', chapter: 'para-jumbles', topic: 'Sentence Ordering', difficulty: 2,
    q: 'Arrange the four sentences into a coherent paragraph:\nP. However, wide asphalt lanes tend to absorb and re-radiate heat well past sunset.\nQ. Rapidly growing cities often replace tree-lined streets with broad roads to ease congestion.\nR. Planting shade corridors along those same routes can cool sidewalks measurably without halting traffic.\nS. This heat retention raises evening energy demand as residents turn up indoor cooling.',
    choices: ['Q-P-S-R', 'P-Q-S-R', 'Q-S-P-R', 'R-Q-P-S'], ans: 0,
    explain: 'Q introduces the urban habit of widening roads. P pivots ("However") to the heat drawback of asphalt. S links back with "This heat retention" to explain the consequence. R closes with the practical remedy ("those same routes").',
  },
  {
    id: 'orig-v-pj-002', subject: 'verbal', chapter: 'para-jumbles', topic: 'Sentence Ordering', difficulty: 2,
    q: 'Arrange the four sentences into a coherent paragraph:\nP. Within two seasons, local pollinators returned in numbers not seen for a decade.\nQ. The town council converted three unused rail embankments into native wildflower strips.\nR. Residents initially worried the unmowed patches would look neglected.\nS. Simple wooden signage explaining the project quickly shifted public opinion in its favour.',
    choices: ['Q-R-S-P', 'R-Q-S-P', 'Q-P-R-S', 'Q-S-R-P'], ans: 0,
    explain: 'Q establishes the council’s action. R presents the initial skepticism about "the unmowed patches". S resolves that skepticism via signage explaining "the project". P concludes with the ecological outcome.',
  },
  {
    id: 'orig-v-pj-003', subject: 'verbal', chapter: 'para-jumbles', topic: 'Sentence Ordering', difficulty: 3,
    q: 'Arrange the four sentences into a coherent paragraph:\nP. Their tiny size meant repair crews could swap a failed board in minutes instead of hours.\nQ. Early mainframe cabinets wired thousands of vacuum tubes directly into immovable frames.\nR. Modular circuit cards transformed industrial maintenance during the late 1960s.\nS. As a result, system downtime fell sharply across banking and airline networks.',
    choices: ['Q-R-P-S', 'R-Q-P-S', 'Q-P-R-S', 'P-Q-R-S'], ans: 0,
    explain: 'Q sets the historical "before" state (immovable frames). R introduces the innovation (modular circuit cards). P uses "Their" to refer back to the modular cards’ advantage. S reports the resulting drop in downtime ("As a result").',
  },
  // --- reading-comp ---
  {
    id: 'orig-v-rc-001', subject: 'verbal', chapter: 'reading-comp', topic: 'Main Idea', difficulty: 2,
    passage: 'When coastal towns build rigid concrete seawalls, wave energy does not vanish; it is deflected downward and sideways. Over several winters, that reflected energy scours away the sandy beach sitting directly in front of the wall. Ironically, the barrier erected to shield waterfront property can gradually eliminate the natural buffer that once absorbed smaller storms.\n\nBy contrast, living shorelines—constructed from oyster reefs, marsh grasses, and graded gravel—dissipate wave force across a wide, porous zone. Although they require more initial planning than pouring concrete, they trap sediment and grow stronger after mild surges instead of undermining their own foundations.',
    q: 'What is the primary contrast developed by the passage?',
    choices: [
      'Concrete seawalls deflect energy and erode buffers, whereas living shorelines absorb waves and accumulate sediment.',
      'Living shorelines are cheaper to plan initially but fail during severe coastal storms.',
      'Coastal towns should relocate all waterfront properties inland rather than build barriers.',
      'Oyster reefs only protect sandy beaches when paired with tall concrete walls.'
    ], ans: 0,
    explain: 'Paragraph 1 explains how rigid seawalls reflect waves and scour beaches. Paragraph 2 ("By contrast") shows how living shorelines dissipate force and trap sediment.',
  },
  {
    id: 'orig-v-rc-002', subject: 'verbal', chapter: 'reading-comp', topic: 'Valid Inference', difficulty: 2,
    passage: 'When coastal towns build rigid concrete seawalls, wave energy does not vanish; it is deflected downward and sideways. Over several winters, that reflected energy scours away the sandy beach sitting directly in front of the wall. Ironically, the barrier erected to shield waterfront property can gradually eliminate the natural buffer that once absorbed smaller storms.\n\nBy contrast, living shorelines—constructed from oyster reefs, marsh grasses, and graded gravel—dissipate wave force across a wide, porous zone. Although they require more initial planning than pouring concrete, they trap sediment and grow stronger after mild surges instead of undermining their own foundations.',
    q: 'Which statement is most directly supported by the passage?',
    choices: [
      'Wave energy blocked by a concrete wall still acts on the surrounding seabed and beach.',
      'Every concrete seawall collapses within three winters of construction.',
      'Marsh grasses prevent all storm flooding without exception.',
      'Pouring concrete requires more upfront design planning than restoring an oyster reef.'
    ], ans: 0,
    explain: 'The first paragraph explicitly notes that wave energy "does not vanish" and is "deflected downward and sideways," scouring the beach ahead of the wall. The other options introduce extreme or contradicted claims.',
  },
  {
    id: 'orig-v-rc-003', subject: 'verbal', chapter: 'reading-comp', topic: 'Author Tone', difficulty: 2,
    passage: 'Most productivity guides treat every unfilled hour as a flaw to be scheduled away. Yet archival notebooks from mathematicians, novelists, and engineers suggest a quieter truth: breakthroughs frequently arrive during low-pressure walks or unhurried commutes, when the brain stops forcing a single line of thought and lets distant memories connect on their own.',
    q: 'Which word best describes the author’s tone toward rigid over-scheduling?',
    choices: ['enthusiastic', 'mildly skeptical', 'hostile and dismissive', 'indifferent'], ans: 1,
    explain: 'Using "Yet" and contrasting "a quieter truth" with treating free hours as a flaw reflects a thoughtful, mildly skeptical stance rather than outright hostility.',
  },
];
