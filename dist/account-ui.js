/* Account, Google Login & Subscription Plans Preview UI.
 * Works fully offline in Testing/Demo Preview mode without real API or payment keys.
 * NEVER unlocks real premium access with a fake payment — real upgrades require
 * server-verified Razorpay/Stripe webhooks or verified Google Play Billing. */
import { icon } from './ui.js';
import { getAuthBaseUrl } from './auth-client.js';

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const DEMO_PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: '₹0',
    period: 'forever',
    badge: 'Current',
    cta: 'Your current plan',
    disabled: true,
    features: [
      'All 28 chapter lessons & formula sheets',
      'Daily challenge & school class tests',
      'TCS NQT free sample & Mock 1',
      '1 free hint per day'
    ]
  },
  {
    id: 'pro_monthly',
    name: 'Pro Monthly',
    price: '₹99',
    period: '/ month',
    badge: 'Flexible',
    cta: 'Preview checkout · ₹99',
    features: [
      'All 870+ original verified questions',
      'All 40 chapter, subject & official mocks',
      'Full step-by-step solutions & mistake queue',
      '5 hints per day'
    ]
  },
  {
    id: 'pro_yearly',
    name: 'Pro Yearly',
    price: '₹599',
    period: '/ year',
    badge: 'Best value · Save 50%',
    highlight: true,
    cta: 'Preview checkout · ₹599',
    features: [
      'Everything in Pro Monthly',
      'All future exam pattern updates',
      'Priority analytics & weak-topic drills',
      '5 hints per day'
    ]
  },
  {
    id: 'exam_pack_lifetime',
    name: 'Exam Pack (One-Time)',
    price: '₹99',
    period: 'one-time',
    badge: 'Android / Web Pack',
    cta: 'Preview checkout · ₹99',
    features: [
      'Current company & placement mock packs',
      'Full solutions for included packs',
      '5 hints per day'
    ]
  }
];

function statusBanner(liveServer) {
  return liveServer
    ? '<div class="demoBanner live" role="status">' + icon('shield') + '<span><strong>Live Server Connected</strong> — Requests go to <code>' + esc(liveServer) + '</code>.</span></div>'
    : '<div class="demoBanner" role="status">' + icon('shield') + '<span><strong>Demo Preview Mode (No Keys Set)</strong> — Test every login, reset, plan &amp; locked screen here. No money is charged and premium is never falsely unlocked.</span></div>';
}

function renderAuthTab(authMode, demoUser) {
  if (demoUser) {
    return '<section class="settingsGroup"><div class="panel demoUserCard">' +
      '<div class="spread"><div><span class="eyebrow">Demo Preview Session</span><h2>' + esc(demoUser.name) + '</h2><small>' + esc(demoUser.email) + ' · Signed in via ' + esc(demoUser.provider) + '</small></div>' +
      '<span class="demoPlanPill">Free Plan</span></div>' +
      '<p class="muted">This is a local UI preview only (no real server session or payment).</p>' +
      '<div class="actions"><button class="primary" data-act="accountTab:plans">View subscription plans</button>' +
      '<button class="secondary" data-act="demoLogout">Log out (preview)</button></div>' +
    '</div></section>';
  }

  const googleBtn = '<button type="button" class="googleBtn" data-act="demoGoogleLogin">' + icon('google') + '<span>Continue with Google</span></button>';
  const modeSeg = '<div class="seg" role="tablist" aria-label="Authentication mode">' +
    '<button type="button" class="' + (authMode === 'login' ? 'on' : '') + '" data-act="accountAuthMode:login" role="tab" aria-selected="' + (authMode === 'login') + '">Log in</button>' +
    '<button type="button" class="' + (authMode === 'signup' ? 'on' : '') + '" data-act="accountAuthMode:signup" role="tab" aria-selected="' + (authMode === 'signup') + '">Sign up</button>' +
    '<button type="button" class="' + (authMode === 'reset' ? 'on' : '') + '" data-act="accountAuthMode:reset" role="tab" aria-selected="' + (authMode === 'reset') + '">Reset password</button>' +
  '</div>';

  let form = '';
  if (authMode === 'login') {
    form = '<form id="demoAuthForm" class="authForm" novalidate>' +
      '<label class="field">Email address<input id="authEmail" class="appInput" type="email" autocomplete="email" placeholder="you@example.com" required></label>' +
      '<label class="field">Password<input id="authPassword" class="appInput" type="password" autocomplete="current-password" placeholder="At least 8 characters" required></label>' +
      '<button type="submit" class="primary authSubmit" data-act="demoAuthSubmit:login">Log in</button>' +
      '<button type="button" class="subtle compactBtn" data-act="accountAuthMode:reset">Forgot password?</button>' +
    '</form>';
  } else if (authMode === 'signup') {
    form = '<form id="demoAuthForm" class="authForm" novalidate>' +
      '<label class="field">Full name<input id="authName" class="appInput" type="text" autocomplete="name" placeholder="Aarav Sharma" required></label>' +
      '<label class="field">Email address<input id="authEmail" class="appInput" type="email" autocomplete="email" placeholder="you@example.com" required></label>' +
      '<label class="field">Create password<input id="authPassword" class="appInput" type="password" autocomplete="new-password" placeholder="Minimum 8 characters" required></label>' +
      '<button type="submit" class="primary authSubmit" data-act="demoAuthSubmit:signup">Create account</button>' +
    '</form>';
  } else {
    form = '<form id="demoAuthForm" class="authForm" novalidate>' +
      '<p class="muted">Enter your registered email to preview the password reset link flow.</p>' +
      '<label class="field">Email address<input id="authEmail" class="appInput" type="email" autocomplete="email" placeholder="you@example.com" required></label>' +
      '<button type="submit" class="primary authSubmit" data-act="demoAuthSubmit:reset">Send reset link</button>' +
      '<button type="button" class="subtle compactBtn" data-act="accountAuthMode:login">Back to log in</button>' +
    '</form>';
  }

  return '<section class="settingsGroup"><div class="panel authCard">' +
    modeSeg +
    (authMode !== 'reset' ? googleBtn + '<div class="authOr"><span>or with email</span></div>' : '') +
    form +
  '</div></section>';
}

function renderPlansTab() {
  const cards = DEMO_PLANS.map(p =>
    '<article class="planCard' + (p.highlight ? ' planBest' : '') + '">' +
      '<div class="planHead"><span class="eyebrow">' + esc(p.badge) + '</span><h2>' + esc(p.name) + '</h2>' +
      '<p class="planPrice"><strong>' + esc(p.price) + '</strong> <span>' + esc(p.period) + '</span></p></div>' +
      '<ul class="planList">' + p.features.map(f => '<li>' + icon('check') + '<span>' + esc(f) + '</span></li>').join('') + '</ul>' +
      (p.disabled
        ? '<button type="button" class="secondary planBtn" disabled>' + esc(p.cta) + '</button>'
        : '<button type="button" class="' + (p.highlight ? 'primary' : 'secondary') + ' planBtn" data-act="demoCheckout:' + esc(p.id) + '">' + esc(p.cta) + '</button>') +
    '</article>'
  ).join('');

  return '<section class="settingsGroup"><div class="planGrid">' + cards + '</div>' +
    '<p class="fieldHint planFootNote">Light/Dark/System appearance and all 28 chapter lessons stay free forever. Payments are verified server-side via HMAC webhooks (Razorpay/Stripe) or Google Play Billing.</p></section>';
}

function renderLockedTab() {
  return '<section class="settingsGroup"><div class="panel lockPreviewCard">' +
    '<div class="lockHero">' +
      '<span class="lockBadge">' + icon('lock') + ' Premium Mock Preview</span>' +
      '<h2>SSC CGL Tier 1 — Full Mock (75 Q)</h2>' +
      '<p class="muted">This shows exactly what a free user sees after completing the 2-question free preview when paid plans are turned on.</p>' +
    '</div>' +
    '<div class="lockBlurBox" aria-hidden="true">' +
      '<strong>Question 3 of 75 · Quantitative Aptitude</strong>' +
      '<p>Two cyclists leave opposite stations at the same moment… [Locked behind Pro / Exam Pack]</p>' +
    '</div>' +
    '<ul class="planList">' +
      '<li>' + icon('check') + '<span>Unlock all 40 chapter, subject &amp; official mocks</span></li>' +
      '<li>' + icon('check') + '<span>See full step-by-step solutions &amp; speed tricks</span></li>' +
      '<li>' + icon('check') + '<span>5 daily hints + mistake review analytics</span></li>' +
    '</ul>' +
    '<div class="actions">' +
      '<button type="button" class="primary" data-act="accountTab:plans">' + icon('award') + ' See upgrade plans</button>' +
      '<button type="button" class="secondary" data-act="demoCheckout:pro_yearly">Preview checkout</button>' +
    '</div>' +
  '</div></section>';
}

export function renderAccountDemoView({ tab = 'plans', authMode = 'login', demoUser = null }) {
  const liveServer = getAuthBaseUrl();
  const tBtn = (id, label) => '<button type="button" class="' + (tab === id ? 'on' : '') + '" data-act="accountTab:' + id + '" role="tab" aria-selected="' + (tab === id) + '">' + esc(label) + '</button>';

  let body = '';
  if (tab === 'auth') body = renderAuthTab(authMode, demoUser);
  else if (tab === 'locked') body = renderLockedTab();
  else body = renderPlansTab();

  return '<div class="settings settingsPage accountDemoPage">' +
    '<h1 class="pageTitle">Account and plans</h1>' +
    statusBanner(liveServer) +
    '<div class="seg accountTabs" role="tablist" aria-label="Account preview sections">' +
      tBtn('plans', 'Plans') +
      tBtn('auth', 'Login & Google') +
      tBtn('locked', 'Locked screen') +
    '</div>' +
    body +
  '</div>';
}
