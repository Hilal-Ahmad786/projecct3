// Form attribution: which page a visitor first arrived on, which page they
// submitted from, and (only with consent) the campaign tags they came with.
//
// Stored fields, and nothing else:
//   landingPage, submissionPage, service, language,
//   utmSource, utmMedium, utmCampaign, gclid
//
// Consent rules (the existing banner, key `paksoft_cookie_consent`):
//   - submissionPage, service, language: always sent. They describe the form
//     being submitted, not the visitor's browsing.
//   - landingPage, utm_*: only when the visitor accepted "analytics".
//   - gclid (ad click id): only when the visitor accepted "marketing".
// Nothing is stored in the browser unless the matching consent is granted, and
// stored values are dropped when consent is withdrawn.

export type FormAttribution = {
  landingPage?: string;
  submissionPage?: string;
  service?: string;
  language?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  gclid?: string;
};

const CONSENT_KEY = 'paksoft_cookie_consent';
const STORE_KEY = 'paksoft_attribution';

// Localised path segments that mean "services" in each language.
const SERVICE_SEGMENTS = new Set(['services', 'hizmetler', 'dienstleistungen', 'alkhadamat', 'khidmaat']);

function readConsent(): { analytics: boolean; marketing: boolean } {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    const prefs = raw ? JSON.parse(raw)?.preferences : null;
    return { analytics: prefs?.analytics === true, marketing: prefs?.marketing === true };
  } catch {
    return { analytics: false, marketing: false };
  }
}

function clean(value: string | null | undefined, max: number): string | undefined {
  const v = (value ?? '').trim().slice(0, max);
  return v || undefined;
}

/** Service slug when the path is a service page, e.g. /tr/hizmetler/seo/... -> "seo". */
export function serviceFromPath(pathname: string): string | undefined {
  const parts = pathname.split('/').filter(Boolean);
  return parts.length >= 3 && SERVICE_SEGMENTS.has(parts[1]) ? clean(parts[2], 100) : undefined;
}

function load(): FormAttribution {
  try {
    return JSON.parse(sessionStorage.getItem(STORE_KEY) || '{}') as FormAttribution;
  } catch {
    return {};
  }
}

/**
 * Call on every page load and again when consent changes. Keeps the FIRST
 * landing page and campaign tags of the browser session; never overwrites.
 */
export function captureAttribution(): void {
  if (typeof window === 'undefined') return;
  try {
    const { analytics, marketing } = readConsent();
    let stored = load();

    // Consent withdrawn: forget what the withdrawn category had saved.
    if (!analytics) {
      delete stored.landingPage;
      delete stored.utmSource;
      delete stored.utmMedium;
      delete stored.utmCampaign;
    }
    if (!marketing) delete stored.gclid;

    const q = new URLSearchParams(window.location.search);
    if (analytics) {
      stored.landingPage ??= clean(window.location.pathname, 300);
      stored.utmSource ??= clean(q.get('utm_source'), 100);
      stored.utmMedium ??= clean(q.get('utm_medium'), 100);
      stored.utmCampaign ??= clean(q.get('utm_campaign'), 150);
    }
    if (marketing) stored.gclid ??= clean(q.get('gclid'), 200);

    if (Object.keys(stored).length) sessionStorage.setItem(STORE_KEY, JSON.stringify(stored));
    else sessionStorage.removeItem(STORE_KEY);
  } catch {
    /* storage blocked: attribution is simply skipped */
  }
}

/**
 * Attribution to send with a form. `service` is the service the form is about
 * (the quote form's selected service) and wins over the page's own service.
 */
export function getFormAttribution(service?: string, language?: string): FormAttribution {
  if (typeof window === 'undefined') return {};
  const { analytics, marketing } = readConsent();
  const stored = load();
  const pathname = window.location.pathname;
  const out: FormAttribution = {
    submissionPage: clean(pathname, 300),
    service: clean(service, 100) || serviceFromPath(pathname),
    language: clean(language || pathname.split('/')[1], 5),
  };
  if (analytics) {
    out.landingPage = stored.landingPage;
    out.utmSource = stored.utmSource;
    out.utmMedium = stored.utmMedium;
    out.utmCampaign = stored.utmCampaign;
    // Submitting from a non-service page (e.g. the contact page): fall back to
    // the service page the visitor first landed on.
    if (!out.service && stored.landingPage) out.service = serviceFromPath(stored.landingPage);
  }
  if (marketing) out.gclid = stored.gclid;
  return out;
}
