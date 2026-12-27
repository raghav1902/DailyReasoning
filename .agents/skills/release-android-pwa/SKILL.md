---
name: release-android-pwa
description: Bump DailyReasoning version or service-worker cache, sync Capacitor Android assets, check Play Store readiness, or run release validation and offline tests.
---

# Release, Service Worker & Android Sync

## Release & cache checklist

1. **Service worker (`dist/sw.js`):**
   - Bump `CACHE` (e.g., `mindfinity-campaign-v1.1.xx`).
   - Confirm every added or removed `dist/` asset is synced in `CORE_ASSETS` or `DEFERRED_ASSETS` with relative `./` paths.
2. **Version alignment (when cutting a release candidate):**
   - Keep `package.json` `version`, `dist/config.js` `fallbackVersion`, and `android/app/build.gradle` `versionName` (plus incremented `versionCode`) aligned.
   - Verify `capacitor.config.json` (`appId`, `appName`, `webDir: "dist"`), `dist/manifest.webmanifest`, and `android/app/src/main/res/values/strings.xml` stay matched.
3. **Bundle hygiene:**
   - Ensure unused media (e.g., `dist/tide-pool.ogg`), `docs/graphify-out/`, and legacy `com.getcapacitor.myapp` test folders stay out of production bundles.
   - Keep owner-only metadata in `dist/config.js` (`supportEmail`, `websiteUrl`, `playStoreUrl`, HTTPS `privacyPolicyUrl`) blank until the owner supplies real values — never insert placeholder URLs or IDs.
4. **Android sync:**
   - Run `npm run cap:sync` (`npx cap sync android`) whenever `dist/` changes need to ship inside the APK/AAB so `android/app/src/main/assets/public/` has zero drift.

## Verification commands

- `node offline-test.mjs` — verifies `dist/sw.js` install/activate/fetch offline behavior.
- `npm run release:check` — checks metadata consistency, Android manifest/gradle security flags, bundle hygiene, and `dist/` ↔ Android sync drift.
- `node release-check.mjs --strict` — run once all owner metadata in `dist/config.js` is populated.
- `npm test` — run full suite before tagging or publishing a release candidate.
