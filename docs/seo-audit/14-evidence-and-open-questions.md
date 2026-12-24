# 14 — Evidence Register, Unverified Claims & Open Questions

**Audit Date:** 2026-12-25  
**Purpose:** Single source of truth separating **empirically confirmed findings** from **unverified claims, missing data sources, and business-owner decisions** required before Phase 2 implementation.

---

## 1. Unverified or Contradictory Claims Requiring Owner Confirmation or Removal

| # | Claim Observed in Live Site / Codebase | Exact Location(s) | Current Verification Status | Required Owner Decision / Action |
| --- | --- | --- | --- | --- |
| **Q-01** | **Legal Entity Name:** `BitWorks Digital Agency` vs. `BitWorks Software Limited` | `lib/business-info.ts`, `app/layout.tsx`, `llms-full.txt`, 13 root templates | **RESOLVED (2026-12-25)** | Owner confirmed registered entity is **`BitWorks Tech`**. Standardized across `lib/business-info.ts`, schemas, footer, `llms.txt`, and root templates. |
| **Q-02** | **Westlands Office Address:** `"Headquarters Office: Westlands, Nairobi"` / `streetAddress: "Westlands, Nairobi"` | `lib/business-info.ts`, `lib/locations-data.ts`, `app/locations/[slug]/page.tsx` | **MITIGATED — Confirm Street Policy** | Updated visible wording to honest `Operating Base: Westlands, Nairobi, Kenya` (appointment-based) and omitted `streetAddress` from schema unless `NEXT_PUBLIC_OFFICE_STREET` is configured. Confirm if a permanent staffed street address should be added. |
| **Q-03** | **Operating Hours:** `Mo-Fr 08:30–17:30`, `Sa 09:00–13:00` vs `08:30–18:00` | `lib/business-info.ts`, `ContactClient.tsx`, `BookCallClient.tsx`, `/locations/nairobi` | **STANDARDIZED (Verify Saturday)** | Harmonized site-wide to `BUSINESS_INFO.openingHoursDisplay` (`Mon – Fri: 8:30 AM – 5:30 PM EAT · Sat: 9:00 AM – 1:00 PM EAT`). Confirm if Saturday hours remain accurate on GBP (`6463541695884771647`). |
| **Q-04** | **Founding Year & Years of Experience:** `5+ years` (since `2021`) vs. `4+ years` | `lib/company-stats.ts` vs. `app/data/services.tsx` | **STANDARDIZED (`2021` / `5+`)** | Removed contradictory `4+` in `services.tsx`. Confirm `2021` founding year if different on registration docs. |
| **Q-05** | **Project Volume Claims:** `80+ software projects` vs. `60+ shipped projects` vs. `4 Core Cases` | `app/data/services.tsx`, `hire-developers/pages-data.json`, `lib/company-stats.ts` | **RESOLVED (Removed Unverified Counts)** | Replaced unverified `80+`/`60+` counters on scoped pages with verified capability/delivery guarantees (`100% IP`, `4 Core Cases`, `Fixed Sprints`). |
| **Q-06** | **Clutch (`5.0`, `4.9/5`, `Top 100`), GoodFirms (`Certified`), Top B2B, `Daraja Gold Partner`, `AWS & GCP DevOps Certified`** | `ServicePageClient.tsx`, `app/data/services.tsx` | **RESOLVED (Removed)** | Deleted `OUR AWARDS` SVG seals, 4 fake Clutch quotes, empty `TESTIMONIALS` block, and unverified `4.9/5` stats. |
| **Q-07** | **Performance/Vetting Percentages:** `Top 1%`, `Top 5%`, `99.2% On-Time`, `98% Satisfaction`, `99.98%`, `3.6x`, `Top 3 rankings`, `4.8/5` / `4.7/5` | `ServicePageClient.tsx`, `hire-developers/pages-data.json`, `custom-landings/pages-data.json`, `app/data/services.tsx`, `app/data/businessLandings/*` | **RESOLVED (Removed on Scoped Pages)** | Replaced unverified percentages, `Top 3` ranking promises, and fake `+1-800-BITWORKS` phone across all scoped files. |
| **Q-08** | **Response-Time SLA:** `< 2 Hrs` vs. `Within 24h` vs. `48h` | `ContactClient.tsx`, `HireDeveloperTemplate.tsx`, `BookCallClient.tsx`, `DigisLandingPage.tsx` | **RESOLVED (Unified)** | Standardized all forms and copy to `Within 1 business day (24h)`. |
| **Q-09** | **Penta-O SACCO Specs & Metrics:** `Firebase / KSh 250,000` vs. `Next.js + PostgreSQL + Daraja / KES 1.8M–4.5M`; `-90% loan turnaround` | `app/data/projects.ts` vs. `lib/case-studies-data.ts`, `landing-data.ts` | **RECONCILED (Confirm Client Approval)** | Aligned `app/data/projects.ts` with `lib/case-studies-data.ts`, fixed image filename to `/images/penta-o-sacco-mobile.png`, and removed unverified `%` claims. Owner to retain written client attribution records. |
| **Q-10** | **HaoSwipe Status & Live URL:** `liveUrl: '#'`, `portfolioId` mismatch | `app/data/projects.ts`, `lib/case-studies-data.ts` | **RECONCILED (Supply Store URL)** | Fixed `portfolioId` to `haoswipe-real-estate` and removed dead `liveUrl: '#'`. Supply live App Store / Play Store URL when public. |
| **Q-11** | **MediConsult & AgriTech Authenticity:** Unverified `%` outcomes vs `"Synthetic Demo View"` | `app/data/projects.ts`, `lib/case-studies-data.ts`, `CaseShowcaseSection.tsx`, `landing-data.ts` | **RECONCILED (Unverified `%` Removed)** | Removed unverified `+200%`/`-60%`/`50%`/`35%`/`90%` claims across homepage, services, and `projects.ts`; clearly labeled MediConsult as demonstration architecture. |
| **Q-12** | **12 Secondary Portfolio Projects (`projects.ts` #5–#16)** (`QuickCart`, `ChamaConnect`, `Influencer Campaign Manager`, `AidTrack`, etc.) | `app/data/projects.ts:352–875`, `ServicePageClient.tsx:994–1028` | **Unverified — all use generic OG banners or reused screenshots** | Confirm which (if any) are real client builds; approve removing unverified concept cards from `/services/*` and relabeling/removing them from `/portfolio`. |
| **Q-13** | **Real Kenyan Website Builds for `/services/website-development-kenya`** | Missing entirely from `/services/website-development-kenya` | **Evidence gap** | Provide 2–4 real, client-approved Kenyan business websites built by BitWorks (live URLs + desktop/mobile screenshots + real project summary) to showcase on `/services/website-development-kenya`. |
| **Q-14** | **Team Profiles (`Sarah Wanjiku` & `David Kimani`)** | `app/about/AboutClient.tsx:109–132` | **Generic SVG avatars + company LinkedIn URLs** | Confirm whether these are real staff members (with real photos/profiles) or template placeholders to replace with confirmed team/leadership details. |
| **Q-15** | **Pricing Alignment Across Website & Custom Software Tiers** | `/services/website-development-kenya` (`15k–45k`, `85k–150k`, `180k–350k+`) vs. `/pricing/website` (`85k–180k`, `350k–1.2M+`) vs. `/services/custom-software-development` (`150k / 350k`) vs. `/services/custom-software-development-kenya` (`850k–2.2M`, `2.5M–6.5M+`) vs. `app/page.tsx` FAQ (`25k–50k / £199/mo`) | **Major multi-page pricing contradiction** | Confirm authoritative 2026 KES tiers for: (1) Starter Informational Website, (2) Corporate Lead-Gen Website, (3) E-Commerce Storefront, (4) Custom Web App / Portal, (5) Custom Business System / ERP — plus confirm exact inclusions (hosting, `.co.ke` domain, SSL, maintenance support months) so no package overpromises. |

---

## 2. Missing External Data & Tooling Inputs Required

| Missing Input | Why It Is Needed | Owner Action |
| --- | --- | --- |
| **Conventional Google Search Console Exports (3-mo & 12-mo)** | Required to verify organic clicks, impressions, CTR, positions, country=Kenya split, and index coverage **before executing any URL redirects/merges** (especially `/services/custom-software-development-kenya`, `/professional-web-developers-*`, `/{service}/nairobi`, and `/portfolio/*` vs `/case-studies/*`). | Export `Queries`, `Pages`, `Countries`, `Devices`, `Search Appearance`, and `Indexing → Pages` CSVs from GSC. |
| **Production GA4 Measurement ID (`NEXT_PUBLIC_GA4_ID`)** | Required to enable live conversion & organic attribution tracking (`P0-2`). | Confirm active GA4 property ID and configure in Cloudflare Workers production environment. |
| **Google Business Profile Public URL (`NEXT_PUBLIC_GBP_URL`)** | GBP ID **`6463541695884771647`** (`BitWorks Tech`) is confirmed and stored in `lib/business-info.ts`. Add the public `g.page` / Google Maps share link to populate JSON-LD `sameAs` and `/reviews`. | Set `NEXT_PUBLIC_GBP_URL` in Cloudflare Workers env vars; audit GBP categories, hours & photos. |
| **External Booking Link (`NEXT_PUBLIC_CAL_LINK`)** | **RESOLVED (2026-12-25):** Verified public Cal.com links `https://cal.com/bitworkske/15min` and `https://cal.com/bitworkske/30min` (both `HTTP/2 200` embeddable) wired directly into `/book-a-call` (`BookCallClient.tsx`). Hidden `/secret` link kept private. | None — live once deployed. |
| **Cloudflare Zone Access (DNS / SSL / AI Crawl Control)** | Required to enable **"Always Use HTTPS"** on `www.bitworkske.com` (`P0-1`), HSTS, and reconcile Cloudflare Managed `robots.txt` (`P1-5`). | Confirm Cloudflare zone admin availability during implementation window. |
| **External Keyword / Backlink Exports (Optional)** | Google Keyword Planner (Kenya) or Ahrefs/Semrush export to quantify exact monthly search volumes and inspect external backlinks pointing to competing URLs before any Phase 2 redirects. | Export if available; otherwise rely on 3–12 month conventional GSC + GSC `Links` export. |

---

## 3. Confirmed vs. Hypothesized Summary

- **Empirically Confirmed (100% Verified via Code & Live Site on 2026-12-25):**
  - `http://www.bitworkske.com/` serves `HTTP/1.1 200 OK` without HTTPS redirect; no HSTS header.
  - Zero GA4 tags fire in live production (`GA4 IDs: []`).
  - Duplicate `Organization` schema + 404 `/images/logo.png` & `/logo.png` + `?viewAsMember=true` + invisible homepage `FAQPage` JSON-LD + legal name drift.
  - SSR `<nav>` exposes only 5 `<a>` links on `/`; `/services/website-development-kenya` and `/locations/nairobi` have 0 header/footer/homepage links.
  - Live `ServicePageClient.tsx` contains 8 fake SVG awards, 4 fake Clutch quotes, empty `TESTIMONIALS` block, broken `KE · US · UK businesses transformed` stats, mismatched project screenshots, `opacity: 0` hero H1, nested `<main>`, and verbatim colon-stuffed H2s.
  - Direct cannibalization between `/services/custom-software-development` and `/services/custom-software-development-kenya` (5× pricing clash), duplicate root `/{service}` `HTTP 200` routes, and `/website-development-kenya/nairobi` `HTTP 200`.
  - Thin `/locations/nairobi` (~170 body words, 1 FAQ, 0 case studies, 0 direct contact block).
  - Broken `"HIRE ... DEVELOPERS"` H1s on `/multi-vendor-ecommerce-platform-developer-nairobi` and `/quarry-ballast-truck-weighbridge-ticketing-software-kenya`.
  - Contradictory Penta-O & MediConsult details between `/portfolio/*` and `/case-studies/*`.
  - Live `robots.txt` Cloudflare Managed Content conflict; 2,637 sitemap entries (94.0% programmatic + US/UK, 3 cross-sitemap duplicates).
- **Hypotheses / Recommendations Requiring Post-Deploy Validation:**
  - Expected CTR and qualified enquiry uplift from rewriting homepage/service titles, heroes, CTAs, and internal linking (to be validated via 30–90 day GSC & GA4 deltas).
  - Final redirect/merge disposition of `/services/custom-software-development-kenya`, `/hire-financial-software-development-company`, `/professional-web-developers-*`, and `/{service}/nairobi` (gated on conventional GSC & backlink inspection).
  - Mobile real-user CWV pass status (gated on fresh Lighthouse runs and future CrUX field telemetry).
