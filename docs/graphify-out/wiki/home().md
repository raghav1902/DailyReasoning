# home()

> God node · 26 connections · [D:\HyperByte Studios\New folder\mindfinity\dist\app.js](file:///D:/HyperByte%20Studios/New%20folder/mindfinity/dist/app.js#L321)

## Call Trace Diagram

```mermaid
sequenceDiagram
    participant P0 as home()
    participant P1 as map()
    participant P2 as action()
    participant P3 as btn()
    participant P4 as save()
    participant P5 as esc()
    participant P6 as renderGame()
    participant P7 as dateKey()
    participant P8 as nav()
    participant P9 as learnHub()
    participant P10 as openChapter()
    participant P11 as setupScreen()
    participant P12 as move()
    participant P13 as startDrill()
    participant P14 as nextDrillStep()
    participant P15 as curriculum()
    participant P16 as completeOnboardingWizard()
    participant P17 as toast()
    participant P18 as begin()
    participant P19 as ensureAptitudeState()
    participant P20 as pauseClock()
    participant P21 as modal()
    participant P22 as settings()
    participant P23 as tone()
    participant P24 as vibrate()
    participant P25 as $()
    participant P26 as startWorkout()
    participant P27 as level()
    participant P28 as hint()
    participant P29 as persist()
    participant P30 as restart()
    participant P31 as startChapterQuiz()
    participant P32 as unlocked()
    participant P33 as onboardingPlan()
    participant P34 as achievements()
    participant P35 as syncNotifications()
    participant P36 as openStore()
    participant P37 as startMixedQuiz()
    participant P38 as buildDefaultState()
    participant P39 as validateOnboardingStep()
    participant P40 as markFieldError()
    participant P41 as runWithParentalGate()
    participant P42 as activateBoard()
    participant P43 as promptPause()
    participant P44 as validateStudyFields()
    participant P45 as answerDrill()
    participant P46 as exitActiveGame()
    participant P47 as applyProfile()
    participant P48 as captureOnboardingInputs()
    participant P49 as changeTour()
    participant P50 as openExpert()
    participant P51 as demonstrate()
    participant P52 as captureStudyFields()
    participant P53 as returnToGame()
    participant P54 as levelPlan()
    participant P55 as canRecoverStreak()
    participant P56 as leave()
    participant P57 as openWorld()
    participant P58 as refreshRuntimeCache()
    participant P59 as music()
    participant P60 as setExperience()
    participant P61 as resumeClock()
    participant P62 as buildShareData()
    participant P63 as exportShareCardPng()
    participant P64 as supportsNotes()
    participant P65 as ageFromDob()
    participant P66 as ruleText()
    participant P67 as configure()
    participant P68 as effectiveTheme()
    participant P69 as isKidsMode()
    participant P70 as showRewardedAd()
    participant P71 as isBillingConfigured()
    participant P72 as sampleSolution()
    participant P73 as showInterstitialAd()
    participant P74 as focusStudySection()
    participant P75 as speak()
    participant P76 as ageGroupFromAge()
    participant P77 as applyStorePack()
    participant P78 as buyStreakShield()
    participant P79 as screen()
    participant P80 as renderDrill()
    participant P81 as icon()
    participant P82 as renderSettingsView()
    participant P83 as mindDnaCard()
    participant P84 as complexStep()
    participant P85 as openSharedChallenge()
    participant P86 as numberPuzzle()
    participant P87 as streakPanel()
    participant P88 as expertLineup()
    participant P89 as validate()
    participant P90 as pipes()
    participant P91 as paintTangram()
    participant P92 as tangram()
    participant P93 as rankBanner()
    participant P94 as mask()
    participant P95 as patternPuzzle()
    participant P96 as gridPuzzle()
    participant P97 as logicPuzzle()
    participant P98 as expertCrossSums()
    participant P99 as workoutWordChain()
    participant P100 as tileFace()
    participant P101 as buildLevelDrill()
    participant P102 as analyzeDna()
    participant P103 as countSolutions()
    participant P104 as dailyProductSums()
    participant P105 as rearrange()
    participant P106 as snake()
    participant P107 as chapterProgress()
    participant P108 as reconcileStreakShields()
    participant P109 as tourMarkup()
    participant P110 as statsDashboard()
    participant P111 as renderRefTable()
    participant P112 as generateDynamicQuestion()
    participant P113 as buildChapterQuiz()
    participant P114 as ends()
    participant P115 as validate()
    participant P116 as compass()
    participant P117 as silhouette()
    participant P118 as ordered()
    participant P119 as polyomino()
    participant P120 as bounds()
    participant P121 as tangentPieces()
    participant P122 as wordMissing()
    participant P123 as wordTable()
    participant P124 as fractionMatch()
    participant P125 as migrateState()
    participant P126 as streakInfo()
    participant P127 as wizardSelect()
    participant P128 as skillProfile()
    participant P129 as dailyCalendar()
    participant P130 as clockSvg()
    participant P131 as tangramBoard()
    participant P132 as chapterDiagram()
    participant P133 as renderDnaRadar()
    participant P134 as seq()
    participant P135 as countBinarySolutions()
    participant P136 as memoryPuzzle()
    participant P137 as workoutFlash()
    participant P138 as workoutBalance()
    participant P139 as twists()
    participant P140 as stateOf()
    participant P141 as generate()
    participant P142 as tubing()
    participant P143 as aligned()
    participant P144 as polygonMask()
    participant P145 as shapeAt()
    participant P146 as clockMath()
    participant P147 as stroopFocus()
    participant P148 as quickCount()
    participant P149 as studyChoices()
    participant P150 as buildNotificationPlan()
    participant P151 as boardClue()
    participant P152 as experienceOptions()
    participant P153 as completeIn()
    participant P154 as formulaList()
    participant P155 as introExample()
    participant P156 as renderShareCardHtml()
    participant P157 as makeChoiceSet()
    participant P158 as clearPeerNotes()
    participant P159 as polygonPoints()
    participant P160 as validSlide()
    participant P161 as pairHint()
    participant P162 as spun()
    participant P163 as wordScramble()
    participant P164 as wordChain()
    participant P165 as alphaOrder()
    participant P166 as sanitizeJsonValue()
    participant P167 as learningGoalOptions()
    participant P168 as professionOptions()
    participant P169 as slideHint()
    participant P170 as buildLesson()
    participant P171 as learnerAge()
    participant P172 as total()
    participant P173 as refreshDate()
    participant P174 as needsOnboarding()
    participant P175 as learningFields()
    participant P176 as todayWorkout()
    participant P177 as rankTitleFor()
    participant P178 as positionTour()
    P0->>+ P1: calls
    P1-->>- P0: return
    P1->>+ P2: calls
    P2-->>- P1: return
    P2->>+ P1: calls
    P1-->>- P2: return
    P2->>+ P0: calls
    P0-->>- P2: return
    P2->>+ P3: calls
    P3-->>- P2: return
    P2->>+ P4: calls
    P4-->>- P2: return
    P2->>+ P5: calls
    P5-->>- P2: return
    P2->>+ P6: calls
    P6-->>- P2: return
    P2->>+ P7: calls
    P7-->>- P2: return
    P2->>+ P8: calls
    P8-->>- P2: return
    P2->>+ P9: calls
    P9-->>- P2: return
    P2->>+ P10: calls
    P10-->>- P2: return
    P2->>+ P11: calls
    P11-->>- P2: return
    P2->>+ P12: calls
    P12-->>- P2: return
    P2->>+ P13: calls
    P13-->>- P2: return
    P2->>+ P14: calls
    P14-->>- P2: return
    P2->>+ P15: calls
    P15-->>- P2: return
    P2->>+ P16: calls
    P16-->>- P2: return
    P2->>+ P17: calls
    P17-->>- P2: return
    P2->>+ P18: calls
    P18-->>- P2: return
    P2->>+ P19: calls
    P19-->>- P2: return
    P2->>+ P20: calls
    P20-->>- P2: return
    P2->>+ P21: calls
    P21-->>- P2: return
    P2->>+ P22: calls
    P22-->>- P2: return
    P2->>+ P23: calls
    P23-->>- P2: return
    P2->>+ P24: calls
    P24-->>- P2: return
    P2->>+ P25: calls
    P25-->>- P2: return
    P2->>+ P26: calls
    P26-->>- P2: return
    P2->>+ P27: calls
    P27-->>- P2: return
    P2->>+ P28: calls
    P28-->>- P2: return
    P2->>+ P29: calls
    P29-->>- P2: return
    P2->>+ P30: calls
    P30-->>- P2: return
    P2->>+ P31: calls
    P31-->>- P2: return
    P2->>+ P32: calls
    P32-->>- P2: return
    P2->>+ P33: calls
    P33-->>- P2: return
    P2->>+ P34: calls
    P34-->>- P2: return
    P2->>+ P35: calls
    P35-->>- P2: return
    P2->>+ P36: calls
    P36-->>- P2: return
    P2->>+ P37: calls
    P37-->>- P2: return
    P2->>+ P38: calls
    P38-->>- P2: return
    P2->>+ P39: calls
    P39-->>- P2: return
    P2->>+ P40: calls
    P40-->>- P2: return
    P2->>+ P41: calls
    P41-->>- P2: return
    P2->>+ P42: calls
    P42-->>- P2: return
    P2->>+ P43: calls
    P43-->>- P2: return
    P2->>+ P44: calls
    P44-->>- P2: return
    P2->>+ P45: calls
    P45-->>- P2: return
    P2->>+ P46: calls
    P46-->>- P2: return
    P2->>+ P47: calls
    P47-->>- P2: return
    P2->>+ P48: calls
    P48-->>- P2: return
    P2->>+ P49: calls
    P49-->>- P2: return
    P2->>+ P50: calls
    P50-->>- P2: return
    P2->>+ P51: calls
    P51-->>- P2: return
    P2->>+ P52: calls
    P52-->>- P2: return
    P2->>+ P53: calls
    P53-->>- P2: return
    P2->>+ P54: calls
    P54-->>- P2: return
    P2->>+ P55: calls
    P55-->>- P2: return
    P2->>+ P56: calls
    P56-->>- P2: return
    P2->>+ P57: calls
    P57-->>- P2: return
    P2->>+ P58: calls
    P58-->>- P2: return
    P2->>+ P59: calls
    P59-->>- P2: return
    P2->>+ P60: calls
    P60-->>- P2: return
    P2->>+ P61: calls
    P61-->>- P2: return
    P2->>+ P62: calls
    P62-->>- P2: return
    P2->>+ P63: calls
    P63-->>- P2: return
    P2->>+ P64: calls
    P64-->>- P2: return
    P2->>+ P65: calls
    P65-->>- P2: return
    P2->>+ P66: calls
    P66-->>- P2: return
    P2->>+ P67: calls
    P67-->>- P2: return
    P2->>+ P68: calls
    P68-->>- P2: return
    P2->>+ P69: calls
    P69-->>- P2: return
    P2->>+ P70: calls
    P70-->>- P2: return
    P2->>+ P71: calls
    P71-->>- P2: return
    P2->>+ P72: calls
    P72-->>- P2: return
    P2->>+ P73: calls
    P73-->>- P2: return
    P2->>+ P74: calls
    P74-->>- P2: return
    P2->>+ P75: calls
    P75-->>- P2: return
    P2->>+ P76: calls
    P76-->>- P2: return
    P2->>+ P77: calls
    P77-->>- P2: return
    P2->>+ P78: calls
    P78-->>- P2: return
    P1->>+ P0: calls
    P0-->>- P1: return
    P1->>+ P3: calls
    P3-->>- P1: return
    P1->>+ P5: calls
    P5-->>- P1: return
    P1->>+ P79: calls
    P79-->>- P1: return
    P1->>+ P6: calls
    P6-->>- P1: return
    P1->>+ P8: calls
    P8-->>- P1: return
    P1->>+ P9: calls
    P9-->>- P1: return
    P1->>+ P10: calls
    P10-->>- P1: return
    P1->>+ P80: calls
    P80-->>- P1: return
    P1->>+ P11: calls
    P11-->>- P1: return
    P1->>+ P81: calls
    P81-->>- P1: return
    P1->>+ P82: calls
    P82-->>- P1: return
    P1->>+ P83: calls
    P83-->>- P1: return
    P1->>+ P15: calls
    P15-->>- P1: return
    P1->>+ P84: calls
    P84-->>- P1: return
    P1->>+ P85: calls
    P85-->>- P1: return
    P1->>+ P86: calls
    P86-->>- P1: return
    P1->>+ P87: calls
    P87-->>- P1: return
    P1->>+ P88: calls
    P88-->>- P1: return
    P1->>+ P89: calls
    P89-->>- P1: return
    P1->>+ P90: calls
    P90-->>- P1: return
    P1->>+ P91: calls
    P91-->>- P1: return
    P1->>+ P92: calls
    P92-->>- P1: return
    P1->>+ P32: calls
    P32-->>- P1: return
    P1->>+ P93: calls
    P93-->>- P1: return
    P1->>+ P34: calls
    P34-->>- P1: return
    P1->>+ P36: calls
    P36-->>- P1: return
    P1->>+ P94: calls
    P94-->>- P1: return
    P1->>+ P95: calls
    P95-->>- P1: return
    P1->>+ P96: calls
    P96-->>- P1: return
    P1->>+ P97: calls
    P97-->>- P1: return
    P1->>+ P98: calls
    P98-->>- P1: return
    P1->>+ P99: calls
    P99-->>- P1: return
    P1->>+ P100: calls
    P100-->>- P1: return
    P1->>+ P101: calls
    P101-->>- P1: return
    P1->>+ P102: calls
    P102-->>- P1: return
    P1->>+ P103: calls
    P103-->>- P1: return
    P1->>+ P104: calls
    P104-->>- P1: return
    P1->>+ P105: calls
    P105-->>- P1: return
    P1->>+ P106: calls
    P106-->>- P1: return
    P1->>+ P107: calls
    P107-->>- P1: return
    P1->>+ P108: calls
    P108-->>- P1: return
    P1->>+ P109: calls
    P109-->>- P1: return
    P1->>+ P110: calls
    P110-->>- P1: return
    P1->>+ P111: calls
    P111-->>- P1: return
    P1->>+ P54: calls
    P54-->>- P1: return
    P1->>+ P112: calls
    P112-->>- P1: return
    P1->>+ P113: calls
    P113-->>- P1: return
    P1->>+ P114: calls
    P114-->>- P1: return
    P1->>+ P115: calls
    P115-->>- P1: return
    P1->>+ P116: calls
    P116-->>- P1: return
    P1->>+ P117: calls
    P117-->>- P1: return
    P1->>+ P118: calls
    P118-->>- P1: return
    P1->>+ P119: calls
    P119-->>- P1: return
    P1->>+ P120: calls
    P120-->>- P1: return
    P1->>+ P121: calls
    P121-->>- P1: return
    P1->>+ P122: calls
    P122-->>- P1: return
    P1->>+ P123: calls
    P123-->>- P1: return
    P1->>+ P124: calls
    P124-->>- P1: return
    P1->>+ P125: calls
    P125-->>- P1: return
    P1->>+ P126: calls
    P126-->>- P1: return
    P1->>+ P127: calls
    P127-->>- P1: return
    P1->>+ P57: calls
    P57-->>- P1: return
    P1->>+ P128: calls
    P128-->>- P1: return
    P1->>+ P129: calls
    P129-->>- P1: return
    P1->>+ P130: calls
    P130-->>- P1: return
    P1->>+ P131: calls
    P131-->>- P1: return
    P1->>+ P132: calls
    P132-->>- P1: return
    P1->>+ P133: calls
    P133-->>- P1: return
    P1->>+ P134: calls
    P134-->>- P1: return
    P1->>+ P135: calls
    P135-->>- P1: return
    P1->>+ P136: calls
    P136-->>- P1: return
    P1->>+ P137: calls
    P137-->>- P1: return
    P1->>+ P138: calls
    P138-->>- P1: return
    P1->>+ P139: calls
    P139-->>- P1: return
    P1->>+ P140: calls
    P140-->>- P1: return
    P1->>+ P141: calls
    P141-->>- P1: return
    P1->>+ P142: calls
    P142-->>- P1: return
    P1->>+ P143: calls
    P143-->>- P1: return
    P1->>+ P144: calls
    P144-->>- P1: return
    P1->>+ P145: calls
    P145-->>- P1: return
    P1->>+ P146: calls
    P146-->>- P1: return
    P1->>+ P147: calls
    P147-->>- P1: return
    P1->>+ P148: calls
    P148-->>- P1: return
    P1->>+ P149: calls
    P149-->>- P1: return
    P1->>+ P150: calls
    P150-->>- P1: return
    P1->>+ P65: calls
    P65-->>- P1: return
    P1->>+ P151: calls
    P151-->>- P1: return
    P1->>+ P152: calls
    P152-->>- P1: return
    P1->>+ P153: calls
    P153-->>- P1: return
    P1->>+ P154: calls
    P154-->>- P1: return
    P1->>+ P155: calls
    P155-->>- P1: return
    P1->>+ P156: calls
    P156-->>- P1: return
    P1->>+ P157: calls
    P157-->>- P1: return
    P1->>+ P158: calls
    P158-->>- P1: return
    P1->>+ P159: calls
    P159-->>- P1: return
    P1->>+ P160: calls
    P160-->>- P1: return
    P1->>+ P161: calls
    P161-->>- P1: return
    P1->>+ P162: calls
    P162-->>- P1: return
    P1->>+ P163: calls
    P163-->>- P1: return
    P1->>+ P164: calls
    P164-->>- P1: return
    P1->>+ P165: calls
    P165-->>- P1: return
    P1->>+ P166: calls
    P166-->>- P1: return
    P1->>+ P72: calls
    P72-->>- P1: return
    P1->>+ P167: calls
    P167-->>- P1: return
    P1->>+ P168: calls
    P168-->>- P1: return
    P1->>+ P169: calls
    P169-->>- P1: return
    P1->>+ P170: calls
    P170-->>- P1: return
    P0->>+ P2: calls
    P2-->>- P0: return
    P0->>+ P3: calls
    P3-->>- P0: return
    P0->>+ P5: calls
    P5-->>- P0: return
    P0->>+ P79: calls
    P79-->>- P0: return
    P0->>+ P7: calls
    P7-->>- P0: return
    P0->>+ P81: calls
    P81-->>- P0: return
    P0->>+ P16: calls
    P16-->>- P0: return
    P0->>+ P171: calls
    P171-->>- P0: return
    P0->>+ P172: calls
    P172-->>- P0: return
    P0->>+ P87: calls
    P87-->>- P0: return
    P0->>+ P32: calls
    P32-->>- P0: return
    P0->>+ P33: calls
    P33-->>- P0: return
    P0->>+ P173: calls
    P173-->>- P0: return
    P0->>+ P39: calls
    P39-->>- P0: return
    P0->>+ P174: calls
    P174-->>- P0: return
    P0->>+ P175: calls
    P175-->>- P0: return
    P0->>+ P109: calls
    P109-->>- P0: return
    P0->>+ P49: calls
    P49-->>- P0: return
    P0->>+ P46: calls
    P46-->>- P0: return
    P0->>+ P176: calls
    P176-->>- P0: return
    P0->>+ P127: calls
    P127-->>- P0: return
    P0->>+ P177: calls
    P177-->>- P0: return
    P0->>+ P153: calls
    P153-->>- P0: return
    P0->>+ P178: calls
    P178-->>- P0: return
```

## Connections by Relation

### calls
- [[map()]] `EXTRACTED`
- [[action()]] `EXTRACTED`
- [[btn()]] `EXTRACTED`
- [[esc()]] `EXTRACTED`
- [[screen()]] `EXTRACTED`
- [[dateKey()]] `EXTRACTED`
- [[icon()]] `INFERRED`
- [[completeOnboardingWizard()]] `EXTRACTED`
- [[learnerAge()]] `INFERRED`
- [[total()]] `EXTRACTED`
- [[streakPanel()]] `EXTRACTED`
- [[unlocked()]] `EXTRACTED`
- [[onboardingPlan()]] `EXTRACTED`
- [[refreshDate()]] `EXTRACTED`
- [[validateOnboardingStep()]] `EXTRACTED`
- [[needsOnboarding()]] `EXTRACTED`
- [[learningFields()]] `INFERRED`
- [[tourMarkup()]] `EXTRACTED`
- [[changeTour()]] `EXTRACTED`
- [[exitActiveGame()]] `EXTRACTED`

### contains
- [[app.js]] `EXTRACTED`

---

*Part of the graphify knowledge wiki. See [[index]] to navigate.*