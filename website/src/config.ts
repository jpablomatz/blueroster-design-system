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

/**
 * Home hero. Photo = s5903 "enhanced" realism polish, approved by Matz (Dec 7, 2026).
 * REFERENCE_PROPOSAL: AI-generated (local ComfyUI), not a real photo of a customer site.
 * Source: blue-roster/web/hero-photo-alt/REFERENCE_PROPOSAL_hero-home_mezz-s5903-enhanced_2880x1620.png
 * (desktop = full frame 1920x1080, mobile = 9:16 crop x1331 w911 -> 1080x1920, webp q82).
 */
export const HOME_HERO = {
  h1: HOME_HEADLINES[HOME_H1].h1,
  sub: 'Blue Roster finds who can cover it: certified, available, not already over OT.',
  photo: {
    imageSrc: '/assets/img/hero-home-mezz-s5903-enhanced-REFERENCE_PROPOSAL.webp',
    imageSrcMobile: '/assets/img/hero-home-mezz-s5903-enhanced-REFERENCE_PROPOSAL-mobile.webp',
    imageAlt: 'A mezzanine overlooking a busy warehouse floor with people working.',
    place: 'parapet',
  },
  cardSrc: '/assets/cards/hero-overtime-opportunities.webp',
  cardAlt: 'Blue Roster employee app: Overtime opportunities screen.',
};

/** Confirmed (István, D-cred). Home and pillars do not name the consulting firm; only /why-blue-roster (formerly /about) names Coleman Consulting Group (Matz, Dec 14, 2026). */
export const CREDIBILITY_LINE =
  'Built by consultants with 40+ years in shift scheduling.';

export const ANALYTICS = {
  /** GTM container ID, e.g. GTM-XXXX. Empty = do not load GTM (and therefore not GA4). */
  gtmId: 'GTM-PM4H2MS4',
  /** LinkedIn Insight Tag partner ID. Empty = do not load the tag. */
  linkedInPartnerId: '',
} as const;

/** FormSubmit delivers submissions by email. No secrets are required.
 * After activation, replace the plain address with the random alias FormSubmit provides. */
export const FORM_ACTION = 'https://formsubmit.co/73f496010884a91339c84253f4cf4b58';
export const FORM_ENDPOINTS = {
  contact: 'https://formsubmit.co/ajax/73f496010884a91339c84253f4cf4b58',
  demo: 'https://formsubmit.co/ajax/73f496010884a91339c84253f4cf4b58',
  waitlist: '',
} as const;

export const SITE = {
  name: 'Blue Roster',
  legalName: 'Blue Roster Software',
  url: 'https://blueroster.com',
  description:
    "Blue Roster checks who's certified, who's available and who's already over OT. For logistics, manufacturing, healthcare and fire departments.",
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

/** Outside the 3-stat strip. Exact string. Not in JSON-LD. */
export const EXAMPLE_544 = 'Example: 544 lost hours = 68 shifts';

/**
 * Pre-launch indexing switch. true (default) = the whole site is noindex:
 * every page gets <meta name="robots" content="noindex, nofollow"> and
 * robots.txt answers "Disallow: /". public/_headers adds X-Robots-Tag for
 * hosts that read it (Netlify, Cloudflare Pages); delete that file at launch.
 * Flip to false only with Matz's OK at launch.
 */
export const SITE_NOINDEX = true;
export const PREVIEW_ORIGIN = 'https://blueroster-site.pages.dev';
