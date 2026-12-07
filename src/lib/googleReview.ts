import { business, googleReviewUrl } from '../data/business';

/**
 * App-first Google review handoff (same approach as the Hunger Hub build).
 * Browser review pages force a Google login, the Maps app usually is signed in — so we open the app
 * and fall back to the web only if it isn't there.
 * Until the owner confirms a Place ID we open the Maps listing via search (address-qualified) and the
 * guide tells the rider to tap "Reviews → Write a review". With a Place ID the web fallback becomes the
 * direct write-review dialog.
 */
export type Platform = 'android' | 'ios' | 'desktop';
export function platform(): Platform {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return 'android';
  if (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
  return 'desktop';
}

export const hasDirectReview = () => !!googleReviewUrl();
const appTarget = () => business.mapsPlaceUrl || business.mapsSearchUrl;
const webTarget = () => googleReviewUrl() || business.mapsSearchUrl;

export const androidIntent = () =>
  `intent://${appTarget().replace(/^https:\/\//, '')}#Intent;scheme=https;package=com.google.android.apps.maps;S.browser_fallback_url=${encodeURIComponent(webTarget())};end`;
export const iosAppUrl = () => appTarget().replace(/^https:\/\//, 'comgooglemapsurl://');

/** Must be called inside the tap handler (user gesture) so the OS allows the app switch. */
export function launchGoogleMaps(): Platform {
  const p = platform();
  if (p === 'android') {
    window.location.href = androidIntent();
  } else if (p === 'ios') {
    const fallback = window.setTimeout(() => { if (!document.hidden) window.location.href = webTarget(); }, 1800);
    const onHide = () => { if (document.hidden) window.clearTimeout(fallback); };
    document.addEventListener('visibilitychange', onHide, { once: true });
    window.location.href = iosAppUrl();
  } else {
    window.open(webTarget(), '_blank', 'noopener,noreferrer');
  }
  return p;
}
export const openReviewInBrowser = () => window.open(webTarget(), '_blank', 'noopener,noreferrer');

/* ---- tiny store so any button can open the guide sheet ---- */
export type Handoff = { open: boolean; copied: 'yes' | 'no' | 'none'; text: string };
let state: Handoff = { open: false, copied: 'none', text: '' };
const subs = new Set<() => void>();
const set = (s: Partial<Handoff>) => { state = { ...state, ...s }; subs.forEach((f) => f()); };
export const handoffStore = {
  get: () => state,
  subscribe: (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; },
  close: () => set({ open: false }),
};

/** Synchronous copy (finishes before the app switch). Returns true on success. */
export function copyNow(text: string): boolean {
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch { return false; }
}

/** Copy the review (if any), show the paste guide, and jump to Google Maps — all from one tap. */
export function startGoogleReview(text?: string) {
  let copied: 'yes' | 'no' | 'none' = 'none';
  if (text) {
    copied = copyNow(text) ? 'yes' : 'no';
    if (copied !== 'yes') navigator.clipboard?.writeText(text).then(() => set({ copied: 'yes' }), () => {});
  }
  set({ open: true, copied, text: text ?? '' });
  launchGoogleMaps();
}
