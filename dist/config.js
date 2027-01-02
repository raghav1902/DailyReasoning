/* Central release metadata & in-app configuration (no invented external links). */

export const appConfig = {
  appName: 'DailyReasoning',
  // Also written into index.html (launch screen) and manifest.webmanifest, which load before this file.
  tagline: 'Reason better, every day.',
  packageId: 'com.mrapps.mindfinity',
  developerName: 'MRAPPS',
  copyrightYear: '2026',
  fallbackVersion: '1.0.0',
  fallbackBuild: '1',
  // Set these values before public Google Play release:
  supportEmail: '',
  websiteUrl: '',
  // Built from the package ID. It opens once the app is published on Google Play.
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.mrapps.mindfinity',
  privacyPolicyUrl: '',
  admobRewardedHintId: '',
  admobRewardedStreakId: '',
  admobRewardedPlacementId: '',
  admobInterstitialId: '',
  // Turn on only after the product below is Active in Play Console. Until then every mock is open.
  examPackOnSale: false,
  placementPackProductId: 'placement_pack_pro',
  // Shown only until Google Play sends the real local price.
  placementPackPrice: '₹99',
  // Google's sample ads for trying the app on a phone. Must be false in the uploaded build.
  useTestAds: false,
  rewardAdsPerDay: 3,
  freeHints: 1,
  // Free and Pro (dist/plan.js). Turn on only after the subscription below is Active in Play Console.
  // Until then nobody has a daily limit, except on localhost, where the limits can be tried.
  proOnSale: false,
  proProductId: 'dailyreasoning_pro',
  // The base plan ids of that subscription, and the prices shown until Google Play sends the real ones.
  proPlans: { monthly: { id: 'monthly', price: 99 }, yearly: { id: 'yearly', price: 599 } },
  proTrialDays: 3,
  freeLevelsPerDay: 6,
  freeQuestionsPerDay: 30,
  examPackHints: 5,
  // Turn on only after docs/google-backup-setup.md is done. Until then nobody sees "Continue with Google".
  googleBackupOn: false,
  privacyPolicyPath: './privacy.html',
  changelog: [
    {
      version: '1.0.0 (Build 1)',
      date: '2026-12-05',
      notes: [
        '6,000 offline puzzles across 12 worlds and 84 mechanics',
        'Adaptive weak-topic drills, question bookmarks, and mistake review queue',
        'Skill breakdown, post-session diagnostics, and local reminders'
      ]
    }
  ],
  faqs: [
    ['How do hints work?', 'You get one free hint every day, shared across puzzles and quizzes. In a question, a hint rules out one wrong answer.'],
    ['Can I stop a quiz or mock and finish it later?', 'Yes. Your answers are saved as you go. Home and the Mock tests page show where to carry on.'],
    ['How do Lessons and Quizzes work?', 'Open Lessons to study concise concept notes, formulas, worked examples, 5-question drills, and 10-question chapter quizzes offline.'],
    ['What does Skill Breakdown measure?', 'It summarizes your accuracy, hint independence, difficulty, and pace across six reasoning areas for personal reference.'],
    ['Where is my progress saved?', 'On this device. To keep a copy or move to a new phone, use Settings, then Backup and reset.']
  ],
  permissionsAudit: [
    { name: 'INTERNET', status: 'Declared by Capacitor WebView container', note: 'Required by Android WebView container metadata; Lessons, levels and quizzes work without a connection. It is used only for Google Play purchases and Google backup when those are switched on.' },
    { name: 'VIBRATE', status: 'Optional UX', note: 'Powers tactile haptic feedback on moves and wins when enabled in Preferences.' },
    { name: 'POST_NOTIFICATIONS', status: 'Optional (Android 13+ runtime prompt)', note: 'Requested only if you enable Daily puzzle or Daily Workout reminders in Reminders.' },
    { name: 'RECEIVE_BOOT_COMPLETED & WAKE_LOCK', status: 'Local Notification plugin', note: 'Restores scheduled local reminders across device reboots without exact-alarm privileges (SCHEDULE_EXACT_ALARM removed).' }
  ],
  openSourceLicenses: [
    { name: '@capacitor/core', version: '9.x', license: 'MIT', author: 'Ionic / Drifty Co.' },
    { name: '@capacitor/android', version: '9.x', license: 'MIT', author: 'Ionic / Drifty Co.' },
    { name: '@capacitor/app', version: '9.x', license: 'MIT', author: 'Ionic / Drifty Co.' },
    { name: '@capacitor/haptics', version: '9.x', license: 'MIT', author: 'Ionic / Drifty Co.' },
    { name: '@capacitor/status-bar', version: '9.x', license: 'MIT', author: 'Ionic / Drifty Co.' },
    { name: '@capacitor/local-notifications', version: '9.x', license: 'MIT', author: 'Ionic / Drifty Co.' },
    { name: 'Geist', version: '1.800', license: 'OFL-1.1', author: 'The Geist Project Authors' },
    { name: 'Plus Jakarta Sans', version: '2.071', license: 'OFL-1.1', author: 'The Plus Jakarta Sans Project Authors' },
    { name: 'Inter (math symbols)', version: '4.001', license: 'OFL-1.1', author: 'The Inter Project Authors' },
    { name: 'Noto Sans Math (symbols)', version: 'subset', license: 'OFL-1.1', author: 'The Noto Project Authors' },
    { name: '@capgo/native-purchases', version: '9.x', license: 'MPL-2.0', author: 'Capgo' }
  ]
};

export function missingReleaseFields() {
  const missing = [];
  if (!appConfig.supportEmail) missing.push('Developer supportEmail');
  if (!appConfig.websiteUrl) missing.push('Official websiteUrl');
  if (!appConfig.playStoreUrl) missing.push('Google Play Store URL (playStoreUrl)');
  if (!appConfig.privacyPolicyUrl) missing.push('Public HTTPS privacyPolicyUrl');
  if (appConfig.useTestAds) missing.push('useTestAds must be false');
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
