// Batch Logic & DI G: 50 original hand-crafted exam MCQs
// Breakdown:
//   - coding-directions / logic / 'Coding-Decoding': 14
//   - coding-directions / logic / 'Blood Relations': 12
//   - deduction / logic / 'Ranking and Seating': 12
//   - data-interpretation / visual / 'Data Interpretation' | 'Statistics': 12
export const BATCH_LOGIC_DI_G = [
  // ============================================================
  // 1. CODING-DECODING (14 questions, chapter: 'coding-directions')
  // ============================================================
  {
    id: 'orig-lg-cd-001',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Coding-Decoding',
    difficulty: 1,
    q: 'In a certain number code (using A = 1, B = 2, …, Z = 26), SUN is coded as 57 and STAR is coded as 62. Following the same rule, how is LAMP coded?',
    choices: ['42', '45', '46', '48'],
    ans: 2,
    explain: 'Compute the sum of letter positions and add the number of letters in the word: SUN = (19 + 21 + 14) + 3 = 54 + 3 = 57; STAR = (19 + 20 + 1 + 18) + 4 = 58 + 4 = 62. For LAMP: (12 + 1 + 13 + 16) + 4 = 42 + 4 = 46.',
    check: { expr: '(12 + 1 + 13 + 16) + 4', expected: 46 }
  },
  {
    id: 'orig-lg-cd-002',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Coding-Decoding',
    difficulty: 1,
    q: 'In a letter-shift code, BRIDGE is written as DQKCID. How is PLANET written in the same code?',
    choices: ['QKBMDT', 'RKCMGS', 'RNCMGV', 'RKCMFS'],
    ans: 1,
    explain: 'Positions alternate between +2 and −1 (with wrap-around): B+2=D, R−1=Q, I+2=K, D−1=C, G+2=I, E−1=D. Applying (+2, −1, +2, −1, +2, −1) to PLANET gives P+2=R, L−1=K, A+2=C, N−1=M, E+2=G, T−1=S → RKCMGS.'
  },
  {
    id: 'orig-lg-cd-003',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Coding-Decoding',
    difficulty: 2,
    q: 'In a cipher, SOLAR is encoded as SCOSX. Using the exact same transformation, how is FRAME encoded?',
    choices: ['FNEUJ', 'EPBVK', 'FODVK', 'FODWJ'],
    ans: 2,
    explain: 'First reverse the word, then shift the letters forward progressively by +1, +2, +3, +4, +5. Reversing SOLAR gives RALOS; shifting yields R+1=S, A+2=C, L+3=O, O+4=S, S+5=X → SCOSX. Reversing FRAME gives EMARF; shifting yields E+1=F, M+2=O, A+3=D, R+4=V, F+5=K → FODVK.'
  },
  {
    id: 'orig-lg-cd-004',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Coding-Decoding',
    difficulty: 2,
    q: 'In a secret code, MINT is written as OSNH and CLOUD is written as YPMGX. How is BRISK written in this code?',
    choices: ['YIRHP', 'ZJTJQ', 'ZKSHQ', 'ZJSIQ'],
    ans: 3,
    explain: 'Each letter is replaced by its opposite letter in the alphabet (A↔Z, B↔Y, …, M↔N) and then shifted forward by +1 (wrapping Z→A). Check MINT: M→N+1=O, I→R+1=S, N→M+1=N, T→G+1=H (OSNH). For BRISK: B→Y+1=Z, R→I+1=J, I→R+1=S, S→H+1=I, K→P+1=Q → ZJSIQ.'
  },
  {
    id: 'orig-lg-cd-005',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Coding-Decoding',
    difficulty: 2,
    q: 'In a coding scheme, AUDIO is written as EACOU and CRISP is written as BQORO. What is the code for ORBIT?',
    choices: ['UQAOR', 'UQAOS', 'VQAOS', 'UQAPS'],
    ans: 1,
    explain: 'Vowels cycle forward to the next vowel (A→E→I→O→U→A), while consonants shift one step backward in the alphabet (B→A, C→B, …, Z→Y). Check AUDIO: A→E, U→A, D→C, I→O, O→U (EACOU). Check CRISP: C→B, R→Q, I→O, S→R, P→O (BQORO). For ORBIT: O→U, R→Q, B→A, I→O, T→S → UQAOS.'
  },
  {
    id: 'orig-lg-cd-006',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Coding-Decoding',
    difficulty: 2,
    q: 'In a word-to-number code, FOX is coded as 36 and BAT is coded as 58. What is the code for GEM?',
    choices: ['25', '54', '56', '62'],
    ans: 2,
    explain: 'Use reverse alphabetical values (Z = 1, Y = 2, …, A = 26, i.e., 27 − standard position). FOX = 21 + 12 + 3 = 36; BAT = 25 + 26 + 7 = 58. For GEM: G(20) + E(22) + M(14) = 56.',
    check: { expr: '(27 - 7) + (27 - 5) + (27 - 13)', expected: 56 }
  },
  {
    id: 'orig-lg-cd-007',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Coding-Decoding',
    difficulty: 2,
    q: 'Using standard letter values (A = 1, …, Z = 26), NET is coded as 39, BOOK is coded as 86, and AREA is coded as 75. How is TRAIN coded?',
    choices: ['62', '124', '186', '94'],
    ans: 1,
    explain: 'Each word code equals (sum of letter positions) × (number of vowels in the word). NET: (14+5+20) × 1 = 39; BOOK: (2+15+15+11) × 2 = 86; AREA: (1+18+5+1) × 3 = 75. For TRAIN (vowels A and I → 2 vowels): (20+18+1+9+14) × 2 = 62 × 2 = 124.',
    check: { expr: '(20 + 18 + 1 + 9 + 14) * 2', expected: 124 }
  },
  {
    id: 'orig-lg-cd-008',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Coding-Decoding',
    difficulty: 3,
    table: {
      headers: ['Letter', 'P', 'E', 'R', 'A', 'T', 'S', 'L', 'N'],
      rows: [
        ['Symbol', '$', '%', '&', '#', '@', '*', '+', '?']
      ]
    },
    q: 'Encode the word PLANS using the symbol table above and these two rules: (i) If the first letter is a vowel and the last is a consonant, both take the first letter’s symbol. (ii) If both the first and last letters are consonants, swap their symbols.',
    choices: ['$ + # ? *', '* + # ? $', '* + # ? *', '$ + # ? $'],
    ans: 1,
    explain: 'Direct lookup for PLANS gives P($), L(+), A(#), N(?), S(*). Because both the first letter (P) and the last letter (S) are consonants, rule (ii) swaps their symbols, yielding * + # ? $.'
  },
  {
    id: 'orig-lg-cd-009',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Coding-Decoding',
    difficulty: 2,
    table: {
      headers: ['Row/Col', '0', '1', '2', '3', '4'],
      rows: [
        ['0', 'M', 'A', 'K', 'E', 'R'],
        ['1', 'K', 'E', 'R', 'M', 'A'],
        ['2', 'R', 'M', 'A', 'K', 'E'],
        ['3', 'E', 'R', 'M', 'A', 'K'],
        ['4', 'A', 'K', 'E', 'R', 'M']
      ]
    },
    q: 'In the matrix above, each letter is represented by its row number followed by its column number (for example, R can be 04 or 20). Which sequence encodes the word MARK?',
    choices: ['13, 22, 43, 34', '13, 22, 43, 32', '21, 01, 12, 42', '00, 33, 20, 14'],
    ans: 0,
    explain: 'Check every pair (row, col) in the matrix: (1,3) = M, (2,2) = A, (4,3) = R, (3,4) = K → MARK. In the distractors: (3,2) = M, (4,2) = E, and (1,4) = A.'
  },
  {
    id: 'orig-lg-cd-010',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Coding-Decoding',
    difficulty: 1,
    q: 'In a phrase-coding language: "calm blue lake" = "zi mo ta"; "blue mountain peak" = "ta re fu"; "deep calm water" = "ku zi ve"; "peak snow cover" = "fu bo na". What is the code for "mountain"?',
    choices: ['fu', 'ta', 'mo', 're'],
    ans: 3,
    explain: 'Compare sentences 1 and 2: the common word "blue" maps to "ta". Compare sentences 2 and 4: the common word "peak" maps to "fu". In sentence 2 ("blue mountain peak" = "ta re fu"), the only remaining word is "mountain", so its code is "re".'
  },
  {
    id: 'orig-lg-cd-011',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Coding-Decoding',
    difficulty: 2,
    q: 'In a code language: "fast trains move daily" = "po li ke da"; "daily metro stays fast" = "da mi po su"; "trains carry heavy load" = "li no ga vi"; "move heavy cargo now" = "ke ga tu ru". Which pair represents "metro stays"?',
    choices: ['no vi', 'li ke', 'mi su', 'da mi'],
    ans: 2,
    explain: 'Sentences 1 and 2 share "fast" and "daily", matching "po" and "da". Removing those two codes from sentence 2 ("da mi po su") leaves "metro stays" = "mi su".'
  },
  {
    id: 'orig-lg-cd-012',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Coding-Decoding',
    difficulty: 3,
    q: 'In a modern word-coding system: "bold trade wind" → "C4@ U5# X4@"; "calm river path" → "D4@ S5# Q4@"; "fresh spark zone" → "G5# T5# A4@". Using the same rule, how is "silent glow" coded?',
    choices: ['T6# H4@', 'T6@ H4@', 'S6@ G4@', 'T5@ H4#'],
    ans: 1,
    explain: 'Each word code has three parts: (1) the first letter shifted forward by +1 (wrapping Z→A), (2) the number of letters in the word, and (3) "@" if the word length is even or "#" if it is odd. For "silent" (6 letters, even): S+1 = T, length = 6, symbol = "@" → T6@. For "glow" (4 letters, even): G+1 = H, length = 4, symbol = "@" → H4@.'
  },
  {
    id: 'orig-lg-cd-013',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Coding-Decoding',
    difficulty: 1,
    q: 'Complete the letter-cluster analogy: FILM : HHOK :: DUSK : ?',
    choices: ['FSVI', 'ETVH', 'GTUJ', 'FTVI'],
    ans: 3,
    explain: 'Each position shifts by (+2, −1, +3, −2): F+2=H, I−1=H, L+3=O, M−2=K. Applying the exact same shifts to DUSK gives D+2=F, U−1=T, S+3=V, K−2=I → FTVI.'
  },
  {
    id: 'orig-lg-cd-014',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Coding-Decoding',
    difficulty: 3,
    q: 'Using standard alphabet positions (A = 1, …, Z = 26), solve the analogy: BLADE : 12 :: CRISP : 47 :: SHARK : ?',
    choices: ['53', '55', '57', '59'],
    ans: 1,
    explain: 'Each number equals (sum of consonant positions) − (sum of vowel positions). Check BLADE: (2+12+4) − (1+5) = 18 − 6 = 12. Check CRISP: (3+18+19+16) − 9 = 56 − 9 = 47. For SHARK: consonants S(19)+H(8)+R(18)+K(11) = 56; vowel A(1) = 1; so 56 − 1 = 55.',
    check: { expr: '(19 + 8 + 18 + 11) - 1', expected: 55 }
  },

  // ============================================================
  // 2. BLOOD RELATIONS (12 questions, chapter: 'coding-directions')
  // ============================================================
  {
    id: 'orig-lg-br-001',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Blood Relations',
    difficulty: 1,
    q: 'Sonia is the daughter of Vikram. Vikram is the brother of Meera. Meera is the mother of Rohit. How is Rohit related to Sonia?',
    choices: ['Brother', 'Nephew', 'Cousin', 'Uncle'],
    ans: 2,
    explain: 'Vikram and Meera are siblings. Sonia is Vikram’s child, and Rohit is Meera’s child. Because they are children of siblings, Rohit is Sonia’s cousin.'
  },
  {
    id: 'orig-lg-br-002',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Blood Relations',
    difficulty: 1,
    q: 'Pointing to a woman in a photograph, Deepak says, "She is the only daughter of the father of my mother." How is the woman related to Deepak?',
    choices: ['Sister', 'Maternal Aunt', 'Mother', 'Grandmother'],
    ans: 2,
    explain: '"The father of my mother" is Deepak’s maternal grandfather. His "only daughter" must be Deepak’s mother.'
  },
  {
    id: 'orig-lg-br-003',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Blood Relations',
    difficulty: 2,
    q: 'Pointing to a man on stage, Priya says, "His sister’s mother is the only daughter-in-law of my paternal grandmother." If Priya’s father is an only child, how is the man related to Priya?',
    choices: ['Brother', 'Father', 'Cousin', 'Uncle'],
    ans: 0,
    explain: 'Since Priya’s father is an only child, the only daughter-in-law of Priya’s paternal grandmother is Priya’s mother. Thus the man’s sister’s mother—who is also the man’s mother—is Priya’s mother. Therefore the man is Priya’s brother.'
  },
  {
    id: 'orig-lg-br-004',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Blood Relations',
    difficulty: 2,
    q: 'In a family of seven members (A, B, C, D, E, F, G) across three generations with exactly two married couples: C is the daughter of A; B is the wife of A; C is married to D; E is the son of D; F is the sister of E; and G is the brother of B. How is G related to F?',
    choices: ['Paternal grandfather', 'Maternal great-uncle', 'Paternal great-uncle', 'Maternal uncle'],
    ans: 1,
    explain: 'A (male) and B (female) form the first-generation couple, and their daughter C (female) is married to D (male), with children E (son) and F (daughter). Thus B is F’s maternal grandmother. Since G is B’s brother, G is F’s maternal great-uncle.'
  },
  {
    id: 'orig-lg-br-005',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Blood Relations',
    difficulty: 2,
    q: 'Karan is the husband of Tara. Tara is the sister of Nitin. Nitin is married to Pooja. Pooja is the daughter of Harish. How is Karan related to Nitin?',
    choices: ['Brother', 'Cousin', 'Brother-in-law', 'Father-in-law'],
    ans: 2,
    explain: 'Tara is Nitin’s sister, and Karan is married to Tara. The husband of one’s sister is one’s brother-in-law.'
  },
  {
    id: 'orig-lg-br-006',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Blood Relations',
    difficulty: 2,
    q: 'Define the symbols: "X § Y" means X is the father of Y; "X ◊ Y" means X is the sister of Y; "X ‡ Y" means X is the husband of Y; "X ¤ Y" means X is the mother of Y. In the expression "L § M ‡ N ¤ P ◊ Q", how is L related to P?',
    choices: ['Paternal grandfather', 'Maternal grandfather', 'Father-in-law', 'Uncle'],
    ans: 0,
    explain: 'Decode step by step: L § M (L is father of M, so L is male); M ‡ N (M is husband of N, so M is male and N is female); N ¤ P (N is mother of P, so M and N are P’s parents); P ◊ Q (P is sister of Q). Therefore L is the father of P’s father M, i.e., P’s paternal grandfather.'
  },
  {
    id: 'orig-lg-br-007',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Blood Relations',
    difficulty: 2,
    q: 'Define: "X △ Y" means X is the brother of Y; "X ○ Y" means X is the mother of Y; "X □ Y" means X is the father of Y; "X ☆ Y" means X is the sister of Y. Which expression proves that P is the maternal grandfather of T?',
    choices: ['P ○ R □ S △ T', 'P □ R △ S ○ T', 'P △ R □ S ○ T', 'P □ R ○ S △ T'],
    ans: 3,
    explain: 'Check option D: P □ R (P is father of R), R ○ S (R is mother of S), S △ T (S is brother of T, so S and T share mother R). Thus P is the father of T’s mother R, making P the maternal grandfather of T.'
  },
  {
    id: 'orig-lg-br-008',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Blood Relations',
    difficulty: 3,
    q: 'Read carefully (operand order matters): "X ⊕ Y" means Y is the mother of X; "X ⊖ Y" means Y is the brother of X; "X ⊗ Y" means Y is the father of X; "X ⊘ Y" means Y is the sister of X. In "T ⊘ S ⊕ R ⊖ Q ⊗ P", how is P related to R?',
    choices: ['Brother', 'Father', 'Paternal grandfather', 'Maternal uncle'],
    ans: 1,
    explain: 'Decode each reversed relation: T ⊘ S (S is sister of T); S ⊕ R (R is mother of S); R ⊖ Q (Q is brother of R); Q ⊗ P (P is father of Q). Because Q is R’s brother, P is the father of both Q and R. Thus P is R’s father.'
  },
  {
    id: 'orig-lg-br-009',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Blood Relations',
    difficulty: 3,
    q: 'A four-generation family has exactly five members: R is the mother of S; S is the father of T; T is the mother of U; and U is the brother of V. How is V related to R?',
    choices: ['Grandchild', 'Niece', 'Great-grandchild', 'Cousin'],
    ans: 2,
    explain: 'Trace generations downward from R: R (Gen 1, female) → S (Gen 2, male) → T (Gen 3, female) → U and V (Gen 4, siblings since U is brother of V). V is three generations below R, so V is R’s great-grandchild (V’s gender is unspecified).'
  },
  {
    id: 'orig-lg-br-010',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Blood Relations',
    difficulty: 2,
    q: 'In a family of six members (H, I, J, K, L, M): H is the father of I; I is married to J; J is the only daughter of K; K is the wife of L; and M is the brother of I. How many male members are in the family?',
    choices: ['2', '3', '4', '5'],
    ans: 2,
    explain: 'Determine every member’s gender: H is father (male); J is only daughter (female); since I is married to J, I is male; K is wife of L, so K is female and L is male; M is brother of I (male). Males = {H, I, L, M}, count = 4.',
    check: { expr: '1 + 1 + 1 + 1', expected: 4 }
  },
  {
    id: 'orig-lg-br-011',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Blood Relations',
    difficulty: 3,
    q: 'Introducing a boy to her guests, Rekha says, "He is the son of the only son of my paternal grandfather." Given that Rekha is female, how is the boy related to Rekha?',
    choices: ['Brother', 'Son', 'Nephew', 'Cousin'],
    ans: 0,
    explain: 'The only son of Rekha’s paternal grandfather is Rekha’s father. A son of Rekha’s father is Rekha’s brother (Rekha is female, so the boy is her brother).'
  },
  {
    id: 'orig-lg-br-012',
    subject: 'logic',
    chapter: 'coding-directions',
    topic: 'Blood Relations',
    difficulty: 3,
    q: 'Using the code: "X ✦ Y" means X is the sister of Y; "X ❖ Y" means X is the brother of Y; "X ✪ Y" means X is the father of Y; "X ✿ Y" means X is the mother of Y. Which single symbol placed in the blank guarantees that P is the paternal aunt of S in "P _ Q ❖ R ✪ S"?',
    choices: ['❖', '✪', '✿', '✦'],
    ans: 3,
    explain: 'From Q ❖ R ✪ S, Q is the brother of R and R is the father of S, so P is a sibling or parent of S’s father R depending on the blank. Testing each option: ❖ makes P the paternal uncle, ✪ makes P the paternal grandfather, ✿ makes P the paternal grandmother, and only ✦ makes P the sister of Q (and hence sister of R), i.e., S’s paternal aunt.'
  },

  // ============================================================
  // 3. RANKING AND SEATING (12 questions, chapter: 'deduction')
  // ============================================================
  {
    id: 'orig-lg-rs-001',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Ranking and Seating',
    difficulty: 1,
    q: 'In a row of 42 students standing facing North, Meenal is 16th from the left end and Riya is 12th from the right end. How many students stand strictly between Meenal and Riya?',
    choices: ['13', '14', '15', '16'],
    ans: 1,
    explain: 'Because 16 + 12 = 28 < 42, the two positions do not overlap. The number of students strictly between them is 42 − (16 + 12) = 14.',
    check: { expr: '42 - (16 + 12)', expected: 14 }
  },
  {
    id: 'orig-lg-rs-002',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Ranking and Seating',
    difficulty: 1,
    q: 'In a horizontal queue, Tarun is 11th from the left end and Kabir is 15th from the right end. When they swap positions, Tarun becomes 19th from the left end. What is Kabir’s new position from the right end?',
    choices: ['21st', '22nd', '23rd', '24th'],
    ans: 2,
    explain: 'After swapping, Tarun occupies Kabir’s old seat, which is 19th from the left and 15th from the right. Total people in the queue = 19 + 15 − 1 = 33. Kabir now sits in Tarun’s old seat (11th from the left), so his rank from the right is 33 − 11 + 1 = 23rd.',
    check: { expr: '(19 + 15 - 1) - 11 + 1', expected: 23 }
  },
  {
    id: 'orig-lg-rs-003',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Ranking and Seating',
    difficulty: 2,
    q: 'In a single-file ticket line, Sana is 14th from the front and Dev is 18th from the back. If exactly 4 people stand between them, what is the MINIMUM possible number of people in the line?',
    choices: ['26', '27', '36', '28'],
    ans: 0,
    explain: 'To minimize the total, overlap the two positions so Dev stands ahead of Sana (closer to the front). Total = (14 + 18) − (4 + 2) = 32 − 6 = 26 people. (Without overlap, the maximum would be 14 + 18 + 4 = 36.)',
    check: { expr: '(14 + 18) - (4 + 2)', expected: 26 }
  },
  {
    id: 'orig-lg-rs-004',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Ranking and Seating',
    difficulty: 2,
    q: 'Seven friends (A, B, C, D, E, F, G) sit in a straight row facing North. D sits exactly in the middle. Three people sit between A and C, with C to the right of A. B sits immediately to the left of A. G sits at one of the extreme ends. E sits immediately to the right of D. F sits to the left of D. Who sits second from the left end?',
    choices: ['A', 'B', 'F', 'E'],
    ans: 0,
    explain: 'Label seats 1–7 from left to right. D = 4 (middle) and E = 5 (right of D). For C − A = 4 with B = A − 1, the only valid placements are (B, A, C) = (1, 2, 6) or (2, 3, 7). Because F must sit left of D and G at an extreme end, (2, 3, 7) fails (only seat 1 would be left for both F and G). Thus B=1, A=2, F=3, D=4, E=5, C=6, G=7. Seat 2 is A.'
  },
  {
    id: 'orig-lg-rs-005',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Ranking and Seating',
    difficulty: 2,
    q: 'Six colleagues (A, B, C, D, E, F) sit around a circular table facing the center. B sits second to the left of A. D sits opposite to B. C is NOT an immediate neighbor of A. E sits immediately to the right of C. Who sits opposite to A?',
    choices: ['C', 'D', 'E', 'F'],
    ans: 2,
    explain: 'Fix A at seat 0 (moving clockwise = left when facing the center). B sits at seat 2 (second left of A), and D sits opposite B at seat 5. Seats 1 and 5 are adjacent to A, so C must occupy seat 3 or 4. If C = 3, its immediate right (seat 2) is already taken by B. Hence C = 4, E = 3 (immediate right of C), and F = 1. Opposite seat 0 (A) is seat 3, which is E.'
  },
  {
    id: 'orig-lg-rs-006',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Ranking and Seating',
    difficulty: 3,
    q: 'Eight analysts (A, B, C, D, E, F, G, H) sit evenly spaced around a circular table facing the center. B sits third to the left of A. C sits opposite to B. D sits second to the right of C. E is an immediate neighbor of D, but NOT of A or B. F sits opposite to E. G sits immediately to the left of B. Who sits opposite to H?',
    choices: ['E', 'F', 'D', 'G'],
    ans: 2,
    explain: 'Fix A at seat 0 (clockwise = left, anticlockwise = right). Then B = 3, C = 7 (opposite B), and D = 5 (second right of C). D’s neighbors are seats 4 (adjacent to B) and 6 (not adjacent to A or B), so E = 6 and F = 2 (opposite E). G sits immediately left of B (seat 4), leaving H at seat 1. Seat 1 (H) faces seat 5, which is D.'
  },
  {
    id: 'orig-lg-rs-007',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Ranking and Seating',
    difficulty: 3,
    q: 'Six speakers (A, B, C, D, E, F) sit around a circular table: exactly three face the center and three face outward. A faces the center and sits second to the right of B. B faces the center and sits opposite to F. C sits opposite to A and faces outward. E sits immediately to the right of C. D faces the same direction as A. Who sits immediately to the right of E?',
    choices: ['C', 'F', 'B', 'D'],
    ans: 1,
    explain: 'Fix A at seat 0 (IN). For someone facing IN, right is anticlockwise (−1); for outward, right is clockwise (+1). B faces IN and puts A two seats to its right, so B = 2 (IN). F sits opposite B at seat 5, and C sits opposite A at seat 3 (OUT). E sits immediately right of C (OUT → clockwise +1), so E = 4, leaving D = 1. Since D matches A (IN), the three inward-facing speakers are {A, B, D}, forcing C, E, and F to face outward. With E at seat 4 facing OUT, its immediate right is seat 5 (clockwise), which is F.'
  },
  {
    id: 'orig-lg-rs-008',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Ranking and Seating',
    difficulty: 2,
    q: 'Seven residents (A, B, C, D, E, F, G) live on floors 1 through 7 of an apartment building (1 = ground floor, 7 = top floor). C lives on an even-numbered floor immediately above A. Exactly two floors lie between C and F, with F above C. D lives on floor 7. B lives immediately below F. E lives above G, and G does not live on floor 1. Which floor does G live on?',
    choices: ['Floor 2', 'Floor 3', 'Floor 4', 'Floor 6'],
    ans: 1,
    explain: 'D = 7, so F ≤ 6. Because F = C + 3 and C is even (2, 4, or 6), the only valid pair is C = 2 and F = 5. Then A = 1 (below C) and B = 4 (below F). The remaining floors for E and G are 3 and 6; with E > G, we get G = 3 and E = 6. G lives on Floor 3.'
  },
  {
    id: 'orig-lg-rs-009',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Ranking and Seating',
    difficulty: 3,
    q: 'Six interns (A, B, C, D, E, F) occupy floors 1 to 6 (one per floor). A lives on an odd-numbered floor below floor 5. Exactly two people live between A and B, and B does NOT live on floor 6. C lives immediately above D, and D lives on an odd floor. E lives higher than F, and F does not live on floor 1. On which floor does E live?',
    choices: ['Floor 2', 'Floor 4', 'Floor 5', 'Floor 3'],
    ans: 3,
    explain: 'A is on floor 1 or 3. Because |B − A| = 3 and B ≠ 6, A cannot be 3 (that would force B = 6). Hence A = 1 and B = 4. The only remaining odd floor for D with an open floor directly above it is D = 5, C = 6. Remaining floors are 2 and 3; since E > F, F = 2 and E = 3.'
  },
  {
    id: 'orig-lg-rs-010',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Ranking and Seating',
    difficulty: 1,
    q: 'Six athletes (A, B, C, D, E, F) have distinct heights. A is taller than B, and B is taller than C. D is taller than A. E is shorter than C. F is taller than B but shorter than A. Who is the second-shortest athlete?',
    choices: ['B', 'C', 'E', 'F'],
    ans: 1,
    explain: 'Chain the inequalities from shortest to tallest: E < C < B, F is between B and A (so B < F < A), and A < D. Full order: E < C < B < F < A < D. The second-shortest athlete is C.'
  },
  {
    id: 'orig-lg-rs-011',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Ranking and Seating',
    difficulty: 2,
    q: 'Six parcels (P, Q, R, S, T, U) have strictly distinct integer weights (in kg). R is heavier than Q but lighter than P. S is heavier than P. T weighs 14 kg and is lighter than Q. U weighs 22 kg and is the heaviest parcel. If S weighs 19 kg and P weighs 17 kg, which of the following could be the weight of R?',
    choices: ['13 kg', '14 kg', '15 kg', '16 kg'],
    ans: 3,
    explain: 'The strict weight order from lightest to heaviest is T (14) < Q < R < P (17) < S (19) < U (22). Because Q and R are distinct integers strictly between 14 and 17, Q must be 15 kg and R must be 16 kg (R cannot be 15 kg because Q must be strictly lighter than R yet heavier than 14 kg).'
  },
  {
    id: 'orig-lg-rs-012',
    subject: 'logic',
    chapter: 'deduction',
    topic: 'Ranking and Seating',
    difficulty: 3,
    q: 'Eight people sit in two parallel rows facing each other. Row 1 (P, Q, R, S) faces South; Row 2 (W, X, Y, Z) faces North. P sits second to the right of Q. W sits opposite to P. X sits immediately to the right of W. R sits at an extreme end of Row 1 and does NOT sit opposite to X. Z sits opposite to R. Y does NOT sit at either extreme end of Row 2. Who sits opposite to Q?',
    choices: ['W', 'X', 'Y', 'Z'],
    ans: 2,
    explain: 'Index seats 1–4 from viewer’s left to right. In Row 1 (facing South, their right is −1), P = Q − 2 gives (P, Q) = (1, 3) or (2, 4). Since W faces P and X is immediately right of W (Row 2 faces North, right is +1), X = W + 1. If (P, Q) = (2, 4), then W=2, X=3, and R (at an end) = 1 facing Z, leaving Y at end seat 4—violating the rule that Y is not at an end. Thus (P, Q) = (1, 3), R = 4, S = 2; and in Row 2: W = 1, X = 2, Y = 3, Z = 4. Opposite Q (seat 3) is Y.'
  },

  // ============================================================
  // 4. DATA INTERPRETATION & STATISTICS (12 questions, subject: 'visual', chapter: 'data-interpretation')
  // ============================================================
  // --- Table 1: Software SaaS Quarterly ARR & Churn ---
  {
    id: 'orig-lg-di-001',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Data Interpretation',
    difficulty: 1,
    table: {
      headers: ['Quarter', 'Starting ARR ($K)', 'New ARR ($K)', 'Expansion ARR ($K)', 'Churned ARR ($K)'],
      rows: [
        ['Q1', '400', '90', '30', '20'],
        ['Q2', '500', '110', '40', '25'],
        ['Q3', '625', '120', '35', '30'],
        ['Q4', '750', '140', '55', '45']
      ]
    },
    q: 'Using the SaaS ARR table above (where Ending ARR = Starting + New + Expansion − Churned), what was the overall percentage growth in ARR from the start of Q1 to the end of Q4?',
    choices: ['125%', '112.5%', '120%', '135%'],
    ans: 0,
    explain: 'Q1 Starting ARR is $400K. Q4 Ending ARR is 750 + 140 + 55 − 45 = $900K. Full-year percentage growth = [(900 − 400) / 400] × 100 = 500 / 4 = 125%.',
    check: { expr: '((750 + 140 + 55 - 45 - 400) / 400) * 100', expected: 125 }
  },
  {
    id: 'orig-lg-di-002',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Data Interpretation',
    difficulty: 2,
    table: {
      headers: ['Quarter', 'Starting ARR ($K)', 'New ARR ($K)', 'Expansion ARR ($K)', 'Churned ARR ($K)'],
      rows: [
        ['Q1', '400', '90', '30', '20'],
        ['Q2', '500', '110', '40', '25'],
        ['Q3', '625', '120', '35', '30'],
        ['Q4', '750', '140', '55', '45']
      ]
    },
    q: 'Defining gross quarterly churn rate as (Churned ARR / Starting ARR) × 100%, which quarter recorded the LOWEST churn rate, and what was that rate?',
    choices: ['Q1 (5.0%)', 'Q3 (4.8%)', 'Q2 (5.0%)', 'Q4 (6.0%)'],
    ans: 1,
    explain: 'Compute each quarter: Q1 = 20/400 = 5.0%; Q2 = 25/500 = 5.0%; Q3 = 30/625 = 4.8%; Q4 = 45/750 = 6.0%. Q3 is lowest at 4.8%.',
    check: { expr: '(30 / 625) * 100', expected: 4.8 }
  },
  {
    id: 'orig-lg-di-003',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Data Interpretation',
    difficulty: 2,
    table: {
      headers: ['Quarter', 'Starting ARR ($K)', 'New ARR ($K)', 'Expansion ARR ($K)', 'Churned ARR ($K)'],
      rows: [
        ['Q1', '400', '90', '30', '20'],
        ['Q2', '500', '110', '40', '25'],
        ['Q3', '625', '120', '35', '30'],
        ['Q4', '750', '140', '55', '45']
      ]
    },
    q: 'Net Revenue Retention (NRR) measures retained and expanded revenue from existing customers: [(Starting ARR + Expansion ARR − Churned ARR) / Starting ARR] × 100%. What was Q2’s NRR?',
    choices: ['101.5%', '102.5%', '108.0%', '103.0%'],
    ans: 3,
    explain: 'For Q2: Starting ARR = 500, Expansion ARR = 40, Churned ARR = 25. Retained + expanded existing ARR = 500 + 40 − 25 = $515K. NRR = (515 / 500) × 100 = 103.0%.',
    check: { expr: '((500 + 40 - 25) / 500) * 100', expected: 103 }
  },

  // --- Table 2: Regional Solar + Wind Generation (GWh) ---
  {
    id: 'orig-lg-di-004',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Data Interpretation',
    difficulty: 1,
    table: {
      headers: ['Region', 'Solar Q1 (GWh)', 'Solar Q2 (GWh)', 'Wind Q1 (GWh)', 'Wind Q2 (GWh)'],
      rows: [
        ['Coastal', '120', '160', '200', '150'],
        ['Highland', '100', '150', '240', '190'],
        ['Plains', '220', '270', '140', '120'],
        ['Desert', '310', '380', '100', '80']
      ]
    },
    q: 'Combined across all four regions in the table above, by what percentage did total Solar generation increase from Q1 to Q2?',
    choices: ['24%', '28%', '26%', '30%'],
    ans: 1,
    explain: 'Total Solar Q1 = 120 + 100 + 220 + 310 = 750 GWh. Total Solar Q2 = 160 + 150 + 270 + 380 = 960 GWh. Increase = 210 GWh, so percentage growth = (210 / 750) × 100 = 28%.',
    check: { expr: '((160 + 150 + 270 + 380 - (120 + 100 + 220 + 310)) * 100) / (120 + 100 + 220 + 310)', expected: 28 }
  },
  {
    id: 'orig-lg-di-005',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Data Interpretation',
    difficulty: 2,
    table: {
      headers: ['Region', 'Solar Q1 (GWh)', 'Solar Q2 (GWh)', 'Wind Q1 (GWh)', 'Wind Q2 (GWh)'],
      rows: [
        ['Coastal', '120', '160', '200', '150'],
        ['Highland', '100', '150', '240', '190'],
        ['Plains', '220', '270', '140', '120'],
        ['Desert', '310', '380', '100', '80']
      ]
    },
    q: 'Across all four regions combined, what percentage of total electricity generated in Q2 (Solar + Wind) came from Solar power?',
    choices: ['64%', '56%', '60%', '68%'],
    ans: 0,
    explain: 'In Q2, total Solar = 160 + 150 + 270 + 380 = 960 GWh, and total Wind = 150 + 190 + 120 + 80 = 540 GWh. Total Q2 output = 960 + 540 = 1500 GWh. Solar share = (960 / 1500) × 100 = 64%.',
    check: { expr: '(960 / (960 + 540)) * 100', expected: 64 }
  },
  {
    id: 'orig-lg-di-006',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Data Interpretation',
    difficulty: 2,
    table: {
      headers: ['Region', 'Solar Q1 (GWh)', 'Solar Q2 (GWh)', 'Wind Q1 (GWh)', 'Wind Q2 (GWh)'],
      rows: [
        ['Coastal', '120', '160', '200', '150'],
        ['Highland', '100', '150', '240', '190'],
        ['Plains', '220', '270', '140', '120'],
        ['Desert', '310', '380', '100', '80']
      ]
    },
    q: 'What is the difference (in GWh) between the highest and lowest regional two-quarter combined (Solar Q1 + Solar Q2 + Wind Q1 + Wind Q2) generation totals?',
    choices: ['190 GWh', '220 GWh', '260 GWh', '240 GWh'],
    ans: 3,
    explain: 'Sum all four entries for each region: Coastal = 630, Highland = 680, Plains = 750, Desert = 870 GWh. Difference = 870 − 630 = 240 GWh.',
    check: { expr: '(310 + 380 + 100 + 80) - (120 + 160 + 200 + 150)', expected: 240 }
  },

  // --- Table 3: University Admissions by Stream ---
  {
    id: 'orig-lg-di-007',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Data Interpretation',
    difficulty: 1,
    table: {
      headers: ['Stream', 'Applicants', 'Admitted', 'Enrolled', 'Scholarships'],
      rows: [
        ['Engineering', '1200', '360', '288', '72'],
        ['Medicine', '900', '135', '120', '30'],
        ['Economics', '800', '280', '210', '42'],
        ['Architecture', '500', '125', '100', '22'],
        ['Data Science', '600', '180', '162', '54']
      ]
    },
    q: 'Based on the university admissions table above, what is the overall admission rate (Total Admitted / Total Applicants × 100%) across all five streams?',
    choices: ['27%', '25%', '26%', '28%'],
    ans: 0,
    explain: 'Total Applicants = 1200 + 900 + 800 + 500 + 600 = 4000. Total Admitted = 360 + 135 + 280 + 125 + 180 = 1080. Overall admission rate = (1080 / 4000) × 100 = 27%.',
    check: { expr: '((360 + 135 + 280 + 125 + 180) / (1200 + 900 + 800 + 500 + 600)) * 100', expected: 27 }
  },
  {
    id: 'orig-lg-di-008',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Data Interpretation',
    difficulty: 2,
    table: {
      headers: ['Stream', 'Applicants', 'Admitted', 'Enrolled', 'Scholarships'],
      rows: [
        ['Engineering', '1200', '360', '288', '72'],
        ['Medicine', '900', '135', '120', '30'],
        ['Economics', '800', '280', '210', '42'],
        ['Architecture', '500', '125', '100', '22'],
        ['Data Science', '600', '180', '162', '54']
      ]
    },
    q: 'Which stream achieved the highest enrollment yield (Enrolled / Admitted × 100%), and what was its yield?',
    choices: ['Medicine (88.9%)', 'Engineering (80.0%)', 'Data Science (90.0%)', 'Architecture (80.0%)'],
    ans: 2,
    explain: 'Calculate Enrolled ÷ Admitted for each stream: Engineering = 288/360 = 80.0%; Medicine = 120/135 ≈ 88.9%; Economics = 210/280 = 75.0%; Architecture = 100/125 = 80.0%; Data Science = 162/180 = 90.0%. Data Science leads at 90.0%.',
    check: { expr: '(162 / 180) * 100', expected: 90 }
  },
  {
    id: 'orig-lg-di-009',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Data Interpretation',
    difficulty: 3,
    table: {
      headers: ['Stream', 'Applicants', 'Admitted', 'Enrolled', 'Scholarships'],
      rows: [
        ['Engineering', '1200', '360', '288', '72'],
        ['Medicine', '900', '135', '120', '30'],
        ['Economics', '800', '280', '210', '42'],
        ['Architecture', '500', '125', '100', '22'],
        ['Data Science', '600', '180', '162', '54']
      ]
    },
    q: 'Assuming every scholarship is awarded to an enrolled student, what percentage of all enrolled students across the five streams received a scholarship?',
    choices: ['22%', '24%', '27.5%', '25%'],
    ans: 3,
    explain: 'Total Scholarships = 72 + 30 + 42 + 22 + 54 = 220. Total Enrolled = 288 + 120 + 210 + 100 + 162 = 880. Percentage receiving scholarships = (220 / 880) × 100 = 25%.',
    check: { expr: '((72 + 30 + 42 + 22 + 54) / (288 + 120 + 210 + 100 + 162)) * 100', expected: 25 }
  },

  // --- Statistics: Mean / Median / Mode / Range ---
  {
    id: 'orig-lg-di-010',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Statistics',
    difficulty: 1,
    q: 'A courier logged the following parcel counts over 8 consecutive shifts: 41, 19, 38, 27, 46, 22, 34, 29. What is the median of this dataset?',
    choices: ['31.0', '31.5', '32.0', '36.5'],
    ans: 1,
    explain: 'First sort the values in ascending order: 19, 22, 27, 29, 34, 38, 41, 46. With 8 (even) observations, the median is the average of the 4th and 5th values: (29 + 34) / 2 = 31.5.',
    check: { expr: '(29 + 34) / 2', expected: 31.5 }
  },
  {
    id: 'orig-lg-di-011',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Statistics',
    difficulty: 2,
    q: 'In a physics lab assessment, Section A (18 students) achieved a mean score of 74, while Section B (12 students) achieved a mean score of 84. What is the combined mean score of all 30 students?',
    choices: ['77', '78', '79', '80'],
    ans: 1,
    explain: 'Weight each section’s mean by its student count: total marks = (18 × 74) + (12 × 84) = 1332 + 1008 = 2340. Divide by 30 total students: 2340 / 30 = 78. (Taking the unweighted average 79 ignores the unequal section sizes.)',
    check: { expr: '(18 * 74 + 12 * 84) / (18 + 12)', expected: 78 }
  },
  {
    id: 'orig-lg-di-012',
    subject: 'visual',
    chapter: 'data-interpretation',
    topic: 'Statistics',
    difficulty: 3,
    q: 'A weather station recorded 11 daily temperature readings (°C): 23, 45, 18, 30, 12, 35, 18, 27, 39, 18, 21. Compute the value of (Range + Mode) − Median for these readings.',
    choices: ['26', '30', '28', '32'],
    ans: 2,
    explain: 'Sort the 11 values: 12, 18, 18, 18, 21, 23, 27, 30, 35, 39, 45. Range = max − min = 45 − 12 = 33. Mode (most frequent value) = 18. Median (6th value) = 23. Therefore (Range + Mode) − Median = (33 + 18) − 23 = 28.',
    check: { expr: '((45 - 12) + 18) - 23', expected: 28 }
  }
];
