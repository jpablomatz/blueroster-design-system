import type { FaqItem } from '../lib/seo';

/**
 * FAQ copy from content/sources/copy-new/pages-clean/faq.md,
 * with Neil B4 comparison questions (no competitor names) and the
 * app answer aligned to "No download required — it runs in any browser".
 * Unsourced setup time stays a visible TODO. "No commitment" is omitted (SPECS).
 */
export const faqs: FaqItem[] = [
  {
    q: 'What industries does Blue Roster work for?',
    a: "Blue Roster is built for any operation that runs on shifts and can't afford coverage gaps. The public industry pages are logistics, manufacturing, healthcare, and fire departments. If your business depends on getting the right certified person into the right shift, it was built for you.",
  },
  {
    q: 'How is Active Scheduling different from a shift calendar?',
    a: "Active Scheduling checks who's certified, who's available, and who's already over overtime before a shift is offered. A shift calendar only records who is already on the schedule.",
  },
  {
    q: 'What does a scheduling rules engine do?',
    a: 'A scheduling rules engine applies your certifications, availability, seniority, and overtime limits before a shift is offered or accepted.',
  },
  {
    q: 'Do my employees need to download an app?',
    a: 'No download required — it runs in any browser, phone included. Employees open a link, set a password once, and can view their schedule, accept open shifts and overtime, request time off, and report sick time.',
  },
  {
    q: 'How long does setup take?',
    a: 'Blue Roster is web-based. There is no software to install or servers to configure. Setup is entering your jobs, places, roles, and rules, and the team walks you through onboarding.',
  },
  {
    q: 'Does Blue Roster track certifications and compliance?',
    a: "Yes. Blue Roster tracks certifications and licenses and validates them on shift assignment. If a certification is expired or missing, the system won't assign that person to a shift that requires it.",
  },
  {
    q: 'Can it handle multiple shifts and 24/7 coverage?',
    a: 'Yes. Blue Roster was designed for multi-shift and around-the-clock operations. The rules engine handles shift rotations, break requirements, seniority-based overtime, and coverage requirements across teams and shifts.',
  },
  {
    q: 'How does Blue Roster fill open shifts?',
    a: 'When a gap opens, Blue Roster identifies eligible, available employees ranked by your rules and sends the opportunity. The employee accepts in the browser, certifications are validated, and the schedule updates.',
  },
  {
    q: 'Will it actually reduce our overtime costs?',
    a: "It's built to. The rules engine distributes overtime by your rules instead of whoever answers first.",
  },
  {
    q: 'Is my data secure?',
    a: 'Blue Roster is web-based, with your organization\'s data kept private to your account and role-based access so people only see what they are permitted to see.',
  },
  {
    q: 'How is Blue Roster priced?',
    a: 'Blue Roster is priced as a per-user SaaS subscription. Integrations and customizations of existing code are available at additional cost.',
  },
  {
    q: 'How do I get started?',
    a: "The best first step is a demo. You'll see how Blue Roster works for your operation. Book a demo on this site or call (415) 453-8500.",
  },
];

/** Short list on Home. */
export const homeFaqs = faqs.filter((item) =>
  [
    'Do my employees need to download an app?',
    'How does Blue Roster fill open shifts?',
    'How is Active Scheduling different from a shift calendar?',
    'What does a scheduling rules engine do?',
  ].includes(item.q),
);
