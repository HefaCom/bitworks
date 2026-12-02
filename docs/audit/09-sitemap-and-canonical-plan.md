# 09 — Sitemap, Canonical & Hreflang Plan

**Summary:** The current single `sitemap.xml` (`2,491` entries) mixes 2,400+ low-value programmatic URLs with duplicate and redirecting blog posts while omitting 362 live pages (portfolio, sub-services, legal, regional hubs). Restructure `app/sitemap.ts` into a **segmented Sitemap Index** of clean, canonical, HTTP `200`-only URLs, remove the root-layout canonical default from `app/layout.tsx`, stop IP-based `307` redirects, and restrict `hreflang` strictly to genuine multi-region equivalents.

---

## 1. Current State vs. Target Sitemap Architecture

### Current Defects (Measured in `02-crawl-inventory.csv`)
1. Monolithic 485 KB `/sitemap.xml` (`2,491` `<url>`s) prevents section-level indexation diagnostics in Google Search Console.
2. **1,405 URLs** share `2026-08-15T00:00:00.000Z` and **1,014 URLs** share `2026-11-10T06:13:52.000Z` (`97.1%` identical timestamps); **45** `businessLandings` emit `new Date()` dynamically on every build/request (`app/sitemap.ts:219-241`).
3. **2 duplicate URLs** (`/blog/how-much-does-a-website-cost-in-kenya-2026`, `/blog/setting-up-google-business-profile-kenyan-business`) that also return **301** redirects (`sitemap` must never list non-200 URLs).
4. Emits `<priority>` and `<changefreq>` tags ignored by Google.
5. Omits `/portfolio/*`, `/services/*` sub-services, `/us/services/*`, `/uk/services/*`, `/privacy`, `/terms`, `/cookies`, `/shop/*`, and live D1 blog posts.

### Target Sitemap Index (`/sitemap-index.xml`)
Implement Next.js App Router `generateSitemaps()` (or explicit route handlers) producing section-scoped sitemaps so Search Console isolates indexation rates per cluster:

| Sitemap File | Contents | Inclusion Rule |
| --- | --- | --- |
| `/sitemap-core.xml` | `/`, `/about`, `/services`, `/portfolio`, `/blog`, `/contact`, `/pricing`, `/book-a-call`, `/get-a-quote`, `/ngo`, `/privacy`, `/terms` | Static commercial & trust pages; exclude `/shop/success`, `/admin/*`. |
| `/sitemap-services-offers.xml` | `/services/*` (canonical + upgraded services), `/offers/*`, `/pricing/*`, `/solutions/*`, `/website-design/*` (KE only) | HTTP `200`, self-canonical, meets page quality gate (`>= 600` unique words). |
| `/sitemap-us-uk.xml` | `/us`, `/uk`, `/us/*` & `/uk/*` core service, squad-hiring, and compliance pages | **Strictly USD/GBP buyer pages only.** Zero Kenya/M-Pesa/SACCO/Matatu clones. |
| `/sitemap-portfolio.xml` | Verified case studies (`/portfolio/pentao-sacco`, `/portfolio/haoswipe-real-estate`, `/portfolio/mediconsult`, `/portfolio/agritech-analytics`, verified D1 cases) | Only real projects with verified screenshots/outcomes (exclude stock-photo placeholders). |
| `/sitemap-tools.xml` | `/tools`, `/tools/mpesa-fee-calculator`, `/tools/payroll-calculator`, `/tools/daraja-error-decoder`, plus Wave 2/3 tools | Server-rendered metadata + self-canonical + guide content. |
| `/sitemap-guides-blog.xml` | Published blog posts (D1 + static, deduplicated, excluding 301 slugs), `/compare/*` (real vendors only), `/build/*` & `/errors/*` (upgraded/indexed subset only) | Only entities passing `13-programmatic-content-governance.md` quality gates. |
| `/sitemap-ngo-me.xml` | `/ngo`, `/ngo/capability-statement`, `/ngo/procurement-and-registration`, `/solutions/ngo-*`, `/offers/me-*`, `/pricing/me-*`, `/compare/kobotoolbox-*` | Added progressively as Waves 1–3 ship. |

### `lastmod` Rules
- Omit `priority` and `changefreq` completely.
- Compute `lastmod` only from **actual content modification timestamps** (D1 `updated_at` / `dateModified` for blog & portfolio; per-file git commit timestamp for static/data pages; never `new Date()`).
- Ensure **zero** `301`/`308`/`404`/`410`/`noindex` URLs appear in any sitemap.

---

## 2. Canonical Rules

| Page Category | Current Canonical Behavior | Target Rule |
| --- | --- | --- |
| **Root Layout (`app/layout.tsx`)** | Hardcodes `alternates.canonical: 'https://www.bitworkske.com'` globally, poisoning every page without an explicit override (`/tools/*`, `/privacy`, `/terms`, `/cookies`, `/shop`). | **Delete `alternates` from `app/layout.tsx`.** Every page/route must explicitly set its own canonical via a shared `buildPageMetadata()` helper. |
| **Homepage (`/`) & Geo Homes (`/us`, `/uk`)** | Self-canonical on each, BUT `middleware.ts` 307-redirects US/UK IPs off `/` to `/us` or `/uk`, and `ClientGeoRouter` redirects client-side. | Remove 307 redirects and `ClientGeoRouter`. `/` serves Kenya/East Africa homepage with self-canonical `https://www.bitworkske.com`; `/us` serves US squads with self-canonical `https://www.bitworkske.com/us`; `/uk` serves UK squads with self-canonical `https://www.bitworkske.com/uk`. |
| **Sub-services (`/services/{sub}`)** | Canonicalizes to parent service (e.g., `/services/mobile-app-development` → `/services/mobile-app-development`? Wait: `mobile-app-development` is self-canonical, whereas `/services/business-intelligence-dashboards` canonicalizes to `/services/data-analytics-ai`). | Any page that is its own commercial target (e.g., `/services/mobile-app-development`, `/services/mpesa-integration-kenya`) must be **self-canonical**. Sub-anchors without standalone content should link to `#section` anchors on the parent page instead of generating separate URLs. |
| **Service Alias Slugs (`/{service}` vs `/services/{service}`)** | `custom-software-development` and `seo-optimization` serve HTTP `200` at root with canonical to `/services/*`, while 5 others 308-redirect. | Issue permanent `301`/`308` redirects from ALL root service aliases to `/services/{service}` and remove root duplicates. |
| **Blog Categories & Tags (`/blog/category/*`, `/blog/tag/*`)** | Double-encoded `%2520` canonicals; 77 thin archive pages. | Slugify category URLs (`/blog/category/web-development`), set self-canonicals, and apply `noindex, follow` to tag archives and single-post categories. |
| **Tools (`/tools/*`) & Legal (`/privacy`, `/terms`, `/cookies`)** | Inherit `canonical: https://www.bitworkske.com`. | Convert `/tools/*` to Server wrappers exporting self-canonicals; set self-canonicals on `/privacy`, `/terms`, `/cookies`; set `noindex, nofollow` on `/shop/success` and `/admin/*`. |

---

## 3. Hreflang & Regional Strategy

### Why Current Hreflang Fails
1. Only `14` pages have hreflang tags; `app/page.tsx`, `app/us/page.tsx`, and `app/uk/page.tsx` declare `en-KE`, `en-US`, `en-GB`, `x-default`, **yet `middleware.ts` 307-redirects Googlebot (US IP) from `/` to `/us`**, preventing Googlebot from verifying the `en-KE` and `x-default` target!
2. Regional child pages (`/us/website-design/*`, `/uk/website-design/*`, `/us/hire-*`, `/uk/hire-*`) have **zero hreflang tags** linking their regional counterparts.

### Target Hreflang Matrix

| Route Cluster | Regional Targeting | Hreflang Configuration |
| --- | --- | --- |
| **Kenya / East Africa Home (`/`) vs US (`/us`) vs UK (`/uk`)** | `/` = Kenya & East Africa (`en-KE`, `x-default`); `/us` = US (`en-US`); `/uk` = UK (`en-GB`). | Keep all 3 publicly accessible with HTTP `200` (no IP redirects). Bidirectional hreflang cluster on all 3: `en-KE` → `/`, `en-US` → `/us`, `en-GB` → `/uk`, `x-default` → `/`. |
| **Kenya-Specific Offerings** (`/services/mpesa-*`, `/offers/etims-*`, `/solutions/sacco-*`, `/tools/mpesa-*`, `/ngo/*`, `/locations/*`) | Kenya / East Africa only. | **No `/us` or `/uk` versions. No hreflang.** (Self-canonical only.) |
| **US & UK Squad / Enterprise Pages** (`/us/hire-*`, `/us/software-team-extension`, `/uk/hire-developers-gmt-overlap`, `/uk/outsource-software-development-uk`) | US (`en-US`) and UK (`en-GB`) buyers only. | Where an exact US/UK pair exists (e.g., `/us/hire-react-developers` ↔ `/uk/hire-react-developers`), emit bidirectional `en-US` + `en-GB` + `x-default` (pointing to `/us/...`). For UK-only GMT pages or US-only pages, omit hreflang. |
| **Shared Global Editorial & Case Studies** (`/portfolio/*`, `/blog/*`, `/about/*`) | Global / English (`en`). | Single canonical URL at root; no `/us/` or `/uk/` clones; no hreflang needed. |
