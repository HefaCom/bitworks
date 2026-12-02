# BitWorks Capability Statement for NGOs and Donors

URL: `/ngo/capability-statement`            Wave: 1        Owner role: Principal + Product Lead  
Buyer segment: NGO & M&E Procurement Panels  
Search intent: commercial / RFP due diligence  
Primary keyword: `software vendor capability statement ngo`     Secondary keywords: `bitworks ngo capability statement pdf`, `kenya me software vendor profile`  
Title tag (<=60 chars): `BitWorks Capability Statement for NGOs & Donors` *(47 chars)*  
Meta description (150-155 chars): `Review BitWorks' technical capability statement for NGO and donor-funded software projects in Kenya: M&E pipelines, M-Pesa CVA, ODPC security, and SLAs.` *(152 chars)*  
H1: `BitWorks Capability Statement for NGOs and Donor Programs`  
Purpose and conversion goal: Give RFP evaluation committees and M&E Directors an immediate, printable HTML + PDF capability statement built strictly from verified company data (`Row 289`, `24-ngo-me-procurement-pack.md`).

Sections in order:
1. Procurement Header + Direct Download Bar (`LeadMagnetEmailGate` / instant printable PDF view for `"BitWorks_NGO_Capability_Statement.pdf"`, firing GA4 `capability_pack_download`).
2. Corporate Identity & Statutory Standing (`Legal Name`, `Reg No`, `KRA PIN`, `ODPC Status`, `Physical Westlands Address`, `RFP Point of Contact` — populated strictly from owner-verified values).
3. Five Core NGO Technical Competencies (Open M&E Pipelines `Kobo/ODK`, Offline-First ASAL Field Apps, Deduplicated Beneficiary Registries, M-Pesa B2C CVA Reconciliation, DHIS2/Donor Sync).
4. Engineering Security & Kenya Data Protection Commitments (Encryption in transit/rest, RBAC, immutable DQA logs, data residency options — zero fake ISO/SOC2 claims).
5. Grant-Cycle Engagement Models & Turnaround SLAs.
6. Relevant Commercial Systems Experience (Penta-O SACCO, MediConsult, HaoSwipe, AgriTech Analytics honestly labeled as HealthTech/FinTech proofs + any permitted NGO projects later).
7. Direct Procurement Contact & Cross-Link (`/ngo/procurement-and-registration`).

Unique content requirements:
- Must implement **Template 1** from [24-ngo-me-procurement-pack.md](file:///Users/koko/Desktop/bitworks/docs/delivery/24-ngo-me-procurement-pack.md) with zero `[TODO]` tokens remaining live in production (block launch until owner fills corporate fields).

Proof elements:
- Downloadable Capability Statement PDF + verifiable statutory fields + link to `/ngo/procurement-and-registration`.

Pricing and timeline block:
- Summary delivery windows (5-day Audit, 2–3 wk Kobo Integration, 30-day M&E Core, 8–14 wk Custom IP Build) + link to `/pricing/me-system`.

FAQs (5-8):
1. Can we download a clean PDF version of this capability statement for our RFP vendor file?
2. Does BitWorks hold UN/USAID/FCDO pre-endorsement? (State honestly: Private Kenyan engineering vendor meeting statutory RFP criteria; no implied donor endorsement.)
3. Who holds intellectual property and database rights at contract completion?
4. Can BitWorks submit full CR12, KRA TCC, and ODPC certificates upon tender shortlist?
5. What commercial case studies demonstrate BitWorks' M-Pesa and offline engineering rigor?

Schema types: `WebPage`, `Organization`, `FAQPage`, `BreadcrumbList`  
Internal links: up to `/ngo`, across `/ngo/procurement-and-registration`, `/about/security-and-compliance`, down `/solutions/ngo-me-software-kenya`, `/pricing/me-system`  
CTA: Primary `Download Capability Statement (PDF)`, Secondary `Request RFP Tender Pack` (`/get-a-quote?segment=ngo_me`)  
Canonical and hreflang: Self-canonical; no hreflang.  
Acceptance criteria:
- Zero `{{TODO` or `[TODO` strings in rendered DOM or PDF; zero fake donor logos or ISO/SOC2 badges; PDF download fires `capability_pack_download`.
