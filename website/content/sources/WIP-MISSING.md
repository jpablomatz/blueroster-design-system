# Missing pages — what each needs (shown as WIP 1260:2090 / 1260:2249 until ready)

All of these use the WIP template with noindex until real content ships. None may show prices or unapproved stats.

| Page / route | Needs before it can go live | Owner (suggested) |
|---|---|---|
| /privacy | Legal review of /workspace/blue-roster/copy/privacy-policy-draft.md. Must list the data collected (demo form, quiz answers are anonymous, early-access email), processors (analytics, scheduler, CRM), retention, rights and a contact email. Needed BEFORE the Light early-access email field goes live. | Legal + Hemmingway |
| /terms | Terms of service text, governing law and entity name; legal sign-off | Legal |
| /cookies (or a section in privacy) | Cookie list from the analytics stack, consent banner decision (needed if EU/CA traffic) | Legal + Gallo |
| /accessibility | Statement, WCAG 2.2 AA target, contact for issues | Gallo + Hemmingway |
| /security | Only real practices (hosting, encryption, SSO if it exists). No invented certifications | Eng + Legal |
| Book a demo (scheduler) | Scheduler tool chosen, form fields (name, work email, company, industry), confirmation page firing `demo_booked`, destination inbox/CRM | Neil + Gallo |
| Light version page / early access | Product decision on Light (Pendiente), waitlist destination (CRM list), privacy notice, `light_waitlist_submit` event. Until then the Light path → Book a demo | Matz + Neil |
| "Talk to us" lead email on WIP (Pendiente) | Real sales/contact address or route to /contact | Neil |
| Hub /active-scheduling + pillar pages | Pages with anchors #coverage-gaps, #skills-certifications, #overtime-costs (quiz routing depends on them) | Design + Hemmingway |
| /help (Help center) | Content source (docs tool or static pages), search scope | Support + Gallo |
| /careers, /blog (if linked in footer) | Decide whether to link them at all. Otherwise remove from the footer or point to WIP | Neil |
| Social links (LinkedIn, Facebook, Instagram) | Real profile URLs | Neil |
| Blue Man pose · checking phone | Missing Blue Man pose: checking phone (for How it works). McBess to propose; Standing tablet is used meanwhile | McBess |
| 404 | Existing 404 design from the earlier phase; reuse the header/footer v2 | Gallo |

WIP template behaviour: title `{Page name} · Coming soon | Blue Roster`, robots noindex, excluded from the sitemap, primary CTA Back to home (`cta_click{cta:"back_home",location:"wip"}`).

## 2026-12-07 · Art direction (István, delegated by Matz)
- Hub industry strip: Logistics, Manufacturing, Healthcare, Fire Departments are links (sitewide order); Security, Facilities, Retail & Food Service stay plain text (no pages). Focus ring 2px #064DB7.
- Fire hero <1024 only (`.hero-alt--fire`): overlay #04142E 35%→88%@55%→96% became 65%→88%@52%→58%@68%→45%. Worst-case text contrast on photo pixels ≥ 5.3:1 at 360–1023 px. Desktop unchanged (worst 12.4:1).
