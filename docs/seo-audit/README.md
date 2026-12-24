# BitWorks — Phase 1 Master SEO Audit Documentation Hub

**Business:** BitWorks (`https://www.bitworkske.com/`)  
**Market Scope:** Phase 1 — Kenya / Root Domain, Homepage & Primary Commercial Landing Pages (`Westlands, Nairobi, Kenya`; secondary: Uganda & East Africa; `/us/*` and `/uk/*` explicitly excluded from Phase 1 rewrites)  
**Audit Date:** 2026-12-25 | **Repository Baseline:** Local `HEAD` `b739186` (`Next.js 15.5.7` + `vinext 1.4.9` on Cloudflare Workers)  
**Current Status:** **Phase 1 Audit Complete & Phase 2 Implementation Applied Locally (Owner Approved on 2026-12-25).** Confirmed registered entity **`BitWorks Tech`**, GBP ID **`6463541695884771647`**, and public Cal.com booking calendars (`/bitworkske/15min` & `/bitworkske/30min`) are integrated across the site. See [12-prioritized-action-plan.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/12-prioritized-action-plan.md) for the full implementation status ledger and post-deploy ops checklist.

---

## Deliverable A — Executive SEO Assessment

### 1. Page-by-Page Scorecard Summary (0–100)

| Primary Page | Overall Score | Intent (15) | Tech (15) | On-Page (15) | Content (15) | Links (10) | Local (10) | Trust (10) | UX/CRO (10) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Homepage** (`/`) | **57 / 100** | 8 | 8 | 7 | 10 | 4 | 6 | 6 | 8 |
| **Website Development Kenya** (`/services/website-development-kenya`) | **43 / 100** | 7 | 7 | 4 | 6 | 2 | 7 | 3 | 7 |
| **Custom Software Development** (`/services/custom-software-development`) | **46 / 100** | 10 | 7 | 6 | 7 | 5 | 6 | 2 | 3 |
| **Nairobi Location Hub** (`/locations/nairobi`) | **49 / 100** | 10 | 10 | 8 | 4 | 2 | 6 | 5 | 4 |

### 2. Current SEO Strengths
- **Fast Edge Infrastructure & Synchronous Metadata:** Migrating to `vinext` on Cloudflare Workers delivers fast edge-cached TTFBs (**78–129 ms** across all 4 primary pages), clean `htmlLimitedBots: /.*/` `<head>` metadata emission, clean `308` trailing-slash normalization, and working `410`/`301` foreign/satellite city cleanup in `middleware.ts`.
- **Validated Generative AI Search Traction:** BitWorks already records **396** Generative AI impressions on `/hire-fintech-developers`, **335** on `/services/custom-software-development`, **111** on `e-commerce developers Nairobi`, **238** on `custom`/`bespoke software` queries, and **live Google grounding citations** on M-Pesa Daraja integration pricing—proving BitWorks' real Kenyan domain authority works when content is specific and candid.
- **High-Utility Kenyan Proof Assets:** 7 live free calculators (`/tools/*`, including M-Pesa Fee Calculator, Daraja Error Decoder, 2026 PAYE Payroll, eTIMS VAT) and clean honesty on newer templates (`/reviews`, `/about/security-and-compliance`, `/pricing/*`, `CompanyMarquee`).

### 3. Main Weaknesses & Commercial Risks
- **Severe Internal Link Starvation & Crawlability Leaks:** Desktop mega-menu links are unmounted in SSR HTML (crawlers see only **5 `<a>` links** in `<nav>` on `/`); homepage `#services` hides 7 of 8 services behind client tabs; `/services/website-development-kenya` has **0 links** from Homepage, Header, Footer, and Nairobi; `/locations/nairobi` has **0 hardcoded inbound links** codebase-wide; and all top AI-visibility secondary pages (`/hire-fintech-developers`, `/multi-vendor-ecommerce-platform-developer-nairobi`, `/quarry-ballast-truck-weighbridge-ticketing-software-kenya`, `/power-bi-development-company`) are internal orphans!
- **Severe On-Page & Credibility Defects on `/services/*`:** While the homepage stripped fake ISO/SOC2 seals, `ServicePageClient.tsx` STILL serves **8 fake self-drawn SVG award badges** (`Clutch 5.0`, `GoodFirms`, `Clutch Top 100`, `Daraja Gold Partner`, `AWS & GCP DevOps Certified` — zero Clutch/GoodFirms profiles exist!), **4 fake Clutch 5.0 quotes**, an **empty `TESTIMONIALS` section**, broken copy (**`"KE · US · UK businesses transformed"`**, **`"100% IP projects delivered"`**), mismatched project screenshots, and **8+ verbatim keyword-stuffed insertions** of `"website development kenya: fast & m-pesa ready"`.
- **Multi-URL Cannibalization & 5× Pricing Contradictions:** `/services/custom-software-development` (335 AI impr; outdated `KSh 150k` *"5-page website"* pricing!) competes directly with `/services/custom-software-development-kenya` (`KES 850k–6.5M+`) in the same Header mega-menu and sitemap. Root duplicate service URLs (`/website-development-kenya`, `/custom-software-development`) serve `HTTP 200` instead of `301`, and `/website-development-kenya/nairobi` renders self-canonical `HTTP 200`. Meanwhile, 94.0% of the sitemap (2,476 of 2,634 URLs) is programmatic or US/UK clones.
- **Case-Study Contradictions:** `/portfolio/pentao-sacco` (`Firebase / KSh 250k`) contradicts `/case-studies/penta-o-sacco-core-banking` (`PostgreSQL + Daraja / KES 1.8M–4.5M`), and MediConsult claims `+200% bookings` on `/` while labeled `"Synthetic Demo View"` on `/case-studies/mediconsult-clinic-booking`.

### 4. Most Urgent Technical & Conversion Barriers (Fix First — P0)
1. **Plaintext HTTP `200` on `http://www.bitworkske.com/`** (no HTTPS redirect; missing HSTS header).
2. **Zero GA4 Telemetry Live in Production** (`NEXT_PUBLIC_GA4_ID` unset — completely blind on organic leads, WhatsApp clicks, calls, and quote estimator completions).
3. **Broken & Policy-Violating JSON-LD:** Duplicate `Organization` schema with **404 `/images/logo.png`** & **`/logo.png`**, invalid `?viewAsMember=true` LinkedIn URL, invisible homepage `FAQPage` schema, legal entity drift (`BitWorks Digital Agency` vs `BitWorks Software Limited`), and missing `WebSite` schema.
4. **Nested `<main>` Landmarks (`<main> cnt: 2`)**, LCP-blocking `<motion.h1 initial={{ opacity: 0 }}>` on `/services/*`, hidden SSR FAQ answers, `Book a Call` misrouted to `/contact`, `#E5A83B` white-text contrast failure (`2.10:1`), and Cloudflare Managed `robots.txt` contradicting `app/robots.ts`.

### 5. Highest-Value Commercial & Local Search Opportunities
1. **Reposition `/` for `Software Development Company in Kenya`** with an SSR-visible 6-service grid directly feeding Kenyan website, custom software, mobile, M-Pesa/eTIMS, AI/BI, and NGO M&E buyers.
2. **Rebuild `/services/website-development-kenya`** into a natural, high-converting commercial landing page with Next.js vs WordPress vs Shopify guidance, M-Pesa/WhatsApp funnels, confirmed KES pricing, and real site links.
3. **Protect & Upgrade `/services/custom-software-development`** (335 AI impr) by consolidating Kenyan custom-system depth, clarifying *Website vs. Web App vs. Custom Business System*, and retiring conflicting boilerplate/pricing.
4. **Build Out `/locations/nairobi`** from ~170 words into a full Westlands/Nairobi local hub paired with verified Google Business Profile configuration, Nairobi case proof, and 1-tap Call/WhatsApp/Consultation CTAs.
5. **Rescue Orphan High-Visibility Secondary Pages** (`/hire-fintech-developers`, `/multi-vendor-ecommerce-platform-developer-nairobi`, `/solutions/sacco-software-kenya`, `/quarry-ballast-truck-weighbridge-ticketing-software-kenya`, `/power-bi-development-company`) via contextual internal links and Phase 2 H1 template fixes.

---

## Audit Documentation Index & Navigation

| Document | Scope & Deliverables Covered |
| --- | --- |
| [00-project-scope.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/00-project-scope.md) | Audit objectives, scoped primary & secondary pages, explicit exclusions (`/us/*`, `/uk/*`), verified vs. missing data transparency, owner confirmation gates. |
| [01-current-site-architecture.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/01-current-site-architecture.md) | Next.js 15 / `vinext` / Cloudflare Workers architecture, route templates, metadata/schema/sitemap/nav subsystems, and **source vs. live production diff**. |
| [02-search-performance-baseline.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/02-search-performance-baseline.md) | Supplied GSC Generative AI baseline (12 queries + 5 pages classified by intent, geo, buyer type, readiness & target URL) + conventional GSC extraction protocol. |
| [03-keyword-and-intent-map.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/03-keyword-and-intent-map.md) | Non-cannibalizing Kenyan keyword clusters (K-01 to K-12), real Nairobi competitor & gap analysis, and AI Search / GEO visibility audit. |
| [04-technical-seo-audit.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/04-technical-seo-audit.md) | Crawlability, HTTP/HTTPS/redirects, all 8 sitemaps (2,637 URLs), `robots.txt` conflict, CWV/TTFB (field vs. lab separated), HTML semantics, corrected JSON-LD, and **Deliverable H: Technical SEO Issue Register**. |
| [05-homepage-audit.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/05-homepage-audit.md) | Priority Zero Homepage audit: 7-theme positioning evaluation, 3 Title + 3 Meta Description options, hero 5-second test, full section-by-section audit, trust verification, Scorecard (`57/100`), Deliverable B, and **Deliverable E: Homepage Content Blueprint**. |
| [06-kenya-landing-pages-audit.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/06-kenya-landing-pages-audit.md) | Full audits, Scorecards (`43/100` & `46/100`), Deliverable B summaries, pricing contradiction matrix, **Deliverable F (`/services/website-development-kenya` Blueprint)**, and **Deliverable G (`/services/custom-software-development` Blueprint)**. |
| [07-local-seo-and-entity-audit.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/07-local-seo-and-entity-audit.md) | Nairobi & Kenya local SEO audit: NAP/entity consistency, Westlands office gate, Google Business Profile audit checklist, corrected local JSON-LD, `/locations/nairobi` Scorecard (`49/100`), Deliverable B & expansion blueprint. |
| [08-content-and-e-e-a-t-audit.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/08-content-and-e-e-a-t-audit.md) | E-E-A-T audit, author/team identity, flagship case-study audit (Penta-O, HaoSwipe, MediConsult, AgriTech + 12 placeholder items), boilerplate & originality findings. |
| [09-internal-linking-and-cannibalization.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/09-internal-linking-and-cannibalization.md) | **Deliverable D: Master Keyword Ownership & Cannibalization Matrix**, orphan page data, footer 15-trade-links audit, SSR nav fix, and granular internal-linking table. |
| [10-conversion-and-user-experience-audit.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/10-conversion-and-user-experience-audit.md) | CRO & form UX audit across all conversion funnels, page-by-page CTA matrix, mobile overlap/contrast defects, and complete **GA4 Conversion Tracking Event Taxonomy**. |
| [11-recommended-content-and-metadata.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/11-recommended-content-and-metadata.md) | **Deliverable C: Proposed Metadata** (Titles, Descriptions, H1/H2s, Canonicals, Alt-text, Schema) and **Deliverable J: Complete Revised Replacement Copy** for all 4 primary pages. |
| [12-prioritized-action-plan.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/12-prioritized-action-plan.md) | **Deliverable I: Prioritized Implementation Roadmap** (`P0` Critical, `P1` High Impact, `P2` Medium Impact, `P3` Long-Term) with evidence, risk, effort, dependencies & validation steps. |
| [13-measurement-and-reporting.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/13-measurement-and-reporting.md) | Verified pre-implementation baseline register, separated KPI framework (Conventional vs. AI vs. Local vs. CRO), setup checklist, and review cadence (Day 0 to 90 days). |
| [14-evidence-and-open-questions.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/14-evidence-and-open-questions.md) | Complete register of 15 unverified/contradictory claims (`Q-01`–`Q-15`), missing data inputs, and strict owner confirmation gates required before Phase 2 edits. |

---

## Post-Implementation Operational Checklist

All code-level P0, P1, and P2-1 through P2-4 recommendations have been implemented locally and synchronized with this documentation set. Complete the remaining external configuration items upon deployment:
1. Set `NEXT_PUBLIC_GA4_ID` (and optional `NEXT_PUBLIC_GBP_URL` / `NEXT_PUBLIC_OFFICE_STREET`) in Cloudflare Workers production environment variables.
2. Enable **Always Use HTTPS** and disable/reconcile Cloudflare **Managed `robots.txt` / AI Crawl Control** in the Cloudflare Dashboard so `robots.txt` serves `app/robots.ts` cleanly.
3. Deploy to production, run `curl` / Rich Results Test / Lighthouse checks on `/`, `/services/website-development-kenya`, `/services/custom-software-development`, and `/locations/nairobi`, and export 3-month + 12-month conventional GSC reports before scoping Phase 2 (`P2-5`).
