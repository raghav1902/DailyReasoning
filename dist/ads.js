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

const billing = () => {
  const plugins = typeof window !== 'undefined' ? window.Capacitor?.Plugins : null;
  return plugins?.NativePurchases || plugins?.Billing || plugins?.PlayBilling || null;
};
const isPaid = p => ['1', 'PURCHASED'].includes(String(p?.purchaseState ?? '1').toUpperCase());

/** The price Google Play will really charge, in the buyer's currency. Empty when it cannot be read. */
export async function readPackPrice({ productId = 'placement_pack_pro' } = {}) {
  try {
    const r = await billing()?.getProduct?.({ productIdentifier: productId, productType: 'inapp' });
    return String(r?.product?.priceString || '').slice(0, 24);
  } catch {
    return '';
  }
}

/** Buys the Exam Pack. Access is given only when Google Play confirms the payment. */
export async function purchasePlacementPro({ productId = 'placement_pack_pro' } = {}) {
  const Billing = billing();
  if (globalThis.navigator?.onLine === false) return { purchased: false, offline: true, unavailable: false };
  if (!Billing || !productId || typeof Billing.purchaseProduct !== 'function') return { purchased: false, unavailable: true };
  try {
    const result = await Billing.purchaseProduct({ productIdentifier: productId, productType: 'inapp', quantity: 1 });
    const ok = isPaid(result) && Boolean(result?.transactionId || result?.purchaseToken);
    return { purchased: ok, unavailable: false };
  } catch (err) {
    const code = String(err?.code || err?.message || 'purchase_failed').slice(0, 48);
    if (code === 'ITEM_ALREADY_OWNED') return { purchased: (await restorePlacementPro({ productId })).restored === true, unavailable: false, code };
    return { purchased: false, unavailable: false, code, pending: code === 'PURCHASE_PENDING', cancelled: code === 'USER_CANCELED', error: true };
  }
}

/** Finds an earlier purchase on this Google account: new phone, reinstall, or a UPI payment that finished later. */
export async function restorePlacementPro({ productId = 'placement_pack_pro' } = {}) {
  const Billing = billing();
  if (!Billing || typeof Billing.getPurchases !== 'function') return { restored: false, unavailable: true };
  if (globalThis.navigator?.onLine === false) return { restored: false, offline: true };
  try {
    const list = (await Billing.getPurchases({ productType: 'inapp' }))?.purchases || [];
    const found = list.find(p => (p.productIdentifier || p.productId) === productId && isPaid(p));
    // Google refunds a purchase that is not acknowledged within three days.
    if (found?.purchaseToken && String(found.isAcknowledged) === 'false') await Billing.acknowledgePurchase?.({ purchaseToken: found.purchaseToken });
    return { restored: Boolean(found) };
  } catch (err) {
    return { restored: false, error: true, code: String(err?.code || err?.message || 'restore_failed').slice(0, 48) };
  }
}
