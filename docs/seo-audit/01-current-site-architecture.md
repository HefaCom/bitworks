# 01 — Current Site Architecture & Source-vs-Production Diff

**Audited Repository:** `/Users/koko/Desktop/bitworks` (`HEAD` = `b739186`, `origin/main` = `d929a74`)  
**Live Production Host:** `https://www.bitworkske.com/` (Cloudflare Workers via `vinext` + `@vinext/cloudflare`)

---

## 1. Framework, Runtime & Deployment Stack

| Layer | Implementation Details | Source Evidence |
| --- | --- | --- |
| **Framework & Language** | Next.js `15.5.7` (App Router), React `19.3.1`, TypeScript `5`, Tailwind CSS `3.4.17`, Framer Motion `12.23.24` | [package.json](file:///Users/koko/Desktop/bitworks/package.json) |
| **Build & Production Adapter** | **Migrated to `vinext 1.4.9` + `@vinext/cloudflare 1.5.1` + Vite `8.4.4`** deploying onto **Cloudflare Workers** (`bitworks`), paired with auxiliary worker `bitworks-response-store` (R2 response caching) | [vite.config.ts](file:///Users/koko/Desktop/bitworks/vite.config.ts), [cloudflare.config.ts](file:///Users/koko/Desktop/bitworks/cloudflare.config.ts) |
| **Edge Storage & Bindings** | Cloudflare D1 (`bitworks-db`), Cloudflare R2 (`bitworks-assets`, `bitworks-response-store-cache-bodies`), Cloudflare Images (`IMAGES`), Static Assets (`ASSETS`), Workers Observability + Traces enabled | [cloudflare.config.ts](file:///Users/koko/Desktop/bitworks/cloudflare.config.ts#L16-L45) |
| **Domains Bound** | `bitworkske.com` and `www.bitworkske.com` | [cloudflare.config.ts](file:///Users/koko/Desktop/bitworks/cloudflare.config.ts#L21) |
| **Rendering Strategy** | Hybrid SSR + Static/Cached RSC via `vinext` response store (`x-vinext-cache: HIT`, `x-nextjs-cache: HIT`). However, major templates (`DigisLandingPage.tsx`, `ServicePageClient.tsx`, `HireDeveloperTemplate.tsx`, `StudioNavShell.tsx`, `Footer.tsx`) are full `'use client'` trees hydrated on the client, and `sitemap-index.xml` / `sitemap/[segment]` run `force-dynamic`. | [DigisLandingPage.tsx](file:///Users/koko/Desktop/bitworks/app/components/landing/DigisLandingPage.tsx#L1), [ServicePageClient.tsx](file:///Users/koko/Desktop/bitworks/app/services/[slug]/ServicePageClient.tsx#L1) |
| **Metadata Emission** | `htmlLimitedBots: /.*/` enabled in `next.config.ts` so `generateMetadata()` emits synchronously in `<head>` instead of streaming `<title>`/`<meta>` into `<body>`. Confirmed working on live production. | [next.config.ts](file:///Users/koko/Desktop/bitworks/next.config.ts#L7) |

---

## 2. Routing & Page-Generation Architecture

BitWorks operates a large multi-template App Router tree combining curated editorial pages with extensive static/programmatic registries totaling **2,637 sitemap entries (2,634 unique URLs)**:

| Route Pattern | Template / Source File | Data Source | URL Count / Scope |
| --- | --- | --- | --- |
| `/` | [app/page.tsx](file:///Users/koko/Desktop/bitworks/app/page.tsx) → [DigisLandingPage.tsx](file:///Users/koko/Desktop/bitworks/app/components/landing/DigisLandingPage.tsx) | [landing-data.ts](file:///Users/koko/Desktop/bitworks/app/components/landing/landing-data.ts), [company-stats.ts](file:///Users/koko/Desktop/bitworks/lib/company-stats.ts) | 1 (Root Kenya/EA homepage) |
| `/services/[slug]` | [app/services/[slug]/page.tsx](file:///Users/koko/Desktop/bitworks/app/services/[slug]/page.tsx) → [ServicePageClient.tsx](file:///Users/koko/Desktop/bitworks/app/services/[slug]/ServicePageClient.tsx) | [app/data/services.tsx](file:///Users/koko/Desktop/bitworks/app/data/services.tsx), [lib/services-data.ts](file:///Users/koko/Desktop/bitworks/lib/services-data.ts) | 5 canonical + 4 Kenya flagship (`-kenya`) + sub-services & aliases |
| `/locations/[slug]` | [app/locations/[slug]/page.tsx](file:///Users/koko/Desktop/bitworks/app/locations/[slug]/page.tsx) | [lib/locations-data.ts](file:///Users/koko/Desktop/bitworks/lib/locations-data.ts) | 8 East Africa city hubs (`nairobi`, `mombasa`, `kisumu`, `nakuru`, `eldoret`, `kampala`, `kigali`, `dar-es-salaam`) |
| `/[slug]` (Root Catch-All!) | [app/[slug]/page.tsx](file:///Users/koko/Desktop/bitworks/app/[slug]/page.tsx) | Resolves 4 registries in priority order: `services.tsx`, `seo-landings` (12), `hire-developers` (150), `custom-landings` (200) | **362+ root URLs** — *including duplicate HTTP 200 mirrors of every `/services/*` slug!* |
| `/[slug]/[city]` | [app/[slug]/[city]/page.tsx](file:///Users/koko/Desktop/bitworks/app/[slug]/[city]/page.tsx) → `CityLandingClient.tsx` | `services.tsx` × `cities.ts` (4 active cities: Nairobi, Mombasa, Kisumu, Kampala) | Programmatic city-service combinations (e.g., `/custom-software-development/nairobi`, `/website-development-kenya/nairobi`) |
| `/solutions/[slug]` & `/offers/[slug]` | [app/solutions/[slug]/page.tsx](file:///Users/koko/Desktop/bitworks/app/solutions/[slug]/page.tsx), `app/offers/[slug]/page.tsx` | `lib/solutions-data.ts`, `lib/offers-data.ts` | Curated vertical solutions (e.g., `/solutions/sacco-software-kenya`) & fixed-price sprints |
| `/pricing` & `/pricing/[slug]` | `app/pricing/page.tsx`, `app/pricing/[slug]/page.tsx` | [lib/pricing-subpages-data.ts](file:///Users/koko/Desktop/bitworks/lib/pricing-subpages-data.ts) | Pricing hub + 14 sub-pricing pages (`/pricing/website`, `/pricing/ecommerce-website`, etc.) |
| `/website-design/[business]` | [app/website-design/[business]/page.tsx](file:///Users/koko/Desktop/bitworks/app/website-design/[business]/page.tsx) | `app/data/businessLandings/*` | 15 trade/business website pages linked sitewide in Footer |
| `/portfolio/[id]` & `/case-studies/[slug]` | `app/portfolio/[id]/page.tsx`, `app/case-studies/[slug]/page.tsx` | [app/data/projects.ts](file:///Users/koko/Desktop/bitworks/app/data/projects.ts) (16 projects + D1) & [lib/case-studies-data.ts](file:///Users/koko/Desktop/bitworks/lib/case-studies-data.ts) (4 flagship) | **Parallel duplicate case-study architectures** (22 URLs in `portfolio.xml`) |
| `/cost/[item]`, `/compare/*`, `/build/*`, `/errors/*`, `/compliance/*`, `/glossary/*` | `app/{section}/...` | `data/*.ts` validated via `lib/programmatic/loader.ts` | **1,355+ programmatic technical reference pages** in `programmatic.xml` |
| `/us/*` & `/uk/*` (Excluded in Phase 1) | `app/us/*`, `app/uk/*` | `international-squads-data.ts`, `geoServices.ts`, `hire-developers`, `custom-landings`, `businessLandings` | **746 URLs** in `us-uk.xml` |
| `/ngo/*`, `/tools/*`, `/blog/*`, `/about/*`, `/reviews`, `/contact`, `/get-a-quote`, `/book-a-call`, `/free-technical-audit` | Dedicated App Router pages | Static TypeScript data + D1 (`blog`, `portfolio`, `leads`) | Core trust, NGO, utility & conversion routes |

---

## 3. Core SEO Subsystem Audit Summary

### 3.1 Metadata & Canonicals
- **Root Layout ([app/layout.tsx](file:///Users/koko/Desktop/bitworks/app/layout.tsx#L28-L55)):** Sets `metadataBase: new URL('https://www.bitworkske.com')`, default brand title/description/OG/Twitter, and **no longer sets a global `alternates.canonical`** (resolving an older canonical-bleed bug from Dec 2026).
- **Shared Helper ([lib/seo.ts](file:///Users/koko/Desktop/bitworks/lib/seo.ts)):** Newer pages (`/locations/*`, `/solutions/*`, `/about/team`, `/reviews`, `/pricing/*`) use `buildPageMetadata()` to emit explicit self-referencing canonicals, robots directives, OG, and Twitter cards.
- **Legacy Metadata Pattern:** Older templates (`app/page.tsx`, `app/services/[slug]/page.tsx`, `app/[slug]/page.tsx`, `app/website-design/[business]/page.tsx`) construct metadata manually—leading to inconsistent `robots` tags, duplicated `keywords` meta tags, and inconsistent OG image paths (`/images/og/og-default.jpg` vs `/images/og-image.png` vs `/images/business-landings/*`).
- **Root-to-Service Canonical Leakage:** `app/[slug]/page.tsx` serves every service ID at `/{slug}` with `HTTP 200` and sets `<link rel="canonical" href="https://www.bitworkske.com/services/{id}">`, rather than issuing a clean `301` redirect.

### 3.2 Structured Data (JSON-LD)
- **Global Graph ([app/layout.tsx](file:///Users/koko/Desktop/bitworks/app/layout.tsx#L62-L115)):** Injects an `@graph` containing `Organization` (`@id: ...#organization`) and `LocalBusiness` (`@id: ...#localbusiness`) into `<head>` on **every page**.
- **Critical Conflicts Observed Live:**
  1. `lib/business-info.ts` uses `sameAs: 'https://www.linkedin.com/company/bitworkske/?viewAsMember=true'` (invalid admin preview parameter).
  2. `app/page.tsx` injects a **duplicate** `Organization` JSON-LD with broken `logo: 'https://www.bitworkske.com/images/logo.png'` (**HTTP 404**) and wrong LinkedIn slug (`linkedin.com/company/bitworks`), plus an **invisible `FAQPage` JSON-LD** whose 5 questions do not exist in the visible DOM.
  3. `app/[slug]/page.tsx` injects duplicate `Organization` JSON-LD referencing `https://www.bitworkske.com/logo.png` (**HTTP 404**); `app/website-design/[business]/page.tsx` references `https://www.bitworkske.com/images/logo.png` (**HTTP 404**).
  4. Legal entity name conflicts across schemas: `BitWorks Digital Agency` (`app/layout.tsx` / `lib/business-info.ts`) vs `BitWorks Software Limited` (`app/locations/[slug]/page.tsx`, `app/solutions/[slug]/page.tsx`, `lib/sitemap-html.ts`).
  5. **No `WebSite` schema** is emitted on the homepage.

### 3.3 XML Sitemaps & Robots
- **Sitemap Rewrite:** `next.config.ts` rewrites `/sitemap.xml` → `/sitemap-index.xml`.
- **Segmented Sitemap Index ([app/sitemap-index.xml/route.ts](file:///Users/koko/Desktop/bitworks/app/sitemap-index.xml/route.ts), [lib/sitemap-segments.ts](file:///Users/koko/Desktop/bitworks/lib/sitemap-segments.ts)):** Dynamically serves **8 sub-sitemaps** totaling **2,637 entries / 2,634 unique URLs** (`core`: 21, `services-offers`: 57, `us-uk`: 746, `portfolio`: 22, `tools`: 8, `guides-blog`: 34, `ngo-me`: 19, `programmatic`: 1,730).
- **Content-Negotiated Sitemap HTML:** `shouldServeHtmlSitemap()` serves styled HTML to human browsers and XML to crawlers (`Vary: Accept, User-Agent, Sec-Fetch-Dest`, `Cache-Control: private, no-store, max-age=0`).
- **Robots Conflict:** `app/robots.ts` explicitly allows AI bots (`GPTBot`, `ClaudeBot`, `Google-Extended`, `PerplexityBot`, etc.) and `/llms.txt`, **but Cloudflare Managed Content prepends conflicting `Disallow: /` blocks** for `GPTBot`, `ClaudeBot`, `Google-Extended`, `Amazonbot`, `Applebot-Extended`, `meta-externalagent`, `cohere-ai`, and `GoogleOther` plus `Content-Signal: search=yes,ai-train=no,use=reference`.

### 3.4 Internal Linking, Navigation & Media Optimization
- **Header Navigation ([StudioNavShell.tsx](file:///Users/koko/Desktop/bitworks/app/components/nav/StudioNavShell.tsx), [navConfig.ts](file:///Users/koko/Desktop/bitworks/app/components/nav/navConfig.ts)):** Renders desktop mega-menu links **only inside React client state** (`{currentMega && ...}`), so SSR HTML sent to search engines contains only **5–7 `<nav>` `<a>` links** (Logo, Pricing, Book a Call, Get a Quote, Mobile Phone). Worse, `/services/website-development-kenya` and `/locations/nairobi` are omitted from both Header and Footer!
- **Footer ([Footer.tsx](file:///Users/koko/Desktop/bitworks/app/components/Footer.tsx)):** Injects 15 trade links (`/website-design/plumbers` through `restaurants`) sitewide while omitting `/services/website-development-kenya` and `/locations/nairobi`.
- **Media Optimization:** `next.config.ts` enables `image/avif` and `image/webp` with `@vinext/cloudflare/images/images-optimizer`. `next/image` is used on primary templates, though `public/images/penta-o sacco mobile app.svg` contains spaces in its filename, `ServicePageClient.tsx` reuses mismatched screenshots (`savingsdetails.png` for AgriTech; `haoswipe2.png` for Influencer Campaign Manager), and 12 of 16 portfolio items in `app/data/projects.ts` use generic OG banners instead of real UI screenshots.

### 3.5 Regional Routing & Analytics
- **Regional Pages:** `/us/*` and `/uk/*` are served cleanly with `HTTP 200` (legacy IP-based `307` redirects were removed and replaced with a non-blocking client banner in [GeoBanner.tsx](file:///Users/koko/Desktop/bitworks/app/components/GeoBanner.tsx)).
- **Analytics & Conversion Tracking:** [AnalyticsAndConsent.tsx](file:///Users/koko/Desktop/bitworks/app/components/AnalyticsAndConsent.tsx) and [lib/analytics.ts](file:///Users/koko/Desktop/bitworks/lib/analytics.ts) implement GA4 Consent Mode v2 and custom event helpers (`generate_lead`, `whatsapp_click`, `tel_click`, `book_call_click`, `schedule_confirmed`, `lead_magnet_submit`, `tool_calculation`, `capability_pack_download`), **but `NEXT_PUBLIC_GA4_ID` is empty in production—so zero GA4 script loads on live pages.**

---

## 4. Rendered Production Website vs. Source Code Comparison

Live inspection on 2026-12-25 compared against local `HEAD` (`b739186`) and `origin/main` (`d929a74`) revealed specific alignment and divergence points:

| Check | Local Source (`HEAD` `b739186`) | Live Production (`www.bitworkske.com`) | Status & Impact |
| --- | --- | --- | --- |
| **Deployment Parity (`htmlLimitedBots`, `COMPANY_STATS` fix, `middleware.ts` 410/301)** | Present in local commits `a06cc64`–`b739186` (ahead of `origin/main` `d929a74`) | **Live!** Metadata emits cleanly in `<head>`, `/custom-software-development/cairo` returns `410`, `/thika` redirects `301` → `/nairobi`, and `-51+` epoch bug is absent (`© 2021 - 2026`). | Local `main` was deployed to Cloudflare Workers without yet pushing commits to `origin/main` (git remote drift risk). |
| **HTTP → HTTPS on `www` subdomain** | `middleware.ts` canonicalizes `bitworkske.com` → `https://www.bitworkske.com` but does **not** check `x-forwarded-proto === 'http'` for `www.bitworkske.com`. | **`http://www.bitworkske.com/` serves `HTTP/1.1 200 OK` over plaintext HTTP** (no 301 redirect; no `Strict-Transport-Security` header). | **P0 Production Defect:** Cloudflare "Always Use HTTPS" and HSTS are missing/inactive on `www`. |
| **`robots.txt` Directives** | `app/robots.ts` explicitly sets `Allow: /` and `Allow: /llms.txt` for `GPTBot`, `ClaudeBot`, `Google-Extended`, etc. | **Cloudflare Managed Content prepends `Disallow: /`** for 25+ AI/training crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`, `GoogleOther`, etc.) + `Content-Signal` header comments before `app/robots.ts` output. | **Edge/Origin Contradiction:** Cloudflare zone setting overrides source-code intent. |
| **GA4 Analytics Injection** | `AnalyticsAndConsent.tsx` conditionally injects `gtag.js` only if `NEXT_PUBLIC_GA4_ID` is defined. | **Zero GA4 script or Measurement ID (`G-*`) rendered** on any tested production URL. `.env.local` also lacks `NEXT_PUBLIC_GA4_ID`. | **P0 Measurement Blind Spot:** No live GA4 telemetry or conversion tracking. |
| **Security Headers** | `next.config.ts` sets `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`. | All 4 headers are present live (`x-vinext-cache: HIT`), **but `Strict-Transport-Security` (HSTS) is absent**. | Partially fixed since Dec 2; HSTS & HTTPS redirect still missing. |
| **Unverified Trust Badges Cleanup** | Cleaned in `DigisLandingPage.tsx`, `CompanyMarquee.tsx`, `PartnerLogos.tsx`, and `AboutClient.tsx`. | **Still live on all `/services/*` pages** via `ServicePageClient.tsx` (`OUR AWARDS` 8 SVG seals, 4 Clutch 5.0 reviews, `80+`/`4.9/5` on custom software) and `HireDeveloperTemplate.tsx` (`Top 1%`, `99.2%`, `60+`). | Incomplete migration creates stark credibility contradictions across templates. |
| **Nested `<main>` Landmarks** | `app/layout.tsx` wraps `{children}` in `<main id="main-content">`. | Live HTML contains **`2` `<main>` elements** on `/services/*`, `/locations/nairobi`, `/solutions/*`, and `/cost/*` because inner page components also emit `<main>`. | Accessibility & semantic HTML defect live across primary landing pages. |
| **Sitemap URL Volume** | `lib/sitemap-segments.ts` compiles 8 segments dynamically. | Live XML serves **2,637 entries (2,634 unique)** with **3 cross-sitemap duplicates** (`ngo-me` overlaps `tools` & `guides-blog`) and **94.0% programmatic + US/UK ratio**. | High index-bloat risk diluting authority of core Kenya pages. |
