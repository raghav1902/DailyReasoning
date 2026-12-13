/* Central release metadata & in-app configuration (no invented external links). */

export const appConfig = {
  appName: 'DailyReasoning',
  packageId: 'com.hyperbytestudios.mindfinity',
  developerName: 'HyperByte Studios',
  copyrightYear: '2026',
  fallbackVersion: '1.0.0',
  fallbackBuild: '1',
  // Set these values before public Google Play release:
  supportEmail: '',
  websiteUrl: '',
  playStoreUrl: '',
  admobRewardedHintId: '',
  admobRewardedCoinsId: '',
  admobRewardedStreakId: '',
  admobInterstitialId: '',
  privacyPolicyPath: './privacy.html',
  changelog: [
    {
      version: '1.0.0 (Build 1)',
      date: '2026-12-05',
      notes: [
        '1,200 offline puzzles across 12 worlds and 84 mechanics',
        'Skill breakdown, mistake review, and daily streak tracking',
        'Display presets, light/dark appearance, and local reminders'
      ]
    }
  ],
  faqs: [
    ['How do stars, hints, and coins work?', 'Earn up to 3★ per level (+5 coins per new star). Every player starts with 3 free hints, and coins can unlock extra hints or Streak Shields in the Wallet.'],
    ['How do Lessons and Quizzes work?', 'Open Lessons to study concise concept notes, formulas, worked examples, 5-question drills, and 10-question chapter quizzes offline.'],
    ['What does Skill Breakdown measure?', 'It summarizes your accuracy, hint independence, difficulty, and pace across six reasoning areas for personal reference.'],
    ['Where is my progress saved?', 'All profiles, stars, streaks, notes, and preferences are stored locally on this device and work completely offline.']
  ],
  permissionsAudit: [
    { name: 'INTERNET', status: 'Declared by Capacitor WebView container', note: 'Required by Android WebView container metadata; DailyReasoning makes zero analytics, ad, or remote API requests during use.' },
    { name: 'VIBRATE', status: 'Optional UX', note: 'Powers tactile haptic feedback on moves and wins when enabled in Preferences.' },
    { name: 'POST_NOTIFICATIONS', status: 'Optional (Android 13+ runtime prompt)', note: 'Requested only if you enable Daily Challenge or Brain Workout reminders in Notifications.' },
    { name: 'RECEIVE_BOOT_COMPLETED & WAKE_LOCK', status: 'Local Notification plugin', note: 'Restores scheduled local reminders across device reboots without exact-alarm privileges (SCHEDULE_EXACT_ALARM removed).' }
  ],
  openSourceLicenses: [
    { name: '@capacitor/core', version: '9.x', license: 'MIT', author: 'Ionic / Drifty Co.' },
    { name: '@capacitor/android', version: '9.x', license: 'MIT', author: 'Ionic / Drifty Co.' },
    { name: '@capacitor/app', version: '9.x', license: 'MIT', author: 'Ionic / Drifty Co.' },
    { name: '@capacitor/haptics', version: '9.x', license: 'MIT', author: 'Ionic / Drifty Co.' },
    { name: '@capacitor/status-bar', version: '9.x', license: 'MIT', author: 'Ionic / Drifty Co.' },
    { name: '@capacitor/local-notifications', version: '8.x / 9.x', license: 'MIT', author: 'Ionic / Drifty Co.' }
  ]
};

export function missingReleaseFields() {
  const missing = [];
  if (!appConfig.supportEmail) missing.push('Developer supportEmail');
  if (!appConfig.websiteUrl) missing.push('Official websiteUrl');
  if (!appConfig.playStoreUrl) missing.push('Google Play Store URL (playStoreUrl)');
  return missing;
}

export async function readRuntimeAppInfo() {
  const base = {
    name: appConfig.appName,
    id: appConfig.packageId,
    version: appConfig.fallbackVersion,
    build: appConfig.fallbackBuild,
    platform: 'Web / PWA',
    dynamic: false
  };
  try {
    const cap = typeof window !== 'undefined' ? window.Capacitor : null;
    const AppPlugin = cap?.Plugins?.App;
    const plat = cap?.getPlatform ? cap.getPlatform() : null;
    if (plat) base.platform = plat === 'android' ? 'Android (Capacitor)' : plat;
    if (AppPlugin?.getInfo) {
      const info = await AppPlugin.getInfo();
      if (info) {
        base.name = info.name || base.name;
        base.id = info.id || base.id;
        base.version = info.version || base.version;
        base.build = info.build || base.build;
        base.dynamic = true;
      }
    }
  } catch {}
  return base;
}
