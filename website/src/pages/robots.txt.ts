import type { APIRoute } from 'astro';
import { SITE_NOINDEX } from '../config';

// robots.txt is generated so it follows SITE_NOINDEX in src/config.ts.
const LIVE = `# AI-crawler rules are Pendiente. GPTBot, ClaudeBot, and PerplexityBot are not blocked.
# noindex pages are left out of the sitemap. robots noindex is set on those pages.

User-agent: *
Allow: /

User-agent: PetalBot
Disallow: /

User-agent: dotbot
Crawl-delay: 10

User-agent: AhrefsBot
Crawl-delay: 10

Sitemap: https://blueroster.com/sitemap.xml
`;

const PRELAUNCH = `# Pre-launch: SITE_NOINDEX is true in src/config.ts. Nothing is indexed.
User-agent: *
Disallow: /
`;

export const GET: APIRoute = () =>
  new Response(SITE_NOINDEX ? PRELAUNCH : LIVE, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
