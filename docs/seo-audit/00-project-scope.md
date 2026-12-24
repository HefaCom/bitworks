# 00 — Project Scope, Objectives, Exclusions & Assumptions

**Audit Phase:** Phase 1 — Kenya / Root Domain, Homepage & Primary Commercial Landing Pages  
**Target Website:** `https://www.bitworkske.com/`  
**Repository Audited:** `/Users/koko/Desktop/bitworks` (local `HEAD` commit `b739186`; `origin/main` at `d929a74`)  
**Audit Date:** 2026-12-25  
**Execution Mode:** Documentation-first audit and implementation planning only. **No production website files, redirects, prices, or live content were modified during this audit.**

---

## 1. Commercial Objective

The objective of this Phase 1 SEO audit is **qualified organic customer acquisition and lead conversion in Kenya (primary) and Uganda / East Africa (secondary)**—not vanity traffic growth or keyword stuffing.

Specifically, the audit establishes a clear, non-cannibalizing search and conversion hierarchy across BitWorks' core commercial entry points:

| Role | Target URL | Commercial Purpose |
| --- | --- | --- |
| **Brand & Capability Hub** | `https://www.bitworkske.com/` | Explain who BitWorks is, its Nairobi engineering identity, primary service lines (custom software, web & mobile apps, M-Pesa/eTIMS integrations, NGO M&E, AI/data), verifiable proof, and routes into scoping or specialist pages. |
| **Website Buyers Landing Page** | `https://www.bitworkske.com/services/website-development-kenya` | Capture Kenyan businesses looking to design, build, or redesign corporate, service, booking, or e-commerce websites and convert them into quote/WhatsApp enquiries. |
| **Custom Systems Landing Page** | `https://www.bitworkske.com/services/custom-software-development` | Capture SMEs, SACCOs, and enterprises needing bespoke operational software (ERPs, core ledgers, portals, web/mobile apps, APIs, modernization)—clearly distinct from brochure websites and from the homepage. |
| **Local Authority Hub** | `https://www.bitworkske.com/locations/nairobi` | Establish authentic Westlands/Nairobi local presence, consultation accessibility, local payment/regulatory fluency (Daraja, eTIMS, ODPC), and Nairobi-specific buyer proof. |
| **Specialist & Secondary Pages** | 8 scoped root/vertical pages + specialist clusters | Retain and protect existing search and AI-search visibility while resolving cannibalization and broken template headings. |

---

## 2. Scoped Pages

### 2.1 Primary Pages (Full Technical, On-Page, Content, Local, Linking & CRO Audit)
1. **Homepage:** `https://www.bitworkske.com/`
2. **Main Kenyan Website-Development Page:** `https://www.bitworkske.com/services/website-development-kenya`
3. **Main Custom Software Development Page:** `https://www.bitworkske.com/services/custom-software-development`
4. **Nairobi Location Page:** `https://www.bitworkske.com/locations/nairobi`

### 2.2 Secondary Root Pages (Intent, Overlap & Cannibalization Inspection)
Inspected to establish keyword ownership, preserve existing search/AI visibility, and prevent unintended regressions during Phase 1 edits (not rewritten in Phase 1):
1. `/hire-fintech-developers`
2. `/hire-financial-software-development-company`
3. `/multi-vendor-ecommerce-platform-developer-nairobi`
4. `/cost/sacco-core-banking-software-cost-sme`
5. `/solutions/sacco-software-kenya`
6. `/quarry-ballast-truck-weighbridge-ticketing-software-kenya`
7. `/power-bi-development-company`
8. `/automation-integration` *(currently issues HTTP 308 permanent redirect to `/services/automation-integration`)*

### 2.3 Additional Competing URLs Discovered During Audit (Flagged for Cannibalization Control)
Repository and live-site inspection surfaced several overlapping live `HTTP 200` Kenyan/root URLs that directly compete with the 4 primary pages and must be accounted for in the keyword ownership matrix ([09-internal-linking-and-cannibalization.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/09-internal-linking-and-cannibalization.md)):
- `/services/custom-software-development-kenya` (directly competes with `/services/custom-software-development` with conflicting pricing)
- Root service duplicates served via `app/[slug]/page.tsx` with `HTTP 200` (`/website-development-kenya`, `/custom-software-development`, `/custom-software-development-kenya`)
- Programmatic city-service combinations (`/website-development-kenya/nairobi`, `/custom-software-development/nairobi`, `/web-applications/nairobi`)
- Legacy SEO landing pages (`/professional-web-developers-in-kenya`, `/professional-web-developers-in-nairobi`)
- Duplicate case-study structures (`/portfolio/*` vs `/case-studies/*`)
- Pricing subpages (`/pricing/website`, `/pricing/ecommerce-website`, `/pricing/mobile-app`)

---

## 3. Explicit Exclusions (Out of Scope for Phase 1)

- **No rewriting, restructuring, or content optimization** of `/us/*`, `/uk/*`, international regional landing pages, or unrelated global developer-hiring pages.
- **Exception:** International duplicate-content, sitemap bloat, `hreflang`, or canonical defects are **documented where they directly impact Kenyan root crawl budget, index quality, or regional signal clarity** (e.g., 746 URLs in `sitemap/us-uk.xml` vs 158 unique Kenya/core URLs, and cross-region `hreflang` verification on `/`, `/us`, `/uk`).
- **No new country or neighbourhood doorway variations** (e.g., no Westlands/Kilimani/Karen/Kiambu thin location pages).
- **No automated mass deletion, blind redirects, or unapproved pricing changes.**

---

## 4. Methodology, Verified Evidence vs. Missing Data

### 4.1 Empirically Verified Sources (2026-12-25)
1. **Repository Source Code Inspection:** Configuration (`next.config.ts`, `vite.config.ts`, `cloudflare.config.ts`, `middleware.ts`, `package.json`), root layout (`app/layout.tsx`), metadata builders (`lib/seo.ts`, `lib/og-images.ts`), business/stats singletons (`lib/business-info.ts`, `lib/company-stats.ts`), sitemaps & robots (`app/robots.ts`, `app/sitemap-index.xml/route.ts`, `app/sitemap/[segment]/route.ts`, `lib/sitemap-segments.ts`, `lib/sitemap-html.ts`), navigation & footer (`app/components/nav/StudioNavShell.tsx`, `app/components/nav/navConfig.ts`, `app/components/Footer.tsx`), primary & secondary page templates and datasets, conversion forms & APIs, and `public/llms.txt` / `public/llms-full.txt`.
2. **Live Production Inspection (`https://www.bitworkske.com/`):** Direct `curl` requests (Googlebot & desktop browser UAs) testing HTTP/HTTPS/www/trailing-slash/legacy redirects, response headers, `robots.txt`, all 8 sub-sitemaps (2,637 URLs), rendered HTML `<head>` vs `<body>`, heading hierarchy, JSON-LD blocks, `<nav>` and `<main>` markup, image asset availability, and 3-run median TTFB / payload metrics.
3. **Supplied Generative AI Performance Data:** 12 query rows and 5 page rows from Google Search Console's Generative AI performance context provided in the audit brief.
4. **Prior Historical Lab Baseline (2026-12-02):** Chrome DevTools lab Lighthouse/LCP measurements recorded in [docs/audit/08-performance-report.md](file:///Users/koko/Desktop/bitworks/docs/audit/08-performance-report.md) (explicitly tagged as historical lab baseline from commit `ac10bf6`, prior to the `vinext`/Cloudflare Workers migration).
5. **External Web Verification:** Public search checks for `site:bitworkske.com`, `site:clutch.co`, `site:goodfirms.co`, local M-Pesa integration search visibility, and real Kenyan competitors in Nairobi.

### 4.2 Unavailable / Missing Data Sources (Explicitly Documented, Never Fabricated)
| Data Source | Status | Impact & Handling in This Audit |
| --- | --- | --- |
| **Conventional Google Search Console (`Search results → Performance`)** | Not provided / no authenticated export in repo | Organic clicks, conventional impressions, CTR, average positions, country/device splits, and index coverage error counts are marked **Unverified — Requires GSC Export**. Generative AI figures are never mixed with conventional organic search data. |
| **Google Analytics 4 (GA4) Property Data** | **Not deployed in live production** (`NEXT_PUBLIC_GA4_ID` unset; zero `gtag` scripts in live HTML) | Baseline organic leads, WhatsApp clicks, tel clicks, form conversion rates, and bounce/engagement metrics are **Unverified / Zero Telemetry**. |
| **Google Business Profile (GBP) Insights** | No authenticated access | GBP verification status, primary/secondary categories, address/SAB setup, review count, and call/direction actions are **Unverified — Owner Audit Required** (plus `NEXT_PUBLIC_GBP_URL` is unset). |
| **External Keyword Research Tools (Ahrefs / Semrush / Keyword Planner)** | Unavailable | Monthly search volumes, keyword difficulty (KD), and third-party Domain Rating / backlink counts are explicitly marked **Unverified** rather than guessed. |
| **Live CrUX Field Data & Fresh PSI API Run** | CrUX previously reported `n/a` (low origin volume); anonymous PSI API returned HTTP `429` daily quota exceeded; Chrome remote debugging port not active | Live TTFB, payload, and rendering blockers were measured directly on 2026-12-25; fresh Lighthouse/CWV lab runs and CrUX checks are documented as required validation steps before/after implementation. |

---

## 5. Key Working Assumptions & Owner Confirmation Gates

Before any Phase 2 implementation begins, business-owner confirmation is required on the items catalogued in [14-evidence-and-open-questions.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/14-evidence-and-open-questions.md), including:
1. Exact registered legal entity name on BRS / CR12 (`BitWorks Digital Agency` vs `BitWorks Software Limited`).
2. Whether Westlands, Nairobi is a customer-facing physical office (with verifiable street address) or a service-area operating base.
3. Written client authorization and evidence for all case study metrics, project URLs, and portfolio items (especially separating real shipped builds from demonstration/placeholder items).
4. Approval of unified KES pricing ranges across homepage, `/services/website-development-kenya`, `/services/custom-software-development`, `/services/custom-software-development-kenya`, and `/pricing/*`.
5. Confirmation of active GA4 Measurement ID, Google Business Profile URL, and booking calendar link (`NEXT_PUBLIC_CAL_LINK`).
