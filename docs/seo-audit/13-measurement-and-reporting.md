# 13 — Quality Assurance, Baseline & Measurement Plan

**Audit Date:** 2026-12-25  
**Objective:** Establish a strict, honest pre-implementation baseline and a disciplined post-implementation measurement framework separating conventional organic search, local Nairobi/Kenya visibility, Generative AI search visibility, technical health, and real business enquiries.

> [!IMPORTANT]
> **No Fabricated Forecasts:** Because conventional GSC exports, GA4 conversion data, and GBP insights are currently unavailable/unconfigured, this audit **does not promise first-page rankings or a fixed percentage traffic increase**. Success is evaluated strictly against the captured baseline across verified technical, visibility, and lead KPIs.

---

## 1. Pre-Implementation Baseline Register (Captured 2026-12-25)

### 1.1 Verified Technical & Live Production Baselines

| Metric | `/` (Homepage) | `/services/website-development-kenya` | `/services/custom-software-development` | `/locations/nairobi` | Baseline Source |
| --- | --- | --- | --- | --- | --- |
| **Audit Scorecard (0–100)** | **57 / 100** | **43 / 100** | **46 / 100** | **49 / 100** | Phase 1 Audit (`2026-12-25`) |
| **HTTP Status (HTTPS)** | `200 OK` | `200 OK` | `200 OK` | `200 OK` | Live `curl` (`2026-12-25`) |
| **HTTP→HTTPS Redirect (`http://www`)** | **FAIL (`200 OK`)** | **FAIL** *(site-wide)* | **FAIL** *(site-wide)* | **FAIL** *(site-wide)* | Live `curl` (`2026-12-25`) |
| **Median TTFB (Nairobi, 3-run)** | **78 ms** | **120 ms** | **129 ms** | **126 ms** | Live `curl` (`2026-12-25`) |
| **HTML Payload Size** | 259.3 KB | 250.4 KB | 273.0 KB | 168.5 KB | Live `curl` (`2026-12-25`) |
| **Approx. Visible Words (Total)** | ~1,524 | ~1,596 | ~1,667 | **~329** *(~170 body)* | Live `curl` (`2026-12-25`) |
| **Nested `<main>` Count** | 1 (Pass) | **2 (Fail)** | **2 (Fail)** | **2 (Fail)** | Live HTML (`2026-12-25`) |
| **SSR `<nav>` `<a>` Link Count** | **5** | **7** | **7** | **7** | Live HTML (`2026-12-25`) |
| **Codebase Inbound Links** | Root | **2** *(0 nav/footer)* | **5** *(0 `/` SSR)* | **0** *(only `/locations`)* | Repo Scan (`2026-12-25`) |
| **JSON-LD Errors / Broken Logos** | Duplicate Org, 404 logo, hidden FAQ, `?viewAsMember` | `?viewAsMember`, hidden SSR FAQ answers | `?viewAsMember`, hidden SSR FAQ answers | Entity name clash (`Software Ltd`), `?viewAsMember` | Live HTML (`2026-12-25`) |
| **GA4 Telemetry Present** | **No (`0` tags)** | **No (`0` tags)** | **No (`0` tags)** | **No (`0` tags)** | Live HTML (`2026-12-25`) |
| **CrUX Field CWV** | *No CrUX data* | *No CrUX data* | *No CrUX data* | *No CrUX data* | Prior check / PSI 429 |
| **Historical Lab LCP (Dec 2, pre-`vinext`)** | 4,842 ms *(Poor)* | *Not measured* | 2,607 ms *(NI)* | *Not measured* | `docs/audit/08-performance-report.md` |

### 1.2 Verified Search & Sitemap Baselines

| Metric | Current Baseline | Source & Date |
| --- | --- | --- |
| **Total Sitemap Entries / Unique URLs** | **2,637 entries / 2,634 unique** (3 cross-sitemap duplicates; 158 core Kenya vs. 2,476 programmatic + US/UK) | Live `/sitemap/*.xml` (`2026-12-25`) |
| **Generative AI Page Impressions (3-mo supplied)** | `/hire-fintech-developers`: **396** · `/services/custom-software-development`: **335** · *(US/UK excluded pages: 227, 168, 146)* | Supplied GSC Gen AI Export |
| **Generative AI Query Impressions (3-mo supplied)** | 12 reported queries totaling **1,151 impressions** (top Kenya/core: `e-commerce developers Nairobi` 111, `custom software development` 73, `bespoke software*` 165, `sacco*` 46, `quarry weighbridge software` 19, `BI dashboard development` 17) | Supplied GSC Gen AI Export |
| **Conventional GSC Organic Clicks / Impressions / CTR / Avg Pos** | **UNVERIFIED — Baseline Export Required Before Deployment** | Must capture 3-mo & 12-mo CSVs from GSC |
| **Kenyan Country (`KEN`) Organic Clicks & Impressions** | **UNVERIFIED — Baseline Export Required Before Deployment** | Must capture from GSC `Countries → Kenya` |
| **Indexed Important URLs (`GSC Indexing → Pages`)** | **UNVERIFIED — Baseline Export Required Before Deployment** | Must capture URL Inspection for 4 primary + 8 secondary URLs |
| **Organic Leads / WhatsApp Clicks / Quote Requests / Form CR%** | **UNVERIFIED — GA4 Not Live Today** | Capture first 14–30 days clean baseline immediately after `P0-2` deploy |
| **Google Business Profile Calls / Website Clicks / Views** | **UNVERIFIED — GBP Access Required** | Export from GBP Performance dashboard |

---

## 2. KPI Framework (Post-Implementation Tracking)

Keep **Conventional Organic Search**, **Generative AI Search**, **Local/GBP**, and **Conversion/Revenue** strictly in separate reporting panels so channel performance is never conflated.

| Category | Core KPIs to Track | Primary Source | Target Direction / Healthy Standard |
| --- | --- | --- | --- |
| **Technical & Index Health** | 100% HTTP `200` on canonical primary URLs; `301` on `http://www` & root duplicates; `0` Rich Results schema errors; `0` 404 schema logos; `1` `<main>` per page; indexed status of 4 primary + 8 secondary pages; Mobile Lab LCP `< 2.5s`, CLS `< 0.1`, Accessibility `>= 95`. | GSC `Indexing`, Lighthouse, Rich Results Test, `curl` QA scripts | Zero critical defects; clean canonical indexation without duplicate drift. |
| **Conventional Organic Search (Kenya Focus)** | Total & **Kenya-filtered (`KEN`)** organic clicks, impressions, CTR, and average position on `/`, `/services/website-development-kenya`, `/services/custom-software-development`, `/locations/nairobi`, and the 8 secondary pages; non-branded impressions for Nairobi/Kenya commercial queries. | GSC `Search results → Performance` (filtered by Page, Query, Country = Kenya, Device) | Sustained directional growth in qualified Kenyan commercial impressions, CTR improvement on rewritten titles/descriptions, zero cannibalization split between competing URLs. |
| **Generative AI Search Visibility (Separate!)** | Generative AI appearances, impressions, and clicks (where reported by GSC) on core Kenyan service, SACCO, M-Pesa, FinTech, and custom software pages. | GSC Generative AI report *(tracked separately from Web Search)* | Protect `/services/custom-software-development` (335) & `/hire-fintech-developers` (396); expand AI eligibility to `/`, `/services/website-development-kenya`, and `/locations/nairobi`. |
| **Local Visibility (Nairobi)** | Nairobi-modifier query impressions/clicks (`Nairobi`, `Westlands`, `Kenya`), GBP profile views, website clicks (via `?utm_campaign=gbp`), call clicks, and verified client review count/rating. | GSC + GBP Insights + GA4 (`utm_campaign=gbp`) | Growing local discovery and direct call/website actions from Nairobi buyers. |
| **Conversions & Lead Quality** | Organic-attributed `generate_lead`, `quote_estimator_complete`, `schedule_confirmed`, `whatsapp_click`, `tel_click`, `email_click`; form completion rate (`generate_lead` ÷ form page sessions or `quote_estimator_complete` ÷ `quote_estimator_step=1`); CRM qualified-lead rate by source page. | GA4 Key Events + Cloudflare D1 `leads` table (`source_page`, `utm_*`) | Measurable increase in qualified Kenyan enquiries and clearer attribution of leads to exact landing pages. |

---

## 3. Pre-Deployment Setup Checklist (Mandatory Before Pushing Phase 2 Content Changes)

1. **Snapshot Conventional GSC Baseline:** Export 3-month and 12-month CSVs (`Queries`, `Pages`, `Countries`, `Devices`, `Search Appearance`) and save under `/docs/seo-audit/baselines/` (never commit private customer PII).
2. **Snapshot Fresh Lab Lighthouse Baseline:** Run Chrome Lighthouse (Mobile & Desktop) on `/`, `/services/website-development-kenya`, `/services/custom-software-development`, and `/locations/nairobi` *before* template rebuilds so before/after LCP, CLS, TBT, Accessibility, and SEO scores are apples-to-apples on Cloudflare Workers (`vinext`).
3. **Deploy GA4 (`P0-2`) First or Together With Technical Fixes:** Verify all Key Events in GA4 DebugView and mark `generate_lead`, `quote_estimator_complete`, `schedule_confirmed`, `whatsapp_click`, `tel_click`, and `email_click` as GA4 Key Events.
4. **Verify D1 CRM Attribution:** Confirm `/api/contact` logs `source_page`, `segment`, `currency`, and `utm_*` cleanly into D1 `leads` table (including from `HireDeveloperTemplate` forms).

---

## 4. Post-Implementation Review Cadence

| Review Window | Owner / Focus | Mandatory Verification Checks |
| --- | --- | --- |
| **Day 0 (Immediate Post-Deploy)** | Engineering / Technical SEO | Verify `http://www` → `301` HTTPS + HSTS; verify all `301` redirects (0 chains/loops); confirm `robots.txt`, `/sitemap-index.xml`, and all 8 sub-sitemaps; validate JSON-LD in Google Rich Results Test & Schema Markup Validator; confirm SSR `<nav>` links, `<main>` count = 1, zero fake awards/broken stats; test GA4 DebugView + form submission staging check; run fresh Mobile & Desktop Lighthouse audits on all 4 primary pages. |
| **Days 1–7 (Post-Deploy Indexing)** | Technical SEO | Submit updated `https://www.bitworkske.com/sitemap-index.xml` in GSC; run **URL Inspection → Request Indexing** on `/`, `/services/website-development-kenya`, `/services/custom-software-development`, and `/locations/nairobi`; inspect Cloudflare Worker logs/traces for any 4xx/5xx spikes. |
| **Weekly (Weeks 1–8)** | Growth / Engineering | Review GA4 Key Events (`generate_lead`, `whatsapp_click`, `tel_click`, `schedule_confirmed`), D1 CRM leads by `source_page`, GSC Coverage/Indexing error changes, and any unexpected ranking swings on protected secondary URLs (`/hire-fintech-developers`, `/multi-vendor-ecommerce-platform-developer-nairobi`, `/solutions/sacco-software-kenya`, etc.). |
| **Monthly (Months 1–3)** | SEO Strategist + Business Owner | Full Month-over-Month comparison against pre-deploy GSC baseline (Conventional Web Search Kenya vs. Global, separately from Generative AI report), GBP Insights review, CTR audit on updated titles/descriptions, and form funnel drop-off review (`quote_estimator_step` 1→4). |
| **60–90 Day Assessment** | Full Strategic Review | Evaluate organic keyword positioning shifts across K-01 through K-12, verify cannibalization resolution (`custom-software-development`, `website-development-kenya`, `locations/nairobi`), check CrUX field data availability, and greenlight Phase 2 secondary page upgrades & programmatic pruning based on real 90-day GSC + GA4 evidence. |
