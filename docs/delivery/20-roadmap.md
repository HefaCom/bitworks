# 20 — Implementation Roadmap (Week 1 to Month 12)

**Summary:** The roadmap sequences technical risk removal and conversion infrastructure first (**Week 1**), followed by Wave 1 Kenyan quick-win offers, pricing, and tools (**Month 1**), Wave 2 US/UK squad pages, NGO & M&E core pages, and verified case studies (**Months 2–3**), and Wave 3–4 scale across industry solutions, tools, locations, and bottom-funnel editorial (**Months 4–12**).

---

## 1. Wave Overview & Milestones

| Horizon | Milestone | Key Deliverables | Exit Criteria |
| --- | --- | --- | --- |
| **Week 1 (Days 1–7)** | **Stop the Bleeding & Install Tracking** | Remove unverified badges/logos/testimonials (`06`); disable IP-based `307` redirects & `ClientGeoRouter`; fix `app/layout.tsx` canonical bleed & `{{TODO}}` JSON-LD; fix 8 `404` links; deploy GA4 + conversion events; install `/book-a-call` & `/get-a-quote`. | `0` fake certs/logos live; `/` returns HTTP `200` to US IPs; `0` `404` internal links; GA4 firing `generate_lead` & `whatsapp_click`. |
| **Month 1 (Weeks 2–4)** | **Sitemap Cleanup + Wave 1 Conversion Pages** | Execute `12-redirect-and-consolidation-map.csv` (410 synthetic comparisons/compliance stubs, 301 Kenya `/us|uk` clones); split `/sitemap-index.xml`; publish Wave 1 offers (`/offers/mpesa-stk-push-14-days`, `daraja-go-live-support`, `mpesa-paybill-reconciliation`, `etims-integration-sprint`, `etims-readiness-audit`), `/pricing` + top 5 pricing pages, upgrade 3 existing tools, fix homepage LCP `< 2.5s` & A11y `98+`. | Sitemap index live (`~350` clean URLs); Wave 1 pages indexed; homepage LCP `< 2.5s`. |
| **Months 2–3 (Weeks 5–12)** | **Wave 2: US/UK Squads, NGO & M&E Launch, Real Case Studies** | Publish 28 rewritten Cluster H (`/us/*`, `/uk/*`) squad pages + `/pricing/hire-developers-usd`; launch `/ngo`, `/ngo/capability-statement`, `/ngo/procurement-and-registration`, top 4 NGO solutions & 2 NGO sprint offers; upgrade 4 real case studies (real screenshots, verified metrics); publish 6 real vendor comparison pages (Cluster E rows 94–99) + Kobo vs ODK vs CommCare. | Outbound US/UK & NGO sequences running against clean landing pages; Search Console batch indexation `>= 80%`. |
| **Months 4–12 (Weeks 13–52)** | **Wave 3 & 4: Solutions, Tools & East Africa Expansion** | Publish remaining Cluster D industry solutions (rows 69–93) and NGO solutions/offers/tools (rows 255–305) in gated batches of `<= 20`; expand Cluster G calculators (rows 129–150); roll out bottom-funnel guides (rows 216–250, 293–305); add Wave 4 city/regional pages (rows 179–203) only as local client proof is earned. | `>= 550–700` clean indexed pages; SEO contributing `25%+` of leads alongside outbound/marketplaces/partnerships to hit `$2M` target. |

---

## 2. Critical Path Dependencies

1. **Owner Sign-Off Gate (Before Week 1):** Owner confirms legal entity name, Westlands physical address, booking calendar URL (Cal.com), and real metrics/screenshots for Penta-O SACCO, HaoSwipe, MediConsult, and AgriTech Analytics.
2. **Claim Removal Before Outbound (Week 1 → Month 2):** US/UK CTO outbound and NGO procurement outreach must NOT launch until `BW-001` through `BW-006` (fake certs, logos, 555 phones, `{{TODO}}` JSON-LD) are deployed.
3. **Programmatic De-indexation Before Wave Expansion (Month 1 → Month 2):** Split sitemaps and remove synthetic/thin programmatic pages (`BW-010`–`BW-013`) before requesting indexing of Wave 1–2 pages.
4. **Procurement Pack Before NGO Outbound (Month 2):** Complete CR12, KRA TCC, ODPC registration, and Safeguarding Policy (`24-ngo-me-procurement-pack.md`) before publishing `/ngo/procurement-and-registration`.
