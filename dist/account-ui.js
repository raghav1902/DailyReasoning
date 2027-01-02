/* Account and plans. Sign-in and payments are a preview until they are connected, and the page says so in one line.
   Nothing here unlocks anything: a purchase is checked by Google Play, and the free days by plan.js. */
import { avatarFace, esc, icon, textTabs } from './ui.js';
import { appConfig } from './config.js';
import { getAuthBaseUrl } from './auth-client.js';

const { monthly, yearly } = appConfig.proPlans;
export const PLANS = [
  { id: 'monthly', tab: 'Monthly', price: monthly.price, per: 'a month', every: 'every month' },
  { id: 'yearly', tab: 'Yearly', price: yearly.price, per: 'a year', every: 'every year' }
];
export const planById = id => PLANS.find(p => p.id === id) || PLANS[1];
const money = (amount, currency) => new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: amount < 20 ? 2 : 0 }).format(amount);
/* What a plan costs here. Google Play's own price once it is known, and until then the one in config.js. */
const costOf = (plan, prices) => prices[plan.id] || { text: '₹' + plan.price, amount: plan.price, currency: 'INR' };
/* What is saved by paying yearly, or nothing when the two prices cannot be compared. */
function yearlySaving(prices) {
  const [m, y] = PLANS.map(p => costOf(p, prices)), saved = m.amount * 12 - y.amount;
  return m.currency && m.currency === y.currency && m.amount > 0 && y.amount > 0 && saved > 0 ? { month: money(y.amount / 12, y.currency), year: money(saved, y.currency) } : null;
}
/* What each side really gets. A tick, a dash, or the number itself. */
const COMPARE = [
  ['New levels a day', String(appConfig.freeLevelsPerDay), 'No limit'],
  ['Questions a day', String(appConfig.freeQuestionsPerDay), 'No limit'],
  ['40 new each month', 'A month later', 'On the 1st'],
  ['Mock tests', 'First of each exam', 'Every one'],
  ['Hints a day', String(appConfig.freeHints), String(appConfig.examPackHints)],
  ['Lessons and formulas', true, true],
  ['Review and daily puzzle', true, true]
];
const cell = v => v === true ? icon('check') + '<span class="srOnly">Yes</span>' : v === false ? '<i aria-hidden="true"></i><span class="srOnly">No</span>' : esc(v);
const days = n => n + (n === 1 ? ' day' : ' days');
/* Auto pay in one place: how much, how often, and how it stops. */
const payLine = (title, text) => '<div class="autoPay">' + icon('restart') + '<p><strong>' + title + '</strong><small>' + text + '</small></p></div>';

function plansView({ name, since, period, owned, pro, plan: bought, trialLeft = 0, canTry, fit, price = {}, minor, onSale, pending, next, autoPay = '', onHold, preview }) {
  const plan = planById(period), now = PLANS.find(p => p.id === bought), cost = costOf(plan, price), save = yearlySaving(price);
  const note = plan.id === 'yearly' ? save ? 'About ' + save.month + ' a month. You save ' + save.year + ' a year.' : 'One payment for the whole year.' : 'Stop whenever you like.';
  const choose = '<div class="pickGrid" role="group" aria-label="How to pay" style="--n:2">' + PLANS.map(p => '<button class="pickChip' + (p === plan ? ' on' : '') + '" data-act="planPeriod:' + p.id + '" aria-pressed="' + (p === plan) + '">' + p.tab + '</button>').join('') + '</div>';
  const kicker = trialLeft ? 'Your free days: ' + days(trialLeft) + ' left' : 'DailyReasoning Pro';
  const offer = '<div class="proCopy"><small>' + kicker + '</small><h2><span class="proPrice" data-roll="price">' + esc(cost.text) + '</span><span class="proPer"> ' + plan.per + '</span></h2><p>' + note + '</p></div>' + choose
    + (canTry ? '<button class="primary" data-act="startTrial">Try free for ' + days(appConfig.proTrialDays) + '</button><button class="ghost" data-act="planCheckout:' + plan.id + '">Buy now</button>'
      : '<button class="primary" data-act="planCheckout:' + plan.id + '">Get Pro</button>')
    // Google Play asks for the price, how often it is taken, that it renews, and how to stop, next to the button.
    + payLine(cost.currency === 'INR' ? 'Auto pay by UPI or card' : 'Auto pay', esc(cost.text) + ' ' + plan.every + ' through Google Play, until you stop it. Stop any time, and Pro stays for the days you have paid for.')
    + '<p class="proSmall">' + (canTry ? 'The free days need no card and end by themselves. ' : '') + 'The app works without Pro.</p>';
  // A UPI payment can take minutes. Until Google Play has it there is nothing to buy a second time.
  const waiting = '<div class="proCopy"><small>DailyReasoning Pro</small><h2 class="proOn">Your payment is on its way</h2><p>Google Play is waiting for it. Pro starts by itself when it goes through, so there is no need to pay again.</p></div><button class="ghost" data-act="restorePurchases">Check now</button>';
  // The next payment failed. Google Play keeps the plan for some weeks, and it goes on as soon as the payment is fixed.
  const failed = '<div class="proCopy"><small>DailyReasoning Pro</small><h2 class="proOn">Your last payment did not go through</h2><p>Google Play could not take the money for Pro. Fix it there and Pro comes back by itself.</p></div><button class="primary" data-act="managePlan">Fix the payment</button><button class="ghost" data-act="restorePurchases">Check again</button>';
  const offPay = autoPay === 'off', price1 = now ? esc(costOf(now, price).text) + ' ' + now.every : '';
  const active = '<section class="memberPlan" aria-label="Your plan"><h2 class="srOnly">Pro is on</h2>' + memberCard({ name, line: memberLine({ plan: bought, since }) })
    + (next ? '<button class="primary" data-act="' + esc(next.act) + '">' + esc(next.label) + '</button>' : '')
    + (offPay ? payLine('Auto pay is off', 'Pro stays on for the days you have paid for. After that you are on Free.') : payLine(autoPay === 'on' ? 'Auto pay is on' : 'Auto pay', (price1 ? price1 + ' through Google Play, until' : 'Your plan runs until') + ' you stop it' + (price1 ? '.' : ' in Google Play.')))
    + '<button class="' + (offPay && !next ? 'primary' : 'secondary') + '" data-act="managePlan">' + (offPay ? 'Turn auto pay on' : 'Change or stop auto pay') + '</button>'
    + (now?.id === 'monthly' && onSale && save && !preview ? '<div class="planSwitch"><p><strong>Pay yearly and save ' + save.year + '</strong><small>You pay ' + esc(costOf(PLANS[1], price).text) + ' now, and the days left in this month are added to your year.</small></p><button class="subtle" data-act="planCheckout:yearly">Switch</button></div>' : '') + '</section>';
  // Only adults are told whether it is worth paying for.
  const advice = pro || pending || onHold || minor || !fit ? '' : '<section class="proFit' + (fit.worth ? ' worth' : '') + '"><h2 class="homeH2">Is it worth it for you?</h2><p><strong>' + esc(fit.title) + '.</strong> ' + esc(fit.note) + '</p></section>';
  const pack = owned ? '<p class="accNote">' + icon('check') + '<span>Your Exam Pack is active: every mock test and ' + appConfig.examPackHints + ' hints a day, for good.</span></p>' : '';
  return (pro ? active : '<section class="hero s-sun proCard" aria-label="Pro">' + (pending ? waiting : onHold ? failed : offer) + '</section>') + advice
    + '<section><h2 class="homeH2">What you get</h2><table class="planTable"><thead><tr><th scope="col"><span class="srOnly">Part of the app</span></th><th scope="col">Free</th><th scope="col">Pro</th></tr></thead><tbody>'
    + COMPARE.map(([label, free, paid]) => '<tr><th scope="row">' + label + '</th><td>' + cell(free) + '</td><td class="pro">' + cell(paid) + '</td></tr>').join('') + '</tbody></table></section>' + pack
    + (onSale && !pro && !pending && !onHold ? '<p class="restoreRow">Bought it before, or on another phone? <button class="subtle compactBtn" data-act="restorePurchases">Restore purchase</button></p>' : '');
}

const FORMS = {
  login: { title: 'Welcome back', go: 'Sign in', fields: ['email', 'password'], other: ['signup', 'New here?', 'Create an account'] },
  signup: { title: 'Create your account', go: 'Create account', fields: ['name', 'email', 'new'], other: ['login', 'Already have one?', 'Sign in'] },
  reset: { title: 'Reset your password', go: 'Send the link', fields: ['email'], other: ['login', 'Remembered it?', 'Sign in'] }
};
const FIELDS = {
  name: '<label class="field">Name<input id="authName" class="appInput" type="text" autocomplete="name" required></label>',
  email: '<label class="field">Email<input id="authEmail" class="appInput" type="email" autocomplete="email" inputmode="email" required></label>',
  password: '<label class="field">Password<input id="authPassword" class="appInput" type="password" autocomplete="current-password" required></label>',
  new: '<label class="field">Password<input id="authPassword" class="appInput" type="password" autocomplete="new-password" aria-describedby="pwHint" required><small class="fieldHint" id="pwHint">At least 8 characters.</small></label>'
};
function signInView({ authMode, demoUser, player }) {
  if (demoUser) return '<section class="accWho">' + avatarFace({ name: demoUser.name }, 'big') + '<div class="grow"><h2>' + esc(demoUser.name) + '</h2><small>' + esc(demoUser.email) + '</small></div></section>'
    + '<ul class="resNotes"><li>' + icon('save') + '<span><strong>Progress on every device</strong><small>Ready when sign-in opens</small></span></li></ul><button class="secondary" data-act="demoLogout">Sign out</button>';
  const form = FORMS[authMode] || FORMS.login, [mode, ask, label] = form.other;
  return '<section class="signIn"><div class="signHead">' + avatarFace(player, 'big') + '<h2>' + form.title + '</h2><p>Keep your streak, stars and lessons on every device.</p></div>'
    + (authMode === 'reset' ? '' : '<button type="button" class="googleBtn" data-act="demoGoogleLogin">' + icon('google') + '<span>Continue with Google</span></button><p class="authOr"><span>or use your email</span></p>')
    + '<form id="demoAuthForm" class="authForm" novalidate>' + form.fields.map(f => FIELDS[f]).join('') + '<button type="submit" class="primary" data-act="demoAuthSubmit:' + (FORMS[authMode] ? authMode : 'login') + '">' + form.go + '</button></form>'
    + '<div class="signMore"><span>' + ask + '</span><button type="button" class="subtle compactBtn" data-act="accountAuthMode:' + mode + '">' + label + '</button>' + (authMode === 'login' ? '<button type="button" class="subtle compactBtn" data-act="accountAuthMode:reset">Forgot password?</button>' : '') + '</div></section>';
}

/* The card a plan comes with. It turns to face its owner once, in moments.js, and then stays on this page. */
export const ENGRAVING = '<svg class="engraving" viewBox="0 0 236 150" aria-hidden="true">' + Array.from({ length: 15 }, (_, i) => '<circle cx="214" cy="26" r="' + (18 + i * 11) + '"/>').join('') + '</svg>';
export const memberCard = ({ name, line, tag = 'Pro' }) => '<div class="memberCard">' + ENGRAVING + '<span class="mcTop" translate="no"><strong>DailyReasoning</strong><em>' + esc(tag) + '</em></span><span class="mcName" translate="no">' + esc((name || '').trim() || 'Learner') + '</span><small>' + esc(line) + '</small></div>';
/* The plan on the profile card. Nothing is said about Free while there is nothing to buy. */
export function planRow(a) {
  if (!a || !(a.pro || a.trialLeft || a.limits)) return '';
  const on = a.pro || a.trialLeft, tag = on ? 'Pro' : 'Free';
  const says = a.pro && a.autoPay === 'off' ? 'Auto pay is off' : on ? memberLine({ plan: a.plan, since: a.since, trialLeft: a.pro ? 0 : a.trialLeft }) : a.onHold ? 'Your last payment did not go through' : appConfig.freeLevelsPerDay + ' new levels and ' + appConfig.freeQuestionsPerDay + ' questions a day';
  return '<button class="mePlan" data-act="setSub:account"><b class="planTag ' + (on ? 'pro' : 'free') + '">' + tag + '</b><span>' + says + '</span>' + (on ? '' : '<em>' + (a.onHold ? 'Fix it' : 'See Pro') + '</em>') + icon('right') + '</button>';
}
/* What is printed under the name. */
export function memberLine({ plan, since, trialLeft = 0 }) {
  if (trialLeft) return 'Free for ' + days(trialLeft);
  const kind = PLANS.find(p => p.id === plan)?.tab || 'Member';
  return kind + (since ? ' · since ' + new Date(since).toLocaleDateString('en', { month: 'long', year: 'numeric' }) : '');
}

export function renderAccountView({ tab = 'plans', authMode = 'login', demoUser = null, period = 'yearly', player = null, onSale = false, ...plan } = {}) {
  const auth = tab === 'auth';
  return '<div class="settings settingsPage accountPage"><h1 class="pageTitle">Account and plans</h1>'
    + textTabs('Account', [['accountTab:plans', 'Plans', !auth], ['accountTab:auth', demoUser ? 'Account' : 'Sign in', auth]])
    // Before the form and the offer, so that nobody fills in or taps something that is not open yet.
    + ((auth ? getAuthBaseUrl() : onSale) ? '' : '<p class="accNote">' + icon('info') + '<span>' + (auth ? 'Sign-in is not open yet. Your progress is saved on this phone.' : plan.preview ? 'This is a preview of the page after buying. Nothing was bought.' : 'Payments are not open yet, so nothing is charged.') + '</span></p>')
    + (auth ? signInView({ authMode, demoUser, player }) : plansView({ ...plan, onSale, period, name: player?.name })) + '</div>';
}
