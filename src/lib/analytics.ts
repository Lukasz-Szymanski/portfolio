export type ConsentState = 'granted' | 'denied';

const CONSENT_STORAGE_KEY = 'studio-analytics-consent';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function safeStorageGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeStorageSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted webviews / private mode
  }
}

export function getSavedConsent(): ConsentState | null {
  const value = safeStorageGet(CONSENT_STORAGE_KEY);
  return value === 'granted' || value === 'denied' ? value : null;
}

export function applyAnalyticsConsent(state: ConsentState): void {
  safeStorageSet(CONSENT_STORAGE_KEY, state);
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: state,
    });
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: 'consent_update',
      analytics_storage: state,
    });
  }
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}
