import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createAuthServer } from './index.mjs';
import { createStore } from './store.mjs';

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dr-auth-test-'));
const dataFile = path.join(tmpDir, 'store.json');
let capturedResetToken = '';

const webhookSecret = 'test_rzp_webhook_secret_123';
const { server } = createAuthServer({
  silent: true,
  SESSION_SECRET: 'test_session_secret_value_abc_xyz',
  DATA_FILE: dataFile,
  RAZORPAY_WEBHOOK_SECRET: webhookSecret,
  onPasswordResetToken: ({ rawToken }) => { capturedResetToken = rawToken; }
});

await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const base = `http://127.0.0.1:${port}`;

async function req(method, urlPath, body, headers = {}) {
  const res = await fetch(base + urlPath, {
    method,
    headers: { 'Content-Type': 'application/json', ...headers },
    body: body !== undefined ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined
  });
  return { status: res.status, data: await res.json().catch(() => ({})) };
}

try {
  // 1. Health & fail-closed provider flags
  const health = await req('GET', '/api/health');
  assert.equal(health.status, 200);
  assert.equal(health.data.providers.googleConfigured, false);
  assert.equal(health.data.providers.razorpayConfigured, false);

  // 2. Signup + duplicate rejection
  const signup = await req('POST', '/api/auth/signup', { name: 'Asha', email: 'asha@example.com', password: 'password123' });
  assert.equal(signup.status, 201);
  assert.equal(signup.data.user.subscription.active, false);
  const dup = await req('POST', '/api/auth/signup', { name: 'Asha', email: 'asha@example.com', password: 'password123' });
  assert.equal(dup.status, 409);

  // 3. Login + wrong password rejection
  const badLogin = await req('POST', '/api/auth/login', { email: 'asha@example.com', password: 'wrongpassword' });
  assert.equal(badLogin.status, 401);
  const login = await req('POST', '/api/auth/login', { email: 'asha@example.com', password: 'password123' });
  assert.equal(login.status, 200);
  const token = login.data.token;
  const userId = login.data.user.id;

  // 4. Google login fails closed when GOOGLE_CLIENT_ID is absent
  const google = await req('POST', '/api/auth/google', { idToken: 'fake-token' });
  assert.equal(google.status, 503);
  assert.equal(google.data.error, 'google_not_configured');

  // 5. Checkout fails closed when payment keys are absent (NO fake payment unlock!)
  const checkout = await req('POST', '/api/subscription/checkout', { planId: 'pro_monthly' }, { Authorization: `Bearer ${token}` });
  assert.equal(checkout.status, 503);
  assert.equal(checkout.data.error, 'payment_not_configured');

  // 6. Server-side premium locking: free sample allowed, premium pack locked (403)
  const freePack = await req('GET', '/api/content/premium-pack/tcs-nqt-sample');
  assert.equal(freePack.status, 200);
  const lockedPack = await req('GET', '/api/content/premium-pack/tcs-nqt-mock-1', undefined, { Authorization: `Bearer ${token}` });
  assert.equal(lockedPack.status, 403);
  const lockedFeat = await req('GET', '/api/entitlements/check?feature=all_mocks', undefined, { Authorization: `Bearer ${token}` });
  assert.equal(lockedFeat.status, 200);
  assert.equal(lockedFeat.data.allowed, false);

  // 7. Forged Razorpay webhook rejected (401)
  const payload = JSON.stringify({
    event: 'payment.captured',
    payload: { payment: { entity: { id: 'pay_001', order_id: 'ord_001', notes: { userId, planId: 'pro_monthly' } } } }
  });
  const forged = await req('POST', '/api/subscription/webhook/razorpay', payload, { 'X-Razorpay-Signature': 'deadbeef' });
  assert.equal(forged.status, 401);

  // Still locked after forged webhook!
  const stillLocked = await req('GET', '/api/content/premium-pack/tcs-nqt-mock-1', undefined, { Authorization: `Bearer ${token}` });
  assert.equal(stillLocked.status, 403);

  // 8. Valid HMAC-signed webhook activates subscription server-side
  const validSig = crypto.createHmac('sha256', webhookSecret).update(payload).digest('hex');
  const webhook = await req('POST', '/api/subscription/webhook/razorpay', payload, { 'X-Razorpay-Signature': validSig });
  assert.equal(webhook.status, 200);

  // Now server unlocks premium pack & entitlement!
  const unlockedPack = await req('GET', '/api/content/premium-pack/tcs-nqt-mock-1', undefined, { Authorization: `Bearer ${token}` });
  assert.equal(unlockedPack.status, 200);
  assert.equal(unlockedPack.data.unlocked, true);
  const unlockedFeat = await req('GET', '/api/entitlements/check?feature=all_mocks', undefined, { Authorization: `Bearer ${token}` });
  assert.equal(unlockedFeat.data.allowed, true);
  assert.equal(unlockedFeat.data.subscription.planId, 'pro_monthly');

  // 9. Password reset flow (token never leaked in HTTP response)
  const resetReq = await req('POST', '/api/auth/password-reset/request', { email: 'asha@example.com' });
  assert.equal(resetReq.status, 200);
  assert.equal(resetReq.data.token, undefined);
  assert.ok(capturedResetToken.length > 20);
  const resetConfirm = await req('POST', '/api/auth/password-reset/confirm', { token: capturedResetToken, newPassword: 'newpassword456' });
  assert.equal(resetConfirm.status, 200);
  // Pre-reset session must now be invalidated!
  const staleSession = await req('GET', '/api/auth/me', undefined, { Authorization: `Bearer ${token}` });
  assert.equal(staleSession.status, 401);
  assert.equal(staleSession.data.error, 'session_invalidated');
  const oldPw = await req('POST', '/api/auth/login', { email: 'asha@example.com', password: 'password123' });
  assert.equal(oldPw.status, 401);
  const newPw = await req('POST', '/api/auth/login', { email: 'asha@example.com', password: 'newpassword456' });
  assert.equal(newPw.status, 200);

  // 10. Logout revokes token server-side
  const logout = await req('POST', '/api/auth/logout', {}, { Authorization: `Bearer ${newPw.data.token}` });
  assert.equal(logout.status, 200);
  const afterLogout = await req('GET', '/api/auth/me', undefined, { Authorization: `Bearer ${newPw.data.token}` });
  assert.equal(afterLogout.status, 401);

  console.log('ALL auth & subscription server security checks passed (10/10).');
} finally {
  server.close();
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

/* What keeps the server up and the accounts safe when many people use it at once. Each block starts its own server on its own file. */
async function withServer(overrides, run) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dr-auth-test-')), file = path.join(dir, 'store.json');
  const made = createAuthServer({ silent: true, SESSION_SECRET: 'test_session_secret_value_abc_xyz', DATA_FILE: file, ...overrides });
  await new Promise(resolve => made.server.listen(0, '127.0.0.1', resolve));
  const url = `http://127.0.0.1:${made.server.address().port}`;
  const call = async (method, at, body, headers = {}) => {
    const res = await fetch(url + at, { method, headers: { 'Content-Type': 'application/json', ...headers }, body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body) });
    return { status: res.status, data: await res.json().catch(() => ({})) };
  };
  try { await run({ call, file, url, store: made.store }); } finally {
    made.server.closeAllConnections();
    await new Promise(resolve => made.server.close(resolve));
    await made.store.flush?.();
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
const person = n => ({ name: 'U' + n, email: `u${n}@example.com`, password: 'password123' });

// 11. A request that makes no sense gets an answer, and the server stays up.
await withServer({}, async ({ call }) => {
  assert.equal((await call('GET', '//')).status, 400);
  for (const body of ['{broken', 'null', '[]', '"text"', '5']) assert.equal((await call('POST', '/api/auth/login', body)).status, 400, 'body ' + body);
  assert.equal((await call('POST', '/api/auth/login', JSON.stringify({ email: 'a@b.co', password: 'x'.repeat(1_100_000) }))).status, 413);
  assert.equal((await call('GET', '/api/health')).status, 200);
});

// 12. Many people at once: nobody is lost, and a quick request does not wait for everyone's password.
await withServer({}, async ({ call, file }) => {
  const started = performance.now();
  const joining = Promise.all(Array.from({ length: 60 }, (_, n) => call('POST', '/api/auth/signup', person(n))));
  await new Promise(r => setTimeout(r, 30));
  const asked = performance.now();
  assert.equal((await call('GET', '/api/health')).status, 200);
  const waited = performance.now() - asked, joined = await joining, all = performance.now() - started;
  assert.ok(joined.every(r => r.status === 201), 'every sign-up is answered');
  assert.ok(waited < all / 3, `health waited ${Math.round(waited)} of ${Math.round(all)} ms`);
  assert.equal(JSON.parse(fs.readFileSync(file, 'utf8')).users.length, 60, 'every answered sign-up is on the disk');
  const twins = await Promise.all(Array.from({ length: 8 }, () => call('POST', '/api/auth/signup', { ...person('same'), email: 'same@example.com' })));
  assert.deepEqual(twins.map(r => r.status).sort(), [201, 409, 409, 409, 409, 409, 409, 409], 'one email, one account');
});

// 13. A damaged data file never turns into an empty one.
{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dr-auth-test-')), file = path.join(dir, 'store.json');
  const good = JSON.stringify({ users: [{ id: '1', email: 'kept@example.com', name: 'K' }] });
  fs.writeFileSync(file, good.slice(0, 40));
  assert.throws(() => createStore(file), /store\.json/, 'without a copy it must stop, not start empty');
  assert.equal(fs.readFileSync(file, 'utf8'), good.slice(0, 40), 'the damaged file is left for repair');
  fs.writeFileSync(file + '.bak', good);
  const store = createStore(file);
  assert.equal(store.read().users[0].email, 'kept@example.com', 'the last good copy is used');
  assert.ok(fs.readdirSync(dir).some(f => f.includes('.damaged-')), 'the damaged file is kept too');
  await store.update(data => { data.users.push({ id: '2', email: 'new@example.com', name: 'N' }); });
  assert.equal(createStore(file).read().users.length, 2);
  fs.rmSync(dir, { recursive: true, force: true });
}

// 14. Guessing a password stops after ten tries, for that email from that address only.
await withServer({}, async ({ call }) => {
  await call('POST', '/api/auth/signup', person(1)); await call('POST', '/api/auth/signup', person(2));
  const wrong = () => call('POST', '/api/auth/login', { ...person(1), password: 'wrongpassword' });
  for (let i = 0; i < 10; i++) assert.equal((await wrong()).status, 401);
  assert.equal((await wrong()).status, 429);
  assert.equal((await call('POST', '/api/auth/login', person(2))).status, 200, 'other people can still log in');
});

// 15. Google sign-in with an email somebody else signed up with first: the owner of the email gets in, the other one is out.
await withServer({
  GOOGLE_CLIENT_ID: 'client-1',
  fetch: async () => new Response(JSON.stringify({ aud: 'client-1', email: 'u1@example.com', email_verified: 'true', sub: 'g-1', name: 'Real owner' }))
}, async ({ call }) => {
  const stranger = await call('POST', '/api/auth/signup', person(1));
  const owner = await call('POST', '/api/auth/google', { idToken: 'token' });
  assert.equal(owner.status, 200);
  assert.equal((await call('GET', '/api/auth/me', undefined, { Authorization: `Bearer ${owner.data.token}` })).status, 200);
  assert.equal((await call('GET', '/api/auth/me', undefined, { Authorization: `Bearer ${stranger.data.token}` })).status, 401);
  assert.equal((await call('POST', '/api/auth/login', person(1))).status, 401);
});

// 16. Google not answering is an error for that learner, not a request that hangs.
await withServer({ GOOGLE_CLIENT_ID: 'client-1', fetch: async () => { throw new Error('no route'); } }, async ({ call }) => {
  assert.equal((await call('POST', '/api/auth/google', { idToken: 'token' })).status, 502);
});

console.log('Server under load, bad requests and a damaged data file passed (6/6).');
