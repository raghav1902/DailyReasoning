/* AdMob bridge:
 * Uses @capacitor-community/admob on Android when configured in config.js,
 * and reports unavailability when the native bridge is absent. */
import { track } from './analytics.js';

export const HINT_AD_REWARD = 1;
export const INTERSTITIAL_LEVEL_MIN = 5;
export const INTERSTITIAL_FREQUENCY = 3;
export const MIN_INTERSTITIAL_INTERVAL_MS = 90000;

let lastInterstitialAt = 0;

export function isLocalPreview() {
  const cap = typeof window !== 'undefined' ? window.Capacitor : null;
  if (cap?.isNativePlatform?.()) return false;
  if (typeof location === 'undefined') return false;
  return ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
}


async function configureAdMobPrivacy(AdMob, childDirected) {
  if (!AdMob || typeof AdMob.setRequestConfiguration !== 'function') return;
  try {
    await AdMob.setRequestConfiguration(
      childDirected
        ? { tagForChildDirectedTreatment: true, tagForUnderAgeOfConsent: true, maxAdContentRating: 'G' }
        : { tagForChildDirectedTreatment: false, tagForUnderAgeOfConsent: false }
    );
  } catch {}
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
      await configureAdMobPrivacy(AdMob, childDirected);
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
      if (rewardEarned) {
        track('ad_rewarded', { ad_type: adType, placement, reward_amount: rewardAmount });
      } else {
        track('ad_dismissed', { ad_type: adType, placement });
      }
      return { rewarded: rewardEarned, simulated: false };
    } catch (err) {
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
 * Controlled interstitial frequency:
 * Never in Daily Challenge, Practice, Workout, or Endless;
 * Only in Campaign (adventure) after Level 5, every 3 completed levels, unless adsRemoved is true.
 */
export function shouldTriggerInterstitial(game, state, { now = Date.now(), isAnswering = false, celebrating = false } = {}) {
  if (!game || !state || state.adsRemoved || isAnswering || celebrating) return false;
  if (game.mode !== 'adventure' || (game.id || 0) <= INTERSTITIAL_LEVEL_MIN) return false;
  if (lastInterstitialAt > 0 && now - lastInterstitialAt < MIN_INTERSTITIAL_INTERVAL_MS) return false;
  const nextCount = Math.max(0, Math.floor(Number(state.adCounter) || 0)) + 1;
  if (nextCount >= INTERSTITIAL_FREQUENCY) {
    state.adCounter = 0;
    return true;
  }
  state.adCounter = nextCount;
  return false;
}

export async function showInterstitialAd({ adUnitId = '', childDirected = false, placement = 'campaign_next' } = {}) {
  const cap = typeof window !== 'undefined' ? window.Capacitor : null;
  const AdMob = cap?.Plugins?.AdMob;
  track('ad_requested', { ad_type: 'interstitial', placement });

  if (AdMob && adUnitId && typeof AdMob.prepareInterstitial === 'function') {
    try {
      await configureAdMobPrivacy(AdMob, childDirected);
      await AdMob.prepareInterstitial({ adId: adUnitId, ...(childDirected ? { npa: true } : {}) });
      track('ad_shown', { ad_type: 'interstitial', placement });
      await AdMob.showInterstitial();
      lastInterstitialAt = Date.now();
      track('ad_dismissed', { ad_type: 'interstitial', placement });
      return { shown: true, simulated: false };
    } catch (err) {
      track('ad_error', { ad_type: 'interstitial', placement, error_code: String(err?.code || err?.message || 'load_failed').slice(0, 48) });
      return { shown: false, simulated: false };
    }
  }

  track('ad_error', { ad_type: 'interstitial', placement, error_code: 'sdk_unavailable' });
  return { shown: false, simulated: false };
}

/**
 * Google Play Billing hook for Placement Pack Pro (`placement_pack_pro`).
 * Grants entitlement only when a real native billing bridge confirms purchase.
 */
export async function purchasePlacementPro({ productId = 'placement_pack_pro' } = {}) {
  const cap = typeof window !== 'undefined' ? window.Capacitor : null;
  const Billing = cap?.Plugins?.Billing || cap?.Plugins?.PlayBilling || cap?.Plugins?.NativePurchases;

  if (globalThis.navigator?.onLine === false) {
    return { purchased: false, offline: true, unavailable: false };
  }

  if (Billing && productId && typeof Billing.purchaseProduct === 'function') {
    try {
      const result = await Billing.purchaseProduct({ productIdentifier: productId, productId });
      const ok = Boolean(result?.purchased || result?.transactionId || result?.purchaseToken);
      return { purchased: ok, unavailable: false };
    } catch (err) {
      return { purchased: false, error: true, unavailable: false, code: String(err?.code || err?.message || 'purchase_failed').slice(0, 48) };
    }
  }

  return { purchased: false, unavailable: true };
}
