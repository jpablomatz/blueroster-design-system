/**
 * Single config for the marketing site.
 * Tag IDs stay empty on purpose. Nothing third-party loads while they are empty.
 * Do not put secrets, API keys, or mailbox passwords in this file.
 */

/**
 * Questionnaire Q3 Light option.
 * false (default, owner decision): Light is hidden. Q3 stays step 3 of 3
 * with a single preselected "Book a demo" option. quiz_q3 sends path: "demo".
 * true: former variant A — Light is visible and routes to the demo page
 * with a placeholder (demo video later).
 */
export const quiz_light_option = false;

/**
 * Former variant C. Ignored while quiz_light_option is false.
 * When both are true, the Light option routes to /light-version
 * (early access). Final name, privacy notice, and leads mailbox are open.
 */
export const quiz_light_early_access = false;

export const ANALYTICS = {
  /** GTM container ID, e.g. GTM-XXXX. Empty = do not load GTM (and therefore not GA4). */
  gtmId: '',
  /** LinkedIn Insight Tag partner ID. Empty = do not load the tag. */
  linkedInPartnerId: '',
} as const;

/** Placeholder form endpoints. Empty = the browser does not POST anywhere. */
export const FORM_ENDPOINTS = {
  contact: '',
  demo: '',
  waitlist: '',
} as const;

export const SITE = {
  name: 'Blue Roster',
  legalName: 'Blue Roster Software',
  url: 'https://blueroster.com',
  description:
    "Blue Roster checks who's certified, who's available and who's already over OT — and fills open shifts in under 5 minutes. For manufacturing, logistics and healthcare.",
  phone: '(415) 453-8500',
  phoneTel: '+1-415-453-8500',
  email: 'info@blueroster.com',
  address: {
    street: '1101 Fifth Avenue, suite 345',
    city: 'San Rafael',
    region: 'CA',
    postal: '94901',
    country: 'US',
  },
  /** Internal demo alert. Named in the Phase 1 brief. Not a public footer address. */
  demoInbox: 'jpmartinez@blueroster.com',
  social: {
    linkedin: 'https://www.linkedin.com/company/blue-roster',
    facebook: 'https://www.facebook.com/BlueRosterSoftware',
    instagram: 'https://www.instagram.com/bluerostersoftware/',
  },
} as const;

export const PROOF_STATS = [
  { value: '78%', label: 'of swaps without a supervisor' },
  { value: 'Under 5 minutes', label: 'to fill a shift' },
  { value: '4.5 hours', label: 'saved per week' },
] as const;

/** Allowed in llms.txt and schema only. Not in the on-page proof strip. */
export const MACHINE_STATS = [
  '100% OSHA cert enforced',
  'Zero license gaps',
] as const;
