import { defineConfig } from 'astro/config';
import redirects from './data/redirects/redirects.json' with { type: 'json' };

/**
 * Host-agnostic static build.
 * Redirects are mirrored from data/redirects/redirects.json so `dev` and `build`
 * honor the same map. Host rewrite files (Firebase, Netlify, Vercel, nginx)
 * stay in data/redirects/ as data. This project does not add hosting config.
 * `/index.html` → `/` stays in those data files only. Astro cannot emit it,
 * because the home page already writes dist/index.html.
 *
 * Canonical host (www vs apex) is still an open decision. The data layer uses
 * https://blueroster.com. TODO: confirm before Search Console.
 */
const redirectMap = Object.fromEntries(
  redirects
    .filter((row) => row.from !== '/index.html')
    .map((row) => [row.from, row.to]),
);

export default defineConfig({
  site: 'https://blueroster.com',
  output: 'static',
  trailingSlash: 'never',
  redirects: redirectMap,
  vite: {
    server: {
      fs: {
        allow: ['..'],
      },
    },
  },
});
