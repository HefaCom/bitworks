# 02 — Search Performance Baseline (GSC & AI Search Evidence)

**Audit Date:** 2026-12-25  
**Reporting Scope:** Supplied 3-month Google Search Console **Generative AI Performance** evidence + explicit documentation of missing conventional Search Console metrics.

> [!IMPORTANT]
> **Strict Data Separation Rule:** The impression figures below originate exclusively from Google Search Console's **Generative AI performance context** (AI Overviews / AI Mode / generative search features). They are **not** conventional Google Search organic impressions, do not represent monthly search volume, and must never be blended with standard Web Search metrics.

---

## 1. Supplied Generative AI Performance Baseline

### 1.1 Reported Query Opportunities (Generative AI Context)

Every supplied query is classified below by search intent, geographic relevance, service alignment, likely buyer profile, purchase readiness, current target URL, and whether a dedicated URL is justified.

| # | Query | Gen AI Impr. | Conventional GSC (Clicks / Impr / CTR / Pos) | Search Intent | Geo Relevance | Service Relevance | Likely Customer Type | Purchase Readiness | Existing Target URL(s) | Dedicated Page Justified? |
| --- | --- | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `hire fintech software developers` | **409** | *Unverified (GSC export missing)* | Transactional / Commercial | Global / Regional (US, UK, KE fintechs) | High (FinTech & Daraja engineering) | FinTech CTO, VP Engineering, Founder | High (Active hiring/scoping) | `/hire-fintech-developers` (also `/us/hire-fintech-developers`) | **Yes** — Retain & upgrade `/hire-fintech-developers`; differentiate from financial software company page |
| 2 | `hire financial software developers` | **199** | *Unverified* | Transactional / Commercial | Global / Regional | High (FinTech, SACCO, core ledgers) | FinTech / Microfinance / Banking tech lead | High | `/hire-financial-software-development-company` & `/hire-fintech-developers` | **Cannibalization risk** — Merge/differentiate carefully (see Doc `09`); do not clone identical copy |
| 3 | `e-commerce developers Nairobi` | **111** | *Unverified* | Transactional (Local) | **Primary — Nairobi, Kenya** | High (E-commerce, M-Pesa checkout, marketplaces) | Kenyan retail founder, D2C brand, SME owner | High | `/multi-vendor-ecommerce-platform-developer-nairobi` & `/services/ecommerce-platforms` & `/services/website-development-kenya` | **Yes** — Distinct split: general store builds → `/services/ecommerce-platforms` (or web dev Kenya); marketplaces → `/multi-vendor-ecommerce-platform-developer-nairobi` |
| 4 | `custom software development` | **73** | *Unverified* | Commercial Investigation | Broad (Kenya + Global) | **Core Primary Service** | SME director, operations lead, startup founder, NGO IT lead | Medium–High | `/services/custom-software-development` *(competes with `/services/custom-software-development-kenya` & `/`)* | **Yes** — Primary owned by `/services/custom-software-development` |
| 5 | `hire offshore data engineering team` | **72** | *Unverified* | Transactional | International (US/UK/EU buyers) | High (Data pipelines, BI, ETL) | International CTO, Head of Data | High | `/us/hire-data-engineers` / root data hire pages *(Phase 1 excluded from rewrite)* | **Yes (Outside Phase 1)** — Belongs to `/us/` & `/uk/` squad cluster |
| 6 | `bespoke software development companies` | **59** | *Unverified* | Commercial Investigation | Broad / UK & Kenya ("bespoke" common in KE & UK) | **Core Primary Service** | Corporate IT buyer, SME MD, procurement lead | Medium–High | `/services/custom-software-development` & `/` | **No separate page** — Target cleanly on `/services/custom-software-development` |
| 7 | `bespoke software company` | **54** | *Unverified* | Commercial Investigation | Broad / KE & UK | **Core Primary Service** | Business owner / COO comparing agencies | Medium–High | `/services/custom-software-development` & `/` | **No separate page** — Cluster under `/services/custom-software-development` (with brand support on `/`) |
| 8 | `bespoke software development company` | **52** | *Unverified* | Commercial Investigation | Broad / KE & UK | **Core Primary Service** | Operations director / startup founder | Medium–High | `/services/custom-software-development` | **No separate page** — Cluster under `/services/custom-software-development` |
| 9 | `sacco core banking system` | **27** | *Unverified* | Commercial Investigation | **Primary — Kenya / East Africa** | **Core Niche Differentiator** (Penta-O SACCO proof) | SACCO CEO, Board ICT Committee, Credit Manager | High | `/solutions/sacco-software-kenya`, `/cost/sacco-core-banking-software-cost-sme`, `/case-studies/penta-o-sacco-core-banking` | **Yes (Already exists)** — Commercial owner: `/solutions/sacco-software-kenya`; cost research: `/cost/sacco-core-banking-software-cost-sme` |
| 10 | `SACCO software` | **19** | *Unverified* | Commercial Investigation | **Primary — Kenya / East Africa** | **Core Niche Differentiator** | SACCO management / Chama upgrading to SACCO | Medium–High | `/solutions/sacco-software-kenya` | **Yes (Already exists)** — Owned by `/solutions/sacco-software-kenya` |
| 11 | `quarry weighbridge software` | **19** | *Unverified* | Transactional (Niche Vertical) | **Primary — Kenya / East Africa** | Moderate–High (Custom industrial POS/ticketing + M-Pesa) | Quarry operator, aggregates/construction supplier | High (Very high specificity) | `/quarry-ballast-truck-weighbridge-ticketing-software-kenya` | **Yes (Already exists)** — Retain & fix broken `"HIRE ... DEVELOPERS"` H1 template in Phase 2 |
| 12 | `business intelligence dashboard development` | **17** | *Unverified* | Commercial Investigation | Broad / Kenya + Global | High (BI dashboards, Power BI, analytics) | Finance director, operations head, NGO M&E manager | Medium–High | `/power-bi-development-company` & `/services/data-analytics-ai` | **Yes (Differentiated)** — Power BI specific → `/power-bi-development-company`; broader BI/data/AI → `/services/data-analytics-ai` |

### 1.2 Reported Page Visibility (Generative AI Context)

| Page URL | Gen AI Impr. | Phase 1 Scope | Strategic Interpretation |
| --- | ---: | --- | --- |
| `/hire-fintech-developers` | **396** | Secondary (Protect & inspect) | Strongest AI visibility URL on root domain, yet currently has **0 hardcoded internal links** in `app/`/`lib/` and ships unverified `Top 1%` / `99.2%` / `60+` stats and a 404 `/logo.png` JSON-LD bug. |
| `/services/custom-software-development` | **335** | **Primary (Full Phase 1 audit)** | Strong commercial proof that Google's AI systems already recognize this URL as BitWorks' core custom software authority—making it vital **not** to replace or cannibalize it with `/services/custom-software-development-kenya`. |
| `/us/seo-marketing` | **227** | Out of scope (US regional) | Flagged only to keep `/us/*` isolated from Kenyan root SEO changes. |
| `/us/hire-financial-software-development-company` | **168** | Out of scope (US regional) | Demonstrates cross-region overlap risk with root `/hire-financial-software-development-company` (missing reciprocal `hreflang` between root and `/us/`). |
| `/uk/industries/real-estate-property-management` | **146** | Out of scope (UK regional) | Demonstrates vertical discovery in UK; do not alter during Phase 1. |

### 1.3 Live Web-Grounding Signal Confirmed During Audit (2026-12-25)
During competitive search verification for `"M-Pesa integration services Kenya" OR "M-Pesa Daraja API integration Kenya" companies pricing`, Google's grounding engine **already cited `bitworkske.com`** directly for concrete KES Daraja integration pricing tiers (`KES 35,000–65,000` unblock, `KES 160,000–450,000` C2B/B2C, `KES 0` Safaricom license fee, `2.5%–3.5%` aggregator commission comparison). This confirms that **clear, transparent, Kenya-specific pricing and technical tradeoff tables** directly win AI search citations.

---

## 2. Strategic Insights From Existing Evidence

1. **Custom & Bespoke Software Demand Is Already Validated:** Combining `custom software development` (73) + `bespoke software development companies` (59) + `bespoke software company` (54) + `bespoke software development company` (52) = **238 Generative AI impressions**, directly reinforcing `/services/custom-software-development`'s **335 page impressions**. This page is a high-value commercial asset currently undermined by broken copy (`KE · US · UK businesses transformed`), fake award SVGs, and internal cannibalization from `/services/custom-software-development-kenya`.
2. **Kenyan Vertical & Local-Intent Demand Is Real and Underserved Internally:** `e-commerce developers Nairobi` (111), `sacco core banking system` (27), `SACCO software` (19), and `quarry weighbridge software` (19) prove demand for Nairobi/Kenya vertical builds—yet `/multi-vendor-ecommerce-platform-developer-nairobi` and `/quarry-ballast-truck-weighbridge-ticketing-software-kenya` render broken H1s (`HIRE Multi-Vendor E-commerce Platform Developer DEVELOPERS` and `HIRE Quarry Ballast Truck Weighbridge Ticketing DEVELOPERS`) and have **zero inbound internal links**.
3. **FinTech vs. Financial Software Overlap Needs Careful Governance:** `hire fintech software developers` (409) and `hire financial software developers` (199) total **608 impressions** across near-identical clone templates (`/hire-fintech-developers` and `/hire-financial-software-development-company`), plus `/us/hire-financial-software-development-company` (168). Both root URLs must be protected (no blind deletions or merges before reviewing conventional GSC clicks/rankings), while progressively differentiating their intent and removing unverified claims.
4. **Conspicuous Absence of Website Development & Nairobi Location Queries in AI Evidence:** Neither `/` (homepage), `/services/website-development-kenya`, nor `/locations/nairobi` appeared in the top 5 reported AI pages. Live code analysis explains why: `/services/website-development-kenya` has **0 header/footer/homepage links** and extreme H2 keyword stuffing (`OUR EXPERTISE IN WEBSITE DEVELOPMENT KENYA: FAST & M-PESA READY`), while `/locations/nairobi` has **0 hardcoded inbound links** and only **~160–180 unique body words**.

---

## 3. Conventional Google Search Console Audit Protocol (Required Once Export Is Provided)

Because authorized conventional GSC exports (`Search results → Performance`) were not present in the workspace, **no conventional clicks, impressions, CTR, or positions are fabricated here**. Once the business owner exports 3-month (matching the Generative AI window) and 12-month CSVs from GSC (`Queries`, `Pages`, `Countries`, `Devices`, `Search Appearance`), complete the following extraction table before Phase 2 execution:

| Diagnostic Bucket | Filter / Rule to Apply in GSC Export | Action Trigger |
| --- | --- | --- |
| **High-Impression, Low-CTR Wins** | Impressions ≥ 100, CTR < 1.5%, Avg. Position ≤ 15 | Rewrite `<title>` and `<meta description>` for commercial clarity and local differentiation (see Doc `11`). |
| **Page 1–2 Striking-Distance Queries** | Avg. Position `5.0 – 20.0`, Commercial/Transactional intent | Strengthen H1/H2 topical depth, internal links from homepage/nav/blog, and verifiable case proof. |
| **Wrong-Page / Intent Mismatch** | Kenyan commercial query ranking `/us/*`, `/uk/*`, `/blog/*`, or broken `/{slug}` clone | Reinforce canonical target with internal anchors, clear H1/metadata alignment, and `hreflang` cleanup. |
| **Multi-URL Cannibalization** | ≥ 2 URLs sharing ≥ 20% impressions for the same query (check `custom-software-development` vs `custom-software-development-kenya`, and `website-development-kenya` vs `professional-web-developers-*` vs `web-applications`) | Apply resolution rules in [09-internal-linking-and-cannibalization.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/09-internal-linking-and-cannibalization.md). |
| **Kenya & Nairobi Growth Queries** | Country = `Kenya` (KEN), compare last 3 months vs previous 3 months | Prioritize rising Nairobi/Kenya demand for M-Pesa, eTIMS, SACCO, website, and software builds. |
| **Index Coverage & Crawl Health** | GSC `Indexing → Pages` (Crawled — currently not indexed, Duplicate without user-selected canonical, 404/308 spikes) | Validate impact of 1,730 programmatic + 746 US/UK URLs on crawl budget and index quality. |
