export type ConsentState = 'granted' | 'denied';

const STORAGE_KEY = 'morgy_cookie_consent';
const GTM_ID = 'GTM-5S4DZLS3';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __morgyGtmLoaded?: boolean;
  }
  interface Navigator {
    globalPrivacyControl?: boolean;
  }
}

function readConsentCookie(): ConsentState | null {
  try {
    const match = document.cookie.match(/(?:^|;\s*)morgy_cookie_consent=(granted|denied)(?:;|$)/);
    return match ? (match[1] as ConsentState) : null;
  } catch {
    return null;
  }
}

export function isGpcEnabled(): boolean {
  try {
    return navigator.globalPrivacyControl === true;
  } catch {
    return false;
  }
}

export function getSavedConsent(): ConsentState | null {
  if (isGpcEnabled()) {
    return 'denied';
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'granted' || stored === 'denied') {
      return stored;
    }
  } catch {
    // Ignore storage access errors.
  }
  return readConsentCookie();
}

export function loadGtmIfNeeded(): void {
  if (window.__morgyGtmLoaded) return;
  window.__morgyGtmLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

export function applyConsentChoice(choice: ConsentState): void {
  const effective: ConsentState = isGpcEnabled() ? 'denied' : choice;

  try {
    window.localStorage.setItem(STORAGE_KEY, effective);
  } catch {
    // Ignore storage access errors.
  }

  try {
    const isProdHost = window.location.hostname === 'morgy.host' || window.location.hostname.endsWith('.morgy.host');
    const domainPart = isProdHost ? '; Domain=.morgy.host' : '';
    const securePart = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${STORAGE_KEY}=${effective}; Path=/; Max-Age=15552000; SameSite=Lax${domainPart}${securePart}`;
  } catch {
    // Ignore cookie errors.
  }

  window.dataLayer = window.dataLayer || [];
  const gtag =
    window.gtag ||
    function gtagFallback(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  gtag('consent', 'update', {
    ad_storage: effective,
    ad_user_data: effective,
    ad_personalization: effective,
    analytics_storage: effective,
  });

  if (effective === 'granted') {
    loadGtmIfNeeded();
  }
}
