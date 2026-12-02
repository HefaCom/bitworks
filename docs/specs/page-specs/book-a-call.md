# Book a Free Software Consultation (`/book-a-call`)

URL: `/book-a-call`            Wave: 1        Owner role: Full-Stack Engineer + Solutions Architect  
Buyer segment: US/UK Enterprise / NGO Program Leads / Kenya SME  
Search intent: transactional  
Primary keyword: `book software consultation`     Secondary keywords: `schedule technical discovery call bitworks`, `hire kenya developers call`  
Title tag (<=60 chars): `Book a Technical Discovery Call | BitWorks` *(42 chars)*  
Meta description (150-155 chars): `Schedule a 15 or 30-minute engineering call with BitWorks in EAT, GMT, or EST hours. Scope M-Pesa, NGO M&E systems, or dedicated developer squads.` *(149 chars)*  
H1: `Book a 15- or 30-Minute Software Discovery Call`  
Purpose and conversion goal: Provide immediate frictionless calendar scheduling across US, UK, and East Africa timezones — eliminating the `0`-booking-widget gap (`BW-007`).

Sections in order:
1. Compact Conversion Hero — who you'll meet (Principal Architect / Delivery Lead, zero high-pressure sales scripts) + Segment Selector pills (`US/UK Engineering Squad` | `Kenya Software / M-Pesa / eTIMS` | `NGO & M&E System`).
2. `CalEmbedBooking` Widget — pre-configured for **15-min Rapid Fit Check** or **30-min Architecture & Budget Review**, automatically respecting visitor's local timezone (EAT / GMT / EST / PST).
3. What Happens on the Call (3 steps: Scope clarification -> Honest build/buy/stack advice -> Exact written estimate & timeline within 24h).
4. Async Alternative Bar — prefer no meeting? Route straight to `/get-a-quote` or `wa.me/254707615535`.
5. Pre-Call NDA & Security Reassurance link → `/about/security-and-compliance`.
6. Minimal FAQs (4–5 brief call logistics questions).

Unique content requirements:
- Eliminate every non-essential navigation distraction on this booking view (`focused funnel layout` keeping conversion rate high).
- Instrument Cal.com booking completion callback directly into GA4 `schedule_confirmed` (`15-measurement-plan.md`).

Proof elements:
- Verified lead architect bio preview linking to `/about/team` + explicit zero-obligation promise.

Pricing and timeline block:
- Discovery Call: **Free (`30 mins`)**. NDA provided prior to call upon checkbox request.

FAQs (5-8):
1. Will I speak with an actual engineer/architect or a non-technical salesperson?
2. Can BitWorks sign a mutual NDA before we share our product architecture or RFP TOR?
3. What hours are available for US East/West Coast and UK London buyers?
4. What should I prepare before the 30-minute scoping session?
5. How fast do we receive a formal proposal or cost estimate after the call?

Schema types: `ContactPage`, `FAQPage`, `BreadcrumbList`  
Internal links: up to `/contact`, across `/get-a-quote`, `/pricing`, down `/about/team`, `/about/security-and-compliance`  
CTA: Primary `Confirm Calendar Slot` (Cal.com submit), Secondary `Get Async Quote Instead` (`/get-a-quote`)  
Canonical and hreflang: Self-canonical `https://www.bitworkske.com/book-a-call`; no hreflang.  
Acceptance criteria:
- Cal.com embed loads interactively without console errors; timezone switches EAT/GMT/EST accurately; GA4 `book_call_click` & `schedule_confirmed` verified.
