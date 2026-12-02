# 15 — Measurement Plan, Analytics Events & Monthly KPIs

**Summary:** Because `bitworkske.com` currently has **zero** client-side analytics or conversion tracking installed, Week 1 requires deploying Google Analytics 4 (with Google Consent Mode v2), Google Search Console segmented sitemap monitoring, and conversion event tracking across forms, WhatsApp, phone, booking, and calculators. Monthly KPIs below establish explicit accountability milestones from Month 1 cleanup through Month 12 (`$2M` cumulative run-rate).

---

## 1. Event Taxonomy & Tracking Architecture

Implement via **Google Tag Manager (GTM)** or `@next/third-parties/google` (`GA4`) + **Meta Pixel** + **LinkedIn Insight Tag** (loaded with consent banner for UK/EU routes).

| Event Name | Trigger | Parameters | Goal Value (Proxy) | Funnel Stage |
| --- | --- | --- | --- | --- |
| `generate_lead` | Successful `201` response from `/api/contact` or `/get-a-quote` | `segment` (`ke_sme` \| `us_uk` \| `ngo_me`), `service`, `budget_tier`, `source_page`, `nda_requested` | High (`$500` proxy) | MQL |
| `book_call_click` / `schedule_confirmed` | Click to `/book-a-call` and Cal.com/Calendly booking webhook/callback | `segment`, `region` (`KE`/`US`/`UK`), `source_page` | Very High (`$1,000` proxy) | SQL |
| `whatsapp_click` | Click on any `wa.me/254707615535` link (header, inline CTA, floating button) | `button_location` (`floating` \| `hero` \| `offer_cta` \| `footer`), `page_template`, `segment` | Medium-High (`$300` proxy) | MQL |
| `tel_click` | Click on any `tel:` link | `phone_number`, `page_path` | Medium (`$250` proxy) | MQL |
| `lead_magnet_submit` | Email captured on `/tools/*`, `/ngo/capability-statement`, or newsletter `/api/subscribe` | `asset_name`, `tool_name`, `segment` | Medium (`$150` proxy) | Lead Capture |
| `tool_calculation` | User runs calculation / decodes error on `/tools/*` | `tool_name` (`mpesa_fee` \| `payroll` \| `daraja_decoder` \| `cost_estimator` \| `sample_size`) | Engagement | Top/Mid Funnel |
| `capability_pack_download` | Download of NGO Capability Statement or Procurement Pack PDF | `segment` (`ngo_me`), `source_page` | High (`$400` proxy) | NGO SQL |

*(Backend note: Also persist `utm_source`, `utm_medium`, `utm_campaign`, `landing_page`, and `segment` into the D1 `leads` table inside `app/api/contact/route.ts` so closed deals in CRM tie directly back to acquisition channel and landing URL.)*

---

## 2. Dashboards & Weekly Reporting Cadence

### Dashboard 1: Executive Pipeline & Revenue (Weekly Monday Review)
- **Metrics:** Qualified leads by segment (`KE SME` / `US-UK` / `NGO M&E`), discovery calls booked, proposals sent, pipeline value ($), closed-won revenue ($), win rate, channel attribution (`SEO` vs `Outbound` vs `Marketplace` vs `Partner`).
- **Source:** D1 `leads` / CRM + Cal.com + GA4 `generate_lead` / `book_call_click`.

### Dashboard 2: Technical SEO & Indexation Health (Weekly Wednesday Review)
- **Metrics:** Indexed vs. Submitted URLs **per sitemap file** (`sitemap-core`, `sitemap-services-offers`, `sitemap-us-uk`, `sitemap-portfolio`, `sitemap-tools`, `sitemap-ngo-me`, `sitemap-guides-blog`), *"Crawled – currently not indexed"* count, `404`/`5xx` crawl errors, Core Web Vitals (`LCP`, `INP`, `CLS`).
- **Source:** Google Search Console API / UI + CrUX / Lighthouse CI.

### Dashboard 3: Page & Tool Conversion Performance (Bi-weekly Review)
- **Metrics:** Organic entrances, engagement rate, `whatsapp_click` + `generate_lead` + `book_call_click` conversion rate per landing cluster (`/offers/*`, `/pricing/*`, `/tools/*`, `/us/*`, `/ngo/*`).

---

## 3. Target Monthly KPIs (Months 1 to 12 — Modeled Targets)

*Note: Month 0 baseline is unknown due to missing GSC/GA4 CSVs; Month 1 establishes the verified baseline during cleanup.*

| Month | Clean Indexable Pages (Sitemap) | Est. Indexed Rate | Organic Impressions / mo | Organic Clicks / mo | Total Qualified Leads (All Channels) | Discovery Calls Booked | Proposals Sent | Closed Deals (Cumulative) | Recognized Monthly Revenue (Modeled) | Cumulative Revenue |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **M1** | 2,489 → **350** (cleanup) | ~60% (transition) | Baseline | Baseline | 22 | 10 | 6 | 2 (2) | $12,000 | $12,000 |
| **M2** | **390** (+Wave 1+2 core) | 75% | 18,000 | 450 | 30 | 15 | 9 | 4 (6) | $34,000 | $46,000 |
| **M3** | **430** (+US/UK + NGO core) | 82% | 32,000 | 900 | 38 | 20 | 12 | 5 (11) | $62,000 | $108,000 |
| **M4** | **470** | 85% | 50,000 | 1,500 | 42 | 23 | 14 | 6 (17) | $92,000 | $200,000 |
| **M5** | **510** (+Wave 3 solutions) | 88% | 72,000 | 2,300 | 46 | 25 | 15 | 7 (24) | $125,000 | $325,000 |
| **M6** | **550** | 90% | 98,000 | 3,300 | 50 | 28 | 17 | 8 (32) | $158,000 | $483,000 |
| **M7** | **590** | 90% | 125,000 | 4,400 | 52 | 29 | 18 | 8 (40) | $188,000 | $671,000 |
| **M8** | **620** | 92% | 155,000 | 5,600 | 54 | 30 | 18 | 9 (49) | $218,000 | $889,000 |
| **M9** | **645** (+Wave 4 locations) | 92% | 185,000 | 6,900 | 56 | 31 | 19 | 9 (58) | $245,000 | $1,134,000 |
| **M10** | **665** | 93% | 215,000 | 8,200 | 58 | 32 | 19 | 10 (68) | $270,000 | $1,404,000 |
| **M11** | **685** | 94% | 245,000 | 9,600 | 60 | 33 | 20 | 10 (78) | $290,000 | $1,694,000 |
| **M12** | **700** | 95% | 280,000 | 11,000 | 62 | 34 | 21 | 9 (87) | $306,000 | **$2,000,000** |

*Note how clean page count drops sharply in Month 1 from `2,489` to `~350` by removing/noindexing ~2,100 thin/fake/duplicate programmatic URLs, then grows deliberately in gated Waves 1–4.*
