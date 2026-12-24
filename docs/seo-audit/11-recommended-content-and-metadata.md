# 11 — Recommended Metadata & Revised Copy (Deliverables C & J)

**Audit Date:** 2026-12-25  
**Guardrails Applied:** Zero fabricated history, zero unverified awards/ratings, zero invented street addresses, zero unapproved price changes, natural commercial English tailored to Kenyan buyers while preserving BitWorks' serious engineering identity.

---

# PART 1: DELIVERABLE C — PROPOSED METADATA FOR ALL 4 PRIMARY PAGES

## 1. Homepage (`https://www.bitworkske.com/`)

- **Recommended SEO Title (Option 1 — 58 chars):**  
  `BitWorks | Software Development Company in Kenya (Nairobi)`
  - *Alternative Option 2 (65 chars):* `Software Development Company in Kenya | Custom Systems | BitWorks`
  - *Alternative Option 3 (62 chars):* `BitWorks Kenya | Custom Software, Web, Mobile & M-Pesa Systems`
- **Recommended Meta Description (Option 1 — 158 chars):**  
  `Nairobi software development company building websites, custom software, mobile apps, M-Pesa & KRA eTIMS integrations with full code ownership. Request a quote.`
  - *Alternative Option 2 (152 chars):* `BitWorks is a software engineering company in Nairobi delivering custom business systems, web & mobile apps, AI workflows, and NGO M&E platforms in Kenya.`
  - *Alternative Option 3 (155 chars):* `Need reliable software developers in Kenya? BitWorks builds websites, SACCO systems, mobile apps, and M-Pesa integrations on fixed scopes. Book a call.`
- **Recommended H1:**  
  `Custom Software, Web & Mobile Applications Built for Kenyan Businesses`
- **Recommended Supporting H2 Structure (Clean Hierarchy, No Hero Widget H2):**
  1. `Core Software & Digital Engineering Services in Kenya`
  2. `Selected Systems Shipped Across FinTech, Real Estate & Healthcare`
  3. `How We Deliver: Scoped Milestones to Clean Code Ownership`
  4. `AI Engineering, Local Integrations & Practical Security`
  5. `Why Kenyan Businesses & NGOs Work With Our Nairobi Studio`
  6. `Free Kenyan Engineering & Finance Tools`
  7. `Frequently Asked Questions`
  8. `Tell Us What You Are Building`
- **Canonical URL:** `https://www.bitworkske.com` *(keep reciprocal `hreflang`: `en-KE`, `en-US` → `/us`, `en-GB` → `/uk`, `x-default` → `/`)*
- **Image Alt-Text Improvements:**
  - Navbar logo: `BitWorks — Software Development Company in Nairobi, Kenya`
  - Case study screenshots: Keep descriptive UI alt text (e.g., `Penta-O SACCO mobile member savings and loan dashboard interface`); remove generic `og-agriculture.jpg` card image once a real product UI screenshot is supplied (or explicitly describe as illustration/concept).
- **Structured Data:** Single unified `@graph` with `Organization` (`@id: ...#organization`, valid logo `/images/branding/logo-full-transparent.png`, cleaned `sameAs` without `?viewAsMember=true`, verified BRS `legalName`), `WebSite` (`@id: ...#website`), and `FAQPage` **ONLY matching the newly visible FAQ section**. Delete duplicate `Organization` and old hidden `FAQPage` from `app/page.tsx`.

---

## 2. Website Development Kenya (`https://www.bitworkske.com/services/website-development-kenya`)

- **Recommended SEO Title (57 chars):**  
  `Website Development in Kenya | Fast Business & M-Pesa Sites` *(or `Website Development Kenya | Business & E-Commerce | BitWorks` — 60 chars)*
- **Recommended Meta Description (154 chars):**  
  `Professional website development in Kenya for SMEs, corporates, and online stores. Fast mobile performance, SEO setup, WhatsApp & M-Pesa checkout. Get a quote.`
- **Recommended H1:**  
  `Website Development in Kenya Built for Speed, Search & Business Enquiries`
- **Recommended Supporting H2 Structure (Replaces 14 ALL-CAPS Stuffed H2s!):**
  1. `Why Many Kenyan Business Websites Fail to Generate Enquiries`
  2. `Types of Websites We Design and Build`
  3. `Next.js vs. WordPress vs. Shopify: Choosing the Right Platform`
  4. `M-Pesa Checkout, WhatsApp Funnels & Kenyan Integrations`
  5. `Mobile Performance, Security, Hosting & SEO Foundations`
  6. `Our 4-Step Website Delivery Process`
  7. `Relevant Kenyan Digital Projects`
  8. `Website Development Pricing & Scope in Kenya`
  9. `Frequently Asked Questions About Website Development in Kenya`
  10. `Ready to Launch or Redesign Your Business Website?`
- **Canonical URL:** `https://www.bitworkske.com/services/website-development-kenya` *(301-redirect `/website-development-kenya` and `/website-development-kenya/nairobi` here)*
- **Image Alt-Text Improvements:**
  - Remove mismatched screenshots (`savingsdetails.png` labeled as AgriTech; `haoswipe2.png` labeled as Influencer Campaign Manager!).
  - Add real desktop & mobile website previews with accurate descriptive alt text (e.g., `Responsive Kenyan business website mockup showing mobile speed and WhatsApp enquiry button`).
- **Structured Data:** `Service` (referencing `provider: { "@id": "https://www.bitworkske.com/#organization" }`, clean `serviceType: "Website Development"`, `areaServed: ["Kenya", "Uganda"]`), `BreadcrumbList`, and `FAQPage` matching **SSR-visible** FAQ content. No fake ratings or `AggregateRating`.

---

## 3. Custom Software Development (`https://www.bitworkske.com/services/custom-software-development`)

- **Recommended SEO Title (59 chars):**  
  `Custom Software Development Kenya | Bespoke Systems | BitWorks`
- **Recommended Meta Description (155 chars):**  
  `Bespoke custom software development in Kenya for SMEs, SACCOs, and enterprises. Web portals, ERPs, M-Pesa Daraja & KRA eTIMS systems with 100% code ownership.`
- **Recommended H1:**  
  `Custom Software Development in Kenya for Growing Businesses & Institutions`
- **Recommended Supporting H2 Structure (Distinct From Homepage & Website-Dev):**
  1. `Website vs. Web Application vs. Custom Business System`
  2. `Operational Bottlenecks Custom Software Solves`
  3. `Custom Business Systems We Engineer in Kenya`
  4. `Industries & Organizations We Serve`
  5. `Integrations & Modern Technology Stack`
  6. `Our Engineering Process, Security & Code Ownership`
  7. `Delivered Software Case Studies`
  8. `Project Costing, Timelines & Ongoing Support`
  9. `Frequently Asked Questions About Custom Software Development`
  10. `Scope Your Custom Software Project With Our Engineers`
- **Canonical URL:** `https://www.bitworkske.com/services/custom-software-development` *(301-redirect root `/custom-software-development` and—after GSC check—`/services/custom-software-development-kenya` here)*
- **Image Alt-Text Improvements:**
  - Replace reused/mismatched thumbnails in `ServicePageClient.tsx` with verified screenshots of Penta-O SACCO (`Penta-O SACCO digital savings and loan workflow mobile dashboard`), HaoSwipe (`HaoSwipe property discovery and M-Pesa reservation app interface`), and MediConsult (`MediConsult clinic appointment scheduling interface — demonstration view`).
- **Structured Data:** `Service` (referencing `#organization`, `serviceType: "Custom Software Development"`, `areaServed: ["Kenya", "Uganda"]`), `BreadcrumbList`, and `FAQPage` matching SSR-visible FAQs. Remove any inline duplicate `Organization` or unverified ratings.

---

## 4. Nairobi Location Page (`https://www.bitworkske.com/locations/nairobi`)

- **Recommended SEO Title (56 chars — retain strong existing title!):**  
  `Software Development Company in Nairobi | BitWorks Kenya`
- **Recommended Meta Description (155 chars):**  
  `Software development company based in Westlands, Nairobi building business websites, custom software, mobile apps, M-Pesa Daraja & KRA eTIMS systems in Kenya.`
- **Recommended H1:**  
  `Software Development Company in Nairobi, Kenya`
- **Recommended Supporting H2 Structure:**
  1. `Software & Web Services Delivered for Nairobi Organizations`
  2. `Built for Nairobi's Payments, Compliance & Operational Realities`
  3. `Selected Software Built for Nairobi & Kenyan Teams`
  4. `Consultations & Direct Contact in Westlands, Nairobi`
  5. `Frequently Asked Questions for Nairobi Clients`
- **Canonical URL:** `https://www.bitworkske.com/locations/nairobi`
- **Image Alt-Text Improvements:**
  - Add real verified Nairobi case-study previews (`Penta-O SACCO Nairobi mobile application interface`, `HaoSwipe Nairobi property discovery mobile interface`) and, if confirmed by owner, authentic studio/team imagery.
- **Structured Data:** `@graph` containing `ProfessionalService` (referencing `parentOrganization: { "@id": "https://www.bitworkske.com/#organization" }`, unified verified BRS `legalName`, `streetAddress` included **only** if client-facing Westlands office is verified), `Service`, `BreadcrumbList`, and `FAQPage` (5 visible Nairobi FAQs).

---

# PART 2: DELIVERABLE J — COMPLETE RECOMMENDED REVISED COPY

> **Strict Integrity Check:** Every line below avoids invented history, client ratings, partner tiers, unverified `%` outcomes, or fabricated office addresses. Placeholder markers `{{...}}` appear only where business-owner confirmation is explicitly required before launch.

## 1. Homepage (`/`) — Title, Description, Hero & Primary Supporting Sections

### Title & Meta Description
- **Title:** `BitWorks | Software Development Company in Kenya (Nairobi)`
- **Meta Description:** `Nairobi software development company building websites, custom software, mobile apps, M-Pesa & KRA eTIMS integrations with full code ownership. Request a quote.`

### Homepage Hero Section
- **Eyebrow:** `Westlands, Nairobi · Software Engineering & Systems Integration`
- **H1:** `Custom Software, Web & Mobile Applications Built for Kenyan Businesses`
- **Supporting Paragraph:**  
  `BitWorks is a Nairobi software development company helping Kenyan businesses, SACCOs, and NGOs replace slow manual processes and launch dependable digital products. We engineer fast business websites, custom operational software, mobile apps, M-Pesa Daraja and KRA eTIMS integrations, and practical AI workflows—delivered on fixed-scope milestones with 100% source-code ownership.`
- **Primary CTA:** `Request a Project Quote` (`/get-a-quote`)
- **Secondary CTA:** `Book a Technical Discovery Call` (`/book-a-call`)
- **Sub-links:** `View 2026 KES / USD Pricing →` (`/pricing`) · `Nairobi Studio →` (`/locations/nairobi`) · `US & UK Squads →` (`/us` / `/uk`)
- **4 Verified Proof Metrics (No Duplicates!):**
  1. `100% Client IP` — `Full Git repository, database & domain ownership`
  2. `Fixed-Scope Sprints` — `Clear milestones & weekly staging demos`
  3. `Direct Engineers` — `Speak straight to builders in Westlands, Nairobi`
  4. `Within 1 Business Day` — `Written technical scoping & realistic timelines`

### Homepage Primary Supporting Sections

#### Section A: Core Software & Digital Engineering Services in Kenya (SSR-Visible 6-Card Grid)
> **Intro:** *Whether you need a conversion-focused company website or a custom ledger tied to Safaricom M-Pesa and KRA eTIMS, every system is scoped clearly and built to last.*

1. **Website Development in Kenya** → `/services/website-development-kenya`  
   *Fast, mobile-first corporate websites, booking sites, and online stores built for Kenyan 4G speeds, Google search visibility, WhatsApp enquiries, and M-Pesa checkout.*
2. **Custom Software & Business Systems** → `/services/custom-software-development`  
   *Bespoke ERPs, SACCO platforms, POS and inventory tools, client portals, and internal management systems built around your exact rules—with zero per-seat USD SaaS rent.*
3. **Web & Mobile App Development** → `/services/mobile-app-development-kenya`  
   *Android, iOS, and web applications engineered with React Native, Flutter, and Next.js for entry-level handsets, offline field sync, and biometric or OTP authentication.*
4. **M-Pesa Daraja & KRA eTIMS Integrations** → `/services/mpesa-integration-kenya`  
   *Production STK Push checkouts, automated C2B Paybill reconciliation, maker-checker B2C disbursements, and KRA eTIMS OSCU/VSCU fiscal invoicing APIs.*
5. **AI Agents, Automation & BI Dashboards** → `/services/data-analytics-ai`  
   *Practical workflow automation, ERP/CRM API connectors, Power BI and executive analytics dashboards, and access-controlled AI/RAG tools grounded in your business data.*
6. **NGO Monitoring & Evaluation (M&E) Systems** → `/ngo`  
   *Offline-first field data collection, KoboToolbox and ODK pipelines, beneficiary deduplication, M-Pesa cash transfer reconciliation, and donor reporting built on NGO-owned cloud infrastructure.*

#### Section B: How We Deliver (4 Scoped Stages — Below Services)
1. **01 / Architecture & Scope Blueprint** — *We map workflows, database tables, M-Pesa/API contracts, and fixed deliverables before writing production code.*
2. **02 / Weekly Working Staging Builds** — *Instead of disappearing for months, our Nairobi engineers ship reviewable staging updates every week so stakeholders validate progress early.*
3. **03 / Automated QA & Security Hardening** — *Type-safe codebases, automated tests, TLS 1.3 transport encryption, parameterized queries, least-privilege RBAC, and Kenya ODPC privacy awareness.*
4. **04 / Clean Launch & Full IP Handover** — *We deploy into cloud accounts, app stores, and Git repositories owned by your organization—backed by documentation, staff training, and optional support.*

#### Section C: Why Kenyan Businesses & NGOs Work With Our Nairobi Studio
> **Heading:** `Built in Nairobi. Engineered for Real Business Operations.`  
> **Copy:** *Too many software projects stall because of unclear scopes, generic templates that break on M-Pesa callbacks, or agencies that keep control of your domain and source code. At BitWorks, you speak directly with the engineers architecting and writing your system. We document every milestone upfront, advise honestly when an off-the-shelf tool makes more sense than custom code, and hand over clean repositories your organization owns outright.*  
> **CTA Link:** `Meet our Nairobi engineering hub →` (`/locations/nairobi`)

---

## 2. Website Development Kenya (`/services/website-development-kenya`) — Title, Description & Hero

### Title & Meta Description
- **Title:** `Website Development in Kenya | Fast Business & M-Pesa Sites`
- **Meta Description:** `Professional website development in Kenya for SMEs, corporates, and online stores. Fast mobile performance, SEO setup, WhatsApp & M-Pesa checkout. Get a quote.`

### Hero Section Copy
- **Eyebrow:** `Website Design & Development · Kenya`
- **H1:** `Website Development in Kenya Built for Speed, Search & Business Enquiries`
- **Supporting Paragraph:**  
  `A business website should bring you qualified calls, WhatsApp messages, and paid orders—not sit online as a slow digital brochure. BitWorks designs and builds fast, mobile-first corporate websites, service booking sites, and M-Pesa-ready online stores for Kenyan businesses. We advise honestly on Next.js, WordPress, or Shopify, configure clean technical SEO from day one, and ensure you retain full ownership of your domain, hosting, and admin access.`
- **Primary CTA:** `Request a Website Quote` (`/get-a-quote?service=small-business`)
- **Secondary CTA:** `Chat on WhatsApp` (`https://wa.me/254707615535?text=Hello%20BitWorks%2C%20I%20would%20like%20a%20quote%20for%20a%20business%20website%20in%20Kenya.`)
- **Tertiary Link:** `Already have a slow site? Request a Free 48-Hour Website Audit →` (`/free-technical-audit`)
- **4 Clean Trust Pills (Replaces Fake Awards & Broken Stats):**
  - `Mobile-First Architecture` — Designed for Kenyan 4G/Android browsing
  - `100% Domain & Code Ownership` — Your `.co.ke` / `.com` registrar & hosting stay in your name
  - `M-Pesa & WhatsApp Ready` — STK Push checkout, click-to-WhatsApp & tracked lead forms
  - `SEO-Ready Foundation` — Clean URLs, schema, XML sitemaps & Search Console setup

---

## 3. Custom Software Development (`/services/custom-software-development`) — Hero Copy

### Title & Meta Description
- **Title:** `Custom Software Development Kenya | Bespoke Systems | BitWorks`
- **Meta Description:** `Bespoke custom software development in Kenya for SMEs, SACCOs, and enterprises. Web portals, ERPs, M-Pesa Daraja & KRA eTIMS systems with 100% code ownership.`

### Hero Section Copy
- **Eyebrow:** `Bespoke Software Engineering · Kenya & East Africa`
- **H1:** `Custom Software Development in Kenya for Growing Businesses & Institutions`
- **Supporting Paragraph:**  
  `When spreadsheets start causing reconciliation errors, or foreign subscription software charges rising USD per-seat fees while still failing to match your Kenyan workflows, custom software becomes a practical investment. From SACCO member portals and multi-branch POS/inventory systems to clinic management platforms, operational CRMs, and legacy system modernization, BitWorks engineers bespoke web and mobile software tailored around how your team actually operates—with native M-Pesa Daraja and KRA eTIMS integration and 100% client source-code ownership.`
- **Primary CTA:** `Discuss a Custom Software Project` (`/book-a-call`)
- **Secondary CTA:** `Estimate Your Project Scope` (`/get-a-quote?service=custom-web`)
- **4 Verified Engineering Pillars (Replaces Unverified `80+`, `4.9/5`, `4+` & Fake Awards!):**
  - `100% Source-Code & Cloud Ownership` — Committed directly into your organization's repositories
  - `Kenya Payment & Tax Native` — Safaricom Daraja (STK/C2B/B2C) & KRA eTIMS (OSCU/VSCU)
  - `Milestone-Based Delivery` — Scoped architecture blueprint & weekly staging reviews
  - `Security & Privacy Controls` — TLS 1.3, least-privilege RBAC, audit trails & mutual NDA

---

## 4. Nairobi Location Page (`/locations/nairobi`) — Revised Introduction Copy

### Title & Meta Description
- **Title:** `Software Development Company in Nairobi | BitWorks Kenya`
- **Meta Description:** `Software development company based in Westlands, Nairobi building business websites, custom software, mobile apps, M-Pesa Daraja & KRA eTIMS systems in Kenya.`

### Hero & Local Introduction Copy
- **Eyebrow:** `Westlands, Nairobi · Local Engineering & Consultation Hub`
- **H1:** `Software Development Company in Nairobi, Kenya`
- **Hero Subtitle:**  
  `Operating from Westlands, Nairobi, BitWorks partners with Kenyan SMEs, SACCOs, high-growth startups, healthcare providers, and international NGO headquarters across Nairobi to design and build dependable websites, custom software, mobile applications, and M-Pesa or KRA eTIMS integrations.`
- **Primary CTA:** `Book a Nairobi Consultation` (`/book-a-call`)
- **Secondary CTA:** `WhatsApp Nairobi Desk` (`https://wa.me/254707615535?text=Hello%20BitWorks%20Nairobi%2C%20I%20would%20like%20to%20schedule%20a%20technical%20consultation.`)
- **Confirmed Presence & Consultation Notice:**  
  `Operating Base: Westlands, Nairobi, Kenya · {{CONFIRM_OFFICE_WORDING: e.g., "Scheduled in-person technical discovery sessions and UAT reviews across Westlands, CBD, Upper Hill, Kilimani, and Industrial Area, alongside fast virtual consultations across Kenya and Uganda."}}`
- **Opening Body Introduction Paragraph:**  
  `Organizations in Nairobi operate in one of Africa's most demanding digital markets. Customers expect fast mobile browsing and instant M-Pesa checkout; finance teams need automated Paybill reconciliation and KRA eTIMS compliance; and program teams in Westlands, Gigiri, Upper Hill, and Kilimani require secure systems that stay reliable even when field teams lose mobile coverage upcountry. Working directly with our Nairobi engineers removes communication barriers, accelerates requirements discovery, and gives your team accountable local support from initial scoping through production handover.`
