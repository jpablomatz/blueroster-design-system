import { SITE } from '../config';

export interface Crumb {
  name: string;
  path: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

function abs(path: string): string {
  if (path.startsWith('http')) return path;
  const base = SITE.url.replace(/\/$/, '');
  return path === '/' ? base : `${base}${path}`;
}

/** Reject commerce and review markup. Phase 1 must not emit these. */
export function assertCleanSchema(node: unknown): void {
  const text = JSON.stringify(node);
  if (/"offers"\s*:/.test(text) || /aggregateRating/.test(text)) {
    throw new Error('JSON-LD must not include offers or aggregateRating');
  }
}

export function organizationSchema() {
  const node = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.legalName,
    url: SITE.url,
    logo: abs('/brand/logo-full.svg'),
    telephone: SITE.phoneTel,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postal,
      addressCountry: SITE.address.country,
    },
    sameAs: [SITE.social.facebook, SITE.social.instagram, SITE.social.linkedin],
  };
  assertCleanSchema(node);
  return node;
}

export function websiteSchema() {
  const node = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.legalName,
    url: SITE.url,
    publisher: { '@type': 'Organization', name: SITE.legalName, url: SITE.url },
  };
  assertCleanSchema(node);
  return node;
}

export function softwareSchema() {
  const node = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Blue Roster',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: SITE.url,
    description:
      "Blue Roster checks who's certified, who's available, and who's already over overtime before a shift is offered. For logistics, manufacturing, healthcare, and fire departments.",
    publisher: { '@type': 'Organization', name: SITE.legalName, url: SITE.url },
  };
  assertCleanSchema(node);
  return node;
}

/** Figures stay on the page with an "Illustrative figures" note. They do not go into schema. */
function withoutStats(text: string): string {
  return text
    .split(/(?<=\.)\s+/)
    .filter((sentence) => !/under five minutes|under 5 minutes|4\.5|78%|zero license gaps|544|68 shifts|18 minutes|22 hours/i.test(sentence))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function breadcrumbSchema(crumbs: Crumb[]) {
  const node = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
  assertCleanSchema(node);
  return node;
}

export function faqSchema(items: FaqItem[]) {
  const mainEntity = items
    .map((item) => ({ q: item.q, a: withoutStats(item.a) }))
    .filter((item) => item.a.length > 0)
    .map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    }));
  const node = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity,
  };
  assertCleanSchema(node);
  return node;
}

export function aboutPageSchema(name: string, description: string, path = '/why-blue-roster') {
  const node = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name,
    description,
    url: abs(path),
    about: {
      '@type': 'Organization',
      name: SITE.legalName,
      url: SITE.url,
      foundingDate: '2019',
    },
  };
  assertCleanSchema(node);
  return node;
}

export function helpPageSchema(name: string, description: string) {
  const node = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: abs('/help'),
    isPartOf: { '@type': 'WebSite', name: SITE.legalName, url: SITE.url },
  };
  assertCleanSchema(node);
  return node;
}
