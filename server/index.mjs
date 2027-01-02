import http from 'node:http';
import crypto from 'node:crypto';
import path from 'node:path';
import { promisify } from 'node:util';
import { createStore } from './store.mjs';

export const SUBSCRIPTION_PLANS = [
  {
    id: 'free',
    name: 'Free',
    priceInr: 0,
    interval: 'forever',
    features: ['All lessons & formulas', 'Daily challenge', 'TCS NQT free sample & Mock 1', '1 free hint/day']
  },
  {
    id: 'pro_monthly',
    name: 'Pro Monthly',
    priceInr: 99,
    interval: 'month',
    features: ['All official-pattern full mocks', 'All company mocks & solutions', '5 hints/day', 'Full mistake analytics']
  },
  {
    id: 'pro_yearly',
    name: 'Pro Yearly',
    priceInr: 599,
    interval: 'year',
    features: ['Everything in Pro Monthly', 'Save ~50% vs monthly', 'Priority exam pattern updates']
  },
  {
    id: 'exam_pack_lifetime',
    name: 'Exam Pack (One-Time)',
    priceInr: 99,
    interval: 'lifetime',
    features: ['Lifetime access to current Exam Pack mocks', '5 hints/day']
  }
];

const PREMIUM_FEATURES = new Set(['all_mocks', 'company_mocks', 'full_solutions', 'extra_hints', 'advanced_analytics']);
const FREE_PACK_IDS = new Set(['tcs-nqt-sample']);

// Hashing a password is slow on purpose. Done in the background, so the other learners do not wait for it.
const scrypt = promisify(crypto.scrypt);
async function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const derived = await scrypt(password, salt, 64);
  return { salt, hash: derived.toString('hex') };
}

async function verifyPassword(password, salt, expectedHash) {
  const derived = await scrypt(password, salt, 64);
  const expected = Buffer.from(expectedHash, 'hex');
  return derived.length === expected.length && crypto.timingSafeEqual(derived, expected);
}

const b64url = buf => Buffer.from(buf).toString('base64url');

function signToken(payload, secret) {
  const header = b64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = b64url(JSON.stringify(payload));
  const sig = crypto.createHmac('sha256', secret).update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${sig}`;
}

function verifyToken(token, secret) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, body, sig] = parts;
  const expected = crypto.createHmac('sha256', secret).update(`${header}.${body}`).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!payload.exp || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

function safeEqualHex(a, b) {
  const ba = Buffer.from(String(a || ''), 'utf8');
  const bb = Buffer.from(String(b || ''), 'utf8');
  return ba.length === bb.length && crypto.timingSafeEqual(ba, bb);
}

/* A mistake in the request, answered with its own status. Anything else that is thrown is our fault, and a 500. */
class RequestError extends Error {
  constructor(status, error, message) { super(error); this.status = status; this.body = { error, ...(message ? { message } : {}) }; }
}

function readRawBody(req, maxBytes = 1_000_000) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', chunk => {
      total += chunk.length;
      // The rest is read and dropped, so that the answer can still be sent.
      if (total > maxBytes) { chunks.length = 0; reject(new RequestError(413, 'payload_too_large')); } else chunks.push(chunk);
      if (total > maxBytes * 10) req.destroy();
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function readJson(req) {
  const raw = await readRawBody(req);
  let body;
  try { body = JSON.parse(raw || '{}'); } catch { throw new RequestError(400, 'bad_json'); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new RequestError(400, 'bad_json');
  return body;
}

/* Counts tries for each key and says when there were too many. In memory: a restart forgives everyone. */
export function createLimiter(windowMs) {
  const tries = new Map();
  const live = key => { const t = tries.get(key); return t && t.until > Date.now() ? t : null; };
  return {
    full: (key, max) => (live(key)?.count || 0) >= max,
    add(key) {
      if (tries.size > 50_000) for (const [k, t] of tries) if (t.until <= Date.now()) tries.delete(k);
      const t = live(key);
      if (t) t.count++; else tries.set(key, { count: 1, until: Date.now() + windowMs });
    },
    clear: key => tries.delete(key)
  };
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function getSubscriptionStatus(storeData, userId) {
  const sub = storeData.subscriptions?.[userId];
  if (!sub || !sub.active) return { planId: 'free', active: false, status: 'free', expiresAt: null, source: null };
  if (sub.expiresAt && sub.expiresAt < Date.now()) {
    return { planId: 'free', active: false, status: 'expired', expiresAt: sub.expiresAt, source: sub.source };
  }
  return {
    planId: sub.planId,
    active: true,
    status: 'active',
    expiresAt: sub.expiresAt || null,
    source: sub.source || 'verified_payment'
  };
}

function publicUser(user, storeData) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    provider: user.provider,
    createdAt: user.createdAt,
    subscription: getSubscriptionStatus(storeData, user.id)
  };
}

export function createAuthServer(configOverrides = {}) {
  const env = { ...process.env, ...configOverrides };
  const secret = env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
  if (!env.SESSION_SECRET && !configOverrides.silent) {
    console.warn('[auth-server] SESSION_SECRET not set; using ephemeral secret (sessions reset on restart). Set SESSION_SECRET in .env.');
  }
  const store = createStore(env.DATA_FILE || path.resolve('server/data/store.json'));
  const origin = env.APP_ORIGIN || '*';
  const sessionTtlMs = 7 * 24 * 60 * 60 * 1000;
  const resetTtlMs = 30 * 60 * 1000;

  const ask = configOverrides.fetch || fetch;
  const outside = (url, options = {}) => ask(url, { ...options, signal: AbortSignal.timeout(8000) })
    .catch(() => { throw new RequestError(502, 'provider_unreachable', 'This is not answering now. Try again in a minute.'); });

  // Many phones in India share one address, so the limit for an address is wide and the one for an email is narrow.
  const limiter = createLimiter(15 * 60 * 1000), MAX_WRONG = 10, MAX_WRONG_ANYWHERE = 100, MAX_FROM_ADDRESS = 600, MAX_RESETS = 5;
  const addressOf = req => (env.TRUST_PROXY === '1' && String(req.headers['x-forwarded-for'] || '').split(',').at(-1).trim()) || req.socket.remoteAddress || '';
  const tooMany = () => new RequestError(429, 'too_many_tries', 'Too many tries. Wait 15 minutes, then try again.');
  function countAddress(req) {
    const key = 'from:' + addressOf(req);
    if (limiter.full(key, MAX_FROM_ADDRESS)) throw tooMany();
    limiter.add(key);
  }

  const providers = {
    googleConfigured: Boolean(env.GOOGLE_CLIENT_ID),
    razorpayConfigured: Boolean(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET),
    razorpayWebhookConfigured: Boolean(env.RAZORPAY_WEBHOOK_SECRET),
    stripeConfigured: Boolean(env.STRIPE_SECRET_KEY),
    stripeWebhookConfigured: Boolean(env.STRIPE_WEBHOOK_SECRET),
    smtpConfigured: Boolean(env.SMTP_HOST && env.SMTP_FROM)
  };

  function send(res, status, data) {
    if (res.headersSent || res.destroyed) return;
    res.writeHead(status, {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Razorpay-Signature, Stripe-Signature',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store'
    });
    res.end(JSON.stringify(data));
  }

  function requireAuth(req, res) {
    const auth = req.headers.authorization || '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
    const payload = verifyToken(token, secret);
    if (!payload) {
      send(res, 401, { error: 'unauthorized', message: 'Please log in.' });
      return null;
    }
    const data = store.read();
    if (data.revokedJtis.some(r => r.jti === payload.jti)) {
      send(res, 401, { error: 'token_revoked', message: 'Session has been logged out.' });
      return null;
    }
    const user = store.userById(payload.sub);
    if (!user) {
      send(res, 401, { error: 'user_not_found', message: 'Account not found.' });
      return null;
    }
    if (user.passwordChangedAt && (payload.iat || 0) < user.passwordChangedAt) {
      send(res, 401, { error: 'session_invalidated', message: 'Password was changed. Please log in again.' });
      return null;
    }
    return { user, payload, data };
  }

  function issueSession(user) {
    const jti = crypto.randomUUID();
    const iat = Date.now();
    const exp = iat + sessionTtlMs;
    return {
      token: signToken({ sub: user.id, jti, iat, exp }, secret),
      expiresAt: exp
    };
  }

  function activateSubscription(userId, planId, source, orderId, paymentId, eventId) {
    const plan = SUBSCRIPTION_PLANS.find(p => p.id === planId && p.priceInr > 0);
    if (!plan) return false;
    return store.update(data => {
      if (eventId && data.processedEvents.includes(eventId)) return true; // idempotent
      const now = Date.now();
      const durationMs =
        plan.interval === 'month' ? 31 * 86400_000
        : plan.interval === 'year' ? 366 * 86400_000
        : null; // lifetime
      data.subscriptions[userId] = {
        planId: plan.id,
        active: true,
        status: 'active',
        source,
        orderId: orderId || '',
        paymentId: paymentId || '',
        activatedAt: now,
        expiresAt: durationMs ? now + durationMs : null
      };
      if (eventId) data.processedEvents.push(eventId);
      return true;
    });
  }

  const server = http.createServer(async (req, res) => {
    if (req.method === 'OPTIONS') return send(res, 204, {});
    try {
      // A bad address throws, and outside this block that ended the whole server.
      let url;
      try { url = new URL(req.url || '/', 'http://localhost'); } catch { throw new RequestError(400, 'bad_url'); }
      const route = url.pathname;

      if (req.method === 'GET' && route === '/api/health') {
        return send(res, 200, { status: 'ok', providers });
      }

      if (req.method === 'GET' && route === '/api/subscription/plans') {
        return send(res, 200, { plans: SUBSCRIPTION_PLANS, paymentConfigured: providers.razorpayConfigured || providers.stripeConfigured });
      }

      if (req.method === 'POST' && route === '/api/auth/signup') {
        const body = await readJson(req);
        const email = String(body.email || '').trim().toLowerCase();
        const password = String(body.password || '');
        const name = String(body.name || '').trim().slice(0, 48) || email.split('@')[0];
        if (!isValidEmail(email)) return send(res, 400, { error: 'invalid_email', message: 'Enter a valid email address.' });
        if (password.length < 8) return send(res, 400, { error: 'weak_password', message: 'Password must be at least 8 characters.' });
        countAddress(req);

        const { salt, hash } = await hashPassword(password);
        const created = await store.update(data => {
          if (store.userByEmail(email)) return null;
          const user = { id: crypto.randomUUID(), email, name, passwordHash: hash, salt, provider: 'password', createdAt: new Date().toISOString() };
          data.users.push(user);
          return user;
        });
        if (!created) return send(res, 409, { error: 'email_exists', message: 'An account with this email already exists.' });
        const session = issueSession(created);
        return send(res, 201, { ...session, user: publicUser(created, store.read()) });
      }

      if (req.method === 'POST' && route === '/api/auth/login') {
        const body = await readJson(req);
        const email = String(body.email || '').trim().toLowerCase();
        const password = String(body.password || '');
        const here = 'login:' + email + '|' + addressOf(req), anywhere = 'login:' + email;
        if (limiter.full(here, MAX_WRONG) || limiter.full(anywhere, MAX_WRONG_ANYWHERE)) throw tooMany();
        countAddress(req);
        const data = store.read(), found = store.userByEmail(email), user = found?.passwordHash && found.salt ? found : null;
        // Counted before the slow check, so many guesses sent at once are counted too.
        limiter.add(here); limiter.add(anywhere);
        // An unknown email takes as long as a wrong password, so the time does not tell which emails have an account.
        const right = await verifyPassword(password, user?.salt || 'no-account', user?.passwordHash || '00'.repeat(64));
        if (user && right) { limiter.clear(here); limiter.clear(anywhere); }
        if (!user || !right) {
          return send(res, 401, { error: 'invalid_credentials', message: 'Incorrect email or password.' });
        }
        const session = issueSession(user);
        return send(res, 200, { ...session, user: publicUser(user, data) });
      }

      if (req.method === 'POST' && route === '/api/auth/logout') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        await store.update(data => {
          data.revokedJtis.push({ jti: auth.payload.jti, exp: auth.payload.exp });
        });
        return send(res, 200, { ok: true });
      }

      if (req.method === 'GET' && route === '/api/auth/me') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        return send(res, 200, { user: publicUser(auth.user, auth.data) });
      }

      if (req.method === 'POST' && route === '/api/auth/password-reset/request') {
        const body = await readJson(req);
        const email = String(body.email || '').trim().toLowerCase();
        if (!isValidEmail(email)) return send(res, 400, { error: 'invalid_email' });
        if (limiter.full('reset:' + email, MAX_RESETS)) throw tooMany();
        limiter.add('reset:' + email); countAddress(req);
        const rawToken = crypto.randomBytes(24).toString('hex');
        const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
        let matched = false;
        await store.update(data => {
          const user = store.userByEmail(email);
          if (!user) return;
          matched = true;
          data.resetTokens.push({ userId: user.id, tokenHash, expiresAt: Date.now() + resetTtlMs, used: false });
        });
        // Hook for SMTP delivery (never leak reset token in HTTP response!).
        if (matched && typeof env.onPasswordResetToken === 'function') {
          env.onPasswordResetToken({ email, rawToken, expiresInMinutes: 30 });
        }
        return send(res, 200, {
          ok: true,
          emailDeliveryConfigured: providers.smtpConfigured,
          message: 'If an account matches that email, a password reset link has been queued.'
        });
      }

      if (req.method === 'POST' && route === '/api/auth/password-reset/confirm') {
        const body = await readJson(req);
        const rawToken = String(body.token || '');
        const newPassword = String(body.newPassword || '');
        if (newPassword.length < 8) return send(res, 400, { error: 'weak_password', message: 'Password must be at least 8 characters.' });
        countAddress(req);
        const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
        const { salt, hash } = await hashPassword(newPassword);
        const updated = await store.update(data => {
          const rec = data.resetTokens.find(t => !t.used && t.expiresAt > Date.now() && safeEqualHex(t.tokenHash, tokenHash));
          if (!rec) return false;
          const user = store.userById(rec.userId);
          if (!user) return false;
          rec.used = true;
          user.passwordHash = hash;
          user.salt = salt;
          user.provider = 'password';
          user.passwordChangedAt = Date.now();
          return true;
        });
        if (!updated) return send(res, 400, { error: 'invalid_or_expired_token', message: 'Reset token is invalid or expired.' });
        return send(res, 200, { ok: true, message: 'Password updated. Please sign in again.' });
      }

      if (req.method === 'POST' && route === '/api/auth/google') {
        if (!providers.googleConfigured) {
          return send(res, 503, { error: 'google_not_configured', message: 'Google login is not configured yet. Add GOOGLE_CLIENT_ID to .env.' });
        }
        const body = await readJson(req);
        const idToken = String(body.idToken || '');
        if (!idToken) return send(res, 400, { error: 'missing_id_token' });
        countAddress(req);
        const verifyRes = await outside(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`);
        if (!verifyRes.ok) return send(res, 401, { error: 'invalid_google_token' });
        const info = await verifyRes.json();
        if (info.aud !== env.GOOGLE_CLIENT_ID || String(info.email_verified) !== 'true') {
          return send(res, 401, { error: 'google_token_mismatch' });
        }
        const email = String(info.email).toLowerCase();
        const user = await store.update(data => {
          let existing = store.userByEmail(email) || data.users.find(u => u.googleSub === info.sub);
          if (!existing) {
            existing = { id: crypto.randomUUID(), email, name: info.name || email.split('@')[0], provider: 'google', googleSub: info.sub, createdAt: new Date().toISOString() };
            data.users.push(existing);
          } else if (!existing.googleSub) {
            existing.googleSub = info.sub;
            // Nobody proved that this email was theirs when they chose the password. Google has now, so the password and its sessions end here.
            if (existing.passwordHash) { delete existing.passwordHash; delete existing.salt; existing.provider = 'google'; existing.passwordChangedAt = Date.now(); }
          }
          return existing;
        });
        const session = issueSession(user);
        return send(res, 200, { ...session, user: publicUser(user, store.read()) });
      }

      if (req.method === 'POST' && route === '/api/subscription/checkout') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        const body = await readJson(req);
        const plan = SUBSCRIPTION_PLANS.find(p => p.id === body.planId && p.priceInr > 0);
        if (!plan) return send(res, 400, { error: 'invalid_plan' });

        // NEVER unlock premium with a fake payment!
        if (!providers.razorpayConfigured && !providers.stripeConfigured) {
          return send(res, 503, {
            error: 'payment_not_configured',
            message: 'Payment provider keys are not configured yet. Add RAZORPAY_* or STRIPE_* keys to .env. No premium access was unlocked.'
          });
        }
        // Real provider checkout order creation goes here once keys are configured
        if (providers.razorpayConfigured) {
          const authHeader = 'Basic ' + Buffer.from(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`).toString('base64');
          const orderRes = await outside('https://api.razorpay.com/v1/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: authHeader },
            body: JSON.stringify({
              amount: plan.priceInr * 100,
              currency: 'INR',
              receipt: `dr_${Date.now()}`,
              notes: { userId: auth.user.id, planId: plan.id }
            })
          });
          if (!orderRes.ok) return send(res, 502, { error: 'provider_error', message: 'Could not create payment order.' });
          const order = await orderRes.json();
          return send(res, 200, { provider: 'razorpay', keyId: env.RAZORPAY_KEY_ID, orderId: order.id, amount: order.amount, currency: order.currency, planId: plan.id });
        }
        return send(res, 501, { error: 'stripe_checkout_stub', message: 'Configure Stripe Checkout price IDs to enable Stripe redirect.' });
      }

      if (req.method === 'POST' && route === '/api/subscription/webhook/razorpay') {
        if (!providers.razorpayWebhookConfigured) {
          return send(res, 503, { error: 'webhook_secret_missing' });
        }
        const raw = await readRawBody(req);
        const signature = req.headers['x-razorpay-signature'];
        const expected = crypto.createHmac('sha256', env.RAZORPAY_WEBHOOK_SECRET).update(raw).digest('hex');
        if (!safeEqualHex(signature, expected)) {
          return send(res, 401, { error: 'invalid_webhook_signature' });
        }
        let evt;
        try { evt = JSON.parse(raw); } catch { throw new RequestError(400, 'bad_json'); }
        if (evt.event === 'payment.captured' || evt.event === 'order.paid') {
          const entity = evt.payload?.payment?.entity || evt.payload?.order?.entity || {};
          const notes = entity.notes || {};
          if (notes.userId && notes.planId) {
            await activateSubscription(notes.userId, notes.planId, 'razorpay', entity.order_id, entity.id, evt.event + ':' + entity.id);
          }
        }
        return send(res, 200, { ok: true });
      }

      if (req.method === 'POST' && route === '/api/subscription/webhook/stripe') {
        if (!providers.stripeWebhookConfigured) {
          return send(res, 503, { error: 'webhook_secret_missing' });
        }
        const raw = await readRawBody(req);
        const header = String(req.headers['stripe-signature'] || '');
        const parts = Object.fromEntries(header.split(',').map(kv => kv.split('=')));
        if (!parts.t || !parts.v1) return send(res, 401, { error: 'invalid_webhook_signature' });
        const expected = crypto.createHmac('sha256', env.STRIPE_WEBHOOK_SECRET).update(`${parts.t}.${raw}`).digest('hex');
        if (!safeEqualHex(parts.v1, expected)) return send(res, 401, { error: 'invalid_webhook_signature' });
        let evt;
        try { evt = JSON.parse(raw); } catch { throw new RequestError(400, 'bad_json'); }
        if (evt.type === 'checkout.session.completed') {
          const session = evt.data?.object || {};
          if (session.metadata?.userId && session.metadata?.planId && session.payment_status === 'paid') {
            await activateSubscription(session.metadata.userId, session.metadata.planId, 'stripe', session.id, session.payment_intent, evt.id);
          }
        }
        return send(res, 200, { ok: true });
      }

      if (req.method === 'GET' && route === '/api/entitlements/check') {
        const auth = requireAuth(req, res);
        if (!auth) return;
        const feature = url.searchParams.get('feature') || '';
        const sub = getSubscriptionStatus(auth.data, auth.user.id);
        const allowed = !PREMIUM_FEATURES.has(feature) || sub.active;
        return send(res, 200, { feature, allowed, subscription: sub });
      }

      if (req.method === 'GET' && route.startsWith('/api/content/premium-pack/')) {
        const packId = route.slice('/api/content/premium-pack/'.length);
        if (FREE_PACK_IDS.has(packId)) {
          return send(res, 200, { packId, access: 'free_sample', unlocked: true });
        }
        const auth = requireAuth(req, res);
        if (!auth) return;
        const sub = getSubscriptionStatus(auth.data, auth.user.id);
        if (!sub.active) {
          return send(res, 403, { error: 'subscription_required', packId, unlocked: false, subscription: sub });
        }
        return send(res, 200, { packId, access: 'premium', unlocked: true, subscription: sub });
      }

      return send(res, 404, { error: 'not_found' });
    } catch (err) {
      if (err instanceof RequestError) return send(res, err.status, err.body);
      if (req.destroyed && !req.complete) return; // They hung up.
      console.error('[auth-server]', err);
      return send(res, 500, { error: 'internal_error' });
    }
  });
  server.requestTimeout = 30_000; // A phone that stops sending does not hold its place for five minutes.

  return { server, store };
}

// Run directly: node server/index.mjs
if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('server\\index.mjs') || process.argv[1]?.endsWith('server/index.mjs')) {
  if (process.env.NODE_ENV === 'production' && !process.env.SESSION_SECRET) {
    console.error('[auth-server] SESSION_SECRET is not set. Without it every restart logs everybody out. Set it in .env.');
    process.exit(1);
  }
  const port = Number(process.env.PORT || 8787);
  const { server, store } = createAuthServer();
  // A new version or a restart lets the requests that are running finish, and saves.
  for (const signal of ['SIGTERM', 'SIGINT']) process.once(signal, () => {
    server.close(() => store.flush().finally(() => process.exit(0)));
    setTimeout(() => process.exit(0), 10_000).unref();
  });
  server.listen(port, () => {
    console.log(`DailyReasoning auth/subscription server listening on http://localhost:${port}`);
  });
}
