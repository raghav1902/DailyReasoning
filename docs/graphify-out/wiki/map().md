# map()

> God node · 110 connections · [D:\HyperByte Studios\New folder\mindfinity\dist\app.js](file:///D:/HyperByte%20Studios/New%20folder/mindfinity/dist/app.js#L440)

## Call Trace Diagram

```mermaid
sequenceDiagram
    participant P0 as map()
    participant P1 as action()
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
    participant P26 as save()
    participant P27 as renderGame()
    participant P28 as nav()
    participant P29 as learnHub()
    participant P30 as openChapter()
    participant P31 as setupScreen()
    participant P32 as move()
    participant P33 as startDrill()
    participant P34 as nextDrillStep()
    participant P35 as curriculum()
    participant P36 as toast()
    participant P37 as begin()
    participant P38 as ensureAptitudeState()
    participant P39 as pauseClock()
    participant P40 as modal()
    participant P41 as settings()
    participant P42 as tone()
    participant P43 as vibrate()
    participant P44 as $()
    participant P45 as startWorkout()
    participant P46 as level()
    participant P47 as hint()
    participant P48 as persist()
    participant P49 as restart()
    participant P50 as startChapterQuiz()
    participant P51 as achievements()
    participant P52 as syncNotifications()
    participant P53 as openStore()
    participant P54 as startMixedQuiz()
    participant P55 as buildDefaultState()
    participant P56 as markFieldError()
    participant P57 as runWithParentalGate()
    participant P58 as activateBoard()
    participant P59 as promptPause()
    participant P60 as validateStudyFields()
    participant P61 as answerDrill()
    participant P62 as applyProfile()
    participant P63 as captureOnboardingInputs()
    participant P64 as openExpert()
    participant P65 as demonstrate()
    participant P66 as captureStudyFields()
    participant P67 as returnToGame()
    participant P68 as levelPlan()
    participant P69 as canRecoverStreak()
    participant P70 as leave()
    participant P71 as openWorld()
    participant P72 as refreshRuntimeCache()
    participant P73 as music()
    participant P74 as setExperience()
    participant P75 as resumeClock()
    participant P76 as buildShareData()
    participant P77 as exportShareCardPng()
    participant P78 as supportsNotes()
    participant P79 as ageFromDob()
    participant P80 as ruleText()
    participant P81 as configure()
    participant P82 as effectiveTheme()
    participant P83 as isKidsMode()
    participant P84 as showRewardedAd()
    participant P85 as isBillingConfigured()
    participant P86 as sampleSolution()
    participant P87 as showInterstitialAd()
    participant P88 as focusStudySection()
    participant P89 as speak()
    participant P90 as ageGroupFromAge()
    participant P91 as applyStorePack()
    participant P92 as buyStreakShield()
    participant P93 as renderDrill()
    participant P94 as renderSettingsView()
    participant P95 as mindDnaCard()
    participant P96 as complexStep()
    participant P97 as openSharedChallenge()
    participant P98 as numberPuzzle()
    participant P99 as expertLineup()
    participant P100 as validate()
    participant P101 as pipes()
    participant P102 as paintTangram()
    participant P103 as tangram()
    participant P104 as rankBanner()
    participant P105 as mask()
    participant P106 as patternPuzzle()
    participant P107 as gridPuzzle()
    participant P108 as logicPuzzle()
    participant P109 as expertCrossSums()
    participant P110 as workoutWordChain()
    participant P111 as tileFace()
    participant P112 as buildLevelDrill()
    participant P113 as analyzeDna()
    participant P114 as countSolutions()
    participant P115 as dailyProductSums()
    participant P116 as rearrange()
    participant P117 as snake()
    participant P118 as chapterProgress()
    participant P119 as reconcileStreakShields()
    participant P120 as statsDashboard()
    participant P121 as renderRefTable()
    participant P122 as generateDynamicQuestion()
    participant P123 as buildChapterQuiz()
    participant P124 as ends()
    participant P125 as validate()
    participant P126 as compass()
    participant P127 as silhouette()
    participant P128 as ordered()
    participant P129 as polyomino()
    participant P130 as bounds()
    participant P131 as tangentPieces()
    participant P132 as wordMissing()
    participant P133 as wordTable()
    participant P134 as fractionMatch()
    participant P135 as migrateState()
    participant P136 as streakInfo()
    participant P137 as skillProfile()
    participant P138 as dailyCalendar()
    participant P139 as clockSvg()
    participant P140 as tangramBoard()
    participant P141 as chapterDiagram()
    participant P142 as renderDnaRadar()
    participant P143 as seq()
    participant P144 as countBinarySolutions()
    participant P145 as memoryPuzzle()
    participant P146 as workoutFlash()
    participant P147 as workoutBalance()
    participant P148 as twists()
    participant P149 as stateOf()
    participant P150 as generate()
    participant P151 as tubing()
    participant P152 as aligned()
    participant P153 as polygonMask()
    participant P154 as shapeAt()
    participant P155 as clockMath()
    participant P156 as stroopFocus()
    participant P157 as quickCount()
    participant P158 as studyChoices()
    participant P159 as buildNotificationPlan()
    participant P160 as boardClue()
    participant P161 as experienceOptions()
    participant P162 as formulaList()
    participant P163 as introExample()
    participant P164 as renderShareCardHtml()
    participant P165 as makeChoiceSet()
    participant P166 as clearPeerNotes()
    participant P167 as polygonPoints()
    participant P168 as validSlide()
    participant P169 as pairHint()
    participant P170 as spun()
    participant P171 as wordScramble()
    participant P172 as wordChain()
    participant P173 as alphaOrder()
    participant P174 as sanitizeJsonValue()
    participant P175 as learningGoalOptions()
    participant P176 as professionOptions()
    participant P177 as slideHint()
    participant P178 as buildLesson()
    P0->>+ P1: calls
    P1-->>- P0: return
    P1->>+ P0: calls
    P0-->>- P1: return
    P1->>+ P2: calls
    P2-->>- P1: return
    P2->>+ P0: calls
    P0-->>- P2: return
    P2->>+ P1: calls
    P1-->>- P2: return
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
    P1->>+ P26: calls
    P26-->>- P1: return
    P1->>+ P4: calls
    P4-->>- P1: return
    P1->>+ P27: calls
    P27-->>- P1: return
    P1->>+ P6: calls
    P6-->>- P1: return
    P1->>+ P28: calls
    P28-->>- P1: return
    P1->>+ P29: calls
    P29-->>- P1: return
    P1->>+ P30: calls
    P30-->>- P1: return
    P1->>+ P31: calls
    P31-->>- P1: return
    P1->>+ P32: calls
    P32-->>- P1: return
    P1->>+ P33: calls
    P33-->>- P1: return
    P1->>+ P34: calls
    P34-->>- P1: return
    P1->>+ P35: calls
    P35-->>- P1: return
    P1->>+ P8: calls
    P8-->>- P1: return
    P1->>+ P36: calls
    P36-->>- P1: return
    P1->>+ P37: calls
    P37-->>- P1: return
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
    P1->>+ P12: calls
    P12-->>- P1: return
    P1->>+ P13: calls
    P13-->>- P1: return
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
    P1->>+ P15: calls
    P15-->>- P1: return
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
    P1->>+ P61: calls
    P61-->>- P1: return
    P1->>+ P20: calls
    P20-->>- P1: return
    P1->>+ P62: calls
    P62-->>- P1: return
    P1->>+ P63: calls
    P63-->>- P1: return
    P1->>+ P19: calls
    P19-->>- P1: return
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
    P0->>+ P2: calls
    P2-->>- P0: return
    P0->>+ P3: calls
    P3-->>- P0: return
    P0->>+ P4: calls
    P4-->>- P0: return
    P0->>+ P5: calls
    P5-->>- P0: return
    P0->>+ P27: calls
    P27-->>- P0: return
    P0->>+ P28: calls
    P28-->>- P0: return
    P0->>+ P29: calls
    P29-->>- P0: return
    P0->>+ P30: calls
    P30-->>- P0: return
    P0->>+ P93: calls
    P93-->>- P0: return
    P0->>+ P31: calls
    P31-->>- P0: return
    P0->>+ P7: calls
    P7-->>- P0: return
    P0->>+ P94: calls
    P94-->>- P0: return
    P0->>+ P95: calls
    P95-->>- P0: return
    P0->>+ P35: calls
    P35-->>- P0: return
    P0->>+ P96: calls
    P96-->>- P0: return
    P0->>+ P97: calls
    P97-->>- P0: return
    P0->>+ P98: calls
    P98-->>- P0: return
    P0->>+ P11: calls
    P11-->>- P0: return
    P0->>+ P99: calls
    P99-->>- P0: return
    P0->>+ P100: calls
    P100-->>- P0: return
    P0->>+ P101: calls
    P101-->>- P0: return
    P0->>+ P102: calls
    P102-->>- P0: return
    P0->>+ P103: calls
    P103-->>- P0: return
    P0->>+ P12: calls
    P12-->>- P0: return
    P0->>+ P104: calls
    P104-->>- P0: return
    P0->>+ P51: calls
    P51-->>- P0: return
    P0->>+ P53: calls
    P53-->>- P0: return
    P0->>+ P105: calls
    P105-->>- P0: return
    P0->>+ P106: calls
    P106-->>- P0: return
    P0->>+ P107: calls
    P107-->>- P0: return
    P0->>+ P108: calls
    P108-->>- P0: return
    P0->>+ P109: calls
    P109-->>- P0: return
    P0->>+ P110: calls
    P110-->>- P0: return
    P0->>+ P111: calls
    P111-->>- P0: return
    P0->>+ P112: calls
    P112-->>- P0: return
    P0->>+ P113: calls
    P113-->>- P0: return
    P0->>+ P114: calls
    P114-->>- P0: return
    P0->>+ P115: calls
    P115-->>- P0: return
    P0->>+ P116: calls
    P116-->>- P0: return
    P0->>+ P117: calls
    P117-->>- P0: return
    P0->>+ P118: calls
    P118-->>- P0: return
    P0->>+ P119: calls
    P119-->>- P0: return
    P0->>+ P18: calls
    P18-->>- P0: return
    P0->>+ P120: calls
    P120-->>- P0: return
    P0->>+ P121: calls
    P121-->>- P0: return
    P0->>+ P68: calls
    P68-->>- P0: return
    P0->>+ P122: calls
    P122-->>- P0: return
    P0->>+ P123: calls
    P123-->>- P0: return
    P0->>+ P124: calls
    P124-->>- P0: return
    P0->>+ P125: calls
    P125-->>- P0: return
    P0->>+ P126: calls
    P126-->>- P0: return
    P0->>+ P127: calls
    P127-->>- P0: return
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
    P0->>+ P22: calls
    P22-->>- P0: return
    P0->>+ P71: calls
    P71-->>- P0: return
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
    P0->>+ P143: calls
    P143-->>- P0: return
    P0->>+ P144: calls
    P144-->>- P0: return
    P0->>+ P145: calls
    P145-->>- P0: return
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
    P0->>+ P152: calls
    P152-->>- P0: return
    P0->>+ P153: calls
    P153-->>- P0: return
    P0->>+ P154: calls
    P154-->>- P0: return
    P0->>+ P155: calls
    P155-->>- P0: return
    P0->>+ P156: calls
    P156-->>- P0: return
    P0->>+ P157: calls
    P157-->>- P0: return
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
    P0->>+ P24: calls
    P24-->>- P0: return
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
    P0->>+ P173: calls
    P173-->>- P0: return
    P0->>+ P174: calls
    P174-->>- P0: return
    P0->>+ P86: calls
    P86-->>- P0: return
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
- [[action()]] `EXTRACTED`
- [[home()]] `EXTRACTED`
- [[btn()]] `EXTRACTED`
- [[esc()]] `EXTRACTED`
- [[screen()]] `EXTRACTED`
- [[renderGame()]] `EXTRACTED`
- [[nav()]] `EXTRACTED`
- [[learnHub()]] `EXTRACTED`
- [[openChapter()]] `EXTRACTED`
- [[renderDrill()]] `EXTRACTED`
- [[setupScreen()]] `EXTRACTED`
- [[icon()]] `INFERRED`
- [[renderSettingsView()]] `INFERRED`
- [[mindDnaCard()]] `EXTRACTED`
- [[curriculum()]] `INFERRED`
- [[complexStep()]] `INFERRED`
- [[openSharedChallenge()]] `EXTRACTED`
- [[numberPuzzle()]] `INFERRED`
- [[streakPanel()]] `EXTRACTED`
- [[expertLineup()]] `INFERRED`

### contains
- [[app.js]] `EXTRACTED`

---

*Part of the graphify knowledge wiki. See [[index]] to navigate.*