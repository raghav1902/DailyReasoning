# Turning on earnings

The app already contains the Exam Pack, reward ads and full-screen ads. All three are off until you add your own accounts. Lessons, levels and quizzes keep working offline.

## 1. Exam Pack (payments)

1. In Play Console, set up a payments profile and upload a build to Internal testing.
2. Go to Monetise > Products > One-time products and create a product with the ID `placement_pack_pro`. Set the price (₹99) and make it **Active**.
3. In `dist/config.js`, set `examPackOnSale: true`.
4. Add your Gmail under Setup > License testing, install from the Internal testing link and buy the pack. Testers are not charged.

When this is on, the TCS sample, Mock 1 of each exam and all class tests stay free. The other mocks show two questions, then the offer. Until then every mock is open and free.

If Google Play refunds a purchase, the app takes the pack away the next time it is opened online. A buyer who is offline keeps it.

## 2. Ads

1. Create an app in AdMob. Copy its **app ID** (it contains `~`) into `admob_app_id` in `android/app/src/main/res/values/strings.xml`.
2. Create two **Rewarded** units and put their IDs (they contain `/`) in `dist/config.js`: `admobRewardedHintId` and `admobRewardedPlacementId`. `admobRewardedStreakId` is optional.
3. In AdMob, open Privacy & messaging and publish the European regulations message. Without it, users in Europe may get no ads.
4. Leave `admobInterstitialId` empty at first. Add it when people are coming back regularly.

To see sample ads on a phone before you have an account, set `useTestAds: true`. Set it back to `false` before uploading. Never tap your own real ads: AdMob can close the account.

## 3. Build

```
npm install
npx cap sync android
node release-check.mjs --strict
```

Then build the signed bundle in Android Studio.

## 4. Play Console forms

- **Ads:** say the app contains ads.
- **Target audience:** include the under-18 age groups you serve. If you include children, follow the Families policy.
- **Data safety:** use the table in section 6 of `PLAY_STORE_CHECKLIST.md`.
- **Privacy policy:** publish `dist/privacy.html` on a public web address and put the link in `privacyPolicyUrl`.

## Settings you can change in `dist/config.js`

| Setting | Now | Meaning |
|---|---|---|
| `examPackOnSale` | `false` | Sell the pack and lock Mock 2 onwards. While `false`, all mocks are free |
| `rewardAdsPerDay` | `3` | Most reward ads one learner can watch in a day |
| `freeHints` | `1` | Daily hints for free users |
| `examPackHints` | `5` | Daily hints for buyers |
| `useTestAds` | `false` | Show Google's sample ads |
