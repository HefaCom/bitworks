# Free Website and Technical Audit (`/free-technical-audit`)

URL: `/free-technical-audit`            Wave: 1        Owner role: Lead Performance & SEO Engineer  
Buyer segment: Kenya SME / Startup CTO / NGO Operations  
Search intent: transactional / lead magnet  
Primary keyword: `free website audit kenya`     Secondary keywords: `technical seo speed audit`, `app architecture audit nairobi`  
Title tag (<=60 chars): `Free Website & Technical Audit (48-Hr Report) | BitWorks` *(56 chars)*  
Meta description (150-155 chars): `Get a manual engineering review of your website speed, Core Web Vitals, mobile UX, M-Pesa checkout flow, and technical SEO within 48 business hours.` *(150 chars)*  
H1: `Free Website, Speed & Technical Architecture Audit`  
Purpose and conversion goal: Offer high-trust engineering value upfront—manually auditing slow WordPress/custom sites, broken checkout/STK flows, and SEO blockers—and converting qualified organizations into rebuilds or Wave 1 sprints (`BW-016`).

Sections in order:
1. Hero + Inline Request Form (`Website/App URL`, `Primary Frustration: Slow Speed | Low Leads | Broken M-Pesa/Forms | Security/SEO`, `Work Email`, `WhatsApp Optional`).
2. What Our Engineers Manually Inspect (Core Web Vitals / LCP bottleneck, Mobile usability, Google Search Console/indexation/canonical errors, SSL/header hygiene, Lead-capture & WhatsApp/M-Pesa funnel friction).
3. Sample Audit Deliverable Preview (annotated screenshot of anonymized 1-page scorecard + prioritized Top 5 Fix Backlog).
4. Zero-Fluff Guarantee ("Written by an engineer in 48 business hours — NOT an automated spam PDF generator").
5. Related Paid Deep Audits (`/offers/etims-readiness-audit`, `/offers/ngo-data-quality-audit`).
6. FAQs & CTA.

Unique content requirements:
- Cap volume/qualification expectations honestly (`"We inspect up to 10 qualified businesses/NGOs per week manually"` — prevents spam expectations while preserving credibility).

Proof elements:
- Anonymized visual scorecard example explaining LCP render delay, canonical misconfiguration, and checkout abandonment fixes.

Pricing and timeline block:
- 5-Point Technical Scorecard Audit: **Free (`KES 0`)** | Delivered within **48 Business Hours** (via Loom video + 1-page PDF).

FAQs (5-8):
1. Is this an automated bot PDF or a real engineer checking my site?
2. Do I need to share cPanel, GitHub, or server passwords for the free audit? (Clarify: No, public URL + optional read-only GSC view only.)
3. Can you audit an NGO portal or e-commerce store's M-Pesa checkout conversion?
4. Am I obligated to hire BitWorks after receiving the scorecard?
5. What if we want BitWorks to fix the issues you uncover?

Schema types: `Service` (`price: "0"` Offer), `FAQPage`, `BreadcrumbList`  
Internal links: up to `/services`, across `/offers/etims-readiness-audit`, `/offers/ngo-data-quality-audit`, down `/get-a-quote`, `/book-a-call`  
CTA: Primary `Request My Free 48-Hr Audit`, Secondary `Talk to an Engineer` (`/book-a-call`)  
Canonical and hreflang: Self-canonical; no hreflang.  
Acceptance criteria:
- Audit submission logs `segment` + `audit_url` cleanly into `/api/contact`; GA4 `generate_lead` fires cleanly; zero misleading automated promises.
