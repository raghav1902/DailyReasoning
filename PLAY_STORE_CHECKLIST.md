# DailyReasoning by MRAPPS — Google Play Store Release Checklist

## 1. App Identity & Package
- **Display Name:** `DailyReasoning` (`capacitor.config.json`, `strings.xml`, `manifest.webmanifest`)
- **Developer / Studio:** `MRAPPS` (`dist/config.js`, `dist/privacy.html`, `dist/settings-ui.js`, `strings.xml`)
- **Package ID:** `com.mrapps.mindfinity`
- **Target Android SDK:** `37` (`minSdkVersion: 26`, configured in `android/variables.gradle`)
- **Version / Build:** Read dynamically via `@capacitor/app` `App.getInfo()` (`versionCode 1`, `versionName "1.0.0"` in `android/app/build.gradle`)
- **Offline Bundle:** `dist/` synced into `android/app/src/main/assets/public` via `npm run cap:sync`
- **Installed Native Plugins:** `@capacitor/app`, `@capacitor/haptics`, `@capacitor/status-bar`, `@capacitor/local-notifications`

## 2. Central Release Configuration (`dist/config.js`) — Action Required Before Publishing
Populate these intentionally blank fields inside `dist/config.js` before building your release `.aab`:
- `supportEmail` — Developer support email shown in **Settings → Help & Support** and **Settings → About**
- `websiteUrl` — Developer / app homepage shown in **Settings → About**
- `playStoreUrl` — Public Google Play listing URL used by **Rate DailyReasoning** and **Share app**
- `privacyPolicyUrl` — Public HTTPS URL hosting `dist/privacy.html` for Google Play Console
- *(Optional Monetization)* `admobRewardedHintId`, `admobRewardedStreakId`, `admobInterstitialId` — Leave `''` for an ad-free release, or configure real AdMob unit IDs alongside `@capacitor-community/admob` for ad-supported builds.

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
- **Phone Screenshots (`1080×1920`):** `store-assets/screenshots/01-home.png` through `05-progress-skills.png`
- **Privacy Policy:** `dist/privacy.html` (host on HTTPS e.g. GitHub Pages / Cloudflare Pages and paste the live URL in Google Play Console)

## 6. Play Console Listing & Data Safety Answers
- **Short description (<=80 chars):**
  `1,200 offline brain puzzles, aptitude lessons & daily focus for all ages.`
- **Category:** `Education` or `Puzzle`
- **Data Safety Answers (Default Ad-Free Offline Build):**
  - Does your app collect or share any user data off-device? **No**
  - All progress, local profiles, Mind DNA stats, bookmarks, review queue, and the non-PII diagnostic ring buffer (`mindfinity.analytics.v1`) stay strictly on-device (`localStorage` + WebView storage).
  - *Note:* If you later integrate `@capacitor-community/admob` / Google Play Billing and populate AdMob IDs in `dist/config.js`, update Play Console's **Ads** declaration and **Data Safety** section to reflect Google Play Services SDK data handling.
- **Target Audience / Families:**
  - Suitable for all ages (`Kids (<13)`, `Teen (13–17)`, `Adult (18–49)`, `Senior (50+)`).
  - Contains no third-party tracking SDKs and enforces a Parental Gate in Kids Mode before Store or external links.
  - AdMob IDs remain blank (`''`) by default; if ads are enabled later, `dist/ads.js` automatically configures non-personalized, G-rated child-directed requests in Kids Mode.

## 7. Pre-Production Launch Gate
- For new personal Google Play Console accounts, complete the required **14-day closed test** (12+ testers opted in) before applying for production access.
