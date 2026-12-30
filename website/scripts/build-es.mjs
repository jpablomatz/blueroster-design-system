/**
 * Generates the Spanish (es-MX) static pages from the built English pages.
 * The English pages remain the source of layout and content.
 * Translations: src/i18n/es-MX.json. Routes: src/i18n/pages.json.
 * Usage: node scripts/build-es.mjs [--review /path/to/review.md]
 */
import * as parse5 from 'parse5';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const readJson = (p) => JSON.parse(readFileSync(join(root, p), 'utf8'));
const pages = readJson('src/i18n/pages.json');
const translated = new Set(pages);
const dict = new Map(Object.entries(readJson('src/i18n/es-MX.json')));
const startDict = new Map(Object.entries(readJson('src/i18n/start-es-MX.json')));
const legalDict = new Map(Object.entries(readJson('src/i18n/legal-es-MX.json')));
const SITE = 'https://blueroster.com';
// Flip to false only with Matz's approval of the Spanish version.
const SPANISH_NOINDEX = true;
const reviewIndex = process.argv.indexOf('--review');
const reviewPath = reviewIndex >= 0 ? process.argv[reviewIndex + 1] : null;

const hidden = /^\/(?:blog|post|careers|light-version|wip|book-online\/emails|service-page|help\/tags|help\/categories)(?:\/|$)/;
const subjects = {
  'Demo request — Blue Roster (45 minutes)': 'Solicitud de demo — Blue Roster (45 minutos) [ES]',
  'Contact request — Blue Roster': 'Solicitud de contacto — Blue Roster [ES]',
};

const norm = (s) => s.replace(/\s+/g, ' ').trim();
const get = (n, k) => n.attrs?.find((a) => a.name === k)?.value;
const set = (n, k, v) => {
  const a = n.attrs.find((x) => x.name === k);
  if (a) a.value = v;
  else n.attrs.push({ name: k, value: v });
};
const classes = (n) => (get(n, 'class') || '').split(/\s+/);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const esPath = (p) => (p === '/' ? '/es/' : '/es' + p);
const abs = (p) => SITE + p;
const config = readFileSync(join(root, 'src/config.ts'), 'utf8');
const noindexMatch = config.match(/export const SITE_NOINDEX\s*=\s*(true|false)\s*;/);
const previewMatch = config.match(/export const PREVIEW_ORIGIN\s*=\s*'([^']+)'\s*;/);
if (!noindexMatch || !previewMatch) throw new Error('Cannot read preview settings from src/config.ts');
const SITE_NOINDEX = noindexMatch[1] === 'true';
const PREVIEW_ORIGIN = previewMatch[1];
const seoUrl = (p) => (SITE_NOINDEX ? PREVIEW_ORIGIN : SITE) + p;
const fileFor = (p) => join(dist, p === '/' ? '' : p.slice(1), 'index.html');
const missing = new Map();
const used = new Set();

function walkFiles(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (dir === dist && name === 'es') continue;
      walkFiles(p, out);
    } else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

function all(n, fn, out = []) {
  if (fn(n)) out.push(n);
  for (const c of n.childNodes || []) all(c, fn, out);
  if (n.content) all(n.content, fn, out);
  return out;
}

function alternates(p) {
  return [
    ['en', seoUrl(p)],
    ['es-MX', seoUrl(esPath(p))],
    ['x-default', seoUrl(p)],
  ].map(([lang, href]) => '<link rel="alternate" hreflang="' + lang + '" href="' + esc(href) + '">').join('');
}

function switcher(en, es, current) {
  const item = (code, lang, href, label) =>
    '<a href="' + esc(href) + '" hreflang="' + lang + '" lang="' + lang + '" aria-label="' + label + '"' +
    (current === code ? ' aria-current="true"' : '') + '>' + code + '</a>';
  const label = current === 'ES' ? 'Idioma' : 'Language';
  return '<span class="lang-switch" role="group" aria-label="' + label + '" data-lang-switch>' +
    item('EN', 'en', en, 'English') +
    '<span class="lang-switch__sep" aria-hidden="true">/</span>' +
    item('ES', 'es-MX', es, 'Español (México)') +
    '</span>';
}

function localizeUrl(value) {
  if (!value) return value;
  const absolute = value.startsWith(SITE + '/') || value === SITE;
  if (!absolute && (!value.startsWith('/') || value.startsWith('//'))) return value;
  const url = new URL(value, SITE);
  const path = url.pathname === '/' ? '/' : url.pathname.replace(/\/$/, '');
  if (!translated.has(path)) return value;
  const out = esPath(path) + url.search + url.hash;
  return absolute ? SITE + out : out;
}

const review = new Map();

function selectLanguage(doc, lang) {
  for (const n of all(doc, (n) => {
    const only = get(n, 'data-lang-only');
    return only !== undefined && only !== lang;
  })) {
    const parent = n.parentNode;
    if (parent) parent.childNodes.splice(parent.childNodes.indexOf(n), 1);
  }
  for (const n of all(doc, (n) => get(n, 'data-lang-only') !== undefined)) {
    n.attrs = n.attrs.filter((a) => a.name !== 'data-lang-only');
  }
}

function translatePage(p, html) {
  const doc = parse5.parse(html);
  selectLanguage(doc, 'es');
  const entries = new Map();
  review.set(p, entries);

  function tr(value) {
    const key = norm(value);
    if (!key) return value;
    if (p === '/start' && startDict.has(key)) {
      const es = startDict.get(key);
      entries.set(key, es);
      const lead = value.match(/^\s*/)[0];
      const tail = value.match(/\s*$/)[0];
      return lead + es + tail;
    }
    if (['/privacy', '/cookies', '/contact', '/book-online'].includes(p) && legalDict.has(key)) {
      const es = legalDict.get(key);
      entries.set(key, es);
      const lead = value.match(/^\s*/)[0];
      const tail = value.match(/\s*$/)[0];
      return lead + es + tail;
    }
    if (!dict.has(key)) {
      if (!missing.has(key)) missing.set(key, new Set());
      missing.get(key).add(p);
      return value;
    }
    used.add(key);
    const es = dict.get(key);
    entries.set(key, es);
    const lead = value.match(/^\s*/)[0];
    const tail = value.match(/\s*$/)[0];
    return lead + es + tail;
  }

  function localizeSchema(v) {
    if (Array.isArray(v)) return v.map(localizeSchema);
    if (!v || typeof v !== 'object') return v;
    const out = {};
    const type = v['@type'];
    for (const [k, val] of Object.entries(v)) {
      if (typeof val === 'string' && ['name', 'description', 'text', 'headline', 'caption'].includes(k)) {
        out[k] = tr(val);
      } else if (typeof val === 'string' && k === 'item') {
        out[k] = localizeUrl(val);
      } else if (typeof val === 'string' && k === 'url' && type === 'AboutPage') {
        out[k] = localizeUrl(val);
      } else {
        out[k] = localizeSchema(val);
      }
    }
    if (['AboutPage', 'FAQPage', 'WebPage'].includes(type)) out.inLanguage = 'es-MX';
    return out;
  }

  function visit(n) {
    if (n.tagName === 'style') return;
    if (classes(n).includes('material-icons-outlined')) return;

    if (n.tagName === 'script') {
      if (get(n, 'type') === 'application/ld+json') {
        const data = JSON.parse(n.childNodes.map((c) => c.value).join(''));
        // Rebuilt below from the visible Spanish FAQ.
        if (p === '/checker' && data['@type'] === 'FAQPage') return;
        const text = JSON.stringify(localizeSchema(data)).replace(/</g, '\\u003c');
        n.childNodes = [{ nodeName: '#text', value: text, parentNode: n }];
      }
      return;
    }

    if (n.attrs) {
      if (n.tagName === 'html') set(n, 'lang', 'es-MX');

      // Keep submitted values stable for analytics and questionnaire prefill.
      if (n.tagName === 'option' && get(n, 'value') === undefined) {
        set(n, 'value', n.childNodes.map((c) => c.value || '').join(''));
      }

      for (const a of [...n.attrs]) {
        if (['alt', 'aria-label', 'placeholder', 'title', 'aria-description'].includes(a.name)) {
          a.value = tr(a.value);
        }
      }

      if (n.tagName === 'meta') {
        const key = get(n, 'name') || get(n, 'property');
        if (['description', 'og:title', 'og:description'].includes(key)) set(n, 'content', tr(get(n, 'content')));
        if (key === 'og:url') set(n, 'content', abs(esPath(p)));
      }
      if (n.tagName === 'link' && get(n, 'rel') === 'canonical') set(n, 'href', seoUrl(esPath(p)));

      if (n.tagName === 'a' && get(n, 'href')) {
        const href = get(n, 'href');
        const next = localizeUrl(href);
        set(n, 'href', next);
        if (next === href && href.startsWith('/') && !href.startsWith('//') && !/\.[a-z0-9]+(?:$|[?#])/i.test(href)) {
          set(n, 'hreflang', 'en');
        }
      }

      if (n.tagName === 'input' && get(n, 'name') === '_subject') {
        const en = get(n, 'value');
        if (!subjects[en]) throw new Error('Missing Spanish form subject: ' + en);
        set(n, 'value', subjects[en]);
        entries.set(en, subjects[en]);
      }

      if (n.tagName === 'track' && get(n, 'src') === '/assets/video/bob-video4.en.vtt') {
        const enTrack = parse5.parseFragment('<track kind="captions" srclang="en" label="English" src="/assets/video/bob-video4.en.vtt">').childNodes[0];
        set(n, 'src', '/assets/video/bob-video4.es-MX.vtt');
        set(n, 'srclang', 'es-MX');
        set(n, 'label', 'Español (México)');
        set(n, 'default', '');
        const parent = n.parentNode;
        enTrack.parentNode = parent;
        parent.childNodes.splice(parent.childNodes.indexOf(n) + 1, 0, enTrack);
      }
    }

    if (n.nodeName === '#text') {
      n.value = tr(n.value);
      // Keep a trailing link arrow on the same line as the preceding word.
      if (n.parentNode?.tagName === 'a') n.value = n.value.replace(/ (→|←)/g, '\u00a0$1');
    }
    for (const c of [...(n.childNodes || [])]) visit(c);
    if (n.content) visit(n.content);
  }

  // Light is not available on the Spanish questionnaire.
  if (p === '/start') {
    for (const input of all(doc, (n) => n.tagName === 'input' && get(n, 'name') === 'path' && get(n, 'value') === 'light')) {
      const label = input.parentNode;
      label.parentNode.childNodes.splice(label.parentNode.childNodes.indexOf(label), 1);
    }
  }

  visit(doc);

  for (const nav of all(doc, (n) => n.tagName === 'nav' && (classes(n).includes('nav-main') || classes(n).includes('nav-mobile')))) {
    appendFragment(nav, switcher(p, esPath(p), 'ES'));
  }
  const head = all(doc, (n) => n.tagName === 'head')[0];
  // Spanish remains unindexed independently until Matz approves this translation.
  if (SPANISH_NOINDEX) {
    const robots = all(head, (n) => n.tagName === 'meta' && get(n, 'name') === 'robots')[0];
    if (robots) set(robots, 'content', 'noindex, nofollow');
    else appendFragment(head, '<meta name="robots" content="noindex, nofollow">');
  }
  appendFragment(head, alternates(p) + '<meta property="og:locale" content="es_MX"><meta property="og:locale:alternate" content="en_US">');

  for (const area of all(doc, (n) => n.tagName === 'header' || n.tagName === 'footer' || n.tagName === 'nav')) {
    for (const a of all(area, (n) => n.tagName === 'a')) {
      const href = get(a, 'href') || '';
      if (href.startsWith('/') && hidden.test(href)) throw new Error(esPath(p) + ' links to hidden page ' + href);
    }
  }
  if (p === '/checker') {
    const textOf = (n) => n.nodeName === '#text' ? n.value : (n.childNodes || []).map(textOf).join('');
    const items = all(doc, (n) => n.tagName === 'article' && classes(n).includes('ck-faq__item'));
    const mainEntity = items.map((item) => ({
      '@type': 'Question',
      name: norm(textOf(all(item, (n) => n.tagName === 'h3')[0])),
      acceptedAnswer: {
        '@type': 'Answer',
        text: norm(textOf(all(item, (n) => n.tagName === 'p')[0])),
      },
    }));
    for (const script of all(doc, (n) => n.tagName === 'script' && get(n, 'type') === 'application/ld+json')) {
      const data = JSON.parse(textOf(script));
      if (data['@type'] === 'FAQPage') {
        data.mainEntity = mainEntity;
        data.inLanguage = 'es-MX';
        script.childNodes = [{ nodeName: '#text', value: JSON.stringify(data).replace(/</g, '\\u003c'), parentNode: script }];
      }
    }
  }
  return parse5.serialize(doc);
}

function appendFragment(parent, html) {
  const frag = parse5.parseFragment(html);
  for (const c of [...frag.childNodes]) {
    c.parentNode = parent;
    parent.childNodes.push(c);
  }
}

// Always start from the English build. The build script runs Astro first.
const english = new Map(pages.map((p) => [p, readFileSync(fileFor(p), 'utf8')]));
const spanish = new Map();
for (const [p, html] of english) {
  if (html.includes('data-lang-switch')) throw new Error('Already localized. Run the full build.');
  spanish.set(p, translatePage(p, html));
}

if (missing.size) {
  console.error('Missing Spanish translations:');
  for (const [key, ps] of missing) console.error('  ' + JSON.stringify(key) + ' (' + [...ps].join(', ') + ')');
  process.exit(1);
}

for (const [p, html] of spanish) {
  const file = fileFor(esPath(p));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// Add alternates and the language switcher to English pages without rewriting the rest.
let englishCount = 0;
for (const file of walkFiles(dist)) {
  const html = readFileSync(file, 'utf8');
  if (/http-equiv=["']refresh["']/i.test(html)) continue;
  const rel = relative(dist, file).split(sep).join('/');
  const p = rel === 'index.html' ? '/' : '/' + rel.replace(/\/index\.html$/, '').replace(/\.html$/, '');
  const hasPair = translated.has(p);
  const doc = parse5.parse(html, { sourceCodeLocationInfo: true });
  const patches = [];
  for (const n of all(doc, (n) => get(n, 'data-lang-only') !== undefined)) {
    const loc = n.sourceCodeLocation;
    if (!loc) throw new Error('Cannot locate language-specific element in ' + rel);
    if (get(n, 'data-lang-only') === 'en') {
      const attr = loc.attrs['data-lang-only'];
      patches.push({ at: attr.startOffset, end: attr.endOffset + (html[attr.endOffset] === ' ' ? 1 : 0), text: '' });
    } else {
      let parent = n.parentNode;
      let nested = false;
      while (parent) {
        if (parent.attrs && get(parent, 'data-lang-only') === 'es') nested = true;
        parent = parent.parentNode;
      }
      if (!nested) patches.push({ at: loc.startOffset, end: loc.endOffset, text: '' });
    }
  }
  for (const nav of all(doc, (n) => n.tagName === 'nav' && (classes(n).includes('nav-main') || classes(n).includes('nav-mobile')))) {
    const end = nav.sourceCodeLocation?.endTag;
    if (!end) throw new Error('Cannot locate navigation in ' + rel);
    patches.push({ at: end.startOffset, text: switcher(p, hasPair ? esPath(p) : '/es/', 'EN') });
  }
  if (hasPair) {
    const head = all(doc, (n) => n.tagName === 'head')[0];
    patches.push({
      at: head.sourceCodeLocation.endTag.startOffset,
      text: alternates(p) + '<meta property="og:locale" content="en_US"><meta property="og:locale:alternate" content="es_MX">',
    });
  }
  let out = html;
  for (const patch of patches.sort((a, b) => b.at - a.at)) out = out.slice(0, patch.at) + patch.text + out.slice(patch.end ?? patch.at);
  writeFileSync(file, out);
  englishCount++;
}

// Mirror existing sitemap entries only; pages excluded in English stay excluded.
const sitemapFile = join(dist, 'sitemap.xml');
let sitemap = readFileSync(sitemapFile, 'utf8');
const additions = [];
if (SITE_NOINDEX || SPANISH_NOINDEX) {
  sitemap = sitemap.replace(/[ \t]*<url><loc>([^<]+)<\/loc>[\s\S]*?<\/url>[ \t]*\r?\n?/g, (entry, loc) => {
    const p = new URL(loc).pathname;
    return (p === '/es' || p.startsWith('/es/')) && p !== '/es/checker' ? '' : entry;
  });
} else {
  for (const m of sitemap.matchAll(/<url><loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g)) {
    const p = new URL(m[1]).pathname.replace(/\/$/, '') || '/';
    if (translated.has(p)) additions.push('  <url><loc>' + abs(esPath(p)) + '</loc>' + m[2] + '</url>');
  }
  sitemap = sitemap.replace('</urlset>', additions.join('\n') + '\n</urlset>');
}
writeFileSync(sitemapFile, sitemap);

if (reviewPath) {
  const cell = (s) => s.replace(/\|/g, '\\|').replace(/\n/g, ' ');
  const lines = [
    '# Blue Roster — Revisión de copy es-MX',
    '',
    'Estado: pendiente de revisión por copywriting y de aprobación de Matz. Solo preview, noindex.',
    '',
    'Traducción del sitio en inglés. Los nombres de producto y de pantallas se conservan en inglés. Teléfono y dirección sin cambios. No se agregaron estadísticas ni precios.',
    '',
    'Nota para revisión: se conservó **Integrated Communication** en inglés porque el nombre de esta función está pendiente de decisión.',
    '',
  ];
  const common = new Set();
  const first = review.get('/');
  for (const key of first.keys()) {
    if ([...review.values()].every((m) => m.has(key))) common.add(key);
  }
  const table = (rows) => {
    lines.push('| English | Español (México) |', '| --- | --- |');
    for (const [en, es] of rows) lines.push('| ' + cell(en) + ' | ' + cell(es) + ' |');
    lines.push('');
  };
  lines.push('## Elementos compartidos', '');
  table([...common].map((k) => [k, first.get(k)]));
  lines.push('## Mensajes dinámicos de los formularios', '');
  table([
    ['Please enter your name.', dict.get('Please enter your name.')],
    ['Please enter a valid work email.', dict.get('Please enter a valid work email.')],
  ]);
  for (const [p, entries] of review) {
    lines.push('## ' + p + ' → ' + esPath(p), '');
    table([...entries].filter(([k]) => !common.has(k)));
  }
  lines.push('## Subtítulos del video', '');
  const cues = (file) => readFileSync(file, 'utf8').trim().split(/\n\s*\n/).slice(1)
    .map((block) => block.split('\n').slice(1).join(' '));
  const enCues = cues(join(root, 'public/assets/video/bob-video4.en.vtt'));
  const esCues = cues(join(root, 'public/assets/video/bob-video4.es-MX.vtt'));
  table(enCues.map((en, i) => [en, esCues[i] || '']));
  writeFileSync(resolve(reviewPath), lines.join('\n'));
  console.log('Review document written to ' + resolve(reviewPath));
}

const unused = [...dict.keys()].filter((k) => !used.has(k));
if (unused.length) console.warn('Unused Spanish translations: ' + unused.length);
console.log('Spanish pages generated: ' + spanish.size + '. English pages with language switcher: ' + englishCount + '.');
