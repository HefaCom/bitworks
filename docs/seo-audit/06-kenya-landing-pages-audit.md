# 06 — Kenya Commercial Landing Pages Audit & Blueprints (Deliverables F & G)

**Scoped Primary Landing Pages:**
1. **Main Kenyan Website-Development Page:** `https://www.bitworkske.com/services/website-development-kenya` (**Score: 43 / 100**)
2. **Main Custom Software Development Page:** `https://www.bitworkske.com/services/custom-software-development` (**Score: 46 / 100**)

**Shared Source Template:** [app/services/[slug]/page.tsx](file:///Users/koko/Desktop/bitworks/app/services/[slug]/page.tsx), [ServicePageClient.tsx](file:///Users/koko/Desktop/bitworks/app/services/[slug]/ServicePageClient.tsx), [app/data/services.tsx](file:///Users/koko/Desktop/bitworks/app/data/services.tsx)

---

# PART 1: `/services/website-development-kenya` AUDIT

## 1.1 Primary Search Intent & Keyword Strategy (Section 6.1)

| Candidate Keyword | Commercial Relevance | Overlap / Ownership Check | Role on This Page |
| --- | --- | --- | --- |
| **Website development Kenya** | Highest — directly matches URL slug and buyer intent for professional builds | Primary commercial owner | **PRIMARY TARGET** |
| **Website design Kenya** | Very high — Kenyan SMEs use "web design" and "website development" interchangeably | `/website-design` owns trade-specific templates (`/website-design/plumbers`, etc.) | **Primary supporting synonym** (business website design & development) |
| **Business website design Kenya** / **Corporate website development** | High — core SME/corporate buyer tiers | Owned cleanly here | **Supporting H2 section** |
| **Website redesign services** | High — strong buyer pain point (slow legacy WordPress sites) | Owned cleanly here | **Supporting H2 / FAQ** |
| **E-commerce website development Kenya** | High | `/services/ecommerce-platforms` & `/multi-vendor-ecommerce-platform-developer-nairobi` own full stores/marketplaces | **Summary tier + internal link** to `/services/ecommerce-platforms` |
| **Website developers Nairobi** / **Web development company Nairobi** | High local intent | Currently fragmented across `/locations/nairobi`, `/professional-web-developers-in-nairobi`, `/website-development-kenya/nairobi` | **Natural local mention** ("built in Nairobi for Kenyan businesses"); resolve competing URLs per Doc `09` |
| **Website development cost Kenya** | High research intent | Owned cleanly by `/pricing/website` | **Summary pricing section + internal link** to `/pricing/website` |

> **Search Volume Note:** Exact monthly search volumes are unverified (external keyword tools unavailable); confirm prioritization once conventional GSC exports are loaded.

## 1.2 Keyword Stuffing, Broken Copy & Credibility Defects Found Live (Section 6.2)

Live inspection of `/services/website-development-kenya` revealed **severe template-induced SEO, writing, and trust defects** caused by rendering inside `ServicePageClient.tsx`:

1. **Extreme Mechanical Keyword Insertion (8+ Verbatim Stuffing Instances):**
   Because `service.title` is `"Website Development Kenya: Fast & M-Pesa Ready"`, `ServicePageClient.tsx` blindly injects the colon-loaded SEO string verbatim into prose and uppercase H2s:
   - Hero paragraph: *"We specialize in **website development kenya: fast & m-pesa ready services** that are designed to create **bespoke business solutions**..."*
   - Awards intro: *"...dedication to delivering **website development kenya: fast & m-pesa ready services**..."*
   - Whom We Serve: *"We deliver **website development kenya: fast & m-pesa ready services** specifically designed for SMEs..."*
   - Challenges: *"Resolve inefficiencies... with our **website development kenya: fast & m-pesa ready services**."*
   - Why Choose Us card: *"Clients Trust Our Website Development Kenya: Fast & M-Pesa Ready Services"*
   - H2 #5: **`OUR EXPERTISE IN WEBSITE DEVELOPMENT KENYA: FAST & M-PESA READY`**
   - H2 #6: **`BUILD YOUR WEBSITE DEVELOPMENT KENYA: FAST & M-PESA READY PROJECT IN 3 STEPS`**
   - H2 #7: **`READY TO START YOUR WEBSITE DEVELOPMENT KENYA: FAST & M-PESA READY PROJECT?`**
   - H2 #14: **`BITWORKS — YOUR TRUSTED PARTNER FOR WEBSITE DEVELOPMENT KENYA: FAST & M-PESA READY`**

2. **Wrong Service Boilerplate Copied From Custom Software:**
   All 6 cards under `ADDRESSING CORE BUSINESS CHALLENGES` talk about **"custom application development services"**, **"bespoke software development services"**, **"legacy system modernization"**, and **"custom programming services"**—never addressing actual website buyer problems (slow mobile speeds, zero Google leads, outdated design, broken WhatsApp/M-Pesa checkout, agency hosting hostage issues)!

3. **Broken Live Stat Labels (`ServicePageClient.tsx:805–816` & `60–64`):**
   - CTA banner renders **`"KE · US · UK"`** above **`"businesses transformed"`** and **`"100% IP"`** above **`"projects delivered"`**!
   - Hero 4th stat card renders **`"CI + Monitoring"`** above **`"platform reliability & guaranteed SLA"`**.

4. **Unverified / Fabricated Award Seals & Fake Clutch Reviews Still Live:**
   - `OUR AWARDS` displays 8 self-drawn SVG badges (`CLUTCH 5.0 RATED`, `CLUTCH 100 GLOBAL`, `GOODFIRMS TOP FIRM`, **`Daraja Gold Partner`**, **`AWS & GCP DEVOPS CERTIFIED`**, `TOP B2B`)—**zero** verified Clutch or GoodFirms profiles exist!
   - 4 hardcoded fake `"Clutch 5.0 ★★★★★"` mini-review cards (`David Mwangi, AgriFlow Kenya`; `Sarah Nalubega, Kampala FinTech`; `Colin B., Apex Logistics UK`; `Elena R., Global Health Tech`).
   - Unverified `Top 5% Specialist Team` and `98% Client Satisfaction Rate`.
   - **Empty `TESTIMONIALS` section** (`sharedTestimonials = []` leaves a heading + intro with zero cards!).

5. **Mismatched / Stock Case Study Cards:**
   - Hardcodes 4 case studies unrelated to business websites (including unverified placeholders `QuickCart Multi-Vendor Store` and `Influencer Campaign Automation`), displays **Penta-O's savings screenshot (`/images/savingsdetails.png`)** on the AgriTech card, and displays **HaoSwipe's apartment screenshot (`/images/haoswipe2.png`)** on the Influencer Campaign card!

6. **Severe Internal Link Isolation:**
   - **Zero** links from Homepage (`/`), Header Navigation, Footer, or `/locations/nairobi`!
   - Duplicate root URL `/website-development-kenya` returns `HTTP 200`, and `/website-development-kenya/nairobi` returns a live self-canonical `HTTP 200` with H1 `Website Development Kenya: Fast & M-Pesa Ready in Nairobi`!

## 1.3 Pricing & Offer Consistency Audit (Section 6.4)

Comparing `/services/website-development-kenya` against every other BitWorks page reveals significant overlaps and contradictions that erode buyer trust:

| Package Tier | `/services/website-development-kenya` | `/pricing/website` | `/pricing/ecommerce-website` | `/get-a-quote` | `app/page.tsx` (Hidden FAQ Schema) | Contradiction / Action Needed |
| --- | --- | --- | --- | --- | --- | --- |
| **Basic Informational / Starter Website** | `KES 15,000 – 45,000` (1–2 wks) | `KES 15,000 – 45,000` (5–7 days) | — | `KSh 15,000 – 95,000` (5–14 days) | **`KSh 25,000–50,000 / £199/mo / $249/mo`** | **Contradiction!** Remove stale `app/page.tsx` schema range; harmonize timeline (`1–2 weeks` vs `5–7 days`) & confirm exact ceiling with owner. |
| **Corporate Business Website** | `KES 85,000 – 150,000` (2 wks) | **`KES 85,000 – 180,000`** (2–3 wks) | — | — | — | **KES 30k ceiling mismatch** (`150k` vs `180k`). Confirm one authoritative range with owner before editing. |
| **E-Commerce Platform** | Bundled into `Growth Portal / E-Commerce: KES 180,000 – 350,000+` | — | **Storefront `KES 140k–260k`**, **Custom Next.js `KES 380k–750k`**, **Marketplace `KES 950k–2.2M+`** | — | — | **Overlap & confusion!** Clearly separate standard storefronts from custom portals and multi-vendor marketplaces; link to `/pricing/ecommerce-website`. |
| **Custom Web App / Booking Portal** | Bundled into `KES 180,000 – 350,000+` | **`KES 350,000 – 1,200,000+`** (4–8 wks) | — | `KSh 180,000 – 1,800,000` | — | **Clear scope boundary needed:** Websites with light booking/M-Pesa belong here; multi-user SaaS/database portals belong on `/services/custom-software-development` (starting higher). |
| **Enterprise / Custom Software** | — | — | — | `KSh 500k – 3.8M+` | — | `/services/custom-software-development` quotes **`KSh 150k / KSh 350k`** (selling a *"5-page responsive website"*!!), contradicting `/services/custom-software-development-kenya` (`KES 850k–6.5M+`)! |

**Important Package Guardrail (Do Not Change Prices Without Owner Approval):**
- Do **not** alter actual KES figures until confirmed by the business owner (see Doc `14`).
- Explicitly clarify what is **included vs. billed separately** (e.g., `.co.ke`/`.com` domain registration renewal, annual hosting/VPS renewal, third-party SMS/gateway transaction tariffs, and optional post-launch monthly maintenance) so no package promises free ongoing hosting or support unless genuinely included.

## 1.4 Deliverable B Summary & Scorecard — `/services/website-development-kenya`

- **Current Title:** `Website Development Kenya: Fast & M-Pesa Ready | BitWorks` (57 chars)
- **Current H1:** `Website Development Kenya: Fast & M-Pesa Ready`
- **Current Positioning:** Stuffed generic software template bolted onto a website-development slug.
- **Target Intent:** Primary = `Website development Kenya` | Secondary = `business website design Kenya`, `corporate website development Kenya`, `website redesign Kenya`, `M-Pesa ready website Kenya`.
- **GSC Evidence:** Absent from top 5 Generative AI pages; conventional GSC unverified.

| Category | Weight | Score | Rationale |
| --- | ---: | ---: | --- |
| Search intent & keyword targeting | 15 | **7 / 15** | URL & meta target right keyword, but body boilerplate pushes "custom software/legacy modernization" & clashes with 6 competing URLs. |
| Technical SEO | 15 | **7 / 15** | Clean 120 ms TTFB and self-canonical, but nested `<main>`, `opacity: 0` H1, hidden SSR FAQ answers, duplicate root `/website-development-kenya` `200`, and `/website-development-kenya/nairobi` `200`. |
| On-page SEO | 15 | **4 / 15** | Severe exact-match colon-string H2 stuffing (3× verbatim H1 in ALL CAPS), 14 messy H2s, empty `TESTIMONIALS` section, `<h4>` heading skip. |
| Content quality & expertise | 15 | **6 / 15** | Underlying `services.tsx` data (Next.js vs WordPress, FAQs) is helpful, but 70% of rendered page is generic copied software boilerplate + broken `KE · US · UK businesses transformed` text. |
| Internal linking | 10 | **2 / 10** | **0 links** from Homepage, Header Nav, Footer, or `/locations/nairobi`; only 2 files reference it codebase-wide; doesn't link visibly to `/pricing/website` or `/free-technical-audit` from main body. |
| Local relevance | 10 | **7 / 10** | Good KES pricing, `.co.ke`, M-Pesa Daraja, and WhatsApp framing; lacks Nairobi consultation details and local case links. |
| Trust & authority | 10 | **3 / 10** | Live unverified SVG awards (`Clutch 5.0`, `GoodFirms`, `Daraja Gold Partner`, `AWS Certified`), 4 fake Clutch quotes, empty Testimonials block, and mismatched case-study images. |
| UX & conversions | 10 | **7 / 10** | Clear pricing cards and contact links, but white-on-`#E5A83B` CTA fails contrast (`2.10:1`), no WhatsApp CTA in hero, and GA4 is inactive. |
| **TOTAL SCORE** | **100** | **43 / 100** | Highest-ROI page to rebuild with a dedicated, clean website-buyer template. |

## 1.5 Deliverable F — Website-Development Landing Page Blueprint (`/services/website-development-kenya`)

Replace the bloated `ServicePageClient` boilerplate on this slug with a clean, purpose-built commercial website landing template (zero fake awards, zero ALL-CAPS keyword-stuffed headings, crawlable SSR HTML):

| # | Proposed Section | Buyer Goal & SEO Purpose | Key Content Elements | Internal Links & CTA |
| --- | --- | --- | --- | --- |
| **1** | **Clear Commercial Hero** | Confirm fit in 5 seconds for Kenyan website buyers | Natural H1 (`Website Development in Kenya Built for Speed, Search & Enquiries`), clear value prop (corporate, SME, booking & e-commerce websites), concise verified proof pills (Full domain/code ownership, Mobile-first Core Web Vitals focus, M-Pesa & WhatsApp ready), Dual CTAs. | Primary: `Request a Website Quote` (`/get-a-quote?service=small-business`) · Secondary: `WhatsApp Our Nairobi Team` + `Free 48-Hr Site Audit` (`/free-technical-audit`) |
| **2** | **Website Development Solutions (Problems Solved)** | Speak to real Kenyan website buyers (not ERP buyers!) | Address real pain points: slow mobile WordPress templates on 4G, sites that don't show up on Google Kenya, no WhatsApp/lead tracking, broken M-Pesa checkout, and agencies holding `.co.ke` domains hostage. | Link to `/free-technical-audit` |
| **3** | **Types of Websites We Deliver & Ideal Clients** | Map exact offer boundaries cleanly | 5 distinct cards: (1) **Starter Business & Trade Websites**, (2) **Corporate & Lead-Generation Websites**, (3) **Service & Appointment Booking Sites** (clinics, hotels, salons), (4) **E-Commerce & Online Stores**, (5) **Website Redesigns & SEO-Safe Migrations** (301 redirect preservation). Ideal clients: Kenyan SMEs, clinics, law/accounting firms, real estate, schools, hotels, retailers, NGOs. | Links to `/website-design` (trade niches), `/services/ecommerce-platforms`, `/services/custom-software-development` (for complex web apps) |
| **4** | **Platform Guidance: Next.js vs. WordPress vs. Shopify** | Honest consultative authority (differentiates BitWorks from template shops) | Practical comparison table for Kenyan buyers: speed/Core Web Vitals, M-Pesa direct Daraja vs gateway fees, editing ease, security maintenance, and ideal use case for each platform. | Link to `/compare/pesapal-vs-paystack-vs-flutterwave-kenya` |
| **5** | **Kenyan Payment Integrations & Lead Funnels** | Highlight BitWorks' core local wedge | Direct Safaricom M-Pesa Daraja STK Push, Buy Goods Till / Paybill checkout, Paystack/Pesapal card options, click-to-WhatsApp funnels, click-to-call, and booking forms. | Links to `/services/mpesa-integration-kenya`, `/tools/mpesa-fee-calculator` |
| **6** | **Mobile Performance, Security, Hosting & SEO Foundation** | Explain technical quality in plain business English | Mobile-first layouts for Kenyan Android devices, AVIF/WebP image optimization, HTTPS/SSL, clean `.co.ke`/`.com` DNS & registrar ownership in the client's name, on-page SEO structure (titles, canonicals, LocalBusiness/Service schema, XML sitemap, Search Console & GA4 setup). *(Do not promise #1 rankings or unverified CWV passes.)* | Link to `/about/security-and-compliance`, `/services/seo-optimization` |
| **7** | **4-Step Website Delivery Process** | Reduce buyer anxiety on timelines & revisions | (1) Discovery, Sitemap & Redirect Check → (2) Design & Copy Structure → (3) Development, M-Pesa & Analytics Setup → (4) Speed/SEO QA, Launch & Handover Training. | Link to `/about/how-we-work` |
| **8** | **Relevant Project Proof** | Show real web/digital work without placeholder filler | Feature verified real projects relevant to web/digital bookings & portals (**MediConsult** [qualified accurately], **HaoSwipe**, **Penta-O**—plus any newly confirmed live Kenyan business websites once approved by owner). **Zero** stock-photo placeholders or mismatched screenshots! | Links to canonical `/case-studies/*` & `/reviews` |
| **9** | **Transparent Pricing & Scope Table** | Pre-qualify leads & link to detailed breakdown | Display **owner-confirmed** tiers cleanly distinguishing Starter Informational, Corporate Lead-Gen, and E-Commerce/Portal builds—explicitly noting what is included vs. annual domain/hosting renewals and optional maintenance. | Links to `/pricing/website`, `/pricing/ecommerce-website`, `/get-a-quote` |
| **10** | **Frequently Asked Questions (Visible in SSR HTML)** | Capture long-tail buyer questions & validate `FAQPage` schema | 6 practical Kenyan buyer FAQs (platform choice, timelines, domain/hosting ownership, M-Pesa integration, redesigning without losing Google rankings, post-launch support). Render answer text in crawlable HTML! | Link to `/contact` |
| **11** | **Final Quotation & Consultation CTA Band** | Close enquiries cleanly | Direct CTA to Quote Estimator (`/get-a-quote`), Free 48-Hr Audit (`/free-technical-audit`), WhatsApp, and Phone `+254 707 615 535` (Westlands, Nairobi). | `/get-a-quote`, `/book-a-call`, `/locations/nairobi` |

---

# PART 2: `/services/custom-software-development` AUDIT

## 2.1 Commercial Role & Positioning (Section 7)

This URL already commands **335 Generative AI page impressions** alongside **238 query impressions** across `custom software development` (73), `bespoke software development companies` (59), `bespoke software company` (54), and `bespoke software development company` (52). **It is BitWorks' single highest-evidence core service URL and MUST remain the primary canonical owner for custom/bespoke software development in Kenya.**

### Critical Defects Identified on Live `/services/custom-software-development`
1. **Severe Internal Cannibalization With `/services/custom-software-development-kenya`:**
   - Both URLs return `HTTP 200`, both are in `sitemap/services-offers.xml`, and **both sit side-by-side inside the same `Capabilities` mega-menu in `navConfig.ts`**!
   - Worse, `/services/custom-software-development` has **outdated Starter pricing (`KSh 150,000` for a *"5-page responsive website"*, `KSh 350,000` for a *"10-page website + iOS/Android mobile app + M-Pesa"*)**—directly contradicting `/services/custom-software-development-kenya` (`KES 150k–300k` Architecture Blueprint, `KES 850k–2.2M` Phase-1 Core System, `KES 2.5M–6.5M+` Multi-Module Enterprise) AND contradicting `/pricing/mobile-app` (`KES 550k–2.5M+`)!
   - **Strategic Fix (Subject to Conventional GSC Verification):** Merge the superior Kenyan operational content, accurate custom-software pricing tiers (owner-confirmed), and FAQs from `/services/custom-software-development-kenya` **into** `/services/custom-software-development`, then 301-redirect `/services/custom-software-development-kenya` → `/services/custom-software-development` (only after verifying conventional GSC traffic on both URLs so zero ranking equity is harmed).
2. **Blurs Websites vs. Web Applications vs. Custom Business Systems:**
   - The pricing table literally sells a *"5-page responsive website"* (`KSh 150,000`) on the **Custom Software Development** page! Non-technical Kenyan buyers cannot tell when they need a KES 85k website vs. a custom web application vs. a multi-module ERP/SACCO management system.
3. **Unverified & Contradictory Credibility Claims Still Live:**
   - Hero stats hardcode **`80+ software projects delivered across East Africa`**, **`4.9/5 average client satisfaction rating`**, **`4+ years of expertise`** (contradicting `5+ years` in `COMPANY_STATS` and `/about`!).
   - Shares the exact same `ServicePageClient.tsx` bugs: 8 fake SVG award badges (`Clutch 5.0`, `GoodFirms`, `Daraja Gold Partner`, `AWS Certified`), 4 fake Clutch quotes, empty `TESTIMONIALS` section, broken **`KE · US · UK businesses transformed`** / **`100% IP projects delivered`** CTA stats, mismatched case-study images, nested `<main>`, `opacity: 0` H1, and hidden SSR FAQ answers.
4. **Generic Agency Wording:**
   - Opening hero (`"transforming your unique challenges into innovative, efficient, and scalable software applications"`) and 6 `ADDRESSING CORE BUSINESS CHALLENGES` cards read like generic offshore boilerplate rather than explaining concrete Kenyan business systems (SACCO core ledgers, POS + KRA eTIMS, inventory/branch operations, financial systems, clinic portals, operational automation).

## 2.2 Deliverable B Summary & Scorecard — `/services/custom-software-development`

- **Current Title:** `Custom Software Development Services Kenya | BitWorks` (53 chars)
- **Current H1:** `Custom Software Development`
- **Current Positioning:** Broad custom software + web + mobile + e-commerce agency template with contradictory website pricing (`KSh 150k` 5-page site).
- **Target Intent:** Primary = `Custom software development Kenya` / `Bespoke software development company` | Secondary = `business software development Kenya`, `enterprise application development`, `custom web application development`, `software modernization & integration`.
- **GSC Evidence:** **335 Generative AI page impressions** + **238 cluster query impressions**; conventional GSC metrics unverified.

| Category | Weight | Score | Rationale |
| --- | ---: | ---: | --- |
| Search intent & keyword targeting | 15 | **10 / 15** | Strong existing AI search traction (335 impr) and clean slug/title; penalized for direct cannibalization with `/services/custom-software-development-kenya` and pricing table selling a "5-page website". |
| Technical SEO | 15 | **7 / 15** | Clean 129 ms TTFB, self-canonical, valid `Service`/`BreadcrumbList`; penalized for nested `<main>`, `opacity: 0` H1, hidden SSR FAQ answers, duplicate root `/custom-software-development` `200`, and 186-char meta description truncation. |
| On-page SEO | 15 | **6 / 15** | Clean H1 (unlike website-dev page), but 14 ALL-CAPS template H2s, empty `TESTIMONIALS` section, `<h4>` skip, and generic boilerplate blocks. |
| Content quality & expertise | 15 | **7 / 15** | Good 6-step process and solid FAQs, but non-technical explanation of custom software vs websites is missing, and concrete Kenyan examples (SACCO, eTIMS, POS, CRM, inventory, automation) are under-leveraged compared to `-kenya` sibling. |
| Internal linking | 10 | **5 / 10** | Linked from Footer and Nav (better than website-dev), but hidden from homepage SSR HTML (`#services` Tab 5), competes with `-kenya` in the same nav menu, and fails to link cleanly to `/solutions/sacco-software-kenya`, `/services/website-development-kenya`, or `/case-studies/penta-o-sacco-core-banking`. |
| Local relevance | 10 | **6 / 10** | Mentions Kenya/East Africa and M-Pesa in FAQs, but omits Westlands/Nairobi, KRA eTIMS, ODPC, and real Kenyan operational context that currently sits siloed on `-kenya`. |
| Trust & authority | 10 | **2 / 10** | Worst credibility conflict on the site: live `80+`, `4.9/5`, `4+ years`, 8 fake SVG awards, 4 fake Clutch quotes, mismatched case-study images, and contradictory pricing (`KSh 350k` for web + iOS/Android app + M-Pesa!). |
| UX & conversions | 10 | **3 / 10** | Broken CTA banner (`KE · US · UK businesses transformed`, `100% IP projects delivered`), unrealistic pricing that attracts mismatched leads, contrast-failing hero CTA, zero inline discovery/WhatsApp option, zero GA4. |
| **TOTAL SCORE** | **100** | **46 / 100** | High-value commercial asset actively leaking trust and conversions; fixing it protects existing AI visibility while lifting qualified enterprise/SME enquiries. |

## 2.3 Deliverable G — Custom Software Development Blueprint (`/services/custom-software-development`)

Designed to stand completely independent from both the Homepage (brand hub) and `/services/website-development-kenya` (website buyers), speaking clearly to both non-technical managing directors and technical leads:

| # | Proposed Section | Purpose & Separation Rule | Key Content Elements | Internal Links & CTA |
| --- | --- | --- | --- | --- |
| **1** | **Commercial & Plain-English Hero** | Explain *what* custom software solves for Kenyan organizations in 5 seconds | Clear H1 (`Custom Software Development in Kenya for Growing Businesses & Institutions`), plain-English subhead (replacing spreadsheets, disconnected tools, and rigid USD per-seat SaaS with systems built around your exact operations), verified proof strip (100% client Git/IP ownership, Milestone scoping, M-Pesa & eTIMS native). | Primary: `Discuss a Custom Software Project` (`/book-a-call` or `/get-a-quote?service=custom-web`) · Secondary: `Estimate Project Scope` (`/get-a-quote`) |
| **2** | **Website vs. Web Application vs. Custom Business System (Buyer Clarity Matrix)** | **Core differentiation section** stopping scope confusion | Crisp 3-column comparison table for non-technical buyers: (a) **Business Website** → marketing & lead capture (links to `/services/website-development-kenya`), (b) **Custom Web / Mobile Application** → customer/member logins, transactions, bookings, portals, (c) **Full Business Management System / ERP** → multi-branch inventory, finance ledgers, approvals, M-Pesa/eTIMS/API orchestration. Includes candid *"When off-the-shelf software (Odoo, QuickBooks, Zoho) is the smarter choice"* note. | `/services/website-development-kenya`, `/services/mobile-app-development-kenya` |
| **3** | **Business Problems We Solve** | Speak in business outcomes (not generic agency clichés) | Concrete Kenyan operational bottlenecks: manual M-Pesa Paybill/Excel reconciliation, double-entry KRA eTIMS invoicing, per-seat USD SaaS fee escalation, disconnected branch/inventory/POS systems, legacy monolith slowdowns, and unreliable field-staff connectivity. | `/offers/mpesa-paybill-reconciliation`, `/offers/etims-integration-sprint` |
| **4** | **Custom Software Categories Offered** | Showcase concrete buildable systems grounded in real experience | 6 structured categories (crawlable SSR grid, not hidden tabs): (1) **SACCO & Financial Management Systems**, (2) **POS, Inventory & Multi-Branch Retail Systems**, (3) **Custom CRMs, Client Portals & SaaS Platforms**, (4) **Operational Workflow & ERP Automation**, (5) **API Development & Legacy System Modernization**, (6) **Industry-Specific Systems** (Clinics, Property/Real Estate, Logistics/Weighbridge, NGO M&E). | `/solutions/sacco-software-kenya`, `/services/automation-integration`, `/services/mpesa-integration-kenya`, `/ngo`, `/quarry-ballast-truck-weighbridge-ticketing-software-kenya` |
| **5** | **Target Customer Segments** | Help buyers self-qualify quickly | Tailored cards for: Kenyan Mid-Market SMEs, SACCOs & Microfinance Institutions, Clinics & Logistics Operators, Startups building proprietary platforms, and East African NGOs/Institutions. | `/industries`, `/ngo` |
| **6** | **Integration Capabilities & Technology Choices** | Reassure technical evaluators without jargon overload | Integrations: Safaricom Daraja (STK/C2B/B2C), KRA eTIMS (OSCU/VSCU), Bank/Paystack/Pesapal APIs, SMS/WhatsApp, Kobo/ODK, QuickBooks/ERP webhooks. Stack rationale: Next.js/TypeScript, Node.js/Python/Laravel/Go, PostgreSQL ACID databases, React Native/Flutter, AWS/Cloudflare. | `/services/mpesa-integration-kenya`, `/services/data-analytics-ai`, `/tools/daraja-error-decoder` |
| **7** | **Engineering Process, Delivery Timelines & Ownership** | Transparent delivery governance | 5 clear phases: Architecture Blueprint (1–2 wks) → Iterative Weekly Staging Sprints → Automated QA & Data Migration → Production Cutover & Staff Training → Post-Launch Support & Maintenance SLA. Highlight **100% source-code, database & cloud account ownership**, mutual NDA, TLS 1.3, RBAC, and Kenya ODPC awareness. | `/about/how-we-work`, `/about/security-and-compliance` |
| **8** | **Verifiable Case Studies** | Show real custom systems built by BitWorks | Spotlight **Penta-O SACCO** (core ledger & member workflows), **MediConsult** (clinic scheduling & M-Pesa billing—properly qualified), **HaoSwipe** (mobile & backend platform), and **AgriTech Analytics**—linking to canonical `/case-studies/*` with verified, consistent facts only. | `/case-studies/penta-o-sacco-core-banking`, `/case-studies/mediconsult-clinic-booking`, `/case-studies/haoswipe-real-estate-app`, `/case-studies/agritech-yield-forecasting` |
| **9** | **Transparent Project Costing & Maintenance Structure** | Eliminate the KSh 150k "5-page website" contradiction! | Adopt the realistic custom-software investment tiers *(pending owner confirmation)*: Architecture & Discovery Blueprint (`KES 150k–300k`), Phase-1 Core System (`KES 850k–2.2M`), Multi-Module Enterprise System (`KES 2.5M–6.5M+`), plus clear post-launch support/SLA retainer structure and 40/40/20 milestone billing. | `/pricing`, `/cost/sacco-core-banking-software-cost-sme`, `/get-a-quote` |
| **10** | **Buyer FAQs (SSR-Visible)** | Directly answer custom software procurement questions | 6–7 FAQs: custom vs off-the-shelf (Odoo/QuickBooks), realistic timelines (MVP vs enterprise), IP & Git ownership, Excel/legacy migration, M-Pesa/eTIMS support, post-launch maintenance/SLAs, Nairobi in-person discovery meetings. | `/locations/nairobi`, `/book-a-call` |
| **11** | **Technical Discovery CTA Band** | Convert high-ticket enquiries | Primary CTA: `Book a 30-Min Architecture Call` (`/book-a-call`) · Secondary: `Request a Scoped Estimate` (`/get-a-quote`) + Direct WhatsApp & Nairobi phone desk. | `/book-a-call`, `/get-a-quote`, WhatsApp |
