# BitWorks Technical Audit, Strategy & Implementation Documentation

**Repository:** `/Users/koko/Desktop/bitworks` | **Live Domain:** `https://www.bitworkske.com`  
**Purpose:** Evidence-backed full technical SEO, conversion, credibility, CWV performance, and NGO & M&E expansion plan designed to reach a modeled **$2,000,000 12-month revenue target** across US/UK dedicated engineering squads, Kenyan/East African SME systems, and NGO/M&E programs.

> [!NOTE]
> **How Agents & Owners Should Use This Folder:** Start with [01-executive-summary.md](file:///Users/koko/Desktop/bitworks/docs/audit/01-executive-summary.md), clear the Owner Sign-Off items listed in [00-assumptions.md](file:///Users/koko/Desktop/bitworks/docs/audit/00-assumptions.md) and [24-ngo-me-procurement-pack.md](file:///Users/koko/Desktop/bitworks/docs/delivery/24-ngo-me-procurement-pack.md), and execute tickets sequentially from [21-backlog.csv](file:///Users/koko/Desktop/bitworks/docs/delivery/21-backlog.csv) following [23-agent-implementation-guide.md](file:///Users/koko/Desktop/bitworks/docs/delivery/23-agent-implementation-guide.md).

---

## 1. Audit Phase (`docs/audit/`)

| Document | Contents & Scope |
| --- | --- |
| [00-assumptions.md](file:///Users/koko/Desktop/bitworks/docs/audit/00-assumptions.md) | Provided vs missing inputs (`gsc`, `analytics`, `leads`), Nairobi crawl conditions, working assumptions, and 8 Owner clarification questions. |
| [01-executive-summary.md](file:///Users/koko/Desktop/bitworks/docs/audit/01-executive-summary.md) | Top 10 evidence-backed findings, 3-segment modeled `$2M` financial impact, and First 30 Days action plan. |
| [02-crawl-inventory.csv](file:///Users/koko/Desktop/bitworks/docs/audit/02-crawl-inventory.csv) | Complete live crawl dataset of **2,859 URLs** (HTTP codes, canonicals, titles, H1s, word counts, inbound/outbound links, schemas, templates). |
| [03-site-structure-and-templates.md](file:///Users/koko/Desktop/bitworks/docs/audit/03-site-structure-and-templates.md) | App Router route map, `middleware.ts`, Cloudflare D1 integration, `sitemap.xml` breakdown, and internal graph topology. |
| [04-technical-seo-findings.md](file:///Users/koko/Desktop/bitworks/docs/audit/04-technical-seo-findings.md) | Prioritized **6 Critical** & **8 High/Medium** SEO defects (`T-01`–`T-14`): 307 geo-redirects, canonical bleed, 404s, scaled content, sitemap drift. |
| [05-content-quality-matrix.csv](file:///Users/koko/Desktop/bitworks/docs/audit/05-content-quality-matrix.csv) | Programmatic template quality metrics (body word counts, pairwise 5-gram Jaccard similarity, unique 5-gram %, verdicts) across **16 templates**. |
| [06-credibility-claims-register.md](file:///Users/koko/Desktop/bitworks/docs/audit/06-credibility-claims-register.md) | Register of **21 tracked credibility risk groups** (`C-01`–`C-21`: unverified ISO/SOC2/GDPR seals, fake logos/videos, 555 phones, stock avatars) + replacement strategy. |
| [07-conversion-funnel-audit.md](file:///Users/koko/Desktop/bitworks/docs/audit/07-conversion-funnel-audit.md) | End-to-end UX & funnel teardown across Kenyan SME, US/UK Enterprise, and NGO/M&E segments (`0` tracking, missing booking/pricing, broken newsletter). |
| [08-performance-report.md](file:///Users/koko/Desktop/bitworks/docs/audit/08-performance-report.md) | Chrome DevTools & Lighthouse Mobile metrics (`/` LCP `4,842 ms`, blog/portfolio D1 TTFB `637–712 ms`, A11y `86–93`, Agentic `67`) + optimization fixes. |
| [09-sitemap-and-canonical-plan.md](file:///Users/koko/Desktop/bitworks/docs/audit/09-sitemap-and-canonical-plan.md) | Target segmented `/sitemap-index.xml`, per-route canonical ownership, and reciprocal `hreflang` policy matrix. |

---

## 2. Strategy & Governance (`docs/strategy/`)

| Document | Contents & Scope |
| --- | --- |
| [10-target-information-architecture.md](file:///Users/koko/Desktop/bitworks/docs/strategy/10-target-information-architecture.md) | Target folder hierarchy (`/`, `/us`, `/uk`, `/offers`, `/solutions`, `/pricing`, `/tools`, `/ngo`), segmented navigation, and 3-way linking rules. |
| [11-page-plan-reconciled.csv](file:///Users/koko/Desktop/bitworks/docs/strategy/11-page-plan-reconciled.csv) | Complete **305-row master content plan** (Rows `1–250` main commercial/squad plan + Rows `251–305` NGO & M&E cluster) reconciled against live URLs. |
| [12-redirect-and-consolidation-map.csv](file:///Users/koko/Desktop/bitworks/docs/strategy/12-redirect-and-consolidation-map.csv) | Exact **980-row cleanup ledger** (`689` `301` redirects + `291` `410 Gone` rules covering synthetic comparisons, compliance stubs, and Kenya geo-clones). |
| [13-programmatic-content-governance.md](file:///Users/koko/Desktop/bitworks/docs/strategy/13-programmatic-content-governance.md) | Strict `lib/programmatic/seo-gates.ts` overhaul (`< 35%` body 5-gram similarity, `>= 600` words, zero `...` truncation, 28-day GSC circuit breaker). |
| [14-growth-and-revenue-model.md](file:///Users/koko/Desktop/bitworks/docs/strategy/14-growth-and-revenue-model.md) | Modeled Year-1 **$2,000,000** deal math across US/UK (`$1.32M`), Kenya SME (`$360k`), and NGO M&E (`$320k`) + outbound/partner/marketplace channels. |
| [15-measurement-plan.md](file:///Users/koko/Desktop/bitworks/docs/strategy/15-measurement-plan.md) | GA4 + Consent Mode v2 event taxonomy (`generate_lead`, `book_call_click`, `whatsapp_click`, `tool_calculation`), D1 UTM capture, and M1–M12 KPI table. |
| [16-ngo-me-segment-strategy.md](file:///Users/koko/Desktop/bitworks/docs/strategy/16-ngo-me-segment-strategy.md) | Audit of existing orphaned NGO pages, engineering-layer positioning around Kobo/ODK/DHIS2, grant-cycle phased pricing, and GTM channels. |
| [17-ngo-me-pain-point-map.md](file:///Users/koko/Desktop/bitworks/docs/strategy/17-ngo-me-pain-point-map.md) | All **15 NGO & M&E pain points** explicitly tagged *Verified Source* vs *Working Assumption* and mapped to canonical BitWorks solutions. |
| [18-ngo-me-competitor-landscape.md](file:///Users/koko/Desktop/bitworks/docs/strategy/18-ngo-me-competitor-landscape.md) | Verified 2026 pricing, limits, and trade-offs across KoboToolbox, ODK Central, CommCare, SurveyCTO, ActivityInfo, TolaData, DevResults, Ona, Sopact, DHIS2, and local agencies. |
| [19-ngo-me-page-plan.csv](file:///Users/koko/Desktop/bitworks/docs/strategy/19-ngo-me-page-plan.csv) | Focused **55-row NGO & M&E page schedule** (Rows `251–305` across Wave 1–4 clusters `NGO-A` through `NGO-H`). |

---

## 3. Engineering Specifications (`docs/specs/`)

| Document / Folder | Contents & Scope |
| --- | --- |
| [components.md](file:///Users/koko/Desktop/bitworks/docs/specs/components.md) | Shared UI & conversion contracts (`PrimaryNavigation`, `GeoSwitcherBanner`, `OfferSprintHero`, `QuoteEstimatorWizard`, `CalEmbedBooking`, `VerifiedProofBar`, `SyntheticDemoNotice`). |
| [schema-templates.md](file:///Users/koko/Desktop/bitworks/docs/specs/schema-templates.md) | Canonical JSON-LD templates (`Organization`, `ProfessionalService`, `Service`+`Offer`, `FAQPage`, `WebApplication`, `Article`) eliminating `{{TODO}}` and `AggregateRating` spam. |
| [seo-metadata-templates.md](file:///Users/koko/Desktop/bitworks/docs/specs/seo-metadata-templates.md) | Shared `buildPageMetadata()` contract, `<= 60` char title formulas, canonical rules, and multi-region `hreflang` patterns. |
| [docs/specs/page-specs/](file:///Users/koko/Desktop/bitworks/docs/specs/page-specs) | **84 individual page implementation specifications** covering **every Wave 1 (`27`) and Wave 2 (`57`) page** (`63` main SME/US/UK/Tools/Trust/Cases specs + `21` `ngo-*.md` specs). |
| [content-entry-guide.md](file:///Users/koko/Desktop/bitworks/docs/content-entry-guide.md) | Existing CMS/content workflow reference kept alongside audit documentation. |

---

## 4. Delivery & Execution (`docs/delivery/`)

| Document | Contents & Scope |
| --- | --- |
| [20-roadmap.md](file:///Users/koko/Desktop/bitworks/docs/delivery/20-roadmap.md) | Sequenced Week 1 → Month 12 implementation phases and critical-path owner/compliance gates. |
| [21-backlog.csv](file:///Users/koko/Desktop/bitworks/docs/delivery/21-backlog.csv) | **27 prioritized engineering & content tickets (`BW-001`–`BW-027`)** with exact file paths, severities, dependencies, and verifiable acceptance criteria. |
| [22-definition-of-done.md](file:///Users/koko/Desktop/bitworks/docs/delivery/22-definition-of-done.md) | Non-negotiable engineering, SEO, CWV (`LCP < 2.5s`, `A11y >= 98`), credibility, and conversion sign-off checklist. |
| [23-agent-implementation-guide.md](file:///Users/koko/Desktop/bitworks/docs/delivery/23-agent-implementation-guide.md) | Coding conventions, batch execution discipline (`<= 20` pages per rollout), and verification commands for implementation agents. |
| [24-ngo-me-procurement-pack.md](file:///Users/koko/Desktop/bitworks/docs/delivery/24-ngo-me-procurement-pack.md) | Kenyan NGO & Donor RFP statutory checklist (`CR12`, `KRA TCC`, `ODPC KES 4,000`, `PSEAH`) + ready-to-fill Capability Statement and Compliance Declaration templates. |
