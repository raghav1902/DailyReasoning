import {learningFields,learningPath} from './learning-paths.js';
import {curriculum} from './aptitude.js';
/* Grouped Android-style Settings Hub & 8 Dedicated Subpages */
import {icon} from './ui.js';
import {appConfig} from './config.js';
import {rankTitleFor, effectiveReminderTime, learningGoals} from './profiles.js';
export {effectiveReminderTime};

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn = (a, t, i = '', c = 'secondary') => '<button class="' + c + '" data-act="' + a + '">' + (i ? icon(i) : '') + esc(t) + '</button>';
const actionRow = (a, t, i, sub = '') =>
  '<button class="actionListRow" data-act="' + a + '">' +
    '<span class="actionIco">' + icon(i) + '</span>' +
    '<span class="actionCopy"><strong>' + esc(t) + '</strong>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>' +
    '<span class="setChev">' + icon('right') + '</span>' +
  '</button>';

export function toggleRow(k, n, desc = '', extra = '') {
  return '<label class="setting"><span><strong>' + esc(n) + '</strong>' + (desc ? '<small>' + esc(desc) + '</small>' : '') + '</span><span class="row"><span class="setExtra">' + extra + '</span><span class="switch"><input type="checkbox" data-setting="' + k + '" ' + (extra === '__CHECKED__' ? 'checked' : '') + '><i></i></span></span></label>';
}

function swRow(settings, k, n, desc = '') {
  return '<label class="setting"><span><strong>' + esc(n) + '</strong>' + (desc ? '<small>' + esc(desc) + '</small>' : '') + '</span><span class="switch"><input type="checkbox" data-setting="' + k + '" ' + (settings[k] ? 'checked' : '') + '><i></i></span></label>';
}



export const professions = [
  'Student',
  'Exam / Placement Prep',
  'Working Professional',
  'Self-Employed / Founder',
  'Educator / Researcher',
  'Homemaker',
  'Retired / Lifelong Learner'
];

export const learningGoalOptions = current =>
  learningGoals.map(g => '<option value="' + esc(g.id) + '" ' + ((current || 'balanced') === g.id ? 'selected' : '') + '>' + esc(g.label) + '</option>').join('');

export const professionOptions = current =>
  '<option value="">Select profession (optional)</option>' +
  professions.map(p => '<option value="' + esc(p) + '" ' + (current === p ? 'selected' : '') + '>' + esc(p) + '</option>').join('');

export const subpageTitles = {
  profile: 'Profile and study plan',
  preferences: 'Appearance and sound',
  gameplay: 'Practice settings',
  notifications: 'Reminders',
  accessibility: 'Accessibility',
  privacy: 'Privacy & Data',
  help: 'Help & Support',
  about: 'About'
};

export function renderSettingsView({ state, sub, profiles, ageGroups, avatars, experiences, experienceOptions, categories = [], derivedAge = null, notifPlan = null, totalDone, starsTotal, runtimeInfo, storageBytes, cacheCount, isAndroid }) {
  const s = state.settings, pl = state.player || {};
  const done = totalDone, rank = rankTitleFor(done);

  if (!sub) {
    const appLabel = s.appearance === 'dark' ? 'Dark' : s.appearance === 'system' ? 'System' : 'Light';
    const reminderTimes = [
      s.notifDaily && 'Daily at ' + effectiveReminderTime(s).time,
      s.notifWorkout && 'Workout at ' + effectiveReminderTime(s).time,
      s.notifStreakSaver && 'Streak at ' + (notifPlan?.saverTime || '20:00')
    ].filter(Boolean);
    const notifState = reminderTimes.join(' · ') || 'Reminders off';
    const accParts = [
      s.largeText ? 'Large text' : null,
      s.largeTargets ? 'Large targets' : null,
      s.high ? 'High contrast' : null,
      s.reduced ? 'Reduced motion' : null,
      s.tts ? 'Voice on' : null
    ].filter(Boolean);
    const gpParts = [
      s.adaptiveDifficulty ? 'Adaptive' : 'Standard',
      s.showTimer ? 'Timer on' : 'Timer off'
    ];

    const focusLbl = learningGoals.find(g => g.id === (pl.learningGoal || 'balanced'))?.label || 'Balanced';
    const groups = [
      ['profile','users',(pl.name || 'Explorer') + ' · ' + (learningPath(pl)?.label || 'Choose a study plan') + ' · ' + (pl.dailyGoal || 3) + '/day · ' + focusLbl],
      ['preferences','sliders',appLabel + ' · ' + (s.mute ? 'Muted' : s.effects ? 'Effects ' + s.effectsVolume + '%' : 'Effects off')],
      ['gameplay','game',gpParts.join(' · ')],
      ['notifications','bell',notifState],
      ['accessibility','eye',accParts.join(' · ') || 'Text, motion and voice'],
      ['privacy','shield','Saved progress and privacy policy'],
      ['help','help','Guides and puzzle reports'],
      ['about','info',appConfig.appName + ' · ' + appConfig.developerName + ' · Version ' + runtimeInfo.version]
    ];
    return '<div class="settings settingsIndex">'  +
      '<h1 class="pageTitle">Settings</h1>' +
      '<section class="studyBanner"><div class="studyCopy"><strong>'+esc(learningPath(pl)?.label || 'My study plan')+'</strong><small>'+esc(pl.name || 'Learner')+'</small></div><button class="primary" data-act="learn">Continue learning</button></section>' +
      '<div class="setCardList">' +
      groups.map(([key, ic, summary]) =>
        '<button class="setRow" data-act="setSub:' + key + '">' +
          '<span class="setIco">' + icon(ic) + '</span>' +
          '<span class="setBody"><strong>' + esc(subpageTitles[key]) + '</strong><small>' + esc(summary) + '</small></span>' +
          '<span class="setChev">' + icon('right') + '</span>' +
        '</button>'
      ).join('') +
      '</div><footer class="settingsFooter"><small class="meta">' + esc(appConfig.appName) + ' · Built by ' + esc(appConfig.developerName) + '</small></footer></div>';
  }

  if (sub === 'profile') {
    const nameBlock = '<label class="field">Display name<input id="playerName" class="appInput" type="text" maxlength="24" placeholder="Explorer" value="' + esc(pl.name) + '"></label>';
    const activeChapters = curriculum(pl);
    const activeTopic = activeChapters.find(ch => ch.id === pl.firstTopic)?.id || activeChapters[0]?.id || '';
    const showTopicPicker = (pl.learningGoal || 'balanced') !== 'brain' && activeChapters.length > 0;
    const topicBlock = showTopicPicker
      ? '<label class="field">Starting topic<select id="changeFirstTopic" class="appSelect">' + activeChapters.map(ch => '<option value="' + esc(ch.id) + '" ' + (ch.id === activeTopic ? 'selected' : '') + '>' + esc(ch.title) + '</option>').join('') + '</select><small class="muted">Featured first on Home and in your Lessons hub.</small></label>'
      : '';
    const expBlock = '<label class="field">Comfort &amp; starting level<select id="changeExperience" class="appSelect">' + experienceOptions(state.experience || 'Beginner') + '</select><small class="muted">Adjusts puzzle difficulty and whether guided hints turn on automatically.</small></label>';

    const initial = esc((pl.name || 'P').trim().charAt(0).toUpperCase());
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Profile and study plan</h1>' +
      '<div class="setBannerCard">' +
        '<div class="avatarBadge big initialBadge">' + initial + '</div>' +
        '<div class="grow"><h2>' + esc(pl.name || 'Explorer') + '</h2>' +
        '<small class="meta">' + esc(rank) + (derivedAge != null ? ' · Age ' + derivedAge : '') + ' · ' + done + ' / 1,200 levels · Joined ' + esc(pl.joinedAt || '') + '</small></div>' +
      '</div>' +
      '<section class="settingsGroup"><h2>Study preferences</h2><div class="panel">' +
        nameBlock +
        learningFields(pl) +
        '<label class="field">Learning focus<select id="changeLearningGoal" class="appSelect">' + learningGoalOptions(pl.learningGoal || 'balanced') + '</select><small class="muted">Controls whether Home prioritizes lessons, brain puzzles, or both.</small></label>' +
        topicBlock +
        expBlock +
        '<div class="field">Daily goal &amp; pace<div class="seg threeCol">' + [[1, '1 / day'], [3, '3 / day'], [5, '5 / day']].map(([g, lbl]) => btn('goal:' + g, lbl, '', pl.dailyGoal === g ? 'on' : '')).join('') + '</div><small class="muted">1/day Light (~3 min) · 3/day Steady (~10 min) · 5/day Intensive (~15 min)</small></div>' +
      '</div></section>' +
      '</div>';
  }

  if (sub === 'preferences') {
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Appearance and sound</h1>' +
      '<section class="settingsGroup"><h2>Appearance</h2><div class="panel">' +
        '<div class="field">Theme mode<div class="seg threeCol">' +
          btn('appearance:light', 'Light', 'sun', (s.appearance || 'light') === 'light' ? 'on' : '') +
          btn('appearance:dark', 'Dark', 'moon', s.appearance === 'dark' ? 'on' : '') +
          btn('appearance:system', 'System', 'sliders', s.appearance === 'system' ? 'on' : '') +
        '</div><small class="muted">System mode follows your device light or dark theme automatically.</small></div>' +
      '</div></section>' +
      '<section class="settingsGroup"><h2>Audio &amp; Haptics</h2><div class="panel">' +
        swRow(s, 'effects', 'Sound effects', 'Soft chimes for taps, hints and wins') +
        '<label class="setting"><span><strong>Effects volume</strong><small>' + s.effectsVolume + '%</small></span><input type="range" min="0" max="100" value="' + s.effectsVolume + '" data-setting="effectsVolume"></label>' +
        swRow(s, 'mute', 'Mute all audio') +
        swRow(s, 'haptics', 'Haptic feedback', 'Vibration pulse on moves and puzzle completion') +
      '</div></section></div>';
  }

  if (sub === 'gameplay') {
    const wakeSupport = typeof navigator !== 'undefined' && 'wakeLock' in navigator;
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Practice settings</h1>' +
      '<section class="settingsGroup"><h2>Difficulty &amp; Timing</h2><div class="panel">' +
        swRow(s, 'adaptiveDifficulty', 'Adaptive difficulty', 'Adjusts puzzle difficulty based on recent accuracy') +
        swRow(s, 'showTimer', 'Show countdown timer', 'Display the clock during timed rounds') +
        (wakeSupport ? swRow(s, 'keepAwake', 'Keep screen awake', 'Prevent the screen from sleeping while solving') : '') +
      '</div></section>' +
      '<section class="settingsGroup"><h2>Board Assistance</h2><div class="panel">' +
        swRow(s, 'smartHints', 'Smart hints', 'Show step-by-step clues instead of tile highlights only') +
        swRow(s, 'mistakeHighlight', 'Mistake highlighting', 'Highlight the board border on an incorrect move') +
        swRow(s, 'autoClearNotes', 'Auto-clear notes', 'Remove matching Sudoku notes after filling a cell') +
      '</div></section></div>';
  }

  if (sub === 'notifications') {
    const previewHtml = notifPlan?.previews?.length
      ? '<div class="notifPreviewList">' + notifPlan.previews.map(p => '<div class="notifPreviewRow"><small>' + esc(p.tag) + '</small><strong>' + esc(p.title) + '</strong><span>' + esc(p.body) + '</span></div>').join('') + '</div>'
      : '<p class="muted" style="margin:0;font-size:.86rem">Enable at least one reminder above to schedule local alerts.</p>';
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Reminders</h1>' +
      '<section class="settingsGroup"><h2>Daily Alerts</h2><div class="panel">' +
        swRow(s, 'notifStreakSaver', 'Streak reminder', 'Evening alert if you haven’t played today') +
        swRow(s, 'notifDaily', 'Daily puzzle', 'Reminder for today’s Daily Challenge') +
        swRow(s, 'notifWorkout', 'Brain Workout', '3-round Memory, Words & Logic daily nudge') +
        '<label class="setting"><span><strong>Reminder time</strong><small>Local time (24h)' + (notifPlan?.shifted ? ' · shifted to ' + esc(notifPlan.effectiveTime) + ' for Quiet Hours' : '') + '</small></span><input class="timeInput" type="time" value="' + esc(s.notifTime || '09:00') + '" data-setting="notifTime"></label>' +
      '</div></section>' +
      '<section class="settingsGroup"><h2>Quiet Hours</h2><div class="panel">' +
        swRow(s, 'quietEnabled', 'Quiet hours', 'Silence reminders during rest hours') +
        (s.quietEnabled ? '<label class="setting"><span><strong>Quiet start</strong></span><input class="timeInput" type="time" value="' + esc(s.quietStart || '22:00') + '" data-setting="quietStart"></label>' +
        '<label class="setting"><span><strong>Quiet end</strong></span><input class="timeInput" type="time" value="' + esc(s.quietEnd || '07:00') + '" data-setting="quietEnd"></label>' : '') +
      '</div></section>' +
      '<section class="settingsGroup"><h2>Preview &amp; Test</h2><div class="panel">' +
        previewHtml +
        '<div class="actions">' + btn('notifTest', 'Send test reminder', 'bell', 'secondary') + '</div>' +
      '</div></section></div>';
  }

  if (sub === 'accessibility') {
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Accessibility</h1>' +
      '<section class="settingsGroup"><h2>Vision &amp; Touch</h2><div class="panel">' +
        swRow(s, 'largeText', 'Large text', 'Increases text size across lessons, menus, and puzzles') +
        swRow(s, 'largeTargets', 'Larger touch targets', 'Expands tiles, choice pills, and buttons to 50px+ height') +
        swRow(s, 'high', 'High contrast', 'Stronger borders and deeper text contrast') +
        swRow(s, 'symbols', 'Color-blind symbols', 'Adds bold borders and letter labels to colored puzzle tokens') +
        swRow(s, 'reduced', 'Reduced animations', 'Disables motion transitions across screens') +
      '</div></section>' +
      '<section class="settingsGroup"><h2>Voice Read-Aloud</h2><div class="panel">' +
        swRow(s, 'tts', 'Text-to-speech', 'Reads puzzle rules and hints aloud') +
        (s.tts ? '<label class="setting"><span><strong>Reading speed</strong><small>' + Number(s.ttsRate || 1).toFixed(2) + 'x</small></span><input type="range" min="0.75" max="1.35" step="0.05" value="' + (s.ttsRate || 1) + '" data-setting="ttsRate"></label>' : '') +
      '</div></section></div>';
  }

  if (sub === 'privacy') {
    const licRows = appConfig.openSourceLicenses.map(l => '<li><strong>' + esc(l.name) + '</strong> (' + esc(l.license) + ') · ' + esc(l.author) + '</li>').join('');
    const pendingOffline = state.offlineMeta?.pendingQueue?.length || 0;
    const debugOn = Boolean(state.analyticsMeta?.debug);
    const kb = storageBytes != null ? Math.max(1, Math.round(storageBytes / 1024)) : null;

    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Privacy &amp; Data</h1>' +
      '<section class="settingsGroup"><h2>On-Device Storage &amp; Sync</h2><div class="panel">' +
        (kb != null ? '<div class="kvRow"><span>Local save size</span><strong>' + kb + ' KB</strong></div>' : '') +
        '<div class="kvRow"><span>Offline queue</span><strong>' + (pendingOffline ? pendingOffline + ' pending' : 'All synced locally') + '</strong></div>' +
        '<label class="setting"><span><strong>Developer diagnostics mode</strong><small>Inspect non-PII local event telemetry &amp; performance timings</small></span><span class="switch"><input type="checkbox" data-act-toggle="toggleAnalyticsDebug" ' + (debugOn ? 'checked' : '') + '><i></i></span></label>' +
        (debugOn ? '<div class="actions">' + btn('openAnalyticsInspector', 'Inspect local events', 'sliders', 'secondary') + '</div>' : '') +
      '</div></section>' +
      '<section class="settingsGroup"><h2>Privacy &amp; Terms</h2><div class="panel legalAcc">' +
        '<details><summary>Privacy Policy</summary><p>All puzzle progress, stats, reminders, and profile data stay locally on your device with zero tracking or external data collection.</p><p><a href="' + appConfig.privacyPolicyPath + '" target="_blank" rel="noopener noreferrer">Open full Privacy Policy</a></p></details>' +
        '<details><summary>Terms of Use</summary><p>Provided offline for personal learning and practice. Clearing browser or app storage removes progress saved on this device.</p></details>' +
        '<details><summary>Open Source Licences</summary><ul class="cleanList">' + licRows + '</ul></details>' +
      '</div></section>' +
      '<section class="settingsGroup"><h2>Settings defaults</h2><div class="panel">' +
        '<div class="dangerList">' +
          btn('resetSettingsConfirm', 'Reset settings to defaults', 'sliders') +
        '</div>' +
      '</div></section></div>';
  }

  if (sub === 'help') {
    const faqHtml = appConfig.faqs.map(([q, a]) => '<details><summary>' + esc(q) + '</summary><p>' + esc(a) + '</p></details>').join('');
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Help &amp; Support</h1>' +
      '<section class="settingsGroup"><h2>Guides</h2><div class="panel actionStack">' +
        btn('replayTour', 'Replay quick app tour', 'stars', 'primary') +
        btn('gameplayGuide', 'Controls & shortcuts', 'book') +
      '</div></section>' +
      '<section class="settingsGroup"><h2>FAQ</h2><div class="panel legalAcc">' + faqHtml + '</div></section>' +
      '<section class="settingsGroup"><h2>Feedback &amp; Support</h2><div class="panel">' +
        '<p class="muted" style="margin:0;font-size:.86rem">Diagnostic info (version, theme, viewport, and unlocked level count) is attached only if you approve it.</p>' +
        '<div class="actionList">' +
          (appConfig.supportEmail ? actionRow('support:contact', 'Email support', 'users', appConfig.supportEmail) : '') +
          actionRow('support:bug', 'Report a bug', 'shield', 'Share UI, audio, or display issues') +
          actionRow('support:puzzle', 'Report a puzzle', 'flag', 'Flag an unclear clue or question') +
        '</div>' +
      '</div></section></div>';
  }

  if (sub === 'about') {
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">About</h1>' +
      '<section class="aboutHero">' +
        '<img src="./icon.svg" alt="DailyReasoning logo">' +
        '<h2 class="brandWordmark">' + (runtimeInfo.name === 'DailyReasoning' ? '<span class="brandDaily">Daily</span><span class="brandReasoning">Reasoning</span>' : esc(runtimeInfo.name)) + '</h2>' +
        '<p class="meta">Version ' + esc(runtimeInfo.version) + ' · Build ' + esc(runtimeInfo.build) + ' · ' + esc(runtimeInfo.platform) + '</p>' +
      '</section>' +
      '<section class="settingsGroup"><h2>Developer</h2><div class="panel">' +
        '<div class="kvRow"><span>Developer</span><strong>' + esc(appConfig.developerName) + '</strong></div>' +
        '<div class="kvRow"><span>Copyright</span><strong>© ' + esc(appConfig.copyrightYear + ' ' + appConfig.developerName) + '</strong></div>' +
        (appConfig.supportEmail ? '<div class="kvRow"><span>Support email</span><strong><a href="mailto:' + esc(appConfig.supportEmail) + '">' + esc(appConfig.supportEmail) + '</a></strong></div>' : '') +
        (appConfig.websiteUrl ? '<div class="kvRow"><span>Website</span><strong><a href="' + esc(appConfig.websiteUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(appConfig.websiteUrl) + '</a></strong></div>' : '') +
        '<div class="kvRow"><span>Privacy Policy</span><strong><a href="' + appConfig.privacyPolicyPath + '" target="_blank" rel="noopener noreferrer">View policy</a></strong></div>' +
      '</div></section>' +
      (appConfig.playStoreUrl ? '<section class="settingsGroup"><h2>Links</h2><div class="panel"><div class="actionList">' +
        actionRow('rateApp', 'Rate DailyReasoning', 'star') +
        actionRow('shareApp', 'Share app', 'link') +
      '</div></div></section>' : '') +
      '</div>';
  }

  return '';
}

