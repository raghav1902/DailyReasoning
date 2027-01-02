# DailyReasoning by MRAPPS — Google Play Store Release Checklist

## 1. App Identity & Package
- **Display Name:** `DailyReasoning` (`capacitor.config.json`, `strings.xml`, `manifest.webmanifest`)
- **Developer / Studio:** `MRAPPS` (`dist/config.js`, `dist/privacy.html`, `dist/settings-ui.js`, `strings.xml`)
- **Package ID:** `com.mrapps.mindfinity`
- **Target Android SDK:** `37` (`minSdkVersion: 26`, configured in `android/variables.gradle`)
- **Version / Build:** Read dynamically via `@capacitor/app` `App.getInfo()` (`versionCode 1`, `versionName "1.0.0"` in `android/app/build.gradle`)
- **Offline Bundle:** `dist/` synced into `android/app/src/main/assets/public` via `npm run cap:sync`
- **Installed Native Plugins:** `@capacitor/app`, `@capacitor/haptics`, `@capacitor/status-bar`, `@capacitor/local-notifications`, `@capgo/native-purchases` (Google Play payments, off). `@capacitor-community/admob` is **not in the Android build**: `android.includePlugins` in `capacitor.config.json` leaves it out

## 2. Central Release Configuration (`dist/config.js`) — Action Required Before Publishing
Populate these intentionally blank fields inside `dist/config.js` before building your release `.aab`:
- `supportEmail` — Developer support email shown in **Settings → Help & Support** and **Settings → About**
- `websiteUrl` — Developer / app homepage shown in **Settings → About**
- `playStoreUrl` — Already filled from the package ID. Used by **Rate DailyReasoning** and **Share app**; the page opens once the app is published
- `privacyPolicyUrl` — Public HTTPS URL hosting `dist/privacy.html` for Google Play Console
- *(Optional Monetization)* `admobRewardedHintId`, `admobRewardedStreakId`, `admobInterstitialId` — Leave `''` for the first release. Ads need more than an ID now: see `docs/earning-setup.md`.

- *(Optional Google backup)* `googleBackupOn` — Leave `false` until the steps in `docs/google-backup-setup.md` are done.

## 3. Audited Android Manifest & Permissions
- `android:allowBackup="false"` — Declared in `AndroidManifest.xml` and disclosed in `dist/privacy.html` so local game saves and entitlements are not exposed via Android ADB/cloud backups.
- `android:usesCleartextTraffic="false"` + `network_security_config.xml` — Blocks unencrypted HTTP traffic; `MainActivity.java` also disables WebView file access and geolocation.
- `INTERNET` — Declared by Capacitor WebView container metadata (zero remote analytics or API calls during offline play).
- `VIBRATE` — Optional haptic feedback on moves and wins.
- `POST_NOTIFICATIONS`, `RECEIVE_BOOT_COMPLETED`, `WAKE_LOCK` — Merged by `@capacitor/local-notifications` for optional on-device Daily/Workout/Streak reminders (`SCHEDULE_EXACT_ALARM` explicitly removed via `tools:node="remove"`, using `isExactNotification: false`).

## 4. Build Signed `.aab` (On a machine with Android Studio / JDK 21)
1. Open `mindfinity/android` in Android Studio (`npm run cap:open`), or install JDK 21 and Android SDK.
2. Increment `versionCode` and `versionName` in `android/app/build.gradle` cleanly for each release.
3. In Android Studio: **Build → Generate Signed Bundle / APK → Android App Bundle**.
4. Create & safely back up your upload keystore (`.jks`) — never lose this key.
5. Build the `release` `.aab` (`minifyEnabled true` and `shrinkResources true` are configured in `android/app/build.gradle`) and smoke-test the signed APK/bundle on a physical Android device (back button, status bar themes, local notifications, offline boot, and notched safe-areas).
6. Run `npm run release:check` (and `node release-check.mjs --strict` after populating `dist/config.js`) followed by `npm run cap:sync` before opening Android Studio for the final upload bundle.

## 5. Ready Store Assets (`store-assets/`)
- **App Icon (`512×512`):** `store-assets/icon-512.png`
- **Feature Graphic (`1024×500`):** `store-assets/feature-graphic-1024x500.png`
- **Phone Screenshots (`1080×1920`):** `store-assets/screenshots/01-home.png` through `05-progress.png`. After any design change, run `node store-assets/make-screenshots.mjs` to take them again
- **Privacy Policy:** `dist/privacy.html` (host on HTTPS e.g. GitHub Pages / Cloudflare Pages and paste the live URL in Google Play Console)

## 6. Play Console Listing & Data Safety Answers
- **Short description (<=80 chars):**
  `SSC, RRB and placement mocks, lessons and puzzles. Hindi and English. Offline.`
- **Languages:** English is the default language of the listing. Add a Hindi (hi-IN) translation too, because the app can be used in Hindi. English-language questions and company papers stay in English, so say "in Hindi and English", not "fully in Hindi".
- **Category:** `Education` or `Puzzle`
- **Data Safety answers.** Pick the row that matches `dist/config.js` in the build you upload. Change the form again whenever a switch changes.

  | What is on | Answer |
  |---|---|
  | Nothing (as shipped: no ad library in the build, no AdMob IDs, `useTestAds`, `proOnSale`, `examPackOnSale` and `googleBackupOn` all `false`) | Collects or shares user data: **No**. Names, ages, progress and the diagnostic log stay on the phone, and Google does not ask you to declare data that never leaves it. |
  | Ads (any AdMob ID filled in) | **Yes**, collected and shared, for advertising, analytics and fraud prevention. Declare: **Approximate location** (from the IP address), **App interactions**, **Crash logs and diagnostics**, **Device or other IDs** (advertising ID, app set ID). Encrypted in transit: **Yes**. Also set the **Ads** declaration to Yes. |
  | Pro or the Exam Pack (`proOnSale` or `examPackOnSale` is `true`) | Card and UPI details go straight to Google Play and the app never sees them, so they are not declared. The app does ask Google Play whether something was bought. Google gives no firm rule for this case; declaring **Purchase history** (purpose: app functionality) is the careful answer. |
  | Google backup (`googleBackupOn: true`) | The learner sends the file to their own Google Drive and MRAPPS never receives it. Google's help says this usually needs no declaration when the developer cannot access the data. Read that section again before you submit. |

  - **Advertising ID declaration** (a separate Play Console form): answer **No**. The ad library is not in the build and the manifest removes the `AD_ID` permission. `node release-check.mjs` fails if either comes back.
  - **Data deletion question:** Settings has reset and delete-profile buttons, and Stop Google backup can delete the Drive file. AdMob data is deleted through Google's own controls.
  - Sources: [Google's Data Safety help](https://support.google.com/googleplay/android-developer/answer/10787469), [AdMob data disclosure](https://developers.google.com/admob/android/privacy/play-data-disclosure). Read both again on the day you submit, because Google updates them.
- **Target Audience / Families:**
  - **Tick:** ages 6–8, 9–12, 13–15, 16–17 and 18 and over. The app has lessons for Classes 1 to 7 and a Kids mode, so choosing only 13+ would not match what reviewers see. Leave out 5 and under.
  - **Families policy, as the app stands:** no ads, no ad library, no advertising ID, no accounts, nothing collected, and a parent check before the Store or any outside link. Answer **No** to "Does your app contain ads?".
  - **Keep `googleBackupOn: false` in the first release.** When it is on, it is offered only to learners of 18 and over.
  - **Ads later:** an ad library that is only switched off still counts under the Families policy. Read `docs/earning-setup.md`, section 2, before adding it back. `dist/store.js` (`noAdsFor`) never lets an ad load for anyone under 13 or with no age given.
  - Source: [Google Play Families policies](https://support.google.com/googleplay/android-developer/answer/9893335), read on 2 January 2027. Read it again on the day you submit.

## 7. Pre-Production Launch Gate
- For new personal Google Play Console accounts, complete the required **14-day closed test** (12+ testers opted in) before applying for production access.
