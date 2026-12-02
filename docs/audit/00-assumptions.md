# 00 — Assumptions, Missing Inputs & Audit Limits

**Summary:** This audit is grounded in direct inspection of the `bitworks` Next.js repository (`HEAD` `ac10bf6`), a full live crawl of **2,859 URLs** on `https://www.bitworkske.com` conducted on **2026-12-02** from Nairobi (EAT, `cf-ipcountry=KE`), and Chrome DevTools / Lighthouse lab audits. Search Console, Analytics, and CRM lead exports were not provided, so historical impressions, clicks, rankings, and close rates cannot be verified and are treated as missing baselines.

---

## 1. Provided vs. Missing Inputs

| Requested Input | Status | Handling in This Audit |
| --- | --- | --- |
| Repository codebase (`[REPO_PATH]`) | **Present** (`/Users/koko/Desktop/bitworks`, Next.js `15.5.7`, App Router) | Fully inspected routing, middleware, layouts, metadata, JSON-LD, data files, and components. |
| Live site & `robots.txt` | **Present** (`https://www.bitworkske.com`, behind Cloudflare + Vercel) | Crawled 2,859 URLs respecting `robots.txt` (`/admin/`, `/api/`, `/private/` excluded). |
| Live XML sitemap | **Present** (`https://www.bitworkske.com/sitemap.xml`) | Parsed all 2,491 `<url>` entries (2,489 unique URLs + 2 duplicate blog URLs). |
| 250-page revenue plan (`docs/inputs/page-plan.md`) | **Relocated** (`docs/inputs/page-plan.md` does not exist; the 250-row plan is embedded in `BitWorks Technical Analysis and Growth Gaps.md` lines 70–421) | Used rows 1–250 from `BitWorks Technical Analysis and Growth Gaps.md` and rows 251–305 from the NGO & M&E addendum in `AI Agent Prompt BitWorks Full Audit and Development Docs.md`. |
| Google Search Console exports (`docs/inputs/gsc-*.csv`) | **Missing** | Indexed page counts, real queries, CTR, impressions, and "Crawled – currently not indexed" status could not be verified. |
| Analytics exports (`docs/inputs/analytics-*.csv`) | **Missing** | Traffic by channel/landing page, bounce rates, and goal completions could not be verified; codebase check confirmed **zero** GA4/GTM/Meta/Plausible/PostHog client tracking snippets installed. |
| CRM / Leads export (`docs/inputs/leads.csv`) | **Missing** | Historical lead volume, win rates, deal values, and sales cycle length could not be verified; growth math in `14-growth-and-revenue-model.md` explicitly states modeled assumptions. |
| Ground-truth company facts (from prompt) | **Present** | Real case studies: **Penta-O SACCO**, **HaoSwipe**, **MediConsult**, **AgriTech Analytics**. Real free tools: **M-Pesa Fee Calculator**, **Payroll Calculator**, **Daraja Error Decoder**. Verified contact: **WhatsApp `+254 707 615 535`**, email `hello@bitworkske.com`. |

---

## 2. Crawl Methodology & Environment Limits

1. **Geolocation of crawl:** The live crawl ran from Nairobi, Kenya (`cf-ray: ...-NBO`). Because `middleware.ts` checks `cf-ipcountry` / `x-vercel-ip-country` / `?geo=` and issues **307 Temporary Redirects** to `/us` or `/uk` for US and UK IPs, a Kenyan IP receives HTTP `200` on `/`, `/services/*`, `/website-design/*`, and `/industries/*`, whereas US/UK visitors and **US-hosted crawlers (including standard Googlebot)** receive HTTP `307` redirects to `/us/*`. Separate spot checks were run with `?geo=US` to confirm this behavior (`curl -sI "https://www.bitworkske.com/?geo=US"` returned `HTTP/2 307 -> Location: /us`).
2. **Dynamic Cloudflare D1 content:** `/blog`, `/blog/[slug]`, `/portfolio`, and `/portfolio/[id]` query a remote Cloudflare D1 database at request time (`app/blog/page.tsx`, `app/portfolio/[id]/page.tsx`) and fall back to static files (`app/blog/data.ts`, `app/data/projects.ts`) if D1 fails. Live pages include D1-only items not present in `sitemap.xml` (e.g., `/portfolio/qrivo-qr-intelligence-platform`, `/portfolio/roadready-kenya-ntsa-exam-platform`, `/blog/how-much-does-a-website-cost-in-kenya-2027`).
3. **Lab vs. Field CWV:** Chrome User Experience Report (CrUX) returned `n/a – no data for this page in CrUX`, so performance measurements in `08-performance-report.md` use Chrome DevTools lab traces and mobile Lighthouse audits (`1x` CPU, local network). Real 3G/4G Kenyan mobile latencies will show higher absolute LCP/TTFB.
4. **No production code changes:** Per audit rules, only documentation under `docs/` was created during this audit.

---

## 3. Working Assumptions

| ID | Assumption | Used In |
| --- | --- | --- |
| A1 | `https://www.bitworkske.com/` (root) should be the canonical Kenyan / East African home, while `/us` and `/uk` serve US and UK enterprise/squad buyers without IP-based 307 redirects blocking crawlers. | `09`, `10`, `11` |
| A2 | Any certification, partner badge, client logo, rating, or testimonial lacking verifiable proof in the repo or public records (ISO 27001, SOC 2 Type II, GDPR audited, AWS/GCP/Stripe/Microsoft official partner tiers, HubSpot/BlaBlaCar/Roomster logos, Clutch 4.9/5.0, Upwork Top Rated Plus, Top 3.5%, synthetic testimonials) must be treated as unverified and queued for removal or verification. | `06`, `21` |
| A3 | Synthetic vendors (`vendors[20..59]` in `data/vendors.ts`) are invented names and do not represent real payment gateways or software providers. | `04`, `05`, `12` |
| A4 | Pricing ranges in page specs are initial benchmark ranges in KES and USD to be confirmed by the owner before publishing. | `14`, `16`, `specs/` |
| A5 | BitWorks does not currently have a live GA4 property or booking calendar URL embedded in production (`bookingUrl` in `lib/business-info.ts` is a `{{TODO: HEZRON}}` placeholder). | `07`, `15` |

---

## 4. Open Questions for the Owner (Hezron Okoko)

1. **Revenue split priority:** Of the **$2M (12-month) target**, what share is expected from (a) US/UK dedicated squads, (b) Kenyan/East African productized systems, and (c) NGO/M&E projects?
2. **Physical office address & GBP:** What is the exact Westlands street address (note `public/llms-full.txt` states *The Mirage, Tower 2, 5th Floor, Chiromo Road, Westlands*, while `lib/business-info.ts` still has a `{{TODO: HEZRON}}` placeholder)? Is Google Business Profile claimed?
3. **Certifications & badges:** Does BitWorks hold any active ISO 27001, SOC 2 Type II, or ODPC Data Controller/Processor registration, or official AWS/GCP/Stripe/Microsoft partner status? If yes, provide certificate IDs/listing URLs; otherwise remove immediately.
4. **Clutch / Upwork / Video testimonials:** Does BitWorks have a live Clutch profile URL or Upwork agency profile URL? Are the Arthur Darde (Otoqi Global) and Ian deQueiroz (SENDY Logistics) video testimonials and HubSpot/BlaBlaCar/Roomster logos licensed/inherited from a template, or real BitWorks clients?
5. **UK / US phone numbers & legal entity name:** `app/page.tsx` and `DigisLandingPage.tsx` list `+44 20 7946 0912` (an Ofcom drama-reserved range), and `app/us/[service]/page.tsx` schema lists `+14155552671` (a 555 number). Confirm whether real US/UK numbers exist, and confirm the exact legal name (`BitWorks Digital Agency` in `lib/business-info.ts` vs `BitWorks Software Limited` in `app/blog/page.tsx`).
6. **MediConsult & AgriTech proof:** Can we capture real non-sensitive screenshots and named client quotes from Penta-O SACCO, HaoSwipe, MediConsult, and AgriTech Analytics (plus Qrivo and RoadReady found in D1), and confirm whether MediConsult is Kenyan (`mediconsulteg.com` resolves to a generic domain)?
7. **Booking & CRM:** Which scheduling tool (Cal.com / Google Calendar / Calendly) and CRM will receive discovery call bookings and form leads?
8. **NGO & M&E readiness:** Which statutory documents in `docs/delivery/24-ngo-me-procurement-pack.md` (CR12, KRA TCC, Nairobi County Permit, ODPC certificate, audited accounts) are currently active?
