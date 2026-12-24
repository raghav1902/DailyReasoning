import fs from 'node:fs';
import path from 'node:path';

const defaultState = () => ({
  users: [],           // { id, email, name, passwordHash, salt, provider, googleSub, createdAt }
  revokedJtis: [],     // [{ jti, exp }]
  resetTokens: [],     // [{ userId, tokenHash, expiresAt, used }]
  subscriptions: {},   // userId -> { planId, active, status, source, orderId, paymentId, activatedAt, expiresAt }
  processedEvents: []  // idempotency keys for webhooks
});

export function createStore(filePath) {
  const resolved = path.resolve(filePath);
  fs.mkdirSync(path.dirname(resolved), { recursive: true });

  function read() {
    try {
      if (!fs.existsSync(resolved)) return defaultState();
      const parsed = JSON.parse(fs.readFileSync(resolved, 'utf8'));
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  function write(data) {
    const tmp = `${resolved}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(tmp, resolved);
  }

  return {
    read,
    update(fn) {
      const data = read();
      const result = fn(data);
      // Prune expired revocations & reset tokens lazily
      const now = Date.now();
      data.revokedJtis = data.revokedJtis.filter(r => r.exp > now);
      data.resetTokens = data.resetTokens.filter(t => !t.used && t.expiresAt > now);
      write(data);
      return result;
    }
  };
}
