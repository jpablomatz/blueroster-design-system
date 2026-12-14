# Blue Roster marketing site: Visual pass v1 (spec for Bill, for Matz's review)

Status: **PROPOSAL** (Matz approves; István does art direction). English. Written 2026-11-29, 7:45 PM CST.

Updated 7:50 PM CST: István's answers are recorded in §6 *Decisions log*, all PROPOSAL and pending Matz. Tokens were re-confirmed in the Styleguide (read-only). The Gemini image list was added (§0.1). Hero sub and testimonial corrections were applied.

- **Target:** PR [jpablomatz/blueroster-design-system#1](https://github.com/jpablomatz/blueroster-design-system/pull/1), branch `cursor/marketing-site-phase-1-d4d8`, folder `website/` (Astro 5, static). It was read-only here: no commits and no comments.
- **Today:** mostly text plus basic cards. The class names mimic `br-*` and are styled in `src/styles/global.css`. Font is Roboto; `tokens.css` is imported but `marketing.css` is not. QA shots are in `/workspace/qa-shots/` (home, manufacturing, quiz, demo).
- **Design sources:**
  - Hybrid v2 Figma page `1254:98` in file `95vgcOmJbHpvSOiLvybtZj`, plus `SPECS.md` (same folder).
  - Design Legacy `k05NWBKMjsvo5hEugQc2Tq`: page *Marketing · Foundations* `561:21` and page *Marketing · Questionnaire landing* `570:21`.
  - Storybook <https://blue-roster-storybook-864a1.firebaseapp.com> (87 `br-*` entries).
  - Styleguide `DAuBM7JWL76akz6WcfnbZ4`, for colour tokens.

**Rules carried over (every page):**
- No prices.
- No invented stats, UI, testimonials or logos.
- Hide, don't delete.
- Anything without an existing source is labelled **PROPOSAL**; anything not yet known is labelled **Pendiente**.

Priorities: **P0** = blocks a credible review build · **P1** = the visual pass itself · **P2** = polish / later.

---

## 0. P0 blockers found while reading the branch

| # | Issue | Where | Fix |
|---|---|---|---|
| 0.1 | **No visible watermark may remain anywhere in the branch** (István, P0). Live-site photos carry the Gemini four-point sparkle. AI-or-not is **Matz's decision**; until then every AI image is marked **REFERENCE_PROPOSAL**. | `public/assets/img/`, `src/data/industries.ts`, `src/config.ts` | Crop the file itself, and replace it if the crop isn't enough. Never paint over the mark. Fix both `.png` and `.webp`. See the per-file table below. Document the provenance in `website/README.md`. |
| 0.2 | **Proof strip shows all 7 stats, including OSHA, prefixed "Example:".** SPECS §3 says the strip shows only the first 3, and OSHA appears only in the certifications result plus the Mfg/Logistics certifications card. | `src/components/ProofStrip.astro`, `src/config.ts` `EXAMPLE_STATS` | Render `EXAMPLE_STATS.slice(0,3)` with one "Illustrative figures" note under the strip (not per card), and drop the "Example:" prefix. Keep the other 4 in config for their own placements. |
| 0.3 | **"4.5 hours saved per week" / "Save managers 4.5 hours a week".** The approved text is "4.5 h · saved every week" with no "per manager" (Hemmingway/István). | `src/config.ts` l.100 (`'Example: 4.5 hours saved per week'`), `src/pages/book-online/index.astro` l.23 (`save managers 4.5 hours a week`). `industries.ts` is already correct. | Replace it with the approved string. |
| 0.4 | **Type: Inter, Roboto dropped** (decision D2, PROPOSAL). The site uses Roboto today. | `package.json`, `src/layouts/Base.astro`, `src/styles/global.css` `:root` | Add `@fontsource/inter` (400/600/700/900), remove `@fontsource/roboto` and its imports, and import `../../../tokens/marketing.css` in `Base.astro` (Legacy `marketing.md`: "Import it on marketing pages only"). `marketing.css` line 20 loads Inter from **Google Fonts**, a third-party request before consent. **Decided with dev (Bill, 7:50 PM): self-host Inter via `@fontsource/inter`** and don't load the Google Fonts `@import`: import the `marketing.css` tokens without that line, or override it. Still PROPOSAL pending Matz (D12). Product screenshots keep Roboto (they're raster). |
| 0.5 | **Component family** (decision D1, PROPOSAL): **`mkt-*` for marketing UI; `br-*` only inside product mockups.** This follows Legacy `marketing/landing.md` ("Never use `br-*` product components on marketing pages"). | all pages | Rename or restyle the `.br-button`, `.br-input`, `.br-item-radio`, `.br-stepper` and `.br-result-state` classes on marketing pages to `mkt-button`, `mkt-text-field`, `mkt-option-card`, `mkt-progress` and `mkt-result-card`. Where no `mkt-*` exists (stat value, card, accordion, link), build from `mkt` tokens and label it **PROPOSAL**. The `br-*` names in the tables below are for product mockups and reference only. |

### 0.1 Watermark list: every file in `public/assets/img/` checked

- **Method:** I checked all 50 raster files in the branch at their bottom-right corner. The sparkle always sits about 120 px in from the right and bottom edges and is about 50 px wide.
- **Visible watermarks:** 4 files.
- **Crops tested:** every crop below was rendered, and its corner is clean.

| File (`92f0db_…~mv2`) `.png` + `.webp` | Size | Sparkle centre | Used in | Recommendation |
|---|---|---|---|---|
| `38643e7d84b94dbcbab5198c509d722d` | 1376×768 | ~(1255, 647) | Logistics hero (`industries.ts` l.138); Figma hero alt A | **Crop now** to `0,0,1206,670` (1.8:1); it's 1.19× upscaled at 1440 under the dark overlay. **Replace before launch** (D11). Candidate: hero alt B `aisle-right_s4601` (REFERENCE_PROPOSAL, Pablo/ComfyUI). |
| `bed68e3ea6274f65a7dee8c5ed17aba6` | 1376×768 | ~(1255, 647) | Manufacturing hero (`industries.ts` l.46); visible in `qa-shots/manufacturing-desktop.png` | **Crop now** `0,0,1206,670`; **replace before launch** (D11). No non-AI Mfg photo exists in the branch: **Pendiente**. |
| `f45a2fe43e194df28865339609f69eb5` | 1408×768 | ~(1295, 630) | Healthcare hero (`industries.ts` l.230) | **Crop now** `0,0,1236,687`; **replace before launch** (D11). **Pendiente** a replacement source. |
| `c74688d7b50243b79643bef37f49fb57` | 1376×768 | ~(1253, 650) | Not referenced in `src/` or `content/` | **Remove from `public/`**, or crop `0,0,1206,670` if it's kept for later. |

- **Also Pendiente (provenance only, no visible mark):** 15 more files at 1376×768 (Gemini's native size). Treat them as AI-generated REFERENCE_PROPOSAL until Matz says otherwise:
  - `1e885eb2`, `2640ab2f`, `26a17546`, `29bd2195`, `2de32e34`, `42df7150`, `4bec3ea9`, `6be72241`, `ac128b3d`, `acffd5c9`, `b4c8a1a8`, `bbea9a44`, `ca933f8f`, `cf576006`.
  - `bd02bbd8`, which is the current Home hero in `config.ts` and is also used in `pillars.json`.
- **Crop method:** the Figma crop of hero alt A (CSS-equivalent scale 1.22) hides the sparkle in the design only. The branch file still needs a file-level crop, because the rule is that no watermark remains in the repo.

---

## 1. Foundations (all pages)

### 1.1 Grid & breakpoints
Source: `tokens/marketing.md` §2 (proposal), aligned with SPECS §1.

| Breakpoint | Cols | Gutter | Side margin | Container | Notes |
|---|---|---|---|---|---|
| ≥1440 | 12 | 24 | 120 (at 1440) | **1200 container inside a max 1440 page** (x 120–1320, as in the Hybrid v2 frames) | Decision D4 (PROPOSAL). `--site-max: 75rem` (1200) is already set; full-bleed bands and heroes stop at 1440 (`max-width: 90rem` on the band). Overrides `--mkt-container-max: 1280`. |
| 1024–1439 | 12 | 24 | 48 | fluid | |
| 768–1023 | 8 | 24 | 40 | fluid | Tablet has no Figma frame (PROPOSAL, SPECS §1). |
| <768 | 4 | 16 | **20** | fluid (350 at 390) | Decision D4 (PROPOSAL). Change `--gutter` from 16 to 20 px (`calc(var(--spacing) * 5)`). SPECS §1 and the Figma mobile frames still say 16; update SPECS on the next Figma pass. |

Text measure is max 720 (`--mkt-content-measure`). It applies to `.prose` and to the industry/pillar copy.

### 1.2 Spacing scale (4 px base; `--spacing: 4px`)

| Token | 1440 | 1024 | 768 | 390 | Use | Replaces today |
|---|---|---|---|---|---|---|
| `section/xs` | 32 | 32 | 24 | 24 | small stacks | `.stack` gaps |
| `section/sm` | 48 | 48 | 40 | 32 | heading → content | ad-hoc `margin-top: spacing*4/6` inline styles |
| `section/md` | 64 | 64 | 56 | 48 | inside a section, text ↔ Blue Man (the 64 px clearance) | `.split` gap 24 |
| `section/lg` | 96 | 80 | 72 | 64 | between sections | `section { padding: 40px 0 }` |
| `section/xl` | 128 | 112 | 96 | 80 | hero top / final CTA band | `.page-hero` 32/16 |

- **P1:** replace `section { padding: calc(var(--spacing)*10) 0 }` with `padding-block: var(--mkt-space-section-lg)`.
- **P1:** remove the inline `style="margin-top…"` attributes in `index.astro`, `IndustryView.astro` and `[slug].astro` in favour of `.stack` / `.section-head` utility classes.

### 1.3 Type
Source: `mkt` v0.5 (approved by István 2026-10-18), adjusted by decision D3 (PROPOSAL).

| Role | Desktop | Mobile | CSS |
|---|---|---|---|
| hero H1 (Home and industry heroes, the longer H1s) | **Inter Bold 68 / 105%** | **Bold 40 / 105%** | `.hero-alt h1` (D3) |
| display (short H1 only, **≤4 words**, e.g. 404 "This shift doesn't exist."; plus the WIP brand-line exception, D8) | Inter Black 80 / 105% / −2.5 | 48 / 110% / −1.5 | `.mkt-display`, applied only when the H1 has ≤4 words (D3) |
| h1 (inner pages: hub, pillars, quiz, demo, Light) | Black 44 / 110% | 36 / 110% | `h1` |
| h2 | Semi Bold 34 / 115% | 28 / 120% | `h2` |
| h3 | Semi Bold 24 / 120% | 22 | `h3` |
| eyebrow | Bold 14 UPPER +1.5 | 12 | `.eyebrow` (today 12 px) |
| lead | Regular 22 / 140% | 18 | `.lede` |
| body / small / button | 16 / 14 / Bold 16 | same | |

Today `h1` = 24 px and `h2` = 20 px, which is why the pages read as "text with cards". **P1.**

### 1.4 Colour tokens. Confirmed in the Styleguide `DAuBM7JWL76akz6WcfnbZ4` (read-only, 2026-11-29 7:48 PM CST)

The variable collection is `Colors JP`, with modes `[day]` / `[day HC]` / `[night]` / `[night] Sepia`. Paint styles have the same names with ` [day]`. Code tokens come from `tokens/tokens.css`. Contrast was computed with WCAG 2.x.

| Use | Styleguide variable (`[day]`) | Code token | Hex | Contrast vs #FFFFFF / #F9F9F9 / #F2F4F8 |
|---|---|---|---|---|
| CTA fill, text links, eyebrow, focus ring on white | **`Primary/Dark`** | `--br-primary-dark` | **#064DB7** | 7.63 / 7.25 / 6.93 ✅ AA (AAA on white) |
| Brand accent: icons, progress bar, illustration, decorative only | `Primary/Default` | `--br-primary` | #1E75F6 | 4.26 / 4.05 / 3.87 ❌ small text (≥3:1 non-text ✅) |
| Navy band / hero overlay / headings | `Primary/Darkest` | `--br-primary-darkest` | #002458 | 15.07 / 14.32 / 13.69 |
| Tint (option hover/selected) | `Primary/Lightest` | `--br-primary-lightest` | #C7DDFD | — |
| **Page background (marketing)** | **`Neutral/White`** | `--br-neutral-white` = `mkt surface/page` | **#F9F9F9** | — |
| Alternate neutral band / app background | `Neutral/Lightest` | `--br-neutral-lightest` (the branch's `body` background today) | #F2F4F8 | — |
| Raised card / header | none in the Styleguide (no #FFFFFF variable) | `--br-contrast` = `mkt surface/raised` | #FFFFFF | — |
| Body text | `Neutral/Dark` | `--br-neutral-dark` | #111827 | 17.74 / 16.85 / 16.11 |
| Muted text | `Neutral/Default` | `--br-neutral` | #535353 | 7.69 / 7.31 / 6.99 |
| Borders | `Neutral/Light` | `--br-neutral-light` | #D1D5DB | — |
| Primary button **inside a Navy band** | `Neutral/White` fill + `Primary/Darkest` text | — | #F9F9F9 / #002458 | 14.32:1 (mkt decision 5) |
| Secondary accent (non-text only) | `Secondary/Default` (mkt `accent/secondary`) | — | #F66C1E | text on it must be Navy |

- **Background:** page = `Neutral/White` #F9F9F9 (matches `mkt surface/page`); István agrees (D10, PROPOSAL pending Matz). Today `global.css` sets `body` to `--br-neutral-lightest` #F2F4F8, which is the product app background. **P1:** switch `body` to `--br-neutral-white`, and keep #F2F4F8 for alternate bands only.
- **"Colors backup" collection:** it holds the same values (`Primary/Dark[day]` #064DB7, `Neutral/White[day]` #F9F9F9). Cite `Colors JP` as the source.

Branch check:
- `a`, `.br-button`, `.eyebrow` and `.br-stepper p` already use `--br-primary-dark` ✅.
- `.br-stepper li.is-on` and `.br-item-radio accent-color` use #1E75F6. That is fine as non-text.
- **P1:** grep for any new `--br-primary` on text during the pass.

### 1.5 Header (SPECS §2/§2a) · `src/components/Header.astro`, `global.css .site-header`

- [x] Sticky, white, 1 px border, shadow on scroll (`.is-scrolled`): already in the branch.
- [x] `--header-h: 64px`; `html { scroll-padding-top: var(--header-h) }`; `scroll-margin-top` on focusables (WCAG 2.2 SC 2.4.11). Keep `--header-h` equal to the real height if it moves to 72 on desktop.
- [x] One CTA "Book a demo" (`--br-primary-dark`).
- [ ] **P1:** nav type is Inter 14/Semi Bold, and the CTA uses `mkt-button` M (48).
- [ ] **P1:** confirm `/brand/logo-full.svg` is the new logo (Figma light component `1215:5199`). **Pendiente** if not.
- [ ] **P2:** mobile shows logo + compact "Book a demo" + menu (SPECS §2). Today the mobile CTA collapses into the menu; verify.

### 1.6 Imagery rules (all pages)

- **Blue Men** (`src/components/BlueMan.astro`, `Closing.astro`):
  - Max one focal Blue Man per section, opposite the text, alternating L/R.
  - One bust close-up per page, cropped by the section edge.
  - **64 px clearance** from text and from the logo. **Never with the logo**; the header is white and separate.
  - Poses come only from `manifest.json` (avoid list in SPECS §4).
  - **Public pages hide Blue Man placeholders** (§7): until the pose files arrive, the slot collapses and the text spans 7/12. The `PLACEHOLDER` figure shows only with `?debug` (dev view). The pose files are not in the repo, so the placeholder stays in debug until they arrive (**Pendiente** asset hand-off). Missing pose: "checking phone" (McBess); "Standing tablet" is used meanwhile.
  - Home hero exception near the logo: **Pendiente Matz** (SPECS §2a).
- **Product UI:** only real screens (live-site asset library, Design Legacy frames, Storybook). Never draw new UI.
- **Photos:** every AI-generated photo is labelled REFERENCE_PROPOSAL in code comments and in the README until Matz approves it (see 0.1).
- **Alt text:** describe the scene; mark decorative images `alt=""`.

### 1.7 Motion (`global.css` lines ~594–663)

- [x] Scroll-driven animations (`br-parallax-*`, `br-card-in`) sit inside `@supports (animation-timeline: view())`, with the static layout as fallback and no polyfill (iOS ≤18 static).
- [x] `prefers-reduced-motion: reduce` disables float, parallax and card-in.
- [x] Loader is a static placeholder, once per session, skipped under reduced motion (`Base.astro`). A rooster animation may come later (James Baxter); **Pendiente**.
- [ ] **P1:** add the hero alt motion: photo slow zoom 1.0 → 1.04 over 12 s ease-out (once), and card fade + 16 px rise in 400 ms with a 300 ms delay. Both are off under reduced motion.
- [ ] **P2:** `.br-float` idle on Blue Men runs infinitely. Keep the idle float at **2–4 px** amplitude (§7), and pause when off-screen (`animation-play-state` via IntersectionObserver), or leave as is.
- [ ] **P2:** the industry `.ticker` marquee runs constantly. Add `animation: none` under reduced motion, and check it is `aria-hidden` (it is).

---

## 2. Temporary blueroster.com-style hero · `src/components/Hero.astro` (P0/P1)

**Figma:**
- **Hero photo: DECIDED, mezzanine s4501 (Pablo / ComfyUI), chosen by Matz; it replaces A** (D13). Confirmed by Matz directly to István ("si, la acabamos de crear. dale con mezzanine") and via Bill. **A stays as the placeholder until Pablo delivers the final file.**
- Mezzanine frames: desktop `1287:98` (hero `1287:112`, photo `1287:114`, text `1287:116`, card `1287:124`), mobile `1287:377` (hero `1287:566`, photo `1287:568`, text `1287:570`). Source file: `web/hero-photo-alt/REFERENCE_PROPOSAL_hero-photo_mezzanine_s4501_1440x800.png` (seed 4501, `jobs/mezzanine_s4501.json`).
- A (placeholder until Pablo delivers): desktop `1278:329` (hero `1278:558`), mobile `1278:584` (hero `1278:990`).
- *Archived reference only (discarded):* B, desktop `1282:98` (hero `1282:112`).
- Crops: `01-home-hero-mezzanine-s4501-desktop-crop.png`, `01c-home-hero-mezzanine-s4501-mobile-viewport.png` (chosen); A: `01-home-hero-alt-desktop-crop.png`, `01c-home-hero-alt-mobile-viewport.png`. Archived: `01-home-hero-alt-A-vs-B-comparison.png`, `01-home-hero-alt-B-desktop-crop.png`, `01c-home-hero-alt-mobile-viewport.png`. Specs in SPECS §3a.

> **Hero photo: DECIDED, mezzanine s4501 (Pablo / ComfyUI), chosen by Matz; it replaces A** (D13). Confirmed by Matz directly to István ("si, la acabamos de crear. dale con mezzanine") and via Bill. **A stays as the placeholder until Pablo delivers the final file.**
> - **Mezzanine s4501:** AI-generated (Pablo / ComfyUI), **REFERENCE_PROPOSAL** until Pablo delivers the final file. It's a high-angle view from the mezzanine. The left third (the mezzanine floor) is dark and empty for the H1, and the workers are tiny, distant and seen from behind, with no visible faces.
> - **Legibility:** this uses the same left gradient as A (#04142E: 0.92 → 0.85 at 50% → 0 at 78%). Measured against the **lightest pixel** behind the text block (x 120–720, y 149–651): **12.2:1** for white text, so it passes 4.5:1. Mobile uses A's vertical gradient (0.35 → 0.88 at 30% → 0.96).
> - **Gaps:** text block x 120–720 → card x 1020 = **300 px**; card → right edge = **120 px**; card top at y 144 (**64 px** below the header band). The card sits over the conveyor/racks on the right and covers no people; the walkers stay in the open aisle between the text and the card.
> - **A = placeholder** (blueroster.com image `92f0db_38643e7d`, with the 1.22× crop that removes the Gemini sparkle) until Pablo delivers. It stays AI-generated · REFERENCE_PROPOSAL (D11). B (`aisle-right_s4601`) is discarded and archived.
> - **Keep the photo layer swappable:** a `photo` slot/prop (`imageSrc`, `imageAlt`, `imageCrop`). Ship A until Pablo delivers, then swap to mezzanine s4501 with one config change (`imageCrop` = none; `object-position: 50% 50%`; on mobile the centre crop shows the aisle).

### 2.0 Hero sub: **decided by István** (D-sub2; Matz delegated)

> "Blue Roster finds who can cover it: certified, available, not already over OT. In under 5 minutes."

- **No asterisk and no "Illustrative figures" note under the sub.** "In under 5 minutes" is the engine's processing time (Matz, D-sub, superseded wording). The note stays **only under the 3-stat proof strip**.
- **Code:** a single `HOME_HERO.sub` string in `src/config.ts` with exactly the text above; drop `HOME_HERO_SUBS` / variants. `hasStat()` / `<StatNote />` (`src/lib/stats.ts`) must **not** be applied to the hero sub. (`stats.ts:5` matches "under 5 minutes", so exclude the hero sub explicitly.) Use a non-breaking space in `5&nbsp;minutes` so the number never ends a line on mobile.
- **Figma:** updated in A `1278:562` / `1278:994` and mezzanine `1287:116` / `1287:570`.
- The earlier wording "Blue Roster fills open shifts in under 5 minutes, with the right certified people and no surprise overtime." is **superseded**.

**Testimonials and credibility line**
- **Do not use** the "Audit day used to stress us out. Now it's just another day." quote from "Clinic Administrator, Texas" (Blue Roster LinkedIn post, 2026-08-05) until Marco confirms it is a real client. Invented testimonials stay hidden.
- **Credibility line (decided by István, D-cred):** "Built by shift scheduling consultants with 40+ years in the field."
  - **Do not name the consulting firm** on the site (or in llms.txt / schema) until Marco authorizes it.
  - Basis: Marco Juarez's LinkedIn post of 2025-03-19 (`web/research/toad-linkedin-stats-v1.md`; internal source only).
  - Code: `CREDIBILITY_LINE` in `src/config.ts` with exactly this text, **on**.
  - Placement (PROPOSAL, not in any Figma frame yet): one small line (body 16, white 85%) under the CTAs, or in the proof-strip band.

### 2.1 Structure (replace the current white split + rounded photo + ticker)

```
<section class="hero-alt">
  <picture class="hero-alt__visual">  ← own absolutely-positioned layer (swappable: photo now → Blue Men / Pablo scene later)
  <div class="hero-alt__overlay">     ← legibility gradient
  <div class="wrap hero-alt__grid">   ← fixed content grid; never moves when the visual changes
     <div class="hero-alt__copy"> eyebrow · h1 · sub · CTAs </div>
     <figure class="hero-alt__card"> Legacy screen </figure>   (≥1024 only)
  </div>
</section>
<ProofStrip variant="hero" />          ← 3 stats + "Illustrative figures"
```

| Spec | Desktop (1440) | Mobile (390) |
|---|---|---|
| Height | `min(88vh, 900px)`, min 640 (design 800) | design 720 (min 640) |
| Position | Starts directly **below** the white sticky header; no art behind the logo/nav | same |
| Photo | `object-fit: cover`. Photo A: crop so the sparkle is out of frame (design CROP scale 1.22, anchored top-left; CSS: `object-position: 0 0` + `transform: scale(1.22)` with `transform-origin: 0 0` inside an `overflow:hidden` wrapper). Also ship the file-level crop from §0.1, so no watermark stays in the repo. | `object-fit: cover`, centred (the sparkle is already outside the crop) |
| Overlay | `linear-gradient(90deg, rgb(4 20 46 / .92) 0%, rgb(4 20 46 / .85) 50%, rgb(4 20 46 / 0) 78%)` (#04142E) | `linear-gradient(180deg, rgb(4 20 46 / .35) 0%, rgb(4 20 46 / .88) 55%, rgb(4 20 46 / .96) 100%)` |
| Measured legibility | white text ≥5.2:1 at the 99th-percentile background pixel (A) | same check |
| Copy block | x 120 (container start), width 600, vertically centred | x 16, width 358, bottom-aligned, 48 above the hero bottom |
| Eyebrow | "Active Scheduling Platform", UPPER 14 Bold, white 85% | 12 |
| H1 | **C (D-H1):** "Look around. Someone just called out." **Inter Bold 68 / 1.05** (D3), 3 lines at 600 px ("Look around." / "Someone just" / "called out.") | **Bold 40** / 1.05, 3 lines at 358 px |
| Sub | **Decided (D-sub2):** "Blue Roster finds who can cover it: certified, available, not already over OT. In under 5 minutes." No asterisk, no note. Inter Regular 20 / 1.5 (as in Figma), white 92%; 2 lines at 600 px | 17 / 1.5; 3 lines at 358 px |
| Primary CTA | "Book a demo", fill `--br-primary-dark` #064DB7, white label, radius 10, height 56 (`mkt-button` L) → `/book-online`, `data-cta="book_demo" data-location="hero"` | full-width optional; 56 high |
| Secondary | "Find your fit in 3 questions →", white underlined text link → `/start`, `data-cta="find_fit"` | below the primary |
| Product card | **Real Design Legacy screen:** Employee app · Overtime Opportunities (Legacy `341:331`; copy in our file `1175:336`), exported as a raster (2× PNG/WebP), unedited, 300×588, radius 28, soft shadow, `overflow:hidden`. Shows the first Overtime card complete (SKU, Position, Skills, Request). | **hidden** (`display:none` <1024) |
| Card position | top 144 inside the hero (= 64 header gap + 80); right gap 120 (x 1020) | — |
| Gaps (≥64 rule) | text → card **300**; card → right edge **120** | n/a |
| Blue Men | **none** in this hero | none |

**Pendiente items for the hero:**
- **Card sample data (resolved):** the card is now a **mockup** (`1292:476`, from Legacy `341:331`, pending Matz review) with believable data: Thu 8 Oct, 2:00 pm - 10:00 pm; SKU "Line 3 · Weld Cell"; Position "Welder II"; skills "MIG Welding", "Forklift (OSHA)". "Sku 1 hola" is gone, and the Pendiente tags `1280:98` / `1287:126` are hidden.
- **Card asset:** use `exports/legacy-cards/hero-overtime-opportunities.{png,webp}` (mockup @2x, the first 764 css px so the first Overtime card is complete; 780×1528). Copy it into `public/assets/img/`.
- **Stats:** the strip under the hero keeps exactly 3 stats (78% of swaps without a supervisor · <5 min to fill a shift · 4.5 h · saved every week), with **one "Illustrative figures" note**. This is per Matz 6:53 PM via Gallo, pending direct confirmation. The alternative is to remove the strip. **Pendiente Matz.**
- **544 example (approved, D-544):** the exact string is **"Example: 544 lost hours = 68 shifts"** (no plant size), always with the "Illustrative figures" note. It is **not** one of the 3 strip stats. In the branch it appears in `src/config.ts:104` (the strip list, as "Example: 544 lost hours = 68 full shifts") → move it out of the strip list into its own `EXAMPLE_544` constant with the exact string; and in `src/pages/book-online/index.astro:25` (Demo page bullets) → replace it with the exact string, plus the one "Illustrative figures" note under the list. Also update the `68 full shifts` patterns in `src/lib/seo.ts:82` / `src/lib/stats.ts:5` to match "68 shifts".
- **H1 source (decided, D-H1):** `HOME_H1 = 'C'` in `src/config.ts`, "Look around. Someone just called out." This is the `Hero.astro` default. Remove option A ("Who's certified…") as a default; the Figma hero frames (A `1278:562` / `1278:994`, mezzanine `1287:116` / `1287:570`) are updated.
- **Ticker:** the current industry ticker is not in hero alt. Proposal: hide it on Home (keep it on the industry pages). **Pendiente.**

### 2.2 File changes

| File | Change | P |
|---|---|---|
| `src/components/Hero.astro` | Rewrite to the structure above. New props: `imageSrc`, `imageAlt`, `imageCrop` (`{scale, origin}`), `cardSrc`, `cardAlt`, `showTicker=false`. Keep the `data-cta` / `data-quiz-start` attributes (SPECS analytics). | P0 |
| `src/config.ts` | `HOME_HERO.photo` = `{ imageSrc, imageAlt, imageCrop }`, default photo A (cropped file, §0.1) as a **placeholder until Pablo delivers**; final = mezzanine s4501 (D13); `HOME_H1 = 'C'` (D-H1); `HOME_HERO.sub` = "Blue Roster finds who can cover it: certified, available, not already over OT. In under 5 minutes." with no note (D-sub2); `EXAMPLE_544` = "Example: 544 lost hours = 68 shifts" (D-544); `CREDIBILITY_LINE` = "Built by shift scheduling consultants with 40+ years in the field." (D-cred; no firm name); `cardSrc` = exported Legacy OT screen. Comment: REFERENCE_PROPOSAL / AI-generated. | P0 |
| `public/assets/img/` | Add the cropped photo A file (§0.1) and the card `exports/legacy-cards/hero-overtime-opportunities.webp` (§3.9). | P0 |
| `src/components/ProofStrip.astro` | `variant="hero"`: 3 stats in one row (desktop) / stacked (mobile), white band, one note. | P0 |
| `src/styles/global.css` | `.hero-alt*` styles, the motion block inside `@supports` / reduced-motion. | P1 |

---

## 3. Page / template specs

Legend for the "Components" column: `mkt-*` = Legacy *Marketing · Foundations* component (used for marketing UI, D1); `br-*` = Storybook name; **PROPOSAL** = no existing component (build from tokens, label it).

### 3.1 Home · `src/pages/index.astro`
Figma: Hybrid v2 Home `1254:100` / `1254:817` (Matz's hybrid `1222:8667` is the source; don't touch it). Hero alt: §2.

| # | Section (order per SPECS) | Layout | Components | Imagery / motion | P |
|---|---|---|---|---|---|
| 1 | Hero (temporary) | §2 | `mkt-button` Primary L, text link | photo + Legacy card | P0 |
| 2 | Proof strip (3 stats + note) | 3-col / stacked | `br-highlight-value` (Storybook Render) for the stat; note = `mkt` small muted | static | P0 |
| 3 | Quiz band "Find your fastest path…" | full-width card, CTA right / stacked on mobile | `mkt-button` Primary M | none | P1 |
| 4 | Rooster animation slot | placeholder | — | **Pendiente** (position TBD, marketing + art direction) | P2 |
| 5 | Problem "Scheduling used to be a guessing game." | split 6/6, Blue Man left | text | Blue Man desk-stressed (placeholder), 64 clearance | P1 |
| 6 | "Schedules that think before you do." + 3 cards | split, Blue Man right | `br-card` (Render) or PROPOSAL `mkt` card; icons `br-icon` | `br-card-in` stagger | P1 |
| 7 | How it works, 3 steps with real screens | 3-col cards, screenshots inside | `br-card`; step number = eyebrow | screenshots = live-site asset library (real UI) · parallax slow/fast | P1 |
| 8 | Pillar grid (4 groups / 13 pillars) | 4 group labels + card grid | `br-card` + `br-link` | — · **Pendiente:** 8 vs 13 pillars | P1 |
| 9 | Industries "Different floors. Same question." | 3 cards, Blue Man right | `br-card` with the vertical accent bar (`vertical/*/accent`) | Blue Man coveralls | P1 |
| 10 | FAQ | 720 measure | `details` styled as PROPOSAL accordion (no `br-*` accordion in Storybook; `br-m-filter-accordion` is product-mobile only) | — | P2 |
| 11 | Closing Navy band | split, Blue Man right | `mkt-button` (white on Navy, decision 5) | Blue Man waving | P1 |

Mobile: one column; Blue Man after the text and at most 70% width; cards stack; hero per §2.

### 3.2 Industries (Manufacturing / Logistics / Healthcare) · `src/components/IndustryView.astro`, `src/data/industries.ts`, `src/pages/{manufacturing,logistics,healthcare}.astro`
Figma: Mfg `1254:214` / `1254:1157` · Logistics `1254:355` / `1254:1280` · Healthcare `1254:495` / `1254:1403`.

| Section | Spec | Components | P |
|---|---|---|---|
| Page hero | **Reuses the hero alt dark-overlay pattern** (D5, PROPOSAL): full-bleed photo + #04142E gradient, H1 Bold 68/40, sub, `mkt-button` Primary L + text link. The split photo is removed. No product card unless a vertical-specific real Legacy screen exists; **don't reuse the Overtime card** (D9). Breadcrumb above the eyebrow, white 85%. Photo must be crop-fixed first (§0.1). Implement it by reusing `Hero.astro` with `card={null}` and `showTicker`. | `mkt-button`, PROPOSAL crumbs | P1 |
| Photo | Mfg `bed68e3e` **has a visible Gemini sparkle** (P0 0.1); Logistics `38643e7d` same; Healthcare `f45a2fe4` provenance **Pendiente**. | — | P0 |
| Ticker | Industry roles marquee; reduced-motion stop | PROPOSAL | P2 |
| Proof strip | 3 stats + one note (same as Home) | `br-highlight-value` | P0 |
| Problem + Blue Man | split, alternate side from the hero | Blue Man pose per SPECS §4 table | P1 |
| 3 pains (call-outs / certifications / OT) | 3 cards, anchor ids = quiz routing (`#coverage-gaps`, etc., SPECS routing table) | `br-card` | P1 |
| How it works (3 steps) | split, steps list + Blue Man | `br-stepper` look (Render) or numbered list | P1 |
| Features | 2-col cards. **"100% OSHA cert enforced" only on the certifications card on Mfg + Logistics** (SPECS) | `br-card`, `br-badge` for "Illustrative figures"? → keep as small text | P0 (OSHA placement) |
| Core message (Navy) | invented testimonials stay **hidden** (David W. etc.) | Navy band | P0 |
| Accent | Mfg `#1E75F6`/`#064DB7`; Health teal `#14B8A6` (decorative only) / `#13726E`; Logistics ochre `#BA7517` / `#87591C` (mkt vertical roles) | — | P1 |

### 3.3 Active Scheduling hub + 13 pillars · `src/pages/active-scheduling/index.astro`, `src/pages/active-scheduling/[slug].astro`, `src/data/pillars.json`
Figma: **none in Hybrid v2.** Decision D6 (PROPOSAL): **text-only until v3**, plus **one real Legacy card per pillar where one exists**, labelled PROPOSAL. Never draw UI. If there's no match, the pillar stays text-only.

| Pillar (`pillars.json` slug) | Candidate real Legacy/Storybook component (inside a product mockup frame, so `br-*` is allowed) | Status |
|---|---|---|
| overtime-costs | Mockup `1292:476`, first Overtime card (same family as Legacy `629:34285`) → `exports/legacy-cards/pillar-overtime-costs-overtime-card.{png,webp}` (716×570) | **Mockup – pending Matz review** (sample data, no "Sku 1 hola") |
| shift-swaps | No UI card in Legacy (`br-m-request-card` `371:5471` is an *Overtime* request; `219:2210` "Type=Shift swap" is only an empty-state illustration) | **text-only** |
| time-off-requests | Legacy `373:6634` "Time Off · Request · Light" → `exports/legacy-cards/pillar-time-off-requests-time-off-request.{png,webp}` | exported |
| team-communication | Only `373:7522` "Notifications open" (empty: "No available items") and `br-notification-card` `53:2049` (renders on dark, shows a staff email) | **text-only** |
| schedule-builder | Mockup `1291:3447` (from Legacy `304:14994` Rosters) → `exports/legacy-cards/pillar-schedule-builder-rosters.{png,webp}` | **Mockup – pending Matz review.** "2-2-3 Rotation (12-Hr)" replaces "Disney pattern"; all test names are cleaned (index.md) |
| demand-matching | Mockup `1291:3640` (from Legacy `306:18141` Workload · Engine) → `exports/legacy-cards/pillar-demand-matching-workload-engine.{png,webp}` | **Mockup – pending Matz review.** The timeline is filled with the Legacy Gantt row/bar style. OT is green per Matz's rule, but the Styleguide `Time/Overtime` token is red: **Pendiente (Matz)** |
| coverage-gaps | Mockup `1291:3898` (from Legacy `299:4888` Action Center · Live view) → **public:** `exports/legacy-cards/pillar-coverage-gaps-action-center.{png,webp}` (4 real Legacy card types only, no tags); **review only:** `…-action-center-review.{png,webp}` (adds the 2 PROPOSAL cards with their tags). Never ship the review file | **Mockup – pending Matz review** |
| mobile-app | Legacy `372:5508` "My Schedule · Week · Light" → `exports/legacy-cards/pillar-mobile-app-my-schedule-week.{png,webp}` | exported |
| skills-certifications · labor-compliance · multi-site · integrations · retention | none found | **text-only** |

- The exports are @2x, unedited, read-only from Design Legacy `k05NWBKMjsvo5hEugQc2Tq`. Full list in `exports/legacy-cards/index.md` (§3.9).
- Desktop screens are 2880×1800; crop them with CSS (`object-fit: cover; object-position: left top`), never by editing pixels.

| Section | Proposal (from existing tokens only) | P |
|---|---|---|
| Hub hero | `.page-hero` with H1 44 Black, lead 22, CTAs; text-only, no photo until v3 (D6) | P2 |
| Pillar grid | 4 groups ("Who's certified?" · "Who's available?" · "Who's already over OT?" · "Runs the whole operation"); cards 3-col → 1-col, `br-card` + `br-link` | P2 |
| Pillar page | crumbs → eyebrow (group) → H1 44 → lead → CTAs; **one** real Legacy card (table above) or none; sections at 720 measure; stat blocks = PROPOSAL `mkt` stat + note; steps = numbered cards; FAQ accordion. `pillar.image` today points at live-site library images. Keep only if real UI and watermark-free (§0.1); `bd02bbd8` is provenance-Pendiente. | P2 |
| Cross-links | "Running a plant? See Manufacturing →" row as 3 `br-link` cards | P2 |
| Pendiente | 8 vs 13 pillars; Schedule Builder blurb; per-pillar Blue Man poses | — |

### 3.4 Quiz + result variants · `src/pages/start.astro`, `src/islands/quiz.ts`
Figma: Entry `1260:1464` / `1267:5083` · Q1 `1260:1520` / `1260:1875` · Q2 `1260:1595` / `1267:4940` · Q3 `1260:1668` / `1267:5012` · Result `1260:1740` / `1260:1935` · variants: certifications `1267:4776`, overtime `1267:4794`. Flow diagram: page `1267:5145`, frame `1269:437`. Legacy landing (5-step Wix version, reference only): `570:21`.

| Element | Spec | Components (mkt / br) | P |
|---|---|---|---|
| Shell | One step per view (today all cards stack in one scroll; QA shot). Card max 720, centred; `section/xl` top. | `mkt-step` (720 / 350) | P1 |
| Progress | "Step N of 3" + 3-segment bar; filled = `--br-primary` (non-text), label `--br-primary-dark` | `mkt-progress` (5 segments in Legacy → 3 here) / `br-stepper` | P1 |
| Options | Full-width option cards, 56 min height, radio left; hover/selected = tint `#C7DDFD` border `#064DB7` | `mkt-option-card` Single / `br-item-radio` + `br-radio-list` | P1 |
| Q2 | 3 pains only (no "other" pain; no-anchor fallback per SPECS) | same | P0 (logic is in place) |
| Q3 | Light option **hidden** (`quiz_light_option=false`, decision B); C (`quiz_light_early_access`) ready later. Annotation not shown in production. | same | P0 ✅ already |
| Back / Continue | Back = text link left; Continue = `mkt-button` Primary M right; mobile: Continue full width | `mkt-button` / `br-button` | P1 |
| Result | Title "{Industry} teams know {pain}. Here's how Blue Roster handles it." ("Other": "Shift teams know…"); 3 why-variants per pain; certifications line "Expired licenses never make the schedule. Zero license gaps." + supporting "100% OSHA cert enforced" (only here); **single CTA** "Book a demo" + text link "Or read the {Industry} page first →" | `mkt-result-card` / `br-result-state` | P1 |
| Result imagery | desktop: one Blue Man (opposite the text); **mobile: no Blue Man** (approved) | — | P1 |
| Motion | step transition fade 200 ms; none under reduced motion | — | P2 |

### 3.5 Demo / Book a demo · `src/pages/book-online/index.astro` (+ `emails.astro`, `contact.astro`, `video.astro`)
Figma: no Hybrid v2 "Book a demo" frame. Nearest: Contact `1254:634` / `1267:5146` (form states `1271:121`), Video `1254:738` / `1267:5415`; Legacy landing D7 Book a demo `576:257`. Page is a **decision page** (noindex, submit disabled) until the build option is picked.

| Section | Spec | Components | P |
|---|---|---|---|
| Hero | H1 44, lead; 3 bullets → use the approved stat wording (0.3) + one "Illustrative figures" note. **No `[Pendiente: …]` text on public pages** (§7): public shows only "Pending"; the full Pendiente/PLACEHOLDER/todo tags are visible only in the dev view (`?debug`). The demo duration stays pending until Matz confirms (Legacy says "A 20–45 minute demo" for the landing; not confirmed for the site) | — | P0 |
| Scheduler | split 7/5: calendar + times left, "You're booked" specimen right; today the date grid is static HTML | `br-single-datepicker` + `br-time-selector` (Storybook Form) as reference look; real scheduler = **Pendiente** (own form / Cal.com / Firebase) | P1 |
| Form | 2-col fields → 1-col mobile; labels above; helper/error per Contact form states `1271:121` | `mkt-text-field`, `mkt-select`, `mkt-checkbox` / `br-input`, `br-select`, `br-textarea` | P1 |
| Consent lines | Legacy landing rule 6 text; Privacy link → WIP until the policy exists | `mkt-checkbox` | P1 |
| Confirmation | Navy band or `br-result-state` | — | P2 |
| Video page | "Watch what happens next." only ("Twenty seconds" is hidden until Matz confirms 20 s). Already done in `video.astro`. | — | ✅ |

### 3.6 WIP · `src/pages/wip.astro`, `src/data/wip.ts`
Figma: `1260:2090` / `1260:2249`. Copy: Hemmingway v1.1 (`content/sources/copy-new/quiz-and-wip-v1-hemmingway.md`).

| Spec | P |
|---|---|
| H1 "This page is still on shift." in **Black 80 / 48** as a brand-line exception to the ≤4-word rule (D8), lead, primary "Book a demo" + ghost secondary per Figma; split with one Blue Man placeholder (opposite text, 64 clearance) | P1 |
| Used for privacy, terms, and the other missing pages (see `WIP-MISSING.md`); `noindex` is already set. | ✅ |
| Mobile: Blue Man under the text, ≤70% width | P1 |

### 3.7 Light / early access · `src/pages/light-version.astro`
Figma: Neil alt `1260:1803` / `1260:1982`; success `1267:4812` / `1267:4884`. **Unchanged, still pending Matz's read.** Reachable only when `quiz_light_early_access=true`.

| Spec | P |
|---|---|
| H1 "Blue Roster Light is almost ready.", sub asking for a work email, field + "Get early access", below "Don't want to wait? Book a demo" (text link) | P2 |
| Success state per `1267:4812` (Hemmingway message) | P2 |
| Final product name **Pendiente**; privacy notice and leads mailbox **Pendiente**; never say "free"; no prices | — |
| Components: `mkt-text-field` + `mkt-button` / `br-input` + `br-button`; `br-result-state` for success | P2 |

### 3.9 Legacy card exports · `/workspace/blue-roster/web/hybrid-v2/exports/legacy-cards/`

See `index.md` there for each file's Figma file + node, source screen, intended use, dimensions and notes.

| File (PNG + WebP @2x) | Use |
|---|---|
| `hero-overtime-opportunities` | Home hero card (§2) |
| `pillar-overtime-costs-overtime-card` | Pillar: overtime-costs |
| `pillar-time-off-requests-time-off-request` | Pillar: time-off-requests |
| `pillar-schedule-builder-rosters` | Pillar: schedule-builder |
| `pillar-demand-matching-workload-engine` | Pillar: demand-matching |
| `pillar-coverage-gaps-action-center` | Pillar: coverage-gaps |
| `pillar-mobile-app-my-schedule-week` | Pillar: mobile-app |

- **Text-only (no real Legacy card):** shift-swaps, team-communication, skills-certifications, labor-compliance, multi-site, integrations, retention.
- **Industry heroes:** no card (D9).
- **Quiz results:** use `mkt-result-card` (marketing component), not a product card. Nothing exported.

### 3.8 Shared: Footer, Closing, Loader
| File | Spec | P |
|---|---|---|
| `src/components/Footer.astro` | Navy `#002458`, knockout logo (Figma Home D `1255:1942`), 4-col → 2-col → 1-col; links `#8EBAFA` on navy (≥4.5:1) | P1 |
| `src/components/Closing.astro` | Navy band; primary = white/navy (decision 5); "Talk to us" white text link; Blue Man opposite | P1 |
| `src/layouts/Base.astro` loader | static logo, once/session, reduced-motion skip ✅; Figma `1260:2040` / `1260:2065` | ✅ |
| Consent banner | keep; restyle with `mkt` small + `mkt-button` S; must not cover the sticky CTA on mobile | P2 |

---

## 4. Checklist for Bill (order of work)

**P0**
- [ ] 0.1 Watermarked / AI photos: crop or swap, label REFERENCE_PROPOSAL, document the provenance.
- [ ] 0.2 ProofStrip to 3 stats + one note; OSHA only in the certifications result + the Mfg/Logistics certifications card.
- [ ] 0.3 "4.5 h · saved every week" everywhere.
- [ ] §2 Hero.astro hero alt (A/B switch via config), card asset, mobile card hidden.
- [ ] 0.4 / 0.5 Inter + `marketing.css` + `mkt-*` classes (D1/D2, PROPOSAL); build them so they can be reverted if Matz declines.
- [ ] §2.0 hero sub default (a) + note; Clinic Administrator quote not used.

**P1**
- [ ] Type scale + section spacing (§1.2–1.3); remove the inline margins.
- [ ] Home, Industries, Quiz (one step per view), Demo form, WIP, Footer/Closing restyle.
- [ ] Hero motion + reduced motion.

**P2**
- [ ] Hub/pillars (v3), Light, FAQ accordion, ticker / consent polish.

Verify each page at 1440 / 1024 / 768 / 390, keyboard-tab under the sticky header (focus never hidden), and reduced motion on.

---

## 5. Open questions (remaining)

**For Matz**
1. (Closed: hero photo = mezzanine s4501, D13; A is the placeholder until Pablo delivers.)
2. (Closed: hero sub decided by István, D-sub2.)
3. (Closed: H1 = C, D-H1.)
4. Stats: keep 3 + "Illustrative figures", or remove until sourced? (Your 6:53 PM via Gallo, pending direct confirmation.)
5. (Closed: "Sku 1 hola" was replaced with sample data in the OT mockup. Review the 4 card mockups in index.md: **Mockup – pending Matz review**.)
6. (Closed: credibility line decided by István, D-cred. Placement in Figma is still a PROPOSAL.)
7. Demo duration ("20–45 minutes" is in the Legacy landing; OK on the site?) and the 20 s video duration.
8. Light page: name, privacy notice, leads mailbox, and whether it ships in phase 1.
9. Approve decisions D1–D12 below (all PROPOSAL).

**For Marco**
- Is "Clinic Administrator, Texas" a real client? Until he confirms, the quote is not used.

**For István:** closed. WIP H1 → D8 (Black 80 brand-line exception); industry heroes without a real Legacy screen → no card, D9.

**For Bill**
- None open. Inter is self-hosted (D12), and the Legacy card rasters are exported to `exports/legacy-cards/` (§3.9).

---

## 6. Decisions log (PROPOSAL, pending Matz)

| # | Date / by | Decision | Applied in |
|---|---|---|---|
| D1 | 2026-11-29 · István | `mkt-*` for marketing UI; `br-*` only inside product mockups | §0.5, §3 tables |
| D2 | 2026-11-29 · István | Inter; import `tokens/marketing.css` (required by Legacy for marketing pages); drop Roboto | §0.4, §1.3 |
| D3 | 2026-11-29 · István | Hero H1 Inter Bold 68 desktop / 40 mobile. Black 80 only for short H1s of ≤4 words (WIP, 404) | §1.3, §2, §3.6 |
| D4 | 2026-11-29 · István | Container 1200 within a max 1440 page; mobile margin 20 | §1.1 |
| D5 | 2026-11-29 · István | Industry heroes reuse the hero alt dark-overlay pattern; split photo removed | §3.2 |
| D6 | 2026-11-29 · István | Hub + pillars text-only until v3, with one real Legacy card per pillar where it exists (PROPOSAL) | §3.3 |
| D7 | 2026-11-29 · István (P0) | No visible watermark may remain in the branch: crop, and replace if the crop isn't enough; mark REFERENCE_PROPOSAL; AI-or-not = Matz | §0.1 |
| D8 | 2026-11-29 · István | WIP H1 "This page is still on shift." stays Black 80 as a brand-line exception to the ≤4-word rule | §1.3, §3.6 |
| D9 | 2026-11-29 · István | Industry heroes with no real Legacy screen get **no card** (don't reuse Overtime) | §3.2 |
| D10 | 2026-11-29 · István | Agrees: `Primary/Dark` #064DB7 for CTAs/text on white, and `Neutral/White` #F9F9F9 page background | §1.4 |
| D11 | 2026-11-29 · István | The 4 Gemini-watermarked photos stay **cropped for now** and are **replaced before launch** | §0.1 |
| D12 | 2026-11-29 · Bill (dev) + István | Inter is **self-hosted via `@fontsource/inter`** (no Google Fonts request); decided with dev | §0.4 |
| D-sub2 | 2026-11-29 · István, delegated by Matz (Matz, Web design room, 2026-11-29 8:27 PM CST: "le dejo la desicion a Istvan") | **Hero sub** = "Blue Roster finds who can cover it: certified, available, not already over OT. In under 5 minutes." No asterisk, no note; the "Illustrative figures" note stays only under the 3-stat strip. Supersedes D-sub (Matz in Bill's chat, 8:01 PM: "under 5 minutes es tiempo de trabajo del engine del sistema") | §2.0, §2.1 |
| D-cred | 2026-11-29 · István, delegated by Matz (Matz, Web design room, 2026-11-29 8:27 PM CST: "le dejo la desicion a Istvan") | **Credibility line** = "Built by shift scheduling consultants with 40+ years in the field." Don't name the consulting firm until Marco authorizes it | §2 |
| D13 | 2026-11-29 · Matz (directly to István: "si, la acabamos de crear. dale con mezzanine"; also via Bill) | **Hero photo = mezzanine s4501** (Pablo / ComfyUI); **replaces A**. A stays as the placeholder until Pablo delivers. Earlier conflicting relays (A via István at 7:53 PM, mezzanine via Bill) are resolved. Figma `1287:98` / `1287:377`, gradient 12.2:1 | §2 |
| D-H1 | 2026-11-29 · Matz (Planning room, relayed by István 8:05 PM) | **Home H1 = C** "Look around. Someone just called out." (replaces A "Who's certified…"). Bold 68 / 40 | §2.1 |
| D-544 | 2026-11-29 · Matz (Planning 8:05 PM, via Gallo) | **Example approved:** exact copy "Example: 544 lost hours = 68 shifts" (no plant size), carrying the "Illustrative figures" note. Not one of the 3 strip stats | §2.1 |
| — | 2026-11-29 · Matz (via Gallo, 6:53 PM) | Stats have no source, so they show "Illustrative figures" (pending direct confirmation) | §0.2, §2 |
| — | 2026-11-29 · correction | The hero sub without "in under 5 minutes" is István's proposal only; the default is (a) until Matz decides | §2.0 |

Superseded open questions for István (container, mobile margin, font, component family, H1 size, industry hero pattern, hub/pillars) are closed by D1–D6.

**§7 (István's art direction) governs on any conflict** with §0–§6, except where §2.0 records that Matz's answer is still pending.

---

### QA pass · hero + pillar card frames (2026-11-29, 8:40 PM CST)

| # | Check | Finding | Status |
|---|---|---|---|
| Q1 | Contrast, hero text on photo + gradient | The lightest pixel behind each layer was measured with the text hidden. A desktop: eyebrow (85% white) 10.2, H1 12.8, sub (92%) 11.4, link 13.7. Mezzanine desktop: 10.9 / 12.4 / 10.6 / 18.2. A mobile: 10.8 / 14.6 / 13.4 / 16.7. Mezzanine mobile: 10.5 / 14.0 / 13.0 / 16.5. All ≥ 4.5:1 | Pass |
| Q2 | Contrast, CTAs | "Book a demo" label `#F9F9F9` on `#064DB7` ≈ 7.3:1 (header + hero) | Pass |
| Q3 | Proof strip | Numbers: `#1E75F6` Bold 28 on white = 4.26:1. That's large text, which needs 3:1, so it passes. Labels were `#334155` and the note was `#5B6475`, neither a Styleguide token | **Fixed:** both → `#535353` (Neutral/Default · `--mkt-neutral-gray-600`, 7.8:1) in `1278:329`, `1278:584`, `1287:98`, `1287:377` |
| Q4 | Mobile sub wrap | "5" was stranded at the end of a line ("In under 5 / minutes.") | **Fixed:** NBSP in all 4 sub nodes. Now "In under / 5 minutes." |
| Q5 | Type scale | Desktop/mobile: H1 Bold 68/40 at 105%; sub 20/17 at 150%; eyebrow Semi Bold 14/12, +12% tracking; nav Medium 15; CTA Semi Bold 14. Consistent across A and mezzanine | Pass (the doc row was corrected from 1.4 to 1.5 to match Figma) |
| Q6 | Spacing | Text-stack gap 28 desktop / 20 mobile; text → card 300 px; card → edge 120 px; card top y 144; mobile bottom margin 48; side margins 120 / 16 | Pass. **Open:** the mobile side margin is 16 in Figma vs D4's 20, so Bill builds 20 (Figma to be aligned by István) |
| Q7 | Workload mockup bars | White labels on green `#059669` (3.8:1), red `#EF4444` (3.8:1) and blue `#1E75F6` (4.3:1) failed 4.5:1 | **Fixed:** labels `#121212` on green/red (≥ 5:1); Task bar → `#064DB7` (Primary/Dark) with white (7.6:1). Re-exported |
| Q8 | PROPOSAL tags in a public asset | The coverage-gaps export showed the PROPOSAL tags | **Fixed:** the public file hides the 2 PROPOSAL cards and their tags; tags are kept in `…-review` |
| Q9 | Hero gradient colour `#04142E` | Not a Styleguide or `marketing.css` token (the nearest sourced token is `--mkt-navy-900` `#002458`) | **Open:** add `--mkt-hero-overlay: #04142E` as a derived token, or switch to navy-900 and re-measure (István) |
| Q10 | Legacy UI inside mockups | Faithful to Legacy, so not changed: "Request before …" `#EF4444` 12 px on `#F9F9F9` ≈ 3.6:1; Action Center card text is ~8–9 px at card scale | **Open (product UI):** acceptable as an image with alt text; flag to Alex for the app. On pillar pages, show the Action Center export cropped/zoomed (`object-position: 20% 40%`) so cards read |
| Q11 | OT colour token conflict | Matz's rule says OT is green, but the Styleguide `Time/Overtime` is red `#EF4444`. There's no purple token for Planned OT | **Open:** Matz |
| Q12 | Upgrade vs Wix | The new hero has one dark photographic field, a 3-line H1, a single primary CTA and a real product mockup with clean data. The Wix site has busier imagery, mixed CTAs and watermarked AI art | Pass. Remaining polish: Q6 margin, Q9 token, and the final mezzanine file from Pablo |

## 7. Art direction (István) · PROPOSAL

Matz approves. This section only adds what §0–§6 don't cover; where it overlaps, it points to the existing section. Updated 7:50 PM CST.

### 7.1 Confirmed updates (they override anything above that differs)
- **Button/link blue confirmed:** `Primary/Dark` **#064DB7** = `--br-primary-dark` (7.63:1 on white). #1E75F6 stays for the brand and non-text use only (see §1.4).
- **Page background:** `Neutral/White` **#F9F9F9** (`--br-neutral-white`), replacing #F2F4F8 as the `body` background. Section rhythm: alternate **#F9F9F9** and **#FFFFFF** bands. #F2F4F8 is optional for an extra band only (see §1.4).
- **Gemini marks in 4 images:** Logistics `38643e7d`, Manufacturing `bed68e3e`, Healthcare `f45a2fe4`, and `c74688d7` (unused). Crop them at file level for now (see §0.1 for the crop boxes) and **replace all of them before launch**. A crop is interim only.
- **WIP H1 "This page is still on shift."** is an accepted **exception to the ≤4-word rule: Black 80** desktop / 48 mobile (see §1.3), because it is a brand line. This closes §5 "For István" Q1 and updates §3.6.
- **Industry heroes without a real vertical-specific Legacy screen get no card.** Never reuse the Overtime card on them. This closes §5 "For István" Q2 and confirms §3.2 (`card={null}`).

### 7.2 Hero photo direction (see §2 for the build)
- **Mezzanine s4501 chosen by Matz (replaces A)**
- **Both A and B are AI-generated** (A: Gemini; B: local ComfyUI) and stay **REFERENCE_PROPOSAL**. **Matz retouches the final** before launch. For B that means the orange beams, pseudo-text and grade; for A, the sparkle (replace, don't just crop).
- **Copy pairing (final, 2026-11-29):**
  - H1: C "Look around. Someone just called out." chosen by Matz for the Home hero (previously reserved for the Blue Men hero).
  - **Flag for Bill:** keep `HOME_H1 = 'C'` as the default, and keep it configurable.
  - Sub (final, István under Matz's delegation, 8:28 PM): "Blue Roster finds who can cover it: certified, available, not already over OT. In under 5 minutes." No asterisk and no note, because "under 5 minutes" is the engine's processing time. The "Illustrative figures" note stays only under the 3-stat strip.
  - Credibility line (small, above the stats strip): "Built by shift scheduling consultants with 40+ years in the field." Do not name Coleman until Marco approves.
- **Photo treatment (all pages):** one consistent blue-tinted night/dawn grade (navy shadows, cool highlights), and the `#04142E` overlay wherever text sits (see §2.1). People stay small, seen from behind or blurred, with **no close-up AI faces**. No legible fake text, logos or marks. Export AVIF/WebP at 1× and 2×; the hero is `fetchpriority="high"` and not lazy-loaded.
- **Card:** the real Legacy OT screen is shown **whole** (through the Request button), never cut at "Skills" (see §2). The sample data is already in the mockup `1292:476` (see §2), pending Matz review.
- Hero slow zoom: `transform-origin: 30% 50%` so the text side barely moves (timing per §1.7).

### 7.3 Rhythm and Blue Man rules (additions to §1.2, §1.6, §1.7)
- **Rhythm:**
  - Every section uses `section/lg` and the hero/closing use `section/xl` (see §1.2). No ad-hoc paddings.
  - Never put two adjacent sections on the same background (see 7.1).
  - One idea per section: a heading, max 3 cards, and one visual.
  - Card grids are always complete rows (3 or 2, or 1 on mobile), with no orphan card.
- **Blue Men:**
  - Focal figures alternate L/R **down the page**, the first one opposite the hero text.
  - **One cropped bust per page + one waving Blue Man at the closing CTA**, and nothing more.
  - Idle float **2–4 px, 3–4 s loop**. This tightens §1.7's ≤6 px.
- **No grey placeholder boxes on public routes:** until the pose files arrive, collapse the Blue Man slot (text spans 7/12) and keep the PLACEHOLDER only in a dev/`?debug` view. This refines §1.6.
- **Logo and Blue Men** may share a screen but **never interact** (no touching, pointing, sitting on or overlapping), with 64 px clearance (see §1.6).
- **Rooster slots:** home, **quiz-calculating (~1.5 s)** and the **first-visit-only loader**. All show a **static logo placeholder** until Matz delivers his animation (see §1.7 / §3.8). The Home slot renders nothing when empty: no reserved blank box like the one under the hero today.
- **Mockups:** real Legacy/Storybook only (see §1.6), all with the same frame, radius (16 desktop screen / 28 phone), shadow `0 16px 40px rgb(0 20 60 / .16)` and the same scale within a row.
- **Closing band:** as in §3.8, with ONE "Book a demo" + the quiz link, no stats, no durations, and the waving Blue Man on the side opposite the previous section's figure.

### 7.4 Per-page visual fixes from the QA shots (`/workspace/qa-shots/`)
**Home** (desktop + mobile)
1. The hero is a dashed placeholder box with the H1 in a white card, with no image and no impact. Replace it with §2 and 7.2.
2. The quiz band is jammed into the bottom of the hero. Make it its own section on a white band (see §3.1 #3).
3. Remove the empty rooster box and the light-blue Blue Man boxes (7.3).
4. "Schedules that think…" has an orphan third card next to a Blue Man box. Use 3 equal cards in one row. "How it works" has mismatched mockup scales and big empty areas. Use equal-height steps with the same frame and scale (7.3).
5. Mobile: the nav is **expanded on load** and pushes the hero down; collapse it to the hamburger. The consent banner covers about 1/3 of the viewport; make it a compact bar of ≤30% viewport height that never covers the hero CTAs (refines §3.8 P2 → P1).

**Industries** (Manufacturing seen; same template for Logistics and Healthcare)
1. The hero photo shows the **Gemini sparkle**. Fix it per 7.1, then move to the dark-overlay hero (§3.2), with no card unless a real vertical screen exists.
2. The ticker wraps to 2 lines and reads like a broken nav. Use a single-line marquee or a scrollable chip row (14 px, pill radius).
3. "Illustrative figures" is repeated under every stat card. Put one note under the strip (see §0.2).
4. Spanish "[Pendiente: stat sin fuente]" text is visible on the cards. Remove it (7.5). Drop the number from the H2 "From gap to covered in under 5 minutes."
5. One feature card ("Demand-driven scheduling") looks stuck half-faded. The card-in fallback must end at opacity 1 (see §1.7).

**Quiz**
1. All the steps stack on one long page. Show one step per view (see §3.4).
2. Hide the PROPOSAL/dev caption on the public route.
3. There's no Blue Man on the entry screen. Add Raising hand on entry and Arms up on the result (desktop, beside the card).
4. Make the selected state obvious (tint + #064DB7 border, see §3.4), with Continue on the right and full width on mobile.
5. Add the ~1.5 s quiz-calculating static logo before the result (7.3).

**Demo**
1. Developer content is rendered on the page: "DECISION PAGE", "What should happen on a real submit" and "Three ways to build it". Move it to the docs and keep it off the page.
2. The hero bullets use unapproved stat wording ("Save managers 4.5 hours a week", see §0.3). No numbers in the hero, or reuse the 3 strip items plus one note.
3. Spanish `[Pendiente: …]` tags (duration, timezone, SMS) are visible. Use "Pending" in a dev view only (7.5). This overrides §3.5's visible tag.
4. The grey static calendar and the floating "You're booked" specimen read as broken. Use the 7/5 split (§3.5), show the specimen only after submit, and give the disabled submit ≥3:1 boundary contrast.

**WIP / 404**
1. H1 Black 80 exception (7.1), with "WORK IN PROGRESS" as the eyebrow, **Back to home** primary + Talk to us.
2. A waving Blue Man away from the logo, on a #F9F9F9 band, centred, padding `section/xl`.
3. Every missing route and dead link lands here, and the 404 uses the same layout (`noindex`).

### 7.5 On-screen placeholders
- Public routes show placeholder text **only in English**: **"Pending"** or **"This page is still on shift."**
- No Spanish, no node IDs, no tool names and no dev captions. Internal notes go in code comments or a `?debug` view.
- Missing pages lead to the WIP placeholder page (§3.6), never to a dead link.
