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

assert.match(strings, new RegExp(`<string name="app_name">${appConfig.appName}</string>`), 'strings.xml app_name mismatch');
assert.match(strings, new RegExp(`<string name="package_name">${appConfig.packageId}</string>`), 'strings.xml package_name mismatch');

assert.match(manifest, /android:allowBackup="false"/, 'AndroidManifest allowBackup must be false');
assert.match(manifest, /android:usesCleartextTraffic="false"/, 'AndroidManifest usesCleartextTraffic must be false');
assert.match(manifest, /android\.permission\.SCHEDULE_EXACT_ALARM[^>]*tools:node="remove"/, 'SCHEDULE_EXACT_ALARM must be removed');
assert.ok(privacyHtml.includes(appConfig.packageId), 'privacy.html must cite package ID');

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
  './store-assets/screenshots/02-sudoku-notes.png',
  './store-assets/screenshots/03-block-escape.png',
  './store-assets/screenshots/04-worlds-dark.png',
  './store-assets/screenshots/05-progress-skills.png'
];
for (const asset of requiredAssets) {
  assert.ok(exists(asset), `Missing required release asset: ${asset}`);
}

const missing = missingReleaseFields();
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
