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

## 2a. Header (PROPOSAL, pending Matz)
Source: Toad's benchmark `/workspace/blue-roster/web/research/toad-header-benchmark-v1.md`, Option A, which Toad recommends. All 5 direct competitors use a solid white header (Deputy, When I Work, Connecteam, Homebase, UKG/Shiftboard).

**Header**
- **Bar:** solid white (`#FFFFFF`), opaque. No transparency and no blur over the hero.
- **Sticky:** `position: sticky; top: 0; z-index: 50`.
- **Compact height:** 64–72 px. Use the same value at every breakpoint, or 64 on mobile and 72 on desktop (Gallo's pick within the range).
- **Logo:** the dark official logo only. It always sits on white, so a single logo variant is needed.
- **CTA:** ONE filled **Book a demo**. Nav is dark on white.
- **Shadow on scroll:** none at `scrollY = 0`. Once scrolled, `box-shadow: 0 2px 8px rgba(0,30,80,.06)` or a 1 px bottom border. There is no hide-on-scroll and no shrink.
- **Hero:** the hero scene starts **below** the header; no art sits behind the logo or nav. The scene can still run edge to edge directly under the bar.

**Accessibility**
- **Focus not obscured (WCAG 2.2 SC 2.4.11, technique C43):**
  ```css
  :root { --header-h: 72px; }          /* match the real header height; 64px on mobile if used */
  html { scroll-padding-top: var(--header-h); }
  ```
  Anchor jumps (quiz → `#coverage-gaps` etc.) and keyboard focus must never land under the sticky bar.
- **Contrast for text and CTA labels:** at least **4.5:1** (SC 1.4.3). Nav text, button label and links count as small text.
- **Contrast for non-text:** at least 3:1 (SC 1.4.11) for the button boundary, the hamburger icon and the focus ring against white.

**Contrast note on the brand blue (#1E75F6)**
- **Source:** the Styleguide Figma file `DAuBM7JWL76akz6WcfnbZ4`, collection "Colors JP", mode [day]. It was read only, not edited. Contrast is the WCAG relative-luminance ratio against #FFFFFF.
- **Brand blue fails for small text:** `Primary/Default` = #1E75F6, white on it = **4.26:1**. That fails 4.5:1 for small text (the button label, links, small blue text). It passes 3:1 for the logo, icons, UI boundaries and large text (≥24 px, or ≥18.66 px bold).
- **Accessible text/button blue:** Styleguide variable **`Primary/Dark` = #064DB7**. White on it, or it on white, = **7.63:1** (AAA). Use it for:
  - button fills with white labels ("Book a demo");
  - links;
  - small blue text on white.
  - Code token: `--br-primary-dark: #064DB7`, mapped 1:1 to the Styleguide variable.
- **Basis for the choice:**
  - No Styleguide variable is explicitly named "accessible" or "text". There is no description or contrast note on the Primary variables.
  - `Primary/Dark` is the darker Primary variant that passes 4.5:1 with white, and AAA at that.
- **Darkest option:** the Styleguide's "Compilance exercise" section (page Color-v, `1732:292877`) pairs **`Primary/Darkest` = #002458** (15.07:1) with light backgrounds in its "Primary default" column, among swatches labeled AAA. Use it for dark text or dark surfaces if Matz wants the most contrast possible.
- **Brand blue stays:** #1E75F6 `Primary/Default` remains for the brand: logo, icons, illustrations, large display text, decorative fills.
- **To confirm:** Alex should confirm that `Primary/Dark` is the one Matz means ("Alex knows which").
- **Design Legacy tokens:** the same check against them is still Pendiente (Alex Grey).

**Flag: Home hero Blue Men near the logo**
- Matz said the Home hero Blue Men (his map art) can sit near the logo.
- **Pendiente:** confirm whether this is an explicit **exception** to the 64 px clearance rule (§4), and whether it applies only to the Home hero art or more widely.
- With the hero starting below a solid white header, the Blue Men never sit behind the logo. The remaining question is only about the spacing between the bar and the figures at the top of the scene.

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
  7. **Example (approved by Matz, Planning 8:05 PM): "Example: 544 lost hours = 68 shifts"** (exact; no plant size), always with the "Illustrative figures" note. It is not in the 3-stat strip.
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

## 3a. Home · Hero alt (blueroster.com style) (PROPOSAL, pending Matz)
This is Matz's 7:24 PM request, for use while there is no Blue Men hero, built to István's brief. The original Home frames (1254:100 / 1254:817) and 1222:8667 are untouched.

**Frames**

| | Desktop | Mobile |
|---|---|---|
| Frame | 1278:329 (x 11400, y 0) | 1278:584 (x 11400, y 11000) |
| Hero | 1278:558 · 1440×800 | 1278:990 · 390×720 |
| Visual slot | 1278:559 | 1278:991 |
| Text container | 1278:562 | 1278:994 |
| Card slot | 1278:570 | — |
| Proof strip | 1278:572 | 1278:1002 |
| "Illustrative figures" note | 1278:583 | 1278:1013 |
| Pendiente tag (sample data) | 1280:98 | — |

**Hero photo: DECIDED, mezzanine s4501 (Pablo / ComfyUI), chosen by Matz; it replaces A.** Confirmed by Matz directly to István ("si, la acabamos de crear. dale con mezzanine") and via Bill. Frames: desktop 1287:98 (hero 1287:112, photo 1287:114, text 1287:116, card 1287:124), mobile 1287:377 (hero 1287:566, photo 1287:568, text 1287:570). It uses the same gradient as A and measures 12.2:1 for white text against the lightest pixel behind the text block. It covers no people. It stays REFERENCE_PROPOSAL (AI-generated) until Pablo delivers the final file. **A** (1278:329 / 1278:584, 1.22× crop removing the Gemini sparkle) **is the placeholder until then**; the photo layer stays swappable. B below is discarded and kept as an archived reference only.

**Variant B (desktop only, archived / discarded):** `Home — hero alt B · aisle-right · REFERENCE_PROPOSAL` = frame 1282:98 (hero 1282:112, visual slot 1282:113, photo 1282:114, text 1282:116, card 1282:124, tag 1282:126). It is a duplicate of A with only the photo and the card x changed. Comparison for Matz: `01-home-hero-alt-A-vs-B-comparison.png`.

The old map hero is hidden in both duplicates.

**Header**
- Solid white sticky header per §2a, with the new logo (component 1215:5199).
- Single CTA "Book a demo", overridden in these frames to Styleguide `Primary/Dark` #064DB7 with a white label. The header component itself is unchanged.
- The header sits above the photo, never over it.

**Hero**
- **Height:** `min(88vh, 900px)`, minimum 640px (desktop design 800; mobile design 720).
- **Visual slot** (independent layer):
  - **Photo A (1278:329 / 1278:584) = REFERENCE_PROPOSAL, AI-generated. Not for launch.**
    - Source: the hero-bg `<img>` on the live blueroster.com Home is `static.wixstatic.com/media/92f0db_38643e7d84b94dbcbab5198c509d722d~mv2.png`, which the Logistics hero also uses (rendered/home/embed-1.html, rendered/logistics/embed-1.html, home/network.txt l.158). Figma asset node 1179:611 carries the same image.
    - The Figma image hash `a5e5392c375d62a9d0100ee5218cc71f27e24f39` equals the SHA-1 of the file downloaded from that Wix URL, so the bytes are identical.
    - The file is 1376×768 and has a Gemini four-point sparkle watermark at about 87% / 86% (bottom-right). So the photo on blueroster.com today is itself AI-generated.
    - Desktop: the sparkle is cropped out with an image transform (CROP, scale 1.22 anchored top-left). It is not painted over. On mobile the FILL crop already excludes it.
    - The layer and both frames are labeled REFERENCE_PROPOSAL.
    - Alternative real photo: v1's 480:19474 is Unsplash `ZlOlRnWk8zU` (two people centre-left). It isn't on the live site, and it would sit under the H1.
  - **Photo B (1282:114) = REFERENCE_PROPOSAL, AI-generated** by Pablo with local ComfyUI.
    - Model: z_image_turbo, no LoRA, seed 4601, generated natively at 1440×800.
    - File: `web/hero-photo-alt/REFERENCE_PROPOSAL_hero-photo_aisle-right_s4601_1440x800.png`. Provenance is in that folder's README.md and in jobs/aisle-right_s4601.json.
    - Placed as a JPEG q82 (Figma upload limit). CROP scale 1.06 anchored left pushes the right-edge pallet labels out of frame.
    - The card covers the pseudo-text labels on the racks.
    - The H1 sits on the flat-black left wall.
  - Left legibility gradient `#04142E`: 92% → 85% at 50% → 0 at 78% (mobile: vertical, 35% → 88% → 96%).
  - Measured white-text contrast over the text area: ≥5.2:1 at the 99th percentile of background pixels.
  - Slow zoom: `transform: scale(1)→scale(1.04)`, 12s ease-out, once. It's off under `prefers-reduced-motion`.
- **Swappable layer:** only the visual slot changes later (Blue Men hero, or a Pablo-generated scene: warehouse at dawn, people from behind/blurred, empty left third).
  - Text, CTAs and card positions don't move.
  - Code: render the visual as its own absolutely positioned layer (`<picture>` / `<div class="hero-visual">`) under a fixed `.hero-content` grid.
- **Text container** (fixed, left: x 120 desktop / 16 mobile; width 600 / 358):
  - Eyebrow "Active Scheduling Platform" (uppercase 14, white 85%).
  - H1 (decided, Matz, Planning 8:05 PM via István): C "Look around. Someone just called out." (replaces "Who's certified…"). Inter Bold 68 desktop / 40 mobile, line-height 1.05, white; 3 lines on both. Updated in 1278:562 / 1278:994 and 1287:116 / 1287:570.
  - Sub (decided by István; Matz, Web design room, 2026-11-29 8:27 PM CST: "le dejo la desicion a Istvan"): "Blue Roster finds who can cover it: certified, available, not already over OT. In under 5 minutes." No asterisk and **no** "Illustrative figures" note; the note stays only under the 3-stat strip. 20 / 17, white 92%. Figma 1278:562 / 1278:994 and 1287:116 / 1287:570 updated. Supersedes Matz's 8:01 PM wording.
  - Credibility line (decided by István): "Built by shift scheduling consultants with 40+ years in the field." Don't name the consulting firm until Marco authorizes it. Not placed in Figma yet (placement PROPOSAL: under the CTAs or in the proof-strip band).
  - Primary "Book a demo" (#064DB7, white label, radius 10).
  - Secondary text link "Find your fit in 3 questions →" (white, underlined).
- **Product card slot** (desktop only, 300×588, radius 28, soft shadow):
  - Position: y 144 in the hero (+24 from the previous 120). A: x 1020. B: x 1076.
  - A REAL Design Legacy screen: Employee app · Overtime Opportunities (Legacy 341:331), rasterized and unedited, scaled to 300 wide. The first Overtime card is shown complete: SKU, Position, Skills and the Request button.
  - Card content is now a **mockup** of that screen (1292:476; in the slots: A 1292:1249, mezzanine 1292:1578), pending Matz review. Sample data: Thu 8 Oct, 2:00 pm - 10:00 pm; SKU "Line 3 · Weld Cell"; Position "Welder II"; skills "MIG Welding", "Forklift (OSHA)". The raster (1278:571 / 1287:125) and the "Sku 1 hola" tags (1280:98 / 1287:126) are hidden, not deleted. B (1282:98, archived) is unchanged.
  - Measured gaps (min 64):
    - A: text block (x 120–720) → card = 300px; card → right edge = 120px.
    - B: text → card = 356px; card → right edge = 64px.
  - Entry: fade in + 16px rise, 400ms, 300ms delay. It is static under reduced motion.
  - Hidden on mobile (PROPOSAL). There is no Legacy "covered shift" card screen; the OT opportunities screen is the closest real one.
- **No Blue Men in this hero.** The 64px logo clearance is kept by construction, since the header is separate from the visual.

**Proof strip**
- Directly under the hero, with exactly the 3 approved stats: "78% of swaps without a supervisor · <5 min to fill a shift · 4.5 h saved every week".
- Small "Illustrative figures" note underneath. This follows Matz at 6:53 PM via Gallo ("none of the stats have a source"), pending direct confirmation.
- Home's later Proof section (after How it works) is unchanged in this duplicate. Matz picks whether to keep both.

**Alternative H1** (the current blueroster.com H1): "If your business runs on shifts, we built this for you." The core message was used per István's brief; Matz can swap it.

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
- Try it yourself (light version): hidden, flag `quiz_light_option` default off

**Q3 Light: decided by Matz (option B, Nov 29, 6:34 PM).**
- **Hidden for now.** The "Try it yourself (light version)" option is hidden behind a feature flag, `quiz_light_option`, default **off**. Only "See it with our team (demo)" shows.
- **Figma:** the Light option layers are hidden, not deleted (desktop 1260:1728, mobile 1267:5077). The annotation tag "Light hidden (flag, default off) · later: Get early access" is 1274:98 (desktop) and 1274:100 (mobile).
- **Ready for later (option C, Neil).** When the flag turns on, the Light option shows and its result routes to **Get early access** (frames 1260:1803 / 1260:1982, success 1267:4812 / 1267:4884), not to the demo. Those frames are unchanged and still wait on Matz's read.
- **For Gallo:** with the flag off, Q3 has one option. Keep the step for flow consistency (progress 3/3), with "See it with our team" pre-selected. `quiz_q3` path is always `demo` while the flag is off.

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
- **ONE CTA:** **Book a demo**. With the Light flag on (later), the Light path shows Get early access instead.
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
| quiz_q3 | Q3 answered | path: demo (always, while `quiz_light_option` is off) \| light (only with the flag on) |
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
- Q3 Light: Matz decided option B. It is hidden behind a flag (default off); option C (Get early access) is ready for later. The final name of Light is Pendiente. The privacy notice and lead destination for early access are Pendiente.
- Stat 6 (18 min vs 22 hrs) is approved but waits on Matz's context. 7 is approved as the example "Example: 544 lost hours = 68 shifts" with the "Illustrative figures" note.
- Quiz components are a br-* look; map them to the real Storybook components.
- Loader animation: Matz (pending).
- Tablet breakpoint: no frame yet.
- Matz's own Pendiente tags on Home were left visible.
- Invented testimonials (Robert M., David W., Jennifer L.): removal confirmed by Matz.
- Video duration: hidden until Matz confirms 20 s.
- Header Option A (solid white sticky, 64–72 px): PROPOSAL, pending Matz (§2a).
- Text/button blue: Styleguide `Primary/Dark` #064DB7 (7.63:1). Alex to confirm it's the one Matz meant (§2a).
- Home hero Blue Men near the logo: pending whether this is an exception to the 64 px rule (§2a).
- Home hero alt (blueroster.com style, 1278:329 / 1278:584): PROPOSAL, pending Matz (§3a). Stats carry an "Illustrative figures" note per Matz 6:53 PM via Gallo, pending direct confirmation.
- Hub, pillar pages and Help wait for v3.
- Handoff: this SPECS.md is the handoff for code, built by Bill Gates (Developer) via Gallo.
