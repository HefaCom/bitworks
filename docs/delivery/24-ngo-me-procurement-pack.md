# 24 — NGO & M&E Procurement Pack & Readiness Templates

**Purpose:** Institutional NGOs, UN agencies, and USAID/FCDO implementing partners in Kenya apply strict administrative vetting **before** evaluating technical proposals. Failing a single statutory document causes automatic disqualification at prequalification stage. This document lists every required compliance artifact, tracks BitWorks' current repo gaps honestly, and supplies ready-to-fill templates containing **zero fabricated credentials**.

---

## 1. Mandatory Kenyan NGO & Donor Software Procurement Checklist

| # | Document / Compliance Artifact | Why NGOs & Primes Require It | Current Status in BitWorks Repo (`06-credibility-claims-register.md`) | Owner Action Needed Before Launch (`BW-023`) |
| --- | --- | --- | --- | --- |
| **1** | **Certificate of Incorporation + Fresh CR12 (`<= 3–6 months`)** | Verifies legal Kenyan corporate identity, directors, and beneficial ownership against fraud. | Repo has conflicting entity names (`BitWorks Limited` vs `BitWorks Tech Ltd` vs `BitWorks Tech Solutions`) and `{{TODO: HEZRON}}` placeholder address in `lib/business-info.ts`. | **Owner:** Confirm exact registered legal name, registration number, registered Westlands physical address, and supply PDF `CR12` dated within last 90 days. |
| **2** | **Valid KRA Tax Compliance Certificate (TCC)** | Statutory condition for all formal Kenyan service contracts and donor sub-contracts. | Not documented on site. | **Owner:** Download current TCC PDF from iTax, record expiry date & KRA PIN (`P0...`) for procurement pack. |
| **3** | **Nairobi City County Unified Business Permit** | Required by many Kenyan public-benefit entities and multi-county consortia during vendor onboarding. | Not documented on site. | **Owner:** Supply active County Business Permit number & PDF copy. |
| **4** | **ODPC Certificate of Registration (Data Controller / Data Processor)** | Under Kenya Data Protection Act (2019), NGOs **do not** qualify for the small-entity exemption and routinely process sensitive PII/health/biometrics ([ngos.ke](https://ngos.ke), [odpc.go.ke](https://odpc.go.ke)). Vendors hosting or processing beneficiary PII on cloud systems face third-party processor scrutiny. | **CRITICAL:** Site currently claims `"GDPR Audited"` with zero ODPC registration number or legal basis documented (`BW-001`). | **Owner:** Remove unverified `"GDPR Audited"` badge (`BW-001`). Register BitWorks as a Data Processor / Controller with ODPC (`odpc.go.ke`) if processing beneficiary data directly, or explicitly document zero-access / NGO-tenant cloud architecture. |
| **5** | **Signed Safeguarding & PSEAH Policy / Code of Conduct** | Mandatory non-financial qualification under FCDO, USAID, UN, and INGO vendor due diligence; covers Prevention of Sexual Exploitation, Abuse & Harassment and child protection. | Absent from repo. | **Owner:** Review, sign, date, and adopt Template #2 below across all BitWorks staff and contractors. |
| **6** | **Anti-Corruption, Non-Debarment & Sanctions Declaration** | Confirms vendor is not on UN, World Bank, OFAC, or Kenyan PPRA debarment lists and adheres to anti-bribery statutes. | Absent from repo. | **Owner:** Sign standard supplier declaration PDF paired with `/ngo/procurement-and-registration`. |
| **7** | **Bank Account / Financial Stability Evidence** | Often requested for contracts > `$15,000` (bank reference letter or recent audited accounts / management accounts). | Absent from repo. | **Owner:** Prepare redacted 2-year summary or bank letter of good standing for private RFP submissions (never publish financial statements publicly). |
| **8** | **Verifiable Client References (2–3 Real Contacts)** | Procurement panels verify past software delivery via direct reference checks. | Repo currently lists unverified logos (`HubSpot`, `BlaBlaCar`, `Sendy`) and 12 stock-photo case studies (`BW-001`, `BW-002`). | **Owner:** Secure written permission from 2–3 real Kenya clients (e.g., Penta-O SACCO, HaoSwipe, MediConsult, AgriTech Analytics) to share anonymized scope + named referee upon RFP shortlist. |

> [!CAUTION]
> **Compliance Rule for Engineering & Sales:** Never publish `ISO 27001`, `SOC 2 Type II`, `GDPR Audited`, donor logos, or invented ODPC/KRA numbers on `/ngo/capability-statement` or `/ngo/procurement-and-registration`. Document actual technical controls (TLS 1.3, encryption at rest, RBAC, Kenya/EU regional data residency options, immutable audit logs) honestly.

---

## 2. Template 1 — BitWorks NGO Capability Statement (Fillable Blueprint)

*Target URL:* `/ngo/capability-statement` (Wave 1, Row 289) + downloadable PDF. Replace every `[TODO: ...]` field with verified legal details before publishing.

```markdown
# BITWORKS — SOFTWARE ENGINEERING & M&E SYSTEMS CAPABILITY STATEMENT

**Legal Entity:** [TODO: Exact Registered Name on Certificate of Incorporation]  
**Registration No.:** [TODO: Company Reg Number] | **KRA PIN:** [TODO: P0XXXXXXXXX]  
**ODPC Status:** [TODO: Registered Data Processor Cert No. ____ OR Client-Owned Cloud Architecture Only]  
**Physical Office:** [TODO: Confirmed Westlands Building, Floor, Street, Nairobi, Kenya]  
**Contacts:** [TODO: Verified Phone] | hello@bitworkske.com | https://www.bitworkske.com/ngo  
**Point of Contact for RFPs:** [TODO: Principal Name & Title]

## 1. Executive Profile
BitWorks is a Nairobi-based software engineering studio building reliable data systems, open-source M&E integrations, beneficiary registries, and Safaricom Daraja M-Pesa disbursement/reconciliation tools for implementing organizations in Kenya and East Africa.

## 2. Core Technical Capabilities for NGOs & Development Programs
- **Open M&E Pipelines:** Self-hosted ODK Central & KoboToolbox API integrations, automated data cleaning, PostgreSQL/Supabase data warehouses, and Power BI / custom web dashboards.
- **Offline-First Field Systems:** Android/Progressive Web App data collection resilient to zero-connectivity zones (ASAL & rural deployments) with conflict-safe background sync.
- **Beneficiary Management & Deduplication:** Fuzzy matching, national-ID/phone verification rules, household linkage, and role-based access control (RBAC).
- **Cash & Voucher Assistance (CVA) & M-Pesa Reconciliation:** Safaricom Daraja B2C disbursement workflows tying payout conversation IDs directly to approved beneficiary rosters and donor acquittal reports.
- **Health & National Reporting Sync:** Integration middleware connecting NGO field applications to DHIS2 / CIMES indicators and USAID/FCDO quarterly reporting templates.

## 3. Technical Security & Data Ownership Architecture
- **100% Client Data & IP Ownership:** Zero vendor lock-in or per-seat SaaS escalation; NGO retains database and source code repositories upon handover.
- **Security Controls Implemented:** HTTPS/TLS 1.3 in transit, AES-256 encryption at rest, role-based least-privilege permissions, immutable DQA edit audit logs, and automated encrypted daily backups.
- **Data Residency:** Configurable cloud deployment in EU/Africa regions or client-controlled Virtual Private Clouds to support ODPC cross-border transfer compliance.
- *(Note: BitWorks aligns engineering controls with OWASP & Kenya Data Protection Act 2019 principles; [TODO: confirm whether pursuing ISO 27001 or delete any external cert language].)*

## 4. Standard Engagement & Grant-Cycle Delivery Models
- **Data Readiness & Architecture Audit:** 5–7 business days
- **Kobo/ODK Integration & Live Indicator Dashboard Sprint:** 2–3 weeks
- **30-Day Core M&E System Sprint:** 4 weeks
- **Multi-County Custom M&E + CVA Build:** 8–14 weeks

## 5. Selected Technical Delivery Experience
- *(Only list real verified clients with written permission, OR clearly mark commercial FinTech/HealthTech proof such as Penta-O SACCO, MediConsult, HaoSwipe, and AgriTech Analytics demonstrating relevant M-Pesa, offline sync, and audit-log competency without pretending they are NGOs.)*
- [TODO: Insert 2–3 verified project summaries + referee availability note "Contact details available upon shortlisting"]
```

---

## 3. Template 2 — Data Protection, Safeguarding (PSEAH) & Synthetic Demo Declaration

*Target URL:* `/ngo/procurement-and-registration` (Wave 1, Row 290) + downloadable Vendor Compliance Pack PDF.

```markdown
# BITWORKS VENDOR COMPLIANCE, DATA PROTECTION & SAFEGUARDING DECLARATION

## A. Statutory Procurement Checklist (Available Upon RFP Request)
- [ ] Certificate of Incorporation & Current CR12 (Issued: [TODO: Date])
- [ ] Valid KRA Tax Compliance Certificate (Valid until: [TODO: Expiry Date])
- [ ] Nairobi City County Business Permit (Year: [TODO: Year])
- [ ] ODPC Data Controller / Data Processor Registration ([TODO: Cert No. / Status])
- [ ] Signed BitWorks Safeguarding & PSEAH Policy (Adopted: [TODO: Date])
- [ ] Signed Anti-Corruption & Non-Debarment Declaration (Signed: [TODO: Date])

## B. Kenya Data Protection Act (2019) Engineering Commitments
When building or integrating software for Non-Governmental Organizations, BitWorks adheres to Data Protection by Design and Default:
1. **Lawful Purpose & Data Minimization:** Capture only fields strictly needed for donor indicators, CVA disbursement verification, or safeguarding triage.
2. **Beneficiary Consent Capture:** Digital consent timestamps, language-localized scripts, and withdrawal flags recorded at intake.
3. **Access Control & Segregation:** Field enumerators see only their assigned intake queues; sensitive health, protection, or PSEAH records are isolated behind strict role-based permissions and encrypted storage.
4. **Demo Environments:** All BitWorks public demonstrations, screenshots, and sandbox environments use **100% synthetic generated records**. Real beneficiary data is never used in marketing or staging tests.

## C. Safeguarding & Prevention of Sexual Exploitation, Abuse and Harassment (PSEAH)
BitWorks enforces zero tolerance toward sexual exploitation, abuse, harassment, or child endangerment across all employees, subcontractors, and field-deployment staff:
- Mandatory background/reference screening prior to engaging contractors with access to beneficiary systems or field sites.
- Signed Code of Conduct required for every engineer or trainer visiting NGO partner offices or field locations.
- Confidential incident reporting channel (`[TODO: dedicated governance email]`) reviewed directly by senior leadership within 24 hours, with mandatory cooperation in any NGO partner safeguarding investigation.

Signed: ___________________________  
Name & Title: [TODO: Managing Director / Principal]  
Company: [TODO: Legal Entity Name]  
Date: [TODO: YYYY-MM-DD]
```
