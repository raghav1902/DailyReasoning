# Turning on earnings

The app already contains the code for Pro (a monthly or yearly plan), the Exam Pack (paid once), reward ads and full-screen ads. All of them are off. Payments need only your own account. Ads also need the steps in section 2, because children use the app. Lessons, levels and quizzes keep working offline.

Choose Pro or the Exam Pack for the first release. Both can be on together, but two offers are harder to understand than one. A learner who has Pro is never shown the Exam Pack.

## 1a. Pro (subscription)

1. In Play Console, set up a payments profile and upload a build to Internal testing.
2. Go to Monetise > Products > Subscriptions and create a subscription with the ID `dailyreasoning_pro`.
3. Add two auto-renewing base plans to it. Their IDs must be exactly `monthly` and `yearly`. Set the prices (₹99 and ₹599) and **activate** both. **Auto-renewing is what makes auto pay work**: Google Play then takes the money every month or year by itself, by UPI AutoPay, card or Play balance, and sends you your share. A prepaid base plan would not renew. Leave the grace period and the account hold as Google Play suggests: they give a buyer time when a payment fails. Do not add a free-trial offer: the app has its own free days, without a card, and auto pay never starts from them.
4. In `dist/config.js`, set `proOnSale: true`.
5. Add your Gmail under Setup > License testing and install from the Internal testing link. Then try each of these once. A tester is not charged, and a tester's month lasts five minutes:
   - Buy monthly. Pro starts, and the plans page shows the card and the price from Google Play.
   - Switch to yearly. Google Play says that the remaining days are added.
   - Wait for the first renewal. Pro stays on, and the plans page says "Auto pay is on".
   - Stop auto pay in Google Play and go back to the app. The page says "Auto pay is off", and Pro stays on until the paid time is over. Then the app says once that it has ended.
   - Buy with the "test card, always approves", then change the payment method in Google Play to the "test card, always declines". After the next renewal the app says that the last payment did not go through, with a button that leads to Google Play. Change the card back: Pro returns by itself.
   - Pay with the "slow test card, approves after a few minutes". The page says that the payment is on its way, and Pro starts by itself.
   - Delete the app, install it again and choose Restore purchase.

Before `proOnSale` is on, nobody has a daily limit, except on localhost where the limits can be tried. From then on Free has 6 new levels and 30 practice questions a day, and mock 1 of each exam. Change the numbers in `dist/config.js`.

The app believes what Google Play says on the phone. There is no server that checks it again, so a modified app could pretend to have paid. That is normal at the start. Add a server check when sales are large enough to matter.

## 1b. Exam Pack (paid once)

1. In Play Console, set up a payments profile and upload a build to Internal testing.
2. Go to Monetise > Products > One-time products and create a product with the ID `placement_pack_pro`. Set the price (₹99) and make it **Active**.
3. In `dist/config.js`, set `examPackOnSale: true`.
4. Add your Gmail under Setup > License testing, install from the Internal testing link and buy the pack. Testers are not charged.

When this is on, the TCS sample, Mock 1 of each exam and all class tests stay free. The other mocks show two questions, then the offer. Until then every mock is open and free.

If Google Play refunds a purchase, the app takes the pack away the next time it is opened online. A buyer who is offline keeps it.

## 2. Ads (not in the first release)

The AdMob library is left out of the Android build on purpose. The app has Classes 1 to 7 and a Kids mode, so Google's Families policy applies, and for that policy an ad library that is only switched off still counts. Start with payments. Add ads only if you need them, and read the [Families policy](https://support.google.com/googleplay/android-developer/answer/9893335) again on that day.

What the app already does: nobody under 13, and nobody whose age is not known, is ever shown an ad or has ad code started for them. Learners of 13 to 17 get non-personalised, G-rated ads only.

To add ads:

1. Create an app in AdMob. Add its **app ID** (it contains `~`) to `android/app/src/main/res/values/strings.xml`:
   `<string name="admob_app_id">your app ID</string>`
   and this inside `<application>` in `AndroidManifest.xml`:
   `<meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="@string/admob_app_id" />`
   Keep the lines that remove `AD_ID`: Google does not allow the advertising ID for children.
   Then add `"@capacitor-community/admob"` to `android.includePlugins` in `capacitor.config.json` and run `npx cap sync android`.
2. Create two **Rewarded** units and put their IDs (they contain `/`) in `dist/config.js`: `admobRewardedHintId` and `admobRewardedPlacementId`. `admobRewardedStreakId` is optional.
3. In AdMob, open Privacy & messaging and publish the European regulations message. Without it, users in Europe may get no ads.
4. Leave `admobInterstitialId` empty at first. Add it when people are coming back regularly.

To see sample ads on a phone before you have an account, do step 1 with Google's sample app ID and set `useTestAds: true`. Set it back to `false` before uploading. Never tap your own real ads: AdMob can close the account.

## 3. Build

```
npm install
npx cap sync android
node release-check.mjs --strict
```

Then build the signed bundle in Android Studio.

## 4. Play Console forms

- **Ads:** answer No for the first release. Change it to Yes in the release that adds ads.
- **Target audience:** ages 6–8, 9–12, 13–15, 16–17 and 18 and over. See section 6 of `PLAY_STORE_CHECKLIST.md`.
- **Data safety:** use the table in section 6 of `PLAY_STORE_CHECKLIST.md`.
- **Privacy policy:** publish `dist/privacy.html` on a public web address and put the link in `privacyPolicyUrl`.

## Settings you can change in `dist/config.js`

| Setting | Now | Meaning |
|---|---|---|
| `proOnSale` | `false` | Sell Pro and turn on the daily limits of Free |
| `proTrialDays` | `3` | Free Pro days for each learner, once. `0` turns them off |
| `freeLevelsPerDay` | `6` | New levels a day on Free |
| `freeQuestionsPerDay` | `30` | Practice questions a day on Free |
| `examPackOnSale` | `false` | Sell the pack and lock Mock 2 onwards. While `false`, all mocks are free |
| `rewardAdsPerDay` | `3` | Most reward ads one learner can watch in a day |
| `freeHints` | `1` | Daily hints for free users |
| `examPackHints` | `5` | Daily hints for buyers |
| `useTestAds` | `false` | Show Google's sample ads |
