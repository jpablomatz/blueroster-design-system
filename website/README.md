# Blue Roster marketing site — Phase 1 local handoff

Static site for the in-house team. Nothing here is deployed. There is no hosting config, no domain setup, no API keys, and no paid service.

The team reviews this build before any publishing. Placeholders below are the local developers' responsibility.

## Run it on a Mac

1. Install Node.js 22 (or 20). Confirm with `node -v`.
2. Clone the design-system repo and enter the site:

```bash
git clone https://github.com/jpablomatz/blueroster-design-system.git
cd blueroster-design-system/website
npm install
npm run dev
```

3. Open [http://localhost:4321](http://localhost:4321).

Show it on the local network for team QA:

```bash
npm run dev -- --host
```

Astro prints a `Network` URL. Other machines on the same network can open that URL.

Build the static files (also runs the internal link check):

```bash
npm run build
npm run preview
```

Output is `website/dist/`. Host-agnostic HTML, CSS, and JS. Run the link check on its own with `npm run check:links` after a build. It fails if any internal `href` 404s, a hash has no matching `id`, a page does not have exactly one `h1`, or JSON-LD contains `offers` or `aggregateRating`. `/index.html` → `/` is in `data/redirects/` for the host. Astro does not emit that one redirect, because the home page already uses `dist/index.html`.

## Structure

| Path | Role |
|---|---|
| `src/pages/` | Routes. One H1 each. |
| `src/layouts/Base.astro` | Header, footer, loader, consent, JSON-LD slot. |
| `src/styles/global.css` | Layout. Side inset is `--gutter`, which is `--mkt-grid-margin` (20px below 768). Hero overlay uses `--mkt-hero-overlay`. |
| `src/config.ts` | Empty analytics IDs, empty form endpoints, `quiz_light_option`. |
| `src/islands/quiz.ts` | Questionnaire. The only interactive flow. |
| `src/islands/site.ts` | Attribution, consent, dataLayer, forms. |
| `src/data/pillars.json` | 13 pillars, from Hemmingway `pages-clean`. |
| `content/sources/` | Copy and SPECS, kept next to the code. |
| `public/` | Images, `robots.txt`, `sitemap.xml`, `llms.txt`, favicon. |
| `data/redirects/` | Existing redirect files, kept as data. `astro.config.mjs` mirrors them so local URLs redirect. No Firebase, Netlify, or Vercel config is added. |
| `docs/site-flow-handoff.png` | Alex's flow diagram. |
| `docs/demo-emails.md` | Email copy draft. Same text as `/book-online/emails`. |

Design system folders are not modified except one approved token in `tokens/marketing.css`: `--mkt-hero-overlay: #04142E`.

## Where copy and tokens come from

- Layout and motion: `content/sources/SPECS.md` (Alex, Hybrid v2). SPECS wins over other sources except this brief.
- Home story: `content/sources/copy-new/storytelling-landing-v2-hemmingway.md`. H1 is option A.
- Industries, hub, pillars, FAQ: `content/sources/copy-new/pages-clean/`. Unsourced numbers stay as visible `[Pendiente]` notes. Invented testimonials are removed.
- Contact, 404, closing: `content/sources/copy-new/redo-copy-v1-hemmingway.md`.
- Questionnaire and WIP: `content/sources/copy-new/quiz-and-wip-v1-hemmingway.md` v1.1, routing from SPECS.
- Titles and meta: Neil B2. Pillar `<title>` strings are a PROPOSAL (keyword research is open).
- Color, type, spacing: `tokens/marketing.css` (`--mkt-*`). Type is Inter, self-hosted. Icons are Material Icons Outlined. Product mockups keep their own look. Mobile side margin is one token, `--mkt-grid-margin` (20px below 768), aliased as `--gutter` in `global.css`. The Home quiz band, the hero, the header, and every `.wrap` use it. There is no 16px page inset.

### Color

Styleguide **Primary/Dark** is `#064DB7`, token `--br-primary-dark` (7.63:1 on white). The Book a demo button uses that background with a white label (`--br-on-primary`). Links and small blue text on white use the same token.

Styleguide **Primary/Default** `#1E75F6` (`--br-primary`) is brand only: logo artwork, icons, illustrations, and large text. It is not used for button labels or small text.

On the navy closing band the button is white with navy text, so the control stays visible on `#002458`.

Header is approved: solid white, sticky, bottom border, shadow after 8px of scroll. `scroll-padding-top` equals the header height so keyboard focus is not hidden under it (WCAG 2.2 SC 2.4.11). Header text and the Book a demo label meet 4.5:1 (navy or `#121212` on white, white on `#064DB7`).

## Questionnaire

`quiz_light_option` in `src/config.ts` is a boolean. **Default is `false` (owner decision).**

| `quiz_light_option` | `quiz_light_early_access` | What Q3 does |
|---|---|---|
| `false` (default) | ignored | Step 3 of 3. One option, "Book a demo", preselected. `quiz_q3` sends `path: "demo"`. |
| `true` | `false` | Former A. Light is visible and the result goes to `/book-online` with the placeholder "Light → Book a demo (demo video later)". |
| `true` | `true` | Former C. Light goes to `/light-version`. Needs a final name, a privacy notice, and a leads mailbox before it is real. |

Q2 fallback (SPECS): if the pain or the anchor is missing, the "read the page" link goes to the top of the industry or hub page. That is not a fourth pain.

## Pages

Indexable (in `sitemap.xml`): `/`, `/manufacturing`, `/logistics`, `/healthcare`, `/active-scheduling`, 13 pillars, `/contact`, `/faq`, `/video`, `/why-blue-roster`.

`noindex`, not in the sitemap: `/start`, `/light-version`, `/book-online`, `/book-online/emails`, `/wip`, `/help` and the other work-in-progress routes, `/404`.

One H1 per page. JSON-LD is Organization, WebSite, and SoftwareApplication on Home (no `offers`, no `aggregateRating`), FAQPage on Home, FAQ, and pillars, and BreadcrumbList on inner pages.

The proof strip shows exactly three figures (78% of swaps without a supervisor, under 5 minutes to fill a shift, 4.5 h saved every week) and one "Illustrative figures" note under the strip. "Example: 544 lost hours = 68 shifts" sits outside that strip, with its own note. Labels and the note use `--mkt-neutral-gray-600`, which is `#535353` (Neutral/Default). The same hex is `--br-neutral` and `--mkt-text-muted`. They are not in JSON-LD. In `llms.txt` they sit only under "Illustrative figures (not yet sourced)". `llms.txt` is still pending approval. There are no testimonials. The credibility line above the strip is confirmed: "Built by shift scheduling consultants with 40+ years in the field." The consulting firm is not named.

## Home H1

`HOME_H1` in `src/config.ts` is `'A' | 'B' | 'C'` from Hemmingway storytelling v2. **Default is `C`** ("Look around. Someone just called out."). The hero sub ends `In&nbsp;under&nbsp;5&nbsp;minutes.` so the whole phrase stays on one line. There is no illustrative note under the sub: that phrase is engine time. Home still has exactly one `h1`.

## Home hero

`src/components/Hero.astro` is the interim hero, in the shape of the live blueroster.com hero: headline, support line, Book a demo, the operations-control-room photo from the asset library, and the live industry line as text (not links). Props are `h1`, `sub`, `imageSrc`, and `imageAlt`. Home renders `<Hero {...HOME_HERO} />`, so a later Blue Men hero replaces that one line. Restyle `Hero.astro`. Button fill is `--br-primary-dark` (`#064DB7`). Final art direction is still István and Alex. The illustration may sit near the header logo when that art arrives.

## Motion

Scroll-driven animation (`animation-timeline: view()`) is only inside `@supports`. No polyfill. Outside that block, elements stay in their final state. `prefers-reduced-motion: reduce` turns off float, parallax, and card motion. The loader does not fade under reduced motion. It shows only if the document is still loading, for at most 1.2s.

## Analytics

IDs live in `src/config.ts` and start empty. GTM (which would load GA4) and the LinkedIn Insight Tag do not load while the IDs are empty, and they do not load before consent. `dataLayer` pushes still run.

UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`), `lead_id`, and `landing_url` are stored in `sessionStorage` and copied into hidden fields on the questionnaire, contact, demo, and waitlist forms. Form endpoints are empty strings. The browser does not POST anywhere.

### Naming conflicts (SPECS and Neil B1)

Both names are pushed so neither instrument is dropped.

| Moment | SPECS | Neil B1 |
|---|---|---|
| CTA | `cta`, `location` | `cta_label`, `cta_location`, `page_type` |
| Start | `quiz_start` when a start control is clicked | also on the quiz Start button |
| Step | `quiz_step` when a step is shown | same event, with `answer` after Q1 and Q2 |
| Answers | `quiz_q1`, `quiz_q2`, `quiz_q3` | `quiz_path_select` when Q3 is answered |
| Result | `quiz_result` | `quiz_complete` (no team size; that question is not in the 3-step quiz) |
| Demo | `demo_booked` only after a real success, which this preview never reaches | `demo_start` when Book a demo is clicked |
| Contact | `contact_submit` with `placeholder: true` while the endpoint is empty | `industry` |
| Light | `light_waitlist_submit` without the email value | — |
| Other | `faq_expand`, `video_play`, `scroll_depth` at 50 and 90 | same |

`video_complete` is not fired. There is no video file.

## Demo decision (`/book-online`)

Book a demo lands here. The form is a disabled preview: contact fields plus a static date/time composition (`br-single-datepicker` and `br-time-selector` shapes). Mobiscroll is not loaded. Submit does not fire `demo_booked`.

On a real success the team should:

1. Email jpmartinez@blueroster.com with the appointment and the contact details.
2. Email the prospect a confirmation with an `.ics` invite.
3. Fire `demo_booked` only after that success.

Copy: [demo email draft](/book-online/emails) and `docs/demo-emails.md`.

Three ways to build it:

| Option | Pros | Cons |
|---|---|---|
| (a) Own form + own email sending | No scheduler vendor. Both emails and the `.ics` stay in the team's stack. `demo_booked` can fire from the team's own success response. | The team owns deliverability, SPF/DKIM, time zones, and the calendar invite. |
| (b) Cal.com | Scheduling, time zones, and invites already exist. | External account. `demo_booked` still has to be wired from their webhook. The privacy notice has to name the processor. Not connected here. |
| (c) Firebase (Cloud Functions + Trigger Email) | Likely host. A function can write the mail document and attach the `.ics`. | The extension still needs a mail transport. Secrets stay out of this repo. Hosting is still the developers' choice. |

## PROPOSAL

- The whole Hybrid v2 page is still a proposal until art direction locks.
- `br-*` markup is a static composition. The Angular Storybook source is not in this repo. Classes follow `components/`.
- Tablet (768–1199) uses the desktop grid at two columns. SPECS has no tablet frame. Figures sit at 70% scale there.
- "Checking phone" in How it works is the Standing tablet pose. No phone pose shipped with this handoff.
- Blue Man figures are labeled placeholders. The pose kit was not in the image drop.
- Home hero is a labeled placeholder for the future Blue Men map.
- Core-message cards replace invented testimonials.
- Pillar `<title>` keywords are proposed, not from a keyword study.
- Hub subcopy ("Scheduling that checks before you call.") is Neil A6.
- Contact fields are `br-input`, `br-select`, `br-textarea`, `br-button`. The Figma note mentioned marketing fields; this maps them to Legacy components. `br-textarea` is in the design-system inventory.
- Demo date/time picker is a non-functional composition, not Mobiscroll.
- Loader is a static logo. Animation is pending.
- `/why-blue-roster` is a short page so `/blank` has a real target. A full Why page was not in the Phase 1 frames.
- Early-access success copy is shown, and the page says the submit was not stored.

## Placeholders for local developers

The site is for review before publishing. Each row is something this handoff does not finish.

| Placeholder | Where it is linked | What is still missing |
|---|---|---|
| Home map hero | `/` hero | Blue Men map art (office, logistics, manufacturing, healthcare, and the other sectors). The art may sit near the header logo. The frame does not lock a clearance. |
| Rooster animation · home | Home, `data-rooster-slot="home"` | Position TBD by marketing and art direction. The slot is empty. |
| Rooster animation · quiz calculating | `/start`, `data-rooster-slot="quiz-calculating"` | Empty slot during the ~1.5 s calculating step. Skipped under reduced motion. Fallback is the static logo. |
| Rooster animation · first visit | `data-rooster-slot="first-visit-loader"` | Empty slot on the first page view of a session (`sessionStorage` key `br-loader-seen`). Skipped under reduced motion. Fallback is the static logo. |
| Blue Man poses | Home, industries, quiz result, WIP, 404, closing | Pose files. Figures are labeled placeholders. |
| Product video | `/video` | Final cut. "Twenty seconds." stays hidden. `video_complete` is not fired. |
| Why Blue Roster | Header, footer, `/blank` redirect | A full page. Current page is the central message only. |
| FAQ | Header, footer, Home | Source of the three stats, setup-time number, overtime number, demo length. Comparison questions do not name other products. |
| Help center | Header, footer → `/help` | Help content, search, and the category/tag/post articles. All of those routes use the WIP page. |
| Privacy | Footer, contact | Legal text. The WIP page is not a policy. |
| Terms | Footer → `/terms` | Terms, governing law, entity name. |
| Cookies | `/cookies` | Cookie list and the consent decision for EU/CA traffic. |
| Accessibility statement | `/accessibility` | WCAG statement and a contact for issues. |
| Security | `/security` | Real practices only. No invented certifications. |
| Careers, blog | `/careers`, `/blog` | Decision to publish them. Both are WIP. |
| Contact form | `/contact` | Endpoint, leads mailbox, confirmed response time. Valid submit shows the fail state and does not send. |
| Demo scheduler | Header and every "Book a demo" → `/book-online` | Choice of (a) own mail, (b) Cal.com, or (c) Firebase. Duration, reply-to, email legal footer. Submit is disabled. |
| Demo emails | `/book-online/emails` | Approval, reply-to mailbox, legal footer. |
| Light early access | `/light-version` | Final name of Light, privacy notice, leads mailbox. Hidden in the quiz while `quiz_light_option` is false. |
| Work in progress | `/wip?page=Name`, and the slugs in `src/data/wip.ts` | Real page for that name. `?page=` is read in the browser and written into the sentence. |
| Analytics | Consent banner, `src/config.ts` | GTM id, LinkedIn partner id, consent tool. Empty ids load nothing. |
| Loader animation | First paint, if the document is still loading | Matz / James Baxter animation. Static logo for now. |
| Illustrative figures | Proof strip, industry cards, pillars, quiz result, demo bullets, one FAQ answer | No citable source yet. Labelled on the page. Not in JSON-LD. |
| 8 vs 13 pillars | Hub and Home | Open on the flow diagram. This build ships 13. |
| Industries without a page | Not linked | Security, Facilities, Retail & Food Service. |
| Social profiles | Footer | Confirm the live LinkedIn, Facebook, and Instagram URLs. |
| Canonical host | `<link rel="canonical">`, sitemap | www vs apex. Data uses `https://blueroster.com`. |
| Redirect targets `/news` and `/projects` | `data/redirects/` | Proposed target is `/`. |

## Open questions

- Leads mailbox and reply-to (not the same decision as the demo inbox named in the brief).
- Final name of Light. `quiz_light_option` stays false until someone turns it on.
- 8 vs 13 pillars. Built as 13.
- Legal texts: privacy, terms, cookies, accessibility, security.
- Demo length, and which of (a) (b) (c) sends the mail.
- Email legal footer (physical address in the message, privacy link).
- Which logo file is final. Header uses the design-system full logo. Footer uses the knockout file.
- Home hero art. The interim hero is `Hero.astro`. The Blue Men map may sit near the logo. `HOME_H1` is temporarily `C`.
- A source for the figures. Until then they stay labelled "Illustrative figures".
- Keyword titles for the 13 pillars.
- Whether `/news` and `/projects` should keep redirecting to `/`.
- AI-crawler rules. `llms.txt` is pending approval and is not a reason to block GPTBot, ClaudeBot, or PerplexityBot.

## Hosting

Likely Firebase Hosting. The developers decide. `dist/` is plain static output. Redirect data is in `data/redirects/` (`redirects.json`, `_redirects`, `vercel.json`) for whoever wires the host. This repo does not add `firebase.json` or any other hosting config.

## Site flow

[Site flow · Handoff](https://www.figma.com/design/95vgcOmJbHpvSOiLvybtZj/?node-id=1269-437)

![Site flow handoff](docs/site-flow-handoff.png)

Figma file `95vgcOmJbHpvSOiLvybtZj`, page Hybrid v2 (PROPOSAL), node `1254:98`. The PNGs in the design drop are the visual target. Layout is still under art direction, so section order lives in the page components and is meant to be easy to move.


## Spanish (es-MX) preview

The production build generates Spanish pages under `/es/` after Astro builds the English pages.
- `src/i18n/pages.json`: English routes that have a Spanish version.
- `src/i18n/es-MX.json`: English-to-Spanish dictionary. The build fails if a translated page contains text without a translation.
- `scripts/build-es.mjs`: generates the pages, hreflang alternates, language switcher and sitemap entries.
- Spanish pages are available in the static build (`npm run build` and `npm run preview`), not in the Astro dev server.
- To export a bilingual review document, run `npx astro build && node scripts/build-es.mjs --review /path/to/ES-MX-copy-review.md`.
- Spanish pages stay noindex through `SPANISH_NOINDEX` in `scripts/build-es.mjs` until Matz approves them.
