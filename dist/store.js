/* Mocks, hints and ads: what is free and what is paid. The daily limits of the Free plan are in plan.js. */
import { appConfig } from './config.js';
import { isBillingAvailable } from './ads.js';
import { hasPlan, limitsOn } from './plan.js';
import { placementPackById, hasPackAccess } from './placement-packs.js';
import { learnerAge } from './learning-paths.js';

/* Google's public sample units: they always show test ads and never earn money. */
const SAMPLE_REWARDED = 'ca-app-pub-3940256099942544/5224354917';
const SAMPLE_INTERSTITIAL = 'ca-app-pub-3940256099942544/1033173712';

export const adUnits = {
  hint: () => appConfig.useTestAds ? SAMPLE_REWARDED : appConfig.admobRewardedHintId,
  streak: () => appConfig.useTestAds ? SAMPLE_REWARDED : appConfig.admobRewardedStreakId,
  mock: () => appConfig.useTestAds ? SAMPLE_REWARDED : appConfig.admobRewardedPlacementId || appConfig.admobRewardedHintId,
  levels: () => appConfig.useTestAds ? SAMPLE_INTERSTITIAL : appConfig.admobInterstitialId
};

/* The Exam Pack is on sale only when the owner has opened the store and Google Play is reachable from this build. */
export const packOnSale = () => appConfig.examPackOnSale === true && isBillingAvailable();

/* Under 18, or age not given: child-safe ads only, no full-screen ads, and a parent check before paying. */
export function isMinor(state) {
  const age = learnerAge(state?.player || {});
  return age === null || age < 18 || Boolean(state?.player?.schoolClass) || state?.profile === 'kids';
}

/* Children under 13, and anyone whose age is not known, are never shown an ad and no ad code runs for them. */
export function noAdsFor(state) {
  const age = learnerAge(state?.player || {});
  return age === null || age < 13 || state?.profile === 'kids';
}

/* Until the pack is on sale every mock is open, so nobody meets a lock with no way past it.
 * After that, the TCS sample, Mock 1 of every exam and all class tests stay free. */
export function mockIsOpen(state, id) {
  if (!packOnSale() && !limitsOn()) return true;
  if (hasPlan(state)) return true;
  if (placementPackById(id)) return hasPackAccess(state, id);
  if (/-1$/.test(id) || id.startsWith('plan-class-')) return true;
  return state.placementPro === true || Boolean(state.placementAdUnlocks?.[id]);
}

export function openMockWithAd(state, id) {
  state.placementAdUnlocks = { ...(state.placementAdUnlocks || {}), [id]: Date.now() };
}

/* An ad opens a mock for one full attempt. */
export function useUpAdUnlock(state, mockId) {
  if (state.placementPro || hasPlan(state) || !state.placementAdUnlocks?.[mockId]) return;
  state.placementAdUnlocks = { ...state.placementAdUnlocks };
  delete state.placementAdUnlocks[mockId];
}

export function rewardAdsLeft(state, today) {
  const used = state.adDay?.day === today ? state.adDay.count : 0;
  return Math.max(0, appConfig.rewardAdsPerDay - used);
}

export function countRewardAd(state, today) {
  state.adDay = { day: today, count: (state.adDay?.day === today ? state.adDay.count : 0) + 1 };
}

export const dailyHintsFor = state => state?.placementPro || (state && hasPlan(state)) ? appConfig.examPackHints : appConfig.freeHints;
