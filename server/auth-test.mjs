import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createAuthServer } from './index.mjs';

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
