import {learningFields,learningPath} from './learning-paths.js';
import {curriculum} from './aptitude.js';
/* Grouped Android-style Settings Hub & 8 Dedicated Subpages */
import {LANGUAGES,language,isHindi} from './i18n.js';
import {PACES} from './study-plan.js';
import {remindersOn} from './notifications.js';
import { icon, esc, avatarFace } from './ui.js';
import {appConfig} from './config.js';
import {rankTitleFor, effectiveReminderTime, learningGoals} from './profiles.js';
import {ENGRAVING, planRow, renderAccountView} from './account-ui.js';
export {effectiveReminderTime};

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
  preferences: 'Language, look and sound',
  gameplay: 'Practice settings',
  notifications: 'Reminders',
  accessibility: 'Accessibility',
  privacy: 'Privacy and data',
  backup: 'Backup and reset',
  help: 'Help and support',
  about: 'About'
};

/* The learner's initial stands for them everywhere. */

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

const REMINDER_TIMES = [['08:00', 'Morning'], ['13:00', 'Midday'], ['19:00', 'Evening']];
const MESSAGE_ICONS = { lesson: 'book', question: 'bulb', review: 'restart', recall: 'bookmark', workout: 'puzzle', week: 'chart', exam: 'calendar', streak: 'flame', pause: 'pause' };

/* A reminder drawn the way the phone will show it. The same shapes are in android/app/src/main/res/drawable as ic_note_<kind>. */
const reminderCard = (p, when) =>
  '<li class="noteCard"><span class="noteIco">' + icon(MESSAGE_ICONS[p.kind] || 'bell') + '</span><div><small><b>DailyReasoning</b><span>' + esc(when) + ', ' + esc(p.time) + '</span></small><strong>' + esc(p.title) + '</strong><p>' + esc(p.body).split(' · ').map(x => '<span>' + x + '</span>').join(' · ') + '</p></div></li>';

function remindersPage({ s, pl, notifPlan, notifBlocked, whenText, isAndroid, widget }) {
  const on = remindersOn(s), daily = on && s.notifDaily, time = s.notifTime || '09:00', plan = notifPlan?.previews || [];
  const group = (title, body, note = '') => '<section class="settingsGroup"><h2>' + title + '</h2>' + (note ? '<p class="muted groupNote">' + note + '</p>' : '') + body + '</section>';
  const panel = rows => '<div class="panel">' + rows + '</div>';
  const topic = (key, label, note) => swRow({ [key]: s[key] ?? key !== 'notifWorkout' }, key, label, note);
  const custom = !REMINDER_TIMES.some(t => t[0] === time);
  const head = '<label class="setting remindMaster"><span><strong>Remind me to study</strong><small>' + (!on ? 'Off. You will not get any message' : !daily ? 'Only the alerts you choose below' : 'One message a day' + (s.notifStreakSaver ? '. A second comes in the evening only if your streak is about to end' : ' at most')) + '</small></span><span class="switch"><input type="checkbox" data-setting="notifAll" ' + (on ? 'checked' : '') + '><i></i></span></label>';
  return '<div class="settings settingsPage remindPage">' +
    '<h1 class="pageTitle">Reminders</h1>' +
    (isAndroid ? '' : '<p class="muted pageNote">They arrive in the Android app. Set them up here and see what they will say.</p>') +
    (notifBlocked ? '<p class="noteAlert" role="alert">' + icon('bell') + '<span>Android is blocking notifications for DailyReasoning. Allow them in your phone’s settings, then switch this on again.</span></p>' : '') +
    panel(head) +
    (on ? group('When', '<div class="timePick" role="group" aria-label="Reminder time">' +
        REMINDER_TIMES.map(([value, label]) => '<button class="pickChip' + (value === time ? ' on' : '') + '" data-act="notifTime:' + value + '" aria-pressed="' + (value === time) + '">' + label + '<small>' + value + '</small></button>').join('') +
        '<label class="pickChip' + (custom ? ' on' : '') + '">Your own<input type="time" value="' + esc(time) + '" data-setting="notifTime" aria-label="Your own reminder time"></label></div>' +
        (notifPlan?.shifted ? '<small class="fieldHint">That is inside your quiet hours, so it comes at ' + esc(notifPlan.effectiveTime) + '.</small>' : '')) : '') +
    group(on ? 'Coming up' : 'What they look like', plan.length
      ? '<ul class="noteList">' + plan.slice(0, 5).map(p => { const when = whenText(p.at); return reminderCard(p, when.charAt(0).toUpperCase() + when.slice(1)); }).join('') + '</ul><div class="actions">' + btn('notifTest', 'Send me the next one now', 'bell') + '</div>'
      : '<ul class="noteList sample">' + [['question', 'Can you do this in your head?', 'If 40% of a number is 28, what is the number?', '19:00'], ['streak', 'Your 6-day streak ends at midnight', 'One question tonight makes it 7.', '20:00']].map(([kind, title, body, at]) => reminderCard({ kind, title, body, time: at }, 'Example')).join('') + '</ul>',
      on ? 'Written from your own plan. They change as you study.' : '') +
    (on ? group('What they are about', panel(
        swRow(s, 'notifDaily', 'A message a day', 'At the time above, on days you have not studied') +
        (daily ? '<div class="subRows">' + topic('notifLesson', 'Your next lesson') + topic('notifQuestion', 'A question to solve') + topic('notifReview', 'Mistakes due for review') + topic('notifRecall', 'Formulas and tips', 'From lessons you have read') + topic('notifWorkout', 'The Daily Workout') + '</div>' : '') +
        swRow(s, 'notifStreakSaver', 'Streak alert', 'At ' + esc(notifPlan?.saverTime || '20:00') + ', only when a streak is about to end') +
        swRow(s, 'notifExam', 'Exam countdown', pl.examDate ? '60, 30, 14, 7, 3 and 1 day before, and on the morning' : 'Needs your exam date') +
        (s.notifExam && !pl.examDate ? '<div class="actions">' + btn('examDate', 'Add your exam date', 'calendar') + '</div>' : ''))) +
      group('Quiet hours', panel(swRow(s, 'quietEnabled', 'No reminders at night', 'They wait until the end of your quiet hours') +
        (s.quietEnabled ? '<div class="timePair"><label class="field">From<input class="appInput" type="time" value="' + esc(s.quietStart || '22:00') + '" data-setting="quietStart"></label><label class="field">To<input class="appInput" type="time" value="' + esc(s.quietEnd || '07:00') + '" data-setting="quietEnd"></label></div>' : ''))) : '') +
    (widget?.canPin && !widget.added ? group('Home screen', panel('<div class="actionList">' + actionRow('widgetAdd', 'Add the widget', 'grid', 'Your streak and one question a day') + '</div>')) : '') +
    '</div>';
}

export function renderSettingsView({ state, sub, profiles, ageGroups, experiences, experienceOptions, categories = [], derivedAge = null, notifPlan = null, notifBlocked = false, whenText = String, totalDone, starsTotal, me = null, runtimeInfo, storageOK = true, examPack = null,
  isAndroid, widget = null, cloud = null, account = null }) {
  const s = state.settings, pl = state.player || {};
  const done = totalDone, rank = rankTitleFor(done);

  if (sub === 'account') {
    return renderAccountView(account || {});
  }

  if (!sub) {
    const appLabel = s.appearance === 'dark' ? 'Dark' : s.appearance === 'system' ? 'System' : 'Light';
    const next = notifPlan?.previews[0];
    const notifState = !remindersOn(s) ? 'Off' : next ? 'Next: ' + whenText(next.at) + ' at ' + next.time : 'On';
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
      account: ['award', account?.pro ? 'Pro is on' : account?.trialLeft ? 'Pro, free for ' + account.trialLeft + (account.trialLeft === 1 ? ' more day' : ' more days') : examPack?.owned ? 'Exam Pack is active' : account?.onHold ? 'Your last payment did not go through' : 'Free plan. See what Pro adds'],
      profile: ['users', (pl.dailyGoal || 3) + ' a day · ' + focusLbl],
      preferences: ['sliders', (isHindi() ? 'हिन्दी' : 'English') + ' · ' + appLabel + ' · ' + (s.effects && !s.mute ? 'Sound ' + s.effectsVolume + '%' : 'Sound off')],
      gameplay: ['game', gpParts.join(' · ')],
      notifications: ['bell', notifState],
      accessibility: ['eye', accParts.join(' · ') || 'Text, motion and voice'],
      backup: ['save', 'Keep a copy, move phones, start over'],
      privacy: ['shield', 'Where your progress is kept'],
      help: ['help', 'Guides and puzzle reports'],
      about: ['info', 'Version and developer']
    };
    const row = key => '<button class="setRow set-' + key + '" data-act="setSub:' + key + '">' +
      '<span class="setIco">' + icon(summaries[key][0]) + '</span>' +
      '<span class="setBody"><strong>' + esc(subpageTitles[key]) + '</strong><small>' + esc(summaries[key][1]) + '</small></span>' +
      '<span class="setChev">' + icon('right') + '</span></button>';
    const group = (title, keys) => '<section class="setGroupBox"><h2>' + title + '</h2><div class="setCardList">' + keys.map(row).join('') + '</div></section>';
    const fact = (value, label) => '<div><strong>' + value + '</strong><small>' + label + '</small></div>';
    const card = '<section class="meCard' + (account?.pro || account?.trialLeft ? ' pro' : '') + '" aria-label="Your profile">' + (account?.pro || account?.trialLeft ? ENGRAVING : '') + '<div class="meTop"><span class="meFace" style="--p:' + Math.round(100 * (me?.rank.part || 0)) + '">' + avatarFace(pl, 'big') + '</span><div class="meWho"><h2>' + esc(pl.name || 'Explorer') + '</h2><small>' + esc(learningPath(pl)?.label || 'Choose a study plan') + '</small>' +
      (me ? '<small class="meRank"><b>' + me.rank.title + '</b>' + (me.rank.next ? ' · ' + me.rank.left.toLocaleString('en') + ' to ' + me.rank.next : '') + '</small>' : '') + '</div><button class="iconBtn" data-act="setSub:profile" aria-label="Edit your profile">' + icon('pen') + '</button></div>' +
      (me ? '<div class="meFacts">' + fact(me.streak, 'day streak') + fact(me.stars.toLocaleString('en'), me.stars === 1 ? 'star' : 'stars') + fact(me.accuracy === null ? '–' : me.accuracy + '%', 'right') + '</div>' +
        '<button class="meBadges" data-act="badges">' + (me.medals.length ? '<span class="medalStack" aria-hidden="true">' + me.medals.join('') + '</span>' : icon('award')) + '<span class="homeTileCopy"><strong>' + me.badgeCount + (me.badgeCount === 1 ? ' badge' : ' badges') + '</strong><small>' + (me.badgeTotal - me.badgeCount) + ' more to earn</small></span>' + icon('right') + '</button>' : '') + planRow(account) + '</section>';
    return '<div class="settings settingsIndex">'  +
      '<h1 class="pageTitle">Profile and settings</h1>' + card +
      (examPack ? '<section class="packOffer"><span class="homeTileCopy"><strong>Exam Pack</strong><small>' + (examPack.owned ? 'Active on this phone. Every mock and ' + appConfig.examPackHints + ' hints a day.' : 'Every mock test and ' + appConfig.examPackHints + ' hints a day. Pay once.') + '</small></span>' + (examPack.owned ? '' : btn('buyPlacementPro', examPack.price, '', 'primary')) + '</section>' : '') +
      '<div class="setGroups">' + group('Learning', ['profile', 'gameplay', 'notifications']) + group('App', ['preferences', 'accessibility']) + group('Account and data', ['account', 'backup', 'privacy']) + group('More', ['help', 'about']) + '</div>' +
      (me?.others || '') +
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
    const expBlock = '<label class="field">Comfort &amp; starting level<select id="changeExperience" class="appSelect">' + experienceOptions(state.experience || 'Beginner') + '</select><small class="muted">Sets how hard puzzles are, and where a topic begins before you have answered any of it.</small></label>';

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
      '<section class="settingsGroup"><h2>Study preferences</h2><div class="panel formPanel">' +
        nameBlock +
        learningFields(pl) +
        '<label class="field">Learning focus<select id="changeLearningGoal" class="appSelect">' + learningGoalOptions(pl.learningGoal || 'balanced') + '</select><small class="muted">Controls whether Home prioritizes lessons, brain puzzles, or both.</small></label>' +
        topicBlock +
        expBlock +
        '<div class="field">Exam date<button class="secondary examDateBtn" data-act="examDate">' + icon('calendar') + (examLabel ? esc(examLabel) : 'Add your exam date') + '</button><small class="muted">Gives every lesson a finish date and turns Home to revision near the end.</small></div>' +
        '<div class="field">Daily goal &amp; pace<div class="seg threeCol">' + PACES.map(p => btn('goal:' + p.goal, p.goal + ' a day', '', (pl.dailyGoal || 3) === p.goal ? 'on' : '')).join('') + '</div><small class="muted">' + PACES.map(p => p.goal + ' a day is about ' + p.minutes + ' minutes').join(', ') + '.</small></div>' +
      '</div></section>' +
      '</div>';
  }

  if (sub === 'preferences') {
    const soundOn = s.effects && !s.mute;
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Language, look and sound</h1>' +
      '<section class="settingsGroup"><h2>Language</h2><div class="panel"><div class="field"><div class="seg twoCol" role="group" aria-label="Language">' +
        LANGUAGES.map(([id, name]) => '<button class="' + (language() === id ? 'on' : '') + '" data-act="lang:' + id + '" lang="' + id + '" translate="no" aria-pressed="' + (language() === id) + '">' + name + '</button>').join('') +
      '</div><small class="muted">Questions about the English language, and company mocks, stay in English as in the real tests.</small></div></div></section>' +
      '<section class="settingsGroup"><h2>Appearance</h2><div class="panel">' +
        '<div class="field">Theme<div class="seg threeCol">' +
          btn('appearance:light', 'Light', 'sun', (s.appearance || 'light') === 'light' ? 'on' : '') +
          btn('appearance:dark', 'Dark', 'moon', s.appearance === 'dark' ? 'on' : '') +
          btn('appearance:system', 'System', 'sliders', s.appearance === 'system' ? 'on' : '') +
        '</div><small class="muted">System follows your device.</small></div>' +
        '<label class="field">Home shows<select id="homeViewSelect" class="appSelect">' + [['all', 'Everything'], ['topics', 'Only lessons'], ['puzzles', 'Only levels and puzzles'], ['placement', 'Only mock tests']].map(([id, label]) => '<option value="' + id + '"' + ((state.homeView || 'all') === id ? ' selected' : '') + '>' + label + '</option>').join('') + '</select></label>' +
      '</div></section>' +
      '<section class="settingsGroup"><h2>Sound and vibration</h2><div class="panel">' +
        swRow({ effects: soundOn }, 'effects', 'Sound effects', 'Answers, hints, cleared levels and badges') +
        (soundOn ? swRow(s, 'tapSounds', 'Tap sounds', 'A soft click when you touch a button') +
        '<label class="setting"><span><strong>Effects volume</strong><small>' + s.effectsVolume + '%</small></span><input type="range" min="0" max="100" step="5" value="' + s.effectsVolume + '" data-setting="effectsVolume"></label>' : '') +
        swRow(s, 'haptics', 'Vibration', 'A short buzz on moves and cleared levels') +
      '</div></section></div>';
  }

  if (sub === 'gameplay') {
    const wakeSupport = typeof navigator !== 'undefined' && 'wakeLock' in navigator;
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Practice settings</h1>' +
      '<section class="settingsGroup"><h2>Difficulty and timing</h2><div class="panel">' +
        swRow(s, 'adaptiveDifficulty', 'Adaptive difficulty', 'Adjusts puzzle difficulty based on recent accuracy') +
        swRow(s, 'showTimer', 'Show countdown timer', 'Shows the clock in timed rounds. Mock tests always show it.') +
        swRow(s, 'relaxedMode', 'Relaxed mode', 'Turns timed rounds off everywhere') +
        (wakeSupport ? swRow(s, 'keepAwake', 'Keep screen awake', 'Stops the screen from sleeping while you solve a puzzle') : '') +
      '</div></section>' +
      '<section class="settingsGroup"><h2>Help on the board</h2><div class="panel">' +
        swRow(s, 'smartHints', 'Smart hints', 'Show step-by-step clues instead of tile highlights only') +
        swRow(s, 'mistakeHighlight', 'Mistake highlighting', 'Highlight the board border on an incorrect move') +
        swRow(s, 'autoClearNotes', 'Auto-clear notes', 'Remove matching Sudoku notes after filling a cell') +
      '</div></section></div>';
  }

  if (sub === 'notifications') return remindersPage({ s, pl, notifPlan, notifBlocked, whenText, isAndroid, widget });

  if (sub === 'accessibility') {
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Accessibility</h1>' +
      '<section class="settingsGroup"><h2>Seeing and touch</h2><div class="panel">' +
        swRow(s, 'largeText', 'Large text', 'Increases text size across lessons, menus, and puzzles') +
        swRow(s, 'largeTargets', 'Larger touch targets', 'Makes puzzle tiles, answer choices and buttons bigger') +
        swRow(s, 'high', 'High contrast', 'Stronger borders and deeper text contrast') +
        swRow(s, 'symbols', 'Color-blind symbols', 'Adds bold borders to coloured puzzle pieces') +
        swRow(s, 'reduced', 'Reduced animations', 'Turns off movement between screens') +
      '</div></section>' +
      '<section class="settingsGroup"><h2>Read aloud</h2><div class="panel">' +
        swRow(s, 'tts', 'Text-to-speech', 'Adds a speaker button to puzzles. Lessons and questions always have one.') +
        (s.tts ? '<label class="setting"><span><strong>Reading speed</strong><small>' + Number(s.ttsRate || 1).toFixed(2) + 'x</small></span><input type="range" min="0.75" max="1.35" step="0.05" value="' + (s.ttsRate || 1) + '" data-setting="ttsRate"></label>' : '') +
      '</div></section></div>';
  }

  if (sub === 'privacy') {
    const licences = appConfig.openSourceLicenses.map(l => '<li><strong>' + esc(l.name) + '</strong> (' + esc(l.license) + '), ' + esc(l.author) + '</li>').join('');
    const where = !storageOK ? 'Your progress could not be saved. Free some space on this device, then open the app again.'
      : cloud?.link?.savedAt ? 'Your progress is on this device and in your own Google Drive.'
      : 'Your progress is on this device only.';
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Privacy and data</h1>' +
      '<section class="settingsGroup"><h2>Your progress</h2><div class="panel">' +
        '<ul class="factList"><li>' + icon('save') + '<span>' + where + '</span></li><li>' + icon('shield') + '<span>Your answers, scores and notes are never sent to us.</span></li></ul>' +
        '<div class="actionList">' + actionRow('setSub:backup', 'Back up, move or delete it', 'upload') + '</div>' +
      '</div></section>' +
      '<section class="settingsGroup"><h2>Policies</h2><div class="panel legalAcc">' +
        '<details><summary>Privacy policy</summary><p>All puzzle progress, stats, reminders, and profile data stay on your device.' + (cloud ? ' If you choose Google backup, a copy also goes to your own Google Drive.' : '') + ' When ads or purchases are switched on, Google handles them. Learners under 13 see no ads, and learners under 18 get child-safe ads only.</p><p><a href="' + appConfig.privacyPolicyPath + '" target="_blank" rel="noopener noreferrer">Read the full privacy policy</a></p></details>' +
        '<details><summary>Terms of use</summary><p>For personal learning and practice. Clearing the app or browser storage removes progress saved on this device.</p></details>' +
        '<details><summary>Open source licences</summary><ul class="cleanList">' + licences + '</ul></details>' +
      '</div></section></div>';
  }

  if (sub === 'backup') {
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Backup and reset</h1>' +
      (cloud ? cloudSection(cloud) : '') +
      '<section class="settingsGroup"><h2>' + (cloud ? 'Backup by hand' : 'Backup') + '</h2><div class="panel">' +
        (cloud?.link ? '' : '<p class="muted backupNote">Your progress is only on this device. If you clear the app or lose the phone, it is gone. A backup lets you bring it back.</p>') +
        '<div class="actionList">' +
          (isAndroid ? '' : actionRow('backupSave', 'Save a backup file', 'save', 'Downloads one small file')) +
          actionRow('backupCopy', 'Copy backup text', 'copy', 'Paste it into a note or an email to yourself') +
          actionRow('backupRestore', 'Bring back a backup', 'upload', 'From a file or pasted text') +
        '</div></div></section>' +
      '<section class="settingsGroup"><h2>Start over</h2><div class="panel"><div class="actionList">' + actionRow('resetSettingsConfirm', 'Reset settings', 'sliders', 'Your progress stays') + actionRow('deleteProfile', 'Delete my progress', 'trash', 'Levels, stars, notes and settings, from this device') + '</div></div></section></div>';
  }

  if (sub === 'help') {
    const faqHtml = appConfig.faqs.map(([q, a]) => '<details><summary>' + esc(q) + '</summary><p>' + esc(a) + '</p></details>').join('');
    return '<div class="settings settingsPage">' +
      '<h1 class="pageTitle">Help and support</h1>' +
      '<section class="settingsGroup"><h2>Guides</h2><div class="panel"><div class="actionList">' +
        actionRow('replayTour', 'Show me around', 'map', 'Every part of the app in a few taps') +
        actionRow('gameplayGuide', 'Controls and shortcuts', 'book', 'Touch, keyboard and board buttons') +
      '</div></div></section>' +
      '<section class="settingsGroup"><h2>FAQ</h2><div class="panel legalAcc">' + faqHtml + '</div></section>' +
      '<section class="settingsGroup"><h2>Feedback</h2><p class="muted groupNote">App version, phone type, theme, screen size and level count are added only if you tick the box.</p><div class="panel">' +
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
        '<p class="meta">Version ' + esc(runtimeInfo.version) + ', build ' + esc(runtimeInfo.build) + '<br>© ' + esc(appConfig.copyrightYear + ' ' + appConfig.developerName) + '</p>' +
      '</section>' +
      (appConfig.supportEmail || appConfig.websiteUrl ? '<section class="settingsGroup"><h2>Contact</h2><div class="panel">' +
        (appConfig.supportEmail ? '<div class="kvRow"><span>Email</span><strong><a href="mailto:' + esc(appConfig.supportEmail) + '">' + esc(appConfig.supportEmail) + '</a></strong></div>' : '') +
        (appConfig.websiteUrl ? '<div class="kvRow"><span>Website</span><strong><a href="' + esc(appConfig.websiteUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(appConfig.websiteUrl) + '</a></strong></div>' : '') +
      '</div></section>' : '') +
      (appConfig.playStoreUrl ? '<section class="settingsGroup"><h2>Links</h2><div class="panel"><div class="actionList">' +
        actionRow('rateApp', 'Rate DailyReasoning', 'star') +
        actionRow('shareApp', 'Share app', 'link') +
      '</div></div></section>' : '') +
      '</div>';
  }

  return '';
}

