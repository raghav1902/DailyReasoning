# DailyReasoning by MRAPPS — Google Play Store Release Checklist

## 1. App Identity & Package
- **Display Name:** `DailyReasoning` (`capacitor.config.json`, `strings.xml`, `manifest.webmanifest`)
- **Developer / Studio:** `MRAPPS` (`dist/config.js`, `dist/privacy.html`, `dist/settings-ui.js`, `strings.xml`)
- **Package ID:** `com.mrapps.mindfinity`
- **Target Android SDK:** `37` (`minSdkVersion: 26`, configured in `android/variables.gradle`)
- **Version / Build:** Read dynamically via `@capacitor/app` `App.getInfo()` (`versionCode 1`, `versionName "1.0.0"` in `android/app/build.gradle`)
- **Offline Bundle:** `dist/` synced into `android/app/src/main/assets/public` via `npm run cap:sync`
- **Installed Native Plugins:** `@capacitor/app`, `@capacitor/haptics`, `@capacitor/status-bar`, `@capacitor/local-notifications`, `@capacitor-community/admob` (ads, off), `@capgo/native-purchases` (Google Play payments, off)

## 2. Central Release Configuration (`dist/config.js`) — Action Required Before Publishing
Populate these intentionally blank fields inside `dist/config.js` before building your release `.aab`:
- `supportEmail` — Developer support email shown in **Settings → Help & Support** and **Settings → About**
- `websiteUrl` — Developer / app homepage shown in **Settings → About**
- `playStoreUrl` — Already filled from the package ID. Used by **Rate DailyReasoning** and **Share app**; the page opens once the app is published
- `privacyPolicyUrl` — Public HTTPS URL hosting `dist/privacy.html` for Google Play Console
- *(Optional Monetization)* `admobRewardedHintId`, `admobRewardedStreakId`, `admobInterstitialId` — Leave `''` for an ad-free release, or configure real AdMob unit IDs alongside `@capacitor-community/admob` for ad-supported builds.

- *(Optional Google backup)* `googleBackupOn` — Leave `false` until the steps in `docs/google-backup-setup.md` are done.

## 3. Audited Android Manifest & Permissions
- `android:allowBackup="false"` — Declared in `AndroidManifest.xml` and disclosed in `dist/privacy.html` so local game saves and entitlements are not exposed via Android ADB/cloud backups.
- `android:usesCleartextTraffic="false"` + `network_security_config.xml` — Blocks unencrypted HTTP traffic; `MainActivity.java` also disables WebView file access and geolocation.
- `INTERNET` — Declared by Capacitor WebView container metadata (zero remote analytics or API calls during offline play).
- `VIBRATE` — Optional haptic feedback on moves and wins.
- `POST_NOTIFICATIONS`, `RECEIVE_BOOT_COMPLETED`, `WAKE_LOCK` — Merged by `@capacitor/local-notifications` for optional on-device Daily/Workout/Streak reminders (`SCHEDULE_EXACT_ALARM` explicitly removed via `tools:node="remove"`, using `isExactNotification: false`).

## 4. Build Signed `.aab` (On a machine with Android Studio / JDK 17+)
1. Open `mindfinity/android` in Android Studio (`npm run cap:open`), or install JDK 17+ and Android SDK.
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
  `1,200 offline brain puzzles, aptitude lessons & daily focus for all ages.`
- **Category:** `Education` or `Puzzle`
- **Data Safety answers.** Pick the row that matches `dist/config.js` in the build you upload. Change the form again whenever a switch changes.

  | What is on | Answer |
  |---|---|
  | Nothing (as shipped: no AdMob IDs, `useTestAds`, `examPackOnSale` and `googleBackupOn` all `false`) | Collects or shares user data: **No**. Names, ages, progress and the diagnostic log stay on the phone, and Google does not ask you to declare data that never leaves it. |
  | Ads (any AdMob ID filled in) | **Yes**, collected and shared, for advertising, analytics and fraud prevention. Declare: **Approximate location** (from the IP address), **App interactions**, **Crash logs and diagnostics**, **Device or other IDs** (advertising ID, app set ID). Encrypted in transit: **Yes**. Also set the **Ads** declaration to Yes. |
  | Exam Pack (`examPackOnSale: true`) | Card and UPI details go straight to Google Play and the app never sees them, so they are not declared. The app does ask Google Play whether the pack was bought. Google gives no firm rule for this case; declaring **Purchase history** (purpose: app functionality) is the careful answer. |
  | Google backup (`googleBackupOn: true`) | The learner sends the file to their own Google Drive and MRAPPS never receives it. Google's help says this usually needs no declaration when the developer cannot access the data. Read that section again before you submit. |

  - **Advertising ID declaration** (a separate Play Console form): the AdMob plugin can add the `AD_ID` permission to the build even while ads are off. Check the merged manifest in Android Studio and answer to match it.
  - **Data deletion question:** Settings has reset and delete-profile buttons, and Stop Google backup can delete the Drive file. AdMob data is deleted through Google's own controls.
  - Sources: [Google's Data Safety help](https://support.google.com/googleplay/android-developer/answer/10787469), [AdMob data disclosure](https://developers.google.com/admob/android/privacy/play-data-disclosure). Read both again on the day you submit, because Google updates them.
- **Target Audience / Families:**
  - Suitable for all ages (`Kids (<13)`, `Teen (13–17)`, `Adult (18–49)`, `Senior (50+)`).
  - The build includes Google's AdMob SDK. It is not started until an AdMob ID is filled in. A parent check appears in Kids Mode before Store or external links.
  - If you select any age group under 13, the Families policy applies to ads too. Read it before you turn ads on.
  - AdMob IDs remain blank (`''`) by default; if ads are enabled later, `dist/ads.js` automatically configures non-personalized, G-rated child-directed requests for everyone under 18 or with no age given.

## 7. Pre-Production Launch Gate
- For new personal Google Play Console accounts, complete the required **14-day closed test** (12+ testers opted in) before applying for production access.
