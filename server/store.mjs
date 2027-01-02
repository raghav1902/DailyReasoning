import fs from 'node:fs';
import path from 'node:path';

const defaultState = () => ({
  users: [],           // { id, email, name, passwordHash, salt, provider, googleSub, createdAt }
  revokedJtis: [],     // [{ jti, exp }]
  resetTokens: [],     // [{ userId, tokenHash, expiresAt, used }]
  subscriptions: {},   // userId -> { planId, active, status, source, orderId, paymentId, activatedAt, expiresAt }
  processedEvents: []  // idempotency keys for webhooks
});
const MAX_EVENTS = 20_000, COPY_EVERY = 60 * 60 * 1000;
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

/* The accounts, kept in memory and written to one file.
 * Reading the file for every request made each one slower with every new user, and a damaged file used to read as
 * "no users", so the next sign-up saved an empty list over everybody. Now a damaged file stops the server, or the last
 * good copy beside it is used.
 * One process only: two servers on the same file would overwrite each other. */
export function createStore(filePath) {
  const resolved = path.resolve(filePath), copy = resolved + '.bak';
  fs.mkdirSync(path.dirname(resolved), { recursive: true });

  const parse = file => {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!data || typeof data !== 'object' || !Array.isArray(data.users)) throw new Error('not an account file');
    return { ...defaultState(), ...data };
  };
  function load() {
    // No file but a copy means the file was lost, not that this is the first start.
    if (!fs.existsSync(resolved)) return fs.existsSync(copy) ? parse(copy) : defaultState();
    try { return parse(resolved); } catch (error) {
      if (!fs.existsSync(copy)) throw new Error(`${resolved} is damaged and has no copy beside it. Repair it or put a backup in its place. (${error.message})`);
      const data = parse(copy), kept = `${resolved}.damaged-${Date.now()}`;
      fs.renameSync(resolved, kept);
      console.error(`[auth-server] ${resolved} was damaged. Using the last good copy. The damaged file is now ${kept}`);
      return data;
    }
  }

  const data = load(), byId = new Map(), byEmail = new Map();
  let indexed = 0, copiedAt = 0, writing = null, queued = null;
  const index = () => { for (; indexed < data.users.length; indexed++) { const u = data.users[indexed]; byId.set(u.id, u); byEmail.set(u.email, u); } };
  index();

  async function write() {
    const tmp = `${resolved}.${process.pid}.tmp`, file = await fs.promises.open(tmp, 'w');
    try { await file.writeFile(JSON.stringify(data), 'utf8'); await file.sync(); } finally { await file.close(); }
    if (Date.now() - copiedAt > COPY_EVERY && fs.existsSync(resolved)) { await fs.promises.copyFile(resolved, copy); copiedAt = Date.now(); }
    // On Windows a virus scanner can hold the file for a moment.
    for (let tries = 0; ; tries++) {
      try { await fs.promises.rename(tmp, resolved); return; } catch (error) { if (tries >= 5) throw error; await wait(30 * (tries + 1)); }
    }
  }
  /* Resolves when everything changed up to now is on the disk. Changes that arrive during a write share the next one. */
  function save() {
    if (queued) return queued;
    const next = (writing || Promise.resolve()).catch(() => {}).then(() => {
      queued = null;
      writing = write();
      return writing;
    });
    queued = next;
    return next;
  }

  return {
    /* The live data. Change it only inside update(). */
    read: () => data,
    userById: id => byId.get(id),
    userByEmail: email => byEmail.get(email),
    async update(fn) {
      const result = fn(data);
      index();
      const now = Date.now();
      data.revokedJtis = data.revokedJtis.filter(r => r.exp > now);
      data.resetTokens = data.resetTokens.filter(t => !t.used && t.expiresAt > now);
      if (data.processedEvents.length > MAX_EVENTS) data.processedEvents.splice(0, data.processedEvents.length - MAX_EVENTS);
      await save();
      return result;
    },
    flush: () => queued || writing || Promise.resolve()
  };
}
