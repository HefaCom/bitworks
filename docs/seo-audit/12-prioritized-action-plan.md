# 12 — Prioritized Implementation Roadmap (Deliverable I)

**Audit Date:** 2026-12-25  
**Implementation Status:** **PHASE 2 CODE IMPLEMENTATION COMPLETED LOCALLY (Owner Approved on 2026-12-25).** All P0, P1, and scoped P2-1 through P2-4 code, metadata, schema, redirect, content, booking, and telemetry changes are implemented in the repository. Remaining external operations (Cloudflare dashboard toggles, `NEXT_PUBLIC_GA4_ID`, conventional GSC export, and production deployment) are tracked in the summary table below.

---

## Implementation Status Ledger (2026-12-25)

| ID | Workstream | Code Status | External / Ops Follow-Up |
| --- | --- | --- | --- |
| **P0-1** | HTTPS redirect on `www` & HSTS header (`middleware.ts`, `next.config.ts`) | **Implemented** | Also toggle **Always Use HTTPS** in Cloudflare Zone SSL/TLS settings. |
| **P0-2** | GA4 consent race fix & full telemetry taxonomy (`AnalyticsAndConsent.tsx`, `lib/analytics.ts`, `ContactClient.tsx`, `QuoteEstimatorClient.tsx`, `HireDeveloperTemplate.tsx`, `LocationContactActions.tsx`) | **Implemented** | Set `NEXT_PUBLIC_GA4_ID` in Cloudflare Workers production environment variables and verify in GA4 DebugView. |
| **P0-3** | Strip unverified SVG awards, fake Clutch quotes, empty Testimonials, broken CTA labels & contrast fails (`ServicePageClient.tsx`, `app/data/services.tsx`) | **Implemented** | None — verify live post-deploy. |
| **P0-4** | Unified `#organization` + `#website` `@graph`, legal name `BitWorks Tech`, clean LinkedIn URL, valid logo URLs across all schemas, visible homepage FAQs (`lib/business-info.ts`, `app/layout.tsx`, `app/page.tsx`, `app/[slug]/page.tsx`, `app/website-design/[business]/page.tsx`, `app/services/[slug]/page.tsx`, `app/locations/[slug]/page.tsx`) | **Implemented** | Validate live HTML in Google Rich Results Test post-deploy. |
| **P0-5** | SSR-crawlable Header Navigation (`StudioNavShell.tsx`, `navConfig.ts`) & Footer overhaul (`Footer.tsx`) linking `/services/website-development-kenya`, `/locations/nairobi`, and key Kenya solutions | **Implemented** | None — verified in SSR HTML. |
| **P0-6** | `301` redirects for duplicate root `/{service}` slugs, `/services/custom-software-development-kenya` → `/services/custom-software-development`, and city duplicates (`middleware.ts`, `lib/sitemap-segments.ts`) | **Implemented** | Monitor GSC Indexing & Redirect reports for 30 days post-deploy; inspect conventional GSC export. |
| **P1-1** | Homepage (`/`) rebuild: Option 1 metadata, outcome-led hero, 4 distinct verified metrics, SSR 6-card Services Grid above Process, visible 6-item `FaqAccordion`, updated Tools strip, Privacy Policy link (`app/page.tsx`, `DigisLandingPage.tsx`, `HeroArchitectureShowcase.tsx`, `landing-data.ts`, `CaseShowcaseSection.tsx`) | **Implemented** | Verify Lighthouse Mobile & GSC CTR post-deploy. |
| **P1-2** | Dedicated commercial `/services/website-development-kenya` rebuild (`WebsiteDevelopmentKenyaPage.tsx`, `app/services/[slug]/page.tsx`, `app/data/services.tsx`) preserving owner KES tiers | **Implemented** | Supply 2–4 live client-approved Kenyan business website screenshots when ready (`Q-13`). |
| **P1-3** | Dedicated `/services/custom-software-development` rebuild (`CustomSoftwareKenyaPage.tsx`, `app/data/services.tsx`) with Website vs Web App vs System matrix & consolidated custom software tiers | **Implemented** | Confirm final pricing ceiling across `/pricing/website` (`Q-15`). |
| **P1-4** | Expanded `/locations/nairobi` local hub (`app/locations/[slug]/page.tsx`, `LocationContactActions.tsx`, `lib/locations-data.ts`) with `ProfessionalService` schema, GBP ID `6463541695884771647`, 5 SSR FAQs, and Westlands consultation notice | **Implemented** | Set `NEXT_PUBLIC_GBP_URL` (and `NEXT_PUBLIC_OFFICE_STREET` only if public customer-facing street address exists) in production env; complete GBP categories & photos. |
| **P1-5** | Technical hygiene: removed nested `<main>`, removed `opacity: 0` hero H1s, made all FAQs SSR-crawlable, kept `lucide-react` in `optimizePackageImports` (reverted `framer-motion` barrel override for Next.js 15 Webpack HMR stability), added production-only HSTS & favicon metadata, deduplicated sitemaps & added edge cache headers, fixed `/automation-integration` 308 links (`next.config.ts`, `robots.ts`, `sitemap-*`, `FaqAccordion.tsx`) | **Implemented** | Disable/reconcile Cloudflare Managed `robots.txt` / AI Crawl Control in Cloudflare Dashboard so AI crawlers match `app/robots.ts`. |
| **P2-1** | Reconciled flagship case studies (`lib/case-studies-data.ts`, `app/data/projects.ts`) — fixed `haoswipe-real-estate` ID, `penta-o-sacco-mobile.png`, removed dead `#` link & unverified `%` claims | **Implemented** | Owner to confirm client approvals & disposition of 12 secondary concept items (`Q-09`–`Q-12`). |
| **P2-2** | Fixed broken `"HIRE ... DEVELOPERS"` H1s, wired `submitContactInquiry` + GA4 + honeypot + SSR FAQs + mobile sticky padding (`HireDeveloperTemplate.tsx`), cleaned 5 scoped secondary JSON datasets & `/cost/sacco-core-banking-software-cost-sme` (`data/costs.ts`) | **Implemented** | Monitor secondary page CTR & conversions post-deploy. |
| **P2-3** | Strict Zod email/name/message validation in `/api/contact/route.ts`, Cal.com 15-min & 30-min live embed in `BookCallClient.tsx`, Privacy Policy links & unified 1-business-day SLA across all forms, mobile cookie/WhatsApp spacing | **Implemented** | Smoke-test production SMTP delivery & Cal.com embed post-deploy. |
| **P2-4** | Compressed `og-default.jpg` (547 KB → 152 KB) & synced `public/llms.txt` + `public/llms-full.txt` with `BitWorks Tech`, canonical pages, all 7 tools & Cal.com links | **Implemented** | None. |
| **P2-5** | Audit programmatic sitemap bloat (1,730 programmatic + 746 US/UK URLs) & legacy competing pages | **Deferred (Phase 2)** | Gated on 3–12 month conventional GSC export & backlink audit. |
| **P3-1 – P3-4** | Real GBP/Clutch reviews, Kenyan PR/citations, named-engineer editorial content, CrUX & CRO tests | **Ongoing Roadmap** | Track on 30/60/90-day post-deploy cadence (`13-measurement-and-reporting.md`). |

---

## Gate 0: Owner Inputs Supplied vs. Still Open

Confirmed by owner on 2026-12-25:
- **Registered Business Name:** `BitWorks Tech` (applied across `BUSINESS_INFO`, schemas, footers, `llms.txt`, and templates).
- **Google Business Profile ID:** `6463541695884771647` (recorded in `lib/business-info.ts`).
- **Cal.com Public Booking Links:** `https://cal.com/bitworkske/15min` and `https://cal.com/bitworkske/30min` (embedded live on `/book-a-call`; hidden `/secret` link strictly excluded).

Still needed for live operations (see [14-evidence-and-open-questions.md](file:///Users/koko/Desktop/bitworks/docs/seo-audit/14-evidence-and-open-questions.md)):
1. Export 3-month and 12-month **conventional Google Search Console** data (`Queries`, `Pages`, `Countries`, `Devices`, `Indexing`).
2. Set production **GA4 Measurement ID** (`NEXT_PUBLIC_GA4_ID`) and public **GBP Share URL** (`NEXT_PUBLIC_GBP_URL`) in Cloudflare Workers env vars.
3. Confirm whether Westlands has a customer-facing public street address (`NEXT_PUBLIC_OFFICE_STREET`) or stays service-area / appointment-only.
4. Confirm client permission for named case studies, 2–4 real Kenyan business websites for `/services/website-development-kenya`, and any final KES adjustments on `/pricing/website`.

---

## P0 — Critical (Immediate: Indexability, Security, Tracking, Credibility & Conversion Barriers)

### P0-1: Enforce HTTPS Redirect on `www` & Add HSTS Header
- **Existing Implementation:** `middleware.ts` redirects `bitworkske.com` → `https://www.bitworkske.com`, but `http://www.bitworkske.com/` serves `HTTP/1.1 200 OK` without redirecting; HTTPS responses omit `Strict-Transport-Security`.
- **Problem:** Duplicate HTTP/HTTPS accessibility and browser "Not Secure" warnings on plaintext `www` links.
- **Evidence:** Live `curl -I http://www.bitworkske.com/` → `HTTP/1.1 200 OK` (2026-12-25).
- **Proposed Improvement:** Enable Cloudflare **"Always Use HTTPS"**, add `Strict-Transport-Security: max-age=31536000; includeSubDomains` in `next.config.ts` headers (or Cloudflare HSTS), and add protocol check in `middleware.ts`.
- **Expected Business Benefit:** Eliminates HTTP duplicate indexing risk and protects brand trust.
- **Risk:** Low (ensure valid Cloudflare SSL cert covers `bitworkske.com` & `www.bitworkske.com` — already confirmed valid on HTTPS).
- **Effort / Dependencies:** Small (0.5h) · Cloudflare dashboard access.
- **Validation Process:** `curl -I http://www.bitworkske.com/` returns `301` → `https://www.bitworkske.com/`; HTTPS response includes `strict-transport-security`.

### P0-2: Activate Production GA4 Measurement & Fix Consent Race Condition
- **Existing Implementation:** `AnalyticsAndConsent.tsx` checks `NEXT_PUBLIC_GA4_ID`, which is unset in production; returning-user consent `useEffect` can fire before `window.gtag` initializes.
- **Problem:** Zero live analytics or conversion attribution across all pages.
- **Evidence:** Live HTML scan on 15+ pages returned `GA4 IDs: []`; `.env.local` has no `NEXT_PUBLIC_GA4_ID`.
- **Proposed Improvement:** Configure production `NEXT_PUBLIC_GA4_ID` in Cloudflare Workers build/runtime env vars; bootstrap saved `localStorage` consent directly inside the `ga-consent-default` inline snippet; add missing `email_click`, `quote_estimator_step`, `quote_estimator_complete`, and `portfolio_engagement` events in `lib/analytics.ts`; wire `trackEvent` into `HireDeveloperTemplate.tsx` and `/services/*`.
- **Expected Business Benefit:** Establishes verified lead attribution for organic SEO, WhatsApp, calls, and forms.
- **Risk:** Low (test Consent Mode v2 default-denied behavior so privacy compliance holds).
- **Effort / Dependencies:** Small (3–4h) · Owner provides GA4 ID.
- **Validation Process:** GA4 DebugView confirms consent default/update and all primary Key Events (`generate_lead`, `whatsapp_click`, `tel_click`, `email_click`, `schedule_confirmed`).

### P0-3: Strip Remaining Unverified Award Seals, Fake Clutch Quotes & Broken Stats on `/services/*`
- **Existing Implementation:** `ServicePageClient.tsx` renders 8 self-drawn SVG awards (`Clutch 5.0`, `GoodFirms`, `Clutch Top 100`, `Daraja Gold Partner`, `AWS & GCP DevOps Certified`), 4 fake `"Clutch 5.0 ★★★★★"` review cards, `Top 5%`, `98%`, empty `TESTIMONIALS` section, broken **`KE · US · UK businesses transformed`** / **`100% IP projects delivered`** stats, and mismatched project images (`savingsdetails.png` on AgriTech; `haoswipe2.png` on Influencer Campaign). `app/data/services.tsx` hardcodes `80+`, `4.9/5`, `4+` on `custom-software-development`.
- **Problem:** Severe E-E-A-T and buyer-due-diligence damage; contradicts `/reviews` (`"zero synthetic claims"`).
- **Evidence:** Live HTML on `/services/website-development-kenya` & `/services/custom-software-development`; `site:clutch.co` & `site:goodfirms.co` return zero BitWorks profiles.
- **Proposed Improvement:** Remove `OUR AWARDS` SVG seals, 4 fake Clutch cards, empty `TESTIMONIALS` block, unverified `%`/`80+`/`4.9/5` numbers, and mismatched case cards; fix CTA labels and `#E5A83B` button contrast (`#040914` dark ink on amber, >8:1).
- **Expected Business Benefit:** Removes immediate deal-breaking red flags for Kenyan corporate, SACCO, and NGO evaluators.
- **Risk:** Very Low (improves trust and Lighthouse Accessibility simultaneously).
- **Effort / Dependencies:** Small–Medium (4–6h) · None.
- **Validation Process:** Live inspection of `/services/website-development-kenya` & `/services/custom-software-development` confirms zero unverified badges/reviews and passing WCAG contrast.

### P0-4: Repair Structured Data Conflicts, Broken 404 Schema Logos & Hidden Homepage FAQ Schema
- **Existing Implementation:** `app/page.tsx` emits duplicate `Organization` (`logo: /images/logo.png` → **404**, wrong LinkedIn slug) + invisible 5-question `FAQPage` (with conflicting `KSh 25k–50k / £199/mo` prices); `lib/business-info.ts` includes `?viewAsMember=true` on LinkedIn; `app/[slug]/page.tsx` references `/logo.png` (**404**); `app/website-design/[business]/page.tsx` references `/images/logo.png` (**404**); legal entity drifts (`Digital Agency` vs `Software Limited`); no `WebSite` schema on `/`.
- **Problem:** Entity confusion for Google & AI search; policy violation on hidden `FAQPage` markup.
- **Evidence:** Live `curl` confirmed `404` on `/images/logo.png` & `/logo.png`, 3× `viewAsMember` on `/`, and 0 visible FAQs on `/`.
- **Proposed Improvement:** Unify single `#organization` + `#website` graph in `app/layout.tsx`/`app/page.tsx`; delete duplicate `Organization` blocks; fix all logo URLs to `/images/branding/logo-full-transparent.png`; strip `?viewAsMember=true`; standardize verified BRS legal name; either render matching visible FAQs on `/` or remove homepage `FAQPage` JSON-LD.
- **Expected Business Benefit:** Clean entity graph for Google Search, Local Pack, and Generative AI grounding.
- **Risk:** Low.
- **Effort / Dependencies:** Small (3–4h) · Owner confirms BRS legal name & office wording.
- **Validation Process:** Google Rich Results Test + Schema.org Validator pass with zero errors and zero 404 asset URLs.

### P0-5: Make Core Navigation Crawlable in SSR HTML & Rescue Orphan Primary Pages
- **Existing Implementation:** `StudioNavShell.tsx` renders mega-menu links only in client state (SSR `<nav>` has 5 links on `/`); neither Header nor Footer links to `/services/website-development-kenya` or `/locations/nairobi`; Header links to both `/services/custom-software-development` and `/services/custom-software-development-kenya`.
- **Problem:** Primary Kenyan commercial pages receive zero navigation/footer link equity; crawlers cannot discover core services from `<nav>`.
- **Evidence:** Live HTML `<nav> <a> cnt: 5`; codebase inbound links = `2` for `/services/website-development-kenya` and `0` for `/locations/nairobi`.
- **Proposed Improvement:** Make primary navigation links crawlable in SSR HTML; add `/services/website-development-kenya` and `/locations/nairobi` prominently to Header, Homepage Services Grid, and Footer; remove duplicate `-kenya` custom-software link from Header; trim 15-link trade footer bar into a focused Kenyan Solutions bar linking to `/website-design` hub.
- **Expected Business Benefit:** Immediate PageRank distribution and discovery uplift for BitWorks' highest-value Kenyan commercial pages.
- **Risk:** Low (test desktop hover & mobile drawer UX across viewports).
- **Effort / Dependencies:** Medium (6–8h) · None.
- **Validation Process:** `curl https://www.bitworkske.com/` shows all primary service and `/locations/nairobi` `<a>` links present inside SSR HTML without JS.

### P0-6: Resolve Root Duplicate Service URLs & Custom Software Cannibalization
- **Existing Implementation:** `app/[slug]/page.tsx` renders `HTTP 200` mirrors at `/website-development-kenya`, `/custom-software-development`, `/custom-software-development-kenya`; `/website-development-kenya/nairobi` renders `HTTP 200` self-canonical; `/services/custom-software-development-kenya` duplicates `/services/custom-software-development` with conflicting 5× pricing.
- **Problem:** Splits ranking signals and confuses buyers with conflicting offers.
- **Evidence:** Live `curl` confirmed `HTTP 200` on all competing URLs; `/services/custom-software-development` already holds 335 Gen AI impressions.
- **Proposed Improvement:** (1) `301` redirect root `/{service}` duplicates → `/services/{service}` and `/website-development-kenya/{city}` → `/services/website-development-kenya` in `middleware.ts`; (2) **After reviewing conventional GSC export**, merge Kenya operational depth + confirmed custom software pricing from `/services/custom-software-development-kenya` into `/services/custom-software-development` and `301` redirect `-kenya` → `/services/custom-software-development` (updating `services-offers.xml` simultaneously).
- **Expected Business Benefit:** Consolidates link equity and protects the 335-impression custom software asset.
- **Risk:** Medium — **must inspect conventional GSC clicks/impressions on `-kenya` before redirecting** to verify no separate ranking asset is disturbed.
- **Effort / Dependencies:** Medium (4–6h) · Conventional GSC export + Owner pricing confirmation.
- **Validation Process:** `curl -I` confirms single-hop `301` redirects; sitemap contains only canonical `200` URLs; monitor GSC Indexing report for 30 days.

---

## P1 — High Impact (Weeks 1–3: Intent Alignment, Core Page Rebuilds, Local SEO & CWV Fixes)

### P1-1: Rebuild Homepage (`/`) Around Buyer-First Kenyan Software Positioning (Blueprint E)
- **Existing Implementation:** Jargon-led hero (`Production software, M-Pesa & M&E systems`), duplicate `100% IP` hero stat, hero widget using `<h2>`, Process placed before Services, 7/8 services hidden behind JS tabs, broken copy (`"Fixed Sprints Faster"`, `"CI + Monitoring Uptime SLA"`), no visible FAQs, no privacy link on form.
- **Problem:** Weak alignment with `Software development company Kenya`, missed website/mobile buyers, poor SSR crawlability of services.
- **Evidence:** Doc `05` section-by-section audit & Scorecard (`57/100`).
- **Proposed Improvement:** Implement revised metadata (Doc `11` Option 1), outcome-led H1/hero, non-H2 topology widget defaulting to M-Pesa/Business Systems, always-visible SSR 6-card Services Grid above Process, clean visible 5–6 item FAQ section, updated Tools strip (M-Pesa Fee Calculator replacing duplicate Portfolio card), and Privacy Policy link beside form submit.
- **Expected Business Benefit:** Higher qualified enquiry rate and stronger visibility for `software development company Kenya` without sacrificing engineering identity.
- **Risk:** Low–Medium (preserve reciprocal `hreflang` and subtle `/us` & `/uk` links so international visitors aren't disrupted).
- **Effort / Dependencies:** Medium–Large (1.5–2 days) · Owner approval of revised copy (Doc `11`).
- **Validation Process:** Check SSR HTML headings (`H1` → logical `H2` → `H3`), verify zero hidden services/FAQs, run fresh Mobile Lighthouse trace (`LCP < 2.5s`, `A11y >= 95`), monitor GSC CTR & GA4 leads.

### P1-2: Rebuild `/services/website-development-kenya` With Dedicated Commercial Template (Blueprint F)
- **Existing Implementation:** Shared `ServicePageClient.tsx` with 8+ verbatim stuffed insertions of `"website development kenya: fast & m-pesa ready"`, ERP/custom-programming boilerplate, fake awards, and `Book a Call` linking to `/contact`.
- **Problem:** Actively repels website buyers and triggers spammy on-page signals (`43/100`).
- **Evidence:** Doc `06` Part 1 audit & live H2 dump.
- **Proposed Improvement:** Build a clean, purpose-built commercial layout per Blueprint F (natural title/H1/H2s, Website Types, Next.js vs WordPress vs Shopify table, M-Pesa & WhatsApp funnels, Hosting/Security/SEO clarity, 4-step process, confirmed pricing table linked to `/pricing/website`, SSR-visible FAQs, hero WhatsApp + Quote + Free Audit CTAs).
- **Expected Business Benefit:** Turns an isolated, underperforming page into BitWorks' primary Kenyan website lead engine.
- **Risk:** Low (preserves URL slug `/services/website-development-kenya` unchanged).
- **Effort / Dependencies:** Medium–Large (1.5–2 days) · Owner pricing & real website screenshot confirmation.
- **Validation Process:** Zero verbatim colon-string repetition; `<main>` count = 1; SSR FAQ text visible; Lighthouse Mobile & Rich Results Test pass.

### P1-3: Rebuild `/services/custom-software-development` With Clear System Differentiation (Blueprint G)
- **Existing Implementation:** Competes with `-kenya`, sells a `"5-page responsive website"` for `KSh 150,000`, displays unverified `80+`/`4.9/5`/`4+` stats and fake awards (`46/100`).
- **Problem:** Confuses non-technical buyers and risks eroding 335 Gen AI impressions.
- **Evidence:** Doc `06` Part 2 audit & GSC AI data.
- **Proposed Improvement:** Implement Blueprint G: clear *Website vs. Web App vs. Custom Business System* matrix, Kenya operational bottlenecks (SACCOs, POS/inventory, eTIMS, M-Pesa, CRMs, automation), honest build-vs-buy guidance, confirmed realistic custom software tiers, verified case studies, and SSR-visible FAQs.
- **Expected Business Benefit:** Higher-ticket, better-qualified custom software discovery calls while protecting existing AI/search traction.
- **Risk:** Low–Medium (preserve core topic keywords `"custom software development"` & `"bespoke software"` naturally so existing AI visibility grows).
- **Effort / Dependencies:** Medium–Large (1.5–2 days) · Owner pricing & case-study fact sign-off.
- **Validation Process:** Verify pricing consistency with `/pricing` and `/get-a-quote`; verify zero unverified claims; track GSC impressions/clicks and `/book-a-call` conversions.

### P1-4: Expand `/locations/nairobi` Into a Substantive Local Authority Hub & Audit GBP
- **Existing Implementation:** ~170 unique body words, 1 FAQ, 0 inbound links, 0 case studies, 0 direct phone/WhatsApp block, unverified `"Headquarters Office"` wording, nested `<main>`, conflicting legal name in schema (`49/100`).
- **Problem:** Too thin to compete for `"software development company Nairobi"` or convert local mobile visitors.
- **Evidence:** Doc `07` audit & live word-count check (`329` words incl. header/footer).
- **Proposed Improvement:** Expand to ~800–1,000 genuine local words (Nairobi services grid, local payment/regulatory fluency, Nairobi case studies, confirmed Westlands consultation & contact card with Phone/WhatsApp/Email/EAT hours, 5 SSR-visible local FAQs, corrected `ProfessionalService` schema). Simultaneously complete owner GBP verification & setup checklist (Doc `07` Section 2).
- **Expected Business Benefit:** Captures high-intent Nairobi local organic & Local Pack enquiries.
- **Risk:** Low (ensure Westlands address wording strictly reflects verified office vs. service-area reality).
- **Effort / Dependencies:** Medium (1 day) · Owner office & GBP confirmation.
- **Validation Process:** Live word count, `<main>` count = 1, valid JSON-LD, direct links from `/`, Header & Footer, GBP verification live.

### P1-5: Fix Technical Rendering, Landmark, Robots & Sitemap Hygiene Defects
- **Existing Implementation:** Nested `<main>` on `/services/*`, `/locations/*`, `/solutions/*`, `/cost/*`; `<motion.h1 initial={{ opacity: 0 }}>` on `ServicePageClient.tsx`; hidden SSR FAQ answers; `framer-motion` missing from `optimizePackageImports`; missing `<link rel="icon">` / manifest; Cloudflare `robots.txt` conflicts with `app/robots.ts`; 3 cross-sitemap duplicates in `ngo-me.xml`; uncached `no-store` XML sitemaps; 3 files linking to `308` `/automation-integration`.
- **Problem:** Slower mobile LCP, duplicate landmark accessibility failures, conflicting AI crawler rules, and minor crawl waste.
- **Evidence:** Doc `04` live measurements (`TECH-06` through `TECH-10`).
- **Proposed Improvement:** Remove inner `<main>` wrappers; remove `opacity: 0` on above-the-fold H1s; render FAQ answers in SSR DOM; add `framer-motion` to `optimizePackageImports`; add icons/manifest metadata; resolve Cloudflare AI Crawl Control conflict; deduplicate 3 sitemap entries and cache bot XML; update 3 `/automation-integration` links; push unpushed local `main` commits to `origin/main`.
- **Expected Business Benefit:** Faster mobile rendering on Kenyan 4G, cleaner accessibility (`98+`), unambiguous crawler permissions.
- **Risk:** Low.
- **Effort / Dependencies:** Medium (1 day) · Cloudflare dashboard access for `robots.txt`.
- **Validation Process:** Lighthouse Accessibility + Performance traces, `curl` check on `robots.txt` & sitemaps, zero internal 308 links.

---

## P2 — Medium Impact (Weeks 4–8: Case-Study Reconciliation, Secondary Page Fixes & Supporting Depth)

| ID | Task | Problem & Evidence | Expected Outcome | Effort | Dependencies | Validation |
| --- | --- | --- | --- | --- | --- | --- |
| **P2-1** | **Reconcile Flagship Case Studies & Portfolio Deduplication** | Penta-O shows `Firebase / KSh 250k` on `/portfolio/pentao-sacco` vs `PostgreSQL / KES 1.8M–4.5M` on `/case-studies/penta-o-sacco-core-banking`; MediConsult shows `+200%` vs `"Synthetic Demo"`; 12 placeholder projects use OG banners. | Single trustworthy source of truth under `/case-studies/*`; eliminate credibility contradictions; fix `penta-o sacco mobile app.svg` filename spaces & `#` liveUrl. | Medium (1–2d) | Owner client/metric confirmation + GSC check | Zero contradictory specs across `/case-studies/*` & `/portfolio/*`; clean image audits. |
| **P2-2** | **Fix Broken H1s, Unverified Stats & Orphan Links on Scoped Secondary Pages** | `/multi-vendor-ecommerce-platform-developer-nairobi` (`111` AI impr) and `/quarry-ballast-truck-weighbridge-ticketing-software-kenya` (`19` AI impr) render `HIRE ... DEVELOPERS` H1s; `/hire-fintech-developers` (`396` impr) & `/power-bi-development-company` (`17` impr) have unverified `Top 1%`/`99.2%`/`60+` stats and `0` inbound links; `/cost/sacco-core-banking-software-cost-sme` links to redirecting `web-development`. | Protects and lifts CTR/conversion on pages already winning Generative AI visibility without changing URLs. | Medium (1–2d) | Conventional GSC export | Correct H1s in live HTML; GA4 `generate_lead` wired on `HireDeveloperTemplate`; contextual inbound links live. |
| **P2-3** | **Form Validation, Privacy Links & Mobile Sticky UX Polish** | `/api/contact` lacks strict Zod email validation; homepage & booking forms lack adjacent Privacy Policy links; mobile sticky bar overlaps floating WhatsApp & cookie dialog. | Cleaner CRM lead quality, better ODPC compliance, higher mobile form completion. | Small (4–6h) | None | Unit test invalid emails (`400`), mobile 375px visual QA with zero overlapping overlays. |
| **P2-4** | **Compress Heavy Brand/OG Assets & Sync `llms.txt`** | `og-default.jpg` is 516 KB; `logo-full-transparent.png` is 294 KB; `public/llms.txt` omits `/services/website-development-kenya`, `/locations/nairobi`, `/solutions/sacco-software-kenya`, and 4 live tools. | Faster social/brand asset load and synchronized AI entity context. | Small (3h) | Phase 1 copy & canonicals live | Assets `< 150 KB`; `llms.txt` URLs all return `200` canonical. |
| **P2-5** | **Audit Programmatic Sitemap Bloat & Legacy Competing City/SEO Pages (Phase 2 Scoping)** | 94.0% of sitemap (2,476 of 2,634 URLs) is programmatic (`1,730`) or US/UK (`746`), plus `/professional-web-developers-in-kenya`/`-nairobi` and `/{service}/nairobi` overlap primary pages. | Improve domain-wide index quality by consolidating/pruning verified zero-traffic thin pages while preserving every page with real traffic or links. | Large (3–5d) | 3–12 month conventional GSC export + backlink check | Improved GSC "Indexed vs. Crawled — not indexed" ratio; zero organic traffic drop. |

---

## P3 — Long-Term (Months 3–6+: Authority, Local Prominence & Compounding Content)

| ID | Initiative | Strategic Rationale | Measurement |
| --- | --- | --- | --- |
| **P3-1** | **Genuine Review & Third-Party Profile Acquisition** | Build authentic, verifiable profiles on Google Business Profile, Clutch, and GoodFirms (linking only after real reviews exist), and request honest Google reviews from completed Kenyan clients. | Verified GBP review count/rating, referral traffic & assisted conversions. |
| **P3-2** | **Kenyan Local Citations & Ecosystem PR** | Earn real mentions and links via Kenyan tech/business ecosystems (e.g., Safaricom developer community, Kenya tech publications, NGO M&E partner networks, SACCO/cooperative associations, open-source Daraja/eTIMS GitHub starters). | Referring domains from relevant KE/EA sites, branded search growth, GBP Local Pack visibility. |
| **P3-3** | **Editorial Content Hub Aligned to Commercial Funnels** | Publish/refresh high-utility Kenyan engineering guides authored by named engineers (linking cleanly into `/services/website-development-kenya`, `/services/custom-software-development`, `/solutions/sacco-software-kenya`, `/locations/nairobi`)—e.g., eTIMS integration pitfalls, Daraja callback idempotency, WordPress-to-Next.js migration in Kenya, SACCO digitization checklists. | Organic impressions/clicks to commercial hubs, assisted tool-to-quote conversions, AI search citations. |
| **P3-4** | **Verify Real-User Core Web Vitals (CrUX) & Ongoing CRO Testing** | Once organic traffic populates CrUX and GA4 collects 60–90 days of lead data, run structured CTA/headline/form-length experiments and monitor Kenyan mobile INP/LCP field telemetry. | Field LCP/INP/CLS pass rate, form completion rate, cost-per-qualified-enquiry. |
