/* Google sign-in and backup. The backup goes to the hidden app folder in the learner's own Google Drive,
 * through CloudBackupPlugin.java. There is no DailyReasoning server and no password.
 * One profile on a phone can be linked at a time. */
import { appConfig } from './config.js';
import { isMinor } from './store.js';

const LINK_KEY = 'mindfinity.cloud';

export const cloudPlugin = () => (typeof window !== 'undefined' ? window.Capacitor?.Plugins?.CloudBackup : null) || null;

/* Google Play does not let child users be offered Google sign-in, so it needs an age of 18 or more. */
export const cloudAvailable = (state, plugin = cloudPlugin()) => appConfig.googleBackupOn === true && Boolean(plugin?.connect) && !isMinor(state);

export function readLink() {
  try {
    const link = JSON.parse(localStorage.getItem(LINK_KEY) || 'null');
    return link && typeof link.profileId === 'string' ? link : null;
  } catch {
    return null;
  }
}

export function writeLink(link) {
  try {
    if (link) localStorage.setItem(LINK_KEY, JSON.stringify(link));
    else localStorage.removeItem(LINK_KEY);
  } catch { /* The next save tries again. */ }
}

export const linkFor = state => {
  const link = readLink();
  return link && link.profileId === state?.profiles?.activeId ? link : null;
};

/* Everything finished so far, in every level book. Only ever grows, so a smaller number means progress was reset. */
const levelsDone = profile => [profile?.stars, ...Object.values(profile?.books || {}).map(book => book?.stars)].reduce((n, stars) => n + Object.keys(stars || {}).length, 0);
export const progressSize = profile => levelsDone(profile) + Object.keys(profile?.aptitude?.topicLevels || {}).length
  + Object.keys(profile?.aptitude?.quizBest || {}).length + Object.keys(profile?.playedDays || {}).length;

/* The backup text carries the time it was made, which must not count as a change. */
const fingerprint = text => {
  let h = 5381;
  const body = text.replace(/"savedAt":"[^"]*",?/, '');
  for (let i = 0; i < body.length; i++) h = ((h * 33) ^ body.charCodeAt(i)) >>> 0;
  return body.length + ':' + h;
};

const failure = err => ({ ok: false, code: String(err?.code || 'failed') });

/* Signs in. Says what is already on Google, and links nothing yet. */
export async function connectCloud(plugin = cloudPlugin()) {
  try {
    const r = await plugin.connect();
    return { ok: true, email: r.email || '', found: r.found === true, version: r.version || '', data: r.data || '' };
  } catch (err) {
    return failure(err);
  }
}

export async function loadCloud(plugin = cloudPlugin()) {
  try {
    const r = await plugin.load();
    return { ok: true, found: r.found === true, version: r.version || '', data: r.data || '' };
  } catch (err) {
    return failure(err);
  }
}

export function linkProfile(state, { email, version, text, now = Date.now() }) {
  const link = { profileId: state.profiles.activeId, email: email || '', version: version || '', savedAt: version ? now : 0, print: text ? fingerprint(text) : '', size: progressSize(state), problem: '' };
  writeLink(link);
  return link;
}

let saving = null;
/* Saves the linked profile. Without `force` it stops, and says why, instead of replacing
 * a backup made on another phone ('conflict') or a fuller one with an emptier one ('smaller'). */
export function saveCloud(state, text, { force = false, interactive = false, plugin = cloudPlugin(), now = Date.now() } = {}) {
  if (saving) return saving.then(() => saveCloud(state, text, { force, interactive, plugin, now }));
  const link = linkFor(state);
  if (!link || !plugin?.save) return Promise.resolve({ ok: false, code: 'not_linked' });
  const print = fingerprint(text), size = progressSize(state);
  if (!force && !interactive && !link.problem && link.version && print === link.print) return Promise.resolve({ ok: true, unchanged: true });
  const stop = code => {
    const current = readLink();
    if (current?.profileId === link.profileId) writeLink({ ...current, problem: code });
    return { ok: false, code };
  };
  if (!force && size < link.size) return Promise.resolve(stop('smaller'));
  saving = plugin.save({ data: text, version: link.version, force, interactive }).then(r => {
    if (r.conflict) return stop('conflict');
    const current = readLink();
    if (current?.profileId === link.profileId) writeLink({ ...current, version: r.version || '', savedAt: now, print, size, problem: '' });
    return { ok: true };
  }, err => {
    const f = failure(err);
    return f.code === 'offline' ? f : stop(f.code);
  }).finally(() => { saving = null; });
  return saving;
}

export async function unlinkCloud({ erase = false, plugin = cloudPlugin() } = {}) {
  try {
    if (erase) await plugin.erase();
    else await plugin.disconnect();
  } catch (err) {
    // Disconnecting must always work on this phone; deleting must not claim success when it failed.
    if (erase) return failure(err);
  }
  writeLink(null);
  return { ok: true };
}

/* What to tell the learner for each code. */
export const cloudMessages = {
  cancelled: 'Google sign-in was cancelled.',
  offline: 'Connect to the internet and try again.',
  permission: 'Tick the Google Drive permission so the backup can be saved.',
  signin_needed: 'Sign in with Google again.',
  not_set_up: 'Google backup is not ready in this version of the app.',
  unavailable: 'Google Play services is not available on this phone.',
  busy: 'Google sign-in is already open.',
  refused: 'Google Drive refused the backup. Your storage may be full.',
  conflict: 'Another phone saved newer progress.',
  smaller: 'This phone has less progress than your backup.',
  failed: 'Google backup did not work. Try again later.'
};
export const cloudMessage = code => cloudMessages[code] || cloudMessages.failed;
