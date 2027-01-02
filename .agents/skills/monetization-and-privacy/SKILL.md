---
name: monetization-and-privacy
description: Edit or audit DailyReasoning ads, AdMob IDs, Google Play Billing, Pro and the Exam Pack (placement_pack_pro) with their offers, prices and unlock gates, Google Drive backup, widget, analytics, auth backend, config.js, or privacy.html.
---

# Monetization, Auth, Backup & Privacy

## Target files

- **Config & privacy:** `dist/config.js`, `dist/privacy.html`
- **Free and Pro:** `dist/plan.js` (the rules), `dist/ads.js` (Google Play), `dist/app.js` (`buyPro`, `checkPro`, `restorePurchases`, `limitSheet`, `planEndNote`), `dist/account-ui.js` (the plans page), `android/app/src/main/java/com/mrapps/mindfinity/AutoPayPlugin.java` (auto pay)
- **Exam Pack and ads:** `dist/ads.js`, `dist/store.js`, `dist/placement-packs.js`, `dist/analytics.js`
- **Profiles & tamper checks:** `dist/profiles.js` (`PROFILE_KEYS`, `sanitizeBackupPayload()`)
- **Cloud backup & widget:** `dist/cloud-backup.js`, `dist/widget.js` (and Android plugins `CloudBackupPlugin.java`, `HomeWidgetPlugin.java`, `StreakWidget.java`, `WidgetDays.java`)
- **Auth backend:** `dist/auth-client.js`, `dist/account-ui.js`, `server/`

## Guardrails

- **No fake IDs or policies:** Leave AdMob unit IDs, publisher ID (`dist/app-ads.txt`), support email, website URL, and HTTPS `privacyPolicyUrl` blank in `dist/config.js` until the owner provides real values. `playStoreUrl` is filled on purpose: it follows from the package ID.
- **Free & offline guarantees:** Keep daily/aptitude content, standard light/dark/system themes, and `tcs-nqt-sample` free offline. Keep `PLACEMENT_FREE_PREVIEW_COUNT = 2` preview gating and offline gate notices intact on gated mocks.
- **Talking to Google Play:** read the comment above `billing` in `dist/ads.js` before changing a call. The plugin holds one connection, so every call goes through `ask`, which makes calls wait their turn. "No answer" is never treated as "not paid".
- **Pro belongs to the phone:** `state.pro` is not in `PROFILE_KEYS`, and no backup can bring it. Only `setPro`, after Google Play has confirmed a payment, turns it on.
- **The offer page:** the price from Google Play, how often it is taken, that it renews, how to stop it, and that the app works without it stay next to the Buy button. Google's subscriptions policy asks for this. Keep the link to Google Play's page for the plan.
- **Auto pay** is Google Play's own renewal of an auto-renewing base plan, by UPI AutoPay, card or balance. Never build a second way to take the money: Google Play does not allow it for digital goods. The purchase plugin always answers `willCancel: null` on Android and hides a plan whose payment failed, so `AutoPayPlugin.java` asks for `isAutoRenewing` and `isSuspended`. It only reads. Keep `billingVersion` in `android/variables.gradle` the same as in the purchase plugin's `build.gradle`. When the phone has no answer, `state.pro.autoPay` is empty and the page claims nothing. `state.pro.onHold` means that a payment failed: Pro is off, and the page offers to fix it and not to buy again.
- **The plan is seen every day:** `planTag` in the top bar (always the short "Pro" or "Free", so that it fits), `planToday` under today's plan, and `planRow` on the profile card. A child never sees "Free" there. `browser-test.mjs "the top bar"` measures that nothing overlaps.
- **Monthly to yearly** uses `CHARGE_FULL_PRICE`. Google allows only that and `WITHOUT_PRORATION` inside one subscription.
- **Billing bridge safety:** Keep `confirmPlacementPro` and parental-gate purchases gated behind the real `purchasePlacementPro()` native billing bridge in `dist/ads.js` — never grant a free unlock when the bridge is absent.
- **Profile tamper & backup safety:** Use strict boolean checks (`=== true`) in `dist/profiles.js`, keep `placementPro` and `placementAdUnlocks` in `PROFILE_KEYS` and `sanitizeBackupPayload()`, and keep Google Drive backup hidden until `googleBackupOn` is `true` and offered only for age `18+`.
- **Privacy & links:** Keep `dist/privacy.html` aligned with `dist/config.js` (`packageId`, `placement_pack_pro`, local storage, support/policy metadata) and pass `noopener,noreferrer` to external `window.open` links in `dist/app.js`.

## Completion checks

- `node purchase-test.mjs` — every way to buy, restore, change and end a plan, in the real app, with `fake-play-store.mjs` in the place of Google Play. Keep that stand-in true to the plugin's source.
- `node plan-test.mjs` — the limits, free days and monthly questions.
- `node features-analytics-test.mjs` — ads, monetization gates, analytics, and feature flags.
- `node widget-cloud-test.mjs` — widget and Google Drive backup age/toggle rules.
- `npm run test:auth` — when editing `server/` or `dist/auth-client.js`.
- `npm run release:check` — verifies config, manifest security flags, and `privacy.html` consistency.
