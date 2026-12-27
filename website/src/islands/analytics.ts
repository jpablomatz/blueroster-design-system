/**
 * First-party dataLayer only. GTM (which would load GA4) and the LinkedIn
 * Insight Tag load only after consent AND only when their IDs are non-empty.
 *
 * Naming: SPECS and Neil B1 use different event names and param keys for the
 * same moments. Both are pushed. See README "Analytics naming conflicts".
 */

export interface SiteConfig {
  gtmId: string;
  linkedInPartnerId: string;
  quiz_light_option: boolean;
  quiz_light_early_access: boolean;
  endpoints: { contact: string; demo: string; waitlist: string };
  pageType: string;
}

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    brConfig?: SiteConfig;
  }
}

export function config(): SiteConfig {
  if (window.brConfig) return window.brConfig;
  const el = document.getElementById('br-config');
  const parsed = el ? (JSON.parse(el.textContent || '{}') as SiteConfig) : ({} as SiteConfig);
  window.brConfig = parsed;
  return parsed;
}

export function track(event: string, params: Params = {}): void {
  window.dataLayer = window.dataLayer || [];
  const clean: Record<string, unknown> = { event };
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) clean[key] = value;
  }
  window.dataLayer.push(clean);
}

export function trackCta(cta: string, location: string): void {
  const pageType = document.body.dataset.pageType || '';
  track('cta_click', {
    cta,
    location,
    cta_label: cta,
    cta_location: location,
    page_type: pageType,
  });
}

export function hasGlobalPrivacyControl(): boolean {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

let tagsLoaded = false;

export function loadTags(): void {
  if (hasGlobalPrivacyControl()) {
    localStorage.setItem('br-consent', 'denied');
    return;
  }
  if (tagsLoaded) return;
  if (localStorage.getItem('br-consent') !== 'granted') return;
  const { gtmId, linkedInPartnerId } = config();
  if (!gtmId && !linkedInPartnerId) return;
  tagsLoaded = true;
  if (gtmId) {
    const s = document.createElement('script');
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    s.async = true;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  }
  if (linkedInPartnerId) {
    const s = document.createElement('script');
    s.src = 'https://snap.licdn.com/li.lms-analytics/insight.min.js';
    s.async = true;
    document.head.appendChild(s);
    const partner = document.createElement('script');
    partner.textContent = `window._linkedin_partner_id="${linkedInPartnerId}";window._linkedin_data_partner_ids=window._linkedin_data_partner_ids||[];window._linkedin_data_partner_ids.push(window._linkedin_partner_id);`;
    document.head.appendChild(partner);
  }
}

const ATTR_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'lead_id',
  'landing_url',
] as const;

export function captureAttribution(): void {
  const params = new URLSearchParams(location.search);
  const stored: Record<string, string> = {};
  try {
    Object.assign(stored, JSON.parse(sessionStorage.getItem('br-attr') || '{}'));
  } catch {
    /* ignore broken session payload */
  }
  if (!stored.landing_url) stored.landing_url = location.href;
  if (!stored.lead_id) stored.lead_id = crypto.randomUUID();
  for (const key of ATTR_KEYS) {
    if (key === 'lead_id' || key === 'landing_url') continue;
    const value = params.get(key);
    if (value) stored[key] = value;
  }
  sessionStorage.setItem('br-attr', JSON.stringify(stored));
  document.querySelectorAll<HTMLInputElement>('[data-attr]').forEach((input) => {
    const key = input.dataset.attr || '';
    if (stored[key]) input.value = stored[key];
  });
}

export function attribution(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem('br-attr') || '{}') as Record<string, string>;
  } catch {
    return {};
  }
}
