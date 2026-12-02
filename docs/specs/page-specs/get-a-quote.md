# Get a Software Development Quote in 24 Hours (`/get-a-quote`)

URL: `/get-a-quote`            Wave: 1        Owner role: Full-Stack Engineer + Product Lead  
Buyer segment: Kenya SME / NGO & M&E / US-UK Enterprise  
Search intent: transactional  
Primary keyword: `software development quote kenya`     Secondary keywords: `request software proposal`, `mpesa system quote`, `ngo me proposal`  
Title tag (<=60 chars): `Get a Software Development Quote in 24 Hours | BitWorks` *(55 chars)*  
Meta description (150-155 chars): `Scope your M-Pesa integration, custom app, NGO M&E build, or dedicated team in 2 minutes. Receive an instant budget range and a 24-hour proposal.` *(147 chars)*  
H1: `Get a Scoped Software Quote in 24 Hours`  
Purpose and conversion goal: Replace single-page `/contact` guesswork with a segmented `QuoteEstimatorWizard` that pre-qualifies segment, budget currency (`KES`/`USD`/`GBP`), timeline, NDA/RFP needs, and logs full UTM attribution to D1 + GA4 (`BW-006`, `BW-007`).

Sections in order:
1. Interactive 4-Step `QuoteEstimatorWizard` (accepting URL query pre-fills like `?service=mpesa`, `?offer=me-30d`, `?region=us`):
   - Step 1: Buyer Segment (`Kenya/EA Business` | `NGO / Donor Program` | `US/UK Engineering Squad`)
   - Step 2: Solution Scope & Core Integrations (e.g., Daraja STK/B2C, eTIMS, Kobo/ODK, Beneficiaries, Dedicated Stack)
   - Step 3: Preferred Currency & Target Launch Window (auto-defaults KES/USD for KE/NGO, USD/GBP for US/UK)
   - Step 4: Contact Details + Optional File/TOR Brief Link + `"Send Mutual NDA First"` toggle.
2. Live Instant Budget Band Preview (calculated cleanly client-side before submit so buyer sees transparent alignment immediately).
3. Confirmation View → direct calendar slot link (`/book-a-call`) + WhatsApp express option.
4. Security & Privacy Trust Note (`/privacy`, ODPC alignment, zero third-party list selling).

Unique content requirements:
- **Critical Fix (`BW-007`):** Never display `KES` currency options when segment is `US/UK Engineering Squad`.
- Capture hidden `utm_source`, `utm_medium`, `utm_campaign`, `landing_page`, and `referrer` into `POST /api/contact` (`D1 leads table`).

Proof elements:
- Transparent 24-hour response SLA + option to request mutual NDA upfront.

Pricing and timeline block:
- Displays live segment-matched estimated range (`KES` / `USD` / `GBP`) dynamically inside Step 3 & Step 4.

FAQs (5-8):
1. How accurate is the instant quote range shown in the estimator?
2. Can NGOs attach a Terms of Reference (TOR) or RFP document link with their inquiry?
3. How soon will an engineer reply after I submit the quote request?
4. Do you accept LPOs, milestone invoicing, or phased grant-cycle payments?
5. Is my project idea covered under confidentiality/NDA upon request?

Schema types: `ContactPage`, `FAQPage`, `BreadcrumbList`  
Internal links: up to `/pricing`, across `/book-a-call`, `/free-technical-audit`, down `/ngo/procurement-and-registration`, `/about/security-and-compliance`  
CTA: Primary `Submit Quote Request`, Secondary `Book Call Directly` (`/book-a-call`)  
Canonical and hreflang: Self-canonical; no hreflang.  
Acceptance criteria:
- `POST /api/contact` stores `segment`, `budget_tier`, `currency`, `utm_*`, and `source_page`; GA4 `generate_lead` fires only on `201` success; US/UK segment never renders `KES`.
