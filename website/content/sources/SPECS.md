# Blue Roster — Hybrid v2 · SPECS (for Gallo)

Status: **PROPOSAL** (Matz approves). Figma file `95vgcOmJbHpvSOiLvybtZj`, page **Hybrid v2 (PROPOSAL)** `1254:98`.
Source: Matz's adjusted hybrid "Home · Storytelling · Desktop" `1222:8667` (page `1205:2830`). It was duplicated and left untouched. BR-Logo, Design Legacy and Styleguide were not touched. Old layers are hidden, not deleted. Nothing is published.

## 1. Layout node IDs & breakpoints

| Frame | Desktop (1440) | Mobile (390) |
|---|---|---|
| Home | 1254:100 | 1254:817 |
| Manufacturing | 1254:214 | 1254:1157 |
| Logistics | 1254:355 | 1254:1280 |
| Healthcare | 1254:495 | 1254:1403 |
| Contact | 1254:634 | 1267:5146 (page ends form → footer) |
| Contact mobile · Form states (spec) | — | 1271:121 (separate spec frame below Contact M; the in-flow copy 1267:5193 is hidden) |
| Video | 1254:738 | 1267:5415 |
| Quiz · Entry | 1260:1464 | 1267:5083 |
| Quiz · Q1 Industry | 1260:1520 | 1260:1875 |
| Quiz · Q2 Pain | 1260:1595 | 1267:4940 |
| Quiz · Q3 Start | 1260:1668 | 1267:5012 |
| Quiz · Result (Book a demo) | 1260:1740 | 1260:1935 |
| Quiz · Result variant · certifications (card) | 1267:4776 | — (same card, mobile = 1260:1935 pattern) |
| Quiz · Result variant · overtime (card) | 1267:4794 | — |
| Quiz · PROPOSAL alt · Neil (Light early access) | 1260:1803 | 1260:1982 |
| Quiz · PROPOSAL alt · Neil · Light success | 1267:4812 | 1267:4884 |
| Loader | 1260:2040 | 1260:2065 |
| WIP page | 1260:2090 | 1260:2249 |
| Header component (sticky, one CTA) | 1255:1490 | 1255:1520 |
| Blue Man pose kit (refs only) | 1256:1521 | |

The quiz flow diagram is a separate page made by another worker: page `1267:5145`, frame `1269:437`. It wasn't touched in this pass.

Breakpoints:
- Desktop ≥1200: 1440 design width, 1200 content max.
- Mobile ≤767: 390 design width, 16 px gutters.
- Tablet 768–1199 (PROPOSAL): the desktop grid with 2-column cards and Blue Men at 70% size. No frame exists for it.

## 2. Header & footer
- The header is identical on every page: logo, nav (Active Scheduling ▾, Industries ▾, Why Blue Roster, FAQ, Help), and ONE CTA **Book a demo**. There is no Light CTA in the header.
- Sticky: `position: sticky; top: 0; z-index: 50; background: #fff; border-bottom: 1px solid #E5E9F0`. Optional shadow after 8 px of scroll: `box-shadow: 0 2px 8px rgba(0,30,80,.06)`. The Figma plugin API can't set sticky, so it is specified here only.
- Mobile header: logo, Book a demo (compact), menu.
- Header instances per frame: 1255:1521, 1565, 1609, 1653, 1697, 1741, 1785, 1815, 1844, 1873.
- The footer uses the new knockout logo (Home D: 1255:1942). Contact and Video use the new logo.

## 3. Hero & CTAs
- Every hero has a primary **Book a demo** and a secondary **Find your fit in 3 questions →**, which opens the quiz.
- Home: the quiz entry band sits right under the hero (D 1257:1522, M 1261:2003). The 3-stat proof strip sits right AFTER How it works. The gray band "Ready to stop chasing shifts?" is hidden.
- Industries: the proof strip sits under the ticker (Mfg 1261:1972, Log 1261:1982, HC 1261:1992).
- **Approved stats (7).** Never show any other stat, and never show prices.
  1. 78% of swaps without a supervisor
  2. Under 5 minutes (<5 min) to fill a shift
  3. 4.5 h saved every week. The label is always "saved every week"; "per manager" is removed everywhere.
  4. 100% OSHA cert enforced
  5. Zero license gaps
  6. 18 min vs 22 hrs. This one waits on Matz's context before it's used.
  7. 544 lost hours = 68 full shifts. This one waits on Matz's context before it's used.
- **Proof strip.** It still shows only the first 3 stats (Neil's call).
- **Machine-readable use.** "100% OSHA cert enforced" and "Zero license gaps" are also OK for llms.txt and schema.
- **Where stats appear.**
  - "Zero license gaps" appears only in the certifications quiz result (1267:4776, in the why line).
  - "100% OSHA cert enforced" is visible ONLY as a supporting line (bold, brand blue) in:
    - the certifications result variant 1267:4776 (text 1271:120);
    - the Manufacturing "Skills & OSHA certification tracking" card (D 1254:300, M 1254:1225);
    - the Logistics "Equipment certification enforcement" card (D 1254:442, M 1254:1349).
  - It is NOT in the 3-stat proof strip or anywhere else.
- Closing sections: "No commitment" and any demo duration are hidden. Every 4.5 h card, on Home and the 3 industries, desktop and mobile, now reads **4.5 h · saved every week**.
- Logistics: the invented testimonial "David W." (quote and attribution) is hidden on desktop and mobile. The core message card stays.

## 4. Blue Man placement

Rules:
- Max ONE focal Blue Man per section, opposite the text column, alternating L/R.
- One bust close-up per page, cropped by the section edge.
- Keep 64 px clearance to text and to the logo. A Blue Man never touches the logo.
- Poses come only from manifest.json. The avoid list (Jumping joy, Desk daydream, Laptop dashboard, Vest signaling, Team high five) is not used.

| Section | Home D | Industry D (Mfg / Log / HC) |
|---|---|---|
| Problem / Where it breaks down | Desk stressed · L | Desk stressed · R |
| What Active Scheduling is | Standing thinking · R | — |
| How it works | Standing tablet · L (stands in for "checking phone": no phone pose in the library · PROPOSAL) | Standing tablet · L |
| Proof | Workers handshake (Matz) · R | — |
| 13 pillars | Holding laptop · L | — |
| Industries | Coveralls · R | — |
| Cost / Questions (bust) | bust-plain 1257:1538, cropped by left edge | bust-hard-hat 1258:1510 / bust-plain 1258:1539 / face-calm 1258:1568, cropped by left edge |
| Testimonial → core message | — | Standing "calm supervisor" 1258:1524 / 1553 / 1582 · PROPOSAL · Matz decides. The invented quotes (Robert M., David W., Jennifer L.) are hidden. |
| Closing CTA | Waving in a 200 px white disc badge 1259:309, right (x1180) | Waving badge 1259:438 / 555 / 676, left (x60) |

- Mobile: one Blue Man per section in its own row above or below the text (alignment alternates MIN/MAX). The bust is cropped by the right edge. The waving badge row sits in the CTA.
- Quiz: Entry = Raising hand. Result = Arms up.
- WIP: Waving, kept away from the logo.
- Alt text example: "A Blue Man waving from the job site." Decorative poses use `alt=""` + `aria-hidden="true"`.
- **Flag for Matz:** the drawn Blue Men inside his map hero art (Home) may sit within 64 px of the header logo. That is his art; it was deliberately not touched and is only flagged here.

## 5. Motion (CSS scroll-driven + reduced motion)
- **Idle float (Blue Men):** `@keyframes br-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }`, `animation: br-float 3.5s ease-in-out infinite`. Amplitude 2–4 px, loop 3–4 s. Stagger the delay per figure by 0.4 s.
- **Parallax, hero art & mockups:**
  ```css
  @supports (animation-timeline: view()) {
    .br-parallax-slow { animation: br-plx-slow linear both; animation-timeline: view(); animation-range: entry 0% exit 100%; }
    .br-parallax-fast { animation: br-plx-fast linear both; animation-timeline: view(); animation-range: entry 0% exit 100%; }
  }
  @keyframes br-plx-slow { from { transform: translateY(16px) } to { transform: translateY(-16px) } }   /* hero art, desktop mockup */
  @keyframes br-plx-fast { from { transform: translateY(24px) } to { transform: translateY(-24px) } }   /* phone mockup overlap */
  ```
  Max travel is ±24 px. There is no parallax on text. On mobile, halve the values (±8/±12 px).
- **Cards (features, proof, pillars):** fade in plus a 16 px rise, staggered 80 ms per card (max 6), duration ~400 ms.
  ```css
  @supports (animation-timeline: view()) {
    .br-card-in { animation: br-card-in ease-out both; animation-timeline: view(); animation-range: entry 10% cover 30%; }
  }
  @keyframes br-card-in { from { opacity: 0; transform: translateY(16px) } to { opacity: 1; transform: none } }
  .br-card-in:nth-child(2){animation-delay:80ms} .br-card-in:nth-child(3){animation-delay:160ms} /* … */
  ```
- **Note for Gallo / Bill Gates (Developer):**
  - Every scroll-driven rule goes inside `@supports (animation-timeline: view())`.
  - Outside that block, the static layout is the fallback: elements sit in their final state (opacity 1, no transform). No polyfill.
  - Safari/iOS ≤18 doesn't support scroll-driven animations, so those users simply see the static layout.
  - The idle float (time-based) still runs everywhere except under reduced motion.
- **Reduced motion (no-motion variant):**
  ```css
  @media (prefers-reduced-motion: reduce) {
    .br-float, .br-parallax-slow, .br-parallax-fast, .br-card-in { animation: none !important; transform: none !important; opacity: 1 !important; }
  }
  ```

## 6. Logo & loader
- The new logo appears in the header, the footer (knockout) and the loader. Source: logo frames 1215:5199 / 1215:5221 (read-only, instanced with rescale).
- Loader D 1260:2040 and M 1260:2065: a static placeholder tagged **PROPOSAL · Logo animation by Matz (pending)**. Confirmed: it stays a static placeholder. The animation may be done later by James Baxter. Show it for ≤1.2 s, and only if the page isn't ready. Fade out over 200 ms. Under reduced motion it stays static with no fade.

## 7. Quiz (3 steps, Hemmingway final copy v1.1)

**Flow:** Entry → Q1 Industry → Q2 Pain → Q3 How to start → Result.

- **Progress:** a bar with 3 segments ("Step N of 3 · ← Back") on every step.
- **Components:** br-* look (br-stepper, br-item-radio / br-radio-list, br-button, br-input, br-result-state). This is the site-styled look and a PROPOSAL; map it to the real Storybook components.
- **Skip link:** "Skip the quiz, show me everything →" goes to `/active-scheduling`.
- **Error microcopy:** "Pick one to keep going."

**Q1 · Where do your teams work?**
- Manufacturing
- Logistics
- Healthcare
- Something else that runs on shifts

**Q2 · What breaks your schedule most often?** There are only 3 pains; there is no "other" pain.
- Last-minute call-outs
- Certifications that lapse or go unchecked
- Overtime that runs over budget

**Q3 · How do you want to start?**
- See it with our team (demo)
- Try it yourself (light version), tagged **Pendiente**

**Q3 Light: decided by Matz (option A, Nov 29).**
- The Light option stays visible and routes to **Book a demo** for now.
- It carries the tag "Placeholder · Light → Book a demo (demo video later)". Later, a demo video replaces the placeholder.
- Hemmingway's v1.1 proposal (hide until Light exists) and Neil's (route to Get early access) are closed.
- The early-access frames are unchanged and still wait on Matz's read.

**Result card**
- **Eyebrow:** "Your fit".
- **Title:**
  - "{Industry} teams know {pain}. Here's how Blue Roster handles it."
  - Other industry: "Shift teams know {pain}. Here's how Blue Roster handles it."
  - There is no pending tag on the title.
- **Pain strings:**
  - call-outs → "last-minute call-outs"
  - certifications → "lapsed certifications"
  - OT → "overtime that runs over budget"
- **ONE CTA:** **Book a demo** (Light included, per Matz's option A).
- **Text link below the CTA:** "Or read the {Industry} page first →". The URL and anchor are never shown in the UI; they live only in the routing table below.

"Why" lines, one per pain variant:

| Pain | Why line | Frame |
|---|---|---|
| call-outs | Open shifts go only to people who are certified, available and under OT. Under 5 minutes to fill a shift. | main result 1260:1740 / 1260:1935 |
| certifications | Expired licenses never make the schedule. Zero license gaps. | variant 1267:4776 |
| overtime | Blue Roster flags who's already over OT before you make the call. | variant 1267:4794 |

**Routing** (result link = industry path + pain anchor):

| Q1 industry → path | call-outs | certifications | overtime |
|---|---|---|---|
| Manufacturing → /manufacturing | #coverage-gaps | #skills-certifications | #overtime-costs |
| Logistics → /logistics | #coverage-gaps | #skills-certifications | #overtime-costs |
| Healthcare → /healthcare | #coverage-gaps | #skills-certifications | #overtime-costs |
| Something else → /active-scheduling (hub) | #coverage-gaps | #skills-certifications | #overtime-costs |

- **No-anchor fallback:** if an anchor doesn't exist on the target page yet, or the pain is somehow missing, link to the page top with no anchor. This is a fallback, not a 4th pain.
- The anchors must exist as section ids on each landing. The hub and pillar pages are in v3.

**Light early access** (PROPOSAL alt · Neil). The frames are unchanged and pending Matz's read; they are used only once Light exists.
- **H:** "Blue Roster Light is almost ready." The final name of Light is Pendiente.
- **Sub:** "Leave your work email and you'll be first to try it."
- **Field:** Work email. Error: "Use your work email so we can reach the right team."
- **Primary CTA:** **Get early access**, which fires `light_waitlist_submit`.
- **Text link:** "Don't want to wait? Book a demo".
- **Success state** (1267:4812 / 1267:4884): "You're on the list. We'll email you when it's ready."
- **Pendiente:** the privacy notice and lead destination must exist before the field goes live (see WIP-MISSING.md).

## 8. Analytics events (proposed names, no PII)

| Event | When | Params |
|---|---|---|
| quiz_start | Start clicked (entry band / hero secondary) | source: hero \| home_band \| industry_hero |
| quiz_step | each step viewed (Neil) | step: 1\|2\|3 |
| quiz_q1 | Q1 answered | industry: manufacturing\|logistics\|healthcare\|other |
| quiz_q2 | Q2 answered | pain: callouts\|certifications\|overtime (only 3 pains, no "other") |
| quiz_q3 | Q3 answered | path: demo\|light |
| quiz_skip | skip link clicked | step |
| quiz_result | result viewed | industry, pain, path, destination |
| cta_click | any CTA click | cta: book_demo\|find_fit\|early_access\|read_landing\|back_home\|talk_to_us, location: header\|hero\|quiz_result\|light_alt\|closing\|wip |
| light_waitlist_submit | early-access email submitted (alt) | industry, pain. Never send the email value |
| demo_booked | demo scheduler confirmation | source_page, quiz_completed: bool |

## 8b. Video page
- Video D 1254:738 and M 1267:5415.
- "Twenty seconds." has no source (Hemmingway), so it is hidden: D 1254:765, M 1267:5443. The visible sub now reads only "Watch what happens next." (D 1271:139, M 1271:141).
- The duration returns only if Matz confirms 20 s.
- The player is a placeholder until the final cut.

## 9. WIP page
- Frames D 1260:2090 and M 1260:2249, used for privacy, terms and other missing routes.
- Copy (Hemmingway): "WORK IN PROGRESS" / "This page is still on shift." CTAs: **Back to home** (primary) and Talk to us. There is a waving Blue Man away from the logo, and the header and footer are standard.
- Meta: title `{Page name} · Coming soon | Blue Roster`, description per Hemmingway, `<meta name="robots" content="noindex">`. Exclude these pages from the sitemap.
- See WIP-MISSING.md for what each page needs.

## 10. PROPOSAL / Pendiente list
- Everything on page 1254:98 is PROPOSAL until Matz approves.
- The sticky header is specified here only, not set in Figma.
- "Checking phone" in How it works is replaced by Standing tablet, because the library has no phone pose. Matz/István could draw one.
- The headset/thinking bust couldn't be uploaded (the upload was blocked); bust-plain is used. Empty holder 1257:256.
- The testimonial replacement card plus the calm supervisor are labeled PROPOSAL · Matz decides (Mfg/HC; Logistics too, because its quote was empty).
- Q3 Light: Matz decided option A (visible, placeholder → Book a demo; demo video later). The final name of Light is Pendiente. The privacy notice and lead destination for early access are Pendiente.
- Stats 6 (18 min vs 22 hrs) and 7 (544 lost hours = 68 full shifts) are approved but wait on Matz's context.
- Quiz components are a br-* look; map them to the real Storybook components.
- Loader animation: Matz (pending).
- Tablet breakpoint: no frame yet.
- Matz's own Pendiente tags on Home were left visible.
- Invented testimonials (Robert M., David W., Jennifer L.): removal confirmed by Matz.
- Video duration: hidden until Matz confirms 20 s.
- Hub, pillar pages and Help wait for v3.
- Handoff: this SPECS.md is the handoff for code, built by Bill Gates (Developer) via Gallo.
