export default {
  slug: 'use-ai-chatgpt-gemini-for-exam-prep',
  title: 'How to use ChatGPT and Gemini for exam preparation',
  seoTitle: 'How to use ChatGPT and Gemini for exam preparation',
  description: 'Six prompts that make ChatGPT or Gemini question you instead of giving answers, what a study of nearly 1,000 students found, and what to check.',
  keywords: 'how to use ChatGPT for exam preparation, Gemini prompts for studying, AI active recall prompts, AI study tips competitive exams, ChatGPT study mode, Gemini guided learning',
  category: 'Study Science',
  color: 'puzzles',
  published: '2026-12-29',
  updated: '2027-01-02',
  featured: false,
  quickAnswer: 'Ask the AI to test you, not to read for you. Tell it to ask one question at a time, wait for your answer, and give a hint before the solution. ChatGPT has a study mode and Gemini has Guided Learning that work this way. Attempt every problem on paper first, and check dates, rules and calculations in a book or on the official website, because AI still makes mistakes.',
  takeaways: [
    'In one school study, students who practised with a plain chatbot did worse in the exam than students who had no AI.',
    'The same study found no such harm when the AI gave hints instead of answers.',
    'Always add “wait for my answer” to your prompt.',
    'Use AI after you attempt a question, never before.'
  ],
  sections: [
    {
      id: 'what-the-study-found',
      heading: 'Why the way you ask matters',
      html: `<p>Researchers gave nearly 1,000 high school students in Turkey different kinds of help for maths practice. The results, <a href="https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education" target="_blank" rel="noopener">described by the Wharton School</a>, are a good warning.</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th scope="col">Help during practice</th><th scope="col">In practice</th><th scope="col">In the exam, without AI</th></tr></thead>
              <tbody>
                <tr><td>A plain chatbot</td><td>48% better than students with no AI</td><td>17% worse</td></tr>
                <tr><td>A chatbot set up to give hints, not answers</td><td>127% better</td><td>About the same</td></tr>
              </tbody>
            </table>
          </div>
          <p>It was one school and one subject, so do not read too much into the numbers. But the pattern is easy to recognise. Reading a clean solution feels like learning. In the exam hall, you have to produce it yourself.</p>`
    },
    {
      id: 'study-modes',
      heading: 'Turn on the study mode first',
      html: `<ul>
            <li><strong>ChatGPT:</strong> start a normal chat, type <code>@study</code> and pick Study, or open the <code>+</code> menu. OpenAI says it is <a href="https://help.openai.com/en/articles/11780217" target="_blank" rel="noopener">available on all plans</a>.</li>
            <li><strong>Gemini:</strong> open the tools menu in the prompt box and choose <a href="https://support.google.com/gemini/answer/16448384?hl=en" target="_blank" rel="noopener">Guided Learning</a>. You need to be signed in.</li>
          </ul>
          <p>Both lead you with questions. They can still slip and give the answer, so the prompts below are useful even with the mode switched on.</p>`
    },
    {
      id: 'six-prompts',
      heading: 'Six prompts to copy',
      html: `<h3>1. Quiz me</h3>
          <p><code>I am preparing for [SSC CGL Tier 1]. Quiz me on [time and work]. Ask one question at a time and wait for my answer. If I am wrong, give me one small hint and let me try again before you show the solution. Make the questions slowly harder.</code></p>
          <h3>2. Check my explanation</h3>
          <p><code>I will explain [compound interest] in my own words. Tell me what is wrong, what is missing, and ask me two questions that would show whether I really understand it.</code></p>
          <h3>3. Test me on my notes</h3>
          <p><code>Use only the notes below. Write 5 multiple-choice questions and 5 fill-in-the-blank questions. Show only the questions. Give the answers after I reply. Notes: [paste]</code></p>
          <h3>4. Make flashcards</h3>
          <p><code>Turn these notes into a table with two columns: a short question, and an answer of under 15 words. One fact in each row. Notes: [paste]</code></p>
          <h3>5. Explain the wrong options</h3>
          <p><code>Here is a past question and the option I chose: [paste]. Do not solve it yet. Ask me why I chose it. Then tell me what mistake leads to each wrong option, and give me one new question of the same type.</code></p>
          <h3>6. Interview me</h3>
          <p><code>You are interviewing a fresher for [software engineer]. Here are my projects, with personal details removed: [paste]. Ask one question at a time about my projects, core subjects and teamwork. After each answer, tell me one thing to improve, then ask a follow-up.</code></p>`
    },
    {
      id: 'example-session',
      heading: 'What a good session looks like',
      html: `<blockquote>
            <p><strong>You:</strong> Quiz me on syllogisms for IBPS PO. One question at a time. Wait for my answer.</p>
            <p><strong>AI:</strong> Statements: Only a few roses are red. All red things are bright. Conclusion: All roses being red is a possibility. Does it follow?</p>
            <p><strong>You:</strong> Yes, because some roses are red, so all could be.</p>
            <p><strong>AI:</strong> Look again at “only a few”. What does it say about the other roses?</p>
            <p><strong>You:</strong> Some roses are not red. So all roses cannot be red. It does not follow.</p>
          </blockquote>
          <p>That hint did more than a full solution would have. You found the rule yourself: “only a few” means some are, and some are not.</p>`
    },
    {
      id: 'hallucination-guard',
      heading: 'What to check, and what not to share',
      html: `<ul>
            <li><strong>Exam dates, vacancies, patterns and cutoffs:</strong> use the official website only. An AI may give you last year’s pattern with full confidence.</li>
            <li><strong>Sums:</strong> work them out again on paper. If your answer and the AI’s differ, check both before you believe either.</li>
            <li><strong>Long seating puzzles:</strong> test the AI’s final arrangement against every clue.</li>
            <li><strong>General knowledge:</strong> confirm each fact in a book or on a government site before it goes into your notes.</li>
            <li><strong>Your details:</strong> never paste your Aadhaar number, roll number, admit card, phone number, address or passwords.</li>
          </ul>`
    },
    {
      id: 'when-to-close-it',
      heading: 'When to close the chat',
      html: `<p>Use AI for 15 to 20 minutes after a practice set, on the questions you got wrong. Then close it. The set itself should be silent, timed and on paper, because that is how the exam will be. Our app <a href="../app/">DailyReasoning</a> is made for that part: once it has loaded it works offline, and the questions you miss come back after 3, 10 and 30 days.</p>
          <p>You are leaning on AI too much if you understand every explanation but your mock scores do not move, or if you have spent more time asking for study plans than following one. To turn flashcards into a routine, read <a href="./active-recall-spaced-repetition-feynman-guide.html">active recall and spaced repetition</a>.</p>`
    }
  ],
  faqs: [
    { q: 'Which is better for studying, ChatGPT or Gemini?', a: 'Use the one you already have. Both can quiz you, give hints and explain a step again in simpler words. The prompt makes a bigger difference than the brand.' },
    { q: 'Can I ask questions in Hindi?', a: 'Yes. Both understand Hindi, and Hindi typed in English letters. For exam terms, ask for the English word too, so that you recognise it in the paper.' },
    { q: 'Can AI replace coaching or a textbook?', a: 'No. It can explain and question you, but it can be wrong and it does not know what you have missed. Keep one good book or course as your base and use AI to practise on top of it.' }
  ]
};
