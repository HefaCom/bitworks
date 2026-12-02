# Software for NGOs in Kenya (NGO & M&E Hub — `/ngo`)

URL: `/ngo`            Wave: 1        Owner role: Product Lead + M&E Architect  
Buyer segment: NGO & M&E  
Search intent: commercial / navigational hub  
Primary keyword: `software for ngos kenya`     Secondary keywords: `ngo software development nairobi`, `me software systems kenya`, `kobo mpesa integration ngo`  
Title tag (<=60 chars): `Software for NGOs in Kenya: M&E, Reporting, Disbursement` *(56 chars)*  
Meta description (150-155 chars): `Custom NGO software engineering in Kenya: offline M&E systems, Kobo/ODK dashboards, beneficiary deduplication, and M-Pesa CVA reconciliation.` *(142 chars)*  
H1: `Software for NGOs in Kenya: M&E, Reporting & Disbursements`  
Purpose and conversion goal: Act as the primary Segment C category hub linked from top navigation (`Solutions -> NGOs & M&E`), routing Program Directors, MEAL Leads, and Procurement Officers cleanly into solutions, sprints, pricing, tools, and compliance assets (`Row 292`).

Sections in order:
1. Segment Hero — clear positioning around open M&E standards + Kenya payments/compliance; links to `/book-a-call?segment=ngo_me` & `/ngo/capability-statement`.
2. Core Problems We Solve for Implementing Partners (`5` scannable cards: Offline ASAL Data, Kobo/ODK Consolidation, Beneficiary Deduplication, M-Pesa CVA Reconciliation, USAID/FCDO DQA Readiness).
3. Solutions & Productized Sprints Directory (Wave 1+2 cards linking to `/solutions/ngo-me-software-kenya`, `/offers/me-system-in-30-days`, `/offers/kobotoolbox-odk-custom-integration`, `/solutions/cash-transfer-mpesa-disbursement-ngo`, `/solutions/beneficiary-management-system-kenya`).
4. Honest Tooling Stance (`Why We Pair With Kobo, ODK & DHIS2 Instead of Locking You Into Expensive SaaS` → link `/compare/kobotoolbox-vs-odk-vs-commcare`).
5. Grant-Cycle Pricing Summary → `/pricing/me-system`.
6. Free M&E Tools & Resources Strip → `/tools/sample-size-calculator`, `/tools/ngo-data-readiness-assessment`, `/resources/me-systems-buyers-guide`.
7. Procurement & Safeguarding Confidence Bar → `/ngo/capability-statement` & `/ngo/procurement-and-registration`.
8. FAQs & CTA Band.

Unique content requirements:
- Explicitly state synthetic demo policy and non-endorsement rule (zero UN/USAID/NGO partner badge fakes).
- Consolidate `/volunteer-onboarding-background-check-app-kenya` (+ `/us/`, `/uk/` clones) cleanly via `301`.

Proof elements:
- Link to `/ngo/capability-statement`, `/ngo/procurement-and-registration`, and cross-domain commercial proof (`/case-studies/penta-o-sacco-core-banking` for M-Pesa B2C/audit trails, `/case-studies/mediconsult-clinic-booking` for privacy workflows).

Pricing and timeline block:
- Summary cards linking to `/pricing/me-system` (`$750` Audit → `$3.5k–$7.3k` Kobo Sprint → `$8.5k–$12.3k` 30-Day Core → `$29k–$60k` Multi-Donor Build).

FAQs (5-8):
1. Does BitWorks work with local Kenyan CBOs as well as large international implementing partners?
2. Can we hire BitWorks just to connect KoboToolbox to Power BI instead of building from scratch?
3. How do you ensure software sustainability after a donor grant closes?
4. Does BitWorks meet standard Kenyan NGO procurement requirements (CR12, KRA TCC, ODPC, PSEAH)?
5. How quickly can BitWorks prepare a technical quote for an upcoming grant proposal or RFP?

Schema types: `Service` (`OfferCatalog`), `FAQPage`, `BreadcrumbList`  
Internal links: up to `/`, across `/services`, `/pricing/me-system`, down `/solutions/ngo-me-software-kenya`, `/offers/me-system-in-30-days`, `/ngo/capability-statement`, `/ngo/procurement-and-registration`  
CTA: Primary `Schedule NGO Discovery Call` (`/book-a-call?segment=ngo_me`), Secondary `Capability Statement & Procurement` (`/ngo/capability-statement`)  
Canonical and hreflang: Self-canonical `https://www.bitworkske.com/ngo`; consolidates `/volunteer-onboarding-background-check-app-kenya` via `301`; no hreflang.  
Acceptance criteria:
- Linked visibly inside primary top navigation (`Navigation.tsx`); zero fake donor seals; passes `>= 600` words and CWV LCP `< 2.5s`.
