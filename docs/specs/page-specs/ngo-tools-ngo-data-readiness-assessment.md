# NGO Data Readiness Assessment (Interactive Diagnostic)

URL: `/tools/ngo-data-readiness-assessment`            Wave: 2        Owner role: M&E Product Lead + Frontend Engineer  
Buyer segment: NGO & M&E Directors  
Search intent: commercial / interactive diagnostic  
Primary keyword: `ngo data readiness`     Secondary keywords: `me system maturity assessment`, `donor dqa readiness score ngo`  
Title tag (<=60 chars): `NGO Data Readiness Assessment (5-Min Score) | BitWorks` *(54 chars)*  
Meta description (150-155 chars): `Score your NGO's M&E data readiness in 5 minutes across field collection, deduplication, DQA audit lineage, M-Pesa CVA, and Kenya ODPC privacy.` *(146 chars)*  
H1: `NGO M&E Data & Compliance Readiness Assessment`  
Purpose and conversion goal: Convert visiting NGO leaders into segmented high-intent leads by diagnosing weaknesses across 5 operational pillars and routing them straight into matched Wave 1 sprints (`Row 288`).

Sections in order:
1. Interactive 12-Question Scored Diagnostic (Server Wrapper + Client Assessment):
   - Covers 5 Dimensions: `Offline Field Capture`, `Indicator / Donor Automation`, `Beneficiary Deduplication`, `M-Pesa CVA Reconciliation` (if applicable), `Kenya ODPC Data Protection & Grant Sustainability`.
2. Dynamic Result Scorecard (`0–100` Maturity Band: *Spreadsheet Fragile* | *Transitional* | *Audit-Ready*):
   - Highlights top 3 concrete risks + tailored next actions (e.g., recommends staying on free Kobo if low complexity, OR booking `/offers/ngo-data-quality-audit` / `/offers/me-system-in-30-days`).
3. Email Scorecard Gate (`LeadMagnetEmailGate`) — `"Send Detailed Recommendations PDF to Share With Your Program Director"` (fires `lead_magnet_submit`, `segment=ngo_me`).
4. Methodology Explanation (how scoring weights DQA & ODPC regulatory exposure).
5. FAQs & CTA.

Unique content requirements:
- Never gate the score itself behind an email wall — show the radar/pillar score immediately on completion, and offer email capture strictly for the **shareable executive PDF brief**.

Proof elements:
- Clear scoring rubric anchored against ODPC small-entity non-exemption and USAID/FCDO DQA standards.

Pricing and timeline block:
- Self-Assessment: **Free (`KES 0`)**. Recommended Deep Audit Sprint: **KES 95,000 – 150,000** (`/offers/ngo-data-quality-audit`).

FAQs (5-8):
1. Who inside an NGO should complete this readiness assessment?
2. Are our quiz responses saved or shared publicly?
3. What score indicates high risk before a USAID or FCDO Data Quality Assessment?
4. Will a low score trigger a pushy sales pitch? (Clarify candid recommendations including free tool fixes.)
5. How can we share the detailed scorecard with our grant committee or board?

Schema types: `WebApplication` (`price: "0"`), `FAQPage`, `BreadcrumbList`  
Internal links: up to `/ngo`, across `/tools/sample-size-calculator`, `/offers/ngo-data-quality-audit`, down `/solutions/ngo-me-software-kenya`, `/ngo/procurement-and-registration`  
CTA: Primary `Email Executive Readiness PDF`, Secondary `Book 15-Min Score Review` (`/book-a-call?segment=ngo_me`)  
Canonical and hreflang: Self-canonical; no hreflang.  
Acceptance criteria:
- Immediate score visible client-side without email lock; GA4 `tool_calculation` + `lead_magnet_submit` fire accurately.
