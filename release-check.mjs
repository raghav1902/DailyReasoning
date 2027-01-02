import assert from 'node:assert/strict';
import fs from 'node:fs';
import { appConfig, missingReleaseFields } from './dist/config.js';

const strict = process.argv.includes('--strict');
const read = rel => fs.readFileSync(new URL(rel, import.meta.url), 'utf8');
const exists = rel => fs.existsSync(new URL(rel, import.meta.url));

const pkg = JSON.parse(read('./package.json'));
const cap = JSON.parse(read('./capacitor.config.json'));
const webManifest = JSON.parse(read('./dist/manifest.webmanifest'));
const gradle = read('./android/app/build.gradle');
const manifest = read('./android/app/src/main/AndroidManifest.xml');
const strings = read('./android/app/src/main/res/values/strings.xml');
const privacyHtml = read('./dist/privacy.html');

assert.equal(cap.appId, appConfig.packageId, 'capacitor.config.json appId must match config.js');
assert.equal(cap.appName, appConfig.appName, 'capacitor.config.json appName must match config.js');
assert.equal(cap.webDir, 'dist', 'capacitor.config.json webDir must be dist');
assert.equal(webManifest.short_name, appConfig.appName, 'manifest.webmanifest short_name mismatch');
assert.equal(appConfig.fallbackVersion, pkg.version, 'config.js fallbackVersion must match package.json version');

assert.match(gradle, new RegExp(`applicationId\\s+"${appConfig.packageId.replace(/\./g, '\\.')}"`), 'build.gradle applicationId mismatch');
assert.match(gradle, new RegExp(`versionName\\s+"${appConfig.fallbackVersion.replace(/\./g, '\\.')}"`), 'build.gradle versionName mismatch');
assert.match(gradle, /minifyEnabled\s+true/, 'build.gradle release minifyEnabled must be true');
assert.match(gradle, /shrinkResources\s+true/, 'build.gradle release shrinkResources must be true');

assert.match(strings, new RegExp(`<string name="app_name"[^>]*>${appConfig.appName}</string>`), 'strings.xml app_name mismatch');
assert.match(strings, new RegExp(`<string name="package_name"[^>]*>${appConfig.packageId}</string>`), 'strings.xml package_name mismatch');
assert.match(read('./android/app/build.gradle'), /language\s*\{\s*enableSplit = false/, 'The Hindi widget needs every language in the bundle');

assert.match(manifest, /android:allowBackup="false"/, 'AndroidManifest allowBackup must be false');
assert.match(manifest, /android:usesCleartextTraffic="false"/, 'AndroidManifest usesCleartextTraffic must be false');
assert.match(manifest, /android\.permission\.SCHEDULE_EXACT_ALARM[^>]*tools:node="remove"/, 'SCHEDULE_EXACT_ALARM must be removed');
assert.ok(privacyHtml.includes(appConfig.packageId), 'privacy.html must cite package ID');

// Package & test path consistency
const pkgPath = appConfig.packageId.replace(/\./g, '/');
assert.ok(exists(`./android/app/src/main/java/${pkgPath}/MainActivity.java`), 'MainActivity.java missing for packageId');
assert.ok(exists(`./android/app/src/androidTest/java/${pkgPath}/ExampleInstrumentedTest.java`), 'ExampleInstrumentedTest.java missing for packageId');
assert.ok(exists(`./android/app/src/test/java/${pkgPath}/ExampleUnitTest.java`), 'ExampleUnitTest.java missing for packageId');
assert.ok(!exists('./android/app/src/androidTest/java/com/getcapacitor/myapp'), 'Legacy com.getcapacitor.myapp androidTest folder must be removed');
assert.ok(!exists('./android/app/src/test/java/com/getcapacitor/myapp'), 'Legacy com.getcapacitor.myapp test folder must be removed');

// Repo & bundle hygiene: no graphify-out or tide-pool.ogg in production bundles
assert.ok(!exists('./dist/tide-pool.ogg'), 'Unused tide-pool.ogg must not exist in dist/');
assert.ok(!exists('./android/app/src/main/assets/public/tide-pool.ogg'), 'Unused tide-pool.ogg must not exist in android assets');
assert.ok(!exists('./dist/docs/graphify-out'), 'docs/graphify-out must not exist in dist/');
assert.ok(!exists('./android/app/src/main/assets/public/docs/graphify-out'), 'docs/graphify-out must not exist in android assets');

// Single source of truth: dist/ vs android/app/src/main/assets/public/
function listRelFiles(dirUrl, prefix = '') {
  const out = [];
  for (const entry of fs.readdirSync(dirUrl, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      out.push(...listRelFiles(new URL(`${entry.name}/`, dirUrl), rel));
    } else {
      out.push(rel);
    }
  }
  return out;
}
const distFiles = listRelFiles(new URL('./dist/', import.meta.url)).sort();
const androidPublicUrl = new URL('./android/app/src/main/assets/public/', import.meta.url);
const androidFiles = listRelFiles(androidPublicUrl)
  .filter(f => f !== 'cordova.js' && f !== 'cordova_plugins.js')
  .sort();
assert.deepEqual(androidFiles, distFiles, 'Android assets/public must stay synced with dist/ (run npm run cap:sync)');
for (const rel of distFiles) {
  const a = fs.readFileSync(new URL(`./dist/${rel}`, import.meta.url));
  const b = fs.readFileSync(new URL(`./android/app/src/main/assets/public/${rel}`, import.meta.url));
  assert.equal(Buffer.compare(a, b), 0, `Synced asset drift detected in ${rel} (run npm run cap:sync)`);
}

// Native code behind the widget and Google backup
for (const file of ['StreakWidget', 'WidgetDays', 'HomeWidgetPlugin', 'CloudBackupPlugin', 'SpeechPlugin']) {
  assert.ok(exists(`./android/app/src/main/java/${pkgPath}/${file}.java`), `${file}.java missing`);
}
assert.match(read(`./android/app/src/main/java/${pkgPath}/MainActivity.java`), /registerPlugin\(HomeWidgetPlugin\.class\)[\s\S]*registerPlugin\(CloudBackupPlugin\.class\)[\s\S]*registerPlugin\(AutoPayPlugin\.class\)[\s\S]*registerPlugin\(SpeechPlugin\.class\)[\s\S]*super\.onCreate/, 'Native plugins must be registered before super.onCreate');
assert.match(manifest, /android:name="\.StreakWidget"/, 'StreakWidget receiver missing from AndroidManifest');
assert.match(manifest, /android\.intent\.action\.TTS_SERVICE/, 'Reading aloud needs the TTS_SERVICE query in AndroidManifest');
assert.match(gradle, /play-services-auth/, 'play-services-auth is needed for Google backup');

// Children use this app. Google's Families policy counts an ad library that is only switched off, so it must not be in the build at all.
const adsOn = ['admobRewardedHintId', 'admobRewardedStreakId', 'admobRewardedPlacementId', 'admobInterstitialId'].some(k => appConfig[k]) || appConfig.useTestAds;
const plugins = cap.android?.includePlugins || [];
assert.ok(plugins.length, 'capacitor.config.json must list android.includePlugins, or every installed plugin goes into the build');
if (!adsOn) {
  assert.ok(!plugins.some(p => /admob/i.test(p)), 'AdMob must stay out of android.includePlugins while ads are off');
  for (const file of ['./android/app/capacitor.build.gradle', './android/capacitor.settings.gradle']) assert.ok(!/admob/i.test(read(file)), `${file} still builds AdMob (run npm run cap:sync)`);
  assert.doesNotMatch(manifest, /gms\.ads\.APPLICATION_ID/, 'The AdMob app ID must not be in the manifest while ads are off');
  assert.match(manifest, /gms\.permission\.AD_ID"[^>]*tools:node="remove"/, 'The advertising ID permission must be removed');
}

const requiredAssets = [
  './dist/index.html',
  './dist/privacy.html',
  './dist/manifest.webmanifest',
  './dist/sw.js',
  './dist/icon-192.png',
  './dist/icon-512.png',
  './store-assets/icon-512.png',
  './store-assets/feature-graphic-1024x500.png',
  './store-assets/screenshots/01-home.png',
  './store-assets/screenshots/02-question.png',
  './store-assets/screenshots/03-lessons.png',
  './store-assets/screenshots/04-practice-dark.png',
  './store-assets/screenshots/05-progress.png',
  './docs/google-backup-setup.md'
];
for (const asset of requiredAssets) {
  assert.ok(exists(asset), `Missing required release asset: ${asset}`);
}

const missing = missingReleaseFields();
if (adsOn && !/ca-app-pub-(?!3940256099942544)\d+~\d+/.test(strings)) missing.push('Your own admob_app_id in strings.xml (docs/earning-setup.md)');
console.log(JSON.stringify({
  status: missing.length === 0 ? 'ready_for_store' : 'pending_owner_metadata',
  appName: appConfig.appName,
  packageId: appConfig.packageId,
  version: appConfig.fallbackVersion,
  build: appConfig.fallbackBuild,
  androidReleaseHardening: true,
  storeAssetsVerified: requiredAssets.length,
  missingReleaseFields: missing
}, null, 2));

if (strict && missing.length > 0) {
  console.error('Release strict gate failed: populate missing fields in dist/config.js before Play Store upload.');
  process.exit(1);
}
