/* AdMob bridge:
 * Uses @capacitor-community/admob on Android when configured in config.js,
 * and reports unavailability when the native bridge is absent. */
import { track } from './analytics.js';

export const HINT_AD_REWARD = 1;
export const INTERSTITIAL_LEVEL_MIN = 5;
export const INTERSTITIAL_FREQUENCY = 5;
export const MIN_INTERSTITIAL_INTERVAL_MS = 180000;
export const INTERSTITIAL_QUIET_DAYS = 3;

let lastInterstitialAt = 0;

export function isLocalPreview() {
  const cap = typeof window !== 'undefined' ? window.Capacitor : null;
  if (cap?.isNativePlatform?.()) return false;
  if (typeof location === 'undefined') return false;
  return ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
}


/* The ad SDK takes its child-safety settings once, when it starts. So if it started for an adult and a
 * child's profile is opened later, no ad is requested until the app is restarted. */
let adsReady = null, adsForChild = false;
async function startAds(AdMob, childDirected) {
  if (adsReady) {
    const ok = await adsReady;
    return ok && (!childDirected || adsForChild);
  }
  adsForChild = childDirected;
  adsReady = (async () => {
    if (typeof AdMob.requestConsentInfo === 'function') {
      let consent = await AdMob.requestConsentInfo({ tagForUnderAgeOfConsent: childDirected });
      if (!childDirected && consent?.status === 'REQUIRED' && consent.isConsentFormAvailable) consent = await AdMob.showConsentForm();
      if (consent?.canRequestAds === false) return false;
    }
    await AdMob.initialize?.(childDirected
      ? { tagForChildDirectedTreatment: true, tagForUnderAgeOfConsent: true, maxAdContentRating: 'General' }
      : { maxAdContentRating: 'ParentalGuidance' });
    return true;
  })();
  try {
    const ok = await adsReady;
    if (!ok) adsReady = null;
    return ok;
  } catch (err) {
    adsReady = null;
    throw err;
  }
}

export function isRewardedAdAvailable(adUnitId = '') {
  if (!adUnitId || typeof window === 'undefined') return false;
  const AdMob = window.Capacitor?.Plugins?.AdMob;
  return Boolean(AdMob && typeof AdMob.prepareRewardVideoAd === 'function');
}

export function isBillingAvailable() {
  if (typeof window === 'undefined') return false;
  const plugins = window.Capacitor?.Plugins;
  const Billing = plugins?.Billing || plugins?.PlayBilling || plugins?.NativePurchases;
  return Boolean(Billing && typeof Billing.purchaseProduct === 'function');
}

export async function showRewardedAd({ adUnitId = '', childDirected = false, adType = 'rewarded_hint', placement = 'unknown', rewardAmount = HINT_AD_REWARD } = {}) {
  const cap = typeof window !== 'undefined' ? window.Capacitor : null;
  const AdMob = cap?.Plugins?.AdMob;
  track('ad_requested', { ad_type: adType, placement });

  if (globalThis.navigator?.onLine !== false && AdMob && adUnitId && typeof AdMob.prepareRewardVideoAd === 'function') {
    let rewardEarned = false;
    let shown = false;
    const listeners = [];
    const markShown = () => {
      if (shown) return;
      shown = true;
      track('ad_shown', { ad_type: adType, placement });
    };
    try {
      if (!await startAds(AdMob, childDirected)) throw Object.assign(new Error('ads_not_allowed'), { code: 'ads_not_allowed' });
      let dismissed;
      const closed = new Promise(resolve => { dismissed = resolve; });
      if (typeof AdMob.addListener === 'function') {
        listeners.push(await AdMob.addListener('onRewardedVideoAdShowed', markShown));
        listeners.push(await AdMob.addListener('onRewardedVideoAdReward', () => {
          rewardEarned = true;
        }));
        listeners.push(await AdMob.addListener('onRewardedVideoAdDismissed', () => dismissed({})));
        listeners.push(await AdMob.addListener('onRewardedVideoAdFailedToShow', error => dismissed({ error })));
      }
      await AdMob.prepareRewardVideoAd({ adId: adUnitId, ...(childDirected ? { npa: true } : {}) });
      const result = await Promise.race([AdMob.showRewardVideoAd(), closed]);
      if (result?.error) throw result.error;
      markShown();
      if (result?.amount > 0) rewardEarned = true;
      // The reward arrives while the ad is still open; wait for the learner to close it.
      if (rewardEarned && listeners.length) await closed;
      if (rewardEarned) {
        track('ad_rewarded', { ad_type: adType, placement, reward_amount: rewardAmount });
      } else {
        track('ad_dismissed', { ad_type: adType, placement });
      }
      return { rewarded: rewardEarned, simulated: false };
    } catch (err) {
      if (err?.code === 'REWARDED_AD_CANCELLED') {
        track('ad_dismissed', { ad_type: adType, placement });
        return { rewarded: false, simulated: false };
      }
      track('ad_error', { ad_type: adType, placement, error_code: String(err?.code || err?.message || 'load_failed').slice(0, 48) });
      return { rewarded: false, error: true, simulated: false };
    } finally {
      await Promise.allSettled(listeners.map(async listener => listener?.remove?.()));
    }
  }

  track('ad_error', { ad_type: adType, placement, error_code: 'sdk_unavailable' });
  return { rewarded: false, simulated: false, unavailable: true };
}

export const showRewardedHintAd = showRewardedAd;

/**
 * Full-screen ads between levels: never in Daily, Practice, Workout, Endless, quizzes or mocks,
 * never for under-18s or in the first days, and at most once every few levels.
 */
export function shouldTriggerInterstitial(game, state, { now = Date.now(), isAnswering = false, celebrating = false, minor = false } = {}) {
  if (!game || !state || state.adsRemoved || minor || isAnswering || celebrating) return false;
  if (game.mode !== 'adventure' || (game.id || 0) <= INTERSTITIAL_LEVEL_MIN) return false;
  const joined = Date.parse(state.player?.joinedAt || '');
  if (Number.isFinite(joined) && now - joined < INTERSTITIAL_QUIET_DAYS * 86400000) return false;
  if (lastInterstitialAt > 0 && now - lastInterstitialAt < MIN_INTERSTITIAL_INTERVAL_MS) return false;
  const nextCount = Math.max(0, Math.floor(Number(state.adCounter) || 0)) + 1;
  if (nextCount >= INTERSTITIAL_FREQUENCY) {
    state.adCounter = 0;
    return true;
  }
  state.adCounter = nextCount;
  return false;
}

const adMob = () => typeof window !== 'undefined' ? window.Capacitor?.Plugins?.AdMob : null;
let interstitialLoaded = false;
export const isInterstitialLoaded = () => interstitialLoaded;

/* Loads quietly after a level is finished, so "Next level" never has to wait for an ad. */
export async function loadInterstitialAd({ adUnitId = '', placement = 'campaign_next' } = {}) {
  const AdMob = adMob();
  if (interstitialLoaded || !AdMob?.prepareInterstitial || !adUnitId || globalThis.navigator?.onLine === false) return interstitialLoaded;
  track('ad_requested', { ad_type: 'interstitial', placement });
  try {
    if (!await startAds(AdMob, false)) return false;
    await AdMob.prepareInterstitial({ adId: adUnitId });
    interstitialLoaded = true;
  } catch (err) {
    track('ad_error', { ad_type: 'interstitial', placement, error_code: String(err?.code || err?.message || 'load_failed').slice(0, 48) });
  }
  return interstitialLoaded;
}

/* Resolves when the learner has closed the ad, not when it opens. */
export async function showInterstitialAd({ placement = 'campaign_next' } = {}) {
  const AdMob = adMob();
  if (!interstitialLoaded || !AdMob) return { shown: false };
  interstitialLoaded = false;
  const listeners = [];
  try {
    let done;
    const closed = new Promise(resolve => { done = resolve; });
    if (typeof AdMob.addListener === 'function') {
      listeners.push(await AdMob.addListener('interstitialAdDismissed', () => done({})));
      listeners.push(await AdMob.addListener('interstitialAdFailedToShow', error => done({ error })));
    }
    await AdMob.showInterstitial();
    const result = listeners.length ? await closed : {};
    if (result.error) throw result.error;
    lastInterstitialAt = Date.now();
    track('ad_shown', { ad_type: 'interstitial', placement });
    track('ad_dismissed', { ad_type: 'interstitial', placement });
    return { shown: true };
  } catch (err) {
    track('ad_error', { ad_type: 'interstitial', placement, error_code: String(err?.code || err?.message || 'show_failed').slice(0, 48) });
    return { shown: false };
  } finally {
    await Promise.allSettled(listeners.map(async listener => listener?.remove?.()));
  }
}

/* ---------- Google Play ----------
   Written against the source of @capgo/native-purchases 9. Three things there are easy to get wrong:
   - It holds one connection. A second call closes the first one's, whose answer then never comes, so calls wait their turn here.
   - For a subscription, a product's `identifier` is the base plan ("yearly") and `planIdentifier` is the product.
   - getPurchases fails when Google Play cannot be asked. So an empty list really means that nothing is paid for. */
const billing = () => {
  const plugins = typeof window !== 'undefined' ? window.Capacitor?.Plugins : null;
  return plugins?.NativePurchases || plugins?.Billing || plugins?.PlayBilling || null;
};
const offline = () => globalThis.navigator?.onLine === false;
const canBuy = () => typeof billing()?.purchaseProduct === 'function';
const isPaid = p => ['1', 'PURCHASED'].includes(String(p?.purchaseState ?? '1').toUpperCase());
const isPending = p => ['2', 'PENDING'].includes(String(p?.purchaseState ?? '').toUpperCase());
const codeOf = (err, otherwise) => String(err?.code || err?.message || otherwise).slice(0, 48);

const ANSWER_MS = 20000;
let turn = Promise.resolve();
function inTime(call, limit) {
  let timer;
  return Promise.race([call, new Promise((_, fail) => { timer = setTimeout(() => fail(Object.assign(new Error('no_answer'), { code: 'NO_ANSWER' })), limit); })]).finally(() => clearTimeout(timer));
}
/* One call at a time. Only the payment itself may take as long as the buyer needs. */
function ask(name, args, limit = ANSWER_MS) {
  const answer = turn.then(() => {
    const call = Promise.resolve(billing()[name](args));
    return limit ? inTime(call, limit) : call;
  });
  turn = answer.catch(() => {});
  return answer;
}

/* Google gives the money back when a purchase is not acknowledged within three days. If this fails it is tried again at the next look. */
async function acknowledge(p) {
  if (!p?.purchaseToken || String(p.isAcknowledged) !== 'false' || typeof billing()?.acknowledgePurchase !== 'function') return;
  try { await ask('acknowledgePurchase', { purchaseToken: p.purchaseToken }); } catch { /* Tried again at the next look. */ }
}
/* Is this product paid for on this Google account right now? */
async function findPurchase(productId, productType) {
  if (typeof billing()?.getPurchases !== 'function') return { unavailable: true };
  if (offline()) return { offline: true };
  try {
    const list = ((await ask('getPurchases', { productType }))?.purchases || []).filter(p => (p.productIdentifier || p.productId) === productId);
    const paid = list.find(isPaid);
    await acknowledge(paid);
    return { paid, pending: !paid && list.some(isPending) };
  } catch (err) {
    return { error: true, code: codeOf(err, 'restore_failed') };
  }
}
/* Opens Google Play's payment sheet. Nothing is given until Google Play has confirmed the payment. */
async function buy(args) {
  try {
    const result = await ask('purchaseProduct', { quantity: 1, ...args }, 0);
    if (isPending(result)) return { purchased: false, pending: true };
    const purchased = isPaid(result) && Boolean(result?.transactionId || result?.purchaseToken);
    if (purchased) await acknowledge(result);
    return { purchased };
  } catch (err) {
    const code = codeOf(err, 'purchase_failed');
    if (code === 'PURCHASE_PENDING') return { purchased: false, pending: true, code };
    if (code === 'USER_CANCELED') return { purchased: false, cancelled: true, code };
    // The connection can break after the money was taken, and some buyers already own it. Look before saying that it failed.
    const own = args.oldPurchaseToken ? {} : await findPurchase(args.productIdentifier, args.productType);
    if (own.paid) return { purchased: true, already: true, code };
    return own.pending ? { purchased: false, pending: true, code } : { purchased: false, error: true, code };
  }
}

/* Calls back when a payment finishes outside the payment sheet, for example a UPI request that was approved later. */
let watching = false;
export function watchPurchases(onChange) {
  if (watching || typeof billing()?.addListener !== 'function') return;
  watching = true;
  Promise.resolve(billing().addListener('transactionUpdated', onChange)).catch(() => { watching = false; });
}

/* ---------- Exam Pack, paid once ---------- */
/** The price Google Play will really charge, in the buyer's currency. Empty when it cannot be read. */
export async function readPackPrice({ productId = 'placement_pack_pro' } = {}) {
  if (typeof billing()?.getProduct !== 'function') return '';
  try {
    return String((await ask('getProduct', { productIdentifier: productId, productType: 'inapp' }))?.product?.priceString || '').slice(0, 24);
  } catch {
    return '';
  }
}
/** Buys the Exam Pack. */
export async function purchasePlacementPro({ productId = 'placement_pack_pro' } = {}) {
  if (offline()) return { purchased: false, offline: true };
  if (!canBuy() || !productId) return { purchased: false, unavailable: true };
  return buy({ productIdentifier: productId, productType: 'inapp' });
}
/** Finds an earlier purchase on this Google account: new phone, reinstall, or a UPI payment that finished later. */
export async function restorePlacementPro({ productId = 'placement_pack_pro' } = {}) {
  const { paid, ...rest } = await findPurchase(productId, 'inapp');
  return { restored: Boolean(paid), ...rest };
}

/* ---------- Pro, a subscription with a monthly and a yearly base plan ---------- */
/** What each plan really costs: the text to show, and the number behind it. A plan that cannot be read is left out. */
export async function readProPrices({ productId = '', plans = {} } = {}) {
  const out = {};
  if (typeof billing()?.getProducts !== 'function') return out;
  try {
    const products = (await ask('getProducts', { productIdentifiers: [productId], productType: 'subs' }))?.products || [];
    for (const [key, plan] of Object.entries(plans)) {
      // A plan is bought through its first offer, so the price is read from the first one too.
      const found = products.find(p => p.identifier === plan.id);
      if (found?.priceString) out[key] = { text: String(found.priceString).slice(0, 24), amount: Number(found.price) || 0, currency: String(found.currencyCode || '').slice(0, 3) };
    }
  } catch { /* The prices from config.js are shown instead. */ }
  return out;
}
/** Starts a subscription. With `change`, the plan that is running is replaced and never paid twice. */
export async function purchasePro({ productId = '', planId = '', change = false } = {}) {
  if (offline()) return { purchased: false, offline: true };
  if (!canBuy() || !productId || !planId) return { purchased: false, unavailable: true };
  const args = { productIdentifier: productId, planIdentifier: planId, productType: 'subs' };
  if (!change) return buy(args);
  const { paid } = await findPurchase(productId, 'subs');
  if (!paid?.purchaseToken) return { purchased: false, error: true, code: 'NO_PLAN_TO_CHANGE' };
  // The full price is charged now, and the days left of the old plan are added to the new one.
  return buy({ ...args, oldPurchaseToken: paid.purchaseToken, oldProductIdentifier: productId, replacementMode: 'CHARGE_FULL_PRICE' });
}
/* Auto pay. A plan with a self-renewing base plan is paid again by Google Play, by UPI AutoPay, card or balance, until the
   buyer stops it there. The purchase plugin never says on Android whether that is still on, or that a payment failed.
   AutoPayPlugin.java asks Google Play for it. Without an answer nothing is claimed. */
const autoPay = () => (typeof window !== 'undefined' ? window.Capacitor?.Plugins?.AutoPay : null) || null;
async function readAutoPay(productId) {
  if (typeof autoPay()?.status !== 'function') return {};
  try {
    const r = await inTime(Promise.resolve(autoPay().status({ productId })), ANSWER_MS);
    return r?.found === true ? { renews: r.renews === true ? 'on' : 'off', onHold: r.onHold === true } : {};
  } catch {
    return {};
  }
}
/** Google's own message about a payment that failed, with a button that fixes it. Google shows it once a day at most. True when it was fixed. */
export async function showPaymentMessage() {
  if (typeof autoPay()?.remind !== 'function' || offline()) return false;
  try { return (await autoPay().remind())?.updated === true; } catch { return false; }
}
/** Is the subscription paid for? Google Play keeps listing a stopped plan until its last paid day. `onHold`: a payment failed, and Pro waits until it is fixed. */
export async function findPro({ productId = '' } = {}) {
  const { paid, ...rest } = await findPurchase(productId, 'subs');
  const answered = !rest.unavailable && !rest.offline && !rest.error, pay = answered && !rest.pending ? await readAutoPay(productId) : {};
  return { active: Boolean(paid), since: Date.parse(paid?.purchaseDate || '') || 0, ...rest, ...(paid ? { autoPay: pay.renews || '' } : answered ? { onHold: pay.onHold === true } : {}) };
}
/** Google Play's page for this subscription, where it can be changed or stopped. */
export async function manageSubscription({ productId = '', packageId = '' } = {}) {
  try {
    if (typeof billing()?.manageSubscriptions === 'function') { await billing().manageSubscriptions(); return; }
  } catch { /* The same page opens in the browser instead. */ }
  window.open?.('https://play.google.com/store/account/subscriptions?' + new URLSearchParams({ sku: productId, package: packageId }), '_blank', 'noopener,noreferrer');
}
