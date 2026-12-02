# 10 — Target Information Architecture & URL Scheme

**Summary:** To serve three distinct buyer segments (**Kenya & East Africa SMEs**, **US & UK Enterprise / Squad Buyers**, and **NGOs & M&E Programs**) without cannibalization or scaled-content bloat, `bitworkske.com` must shrink from **2,489 indexed/sitemap URLs** down to **~320–360 high-intent, blueprint-compliant pages** organized into clean regional and functional hubs, with zero IP-forced `307` redirects and strict separation between East African offers (`/`, `/services/*`, `/offers/*`, `/solutions/*`, `/ngo/*`) and USD/GBP squad hiring (`/us/*`, `/uk/*`).

---

## 1. Core Architectural Principles

1. **Root (`/`) = Kenya & East Africa Flagship:** Serves Nairobi & East African SMEs and NGOs (M-Pesa Daraja, eTIMS, SACCO/clinic/school/property systems, M&E platforms) in KES & USD. No forced 307 redirects or `ClientGeoRouter` hijacking.
2. **Regional Subfolders (`/us/` and `/uk/`) = Dedicated Squads & Enterprise Engineering Only:** Strictly USD/GBP buyers hiring dedicated squads, staff augmentation, or startup MVPs with EST/PST or GMT/BST overlap. **Zero Kenya/M-Pesa/SACCO/Chama/Nairobi URLs inside `/us/` or `/uk/`.**
3. **NGO & M&E Hub (`/ngo` + `/solutions/ngo-*` + `/offers/me-*`):** A dedicated vertical pillar linking from primary navigation (`Solutions → NGOs & M&E`) with procurement readiness (`/ngo/capability-statement`, `/ngo/procurement-and-registration`), synthetic-data demos, and phased grant pricing.
4. **Canonical Single-Path Rule:** Never serve the same page at both `/{slug}` and `/services/{slug}`, or both `/us/{slug}` and `/us/services/{slug}`. One canonical URL per intent.

---

## 2. Target URL Taxonomy

| Section / Prefix | Audience | Purpose | Target Count (Full Roadmap) |
| --- | --- | --- | --- |
| `/` | Kenya & EA SMEs + NGOs | Regional flagship homepage with clear path to Fixed-Price Offers, US/UK Squads, and NGO M&E | 1 |
| `/us`, `/uk` | US & UK Enterprises | Dedicated US (`en-US`) & UK (`en-GB`) landing pages with USD/GBP rates & booking | 2 |
| `/services/*` | Kenya & EA SMEs | Core engineering & integration service lines (Cluster A: 20 pages) | 20 |
| `/offers/*` | Kenya SMEs & NGOs | Fixed-price, fixed-timeline productized sprints (Cluster B: 25 + NGO: 8) | 33 |
| `/pricing`, `/pricing/*` | All 3 Segments | Transparent KES, USD & GBP pricing hubs (Cluster C: 23 + NGO: 4) | 27 |
| `/solutions/*` | Kenya SMEs & NGOs | Vertical industry & NGO M&E system pages (Cluster D: 25 + NGO: 12) | 37 |
| `/website-design/*` | Kenya SMEs | Local business vertical website packages (15 existing KE pages upgraded) | 16 |
| `/us/hire-*`, `/us/*`, `/uk/*` | US & UK Enterprises | USD/GBP developer hiring & outsourcing pages (Cluster H: 28 pages) | 28 |
| `/ngo`, `/ngo/*` | NGOs & Donors | NGO hub, capability statement, procurement & registration pack | 3 |
| `/case-studies/*` (or `/portfolio/*`) | All 3 Segments | Real verified client case studies only (4 existing + up to 8 SME + 3 NGO) | 15 |
| `/tools/*` | Developers, Finance, M&E | Lead-capturing interactive calculators & decoders (3 existing + 22 + 5 NGO) | 30 |
| `/compare/*` | All 3 Segments | Real vendor & build-vs-buy comparisons only (Cluster E: 20 + NGO: 6) | 26 |
| `/locations/*` | East Africa | City & regional hubs built only with local proof (Cluster I: up to 25) | 25 |
| `/about/*`, `/book-a-call`, `/get-a-quote`, `/free-technical-audit`, `/reviews`, `/clients`, `/partners`, `/careers`, `/resources/*`, `/faq` | All 3 Segments | Trust, leadership E-E-A-T, booking, quoting, legal (`/privacy`, `/terms`, `/cookies`) | 18 |
| `/blog/*` | All 3 Segments | Bottom-funnel experience-led technical & buyer guides (Cluster K: 35 + NGO: 13 + existing) | ~60 |
| `/build/*`, `/errors/*` | Developers | Only deeply upgraded, real-code Daraja/eTIMS/Pesapal playbooks & verified error codes | ~60–100 (curated) |

---

## 3. Target Navigation & Internal Linking Structure

### Primary Top Navigation (Global / Kenya Root `/`)
- **Services** (Mega-menu: Custom Software & Apps, M-Pesa & APIs, KRA eTIMS & Compliance, AI & Automation, Dedicated Squads)
- **Solutions** (Kenya Industries: SACCO/Chama, Clinics, Schools, Real Estate, Retail POS + **NGOs & M&E Systems (`/ngo`)**)
- **Pricing** (`/pricing` + Fixed-Price Offers `/offers/mpesa-stk-push-14-days` + `/pricing/hire-developers-usd`)
- **Tools** (`/tools` — M-Pesa Fee Calculator, Payroll Calculator, Daraja Error Decoder, Cost Estimator, NGO Sample Size Calculator)
- **Case Studies** (`/portfolio` — Penta-O SACCO, HaoSwipe, MediConsult, AgriTech Analytics)
- **Blog / Resources** (`/blog`, `/resources`)
- **Region Switcher:** `KE / EA` | `US ($)` (`/us`) | `UK (£)` (`/uk`)
- **Primary Header CTAs:** `Get a Quote` (`/get-a-quote`) + `Book a Call` (`/book-a-call`)

### Regional Top Navigation (`/us` and `/uk`)
- **Hire Developers** (React, Next.js, Node, Laravel, Python, Flutter, AI/LLM, DevOps)
- **Dedicated Squads** (`/us/hire-dedicated-development-team` / `/uk/hire-developers-gmt-overlap`)
- **Pricing (USD/GBP)** (`/pricing/hire-developers-usd`)
- **Case Studies** (`/portfolio`) — **links to `/portfolio` and `/contact` (fixing current 404 `/us/portfolio` and `/us/contact`)**
- **Book a Call** (`/book-a-call`)

### Hub-and-Spoke Internal Link Rule
Every commercial page must contain **3 mandatory contextual link directions** (no orphan pages):
1. **Up** to its category hub (`/services`, `/offers`, `/solutions`, `/ngo`, or `/us`).
2. **Across** to 2–3 sibling offers/comparisons/pricing pages in the same buyer segment.
3. **Down** to a real verified case study (`/portfolio/pentao-sacco`, `/portfolio/haoswipe-real-estate`, etc.) and a free tool (`/tools/*`).
