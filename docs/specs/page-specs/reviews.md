# BitWorks Client Reviews (`/reviews`)

URL: `/reviews`            Wave: 1        Owner role: Content Owner + Account Lead  
Buyer segment: All 3 Segments (KE SME, US/UK Enterprise, NGO)  
Search intent: commercial / reputation verification  
Primary keyword: `bitworks reviews`     Secondary keywords: `bitworks kenya testimonials`, `bitworks clutch reviews`  
Title tag (<=60 chars): `BitWorks Client Reviews & Verified Outcomes | Nairobi` *(53 chars)*  
Meta description (150-155 chars): `Verified client reviews, project outcomes, and third-party Clutch/Google review links for BitWorks software engineering in Nairobi, Kenya.` *(140 chars)*  
H1: `Verified Client Reviews & Project Outcomes`  
Purpose and conversion goal: Give buyers checking reputation after outbound or RFP outreach an honest, zero-hype review hub containing **only real verifiable reviews** (`BW-002`, `BW-016`).

Sections in order:
1. Hero + External Verification Bar (direct clickable links to **real** verified Google Business Profile & Clutch profile URLs — never root `clutch.co` links; if Clutch profile is not live yet, omit until verified).
2. Verified Client Reviews Grid (`Client Name` or *Permitted Anonymized Role*, `Company`, `Project Scope`, `Delivered Link to /case-studies/*`, `Verbatim Quote`, `Date`).
3. How We Measure Delivery (Sprint Velocity, Uptime/QA Handover, Client Ownership — zero fabricated `99%` / `4.9/5` widgets unless computed transparently from verified listed reviews).
4. Case Study Cross-Links (`/case-studies/penta-o-sacco-core-banking`, `/case-studies/haoswipe-real-estate-app`, `/case-studies/mediconsult-clinic-booking`, `/case-studies/agritech-yield-forecasting`).
5. FAQs & CTA (`Request Client Reference Check`).

Unique content requirements:
- **Zero Tolerance Gate:** Completely excludes synthetic testimonials (`PayStack Nairobi`, `ShopEasy`, `Otoqi/Sendy` video placeholders, `Sarah Johnson`, `Testimonials.tsx` Unsplash faces). Even if only 2–4 real reviews exist at launch, publish 2–4 real ones honestly rather than padding with fakes.

Proof elements:
- Direct links to verified external review profiles + named case studies + offer to provide private phone/email client references during RFP due diligence.

Pricing and timeline block:
- N/A (trust page) — clear sidebar CTA to `/book-a-call` and `/get-a-quote`.

FAQs (5-8):
1. Can BitWorks provide direct contact details for past client reference checks?
2. Do you list NGO or donor clients publicly on this reviews page? (Clarify permission-first privacy rule.)
3. How can existing BitWorks clients submit an independent review?
4. What happens if a sprint milestone misses agreed acceptance criteria?
5. Where can I inspect real shipped products rather than quotes?

Schema types: `WebPage`, `BreadcrumbList`, `FAQPage` *(Only emit `Review`/`AggregateRating` JSON-LD once backed 1:1 by verified external/permitted reviews rendered visibly on this URL).*  
Internal links: up to `/`, across `/about/team`, `/portfolio`, `/ngo/capability-statement`, down `/case-studies/penta-o-sacco-core-banking`, `/book-a-call`  
CTA: Primary `Book a Discovery Call` (`/book-a-call`), Secondary `Request Private References` (`/contact`)  
Canonical and hreflang: Self-canonical; no hreflang.  
Acceptance criteria:
- Zero `Testimonials.tsx` synthetic faces, zero `clutch.co` root links, owner written consent archived for every quoted review.
