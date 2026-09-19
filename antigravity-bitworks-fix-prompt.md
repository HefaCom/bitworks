# Antigravity Task Prompt — bitworkske.com SEO & Conversion Remediation

> Paste everything below the line into Antigravity as a single task.
> Work on a branch. Do not push to production until the verification section passes.

---

## ROLE

You are a senior full-stack engineer and technical SEO specialist working on `bitworkske.com`, a Next.js (App Router) marketing site for BitWorks, a Nairobi-based digital agency.

The site currently gets almost no organic traffic and almost no inbound leads. An external audit identified the causes. Your job is to fix all of them in this repository, in the order given, without breaking the build.

## GROUND RULES — read before starting

1. **Discover before you change.** Start by mapping the repo: the `app/` directory tree, every route (including dynamic segments), `next.config.*`, `sitemap.ts`/`sitemap.xml`, `robots.ts`/`robots.txt`, the layout/metadata setup, the footer and nav components, and any data files or arrays that generate pages. Print this map before editing anything.
2. **Never invent business facts.** Do not write client names, testimonials, review counts, case-study outcomes, certifications, or statistics. Where real content is required and absent, insert a clearly marked `{{TODO: HEZRON — <what is needed>}}` placeholder and list it in your final report. Fabricated proof is worse than no proof.
3. **Do not delete anything without redirecting it.** Every removed URL must be handled explicitly (410 or 301). No silent 404s.
4. **Small, reviewable commits.** One commit per phase, with the phase name in the message.
5. **Build must pass after every phase.** Run `npm run build` (or the project's equivalent) and fix type/lint errors before moving on.
6. **Ask me** if a phase requires a decision you can't make from the codebase (e.g. which URL pattern to keep). Do not guess and proceed on structural choices.

---

## PHASE 1 — Kill the doorway pages (highest priority)

**Problem:** The site publishes roughly 130 auto-generated city pages — the pattern `/<service>/<city>` across ~6 services and 21 cities (Nairobi, Mombasa, Nakuru, Kisumu, Eldoret, Thika, Ruiru, Kampala, Entebbe, Mogadishu, Hargeisa, Johannesburg, Cape Town, Durban, Cairo, Alexandria, Casablanca, Marrakesh, Riyadh, Jeddah, Dammam). Each is ~95% identical to its parent service page with only the city name swapped. Google classifies this as doorway pages / scaled content abuse, and the penalty is sitewide.

**Do this:**

1. Locate the dynamic route and the city data array that generate these pages.
2. Reduce the city list to exactly four: **Nairobi, Mombasa, Kisumu, Kampala**. Remove all others from the data source and from `generateStaticParams`.
3. For the four survivors, restructure the template so each page requires genuinely unique content. Replace the shared boilerplate blocks (identical stats, identical "common challenges", identical pricing table, identical FAQ) with per-city fields sourced from the data file:
   - `intro` — 150+ words specific to that city's market
   - `localProof` — specific, or omitted entirely if absent
   - `faqs` — at least two questions unique to that city
   Fill these with `{{TODO: HEZRON — unique copy for <city>}}` placeholders. Do **not** auto-generate filler text.
4. Every removed city URL must return **HTTP 410 Gone**, not 404 and not a redirect. Implement this in `middleware.ts` with an explicit list of the removed paths, or via a route handler. 410 signals permanent removal and de-indexes faster.
5. Remove every internal link to the removed cities — including the "Serving All of Kenya and abroad" city grid, the "near me" FAQ accordion, and anything in the footer or sitemap.
6. Remove the removed URLs from `sitemap.xml`. Confirm the generated sitemap contains only live, canonical, indexable URLs.
7. **Bug to fix while you're here:** the generated Saudi/Egypt/South Africa pages contain leaked Kenya boilerplate (e.g. `/automation-integration/jeddah` contains "designed for the Kenyan market"). Grep the whole codebase for hardcoded "Kenya"/"Kenyan" strings inside templates that render for other locations and remove them.

**Acceptance:** `curl -I` on a removed path returns `410`. `sitemap.xml` contains no `/<service>/<city>` URLs beyond the four kept. Grep for any of the 17 removed city slugs returns zero results in `app/`, components, and data files.

---

## PHASE 2 — Consolidate to one URL per service

**Problem:** Every service is live at three or four URLs, and internal links disagree about which is canonical. Observed live duplicates:

| Service | URLs currently live |
|---|---|
| SEO | `/seo-optimization`, `/services/seo-optimization`, `/us/seo-marketing` |
| Web | `/web-development`, `/web-mobile-development`, `/services/web-development`, `/services/web-mobile-development`, `/us/web-design` |
| Data/AI | `/data-analytics-ai`, `/services/data-analytics-ai` |
| Automation | `/automation-integration`, `/services/automation-integration` |
| Influencer | `/influencer-campaign-systems`, `/services/influencer-campaign-systems` |
| Mobile | `/mobile-app-development`, `/us/mobile-apps` |

This splits internal link equity so no version accumulates enough authority to rank.

**Do this:**

1. **Canonical pattern: `/services/<slug>`.** Keep exactly one page per service there. (If the repo makes a different pattern clearly cheaper, stop and ask me before choosing.)
2. Consolidate the content: where two versions of the same service page exist with different copy, merge into the richer version. Do not lose content.
3. Add permanent `301` redirects from every non-canonical variant to its canonical URL. Use `redirects()` in `next.config.js` (not client-side, not meta refresh).
4. Add a **self-referencing `<link rel="canonical">` to every indexable page** via the App Router `metadata.alternates.canonical` export. Several pages currently have none: `/services`, `/portfolio`, `/contact`.
5. Rewrite **every internal link** to point at canonical URLs. Audit at minimum: the footer "Our Services" list, the header nav and dropdown, the services index cards, the "Related Services You Might Need" block, breadcrumbs, and all in-body CTAs. There should be zero internal links that trigger a redirect.
6. Define the service list in **one** shared data module and render nav, footer, services index, and related-services from it, so this can't drift again.

**Acceptance:** Every non-canonical service URL returns `301` to its canonical. Zero internal links produce a redirect hop. Every page has a self-referencing canonical tag.

---

## PHASE 3 — Fix the homepage geo-redirect

**Problem:** `https://www.bitworkske.com/` IP-redirects non-Kenyan visitors to `/us`. Googlebot crawls predominantly from US IPs, so Google's primary view of the homepage is the US page — whose own footer says "We help Kenyan businesses" with a Nairobi address and a +254 number. The site is telling Google it is both a US and a Kenyan agency at the same URL.

**Do this:**

1. **Remove the IP-based redirect on `/` entirely.** Find it (likely `middleware.ts` or an edge function reading a geo header) and delete it.
2. `/` serves the Kenya/East Africa homepage to everyone, always, including bots.
3. `/us` remains a separate, directly-reachable page.
4. Add `hreflang` alternates on both pages via `metadata.alternates.languages`:
   - `en-KE` → `https://www.bitworkske.com/`
   - `en-US` → `https://www.bitworkske.com/us`
   - `x-default` → `https://www.bitworkske.com/`
   These must be reciprocal — each page declares both alternates plus itself.
5. Replace the redirect with a **dismissible banner** on `/` for US visitors: "Looking for our US plans? →". Client-side, rendered after hydration, never shown to crawlers, dismissal persisted in `localStorage`.
6. **Make `/us` internally consistent.** Its footer currently contains the Kenya boilerplate ("We help Kenyan businesses, startups, and influencers…"). Build a locale-aware footer so `/us` and its children get US-appropriate copy, or — simpler and acceptable — a neutral company description used on both.

**Acceptance:** `curl -H 'X-Forwarded-For: <US IP>' https://www.bitworkske.com/` returns `200` with Kenya homepage content, not a `30x`. Reciprocal hreflang validates.

---

## PHASE 4 — Make every claim on the site true

**Problem:** Statistics contradict each other between pages, and several trust elements are fabricated or unverifiable. A prospect who visits two pages sees "1,000+ businesses served" on one and "50+" on another.

**Do this:**

1. Create a single module — `lib/company-stats.ts` — exporting the company's real figures. Every page imports from it. Hardcoded stats anywhere else are a bug.
2. Populate it with `{{TODO: HEZRON — real figure}}` placeholders and grep out **every** hardcoded instance of these conflicting claims:
   - "1,000+ businesses" vs "50+ businesses served"
   - "97% client retention" vs "98% client satisfaction"
   - "320% average traffic growth"
   - "4.9/5 from 500+ reviews"
   - "200+ projects delivered", "5+ years experience"
3. **Delete outright** (do not parameterise, do not replace with placeholders):
   - Every struck-through anchor price. Currently SEO Starter shows `KSh 350,000` → `KSh 25,000` (a 93% "discount"), while the Enterprise tier costs `KSh 75,000` — i.e. less than a quarter of the Starter's own anchor. The anchors are not real prices.
   - Every "Save KSh X" badge derived from those anchors.
   - "Only 3 spots left for new clients this month" / "Only 3 spots left for {city} this month" — identical text on ~130 pages.
   - "New client onboarded 2 hours ago"
   - "Limited onboarding spots available this month"
   - "Limited Availability for New Clients"
4. **Badges:** "Google Partner" and "Top Rated Agency" on `/us`. Replace with a `{{TODO: HEZRON — confirm this certification is held; if not, this block stays deleted}}` comment and remove them from render. Google Partner status is publicly verifiable and displaying it without holding it is a legal exposure, not just a credibility one.
5. **Sanity-check the pricing tables against each other.** Currently `/us` sells monthly retainers ($249/$449/$749 per month) while the Kenya pages sell one-off projects (KSh 25,000–75,000 per project) — and the KES SEO tiers are internally out of order. Flag every inconsistency you find in your report rather than fixing prices yourself; I need to set those.

**Acceptance:** Grep for each removed string returns zero results. No page renders a statistic that isn't imported from `lib/company-stats.ts`.

---

## PHASE 5 — Fix the contact form and every dead CTA

**Problem:** The contact form's smallest budget option is "Under $10,000" (~KSh 1.3M) while the site's cheapest package is KSh 25,000. The form disqualifies the site's entire actual target market. Several high-intent CTAs link to `#`.

**Do this:**

1. **Replace the budget dropdown** with KES bands matched to real packages, and make the field **optional**:
   - Under KSh 50,000
   - KSh 50,000 – 150,000
   - KSh 150,000 – 500,000
   - KSh 500,000+
   - Not sure yet
2. **Reduce required fields to four:** name, email, phone/WhatsApp, "what do you need". Everything else (company, timeline, budget, service) optional. Each extra required field costs submissions.
3. **Verify the form actually submits.** Trace the handler end to end — endpoint, env vars, email provider, error handling. If it's a no-op or silently swallowing errors, that alone explains zero leads. Add a server-side log on receipt and a visible success state with a real confirmation message. Report what you find.
4. Add honeypot + rate limiting so relaxing the fields doesn't invite spam.
5. **Fix the dead links** (all currently `href="#"`):
   - "Schedule a Call" → wire to a real booking URL. Insert `{{TODO: HEZRON — Cal.com or Google Calendar appointment link}}`. This is the highest-intent action on the site and it currently goes nowhere.
   - "Visit our office in Nairobi" → Google Maps link for the real address.
   - "Hours" → remove the anchor, render as plain text.
6. **Phone formatting:** the footer renders `(707) 615 535` — US formatting applied to a Kenyan number, which reads as an Oregon area code and is not dialable. Render as `+254 707 615 535` everywhere, with `href="tel:+254707615535"`. Grep for every phone render and normalise.
7. Footer social links currently render as raw URLs (`https://www.linkedin.com/company/...`). Replace with icons or labels.
8. Add a floating WhatsApp CTA that works on mobile — in Kenya this converts better than a form. Check the existing `wa.me` link renders as a button, not a bare URL.

**Acceptance:** A test submission reaches a real inbox and you have confirmed it. Zero `href="#"` in the codebase. Zero raw URLs rendered as link text.

---

## PHASE 6 — Metadata and structured data

**Do this:**

1. **Unique title and description on every page.** `/portfolio` and `/contact` currently ship the generic homepage title ("BitWorks - Turning Ideas into Digital Reality") and homepage description. Titles under 60 characters, descriptions under 155, each written for that page's intent.
2. **Delete every `<meta name="keywords">` tag.** Ignored by Google since 2009; currently on every page.
3. **Add JSON-LD** (App Router: a `<script type="application/ld+json">` in the layout or per-route):
   - `Organization` — sitewide, in root layout
   - `LocalBusiness` — name, real street address, `+254707615535`, opening hours, geo coordinates, `areaServed`. Must match the Google Business Profile exactly (see Phase 7).
   - `Service` — on each canonical service page
   - `FAQPage` — on every page with a real FAQ block (most service pages have one; none currently emit schema)
   - `BreadcrumbList` — service and city pages, matching the visible breadcrumb
   Validate everything against Google's Rich Results Test before you finish.
4. **Open Graph and Twitter cards:** ensure every page has a real `og:image` (1200×630). Add `og:url` where missing.
5. **`robots.txt`:** confirm it allows crawling of all canonical pages, disallows nothing important, and references the sitemap absolute URL.
6. **`sitemap.xml`:** only canonical, indexable, 200-status URLs. No redirected URLs, no 410'd URLs, no `/us` duplicates of Kenya pages.
7. Check for any stray `noindex` on pages that should rank, and add `noindex` to anything thin that survives (e.g. tag/filter pages, if any).

**Acceptance:** Rich Results Test passes with no errors for Organization, LocalBusiness and FAQPage. No two pages share a title. Zero keywords meta tags.

---

## PHASE 7 — Local SEO scaffolding

**Problem:** No consistent NAP (name / address / phone) anywhere, no Google Business Profile link, no street address. The Nairobi map pack sits above organic results and is unreachable without this.

**Do this:**

1. Create `lib/business-info.ts` as the single source for: legal business name, street address (`{{TODO: HEZRON — full Westlands street address}}`), city, country, postal code, `+254 707 615 535`, email, opening hours, geo lat/lng, and the Google Business Profile URL (`{{TODO: HEZRON — GBP link once claimed}}`).
2. Render identical NAP from that module in: the footer, the contact page, and the `LocalBusiness` JSON-LD. Byte-identical across all three — inconsistent NAP is the most common local-ranking blocker.
3. Replace the generic Westlands map embed with one pointing at the real verified address.
4. Add a reviews section component on the homepage and contact page, structured to display real Google reviews, left empty with `{{TODO: HEZRON — connect once GBP reviews exist}}`. Do not populate it with invented reviews.

**Acceptance:** NAP string identical in all three locations. `LocalBusiness` schema validates.

---

## PHASE 8 — Content infrastructure

**Problem:** There is no blog anywhere on the site. The Professional plan sells clients "1–2 SEO blog posts per month" while the agency publishes nothing itself. Service pages only capture bottom-of-funnel queries; all the volume is upstream.

**Do this:**

1. Build a blog at `/blog` with MDX (`next-mdx-remote` or the app's existing content approach): index page with pagination, individual post pages, per-post metadata (title, description, `og:image`, published and modified dates), `Article` JSON-LD, and an RSS feed.
2. Add `/blog` to the header nav, the footer, and the sitemap.
3. Scaffold **three empty post files** with frontmatter, titles, target keyword, and outline headings only — no body copy:
   - "How much does a website cost in Kenya in 2026?"
   - "M-Pesa Daraja API integration: what actually breaks"
   - "Setting up a Google Business Profile for a Kenyan business"
   Mark each body `{{TODO: HEZRON — write from real project experience}}`.
4. Add related-posts and a single soft CTA component to the post template.

**Acceptance:** `/blog` builds and renders. Posts appear in the sitemap. `Article` schema validates.

---

## PHASE 9 — Performance and accessibility pass

1. Run Lighthouse (mobile, throttled) on `/`, `/services`, a service page, and `/contact`. Report before/after scores.
2. Confirm every image uses `next/image` with explicit `width`/`height` and meaningful `alt`. Fix CLS from unsized media.
3. Check LCP: the hero on `/` and `/us` uses a typing/rotating headline animation — ensure it doesn't delay LCP or cause layout shift.
4. Audit for the site's claimed "ADA / WCAG compliance": keyboard focus visible on all interactive elements, accordion FAQs operable by keyboard and correctly ARIA-labelled, colour contrast ≥ 4.5:1, form inputs with associated `<label>`s, skip-to-content link. **If the site does not actually meet WCAG 2.1 AA after your fixes, flag it — the site sells ADA compliance as a feature and must not claim what it doesn't do.**
5. Respect `prefers-reduced-motion` on all animations.

---

## VERIFICATION — run before you report done

Run each and paste the output:

```bash
npm run build                                   # must pass clean
grep -rn 'href="#"' app/ components/            # must be empty
grep -rn 'meta.*keywords' app/                  # must be empty
grep -rn '3 spots left\|onboarded 2 hours ago'  # must be empty
grep -rni 'riyadh\|jeddah\|dammam\|cairo\|casablanca\|marrakesh\|alexandria' app/ lib/ data/
                                                # must be empty
```

Then, against a local or preview deploy:

- `curl -I /<service>/riyadh` → `410`
- `curl -I /seo-optimization` → `301` to `/services/seo-optimization`
- `curl -I /` with a US IP → `200`, Kenya content
- Every URL in `sitemap.xml` returns `200` (script it)
- Rich Results Test: no errors
- A real test form submission lands in the inbox

---

## FINAL REPORT

End with:

1. A table of every URL whose status changed: old URL → new status (301/410) → destination.
2. The complete list of `{{TODO: HEZRON}}` placeholders, grouped by phase, each with what I need to supply.
3. Anything you found that wasn't in this brief — especially in the form handler, the analytics setup, and any remaining templated content.
4. Anything you chose not to do, and why.
5. Before/after Lighthouse scores.

---

## CHECKLIST

**Phase 1 — Doorway pages**
- [ ] City list cut from 21 to 4 (Nairobi, Mombasa, Kisumu, Kampala)
- [ ] Removed city URLs return 410
- [ ] Surviving city pages restructured to require unique per-city content
- [ ] All internal links to removed cities gone
- [ ] Removed URLs stripped from sitemap
- [ ] Kenya boilerplate leaking into non-Kenya templates removed

**Phase 2 — URL consolidation**
- [ ] One canonical URL per service under `/services/<slug>`
- [ ] Content merged, nothing lost
- [ ] 301 redirects from every variant in `next.config.js`
- [ ] Self-referencing canonical on every indexable page
- [ ] Every internal link points at a canonical URL (zero redirect hops)
- [ ] Service list rendered from one shared data module

**Phase 3 — Geo-redirect**
- [ ] IP redirect on `/` removed
- [ ] `/` serves Kenya homepage to all visitors and bots
- [ ] Reciprocal hreflang between `/` and `/us` + `x-default`
- [ ] Dismissible US banner replaces the redirect
- [ ] `/us` footer no longer contradicts the page

**Phase 4 — Truthful claims**
- [ ] `lib/company-stats.ts` created; all stats imported from it
- [ ] Conflicting stats (1,000+ vs 50+, etc.) resolved to one source
- [ ] All struck-through anchor prices and "Save KSh X" badges deleted
- [ ] All scarcity/urgency counters deleted
- [ ] Unverified badges removed pending confirmation
- [ ] Pricing inconsistencies flagged in report

**Phase 5 — Form and CTAs**
- [ ] Budget bands in KES, matched to real packages, field optional
- [ ] Required fields reduced to four
- [ ] Form submission traced end to end and confirmed delivering
- [ ] Honeypot + rate limiting added
- [ ] "Schedule a Call" wired to a real booking link
- [ ] All `href="#"` eliminated
- [ ] Phone rendered `+254 707 615 535` everywhere
- [ ] Social links render as icons/labels, not raw URLs
- [ ] WhatsApp CTA works on mobile

**Phase 6 — Metadata**
- [ ] Unique title + description on every page
- [ ] All keywords meta tags deleted
- [ ] Organization, LocalBusiness, Service, FAQPage, BreadcrumbList JSON-LD added and validating
- [ ] OG images and `og:url` on every page
- [ ] `robots.txt` correct and references sitemap
- [ ] `sitemap.xml` contains only canonical 200-status URLs

**Phase 7 — Local SEO**
- [ ] `lib/business-info.ts` created
- [ ] NAP byte-identical in footer, contact page, and schema
- [ ] Map embed points at the real address
- [ ] Reviews component scaffolded, empty, not fabricated

**Phase 8 — Content**
- [ ] `/blog` built with MDX, index, post pages, RSS
- [ ] Blog in nav, footer, sitemap
- [ ] Three posts scaffolded with frontmatter and outlines only
- [ ] `Article` schema validating

**Phase 9 — Performance & accessibility**
- [ ] Lighthouse run before/after on four pages
- [ ] All images sized, `next/image`, meaningful alt
- [ ] LCP and CLS checked on animated hero
- [ ] WCAG 2.1 AA audited; gaps flagged
- [ ] `prefers-reduced-motion` respected

**Verification**
- [ ] All grep checks empty
- [ ] All curl status checks correct
- [ ] Every sitemap URL returns 200
- [ ] Rich Results Test clean
- [ ] Test form submission received
- [ ] Final report delivered with TODO list

---

## WHAT I DO MYSELF AFTER THIS RUN (not your job)

Listed so you don't attempt them: check Google Search Console Manual Actions; submit removal requests for the 410'd URLs; claim and verify the Google Business Profile; request reviews from past clients; supply real stats, address, booking link, and case-study content for the TODO placeholders; write the blog posts.
