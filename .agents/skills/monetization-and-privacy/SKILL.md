---
name: monetization-and-privacy
description: Edit or audit DailyReasoning ads, AdMob IDs, Google Play Billing, placement_pack_pro unlock gates, Google Drive backup, widget, analytics, auth backend, config.js, or privacy.html.
---

# Monetization, Auth, Backup & Privacy

## Target files

- **Config & privacy:** `dist/config.js`, `dist/privacy.html`
- **Ads, billing & unlock gates:** `dist/ads.js`, `dist/placement-packs.js`, `dist/analytics.js`
- **Profiles & tamper checks:** `dist/profiles.js` (`PROFILE_KEYS`, `sanitizeBackupPayload()`)
- **Cloud backup & widget:** `dist/cloud-backup.js`, `dist/widget.js` (and Android plugins `CloudBackupPlugin.java`, `HomeWidgetPlugin.java`, `StreakWidget.java`, `WidgetDays.java`)
- **Auth backend:** `dist/auth-client.js`, `dist/account-ui.js`, `server/`

## Guardrails

- **No fake IDs or policies:** Leave AdMob unit IDs, publisher ID (`dist/app-ads.txt`), support email, website URL, Play Store URL, and HTTPS `privacyPolicyUrl` blank in `dist/config.js` until the owner provides real values.
- **Free & offline guarantees:** Keep daily/aptitude content, standard light/dark/system themes, and `tcs-nqt-sample` free offline. Keep `PLACEMENT_FREE_PREVIEW_COUNT = 2` preview gating and offline gate notices intact on gated mocks.
- **Billing bridge safety:** Keep `confirmPlacementPro` and parental-gate purchases gated behind the real `purchasePlacementPro()` native billing bridge in `dist/ads.js` — never grant a free unlock when the bridge is absent.
- **Profile tamper & backup safety:** Use strict boolean checks (`=== true`) in `dist/profiles.js`, keep `placementPro` and `placementAdUnlocks` in `PROFILE_KEYS` and `sanitizeBackupPayload()`, and keep Google Drive backup hidden until `googleBackupOn` is `true` and offered only for age `18+`.
- **Privacy & links:** Keep `dist/privacy.html` aligned with `dist/config.js` (`packageId`, `placement_pack_pro`, local storage, support/policy metadata) and pass `noopener,noreferrer` to external `window.open` links in `dist/app.js`.

## Completion checks

- `node features-analytics-test.mjs` — ads, monetization gates, analytics, and feature flags.
- `node widget-cloud-test.mjs` — widget and Google Drive backup age/toggle rules.
- `npm run test:auth` — when editing `server/` or `dist/auth-client.js`.
- `npm run release:check` — verifies config, manifest security flags, and `privacy.html` consistency.
