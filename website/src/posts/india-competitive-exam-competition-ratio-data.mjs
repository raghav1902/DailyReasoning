export default {
  slug: 'india-competitive-exam-competition-ratio-data',
  title: 'Applicants per seat in SSC CGL, UPSC, GATE, CAT and RRB exams',
  seoTitle: 'Applicants and vacancies: SSC CGL, UPSC, GATE, CAT, RRB',
  description: 'How many people apply for SSC CGL, UPSC CSE, GATE, CAT, RRB NTPC and Group D, how many appear, and how many posts there are. Every figure has its source.',
  keywords: 'SSC CGL total applicants 2026, UPSC selection ratio data, RRB NTPC applicants per vacancy, CAT total candidates IIM seats, GATE appearing candidates 2026, competitive exams competition India',
  category: 'Exams',
  color: 'quant',
  published: '2026-12-29',
  updated: '2027-01-02',
  featured: false,
  quickAnswer: 'SSC CGL 2025 had about 28 lakh applicants for 14,582 posts, which is about 192 for each post. Only about 13.5 lakh sat the exam, so about 93 for each post. UPSC CSE 2025 had about 602 people in the exam hall for each person selected. In the 2024 railway cycle, RRB Group D had about 334 candidates for each post and NTPC had 720 to 1,837.',
  takeaways: [
    'Count the people who sat the exam, not the people who filled the form. In SSC CGL 2025 fewer than half of them came.',
    'In GATE 2026, 19.6% of those who appeared qualified. Qualifying is not the same as getting a seat or a job.',
    'The number of posts changes every cycle, and so does the ratio.',
    'We found no official applicant total for IBPS PO, so we do not give one.'
  ],
  sections: [
    {
      id: 'master-data-table',
      heading: 'Applicants, attendance and posts',
      html: `<p>A lakh is 1,00,000 and a crore is 100 lakh. The last column is our own division. Where attendance is known, we divide the people who appeared. Where it is not, we divide the people who applied.</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th scope="col">Exam</th><th scope="col">Applied</th><th scope="col">Appeared</th><th scope="col">Posts or selections</th><th scope="col">People for each post</th></tr>
              </thead>
              <tbody>
                <tr><td><strong><a href="../exams/ssc-cgl.html">SSC CGL 2025</a></strong></td><td><a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2171927" target="_blank" rel="noopener">About 28 lakh</a></td><td>About 13.5 lakh (48%)</td><td><a href="https://www.indiatvnews.com/jobs/news/ssc-cgl-2025-notification-released-14-582-vacancies-notified-register-now-at-ssc-gov-in-eligibility-how-to-apply-fee-details-here-2025-06-10-994000" target="_blank" rel="noopener">14,582 notified</a></td><td>About 93</td></tr>
                <tr><td><strong><a href="../exams/upsc-csat.html">UPSC CSE 2025</a></strong></td><td><a href="https://ddnews.gov.in/en/upsc-cse-2025-final-result-declared-anuj-agnihotri-secures-air-1/" target="_blank" rel="noopener">9,37,876</a></td><td>5,76,793 (61.5%)</td><td>958 selected</td><td>About 602</td></tr>
                <tr><td><strong><a href="../exams/gate-ga.html">GATE 2026</a></strong></td><td><a href="https://articles.findmycollege.com/news/gate-2026-statistical-report-out-19-6-pass-rate-cs-highest-density/" target="_blank" rel="noopener">10,11,719</a></td><td>7,97,434 (79%)</td><td>1,56,318 qualified</td><td>1 in 5 qualified</td></tr>
                <tr><td><strong><a href="../exams/cat.html">CAT 2026</a></strong></td><td><a href="https://www.onmanorama.com/news/india/2026/12/23/cat-2026-results-announced.html" target="_blank" rel="noopener">2.84 lakh</a></td><td>About 2.44 lakh (86%)</td><td>No official total of IIM seats</td><td>Not given</td></tr>
                <tr><td><strong><a href="../exams/rrb-ntpc.html">RRB NTPC 2024, graduate posts</a></strong></td><td>58,41,774 *</td><td>Not stated</td><td>8,113</td><td>About 720</td></tr>
                <tr><td><strong>RRB NTPC 2024, undergraduate posts</strong></td><td>63,27,473 *</td><td>Not stated</td><td>3,445</td><td>About 1,837</td></tr>
                <tr><td><strong><a href="../exams/rrb-group-d.html">RRB Group D (Level 1) 2024</a></strong></td><td>1,08,28,261 *</td><td>Not stated</td><td>32,438</td><td>About 334</td></tr>
              </tbody>
            </table>
          </div>
          <p>* Railway figures are the candidates listed for each first-stage computer test in the <a href="https://www.staffnews.in/wp-content/uploads/2026/07/Railway-Recruitment-LS-188-AU506.pdf" target="_blank" rel="noopener">Railway Ministry's reply in the Lok Sabha on 22 July 2026</a> (copy of the reply). It does not say how many of them appeared.</p>`
    },
    {
      id: 'why-headline-ratios-lie',
      heading: 'Why the headline number looks worse than it is',
      html: `<ul>
            <li><strong>Many people do not come.</strong> In SSC CGL 2025 about 14.5 lakh applicants did not sit the exam. In UPSC CSE 2025 it was about 3.6 lakh. CAT and GATE lose fewer.</li>
            <li><strong>One person fills many forms.</strong> The same graduate is counted in SSC, railways and banks. These totals cannot be added together.</li>
            <li><strong>Posts are divided.</strong> Seats are split by category, by state or zone, and by post. Your own ratio can be better or worse than the average.</li>
            <li><strong>Posts change.</strong> SSC can update the number after the notice, so the first figure is not final.</li>
          </ul>
          <p>One thing is still true: these exams are hard to clear, and most people who sit them are not selected. Nobody publishes how many candidates are "serious", so do not trust a website that gives you that percentage.</p>`
    },
    {
      id: 'exam-by-exam-breakdown',
      heading: 'What each number means for you',
      html: `<h3>SSC CGL</h3>
          <p>For 2026, SSC had received <a href="https://www.deccanherald.com/education/ssc-cgl-2026-application-window-extended-till-june-25-28-lakh-applications-so-far-4050397" target="_blank" rel="noopener">over 28 lakh applications</a> when it extended the last date in June, for <a href="https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf" target="_blank" rel="noopener">about 12,256 posts</a>. That is about 228 forms for each post, tighter than 2025. Tier 1 only shortlists you. Tier 2 decides the merit list.</p>
          <h3>UPSC Civil Services</h3>
          <p>The biggest cut is the first one. Of the 5,76,793 people who sat Prelims in 2025, 14,161 reached Mains. That is 2.5%, or about 1 in 41. Then 2,736 were called for interview and 958 were selected. So about 1 in 3 people who reached the interview were selected.</p>
          <h3>CAT</h3>
          <p>A ratio would mislead you here. Websites give very different totals for IIM seats, and each IIM counts your school marks, degree and interview along with your CAT score. Look up the seats and the shortlisting rules of the institutes you want.</p>
          <h3>GATE</h3>
          <p>Qualifying means you crossed the cutoff of your paper. Good institutes and public companies choose from the top of that list, so aim well above the qualifying mark.</p>
          <h3>Railways</h3>
          <p>The ratio differs a lot between posts that look alike. In the next NTPC cycle the same reply lists 25,89,851 candidates for 5,810 graduate posts, about 446 for each post, and 32,95,980 for 3,058 undergraduate posts, about 1,078 for each. If you are a graduate, check both notices before you decide where to put your effort.</p>
          <h3>Bank exams</h3>
          <p>IBPS publishes posts and cutoffs, but we could not find an official count of applicants for IBPS PO. Many websites print one without a source.</p>`
    },
    {
      id: 'strategic-takeaway-numbers',
      heading: 'How to use these numbers',
      html: `<ol>
            <li><strong>Do not choose an exam by ratio alone.</strong> Choose by the job, your eligibility and the papers you are good at.</li>
            <li><strong>Add one exam with a shared syllabus.</strong> SSC CGL goes with CHSL, IBPS PO goes with SBI PO and the clerk exams, and UPSC goes with your state PCS. Our <a href="../exams/index.html">exam guides</a> show each pattern.</li>
            <li><strong>Compare your mocks with last year's cutoff</strong> for your category. That tells you more than any applicant count.</li>
            <li><strong>Read the new notice yourself</strong> for posts and dates. Use the official site of the exam.</li>
          </ol>
          <p>If your exam has many shifts, also read <a href="./how-normalization-works-ssc-rrb-ibps.html">how normalization works</a>. Your rank in your own shift matters more than your raw marks.</p>`
    }
  ],
  faqs: [
    { q: 'Which of these exams has the lowest selection rate?', a: 'By the figures above, the undergraduate posts of RRB NTPC 2024 had the most candidates for each post, about 1,837. UPSC CSE had about 602 people appearing for each selection, but it has three long stages, so the two are not equally hard.' },
    { q: 'How many people appeared for SSC CGL 2026?', a: 'We have not found an official attendance figure for 2026. In 2025 it was about 13.5 lakh out of about 28 lakh applicants.' }
  ]
};
