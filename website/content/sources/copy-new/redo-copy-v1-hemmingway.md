# New copy for the Redo pages · v1 · PROPOSAL (Matz approves)

Rules: real stats only, no prices ("free", "complimentary", "no credit card" left out), demo length left out until Matz decides 20 vs 45 min.

---

## 1. Contact form (`/contact`, replaces "Contact us" -> /blank)

**Eyebrow:** Contact
**H1:** Let's talk shifts.
**Sub:** Tell us how your operation runs. We'll get back to you within one business day. *(Pendiente: confirm response time with Matz)*

| Field | Label | Placeholder | Required | Error |
|---|---|---|---|---|
| name | Full name | Jane Smith | yes | Please enter your name. |
| email | Work email | jane@company.com | yes | Please enter a valid work email. |
| company | Company | Acme Manufacturing | no | |
| role | Job title | Operations Manager | no | |
| industry | Industry | Select one (Manufacturing, Healthcare, Logistics, Other) | no | |
| message | How can we help? | Tell us about your team, your shifts, or your biggest scheduling headache. | no | |

**Button:** Send message
**Privacy line:** We'll only use your details to reply to you. *(Pendiente: link to privacy policy)*
**Success:** Got it. We'll be in touch soon. Want to see it in action? **[Book a demo]**
**Fail:** Something went wrong. Try again, or email us at **[Pendiente: email for leads]**.

---

## 2. Demo scheduler (`/book-online`, replaces Wix Bookings)

### Step 0 · Landing
**H1:** See Active Scheduling on your own schedule.
**Sub:** Who's certified. Who's available. Who's already over OT. We'll show you how Blue Roster answers all three, for your operation.
**Bullets:**
- Fill an open shift in under 5 minutes.
- Save managers 4.5 hours a week.
- 78% of shift swaps handled without a supervisor.
**Service card:** Intro to Blue Roster · Live walkthrough with our team · [Pendiente: duration]
**Button:** Pick a time

### Step 1 · Slot
**H2:** Pick a time that works.
**Helper:** Times shown in your time zone ({tz}).
**Empty day:** No times left this day. Try another date.
**Button:** Next

### Step 2 · Your details (same fields as Wix)
**H2:** Tell us about you.
| Field | Label | Required |
|---|---|---|
| name | Full name | yes |
| email | Work email | yes |
| phone | Phone | no |
| company | Company | no |
| role | Job title | no |
| message | Anything we should know before the call? | no |
**Summary box:** Intro to Blue Roster · {date} · {time} {tz} · [Change]
**Consent:** By booking, you agree to receive reminders about this demo by email. *(SMS only if Matz keeps phone reminders)*
**Button:** Book my demo

### Step 3 · Confirmation
**H1:** You're booked.
**Body:** {date} at {time} {tz}. We've sent the details and a calendar invite to {email}.
**Secondary:** Need to change it? Use the link in your email.
**Button:** Back to home

### Emails
**Confirmation subject:** You're booked: Blue Roster demo on {date}
**Reminder subject (24 h before):** Tomorrow: your Blue Roster demo at {time} {tz}
**Body (both):** Hi {first_name}, we'll walk you through Active Scheduling: who's certified, who's available, and who's already over OT. Join here: {link}. Need a new time? {reschedule_link}

---

## 3. 404

**H1:** This shift doesn't exist.
**Body:** The page you're looking for moved or never made the schedule.
**Buttons:** Go to home · Book a demo
*(Visual: one Blue Man checking an empty roster; Blue Men only, no logo interaction)*

---

## 4. Global CTAs (header and closing blocks)
- Header: **Request a Demo** (kept as is)
- Closing block H2: **Ready to stop chasing shifts?**
- Closing sub: Book a walkthrough and see Active Scheduling with your own rules.
- Button: **Book a demo** (replaces "Book a Free Demo")
