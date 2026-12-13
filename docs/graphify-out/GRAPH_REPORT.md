# Graph Report - D:\HyperByte Studios\New folder\mindfinity\dist  (2026-12-12)

## Corpus Check
- 22 files · ~58,519 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 518 nodes · 1340 edges · 14 communities detected
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 231 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]

## God Nodes (most connected - your core abstractions)
1. `map()` - 110 edges
2. `action()` - 79 edges
3. `home()` - 26 edges
4. `shuffled()` - 23 edges
5. `btn()` - 21 edges
6. `esc()` - 20 edges
7. `save()` - 20 edges
8. `startGame()` - 19 edges
9. `fill()` - 18 edges
10. `dateKey()` - 17 edges

## Surprising Connections (you probably didn't know these)
- `validateOnboardingStep()` --calls--> `validatePlayerName()`  [INFERRED]
  D:\HyperByte Studios\New folder\mindfinity\dist\app.js → D:\HyperByte Studios\New folder\mindfinity\dist\profiles.js
- `action()` --calls--> `ageGroupFromAge()`  [INFERRED]
  D:\HyperByte Studios\New folder\mindfinity\dist\app.js → D:\HyperByte Studios\New folder\mindfinity\dist\profiles.js
- `action()` --calls--> `buyStreakShield()`  [INFERRED]
  D:\HyperByte Studios\New folder\mindfinity\dist\app.js → D:\HyperByte Studios\New folder\mindfinity\dist\streak.js
- `finish()` --calls--> `shouldTriggerInterstitial()`  [INFERRED]
  D:\HyperByte Studios\New folder\mindfinity\dist\app.js → D:\HyperByte Studios\New folder\mindfinity\dist\ads.js
- `action()` --calls--> `applyStorePack()`  [INFERRED]
  D:\HyperByte Studios\New folder\mindfinity\dist\app.js → D:\HyperByte Studios\New folder\mindfinity\dist\ads.js

## Communities

### Community 0 - "Community 0"
_Generates and manages varied logic, memory, number, and tangram puzzles, including solution counting and shareable image export._
Cohesion: 0.04
Nodes (118): exportShareCardPng(), key, map(), tangramBoard(), arrows, colours, countBinarySolutions(), countSolutions() (+110 more)

### Community 1 - "Community 1"

Cohesion: 0.02
Nodes (102): act, activeChapterId, ag, age, agId, allSingle, audioCtx, avatars (+94 more)

### Community 2 - "Community 2"

Cohesion: 0.08
Nodes (65): applyStorePack(), configureAdMobPrivacy(), HINT_AD_REWARD, INTERSTITIAL_FREQUENCY, INTERSTITIAL_LEVEL_MIN, isBillingConfigured(), shouldTriggerInterstitial(), showInterstitialAd() (+57 more)

### Community 3 - "Community 3"

Cohesion: 0.07
Nodes (44): buildAppNotifPlan(), buildShareData(), changeTour(), completeIn(), configure(), dailyCalendar(), dateKey(), formatDuration() (+36 more)

### Community 4 - "Community 4"

Cohesion: 0.1
Nodes (43): completionButton(), formulaList(), learnHub(), nextDrillStep(), onboardingPlan(), openChapter(), pillarMeta(), renderDrill() (+35 more)

### Community 5 - "Community 5"

Cohesion: 0.14
Nodes (26): begin(), dailyPlan(), level(), levelTile(), openExpert(), openSharedChallenge(), puzzleForEntry(), unlocked() (+18 more)

### Community 6 - "Community 6"

Cohesion: 0.12
Nodes (23): applyBoardMove(), buildSessionSnapshot(), clearPeerNotes(), completeGame(), computeElapsed(), computeHint(), createGameSession(), MAX_MISTAKES (+15 more)

### Community 7 - "Community 7"

Cohesion: 0.17
Nodes (21): applyLearnerAgeGroup(), applyProfile(), ageGroupFromAge(), ageGroups, applyProfilePreset(), applySnapshot(), buildDefaultState(), chapterPassScore (+13 more)

### Community 8 - "Community 8"

Cohesion: 0.19
Nodes (19): achievements(), adaptiveDifficultyFor(), mindDnaCard(), skillProfile(), recommendedChapterForSkill(), analyzeDna(), computeSkillScore(), daysBetween() (+11 more)

### Community 9 - "Community 9"

Cohesion: 0.21
Nodes (14): experienceOptions(), buildNotificationPlan(), DAILY_HOOKS, effectiveReminderTime(), actionRow(), btn(), esc(), learningGoalOptions() (+6 more)

### Community 10 - "Community 10"

Cohesion: 0.4
Nodes (4): factoryOutput, otherChapters, planetRotations, quarterlySales

### Community 11 - "Community 11"

Cohesion: 0.4
Nodes (4): extraLessons, probability, statistics, topics

### Community 12 - "Community 12"

Cohesion: 0.4
Nodes (3): assets, CACHE, old

### Community 13 - "Community 13"

Cohesion: 1.0
Nodes (1): quantChapters

## Knowledge Gaps
- **160 isolated node(s):** `HINT_AD_REWARD`, `INTERSTITIAL_LEVEL_MIN`, `INTERSTITIAL_FREQUENCY`, `STORE_PACKS`, `showRewardedHintAd` (+155 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `Community 13`** (2 nodes): `quantChapters`, `aptitude-quant.js`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.