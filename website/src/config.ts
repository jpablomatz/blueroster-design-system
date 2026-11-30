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

/**
 * Home H1. Hemmingway storytelling v2, options A, B, and C.
 * Temporary default is C (Matz). Change this one constant to switch.
 * The page still has exactly one h1.
 */
export const HOME_H1 = 'C' as const;

export const HOME_HEADLINES = {
  A: {
    h1: "Who's certified. Who's available. Who's already over OT.",
    sub: 'Active Scheduling answers all three, for every team that works in shifts.',
  },
  B: {
    h1: 'Every floor runs on shifts.',
    sub: "Active Scheduling shows you who's certified, who's available, and who's already over OT — before you make the call.",
  },
  C: {
    h1: 'Look around. Someone just called out.',
    sub: 'Active Scheduling finds who can cover it: certified, available, and not already over OT.',
  },
} as const;

/** Interim Home hero. Swap the component on the Home page; these props are the only copy and image it needs. */
export const HOME_HERO = {
  ...HOME_HEADLINES[HOME_H1],
  imageSrc: '/assets/img/92f0db_bd02bbd89dec44ddbb75760c0ef82743~mv2.png',
  imageAlt: 'Operations control room, from the live site asset library.',
};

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

/**
 * Sourced figures only, shown as examples. Not in JSON-LD.
 * "544 lost hours = 68 full shifts" is SPECS stat 7.
 * "18 minutes, not 22 hours" is Hemmingway storytelling v2.
 * A "200-person plant" frame is not in the sources, so it is not used.
 */
export const EXAMPLE_STATS = [
  'Example: 78% of swaps without a supervisor',
  'Example: under 5 minutes to fill a shift',
  'Example: 4.5 hours saved per week',
  'Example: 100% OSHA cert enforced',
  'Example: zero license gaps',
  'Example: 18 minutes, not 22 hours',
  'Example: 544 lost hours = 68 full shifts',
] as const;
