# save()

> God node · 20 connections · [D:\HyperByte Studios\New folder\mindfinity\dist\app.js](file:///D:/HyperByte%20Studios/New%20folder/mindfinity/dist/app.js#L38)

## Call Trace Diagram

```mermaid
sequenceDiagram
    participant P0 as save()
    participant P1 as action()
    participant P2 as map()
    participant P3 as home()
    participant P4 as btn()
    participant P5 as esc()
    participant P6 as screen()
    participant P7 as renderGame()
    participant P8 as nav()
    participant P9 as learnHub()
    participant P10 as openChapter()
    participant P11 as renderDrill()
    participant P12 as setupScreen()
    participant P13 as icon()
    participant P14 as renderSettingsView()
    participant P15 as mindDnaCard()
    participant P16 as curriculum()
    participant P17 as complexStep()
    participant P18 as openSharedChallenge()
    participant P19 as numberPuzzle()
    participant P20 as streakPanel()
    participant P21 as expertLineup()
    participant P22 as validate()
    participant P23 as pipes()
    participant P24 as paintTangram()
    participant P25 as tangram()
    participant P26 as unlocked()
    participant P27 as rankBanner()
    participant P28 as achievements()
    participant P29 as openStore()
    participant P30 as mask()
    participant P31 as patternPuzzle()
    participant P32 as gridPuzzle()
    participant P33 as logicPuzzle()
    participant P34 as expertCrossSums()
    participant P35 as workoutWordChain()
    participant P36 as tileFace()
    participant P37 as buildLevelDrill()
    participant P38 as analyzeDna()
    participant P39 as countSolutions()
    participant P40 as dailyProductSums()
    participant P41 as rearrange()
    participant P42 as snake()
    participant P43 as chapterProgress()
    participant P44 as reconcileStreakShields()
    participant P45 as tourMarkup()
    participant P46 as statsDashboard()
    participant P47 as renderRefTable()
    participant P48 as levelPlan()
    participant P49 as generateDynamicQuestion()
    participant P50 as buildChapterQuiz()
    participant P51 as ends()
    participant P52 as validate()
    participant P53 as compass()
    participant P54 as silhouette()
    participant P55 as ordered()
    participant P56 as polyomino()
    participant P57 as bounds()
    participant P58 as tangentPieces()
    participant P59 as wordMissing()
    participant P60 as wordTable()
    participant P61 as fractionMatch()
    participant P62 as migrateState()
    participant P63 as streakInfo()
    participant P64 as wizardSelect()
    participant P65 as openWorld()
    participant P66 as skillProfile()
    participant P67 as dailyCalendar()
    participant P68 as clockSvg()
    participant P69 as tangramBoard()
    participant P70 as chapterDiagram()
    participant P71 as renderDnaRadar()
    participant P72 as seq()
    participant P73 as countBinarySolutions()
    participant P74 as memoryPuzzle()
    participant P75 as workoutFlash()
    participant P76 as workoutBalance()
    participant P77 as twists()
    participant P78 as stateOf()
    participant P79 as generate()
    participant P80 as tubing()
    participant P81 as aligned()
    participant P82 as polygonMask()
    participant P83 as shapeAt()
    participant P84 as clockMath()
    participant P85 as stroopFocus()
    participant P86 as quickCount()
    participant P87 as studyChoices()
    participant P88 as buildNotificationPlan()
    participant P89 as ageFromDob()
    participant P90 as boardClue()
    participant P91 as experienceOptions()
    participant P92 as completeIn()
    participant P93 as formulaList()
    participant P94 as introExample()
    participant P95 as renderShareCardHtml()
    participant P96 as makeChoiceSet()
    participant P97 as clearPeerNotes()
    participant P98 as polygonPoints()
    participant P99 as validSlide()
    participant P100 as pairHint()
    participant P101 as spun()
    participant P102 as wordScramble()
    participant P103 as wordChain()
    participant P104 as alphaOrder()
    participant P105 as sanitizeJsonValue()
    participant P106 as sampleSolution()
    participant P107 as learningGoalOptions()
    participant P108 as professionOptions()
    participant P109 as slideHint()
    participant P110 as buildLesson()
    participant P111 as dateKey()
    participant P112 as move()
    participant P113 as startDrill()
    participant P114 as nextDrillStep()
    participant P115 as completeOnboardingWizard()
    participant P116 as toast()
    participant P117 as begin()
    participant P118 as ensureAptitudeState()
    participant P119 as pauseClock()
    participant P120 as modal()
    participant P121 as settings()
    participant P122 as tone()
    participant P123 as vibrate()
    participant P124 as $()
    participant P125 as startWorkout()
    participant P126 as level()
    participant P127 as hint()
    participant P128 as persist()
    participant P129 as restart()
    participant P130 as startChapterQuiz()
    participant P131 as onboardingPlan()
    participant P132 as syncNotifications()
    participant P133 as startMixedQuiz()
    participant P134 as buildDefaultState()
    participant P135 as validateOnboardingStep()
    participant P136 as markFieldError()
    participant P137 as runWithParentalGate()
    participant P138 as activateBoard()
    participant P139 as promptPause()
    participant P140 as validateStudyFields()
    participant P141 as answerDrill()
    participant P142 as exitActiveGame()
    participant P143 as applyProfile()
    participant P144 as captureOnboardingInputs()
    participant P145 as changeTour()
    participant P146 as openExpert()
    participant P147 as demonstrate()
    participant P148 as captureStudyFields()
    participant P149 as returnToGame()
    participant P150 as canRecoverStreak()
    participant P151 as leave()
    participant P152 as refreshRuntimeCache()
    participant P153 as music()
    participant P154 as setExperience()
    participant P155 as resumeClock()
    participant P156 as buildShareData()
    participant P157 as exportShareCardPng()
    participant P158 as supportsNotes()
    participant P159 as ruleText()
    participant P160 as configure()
    participant P161 as effectiveTheme()
    participant P162 as isKidsMode()
    participant P163 as showRewardedAd()
    participant P164 as isBillingConfigured()
    participant P165 as showInterstitialAd()
    participant P166 as focusStudySection()
    participant P167 as speak()
    participant P168 as ageGroupFromAge()
    participant P169 as applyStorePack()
    participant P170 as buyStreakShield()
    participant P171 as startGame()
    participant P172 as finish()
    participant P173 as error()
    participant P174 as playStreak()
    participant P175 as style()
    participant P176 as refreshDate()
    participant P177 as syncActiveIntoRegistry()
    P0->>+ P1: calls
    P1-->>- P0: return
    P1->>+ P2: calls
    P2-->>- P1: return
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
    P2->>+ P79: calls
    P79-->>- P2: return
    P2->>+ P80: calls
    P80-->>- P2: return
    P2->>+ P81: calls
    P81-->>- P2: return
    P2->>+ P82: calls
    P82-->>- P2: return
    P2->>+ P83: calls
    P83-->>- P2: return
    P2->>+ P84: calls
    P84-->>- P2: return
    P2->>+ P85: calls
    P85-->>- P2: return
    P2->>+ P86: calls
    P86-->>- P2: return
    P2->>+ P87: calls
    P87-->>- P2: return
    P2->>+ P88: calls
    P88-->>- P2: return
    P2->>+ P89: calls
    P89-->>- P2: return
    P2->>+ P90: calls
    P90-->>- P2: return
    P2->>+ P91: calls
    P91-->>- P2: return
    P2->>+ P92: calls
    P92-->>- P2: return
    P2->>+ P93: calls
    P93-->>- P2: return
    P2->>+ P94: calls
    P94-->>- P2: return
    P2->>+ P95: calls
    P95-->>- P2: return
    P2->>+ P96: calls
    P96-->>- P2: return
    P2->>+ P97: calls
    P97-->>- P2: return
    P2->>+ P98: calls
    P98-->>- P2: return
    P2->>+ P99: calls
    P99-->>- P2: return
    P2->>+ P100: calls
    P100-->>- P2: return
    P2->>+ P101: calls
    P101-->>- P2: return
    P2->>+ P102: calls
    P102-->>- P2: return
    P2->>+ P103: calls
    P103-->>- P2: return
    P2->>+ P104: calls
    P104-->>- P2: return
    P2->>+ P105: calls
    P105-->>- P2: return
    P2->>+ P106: calls
    P106-->>- P2: return
    P2->>+ P107: calls
    P107-->>- P2: return
    P2->>+ P108: calls
    P108-->>- P2: return
    P2->>+ P109: calls
    P109-->>- P2: return
    P2->>+ P110: calls
    P110-->>- P2: return
    P1->>+ P3: calls
    P3-->>- P1: return
    P1->>+ P4: calls
    P4-->>- P1: return
    P1->>+ P0: calls
    P0-->>- P1: return
    P1->>+ P5: calls
    P5-->>- P1: return
    P1->>+ P7: calls
    P7-->>- P1: return
    P1->>+ P111: calls
    P111-->>- P1: return
    P1->>+ P8: calls
    P8-->>- P1: return
    P1->>+ P9: calls
    P9-->>- P1: return
    P1->>+ P10: calls
    P10-->>- P1: return
    P1->>+ P12: calls
    P12-->>- P1: return
    P1->>+ P112: calls
    P112-->>- P1: return
    P1->>+ P113: calls
    P113-->>- P1: return
    P1->>+ P114: calls
    P114-->>- P1: return
    P1->>+ P16: calls
    P16-->>- P1: return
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
    P1->>+ P128: calls
    P128-->>- P1: return
    P1->>+ P129: calls
    P129-->>- P1: return
    P1->>+ P130: calls
    P130-->>- P1: return
    P1->>+ P26: calls
    P26-->>- P1: return
    P1->>+ P131: calls
    P131-->>- P1: return
    P1->>+ P28: calls
    P28-->>- P1: return
    P1->>+ P132: calls
    P132-->>- P1: return
    P1->>+ P29: calls
    P29-->>- P1: return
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
    P1->>+ P48: calls
    P48-->>- P1: return
    P1->>+ P150: calls
    P150-->>- P1: return
    P1->>+ P151: calls
    P151-->>- P1: return
    P1->>+ P65: calls
    P65-->>- P1: return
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
    P1->>+ P89: calls
    P89-->>- P1: return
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
    P1->>+ P106: calls
    P106-->>- P1: return
    P1->>+ P165: calls
    P165-->>- P1: return
    P1->>+ P166: calls
    P166-->>- P1: return
    P1->>+ P167: calls
    P167-->>- P1: return
    P1->>+ P168: calls
    P168-->>- P1: return
    P1->>+ P169: calls
    P169-->>- P1: return
    P1->>+ P170: calls
    P170-->>- P1: return
    P0->>+ P171: calls
    P171-->>- P0: return
    P0->>+ P111: calls
    P111-->>- P0: return
    P0->>+ P172: calls
    P172-->>- P0: return
    P0->>+ P173: calls
    P173-->>- P0: return
    P0->>+ P114: calls
    P114-->>- P0: return
    P0->>+ P174: calls
    P174-->>- P0: return
    P0->>+ P115: calls
    P115-->>- P0: return
    P0->>+ P116: calls
    P116-->>- P0: return
    P0->>+ P175: calls
    P175-->>- P0: return
    P0->>+ P126: calls
    P126-->>- P0: return
    P0->>+ P128: calls
    P128-->>- P0: return
    P0->>+ P127: calls
    P127-->>- P0: return
    P0->>+ P176: calls
    P176-->>- P0: return
    P0->>+ P177: calls
    P177-->>- P0: return
    P0->>+ P143: calls
    P143-->>- P0: return
    P0->>+ P142: calls
    P142-->>- P0: return
    P0->>+ P154: calls
    P154-->>- P0: return
    P0->>+ P151: calls
    P151-->>- P0: return
```

## Connections by Relation

### calls
- [[action()]] `EXTRACTED`
- [[startGame()]] `EXTRACTED`
- [[dateKey()]] `EXTRACTED`
- [[finish()]] `EXTRACTED`
- [[error()]] `EXTRACTED`
- [[nextDrillStep()]] `EXTRACTED`
- [[playStreak()]] `EXTRACTED`
- [[completeOnboardingWizard()]] `EXTRACTED`
- [[toast()]] `EXTRACTED`
- [[style()]] `EXTRACTED`
- [[level()]] `EXTRACTED`
- [[persist()]] `EXTRACTED`
- [[hint()]] `EXTRACTED`
- [[refreshDate()]] `EXTRACTED`
- [[syncActiveIntoRegistry()]] `INFERRED`
- [[applyProfile()]] `EXTRACTED`
- [[exitActiveGame()]] `EXTRACTED`
- [[setExperience()]] `EXTRACTED`
- [[leave()]] `EXTRACTED`

### contains
- [[app.js]] `EXTRACTED`

---

*Part of the graphify knowledge wiki. See [[index]] to navigate.*