import {learningFields,learningPath} from './learning-paths.js';
import {curriculum} from './aptitude.js';
/* Grouped Android-style Settings Hub & 8 Dedicated Subpages */
import {icon} from './ui.js';
import {appConfig} from './config.js';
import {rankTitleFor, effectiveReminderTime, learningGoals} from './profiles.js';
import {renderAccountDemoView} from './account-ui.js';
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
  account: 'Account and plans',
  profile: 'Profile and study plan',
  preferences: 'Appearance and sound',
  gameplay: 'Practice settings',
  notifications: 'Reminders',
  accessibility: 'Accessibility',
  privacy: 'Privacy and data',
  backup: 'Backup and profiles',
  help: 'Help and support',
  about: 'About'
};

/* A profile picture: the first letter of the name, or the drawing the learner picked. */
export const avatarFace = (pl, cls = '') => {
  const pick = pl?.avatar && pl.avatar !== 'stars' ? pl.avatar : '';
  return '<span class="face face-' + (pick || 'letter') + (cls ? ' ' + cls : '') + '" aria-hidden="true">' + (pick ? icon(pick) : esc((pl?.name || 'P').trim().charAt(0).toUpperCase() || 'P')) + '</span>';
};
const avatarNames = { stars: 'First letter', castle: 'Castle', tree: 'Tree', crown: 'Crown', bulb: 'Bulb', shapes: 'Shapes' };

function cloudSection({ link, busy, message }) {
  const saved = link?.savedAt ? 'Last saved ' + new Date(link.savedAt).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'Not saved yet';
  const body = !link
    ? '<p class="muted backupNote">Keep your progress in your own Google Drive and get it back on a new phone. No new password.</p>' +
      '<div class="actions"><button class="secondary" data-act="cloudConnect"' + (busy ? ' disabled' : '') + '>' + icon('google') + (busy ? 'Connecting…' : 'Continue with Google') + '</button></div>'
    : '<p class="backupNote" role="status"><strong>' + esc(link.email || 'Google account') + '</strong><br><span class="muted">' + (busy ? 'Working…' : esc(saved)) + '</span></p>' +
      (link.problem && !busy ? '<p class="backupNote cloudProblem">' + esc(message(link.problem)) + ' Tap Save now to fix it.</p>' : '') +
      '<div class="actionList">' +
        actionRow('cloudSave', 'Save now', 'upload', 'It also saves by itself after you study') +
        actionRow('cloudRestore', 'Bring back from Google', 'download', 'Replaces the progress on this phone') +
        actionRow('cloudUnlinkConfirm', 'Stop Google backup', 'trash', 'Keep or delete the copy on Google') +
      '</div>';
  return '<section class="settingsGroup"><h2>Google backup</h2><div class="panel">' + body + '</div></section>';
}

export function renderSettingsView({ state, sub, profiles, ageGroups, avatars, experiences, experienceOptions, categories = [], derivedAge = null, notifPlan = null, totalDone, starsTotal, me = null, runtimeInfo, storageBytes, storageOK = true, examPack = null,
  isAndroid, widget = null, cloud = null, accountDemo = null }) {
  const s = state.settings, pl = state.player || {};
  const done = totalDone, rank = rankTitleFor(done);

  if (sub === 'account') {
    return renderAccountDemoView(accountDemo || { tab: 'plans', authMode: 'login', demoUser: null });
  }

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
    const summaries = {
      account: ['award', 'Preview login, Google sign-in & subscription plans (Demo)'],
      profile: ['users', (pl.dailyGoal || 3) + ' a day · ' + focusLbl],
      preferences: ['sliders', appLabel + ' · ' + (s.mute ? 'Muted' : s.effects ? 'Effects ' + s.effectsVolume + '%' : 'Effects off')],
      gameplay: ['game', gpParts.join(' · ')],
      notifications: ['bell', notifState],
      accessibility: ['eye', accParts.join(' · ') || 'Text, motion and voice'],
      backup: ['save', 'Keep a copy, move phones, delete a profile'],
      privacy: ['shield', 'Saved progress and privacy policy'],
      help: ['help', 'Guides and puzzle reports'],
      about: ['info', 'Version, developer and privacy policy']
    };
    const row = key => '<button class="setRow set-' + key + '" data-act="setSub:' + key + '">' +
      '<span class="setIco">' + icon(summaries[key][0]) + '</span>' +
      '<span class="setBody"><strong>' + esc(subpageTitles[key]) + '</strong><small>' + esc(summaries[key][1]) + '</small></span>' +
      '<span class="setChev">' + icon('right') + '</span></button>';
    const group = (title, keys) => '<section class="setGroupBox"><h2>' + title + '</h2><div class="setCardList">' + keys.map(row).join('') + '</div></section>';
    const fact = (value, label) => '<div><strong>' + value + '</strong><small>' + label + '</small></div>';
    const card = '<section class="meCard" aria-label="Your profile"><div class="meTop">' + avatarFace(pl, 'big') + '<div class="meWho"><h2>' + esc(pl.name || 'Explorer') + '</h2><small>' + esc(learningPath(pl)?.label || 'Choose a study plan') + '</small></div>' + btn('setSub:profile', 'Edit', 'pen', 'secondary compactBtn') + '</div>' +
      (me ? '<div class="meFacts">' + fact(me.streak, me.streak === 1 ? 'day streak' : 'days streak') + fact(me.stars.toLocaleString('en'), me.stars === 1 ? 'star' : 'stars') + fact(me.accuracy === null ? '–' : me.accuracy + '%', 'right') + '</div>' +
        '<button class="meBadges" data-act="achievements"><span>' + (me.badges.length ? me.badges.map(b => '<i>' + icon(b[1]) + '</i>').join('') : '<i>' + icon('award') + '</i>') + '</span><strong>' + me.badgeCount + ' of ' + me.badgeTotal + ' badges</strong>' + icon('right') + '</button>' : '') + '</section>';
    return '<div class="settings settingsIndex">'  +
      '<h1 class="pageTitle">Profile and settings</h1>' + card +
      (examPack ? '<section class="packOffer"><span class="homeTileCopy"><strong>Exam Pack</strong><small>' + (examPack.owned ? 'Active on this phone. Every mock and ' + appConfig.examPackHints + ' hints a day.' : 'Every mock test and ' + appConfig.examPackHints + ' hints a day. Pay once.') + '</small></span>' + (examPack.owned ? '' : btn('buyPlacementPro', examPack.price, '', 'primary')) + '</section>' : '') +
      '<div class="setGroups">' + group('Learning', ['profile', 'gameplay', 'notifications']) + group('App', ['preferences', 'accessibility']) + group('Account and data', ['account', 'backup', 'privacy']) + group('More', ['help', 'about']) + '</div>' +
      (me?.others || '') + btn('leaveProfileConfirm', 'Switch profile', 'users', 'secondary switchProfileBtn') +
      '<footer class="settingsFooter"><strong>' + esc(appConfig.appName) + '</strong><small>Version ' + esc(runtimeInfo.version) + ' · Made by ' + esc(appConfig.developerName) + '</small></footer></div>';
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

    const examDay = new Date((pl.examDate || '') + 'T12:00:00Z');
    const examLabel = Number.isNaN(examDay.getTime()) ? '' : examDay.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    const joinedOn = new Date((pl.joinedAt || '') + 'T12:00:00Z');
    const joined = Number.isNaN(joinedOn.getTime()) ? '' : ' · Joined ' + joinedOn.toLocaleDateString('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Profile and study plan</h1>' +
      '<div class="setBannerCard">' +
        avatarFace(pl, 'big') +
        '<div class="grow"><h2>' + esc(pl.name || 'Explorer') + '</h2>' +
        '<small class="meta">' + esc(rank) + (derivedAge != null ? ' · Age ' + derivedAge : '') + ' · ' + done.toLocaleString('en') + (done === 1 ? ' level' : ' levels') + ' done' + joined + '</small></div>' +
      '</div>' +
      '<section class="settingsGroup"><h2>Picture</h2><div class="facePick" role="group" aria-label="Profile picture">' + avatars.map(a => '<button data-act="avatar:' + a + '" aria-pressed="' + ((pl.avatar || 'stars') === a) + '" aria-label="' + avatarNames[a] + '"' + ((pl.avatar || 'stars') === a ? ' class="on"' : '') + '>' + avatarFace({ name: pl.name, avatar: a }) + '</button>').join('') + '</div></section>' +
      '<section class="settingsGroup"><h2>Study preferences</h2><div class="panel">' +
        nameBlock +
        learningFields(pl) +
        '<label class="field">Learning focus<select id="changeLearningGoal" class="appSelect">' + learningGoalOptions(pl.learningGoal || 'balanced') + '</select><small class="muted">Controls whether Home prioritizes lessons, brain puzzles, or both.</small></label>' +
        topicBlock +
        expBlock +
        '<div class="field">Exam date<button class="secondary examDateBtn" data-act="examDate">' + icon('calendar') + (examLabel ? esc(examLabel) : 'Add your exam date') + '</button><small class="muted">Shows a countdown and a weekly target on Home.</small></div>' +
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
        swRow(s, 'showTimer', 'Show countdown timer', 'Shows the clock in timed rounds. Mock tests always show it.') +
        (wakeSupport ? swRow(s, 'keepAwake', 'Keep screen awake', 'Stops the screen from sleeping while you solve a puzzle') : '') +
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
      (isAndroid ? '' : '<p class="muted">Reminders only arrive in the Android app. Here you can choose them and see a preview.</p>') +
      '<section class="settingsGroup"><h2>Daily Alerts</h2><div class="panel">' +
        swRow(s, 'notifStreakSaver', 'Streak reminder', 'Evening alert if you haven’t played today') +
        swRow(s, 'notifDaily', 'Daily puzzle', 'Reminder for today’s puzzle') +
        swRow(s, 'notifWorkout', 'Daily Workout', '3-round Memory, Words & Logic daily nudge') +
        '<label class="setting"><span><strong>Reminder time</strong><small>Local time (24h)' + (notifPlan?.shifted ? ' · shifted to ' + esc(notifPlan.effectiveTime) + ' for Quiet Hours' : '') + '</small></span><input class="timeInput" type="time" value="' + esc(s.notifTime || '09:00') + '" data-setting="notifTime"></label>' +
      '</div></section>' +
      (widget?.canPin && !widget.added ? '<section class="settingsGroup"><h2>Home screen</h2><div class="panel"><div class="actionList">' + actionRow('widgetAdd', 'Add the widget', 'grid', 'Your streak and one question a day') + '</div></div></section>' : '') +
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
        swRow(s, 'largeTargets', 'Larger touch targets', 'Makes puzzle tiles, answer choices and buttons bigger') +
        swRow(s, 'high', 'High contrast', 'Stronger borders and deeper text contrast') +
        swRow(s, 'symbols', 'Color-blind symbols', 'Adds bold borders to coloured puzzle pieces') +
        swRow(s, 'reduced', 'Reduced animations', 'Disables motion transitions across screens') +
      '</div></section>' +
      '<section class="settingsGroup"><h2>Voice Read-Aloud</h2><div class="panel">' +
        swRow(s, 'tts', 'Text-to-speech', 'Adds a speaker button that reads puzzle rules and hints aloud') +
        (s.tts ? '<label class="setting"><span><strong>Reading speed</strong><small>' + Number(s.ttsRate || 1).toFixed(2) + 'x</small></span><input type="range" min="0.75" max="1.35" step="0.05" value="' + (s.ttsRate || 1) + '" data-setting="ttsRate"></label>' : '') +
      '</div></section></div>';
  }

  if (sub === 'privacy') {
    const licRows = appConfig.openSourceLicenses.map(l => '<li><strong>' + esc(l.name) + '</strong> (' + esc(l.license) + ') · ' + esc(l.author) + '</li>').join('');
    const debugOn = Boolean(state.analyticsMeta?.debug);
    const kb = storageBytes != null ? Math.max(1, Math.round(storageBytes / 1024)) : null;

    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Privacy and data</h1>' +
      '<section class="settingsGroup"><h2>Storage on this device</h2><div class="panel">' +
        (kb != null ? '<div class="kvRow"><span>Local save size</span><strong>' + kb + ' KB</strong></div>' : '') +
        '<div class="kvRow"><span>Progress saved</span><strong>' + (!storageOK ? 'Could not save' : cloud?.link?.savedAt ? 'On this device and your Google Drive' : 'On this device only') + '</strong></div>' +
        '<label class="setting"><span><strong>Developer diagnostics mode</strong><small>Inspect non-PII local event telemetry &amp; performance timings</small></span><span class="switch"><input type="checkbox" data-act-toggle="toggleAnalyticsDebug" ' + (debugOn ? 'checked' : '') + '><i></i></span></label>' +
        (debugOn ? '<div class="actions">' + btn('openAnalyticsInspector', 'Inspect local events', 'sliders', 'secondary') + '</div>' : '') +
      '</div></section>' +
      '<section class="settingsGroup"><h2>Privacy &amp; Terms</h2><div class="panel legalAcc">' +
        '<details><summary>Privacy Policy</summary><p>All puzzle progress, stats, reminders, and profile data stay on your device.' + (cloud ? ' If you choose Google backup, a copy also goes to your own Google Drive.' : '') + ' When ads or purchases are switched on, Google handles them. Learners under 18 get child-safe ads only.</p><p><a href="' + appConfig.privacyPolicyPath + '" target="_blank" rel="noopener noreferrer">Open full Privacy Policy</a></p></details>' +
        '<details><summary>Terms of Use</summary><p>Provided offline for personal learning and practice. Clearing browser or app storage removes progress saved on this device.</p></details>' +
        '<details><summary>Open Source Licences</summary><ul class="cleanList">' + licRows + '</ul></details>' +
      '</div></section>' +
      '<section class="settingsGroup"><h2>Settings defaults</h2><div class="panel">' +
        '<div class="dangerList">' +
          btn('resetSettingsConfirm', 'Reset settings to defaults', 'sliders') +
        '</div>' +
      '</div></section></div>';
  }

  if (sub === 'backup') {
    const others = (state.profiles?.order || []).filter(id => id !== state.profiles.activeId && state.profiles.list[id]?.player?.name);
    const name = pl.name || 'Learner';
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Backup and profiles</h1>' +
      (cloud ? cloudSection(cloud) : '') +
      '<section class="settingsGroup"><h2>' + (cloud ? 'Backup by hand' : 'Backup') + '</h2><div class="panel">' +
        (cloud?.link ? '' : '<p class="muted backupNote">Your progress is only on this device. If you clear the app or lose the phone, it is gone. A backup lets you bring it back.</p>') +
        '<div class="actionList">' +
          (isAndroid ? '' : actionRow('backupSave', 'Save a backup file', 'save', 'Downloads one small file')) +
          actionRow('backupCopy', 'Copy backup text', 'copy', 'Paste it into a note or an email to yourself') +
          actionRow('backupRestore', 'Bring back a backup', 'upload', 'From a file or pasted text') +
        '</div></div></section>' +
      '<section class="settingsGroup"><h2>Profiles on this device</h2><div class="panel"><ul class="profileList"><li><strong>' + esc(name) + '</strong><small>' + done + ' levels · in use now</small></li>' +
        others.map(id => '<li><strong>' + esc(state.profiles.list[id].player.name) + '</strong><small>' + Object.keys(state.profiles.list[id].stars || {}).length + ' levels</small></li>').join('') +
        '</ul><div class="dangerList">' + btn('deleteProfile', 'Delete ' + name + '’s profile', 'trash') + '</div></div></section></div>';
  }

  if (sub === 'help') {
    const faqHtml = appConfig.faqs.map(([q, a]) => '<details><summary>' + esc(q) + '</summary><p>' + esc(a) + '</p></details>').join('');
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Help and support</h1>' +
      '<section class="settingsGroup"><h2>Guides</h2><div class="panel actionStack">' +
        btn('replayTour', 'Replay quick app tour', 'stars', 'primary') +
        btn('gameplayGuide', 'Controls & shortcuts', 'book') +
      '</div></section>' +
      '<section class="settingsGroup"><h2>FAQ</h2><div class="panel legalAcc">' + faqHtml + '</div></section>' +
      '<section class="settingsGroup"><h2>Feedback</h2><div class="panel">' +
        '<p class="muted" style="margin:0;font-size:.86rem">Diagnostic info (app version, platform, theme, screen size and unlocked level count) is attached only if you approve it.</p>' +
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
        '<p class="brandTag">' + esc(appConfig.tagline) + '</p>' +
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

