# action()

> God node · 79 connections · [D:\HyperByte Studios\New folder\mindfinity\dist\app.js](file:///D:/HyperByte%20Studios/New%20folder/mindfinity/dist/app.js#L1314)

## Call Trace Diagram

```mermaid
sequenceDiagram
    participant P0 as action()
    participant P1 as map()
    participant P2 as home()
    participant P3 as btn()
    participant P4 as esc()
    participant P5 as screen()
    participant P6 as dateKey()
    participant P7 as icon()
    participant P8 as completeOnboardingWizard()
    participant P9 as learnerAge()
    participant P10 as total()
    participant P11 as streakPanel()
    participant P12 as unlocked()
    participant P13 as onboardingPlan()
    participant P14 as refreshDate()
    participant P15 as validateOnboardingStep()
    participant P16 as needsOnboarding()
    participant P17 as learningFields()
    participant P18 as tourMarkup()
    participant P19 as changeTour()
    participant P20 as exitActiveGame()
    participant P21 as todayWorkout()
    participant P22 as wizardSelect()
    participant P23 as rankTitleFor()
    participant P24 as completeIn()
    participant P25 as positionTour()
    participant P26 as renderGame()
    participant P27 as nav()
    participant P28 as learnHub()
    participant P29 as openChapter()
    participant P30 as renderDrill()
    participant P31 as setupScreen()
    participant P32 as renderSettingsView()
    participant P33 as mindDnaCard()
    participant P34 as curriculum()
    participant P35 as complexStep()
    participant P36 as openSharedChallenge()
    participant P37 as numberPuzzle()
    participant P38 as expertLineup()
    participant P39 as validate()
    participant P40 as pipes()
    participant P41 as paintTangram()
    participant P42 as tangram()
    participant P43 as rankBanner()
    participant P44 as achievements()
    participant P45 as openStore()
    participant P46 as mask()
    participant P47 as patternPuzzle()
    participant P48 as gridPuzzle()
    participant P49 as logicPuzzle()
    participant P50 as expertCrossSums()
    participant P51 as workoutWordChain()
    participant P52 as tileFace()
    participant P53 as buildLevelDrill()
    participant P54 as analyzeDna()
    participant P55 as countSolutions()
    participant P56 as dailyProductSums()
    participant P57 as rearrange()
    participant P58 as snake()
    participant P59 as chapterProgress()
    participant P60 as reconcileStreakShields()
    participant P61 as statsDashboard()
    participant P62 as renderRefTable()
    participant P63 as levelPlan()
    participant P64 as generateDynamicQuestion()
    participant P65 as buildChapterQuiz()
    participant P66 as ends()
    participant P67 as validate()
    participant P68 as compass()
    participant P69 as silhouette()
    participant P70 as ordered()
    participant P71 as polyomino()
    participant P72 as bounds()
    participant P73 as tangentPieces()
    participant P74 as wordMissing()
    participant P75 as wordTable()
    participant P76 as fractionMatch()
    participant P77 as migrateState()
    participant P78 as streakInfo()
    participant P79 as openWorld()
    participant P80 as skillProfile()
    participant P81 as dailyCalendar()
    participant P82 as clockSvg()
    participant P83 as tangramBoard()
    participant P84 as chapterDiagram()
    participant P85 as renderDnaRadar()
    participant P86 as seq()
    participant P87 as countBinarySolutions()
    participant P88 as memoryPuzzle()
    participant P89 as workoutFlash()
    participant P90 as workoutBalance()
    participant P91 as twists()
    participant P92 as stateOf()
    participant P93 as generate()
    participant P94 as tubing()
    participant P95 as aligned()
    participant P96 as polygonMask()
    participant P97 as shapeAt()
    participant P98 as clockMath()
    participant P99 as stroopFocus()
    participant P100 as quickCount()
    participant P101 as studyChoices()
    participant P102 as buildNotificationPlan()
    participant P103 as ageFromDob()
    participant P104 as boardClue()
    participant P105 as experienceOptions()
    participant P106 as formulaList()
    participant P107 as introExample()
    participant P108 as renderShareCardHtml()
    participant P109 as makeChoiceSet()
    participant P110 as clearPeerNotes()
    participant P111 as polygonPoints()
    participant P112 as validSlide()
    participant P113 as pairHint()
    participant P114 as spun()
    participant P115 as wordScramble()
    participant P116 as wordChain()
    participant P117 as alphaOrder()
    participant P118 as sanitizeJsonValue()
    participant P119 as sampleSolution()
    participant P120 as learningGoalOptions()
    participant P121 as professionOptions()
    participant P122 as slideHint()
    participant P123 as buildLesson()
    participant P124 as save()
    participant P125 as move()
    participant P126 as startDrill()
    participant P127 as nextDrillStep()
    participant P128 as toast()
    participant P129 as begin()
    participant P130 as ensureAptitudeState()
    participant P131 as pauseClock()
    participant P132 as modal()
    participant P133 as settings()
    participant P134 as tone()
    participant P135 as vibrate()
    participant P136 as $()
    participant P137 as startWorkout()
    participant P138 as level()
    participant P139 as hint()
    participant P140 as persist()
    participant P141 as restart()
    participant P142 as startChapterQuiz()
    participant P143 as syncNotifications()
    participant P144 as startMixedQuiz()
    participant P145 as buildDefaultState()
    participant P146 as markFieldError()
    participant P147 as runWithParentalGate()
    participant P148 as activateBoard()
    participant P149 as promptPause()
    participant P150 as validateStudyFields()
    participant P151 as answerDrill()
    participant P152 as applyProfile()
    participant P153 as captureOnboardingInputs()
    participant P154 as openExpert()
    participant P155 as demonstrate()
    participant P156 as captureStudyFields()
    participant P157 as returnToGame()
    participant P158 as canRecoverStreak()
    participant P159 as leave()
    participant P160 as refreshRuntimeCache()
    participant P161 as music()
    participant P162 as setExperience()
    participant P163 as resumeClock()
    participant P164 as buildShareData()
    participant P165 as exportShareCardPng()
    participant P166 as supportsNotes()
    participant P167 as ruleText()
    participant P168 as configure()
    participant P169 as effectiveTheme()
    participant P170 as isKidsMode()
    participant P171 as showRewardedAd()
    participant P172 as isBillingConfigured()
    participant P173 as showInterstitialAd()
    participant P174 as focusStudySection()
    participant P175 as speak()
    participant P176 as ageGroupFromAge()
    participant P177 as applyStorePack()
    participant P178 as buyStreakShield()
    P0->>+ P1: calls
    P1-->>- P0: return
    P1->>+ P0: calls
    P0-->>- P1: return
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
    P1->>+ P3: calls
    P3-->>- P1: return
    P1->>+ P4: calls
    P4-->>- P1: return
    P1->>+ P5: calls
    P5-->>- P1: return
    P1->>+ P26: calls
    P26-->>- P1: return
    P1->>+ P27: calls
    P27-->>- P1: return
    P1->>+ P28: calls
    P28-->>- P1: return
    P1->>+ P29: calls
    P29-->>- P1: return
    P1->>+ P30: calls
    P30-->>- P1: return
    P1->>+ P31: calls
    P31-->>- P1: return
    P1->>+ P7: calls
    P7-->>- P1: return
    P1->>+ P32: calls
    P32-->>- P1: return
    P1->>+ P33: calls
    P33-->>- P1: return
    P1->>+ P34: calls
    P34-->>- P1: return
    P1->>+ P35: calls
    P35-->>- P1: return
    P1->>+ P36: calls
    P36-->>- P1: return
    P1->>+ P37: calls
    P37-->>- P1: return
    P1->>+ P11: calls
    P11-->>- P1: return
    P1->>+ P38: calls
    P38-->>- P1: return
    P1->>+ P39: calls
    P39-->>- P1: return
    P1->>+ P40: calls
    P40-->>- P1: return
    P1->>+ P41: calls
    P41-->>- P1: return
    P1->>+ P42: calls
    P42-->>- P1: return
    P1->>+ P12: calls
    P12-->>- P1: return
    P1->>+ P43: calls
    P43-->>- P1: return
    P1->>+ P44: calls
    P44-->>- P1: return
    P1->>+ P45: calls
    P45-->>- P1: return
    P1->>+ P46: calls
    P46-->>- P1: return
    P1->>+ P47: calls
    P47-->>- P1: return
    P1->>+ P48: calls
    P48-->>- P1: return
    P1->>+ P49: calls
    P49-->>- P1: return
    P1->>+ P50: calls
    P50-->>- P1: return
    P1->>+ P51: calls
    P51-->>- P1: return
    P1->>+ P52: calls
    P52-->>- P1: return
    P1->>+ P53: calls
    P53-->>- P1: return
    P1->>+ P54: calls
    P54-->>- P1: return
    P1->>+ P55: calls
    P55-->>- P1: return
    P1->>+ P56: calls
    P56-->>- P1: return
    P1->>+ P57: calls
    P57-->>- P1: return
    P1->>+ P58: calls
    P58-->>- P1: return
    P1->>+ P59: calls
    P59-->>- P1: return
    P1->>+ P60: calls
    P60-->>- P1: return
    P1->>+ P18: calls
    P18-->>- P1: return
    P1->>+ P61: calls
    P61-->>- P1: return
    P1->>+ P62: calls
    P62-->>- P1: return
    P1->>+ P63: calls
    P63-->>- P1: return
    P1->>+ P64: calls
    P64-->>- P1: return
    P1->>+ P65: calls
    P65-->>- P1: return
    P1->>+ P66: calls
    P66-->>- P1: return
    P1->>+ P67: calls
    P67-->>- P1: return
    P1->>+ P68: calls
    P68-->>- P1: return
    P1->>+ P69: calls
    P69-->>- P1: return
    P1->>+ P70: calls
    P70-->>- P1: return
    P1->>+ P71: calls
    P71-->>- P1: return
    P1->>+ P72: calls
    P72-->>- P1: return
    P1->>+ P73: calls
    P73-->>- P1: return
    P1->>+ P74: calls
    P74-->>- P1: return
    P1->>+ P75: calls
    P75-->>- P1: return
    P1->>+ P76: calls
    P76-->>- P1: return
    P1->>+ P77: calls
    P77-->>- P1: return
    P1->>+ P78: calls
    P78-->>- P1: return
    P1->>+ P22: calls
    P22-->>- P1: return
    P1->>+ P79: calls
    P79-->>- P1: return
    P1->>+ P80: calls
    P80-->>- P1: return
    P1->>+ P81: calls
    P81-->>- P1: return
    P1->>+ P82: calls
    P82-->>- P1: return
    P1->>+ P83: calls
    P83-->>- P1: return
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
    P1->>+ P93: calls
    P93-->>- P1: return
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
    P1->>+ P24: calls
    P24-->>- P1: return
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
    P0->>+ P2: calls
    P2-->>- P0: return
    P0->>+ P3: calls
    P3-->>- P0: return
    P0->>+ P124: calls
    P124-->>- P0: return
    P0->>+ P4: calls
    P4-->>- P0: return
    P0->>+ P26: calls
    P26-->>- P0: return
    P0->>+ P6: calls
    P6-->>- P0: return
    P0->>+ P27: calls
    P27-->>- P0: return
    P0->>+ P28: calls
    P28-->>- P0: return
    P0->>+ P29: calls
    P29-->>- P0: return
    P0->>+ P31: calls
    P31-->>- P0: return
    P0->>+ P125: calls
    P125-->>- P0: return
    P0->>+ P126: calls
    P126-->>- P0: return
    P0->>+ P127: calls
    P127-->>- P0: return
    P0->>+ P34: calls
    P34-->>- P0: return
    P0->>+ P8: calls
    P8-->>- P0: return
    P0->>+ P128: calls
    P128-->>- P0: return
    P0->>+ P129: calls
    P129-->>- P0: return
    P0->>+ P130: calls
    P130-->>- P0: return
    P0->>+ P131: calls
    P131-->>- P0: return
    P0->>+ P132: calls
    P132-->>- P0: return
    P0->>+ P133: calls
    P133-->>- P0: return
    P0->>+ P134: calls
    P134-->>- P0: return
    P0->>+ P135: calls
    P135-->>- P0: return
    P0->>+ P136: calls
    P136-->>- P0: return
    P0->>+ P137: calls
    P137-->>- P0: return
    P0->>+ P138: calls
    P138-->>- P0: return
    P0->>+ P139: calls
    P139-->>- P0: return
    P0->>+ P140: calls
    P140-->>- P0: return
    P0->>+ P141: calls
    P141-->>- P0: return
    P0->>+ P142: calls
    P142-->>- P0: return
    P0->>+ P12: calls
    P12-->>- P0: return
    P0->>+ P13: calls
    P13-->>- P0: return
    P0->>+ P44: calls
    P44-->>- P0: return
    P0->>+ P143: calls
    P143-->>- P0: return
    P0->>+ P45: calls
    P45-->>- P0: return
    P0->>+ P144: calls
    P144-->>- P0: return
    P0->>+ P145: calls
    P145-->>- P0: return
    P0->>+ P15: calls
    P15-->>- P0: return
    P0->>+ P146: calls
    P146-->>- P0: return
    P0->>+ P147: calls
    P147-->>- P0: return
    P0->>+ P148: calls
    P148-->>- P0: return
    P0->>+ P149: calls
    P149-->>- P0: return
    P0->>+ P150: calls
    P150-->>- P0: return
    P0->>+ P151: calls
    P151-->>- P0: return
    P0->>+ P20: calls
    P20-->>- P0: return
    P0->>+ P152: calls
    P152-->>- P0: return
    P0->>+ P153: calls
    P153-->>- P0: return
    P0->>+ P19: calls
    P19-->>- P0: return
    P0->>+ P154: calls
    P154-->>- P0: return
    P0->>+ P155: calls
    P155-->>- P0: return
    P0->>+ P156: calls
    P156-->>- P0: return
    P0->>+ P157: calls
    P157-->>- P0: return
    P0->>+ P63: calls
    P63-->>- P0: return
    P0->>+ P158: calls
    P158-->>- P0: return
    P0->>+ P159: calls
    P159-->>- P0: return
    P0->>+ P79: calls
    P79-->>- P0: return
    P0->>+ P160: calls
    P160-->>- P0: return
    P0->>+ P161: calls
    P161-->>- P0: return
    P0->>+ P162: calls
    P162-->>- P0: return
    P0->>+ P163: calls
    P163-->>- P0: return
    P0->>+ P164: calls
    P164-->>- P0: return
    P0->>+ P165: calls
    P165-->>- P0: return
    P0->>+ P166: calls
    P166-->>- P0: return
    P0->>+ P103: calls
    P103-->>- P0: return
    P0->>+ P167: calls
    P167-->>- P0: return
    P0->>+ P168: calls
    P168-->>- P0: return
    P0->>+ P169: calls
    P169-->>- P0: return
    P0->>+ P170: calls
    P170-->>- P0: return
    P0->>+ P171: calls
    P171-->>- P0: return
    P0->>+ P172: calls
    P172-->>- P0: return
    P0->>+ P119: calls
    P119-->>- P0: return
    P0->>+ P173: calls
    P173-->>- P0: return
    P0->>+ P174: calls
    P174-->>- P0: return
    P0->>+ P175: calls
    P175-->>- P0: return
    P0->>+ P176: calls
    P176-->>- P0: return
    P0->>+ P177: calls
    P177-->>- P0: return
    P0->>+ P178: calls
    P178-->>- P0: return
```

## Connections by Relation

### calls
- [[map()]] `EXTRACTED`
- [[home()]] `EXTRACTED`
- [[btn()]] `EXTRACTED`
- [[save()]] `EXTRACTED`
- [[esc()]] `EXTRACTED`
- [[renderGame()]] `EXTRACTED`
- [[dateKey()]] `EXTRACTED`
- [[nav()]] `EXTRACTED`
- [[learnHub()]] `EXTRACTED`
- [[openChapter()]] `EXTRACTED`
- [[setupScreen()]] `EXTRACTED`
- [[move()]] `EXTRACTED`
- [[startDrill()]] `EXTRACTED`
- [[nextDrillStep()]] `EXTRACTED`
- [[curriculum()]] `INFERRED`
- [[completeOnboardingWizard()]] `EXTRACTED`
- [[toast()]] `EXTRACTED`
- [[begin()]] `EXTRACTED`
- [[ensureAptitudeState()]] `INFERRED`
- [[pauseClock()]] `EXTRACTED`

### contains
- [[app.js]] `EXTRACTED`

---

*Part of the graphify knowledge wiki. See [[index]] to navigate.*