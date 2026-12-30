# Landing quiz + Work in progress page — copy v1.1 (PROPOSAL, Hemmingway)
No prices. Only approved stats. Matz approves.

## Quiz (3 steps, tappable cards, br-* components)
Entry
- H: Find your fastest path to a full schedule.
- Sub: Three quick questions. Takes under a minute.
- CTA: Start
- Progress label: Step {n} of 3 · Back

Q1. Where do your teams work?
- Manufacturing
- Logistics
- Healthcare
- Something else that runs on shifts

Q2. What breaks your schedule most often?
- Last-minute call-outs
- Certifications that lapse or go unchecked
- Overtime that runs over budget

Q3. How do you want to start?
- See it with our team (demo)
- Try it yourself (light version)  [Pendiente: nombre y destino de la versión light / "Try us"]

Result card (un solo CTA según la elección; v1.1 con notas de Neil)
- Eyebrow: Your fit
- H: {Industry} teams know {pain}. Here's how Blue Roster handles it.
  - pain strings: "last-minute call-outs" · "lapsed certifications" · "overtime that runs over budget"
  - other: "Shift teams know {pain}. Here's how Blue Roster handles it."
- Why line (por dolor):
  - call-outs: Open shifts go only to people who are certified, available and under OT. Under 5 minutes to fill a shift.
  - certifications: Expired licenses never make the schedule. Zero license gaps.
  - OT: Blue Roster flags who's already over OT before you make the call.
- CTA único (demo): Book a demo
- CTA único (light): Try Blue Roster  [Pendiente: solo cuando exista Light; mientras, la opción 3 se oculta y todos ven Book a demo]
- Link de texto bajo el CTA (visible solo el texto): Or read the {Industry} page first →

Hero quiz entry (CTA secundario en el hero, punto de Neil)
- Find your fit in 3 questions

Proof strip (bajo el hero / tras How it works)
- 78% of swaps without a supervisor
- Under 5 minutes to fill a shift
- 4.5 hours saved per week
  (Fix: en Manufacturing la card dice "4.5h lost"; el stat aprobado es "saved".)

Routing (para Alex/Gallo)
- Industria → /manufacturing · /logistics · /healthcare · other → /active-scheduling
- Dolor → ancla del pilar: call-outs → #coverage-gaps · certifications → #skills-certifications · OT → #overtime-costs
- Analytics: evento por paso (quiz_start, quiz_q1/q2/q3, quiz_result) con industry, pain, path. Sin datos personales en el quiz.

Microcopy
- Skip link: Skip the quiz, show me everything → /active-scheduling
- Error (sin selección): Pick one to keep going.

## Work in progress page (privacy, terms, etc.)
- H: This page is still on shift.
- Sub: We're finishing it right now. Check back soon.
- Body: In the meantime, the rest of the site is open for business.
- CTA primary: Back to home
- CTA secondary: Talk to us  [Pendiente: email de leads]
- Alt text del Blue Man placeholder: A Blue Man in a hard hat setting up a "Work in progress" sign.  (si la pose no lleva letrero: "A Blue Man waving from the job site.")
- Meta title: {Page name} · Coming soon | Blue Roster
- Meta description: This Blue Roster page is in progress. Explore Active Scheduling while we finish it.
- Robots: noindex
- Nota legal: privacy y terms necesitan texto legal real antes de publicar; el placeholder no sustituye la política. Hay un borrador en /workspace/blue-roster/copy/privacy-policy-draft.md (requiere revisión legal).

## Alt: Light early access (propuesta de Neil; Matz elige)
- H: Blue Roster Light is almost ready.  [Pendiente: nombre final de Light]
- Sub: Leave your work email and you'll be first to try it.
- Field: Work email · Error: Use your work email so we can reach the right team.
- CTA: Get early access  (evento: light_waitlist_submit)
- Alt link: Don't want to wait? Book a demo
- Success: You're on the list. We'll email you when it's ready.
