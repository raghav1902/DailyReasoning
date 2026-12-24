/* Optional server-backed Account & Subscription client.
 * Keeps offline lessons, quizzes, and free packs 100% functional when no API server URL is set.
 * NEVER grants premium entitlements locally without server verification. */
const TOKEN_KEY = 'dailyreasoning.auth.token';

export function getAuthBaseUrl() {
  if (typeof window !== 'undefined' && typeof window.DAILY_REASONING_API_URL === 'string') {
    return window.DAILY_REASONING_API_URL.replace(/\/+$/, '');
  }
  return '';
}

export function getStoredToken() {
  try { return localStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; }
}

function setStoredToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch { /* ignore storage quota errors */ }
}

async function api(path, { method = 'GET', body = null, auth = false } = {}) {
  const base = getAuthBaseUrl();
  if (!base) return { ok: false, status: 0, error: 'server_not_configured' };
  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const token = getStoredToken();
    if (!token) return { ok: false, status: 401, error: 'unauthorized' };
    headers.Authorization = `Bearer ${token}`;
  }
  try {
    const res = await fetch(`${base}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, ...data };
  } catch {
    return { ok: false, status: 0, error: 'offline' };
  }
}

export async function signUp({ name, email, password }) {
  const r = await api('/api/auth/signup', { method: 'POST', body: { name, email, password } });
  if (r.ok && r.token) setStoredToken(r.token);
  return r;
}

export async function logIn({ email, password }) {
  const r = await api('/api/auth/login', { method: 'POST', body: { email, password } });
  if (r.ok && r.token) setStoredToken(r.token);
  return r;
}

export async function logOut() {
  await api('/api/auth/logout', { method: 'POST', auth: true });
  setStoredToken('');
  return { ok: true };
}

export async function requestPasswordReset(email) {
  return api('/api/auth/password-reset/request', { method: 'POST', body: { email } });
}

export async function confirmPasswordReset({ token, newPassword }) {
  return api('/api/auth/password-reset/confirm', { method: 'POST', body: { token, newPassword } });
}

export async function loginWithGoogle(idToken) {
  const r = await api('/api/auth/google', { method: 'POST', body: { idToken } });
  if (r.ok && r.token) setStoredToken(r.token);
  return r;
}

export async function fetchCurrentUser() {
  return api('/api/auth/me', { auth: true });
}

export async function fetchPlans() {
  return api('/api/subscription/plans');
}

export async function startCheckout(planId) {
  return api('/api/subscription/checkout', { method: 'POST', body: { planId }, auth: true });
}

export async function checkPremiumEntitlement(feature) {
  const r = await api(`/api/entitlements/check?feature=${encodeURIComponent(feature)}`, { auth: true });
  // Fail closed: only return allowed:true when server explicitly confirms it.
  return r.ok && r.allowed === true ? { allowed: true, subscription: r.subscription } : { allowed: false, error: r.error || 'locked' };
}
