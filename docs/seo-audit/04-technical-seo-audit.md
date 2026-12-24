# 04 — Technical SEO Audit & Issue Register (Deliverable H)

**Audit Date:** 2026-12-25  
**Target Domain:** `https://www.bitworkske.com/` (Cloudflare Workers via `vinext 1.4.9`)  
**Scope:** Crawling, indexability, protocol/host canonicalization, sitemaps, robots, Core Web Vitals & performance, HTML/semantic markup, and JSON-LD structured data across the 4 primary pages, 8 secondary pages, and site-wide dependencies.

---

## 1. Crawlability, Protocol & Indexing Audit

### 1.1 Protocol, Host & Trailing-Slash Verification (Measured Live 2026-12-25)

| Test URL | Live Status | Location / Target | Cache / Security Notes | Verdict |
| --- | --- | --- | --- | --- |
| `http://bitworkske.com/` | `301 Moved Permanently` | `https://www.bitworkske.com/` | Single hop to canonical origin | **Pass** |
| `https://bitworkske.com/` | `301` | `https://www.bitworkske.com/` | Single hop via `middleware.ts` | **Pass** |
| **`http://www.bitworkske.com/`** | **`200 OK` (Plaintext HTTP!)** | *None — serves full HTML!* | `cache-control: private, max-age=0`, **no HSTS header** | **CRITICAL FAIL (P0)** |
| `https://www.bitworkske.com/` | `200 OK` (`HTTP/2`) | Canonical | `x-vinext-cache: HIT`, missing `Strict-Transport-Security` | **Partial Fail (Missing HSTS)** |
| `https://www.bitworkske.com/services/website-development-kenya/` | `308` | `/services/website-development-kenya` | Single hop strips trailing slash | **Pass** (308 permanent) |
| `https://www.bitworkske.com/services/custom-software-development/` | `308` | `/services/custom-software-development` | Single hop strips trailing slash | **Pass** |
| `https://www.bitworkske.com/locations/nairobi/` | `308` | `/locations/nairobi` | Single hop strips trailing slash | **Pass** |
| `https://www.bitworkske.com/automation-integration` | `308` | `/services/automation-integration` | Permanent redirect, **but 3 codebase files still link to old URL** | **Fix internal links** |
| `https://www.bitworkske.com/custom-software-development/thika` | `301` | `/custom-software-development/nairobi` | Middleware satellite consolidation working | **Pass** |
| `https://www.bitworkske.com/custom-software-development/cairo` | `410 Gone` | — | Pruned foreign doorway page returns clean 410 | **Pass** |
| `https://www.bitworkske.com/nonexistent-test-404-url-check` | `404 Not Found` | — | Emits `noindex, follow` cleanly | **Pass** |

### 1.2 Duplicate Root Service URLs (`HTTP 200` Instead of `301`)
`app/[slug]/page.tsx` resolves `getServiceById(slug)` directly at the root, causing live duplicate URLs with `HTTP 200`:
- `https://www.bitworkske.com/website-development-kenya` → `HTTP 200` (canonical points to `/services/website-development-kenya`)
- `https://www.bitworkske.com/custom-software-development` → `HTTP 200` (canonical points to `/services/custom-software-development`)
- `https://www.bitworkske.com/custom-software-development-kenya` → `HTTP 200` (canonical points to `/services/custom-software-development-kenya`)

Although cross-URL canonical tags exist, relying on canonical hints rather than `301` redirects wastes crawl budget and fragments equity across duplicate service routes.

### 1.3 XML Sitemaps & Index-Bloat Analysis (Measured Live 2026-12-25)

Live `https://www.bitworkske.com/sitemap.xml` (rewritten to `/sitemap-index.xml`) returns valid `application/xml` for Googlebot and styled HTML for browsers (`Vary: Accept, User-Agent, Sec-Fetch-Dest`, `Cache-Control: private, no-store, max-age=0`).

| Sub-Sitemap Segment | Live URL Count | Share of Site | Top `lastmod` Clusters | Key Hygiene Findings |
| --- | ---: | ---: | --- | --- |
| `core.xml` | 21 | 0.8% | `2026-12-07` (17) | Clean core pages + 8 East Africa locations. |
| `services-offers.xml` | 57 | 2.2% | `2026-12-07` (51) | **Lists both** `/services/custom-software-development` AND `/services/custom-software-development-kenya` (direct cannibalization). |
| `portfolio.xml` | 22 | 0.8% | `2026-12-07` (21) | Lists **both** `/portfolio/*` (16 projects incl. 12 stock-banner entries) AND `/case-studies/*` (4 flagship) = duplicate case-study URLs. |
| `tools.xml` | 8 | 0.3% | `2026-12-07` (8) | Clean utilities; 2 URLs duplicated in `ngo-me.xml`. |
| `guides-blog.xml` | 34 | 1.3% | `2026-08-15` (8), `2026-11-23` (4) | 1 URL (`/resources/me-systems-buyers-guide`) duplicated in `ngo-me.xml`. |
| `ngo-me.xml` | 19 | 0.7% | `2026-12-07` (19) | **3 cross-sitemap duplicates** (`/tools/sample-size-calculator`, `/tools/ngo-data-readiness-assessment`, `/resources/me-systems-buyers-guide`). |
| `us-uk.xml` | **746** | **28.3%** | `2026-12-07` (368), `2026-12-02` (326) | Heavy international volume including 324+ custom/hire clones; outside Phase 1 rewrite scope, flagged for site-wide crawl ratio impact. |
| `programmatic.xml` | **1,730** | **65.6%** | `2026-08-15` (1,355), `2026-12-02` (200) | Massive bulk programmatic footprint (including `drupal-web-development-services`, `joomla`, `magento`, `flask`, 1,355 identical `2026-08-15` timestamps, and unlinked orphan landings). |
| **TOTAL** | **2,637** *(2,634 unique)* | **100%** | — | **94.0% programmatic + US/UK vs. only 6.0% (158 unique) core/Kenya/editorial URLs.** |

**Additional Sitemap & Robots Findings:**
- `app/robots.ts` lists **both** `Sitemap: https://www.bitworkske.com/sitemap-index.xml` and `Sitemap: https://www.bitworkske.com/sitemap.xml` (redundant since `/sitemap.xml` rewrites to `/sitemap-index.xml`).
- `sitemap-index.xml` and `sitemap/[segment]` run `force-dynamic` with `Cache-Control: private, no-store, max-age=0` (613–1,638 ms response time per fetch). Serving cached XML (`public, s-maxage=3600`) to crawlers improves crawl efficiency.
- **Cloudflare `robots.txt` Contradiction:** Cloudflare Managed Content prepends `Disallow: /` for 25+ crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Amazonbot`, `Applebot-Extended`, `meta-externalagent`, `cohere-ai`, `GoogleOther`, `Google-CloudVertexBot`, etc.) + `Content-Signal: search=yes,ai-train=no,use=reference`, directly contradicting `app/robots.ts` (`Allow: /`, `Allow: /llms.txt`).

### 1.4 JavaScript Rendering, Navigation Crawlability & Orphan Risk
- **Positive:** `htmlLimitedBots: /.*/` in `next.config.ts` works live on Cloudflare Workers—all tested pages emit `<title>`, `<meta name="description">`, `<link rel="canonical">`, `<h1>`, and core text synchronously inside `<head>` and initial SSR `<body>`.
- **Critical Navigation Crawlability Gap:** `StudioNavShell.tsx` mounts desktop mega-menu panels only when `activeCluster` state is non-null (`{currentMega && ...}`). As a result, initial SSR HTML sent to search crawlers contains only **5 `<nav>` `<a>` links on `/`** and **7 on inner pages** (Logo, Pricing, Book a Call, Get a Quote, mobile tel, + 2 breadcrumb links). None of the service, solution, case study, tool, or location links inside the desktop header navigation exist in SSR HTML!
- **Hidden Tab Content on Homepage & Service Pages:**
  - On `/`, `DigisLandingPage.tsx` renders only 1 of 8 services (`activeServiceTab === 0`, AI & ML) and 1 of 6 tech categories (`activeTechCategory === 0`, Front-end) in SSR HTML via `<AnimatePresence mode="wait">`. Custom Software, Mobile Apps, Cloud, and Backend descriptions/links inside `#services` are absent from initial HTML!
  - On `/services/*`, `ServicePageClient.tsx` renders only 1 of `service.expertise` tabs in SSR HTML and hides all FAQ answers until clicked (`openFaq === index` initializes to `null`—so **zero FAQ answers exist in initial SSR HTML**, even though they are emitted in `FAQPage` JSON-LD!).
- **Orphan / Near-Orphan Primary & Secondary Pages:**
  - `/locations/nairobi`: **0 hardcoded inbound links** in `app/` or `lib/` (discoverable only via `/locations`).
  - `/services/website-development-kenya`: **only 2 codebase references** (`lib/locations-data.ts` [Nakuru only!] and `lib/pricing-subpages-data.ts`); **0 links** from `/`, Header, Footer, or `/locations/nairobi`.
  - `/hire-fintech-developers`, `/hire-financial-software-development-company`, `/multi-vendor-ecommerce-platform-developer-nairobi`, `/quarry-ballast-truck-weighbridge-ticketing-software-kenya`, `/power-bi-development-company`: **0 hardcoded inbound links** across the entire codebase.

---

## 2. Core Web Vitals & Performance Analysis

> [!NOTE]
> **Strict Separation of Field Data vs. Lab Data:**
> - **CrUX Field Data (Real-User CWV):** **Unavailable / Insufficient origin traffic** (`n/a` in prior CrUX lookup; anonymous PageSpeed Insights API returned HTTP `429` daily quota exceeded during 2026-12-25 probe). Therefore, **no page can be declared "passing Core Web Vitals"** until verified in Google Search Console's Core Web Vitals report or CrUX.
> - **Live Server & Payload Measurements (2026-12-25, `curl` 3-run median from Nairobi network):** Directly measured below.
> - **Historical Chrome DevTools Lab Baseline (2026-12-02, pre-`vinext` migration, commit `ac10bf6`):** Cited explicitly from [docs/audit/08-performance-report.md](file:///Users/koko/Desktop/bitworks/docs/audit/08-performance-report.md) for trend comparison; fresh mobile/desktop Lighthouse lab validation is required post-migration.

### 2.1 Live Server Response, HTML Payload & Asset Footprint (Measured 2026-12-25)

| Primary Page | Median TTFB | Total HTML Transfer | HTML Payload | Approx. Visible Words | JS Bundles | CSS Files | `<img>` Tags | Cache Status |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| `/` (Homepage) | **78 ms** | 169 ms | 259.3 KB | ~1,524 | 4 | 1 | 7 | `x-vinext-cache: HIT` |
| `/services/website-development-kenya` | **120 ms** | 216 ms | 250.4 KB | ~1,596 | 4 | 1 | 7 | Edge cached |
| `/services/custom-software-development` | **129 ms** | 225 ms | 273.0 KB | ~1,667 | 4 | 1 | 7 | Edge cached |
| `/locations/nairobi` | **126 ms** | 193 ms | 168.5 KB | **~329** *(~170 body)* | 4 | 1 | 2 | Edge cached |

### 2.2 Historical Chrome DevTools Lab Baseline (2026-12-02, Pre-`vinext`) & Active Code Bottlenecks

| Page | Dec 2 Lab LCP | Dec 2 Lab CLS | Dec 2 Lab TTFB | Dec 2 Mobile A11y | Current Codebase Bottlenecks Confirmed Active (2026-12-25) |
| --- | --- | --- | --- | --- | --- |
| `/` | **4,842 ms** *(Poor)* | 0.00 | 260 ms *(now 78 ms)* | 87 | Hero `opacity: 0` animation was removed on `/`, improving paint, **but** the entire 1,012-line `DigisLandingPage.tsx` + `framer-motion` + `HeroArchitectureShowcase` + `CaseShowcaseSection` still hydrates as one monolithic `'use client'` tree. `framer-motion` is NOT in `next.config.ts` `optimizePackageImports` (only `lucide-react` is listed). |
| `/services/custom-software-development` | **2,607 ms** *(NI)* | 0.00 | 416 ms *(now 129 ms)* | *Not measured* | **`ServicePageClient.tsx` line 111 STILL sets `<motion.h1 initial={{ opacity: 0, y: 25 }}>`** (blocks LCP hero headline paint until JS hydration!) + monolithic 1,306-line `'use client'` file + 8 inline custom SVG badges + white text on `#E5A83B` (`2.10:1` contrast fail). |
| `/services/website-development-kenya` | *Not measured* | *Unverified* | *120 ms (Dec 25)* | *Unverified* | Identical `ServicePageClient.tsx` LCP-blocking `<motion.h1 initial={{ opacity: 0 }}>` + 250 KB HTML payload + `#E5A83B` white-text contrast failure. |
| `/locations/nairobi` | *Not measured* | *Unverified* | *126 ms (Dec 25)* | *Unverified* | Server-rendered page with lightweight layout (good speed architecture), **but** nested `<main>` landmark and thin content. |

**Font & Image Optimization Notes:**
- Three Google Font families (`Open Sans` 4 weights, `Montserrat` 4 weights, `JetBrains Mono` 4 weights) are preloaded via HTTP `Link` headers with `display: 'swap'`. Trimming unused weights or deferring `JetBrains Mono` lowers above-the-fold font transfer on Kenyan 3G/4G networks.
- `og-default.jpg` is **516 KB** and `logo-full-transparent.png` is **294 KB** (`333 ms` fetch). Compressing both assets improves social preview load and brand asset weight.
- `public/images/penta-o sacco mobile app.svg` contains spaces in its filename (poor URL hygiene).

---

## 3. HTML & Semantic Structure Audit

| Semantic Element | `/` (Homepage) | `/services/website-development-kenya` | `/services/custom-software-development` | `/locations/nairobi` |
| --- | --- | --- | --- | --- |
| **Unique `<title>` in `<head>`** | Yes (74 chars — slightly long) | Yes (57 chars — keyword stuffed) | Yes (53 chars — clean, competes w/ `-kenya`) | Yes (56 chars — good) |
| **Meta Description in `<head>`** | Yes (196 chars — **exceeds ~155–160 limit**, truncated in SERPs) | Yes (152 chars — good length) | Yes (186 chars — **exceeds ~160 limit**) | Yes (146 chars — good length) |
| **Single `<h1>`** | Yes (1) | Yes (1 — colon-stuffed) | Yes (1 — clean) | Yes (1 — clean) |
| **Logical H2/H3 Hierarchy** | **Fail:** First `<h2>` is inside hero widget (`Deterministic LLM & Vector Pipelines`); `CaseShowcaseSection` jumps from `<h2>` to `<h4>` on secondary cards! | **Fail:** 14 `<h2>`s with ALL-CAPS boilerplate & exact H1 stuffed 3×; empty `TESTIMONIALS` `<h2>` section; `<h4>` skip in cases grid. | **Fail:** 14 `<h2>`s with ALL-CAPS boilerplate; empty `TESTIMONIALS` `<h2>` section; `<h4>` skip in cases grid. | **Pass** (3 clean H2s, though thin content) |
| **`<main>` Landmark Count** | 1 (**Pass**) | **2 (FAIL — nested `<main>`)** | **2 (FAIL — nested `<main>`)** | **2 (FAIL — nested `<main>`)** |
| **Image `alt` Text** | 7/7 non-empty (0 missing) | 7/7 non-empty (but 2 images depict **wrong projects**!) | 7/7 non-empty (but 2 images depict **wrong projects**!) | 2/2 non-empty |
| **Favicon & Site Identity** | `/favicon.ico` returns 200, **but `<head>` emits zero `<link rel="icon">`, `<link rel="apple-touch-icon">`, or web manifest** (`public/` has leftover `favicon copy.png`, `favicon1.ico`, `favicon2.ico`). | Same | Same | Same |
| **Form Labels & Accessibility** | Properly associated `<label htmlFor>` fields; missing privacy policy notice next to submit button. | Links to `/contact` (no inline form); `#E5A83B` white-text button fails WCAG contrast (`2.10:1`). | Same as Website Dev page. | Links to `/get-a-quote?city=nairobi`; no direct phone/WhatsApp block in page body. |

---

## 4. Structured Data (JSON-LD) Audit & Corrected Examples

### 4.1 Live JSON-LD Defects Identified
1. **Duplicate & Broken `Organization` Schema on `/`:** `app/layout.tsx` emits `@graph` (`Organization` + `LocalBusiness`), AND `app/page.tsx` emits a second `Organization` pointing to `https://www.bitworkske.com/images/logo.png` (**HTTP 404**) and wrong LinkedIn URL (`https://www.linkedin.com/company/bitworks`).
2. **Broken `sameAs` Parameter Site-Wide:** `lib/business-info.ts` sets `https://www.linkedin.com/company/bitworkske/?viewAsMember=true` — leaking an admin preview query string into JSON-LD on every page of the website.
3. **Invisible / Contradictory `FAQPage` Schema on `/`:** `app/page.tsx` emits 5 FAQ questions (quoting `KSh 25,000–50,000 / £199/mo / $249/mo`) that **are not rendered anywhere visually on the homepage**, violating Google structured data policies.
4. **Hidden FAQ Answers on `/services/*`:** `FAQPage` JSON-LD emits answers while `ServicePageClient.tsx` omits all FAQ answer text from SSR HTML until clicked (`openFaq === null`).
5. **Broken `/logo.png` & `/images/logo.png` Across Templates:** `app/[slug]/page.tsx` (150+ hire pages + 12 SEO landings) references `https://www.bitworkske.com/logo.png` (**HTTP 404**), and `app/website-design/[business]/page.tsx` (15 business pages) references `https://www.bitworkske.com/images/logo.png` (**HTTP 404**).
6. **Legal Entity Name Drift:** `app/layout.tsx` uses `BitWorks Digital Agency`, while `app/locations/[slug]/page.tsx` and `app/solutions/[slug]/page.tsx` hardcode `BitWorks Software Limited`.
7. **Missing `WebSite` Schema:** No `WebSite` entity exists on `/` linking the site identity to `#organization`.
8. **Global `LocalBusiness` Placement & Street Address Caution:** `LocalBusiness` is injected on every page globally (including US/UK and technical glossary pages) with `streetAddress: "Westlands, Nairobi"` and geo coordinates `(-1.2683, 36.8044)`. Until a physical customer-facing Westlands street address is confirmed, `LocalBusiness` should either reflect confirmed area-served service-area facts without a fabricated street address or be scoped appropriately and tied cleanly to `#organization`.

> **Policy Reminder:** Adding or fixing JSON-LD improves entity clarity and Rich Results eligibility, **not** guaranteed rich snippets or direct ranking boosts. Self-serving reviews/ratings (`AggregateRating`) for BitWorks itself must never be added to `Organization` or `LocalBusiness` schema.

### 4.2 Corrected Root Graph Example (Homepage `/` — Consolidates `Organization` + `WebSite`)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.bitworkske.com/#organization",
      "name": "BitWorks",
      "legalName": "{{CONFIRM_BRS_LEGAL_NAME}}",
      "url": "https://www.bitworkske.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.bitworkske.com/images/branding/logo-full-transparent.png"
      },
      "email": "hello@bitworkske.com",
      "telephone": "+254707615535",
      "sameAs": [
        "https://www.linkedin.com/company/bitworkske/",
        "https://www.instagram.com/bitworkske/",
        "https://x.com/bitworkske"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+254707615535",
        "email": "hello@bitworkske.com",
        "contactType": "sales",
        "areaServed": ["KE", "UG"],
        "availableLanguage": ["English", "Swahili"]
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://www.bitworkske.com/#website",
      "url": "https://www.bitworkske.com",
      "name": "BitWorks",
      "publisher": {
        "@id": "https://www.bitworkske.com/#organization"
      },
      "inLanguage": "en-KE"
    }
  ]
}
```
*(Validate all updated JSON-LD with Google's Rich Results Test and the Schema.org Markup Validator immediately after deployment.)*

---

## 5. Deliverable H — Technical SEO Issue Register

| ID | Description | Affected URL(s) | Evidence (Measured 2026-12-25) | Severity | Business Impact | Recommended Fix | Complexity | Validation Method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **TECH-01** | Plaintext `http://www.bitworkske.com/` serves `HTTP 200` without redirecting to HTTPS + missing HSTS header | `http://www.bitworkske.com/*` (site-wide) | `curl -I http://www.bitworkske.com/` → `HTTP/1.1 200 OK`; `https://www.bitworkske.com/` omits `Strict-Transport-Security`. | **P0 Critical** | Duplicate HTTP/HTTPS indexation risk, browser security warnings, lost trust. | Enable Cloudflare **"Always Use HTTPS"** + HSTS header (`max-age=31536000; includeSubDomains`) and add HTTP→HTTPS check in `middleware.ts`. | Low | `curl -I http://www.bitworkske.com/` returns `301` → `https://www.bitworkske.com/` and HTTPS returns `strict-transport-security`. |
| **TECH-02** | Zero GA4 analytics script deployed in production | Site-wide (all URLs) | Live HTML scan returned `GA4 IDs: []`; `.env.local` lacks `NEXT_PUBLIC_GA4_ID`; returning-consent race condition in `AnalyticsAndConsent.tsx`. | **P0 Critical** | Complete blindness on organic leads, WhatsApp clicks, phone clicks, and SEO ROI. | Configure verified `NEXT_PUBLIC_GA4_ID` in Cloudflare Workers env vars; fix returning-consent initialization order in `AnalyticsAndConsent.tsx`. | Low | GA4 Realtime + DebugView verify `page_view`, `generate_lead`, `whatsapp_click`, `tel_click`. |
| **TECH-03** | Duplicate/broken `Organization` JSON-LD (`/images/logo.png` 404, `/logo.png` 404, `?viewAsMember=true`) + invisible homepage `FAQPage` JSON-LD | `/`, `/{slug}` (162+ pages), `/website-design/*` (15 pages), site-wide `layout.tsx` | `curl /images/logo.png` → `404`; `curl /logo.png` → `404`; homepage has 2 `Organization` blocks + 5 unseen FAQs; `viewAsMember` appears 3× on `/`. | **P0 Critical** | Entity confusion for Google & AI engines; structured data policy violation on hidden FAQs. | Remove duplicate `Organization` & hidden `FAQPage` from `app/page.tsx`; add `WebSite` schema; fix logo URLs to `/images/branding/logo-full-transparent.png`; strip `?viewAsMember=true`; unify legal entity name. | Low | Rich Results Test + Schema Markup Validator + `curl` grep checks (`0` 404 schema assets). |
| **TECH-04** | Desktop navigation mega-menu links absent from SSR HTML + primary Kenya pages omitted from Nav & Footer | Site-wide (`StudioNavShell.tsx`, `navConfig.ts`, `Footer.tsx`) | Live SSR `<nav>` contains only **5 `<a>` links on `/`**. `/services/website-development-kenya` has 0 nav/footer links; `/locations/nairobi` has 0 hardcoded inbound links. | **P0 Critical** | Starves primary commercial pages of internal link equity and crawler discovery. | Render top-level navigation links (or crawlable HTML anchor structure) in SSR DOM; add `/services/website-development-kenya` and `/locations/nairobi` to Header & Footer. | Medium | View-source / `curl` check confirming all core service & location `<a>` links exist in SSR HTML without JS interaction. |
| **TECH-05** | Direct 1:1 cannibalization & duplicate root service `HTTP 200` routes | `/services/custom-software-development` vs `/services/custom-software-development-kenya`; `/website-development-kenya`, `/custom-software-development` (root `200`) | All return `HTTP 200`; both custom software variants are in `services-offers.xml` & `navConfig.ts` with 5× pricing mismatch. | **P0 Critical** | Splits ranking signals and confuses buyers with contradictory prices. | Redirect root `/{service}` duplicates `301` → `/services/{service}` in `middleware.ts`; resolve `/services/custom-software-development-kenya` consolidation per Doc `09` (after GSC export check). | Medium | `curl -I` confirms `301`; single canonical entry in `services-offers.xml`. |
| **TECH-06** | Nested `<main>` landmarks (`<main>` count = 2) + missing `<link rel="icon">` / manifest | `/services/*`, `/locations/nairobi`, `/solutions/*`, `/cost/*` | Live HTML shows `<main> cnt: 2` (`app/layout.tsx` wraps inner `<main>`). `<head>` lacks icon/apple-touch-icon links. | **P1 High** | WCAG accessibility landmark error; suboptimal mobile/SERP favicon declaration. | Replace inner `<main>` with `<div>` in `ServicePageClient.tsx`, `locations/[slug]`, `solutions/[slug]`, `cost/[item]`; add `icons` & `manifest` in `app/layout.tsx`. | Low | Lighthouse Accessibility check (`landmark-no-duplicate-main` passes); HTML check confirms `<main> cnt: 1`. |
| **TECH-07** | Cloudflare Managed `robots.txt` conflicts with `app/robots.ts` | `/robots.txt` | Cloudflare prepends `Disallow: /` for `GPTBot`, `ClaudeBot`, `Google-Extended`, etc., contradicting `app/robots.ts` `Allow: /`. | **P1 High** | Conflicting crawler permissions affect AI search/grounding reliability; redundant duplicate `Sitemap:` lines. | Align Cloudflare AI Crawl Control rules with chosen policy; remove redundant `/sitemap.xml` duplicate line in `app/robots.ts`. | Low | `curl https://www.bitworkske.com/robots.txt` shows zero conflicting User-agent blocks. |
| **TECH-08** | LCP-blocking `opacity: 0` hero animation on `/services/*` + monolithic `'use client'` hydration + hidden tab/FAQ SSR content | `/`, `/services/website-development-kenya`, `/services/custom-software-development` | `ServicePageClient.tsx:111` animates `<h1>` from `opacity: 0`; `openFaq === null` hides FAQ answers from SSR HTML; homepage `#services` hides 7/8 services from SSR HTML; `framer-motion` omitted from `optimizePackageImports`. | **P1 High** | Slower mobile LCP on Kenyan 3G/4G; Googlebot misses 7/8 homepage services and all `/services/*` FAQ answers in initial HTML. | Remove `opacity: 0` on above-the-fold H1s; split server/client hero shells; add `framer-motion` to `optimizePackageImports`; render service summaries & FAQ answers in crawlable HTML (CSS collapse rather than unmounting). | Medium | Fresh Mobile Lighthouse trace (target LCP `< 2.5s`) + `curl` SSR text presence verification. |
| **TECH-09** | Sitemap bloat (94.0% programmatic + US/UK), 3 cross-sitemap duplicates & uncached dynamic XML | `/sitemap-index.xml`, `/sitemap/*.xml` | 2,637 URLs total (1,730 programmatic + 746 US/UK vs 158 core Kenya); 3 duplicate URLs in `ngo-me.xml`; `no-store` header (`613–1,638 ms`). | **P1 High** | Crawl-budget dilution and index-quality drag on core Kenyan commercial pages; slower sitemap fetches. | Remove 3 cross-sitemap duplicates; add short CDN caching (`s-maxage=3600`) for bot XML responses; audit/prune thin programmatic pages in Phase 2 after GSC export. | Medium | Sitemap XML parser confirms 0 duplicates across segments, `< 200 ms` cached fetch, and 100% HTTP `200` canonical URLs. |
| **TECH-10** | Internal links pointing to `308`-redirecting `/automation-integration` + broken `#` live URL on HaoSwipe + spaces in image filename | `ClientGeoRouter.tsx`, `seo-landings/professional-business-automation-*`, `projects.ts` | 3 files link to `/automation-integration` (308); `projects.ts` uses `/images/penta-o sacco mobile app.svg` and `liveUrl: '#'`. | **P2 Medium** | Unnecessary redirect hops and broken portfolio UI link. | Update internal links to `/services/automation-integration`; rename SVG filename without spaces; replace `#` liveUrl with real URL or omit button. | Low | Internal link crawl confirms 0 internal 301/308 links; asset returns `200`. |
| **TECH-11** | Git remote parity drift (`HEAD` ahead of `origin/main` by 5 commits) | Repository / CI hygiene | Local `main` (`b739186`) deployed to Workers while `origin/main` sits at `d929a74`. | **P2 Medium** | Risk of accidental rollback or overwritten fixes on future deploys. | Push verified `main` commits to `origin/main` before starting Phase 2 SEO implementation branch. | Low | `git status` and `git log origin/main..HEAD` show zero unpushed drift. |
