---
name: release-android-pwa
description: Build a test APK for a phone, bump DailyReasoning's version or service-worker cache, sync Capacitor Android assets, check Play Store readiness, or run release validation and offline tests.
---

# Release, Service Worker & Android Sync

## Release & cache checklist

1. **Service worker (`dist/sw.js`):**
   - Bump `CACHE`: raise the number that is there.
   - Confirm every added or removed `dist/` asset is synced in `CORE_ASSETS` or `DEFERRED_ASSETS` with relative `./` paths, each file once. With one file twice the browser refuses that list: new visitors get no offline app, and the others stay on the old version or lose offline use.
2. **Version alignment (when cutting a release candidate):**
   - Keep `package.json` `version`, `dist/config.js` `fallbackVersion`, and `android/app/build.gradle` `versionName` (plus incremented `versionCode`) aligned.
   - Verify `capacitor.config.json` (`appId`, `appName`, `webDir: "dist"`), `dist/manifest.webmanifest`, and `android/app/src/main/res/values/strings.xml` stay matched.
3. **Bundle hygiene:**
   - Ensure unused media (e.g., `dist/tide-pool.ogg`), `docs/graphify-out/`, and legacy `com.getcapacitor.myapp` test folders stay out of production bundles.
   - Keep owner-only metadata in `dist/config.js` (`supportEmail`, `websiteUrl`, HTTPS `privacyPolicyUrl`) blank until the owner supplies real values — never insert placeholder URLs or IDs.
4. **Android sync:**
   - Run `npm run cap:sync` (`npx cap sync android`) whenever `dist/` changes need to ship inside the APK/AAB so `android/app/src/main/assets/public/` has zero drift.

## Test APK for a phone

For trying a change on a real phone. It is signed with a debug key, so it cannot go to the Play Store.

1. Tools: Node 24 (Capacitor 9 refuses an older one), Java 21 (`android/app/capacitor.build.gradle` asks for it) and the Android SDK named in `android/variables.gradle`. If they are missing, see `laptop-switch`.
2. `npm ci`, then `npm run cap:sync`. If `git status` then shows `android/capacitor.settings.gradle` or `android/app/capacitor.build.gradle` changed, tell the user why.
3. In `android/`: `./gradlew assembleDebug` (`.\gradlew.bat assembleDebug` in PowerShell). The file is `android/app/build/outputs/apk/debug/app-debug.apk`.
4. **Before installing**, warn the user: if the phone has DailyReasoning from the Play Store, or a test APK built on another laptop, this file will not install over it (each laptop has its own debug key), and removing the old app deletes its progress. They make a backup in Settings first.
5. Go through "On a real phone" in `app-testing`.
6. Code and drawings are only shrunk in the release build. When you added an icon, a plugin or native code, also run `assembleRelease` and look for it in `android/app/build/outputs/mapping/release/resources.txt`, where it must say `reachable=true`. That APK is unsigned and cannot be installed as it is.

A release bundle needs the owner's upload key. Never make, move or print that key or its password: the user signs it, by `PLAY_STORE_CHECKLIST.md`.

## Verification commands

- `node offline-test.mjs` — verifies `dist/sw.js` install/activate/fetch offline behavior.
- `npm run release:check` — checks metadata consistency, Android manifest/gradle security flags, bundle hygiene, and `dist/` ↔ Android sync drift.
- `node release-check.mjs --strict` — run once all owner metadata in `dist/config.js` is populated.
- `npm test` — run full suite before tagging or publishing a release candidate.
