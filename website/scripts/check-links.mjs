/**
 * Fail if any internal link in dist/ does not resolve to a built file,
 * or if a hash does not match an id on the target page.
 * External, tel, and mailto links are ignored.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else if (name.endsWith('.html')) out.push(path);
  }
  return out;
}

function fileFor(pathname) {
  const clean = decodeURIComponent(pathname.split('?')[0].split('#')[0]);
  const rel = clean.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!rel) return join(dist, 'index.html');
  const candidates = [
    join(dist, rel),
    join(dist, `${rel}.html`),
    join(dist, rel, 'index.html'),
  ];
  return candidates.find((path) => existsSync(path) && statSync(path).isFile()) || null;
}

function idsIn(html) {
  const ids = new Set();
  const re = /\sid=["']([^"']+)["']/g;
  let match;
  while ((match = re.exec(html))) ids.add(match[1]);
  return ids;
}

if (!existsSync(dist)) {
  console.error('dist/ is missing. Run npm run build first.');
  process.exit(1);
}

const pages = walk(dist);
const htmlByFile = new Map(pages.map((file) => [file, readFileSync(file, 'utf8')]));
const failures = [];

for (const file of pages) {
  const html = htmlByFile.get(file);
  const hrefs = [...html.matchAll(/href=["']([^"']+)["']/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) continue;
    if (/^https?:\/\//i.test(href)) continue;
    const url = new URL(href, 'https://blueroster.local/');
    const target = fileFor(url.pathname);
    const from = file.slice(dist.length).split(sep).join('/');
    if (!target) {
      failures.push(`${from} → ${href} (no page)`);
      continue;
    }
    if (url.hash) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (!id) continue;
      const ids = idsIn(htmlByFile.get(target));
      if (!ids.has(id)) failures.push(`${from} → ${href} (missing #${id})`);
    }
  }
}

for (const file of pages) {
  const html = htmlByFile.get(file);
  if (/http-equiv=["']refresh["']/i.test(html)) continue;
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  const from = file.slice(dist.length).split(sep).join('/');
  if (h1 !== 1) failures.push(`${from} has ${h1} h1 elements`);
  if (/"offers"\s*:/.test(html) || /aggregateRating/.test(html)) {
    failures.push(`${from} includes offers or aggregateRating`);
  }
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n');
  if (/78%|4\.5 h|under 5 minutes|100% OSHA|zero license gaps|544|68 shifts|18 minutes|22 hours/i.test(ld)) {
    failures.push(`${from} JSON-LD still contains a figure`);
  }
}

if (failures.length) {
  console.error(`Internal link check failed (${failures.length}):`);
  for (const line of failures) console.error(`  ${line}`);
  process.exit(1);
}

console.log(`Internal link check passed (${pages.length} pages).`);
