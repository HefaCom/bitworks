# 05 — Homepage Audit (Priority Zero) & Content Blueprint (Deliverable E)

**Target URL:** `https://www.bitworkske.com/`  
**Source Files:** [app/page.tsx](file:///Users/koko/Desktop/bitworks/app/page.tsx), [DigisLandingPage.tsx](file:///Users/koko/Desktop/bitworks/app/components/landing/DigisLandingPage.tsx), [HeroArchitectureShowcase.tsx](file:///Users/koko/Desktop/bitworks/app/components/landing/HeroArchitectureShowcase.tsx), [CaseShowcaseSection.tsx](file:///Users/koko/Desktop/bitworks/app/components/landing/CaseShowcaseSection.tsx), [landing-data.ts](file:///Users/koko/Desktop/bitworks/app/components/landing/landing-data.ts)  
**Overall Homepage Score:** **57 / 100** *(see Section 7 Scorecard)*

---

## 1. Search Positioning Strategy (Section 5.1)

### 1.1 Evaluation of Candidate Homepage Themes

| Candidate Theme | GSC / AI Evidence | Local Relevance | Commercial Intent | Business Alignment | Separation From Service Pages | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| **Software development company Kenya** | Strong cluster alignment with BitWorks' core brand + Kenya root domain (`en-KE`) | Very High (National primary market) | High (Decision-makers vetting engineering partners) | **Highest** — encompasses websites, custom software, mobile apps, M-Pesa/eTIMS, AI & NGO M&E | **Clean separation:** Homepage = company-level brand/capability hub; `/services/website-development-kenya` = websites; `/services/custom-software-development` = bespoke systems; `/locations/nairobi` = Nairobi local presence | **PRIMARY TARGET (Recommended)** |
| **Software development company Nairobi** | Strong local intent | Very High (City level) | High | High | **Overlaps directly with `/locations/nairobi`** (whose title is already `Software Development Company in Nairobi`) | **Supporting modifier on `/`** (Primary owner: `/locations/nairobi`) |
| **Custom software company Kenya** | 238 Gen AI query impr + 335 page impr on `/services/custom-software-development` | High | High | High | **Direct overlap with `/services/custom-software-development`** | **Primary owner: `/services/custom-software-development`** (Homepage links to it) |
| **Digital engineering company Nairobi** | Low commercial search language in Kenya (buyers rarely search "digital engineering agency") | Medium | Medium | Brand-accurate but jargon-heavy | Separate | **Brand voice descriptor only**, not primary SEO target |
| **Software development agency Kenya** | Synonym of primary theme | High | High | High | Clean | **Secondary supporting phrasing** |
| **Web and mobile application development company** | Moderate | Broad | High | Partial (omits integrations, AI, M&E) | Overlaps `/services/web-applications` & `/services/mobile-app-development-kenya` | **Supporting H2/service pillar** |
| **Business software development Kenya** | Moderate | High | High | Strong SME/enterprise fit | Partial overlap with `/services/custom-software-development` | **Supporting theme** in hero/services copy |

### 1.2 Chosen Homepage Positioning Direction
- **Primary Positioning Theme:** **Software Development Company in Kenya** *(with Nairobi operating base explicitly stated)*
- **Limited Supporting Themes:** Custom Business Software & Web/Mobile Applications, M-Pesa Daraja & KRA eTIMS Integrations, AI & Data Engineering, Fixed-Scope Delivery with 100% Code Ownership.
- **Why This Works:** It keeps BitWorks' serious engineering identity intact (never downgrading the homepage into a generic brochure website-design shop), speaks the exact commercial language Kenyan MDs, CTOs, NGO leads, and founders actually search, and preserves clean boundaries with `/services/website-development-kenya`, `/services/custom-software-development`, and `/locations/nairobi`.

---

## 2. Homepage Metadata Audit & Recommendations (Section 5.2)

### 2.1 Current Live Metadata Defects
- **Current `<title>` (74 chars — truncated on mobile/desktop SERPs):** `BitWorks - Digital Engineering Agency Nairobi | Web, Apps & AI Solutions`
  - *Weaknesses:* Uses jargon ("Digital Engineering Agency") instead of buyer search term ("Software Development Company"), omits "Kenya", omits M-Pesa/custom business systems, exceeds ~60 chars.
- **Current `<meta description>` (196 chars — severely truncated at ~155 chars):** `BitWorks is a premier digital engineering agency building high-performance web applications, mobile apps, M-Pesa checkouts, and AI automation for businesses across East Africa, the UK, and the US.`
  - *Weaknesses:* Generic superlative ("premier"), mentions UK and US at the end (diluting Kenya focus when `/us` and `/uk` have dedicated pages), exceeds 160 chars, lacks clear CTA.
- **Canonical & Hreflang:** Canonical `https://www.bitworkske.com` is valid; `hreflang` (`en-KE`, `en-US`, `en-GB`, `x-default`) is properly reciprocated across `/`, `/us`, `/uk`.
- **Robots:** Default index/follow (valid).
- **OG / Social Image:** `/images/og/og-default.jpg` returns `200` (1200×630), but weighs **516 KB**—compress to `< 150 KB` and update copy/alt to match the new Kenya positioning.
- **Favicon & Site Identity:** `/favicon.ico` returns `200`, but `<head>` omits `<link rel="icon">`, `<link rel="apple-touch-icon">`, and `manifest.webmanifest`.
- **Structured Data:** Remove duplicate `Organization` (404 `/images/logo.png` + wrong LinkedIn slug) and invisible `FAQPage` from `app/page.tsx`; strip `?viewAsMember=true`; add `WebSite` schema (see Doc `04`).

### 2.2 Three Recommended SEO Title Options

| Option | Recommended SEO Title | Length | Target Intent & Appeal | Recommendation Rationale |
| --- | --- | ---: | --- | --- |
| **Option 1 (Recommended)** | `BitWorks \| Software Development Company in Kenya (Nairobi)` | 58 chars | Brand + primary commercial head term (`Software Development Company in Kenya`) + Nairobi local trust anchor. | Cleanest length (zero truncation), matches exact Kenyan buyer search intent, preserves brand-first authority, and separates cleanly from `/services/website-development-kenya` and `/services/custom-software-development`. |
| **Option 2** | `Software Development Company in Kenya \| Custom Systems \| BitWorks` | 65 chars | Keyword-first commercial discovery for non-branded searches comparing software firms in Kenya. | Front-loads primary query and distinguishes custom systems from simple website design; slightly tighter on mobile truncation boundary (65 chars). |
| **Option 3** | `BitWorks Kenya \| Custom Software, Web, Mobile & M-Pesa Systems` | 62 chars | Solution-led appeal for Kenyan SMEs, SACCOs, and NGOs scanning SERPs for multi-capability studios. | Strongest CTR differentiation for buyers who specifically need M-Pesa/custom apps, though softer on the exact head term `"software development company"`. |

### 2.3 Three Recommended Meta Description Options

| Option | Recommended Meta Description | Length | Target Intent & Appeal | Recommendation Rationale |
| --- | --- | ---: | --- | --- |
| **Option 1 (Recommended)** | `Nairobi software development company building websites, custom software, mobile apps, M-Pesa Daraja & KRA eTIMS integrations with full code ownership. Request a quote.` | 167 chars *(trim to 156: drop "Daraja" → "M-Pesa & KRA eTIMS")* → **158 chars** | Balances broad software company discovery with Kenya-specific differentiators (M-Pesa, eTIMS, code ownership) + clear CTA. | Immediately communicates *who, where, what, differentiator, and next step* without fluff or unverified claims. |
| **Option 2** | `BitWorks is a software engineering company in Westlands, Nairobi delivering custom business systems, web & mobile apps, AI workflows, and NGO M&E platforms in Kenya.` | 163 chars *(trim "Westlands, " → 152 chars)* | Appeals to mid-market, NGO, and enterprise buyers seeking an established Nairobi engineering partner. | Highlights Westlands/Nairobi and specialized verticals (AI, NGO M&E) for higher-ticket B2B buyers. |
| **Option 3** | `Need reliable software developers in Kenya? BitWorks builds websites, SACCO systems, mobile apps, and M-Pesa integrations on fixed scopes. Book a discovery call.` | 161 chars *(trim to 155 chars)* | Direct problem-solution framing with fixed-scope risk reduction and call-booking CTA. | High commercial readability for SME owners comparing fixed-scope reliability vs unpredictable retainers. |

---

## 3. Homepage H1 & Hero Section Audit (Section 5.3)

### 3.1 Five-Second Clarity Test (Current Hero)
Current live hero:
- **Eyebrow:** `Nairobi Software & Integration Studio`
- **H1:** `Production software, M-Pesa & M&E systems engineered to scale.`
- **Subtitle:** `Productized M-Pesa Daraja sprints, KRA eTIMS compliance APIs, custom SME & SACCO platforms, and offline NGO M&E pipelines—built in Westlands, Nairobi.`
- **CTAs:** `Get a Scoped Quote in 24h` (`/get-a-quote`) + `2026 KES / USD Pricing` (`/pricing`)
- **Right Column:** Interactive `HeroArchitectureShowcase` defaulting to `<h2>Deterministic LLM & Vector Pipelines</h2>` (`agent_router.ts`, `vec.search(q)`, `verifyRAG(docs)`).

**Diagnostic Verdict:**
1. **Who BitWorks is / Where it operates:** Clear (`Westlands, Nairobi`), though `"Studio"` feels narrow to corporate procurement buyers looking for a software development company.
2. **What it builds:** **Skewed heavily toward M&E and internal jargon (`"Productized"`).** Mainstream Kenyan buyers needing a **business website, mobile app, e-commerce platform, ERP, or custom business software** do not immediately see themselves in the H1, and the right-hand hero card immediately hits non-technical MDs with `"Deterministic LLM & Vector Pipelines"`.
3. **Which problems it solves:** Currently leads with implementation acronyms (`Daraja sprints`, `compliance APIs`, `M&E pipelines`, `RAG`) before business outcomes (faster collections, automated operations, reliable software you own).
4. **Duplicate Metrics Bug (Live!):** The 4-stat strip directly under the CTAs prints **`100% IP — Source Code Ownership`** in Column 1 AND **`100% — Code & IP Ownership`** in Column 4!
5. **Heading Hierarchy Bug (Live!):** `HeroArchitectureShowcase` uses an `<h2>` (`Deterministic LLM & Vector Pipelines`), making a technical widget tab the very first `<h2>` crawled on the homepage.

### 3.2 Evaluation of Candidate H1 Directions
1. *Direction A — "Custom Software, Web & Mobile Applications for Kenyan Businesses":* Very clear and accessible to mainstream buyers, immediately names the 3 core categories (custom software, web, mobile) + Kenya, though slightly omits BitWorks' M-Pesa/integration edge unless covered in the subhead.
2. *Direction B — "Software Engineering and Business Automation in Kenya":* Strong technical credibility, but under-communicates websites, mobile apps, and payment/business systems to SME buyers.
3. *Direction C — "Custom Business Systems, M-Pesa Integrations and AI Solutions in Nairobi":* Strong differentiation and local anchor, but narrows geographic cue to Nairobi (overlaps `/locations/nairobi`) and omits web/mobile apps from the H1.

**Recommended Synthesis H1:**
> **Software Engineering, Custom Business Systems & Apps Built for Kenyan Businesses**  
> *(Alternative concise option: **Custom Software, Web & Mobile Applications Built for Kenyan Businesses**)*

- **Supporting Statement (Outcomes before jargon):** *"Based in Westlands, Nairobi, BitWorks helps Kenyan businesses, SACCOs, and NGOs replace manual workflows and launch reliable websites, mobile apps, and custom platforms—with seamless M-Pesa Daraja and KRA eTIMS integrations, fixed-scope milestones, and 100% source-code ownership."*
- **Primary CTA:** `Request a Project Quote` → `/get-a-quote`
- **Secondary CTA:** `Book a Technical Discovery Call` → `/book-a-call` *(with quick link below to `/pricing` and WhatsApp)*
- **Hero Visual Adjustment:** Keep `HeroArchitectureShowcase` (engineers love it!), change its internal `<h2>` to a `<p>` or `<h3>`, and set the **default active tab to `M-Pesa & Business Systems` (Tab 01)** instead of `AI & RAG` so Kenyan commercial buyers immediately see Daraja + eTIMS + Ledger reliability first, while CTOs can click Tab 02 (`AI & RAG`) and Tab 03 (`Cloud & SRE`).

---

## 4. Section-by-Section Homepage Audit (Actual Rendered Order — Section 5.4)

| # | Rendered Section (`DigisLandingPage.tsx`) | Intended Purpose | Search Relevance | User Value | Critical Findings (Duplication, Links, CRO, Technical) | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| **1** | **Header & Primary Navigation** (`StudioNavShell`) | Site navigation & primary conversion access | **Critical Defect:** Only 5 `<a>` links exist in SSR HTML; mega-menu links invisible to crawlers; omits `/services/website-development-kenya` & `/locations/nairobi`. | Good desktop visual UX; good mobile shortcuts. | Links to **both** `/services/custom-software-development` AND `/services/custom-software-development-kenya` inside the same menu. | **Refactor SSR links & fix Kenya routes** |
| **2** | **Hero Section (Left Copy + 4 Metrics)** | Instant value prop & conversion | Moderate — misses "software development company Kenya" & web/mobile apps in H1. | Medium — jargon-heavy (`Productized`, `M&E pipelines`). | **Live bug:** Duplicates `100% IP` / `Code & IP Ownership` in Col 1 and Col 4. No direct link to website dev or Nairobi hub. | **Rewrite & fix duplicate stat** |
| **3** | **Hero Topology Widget** (`HeroArchitectureShowcase`) | Visual technical differentiation | Hurts H2 outline (`<h2>Deterministic LLM & Vector Pipelines</h2>` is H2 #1). | High for CTOs; intimidating as default view for SME MDs. | Change `<h2>` → `<p>`/`<div>`; default to Kenyan payment/business topology; keep AI/RAG as Tab 2. | **Reposition default tab & fix heading tag** |
| **4** | **Technology Stack & Payment Rails Marquee** (`CompanyMarquee`) | Ecosystem familiarity | Low–Medium | Clean, verifiable (no fake client logos!). | Safe to retain; concise and honest. | **Retain** |
| **5** | **Delivery Process Rail** (`From scoped blueprint to clean ownership`) | Explain 4-step workflow | Medium | High — clear buyer risk reduction. | **Sequence issue:** Appears *before* showing BitWorks' main services! Buyers want to know *what you build* before *how your sprints work*. Also hides Steps 2–4 behind JS click state in SSR HTML. | **Reposition below Services & make steps SSR-readable** |
| **6** | **Main Service Categories** (`Engineering practices built for reliability` — `#services`) | Core commercial directory & internal link hub | **Critical Defect:** Only Tab 01 (`AI & ML`) renders in SSR HTML! Tabs 02–08 (Custom Software, Mobile, Cloud, etc.) are unmounted from SSR DOM. **Website Development Kenya & M-Pesa Integration are completely missing from the 8 tabs!** | Confusing order: leads with AI/ML, Data/Cloud, Staff Augmentation, Transformation — **Custom Software is buried at Tab 05 and Websites aren't listed at all!** | **Broken interpolated copy in `landing-data.ts`:** `"CI + Monitoring Uptime SLA"` (line 354) and **`"Fixed Sprints Faster"`** (line 444!). | **Rewrite as visible SSR service cards led by Kenya's core services** |
| **7** | **Selected Projects & Case Studies** (`CaseShowcaseSection`) | Proof of delivery competence | Medium — links to `/portfolio/*` rather than richer `/case-studies/*`. | High visual appeal, strong mobile mockups for Penta-O & HaoSwipe. | **Credibility & heading defects:** Shows unverified `%` claims (`+200% Online Bookings`, `-60% Missed Visits`, `50% Waste Reduction`, `-90% Loan Turnaround`), jumps `<h2>` → `<h4>`, and hides tabs 2–3 in SSR HTML. | **Verify/qualify metrics, unify links, fix heading level** |
| **8** | **Studio Manifesto, Differentiators & Security Strip** | Brand trust, IP ownership & security posture | Medium | High — strong direct-engineer positioning and honest security controls (no fake ISO/SOC2!). | Slight overlap with hero metrics (`100% IP`, `Since 2021` repeated again). Good place to add a clear link to `/locations/nairobi` and `/about/security-and-compliance`. | **Consolidate redundant stats & add Nairobi link** |
| **9** | **Technology Expertise** (`Proven modern stack, zero bloat` — `#tech-stack`) | Technical buyer validation & hire-page linking | Medium — only Front-end tab renders in SSR HTML; all cards link to `/hire-*` pages rather than Kenyan service pages. | Good for technical evaluators. | Reposition below specialist/AI section; ensure Kenyan buyers aren't funneled away from service pages into offshore developer hiring templates. | **Retain (repositioned & refined)** |
| **10** | **Public Tools & Calculators** (`Public engineering tools you can run right now`) | Practical proof of local Kenya expertise | High local relevance & AI-search value | Very high — tangible proof of Daraja & KRA mastery. | Only features 2 calculators + 1 portfolio card (`Inspect Case Studies` repeats Section 7!). Swap 3rd card to **M-Pesa Fee Calculator** or **KRA eTIMS VAT Tool**. | **Retain & swap 3rd card to M-Pesa Fee Calculator** |
| **11** | **Visible FAQ Section** *(Currently MISSING!)* | Answer commercial buyer objections & validate schema | **Critical Defect:** `app/page.tsx` emits `FAQPage` JSON-LD with 5 hidden questions not shown on page! | Missing key pre-contact answers (timelines, IP, pricing clarity, Nairobi meetings). | Either render 5–6 concise, accurate visible FAQs matching actual Kenya pricing/services OR remove `FAQPage` JSON-LD entirely. | **Add concise visible FAQ section (or remove hidden schema)** |
| **12** | **Contact / Brief Form & WhatsApp Band** (`Tell us what you are building`) | On-page lead conversion | Low | Strong UX (NDA checkbox, WhatsApp desk, tel link, 24h SLA, link to Quote Estimator). | Missing visible **Privacy Policy link** adjacent to submit button; `tel:` and WhatsApp have `trackEvent`, but **GA4 is not active in production**. | **Retain & add privacy notice + live GA4** |
| **13** | **Footer & Business Info** (`Footer.tsx`) | Site-wide navigation & local NAP | **Defects:** Hardcodes `Nairobi, Kenya` (drops `Westlands`), hardcodes `?viewAsMember=true` on LinkedIn, omits `/services/website-development-kenya` & `/locations/nairobi`, injects 15 trade links sitewide. | Clean layout, floating WhatsApp button. | Sync NAP with `BUSINESS_INFO`, add Website Development Kenya & Nairobi Hub links, audit 15 trade links bar. | **Refine links & NAP consistency** |

---

## 5. Homepage & Cross-Page Trust and Proof Audit (Section 5.5)

| Credibility Claim | Where Observed (Live 2026-12-25) | Verification Status | Recommended Action |
| --- | --- | --- | --- |
| **100% intellectual property / source-code ownership** | Homepage hero (duplicated 2×!), manifesto, `llms.txt`, `/services/*` | **Verifiable contractual policy** (confirm standard contract clause) | **Keep** — fix duplicate stat on hero; state clearly ("upon milestone payment"). |
| **5+ years of engineering experience (Founded 2021)** | `COMPANY_STATS` (`5+`), Homepage hero, `/about` (`2021`) vs **`4+ years`** on `/services/custom-software-development` | **Internally inconsistent** (`5+` vs `4+`; Tracxn snippet notes `2021/2022`) | **Confirm exact incorporation/founding year** on BRS CR12 and standardize across every page. |
| **80+ delivered projects / 60+ shipped projects** | **`80+`** on `/services/custom-software-development` & `/services/web-applications`; **`60+`** on `/hire-fintech-developers` & `/power-bi-development-company` | **Unverified & contradictory** (`80+` vs `60+` vs `4 Core Cases` in `COMPANY_STATS`) | **Remove** until backed by a real internal delivery ledger; use verifiable milestone/delivery commitments or verified count. |
| **4.9/5 ratings / Clutch 5.0 / Clutch Top 100 / GoodFirms Certified** | **`4.9/5`** on `/services/custom-software-development`; **8 SVG award seals & 4 Clutch 5.0 quotes** on `ServicePageClient.tsx` | **Confirmed unbacked:** `site:clutch.co` and `site:goodfirms.co` return **zero indexed BitWorks profiles**. | **Remove immediately (P0)** from `ServicePageClient.tsx` and `app/data/services.tsx`. |
| **Daraja Gold Partner / AWS & GCP DevOps Certified** | Self-drawn SVG badges inside `ServicePageClient.tsx` (`OUR AWARDS`) | **Unverified** — no Safaricom Gold Partner ID or AWS/GCP partner listing provided | **Remove immediately (P0)**; describe factual capability ("Safaricom Daraja API integration experience"). |
| **99.9% reliability / 99.2% on-time / 98% satisfaction / Top 1% / Top 5%** | `99.2%` & `Top 1%` on `/hire-*`; `98%` & `Top 5%` on `ServicePageClient.tsx`; `99.98%` on `/services/mpesa-integration-kenya`; `"CI + Monitoring Uptime SLA"` on `/` | **Unverified marketing claims** (and broken string concatenation on `/`) | **Remove unverified % claims**; fix broken `"CI + Monitoring Uptime SLA"` and `"Fixed Sprints Faster"` strings on `/`. |
| **Named client case studies & `%` outcomes** (`Penta-O -90%`, `MediConsult +200% / -60% / 85%`, `AgriTech 50% / 35% / 90%`) | Homepage `CaseShowcaseSection`, `/portfolio/*`, `/case-studies/*`, `/reviews` | **Unverified & contradictory:** Penta-O shows `Firebase / KSh 250k` on `/portfolio/pentao-sacco` vs `PostgreSQL / KES 1.8M–4.5M` on `/case-studies/penta-o-sacco-core-banking`; MediConsult is flagged `"Synthetic Demo View"` in `case-studies-data.ts` while claiming `+200% bookings` on `/`. | **Verify with client records & written approval**; qualify or replace unverified percentages with factual architectural deliverables (see Doc `08` & `14`). |
| **Security & SLA guarantees** | Homepage (`TLS 1.3`, `RBAC`, `ODPC awareness`, `Mutual NDA`, `24h scoping`) vs `/contact` (`< 2 Hrs Response SLA`) | **Partially consistent** — technical practices are realistic, but response SLA contradicts itself (`< 2 Hrs` on `/contact` & `/hire-*` vs `Within 24h` on `/` & `COMPANY_STATS`). | **Standardize one honest response SLA** across all pages (e.g., "Within 1 business day / 24h"). |

---

## 6. Deliverable B Summary — Homepage (`/`)

- **Current Title:** `BitWorks - Digital Engineering Agency Nairobi | Web, Apps & AI Solutions` (74 chars)
- **Current H1:** `Production software, M-Pesa & M&E systems engineered to scale.`
- **Current Positioning:** Technical integration/M&E studio targeting East Africa, UK, and US simultaneously.
- **Main Target Intent:** `Software development company Kenya` (commercial/brand hub)
- **Secondary Intents:** Nairobi software engineers, business software & mobile apps Kenya, M-Pesa Daraja & KRA eTIMS systems, AI & data engineering.
- **GSC Evidence:** Not in top 5 reported Generative AI pages; conventional GSC metrics unverified (export required).
- **Key Technical Findings:** Plaintext `http://www.bitworkske.com/` serves 200; GA4 missing; duplicate `Organization` schema with 404 `/images/logo.png`; hidden `FAQPage` JSON-LD; desktop nav mega-menu invisible in SSR HTML; 7 of 8 services hidden behind JS tabs; first `<h2>` is inside hero widget; `<h4>` heading skip in case studies.
- **Key Content & CRO Weaknesses:** Jargon-led hero; duplicate `100% IP` hero stat; broken `"Fixed Sprints Faster"` and `"CI + Monitoring Uptime SLA"` copy; Services appear *after* Process; zero links to `/services/website-development-kenya` or `/locations/nairobi`; unverified MediConsult/AgriTech `%` outcomes; no privacy link on form.

---

## 7. Homepage Audit Scorecard (0–100)

| Audit Category | Weight | Score | Evidence-Based Rationale *(Measured vs. Expert Assessment)* |
| --- | ---: | ---: | --- |
| **Search intent & keyword targeting** | 15 | **8 / 15** | *Assessment:* Title/H1 miss `"software development company Kenya"` and mainstream web/mobile app demand; right-hand hero defaults to AI/RAG jargon; metadata mixes UK/US into Kenya root page. |
| **Technical SEO** | 15 | **8 / 15** | *Measured:* Clean 78 ms cached TTFB, synchronous `<head>` metadata, valid `hreflang`; penalized heavily for plaintext `http://www` 200, duplicate/404 `Organization` schema, invisible `FAQPage` schema, SSR-invisible mega-menu, and 7/8 hidden service tabs. |
| **On-page SEO** | 15 | **7 / 15** | *Measured:* 74-char title & 196-char description truncate; hero widget steals first `<h2>` (`Deterministic LLM & Vector Pipelines`); `<h2>`→`<h4>` skip in cases; missing icon/manifest tags; good image `alt` coverage (7/7). |
| **Content quality & expertise** | 15 | **10 / 15** | *Assessment:* Strong genuine domain fluency (Daraja, eTIMS, Kobo/ODK, RBAC) and clean removal of fake ISO/SOC2 seals; penalized for broken copy (`"Fixed Sprints Faster"`, duplicate `100% IP`), buyer-unfriendly section sequence, and missing website-dev service card. |
| **Internal linking** | 10 | **4 / 10** | *Measured:* Zero links to `/services/website-development-kenya` or `/locations/nairobi`; 7/8 services hidden from SSR HTML; tech stack funnels Kenyan buyers to `/hire-*` pages; footer injects 15 trade links ahead of core services. |
| **Local relevance** | 10 | **6 / 10** | *Measured:* Mentions Westlands, Nairobi, M-Pesa Daraja, KRA eTIMS, and KES; penalized for no link to `/locations/nairobi`, footer dropping `Westlands`, and meta description diluting focus across East Africa/UK/US. |
| **Trust & authority** | 10 | **6 / 10** | *Measured/Assessment:* Major progress removing fake ISO/Clutch seals on `/`, plus live public tools; penalized for unverified/contradictory case-study percentages (MediConsult synthetic demo vs `+200%`), missing verified external profiles, and inconsistent legal entity name. |
| **UX & conversions** | 10 | **8 / 10** | *Measured/Assessment:* Crisp studio UI, direct quote form + NDA checkbox + WhatsApp + tel + Quote Estimator link; penalized for missing GA4 telemetry in production, missing privacy link near submit, and unclear CTA hierarchy vs pricing button. |
| **TOTAL SCORE** | **100** | **57 / 100** | Strong visual foundation and real engineering DNA, held back by technical crawlability, intent alignment, and internal link leaks. |

---

## 8. Deliverable E — Recommended Homepage Content Blueprint (Hero to Footer)

Buyer-first sequence designed to serve SME decision-makers immediately while giving CTOs and NGO technical leads deep architectural proof lower down the page:

| Order | Section | Purpose | Target Visitor | Key Information to Communicate | Supporting Keywords | Required Internal Links | Primary CTA | Trust Signals |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **0** | **Crawlable Header Navigation** | Clear site taxonomy for humans & Googlebot | All visitors | Direct SSR-crawlable links to Services (incl. Website Dev Kenya, Custom Software, Mobile, M-Pesa, AI/Data), Solutions (SACCO, NGO M&E), Case Studies, Pricing, Nairobi Hub, Tools. | Navigation taxonomy | `/services/website-development-kenya`, `/services/custom-software-development`, `/locations/nairobi`, `/pricing`, `/case-studies`, `/ngo`, `/tools` | `Get a Quote` + `Book a Call` | Phone desk `+254 707 615 535` |
| **1** | **Hero Section (Outcome-Led + Clean Topology)** | 5-second clarity: who, what, where, why contact | Kenyan MDs, founders, CTOs, NGO leads | Clear H1 positioning BitWorks as a Kenyan software development company building websites, custom systems, mobile apps & M-Pesa/eTIMS integrations from Westlands, Nairobi. Right-hand topology defaults to **M-Pesa + eTIMS + Core Ledger** (AI/RAG as Tab 2, Cloud as Tab 3; non-H2 title). 4 **distinct** verified stats (remove duplicate `100% IP`). | Software development company Kenya, custom software Nairobi, M-Pesa integrations | `/get-a-quote`, `/book-a-call`, `/pricing`, `/locations/nairobi`, subtle `/us` & `/uk` links | `Request a Project Quote` (Primary) & `Book a Technical Discovery Call` (Secondary) | 100% source ownership, Westlands Nairobi studio, Fixed-scope milestones, Direct engineers |
| **2** | **Core Stack & Kenyan Ecosystem Strip** | Instant local/technical recognition | Technical & business buyers | Clean single-row bar: Next.js/React, Flutter/React Native, PostgreSQL/Python, Safaricom Daraja, KRA eTIMS, KoboToolbox/ODK, AWS/Cloudflare. | M-Pesa Daraja, KRA eTIMS, Next.js Kenya | None (quiet trust strip) | None | Verifiable platforms only (no client logos) |
| **3** | **Core Commercial Services Grid (SSR-Visible!)** | **Moved ABOVE process!** Route every buyer cleanly to the right landing page without hiding 7/8 services behind JS tabs | All Kenyan buyers | 6 always-rendered crawlable service cards: (1) **Website Development Kenya** (`/services/website-development-kenya`), (2) **Custom Software & Business Systems** (`/services/custom-software-development`), (3) **Web & Mobile Applications** (`/services/mobile-app-development-kenya`), (4) **M-Pesa Daraja & KRA eTIMS Integrations** (`/services/mpesa-integration-kenya`), (5) **AI Agents, Automation & BI Dashboards** (`/services/data-analytics-ai` & `/services/automation-integration`), (6) **NGO Monitoring & Evaluation (M&E)** (`/ngo`). | Website development Kenya, custom software Kenya, mobile apps Kenya, M-Pesa integration, AI automation | Direct descriptive anchor links to all 6 canonical destinations + `/solutions/sacco-software-kenya` & `/services/ecommerce-platforms` | Per-card descriptive link (`Explore Website Development →`, etc.) | Transparent starting scope/timeline expectations |
| **4** | **Selected Case Studies & Delivery Proof** | Prove real Kenyan engineering competence | All buyers evaluating risk | Showcase verified flagship work (**Penta-O SACCO**, **HaoSwipe**, **MediConsult**, **AgriTech Analytics**) using **one unified canonical URL pattern** (`/case-studies/*`), honest architecture details, and **client-verified outcomes only** (zero contradictory or synthetic `%` claims). Fix heading levels (`<h2>` → `<h3>`). | SACCO software Kenya, real estate app Nairobi, clinic booking M-Pesa | `/case-studies/penta-o-sacco-core-banking`, `/case-studies/haoswipe-real-estate-app`, `/case-studies/mediconsult-clinic-booking`, `/case-studies/agritech-yield-forecasting`, `/case-studies` | `Inspect Full Case Studies` | Real app UI screenshots, stack transparency, confidential RFP reference option |
| **5** | **How We Deliver (4-Stage Fixed-Scope Process)** | De-risk buying software | Business owners burned by unreliable freelancers | Scoped Architecture Blueprint → Weekly Staging Demos → Automated QA & Security Checks → Handover & 100% IP Ownership. Render all 4 stages in SSR HTML cleanly. | Fixed-scope software development Kenya | `/about/how-we-work`, `/book-a-call` | `Book Architecture Call` | 40/40/20 milestone acceptance, direct Slack/GitHub access |
| **6** | **Specialist Engineering Depth: AI, Integrations & Security** | Win CTOs, FinTechs & NGO technical evaluators without overwhelming the hero | CTOs, Engineering Managers, NGO IT Leads | Dedicated technical band where RAG pipelines, deterministic tool calling, ACID double-entry ledgers, offline SQLite sync, OWASP/TLS 1.3/RBAC, and ODPC compliance live prominently. | AI development Kenya, RAG pipelines, FinTech engineering, ODPC compliance | `/services/data-analytics-ai`, `/about/security-and-compliance`, `/hire-fintech-developers` | `Review Security & Architecture Practices` | Mutual NDA, client-owned cloud/Git repos |
| **7** | **Nairobi Studio & Why Businesses Choose BitWorks** | Local accessibility + differentiators | Nairobi SMEs, SACCOs, NGOs | Direct communication with engineers in Westlands, Nairobi; zero vendor lock-in; transparent KES/USD scoping; in-person or virtual discovery consultations across Nairobi, Kenya & Uganda. | Software company Westlands Nairobi, Kenya software studio | `/locations/nairobi`, `/about/team`, `/reviews`, `/pricing` | `Explore Our Nairobi Hub` | Named leadership (`Hezron Okoko`), real contact channels, operating hours |
| **8** | **Live Kenyan Engineering Tools (3 Utilities)** | Tangible "show, don't claim" authority | Developers, Finance Directors, SME founders | 3 live tools (replace duplicate Portfolio card): (1) **M-Pesa Fee Calculator**, (2) **Daraja Error Decoder**, (3) **2026 Kenya PAYE Payroll Calculator** (plus link to all 7 tools including eTIMS VAT). | M-Pesa fee calculator, Daraja error decoder, Kenya payroll calculator | `/tools/mpesa-fee-calculator`, `/tools/daraja-error-decoder`, `/tools/payroll-calculator`, `/tools` | `View All 7 Free Tools` | Zero-signup working tools demonstrating real Kenyan regulatory math |
| **9** | **Visible Frequently Asked Questions (5–6 Qs)** | Answer buyer objections & make `FAQPage` schema policy-compliant | Commercial buyers comparing agencies | Concise visible Q&A matching real pricing & scope (cost ranges aligned with `/pricing`, timelines, IP ownership, M-Pesa/eTIMS support, Nairobi consultations, how to start). | Software development cost Kenya, M-Pesa integration | `/pricing`, `/pricing/website`, `/locations/nairobi`, `/get-a-quote` | Link to `/get-a-quote` inside final answer | Transparent, contradiction-free answers |
| **10** | **Project Brief & Direct Contact Band** | High-converting on-page lead capture | Ready-to-enquire buyers | Clean 5-field brief form + Mutual NDA checkbox + **explicit Privacy Policy link** + WhatsApp Nairobi desk + Phone `+254 707 615 535` + Email `hello@bitworkske.com` + link to 4-step Quote Estimator. | Contact software developers Nairobi | `/privacy`, `/get-a-quote`, `/book-a-call`, WhatsApp, `tel:` | `Send Project Brief` | 1-business-day response SLA, Mutual NDA |
| **11** | **Footer** | Balanced site-wide links & verified local NAP | All visitors & crawlers | Unified `BUSINESS_INFO` NAP (`Westlands, Nairobi, Kenya` — pending office confirmation), cleaned LinkedIn URL (no `?viewAsMember=true`), prominent links to `/services/website-development-kenya`, `/services/custom-software-development`, `/locations/nairobi`, and curated `/website-design` hub link (pruning or tidying the 15-link trade strip). | Sitewide taxonomy | All core Kenya hubs & legal pages | Newsletter + Floating WhatsApp | Accurate NAP & legal links |
