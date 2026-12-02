# 03 — Site Structure, Templates & URL Inventory

**Summary:** The live `bitworkske.com` application serves **2,859 crawled URLs** across **36 distinct template groups** (Next.js `15.5.7` App Router). Its XML sitemap contains **2,491 `<url>` entries** (**2,489 unique URLs** + 2 duplicate blog posts), of which **98.5% (2,452 URLs)** are programmatic or geo-duplicated pages, **570 URLs are completely orphaned** (0 inbound internal links), and **2 URLs return 301 redirects** inside the sitemap. Meanwhile, **362 live HTTP 200 URLs** — including all 18 portfolio case studies, 26 sub-service pages, 86 US/UK regional service pages, 12 SEO landing pages, legal pages, and 3 shop products — are **omitted from `sitemap.xml`**, and **8 live internal links return 404**.

---

## 1. Inventory Overview (Measured 2026-12-02)

| Metric | Count | Evidence / Source |
| --- | --- | --- |
| `<url>` entries in `/sitemap.xml` | **2,491** | `https://www.bitworkske.com/sitemap.xml` (`app/sitemap.ts`) |
| Unique URLs in `/sitemap.xml` | **2,489** | 2 duplicate blog URLs (`how-much-does-a-website-cost-in-kenya-2026`, `setting-up-google-business-profile-kenyan-business`) |
| Non-sitemap repo/linked URLs crawled | **370** | Extracted from `app/` routes, Navigation, Footer, D1 portfolio/blog |
| **Total URLs in `02-crawl-inventory.csv`** | **2,859** | 2,851 HTTP `200`, 8 HTTP `404` |
| Redirecting URLs in `/sitemap.xml` | **2** | Both blog URLs 301-redirect to `/website-design/*` |
| Orphan URLs in `/sitemap.xml` (0 inbound links) | **570** | 200 custom landings + 162 `/us/` + 162 `/uk/` + 20 city pages + 26 `/us\|uk/industries/*` |
| Live HTTP `200` pages missing from `/sitemap.xml` | **362** | Services, geo services, portfolio, legal, shop, blog categories/tags, D1 posts |
| Broken internal links (HTTP `404`) | **8** | Linked from tools, 162 US/UK custom pages, and SEO landing pages |

---

## 2. Template & Cluster Breakdown

| Template Group | Crawled | In Sitemap | Source Route File | Data Source | Notes / Issues |
| --- | --- | --- | --- | --- | --- |
| `programmatic_error` (`/errors/{provider}/{code}`) | 420 | 420 | `app/errors/[provider]/[code]/page.tsx` | `data/errors.ts` | 7 providers × 60 codes; 270 truncated `...` titles |
| `programmatic_comparison` (`/compare/{cat}/{slug}`) | 350 | 350 | `app/compare/[category]/[slug]/page.tsx` | `data/comparisons.ts`, `data/vendors.ts` | 240/350 (68.6%) use 40 synthetic/invented vendors |
| `custom_landing_or_root_slug` (`/{slug}`) | 285 | 271 | `app/[slug]/page.tsx` | `app/data/custom-landings/pages-data.json` (200) + `hire-developers` (71 non-`hire-` slugs) + root service aliases (14) | 200 custom landings are 100% orphaned; 14 root service aliases canonicalize to `/services/*` |
| `geo_service_or_custom_us` (`/us/{slug}`) | 278 | 233 | `app/us/[service]/page.tsx` | `custom-landings` (162) + `hire-developers` (71) + `geoServices` (43) + aliases (2) | 162/162 custom landings are Kenya-specific; 162 link to 404 `/us/portfolio` & `/us/contact` |
| `geo_service_or_custom_uk` (`/uk/{slug}`) | 278 | 233 | `app/uk/[service]/page.tsx` | Same as `/us/` | 162/162 custom landings are Kenya-specific; 162 link to 404 `/uk/portfolio` & `/uk/contact` |
| `programmatic_playbook` (`/build/{rail}/{stack}`) | 180 | 180 | `app/build/[rail]/[stack]/page.tsx` | `data/playbooks.ts` | 15 rails × 12 stacks; 2.5% unique 5-gram share; links to 404 GitHub repos |
| `programmatic_glossary` (`/glossary/{term}`) | 180 | 180 | `app/glossary/[term]/page.tsx` | `data/glossary.ts` | 30 base terms × 6 programmatic variants; avg 153 words; 156 truncated titles |
| `programmatic_compliance` (`/compliance/{topic}`) | 141 | 140 | `app/compliance/[topic]/page.tsx` | `data/compliance.ts` | 140 numbered boilerplate guides (`#1`–`#140`); 1 404 (`kra-etims-onboarding-kenya`) |
| `hire_developer` (`/hire-{slug}`) | 79 | 79 | `app/[slug]/page.tsx` | `app/data/hire-developers/pages-data.json` | Part of 150-item dataset; 86.6% avg 5-gram similarity |
| `geo_hire_developer_us` (`/us/hire-{slug}`) | 79 | 79 | `app/us/[service]/page.tsx` | `app/data/hire-developers/pages-data.json` | Cloned from root with `(US Dedicated)` suffix; fake `+14155552671` in schema |
| `geo_hire_developer_uk` (`/uk/hire-{slug}`) | 79 | 79 | `app/uk/[service]/page.tsx` | `app/data/hire-developers/pages-data.json` | Cloned from root |
| `programmatic_cost` (`/cost/{item}`) | 60 | 60 | `app/cost/[item]/page.tsx` | `data/costs.ts` | Avg 183 words; unverified "survey" `sampleSize` |
| `geo_service_us` (`/us/services/{slug}`) | 43 | 0 | `app/us/services/[service]/page.tsx` | `app/data/geoServices.ts` | Duplicates `/us/{slug}`; **0 in sitemap** |
| `geo_service_uk` (`/uk/services/{slug}`) | 43 | 0 | `app/uk/services/[service]/page.tsx` | `app/data/geoServices.ts` | Duplicates `/uk/{slug}`; **0 in sitemap** |
| `industry_detail` (`/industries/{slug}`) | 33 | 25 | `app/industries/[industry]/page.tsx` | `app/data/industryDetails.ts` + `data/industries.ts` | 8 editorial industry pages missing from sitemap; `ecommerce-retail` vs `e-commerce-retail` mismatch |
| `geo_industry_us` (`/us/industries/{slug}`) | 33 | 25 | `app/us/industries/[industry]/page.tsx` | Same | 13 in sitemap are orphans |
| `geo_industry_uk` (`/uk/industries/{slug}`) | 33 | 25 | `app/uk/industries/[industry]/page.tsx` | Same | 13 in sitemap are orphans |
| `service_detail` (`/services/{slug}`) | 31 | 5 | `app/services/[slug]/page.tsx` | `app/data/services.tsx` | Only 5 `canonicalServices` in sitemap; 26 sub-services omitted (`mobile-app-development`, etc.) |
| `city_service` (`/{service}/{city}`) | 20 | 20 | `app/[slug]/[city]/page.tsx` | `lib/services-data.ts` × `app/data/cities.ts` | 5 services × 4 cities (Nairobi, Mombasa, Kisumu, Kampala); **all 20 orphaned** |
| `static_or_hub` | 19 | 14 | `app/*/page.tsx` | Static + D1 | Missing from sitemap: `/website-design` (wait: in sitemap? No, `/website-design` IS in sitemap; missing: `/privacy`, `/terms`, `/cookies`, `/shop`, `/shop/success`) |
| `blog_post` (`/blog/{slug}`) | 18 | 16 | `app/blog/[slug]/page.tsx` | Cloudflare D1 + `app/blog/data.ts` | 2 D1-only posts (`*-2027`) missing from sitemap; 2 static posts duplicated in sitemap & 301-redirecting |
| `portfolio_case_study` (`/portfolio/{id}`) | 18 | 0 | `app/portfolio/[id]/page.tsx` | Cloudflare D1 + `app/data/projects.ts` | **All 18 missing from sitemap**; 12 use Unsplash stock photos |
| `business_landing_{ke,us,uk}` (`/[us\|uk]/website-design/{biz}`) | 45 | 45 | `app/[us\|uk]/website-design/[business]/page.tsx` | `app/data/businessLandings/*.ts` | 15 business types × 3 regions; `lastmod` uses `new Date()` on every build |
| `seo_landing` (`/professional-*-in-{kenya\|nairobi}`) | 12 | 0 | `app/[slug]/page.tsx` | `app/data/seo-landings/*/data.ts` | **All 12 missing from sitemap**; contain broken 404 links |
| `blog_category` & `blog_tag` | 77 | 0 | `app/blog/category\|tag/*/page.tsx` | `app/blog/data.ts` / D1 | Double-encoded `%2520` canonicals on categories with spaces |
| `geo_hub` (`/us\|uk/services\|industries\|compliance\|website-design`) | 8 | 4 | `app/[us\|uk]/*/page.tsx` | Static | `/us/services`, `/uk/services`, `/us/compliance`, `/uk/compliance` missing from sitemap |
| `tool` (`/tools/*`) | 3 | 3 | `app/tools/*/page.tsx` | Client-only components | All 3 canonicalize to `https://www.bitworkske.com` |
| `shop_product` (`/shop/{slug}`) | 3 | 0 | `app/shop/[slug]/page.tsx` | `lib/products-catalog.ts` | Missing from sitemap |
| `home` / `geo_home_us` / `geo_home_uk` | 3 | 3 | `app/page.tsx`, `app/us/page.tsx`, `app/uk/page.tsx` | `DigisLandingPage.tsx` | `/` 307-redirects US/UK IPs via `middleware.ts` |
| `feed_or_llm_txt` | 4 | 0 | `app/rss.xml`, `app/blog/rss.xml`, `public/llms*.txt` | Static/generated | `llms-full.txt` cites broken `/portfolio/mediconsult-telehealth` |

---

## 3. Orphan Pages, Missing Money Pages, Redirects & 404s

### 3.1 Orphan Pages (570 URLs in `sitemap.xml` with 0 Inbound Internal Links)
- **200** Kenya custom industry landing pages (`/{slug}` from `app/data/custom-landings/pages-data.json`) — no hub page or nav/footer link points to them.
- **324** `/us/{slug}` and `/uk/{slug}` copies of those custom landings (`162 × 2`).
- **20** surviving city-service pages (`/{5 canonical services}/{nairobi,mombasa,kisumu,kampala}`) — `Navigation`, `Footer`, and `ServicesClient` never link to them.
- **26** `/us/industries/{slug}` (13) and `/uk/industries/{slug}` (13) programmatic industry pages omitted from the 12-card `/us/industries` and `/uk/industries` hubs.

### 3.2 Pages Linked in Navigation / Footer / App Missing from `sitemap.xml` (362 HTTP `200` URLs)
- **Navigation & Footer money pages:** `/services/mobile-app-development`, `/services/web-applications`, `/services/api-backend-systems`, `/services/ecommerce-platforms`, `/services/cloud-infrastructure-devops`, `/services/staff-augmentation`, `/services/transformation-strategy`, `/services/managed-it-services`, `/services/core-enterprise-systems`, plus 16 sub-service links in `Navigation.tsx` mega-menu (`business-intelligence-dashboards`, `predictive-analytics`, etc.) that render `ServicePageClient` and canonicalize to their parent service.
- **US/UK nav targets (`GeoNavigation.tsx`):** `/us/services`, `/uk/services`, `/us/custom-software-development`, `/us/web-design`, `/us/mobile-apps`, `/us/ai-automation`, `/us/seo-marketing`, `/us/compliance`, `/uk/compliance`, plus all 86 `/us/services/*` and `/uk/services/*` pages.
- **All 18 portfolio case studies** (`/portfolio/pentao-sacco`, `/portfolio/haoswipe-real-estate`, `/portfolio/mediconsult`, `/portfolio/agritech-analytics`, plus 12 placeholders and 2 D1-only projects: `/portfolio/qrivo-qr-intelligence-platform`, `/portfolio/roadready-kenya-ntsa-exam-platform`).
- **Legal & commerce:** `/privacy`, `/terms`, `/cookies`, `/shop`, `/shop/mpesa-boilerplate`, `/shop/sme-notion-os`, `/shop/local-seo-blueprint`.
- **12 local SEO landings:** `/professional-web-developers-in-kenya`, `/professional-web-developers-in-nairobi`, etc.

### 3.3 Broken Internal Links (HTTP `404` — 8 Confirmed)
1. `/compliance/kra-etims-onboarding-kenya` — linked from `/tools/payroll-calculator` (`app/tools/payroll-calculator/page.tsx:272`).
2. `/us/portfolio` — linked from 162 `/us/*` custom landing pages (`HireDeveloperTemplate.tsx`).
3. `/us/contact` — linked from 162 `/us/*` custom landing pages.
4. `/uk/portfolio` — linked from 162 `/uk/*` custom landing pages.
5. `/uk/contact` — linked from 162 `/uk/*` custom landing pages.
6. `/influencer-campaigns` — linked from `seo-landings/professional-influencer-marketing-agencies-in-*`.
7. `/mobile-development` — linked from `seo-landings/professional-mobile-app-developers-in-*`.
8. `/seo-digital-marketing` — linked from `seo-landings/professional-seo-digital-marketing-experts-in-*`.

*(Also note unlinked/in-copy broken URLs: `/portfolio/haoswipe-real-estate-mobile-app` in `app/contact/ContactClient.tsx:227`, `/portfolio/mediconsult-telehealth` in `public/llms-full.txt:34`, and `https://github.com/HefaCom/bitworks-mpesa-stk-push-laravel-starter` returning `404` across `data/playbooks.ts`.)*

### 3.4 Redirects & `410 Gone` Logic
- `next.config.ts`: 5 permanent redirects (`/web-development` & `/services/web-development` → `/services/web-applications` [308], `/mobile-app-development` → `/services/mobile-app-development` [308], `/data-analytics-ai` → `/services/data-analytics-ai` [308], `/automation-integration` → `/services/automation-integration` [308], `/influencer-campaign-systems` → `/services/influencer-campaign-systems` [308]). Note: `custom-software-development` and `seo-optimization` root slugs are NOT in `next.config.ts`; they render in `app/[slug]/page.tsx` with a canonical pointing to `/services/*`.
- `app/blog/data.ts` + `app/blog/[slug]/page.tsx`: 2 legacy blog posts (`/blog/hotel-website-design-kenya-direct-bookings` → `/website-design/hotels`, `/blog/school-website-design-kenya-admissions-guide` → `/website-design/private-schools`) issue `301` redirects while still listed in `sitemap.xml`.
- `middleware.ts`: Issues `410 Gone` for 17 removed cities × 7 service slugs (`238` potential legacy URLs) and issues **307 Temporary Redirects** based on `cf-ipcountry` / `x-vercel-ip-country` / `?geo=` for US and UK visitors on `/`, `/services/*`, `/website-design/*`, and `/industries/*`.

---

## 4. Verification of Initial Hypotheses (Phase 1 Scope)

| Hypothesis | Verdict | Evidence |
| --- | --- | --- |
| **H1:** Homepage (`/`) serves US content and canonical points to `/us` | **Confirmed (Nuanced)** | From Nairobi (`cf-ipcountry=KE`), `/` returns HTTP `200` with `canonical: https://www.bitworkske.com`, yet still renders US/offshore copy (`H1: AI-NATIVE OFFSHORE SOFTWARE DEVELOPMENT COMPANY` in `DigisLandingPage.tsx`). From US IPs (`?geo=US` / `cf-ipcountry=US`), `middleware.ts:156` returns **307 → `/us`**, which has `canonical: https://www.bitworkske.com/us`. Plus `ClientGeoRouter.tsx` redirects US/UK timezones client-side. |
| **H2:** Templated pages with little unique content (~480 errors, ~180 build, hundreds compare with fake competitors, 140 compliance, ~200 glossary) | **Confirmed (Exact Counts Adjusted)** | Exact live counts: **420** `/errors` (7×60), **180** `/build` (15×12), **350** `/compare` (**240 use 40 invented vendors**), **140** `/compliance` (`*-compliance-guide-1..140`), **180** `/glossary` (30 terms × 6 variants), plus **150×3 = 450** `/hire-*` (86.6% similar) and **200+324 = 524** custom landings (72.8% similar). |
| **H3:** Kenya-specific pages duplicated under `/us/` and `/uk/` | **Confirmed** | `app/data/custom-landings/registry.ts:39` omits `kenya`/`nairobi` from `kenyaOnlyKeywords`, marking **162 Kenya/Nairobi slugs** as `US_UK_ELIGIBLE` and publishing **324** `/us/` and `/uk/` duplicates (e.g., `/us/school-bus-tracking-app-parents-kenya`, `/uk/church-tithe-giving-mpesa-app-kenya`). |
| **H4:** Sitemap hygiene problems (identical `lastmod`, duplicate URLs, unused `priority`/`changefreq`, single file) | **Confirmed** | Single 485 KB file (`2,491` `<url>`s); **97.1%** of URLs share just 2 timestamps (`2026-08-15T00:00:00.000Z` on **1,405** URLs; `2026-11-10T06:13:52.000Z` on **1,014** URLs); **45** `businessLandings` emit `new Date()` on every generation; **2 duplicate blog URLs**; **2 redirecting URLs**; `priority` & `changefreq` emitted everywhere. |
| **H5:** Pages linked in nav/footer missing from sitemap (`custom-software-development`, `mobile-apps`, `ai-automation`, `seo-marketing`, `services/mobile-app-development`, `portfolio/*`, `privacy`, `terms`) | **Confirmed** | Every cited URL is HTTP `200` and missing from `sitemap.xml`, among **362** live omitted URLs. Also verified homepage/GeoNav claims `"All 32 Industries"` (`GeoNavigation.tsx:389`) vs `25` programmatic + `8` editorial = `33` industry pages (mismatch between nav count and sitemap count). |
