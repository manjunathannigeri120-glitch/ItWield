/**
 * Analytics and marketing tags, loaded only after cookie consent.
 *
 * The measurement id comes from the build environment — set
 * `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX` (Vercel → Project → Settings →
 * Environment Variables) and redeploy. When it is missing, or the visitor has
 * not accepted analytics cookies, nothing is injected.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    trackingFunctions?: { onLoad: (options: { appId: string }) => void };
  }
}

const MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim();

const APOLLO_APP_ID = '6ac17b091985ec001cc73604';

/** localStorage key holding the visitor's cookie choice. */
export const CONSENT_KEY = 'itwield_cookie_consent';

export type ConsentChoice = 'all' | 'necessary';

/** The stored choice, or null when the visitor has not decided yet. */
export function getConsent(): ConsentChoice | null {
  try {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (stored === 'all' || stored === 'true') return 'all'; // 'true' = older accept-all value
    if (stored === 'necessary') return 'necessary';
    return null;
  } catch {
    return null;
  }
}

export function setConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    /* private mode: consent simply is not remembered */
  }
}

export function hasAnalyticsConsent() {
  return getConsent() === 'all';
}

function isConfigured(id: string | undefined): id is string {
  return Boolean(id) && !id!.includes('YOUR_MEASUREMENT_ID');
}

function injectGtag(id: string) {
  if (!window.dataLayer) window.dataLayer = [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // gtag.js expects the legacy `arguments` object, not a real array.
      window.dataLayer!.push(arguments);
    };
  }

  if (!document.querySelector(`script[data-itwield-ga="${id}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    script.dataset.itwieldGa = id;
    document.head.appendChild(script);
  }

  window.gtag('js', new Date());
  window.gtag('config', id);
}

function injectApollo() {
  if (document.querySelector('script[data-itwield-apollo]')) return;

  const script = document.createElement('script');
  script.src = `https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache=${Math.random()
    .toString(36)
    .substring(7)}`;
  script.async = true;
  script.defer = true;
  script.dataset.itwieldApollo = '1';
  script.onload = () => {
    window.trackingFunctions?.onLoad({ appId: APOLLO_APP_ID });
  };
  document.head.appendChild(script);
}

let started = false;

/**
 * Starts Google Analytics and Apollo — only when the visitor accepted
 * analytics cookies and a GA id is configured. Safe to call more than once.
 */
export function initAnalytics() {
  if (started || !hasAnalyticsConsent()) return;
  started = true;

  injectApollo();
  if (isConfigured(MEASUREMENT_ID)) injectGtag(MEASUREMENT_ID);
}

/** Sends a page_view for client-side route changes (no-op without GA). */
export function trackPageView(pathOrUrl: string) {
  if (!hasAnalyticsConsent() || !isConfigured(MEASUREMENT_ID) || !window.gtag) return;
  const pagePath = pathOrUrl.startsWith('http') ? new URL(pathOrUrl).pathname : pathOrUrl;
  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_location: pathOrUrl.startsWith('http') ? pathOrUrl : `${window.location.origin}${pagePath}`,
    page_title: document.title,
  });
}
