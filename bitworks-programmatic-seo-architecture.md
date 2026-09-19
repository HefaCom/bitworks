# BitWorks Programmatic SEO Architecture
## Scaling to 1,500+ pages that can actually rank

---

# PART 0 — The rule everything else follows

A page earns indexing if it contains **information that exists nowhere else on your site and that someone specifically searched for.**

That information must be *data*, not phrasing. Rewording the same content 21 ways is a doorway page. Publishing 21 different error codes with 21 different fixes is a reference library.

The practical test, applied to every template before it ships:

> Strip out the page title, the H1, and the CTA block. Put two pages from the same template side by side. **If a developer or business owner would find one useful and the other useless for their specific problem, the template is valid. If the two pages are interchangeable, the template is a doorway and must not ship.**

Your current `/seo-optimization/nairobi` vs `/seo-optimization/mombasa` fails this test. Everything below passes it.

**Corollary:** you cannot generate your way to 1,500 pages this month. You can *build the system* for 1,500 this month and fill it over six to nine months, shipping in quality-gated batches. The sequencing in Part 6 is not optional padding — shipping 1,500 thin pages at once is the single fastest way to lose the domain.

---

# PART 1 — Why service × city is capped at 24 pages

Keep it, but small. Location pages work when the page contains genuine local information: a real address, real local clients, local pricing, local regulatory detail. They fail when the city is a variable.

**Allowed:** 6 services × 4 cities = **24 pages** (Nairobi, Mombasa, Kisumu, Kampala).

Each requires, as hard-gated fields that block the build if empty:
- 250+ words of market-specific copy referencing real conditions in that city
- At least one named local client or a clearly-labelled absence
- City-specific pricing if it differs, omitted if it doesn't
- Two FAQs unique to that city

That is the entire legitimate yield from the location axis. The remaining ~1,480 pages come from real data.

---

# PART 2 — The page inventory

| Tier | Cluster | Pages | Search intent | Why it's defensible |
|---|---|---|---|---|
| 1 | Core site | 14 | Brand / commercial | — |
| 2 | Service × city | 24 | Commercial local | Genuine local content, gated |
| 3 | Integration playbooks | 180 | Developer how-to | Working, tested code per combination |
| 4 | Error code reference | 420 | Developer emergency | Each code is a distinct problem with a distinct fix |
| 5 | Vendor comparisons | 310 | Commercial research | Real fee data you collect and verify |
| 6 | Cost & pricing data | 120 | Commercial research | Original survey data you own |
| 7 | Compliance & regulatory | 140 | Business problem | KRA / CBK / ODPC requirements, kept current |
| 8 | Glossary & concepts | 180 | Informational | Definitions grounded in Kenyan practice |
| 9 | Industry solution pages | 60 | Commercial | Real workflows per industry |
| 10 | Blog / editorial | 60+ | Top of funnel | Human-written |
| 11 | Tools & calculators | 20 | Commercial, link-earning | Interactive, genuinely useful |
| | **Total** | **~1,528** | | |

---

## Tier 3 — Integration Playbooks (180 pages)

**URL:** `/build/{rail}/{stack}` — e.g. `/build/mpesa-stk-push/laravel`

**Axis A — Rails (15):** M-Pesa STK Push, M-Pesa C2B, M-Pesa B2C, M-Pesa B2B, M-Pesa Reversal, M-Pesa Transaction Status, Airtel Money Collections, KRA eTIMS Invoicing, Pesapal v3, Flutterwave, Paystack, DPO Pay, Equity Jenga API, Co-op Bank API, Safaricom Daraja OAuth

**Axis B — Stacks (12):** Laravel, Node/Express, Next.js (App Router), Django, Flask, Rails, Spring Boot, .NET Core, Go, Flutter, React Native, WordPress/WooCommerce

15 × 12 = 180.

**This tier only ships when the code is real.** Each page must contain:
- A working, tested code sample for that exact rail-and-stack combination — not pseudocode, not the same snippet with the language name changed
- Sandbox credentials setup steps specific to that stack
- The callback/webhook handler, which differs materially per framework
- The three failure modes most common to that combination
- A link to a public GitHub repo with the runnable example

**Build gate:** if a combination has no verified working code in the repo, the page does not render and is excluded from the sitemap. Better to ship 60 real playbooks than 180 hollow ones.

Realistic first batch: the 5 rails you have actually shipped in client work × the 6 stacks you actually use = 30 pages. Expand as you build.

---

## Tier 4 — Error Code Reference (420 pages)

**URL:** `/errors/{provider}/{code}` — e.g. `/errors/mpesa/2001`, `/errors/etims/904`

This is the highest-value tier on the list and the most defensible. Nobody searching "M-Pesa error 2001" is browsing — they have a broken production checkout and they will click the first result that solves it.

**Sources:**
| Provider | Codes | Notes |
|---|---|---|
| M-Pesa Daraja | ~70 | Response codes, result codes, OAuth errors |
| KRA eTIMS | ~110 | Extensive documented error set |
| Flutterwave | ~50 | |
| Pesapal | ~40 | |
| Paystack | ~35 | |
| DPO Pay | ~45 | |
| Airtel Money | ~30 | |
| Jenga / Equity | ~40 | |

Each page carries, as structured fields:
- The literal error string and numeric code
- Plain-English meaning
- The 2–4 conditions that actually trigger it
- Step-by-step resolution
- A code snippet showing the fix
- What it is commonly confused with
- Whether it is retryable and the correct backoff

**These are unique by construction** — error 2001 and error 2006 have different causes and different fixes. This tier cannot become a doorway set unless you pad it with codes you haven't researched. Don't.

---

## Tier 5 — Vendor Comparisons (310 pages)

Three sub-clusters, each a hub with individual reviews plus pairwise comparisons.

**5a. Payment gateways (78):** 12 gateways → 12 individual + 66 pairwise
`/compare/payment-gateways/{a}-vs-{b}`

**5b. Hosting for Kenyan sites (66):** 12 providers → 12 + 54
`/compare/hosting/{a}-vs-{b}`

**5c. Business software (166):** accounting/eTIMS-compliant, POS, SACCO core banking, HR/payroll with NSSF+NHIF+PAYE
`/compare/{category}/{a}-vs-{b}`

**Non-negotiable:** every comparison page must contain a data table of **verified, dated figures** — transaction fees, settlement times, KES support, API availability, eTIMS certification status, uptime, support hours. You collect these. You date-stamp them. You re-verify quarterly.

Pairwise generation is exactly where this tier could degenerate. **Only generate a pair if both vendors are in the same category and at least four comparison dimensions differ.** Identical-on-every-axis pairs get suppressed and redirected to the category hub.

---

## Tier 6 — Cost & Pricing Data (120 pages)

`/cost/{item}` — "cost of an e-commerce website in Kenya", "cost of M-Pesa integration", "SACCO software cost in Kenya", "app development cost Nairobi"

**This tier requires original data.** Survey 30–50 Kenyan businesses and agencies, publish real ranges with methodology and sample size, update annually. Original data is what earns links, and links are what you're actually missing.

Without the survey, cap this tier at 15 pages covering only services you personally price. Do not generate 120 cost pages from guesses.

---

## Tier 7 — Compliance & Regulatory (140 pages)

`/compliance/{topic}` — eTIMS onboarding by business type, KRA PIN requirements, Data Protection Act 2019 obligations, ODPC registration thresholds, CBK payment service provider rules, NSSF/NHIF/SHIF payroll rates, county-level business permits.

These solve the problem you said you want to solve: real things that block real businesses. They're also the strongest lead magnets on the site — a business reading about eTIMS integration requirements is a business that needs eTIMS integration built.

**Requires a maintenance owner.** Regulatory pages that go stale are worse than no pages. Each carries a `lastVerified` date, rendered visibly, and anything older than 180 days triggers a build warning.

---

## Tier 8 — Glossary (180 pages)

`/glossary/{term}` — STK Push, C2B, paybill vs till, settlement window, chargeback, eTIMS CU, TIMS, webhook, idempotency key, PCI-DSS, 3DS, KYC, and so on.

Short pages (250–400 words) are fine here *if* each definition is written in Kenyan context with a concrete local example. A generic Wikipedia-style definition adds nothing and should not ship.

---

## Tier 9 — Industry Solutions (60 pages)

`/industries/{industry}` and `/industries/{industry}/{service}`

12 industries (SACCO, matatu/transport, agritech, healthcare, education, hospitality, retail, logistics, real estate, NGO, professional services, manufacturing) × 5 core services.

Each needs the actual workflow for that industry — a SACCO's loan-appraisal flow is not a hotel's booking flow — plus the compliance constraints specific to it. If you cannot describe the workflow specifically, don't ship the page.

---

## Tier 11 — Tools & Calculators (20 pages)

`/tools/{name}` — M-Pesa transaction fee calculator, PAYE/NSSF/SHIF payroll calculator, eTIMS invoice validator, website cost estimator, VAT calculator, paybill/till decision tool, API response decoder (paste a Daraja error, get the fix — feeds Tier 4).

**These are your link magnets.** A genuinely useful free calculator earns the backlinks that make everything else rank. Budget real engineering time here; it matters more than 300 additional comparison pages.

---

# PART 3 — Internal linking architecture

You asked for 4+ internal links per page. Here's the topology that delivers it without creating a link farm.

## Topology: hub → cluster hub → leaf, maximum depth 3 from home

```
Home
├── /build            (rail hub)     → 15 rail hubs → 180 leaves
├── /errors           (provider hub) → 8 provider hubs → 420 leaves
├── /compare          (category hub) → 3 category hubs → 310 leaves
├── /cost, /compliance, /glossary, /industries, /tools
└── /services (commercial)  ← every informational leaf routes here
```

## Mandatory link slots per leaf page (6 total)

Every programmatic page renders exactly these, generated from relationships in the data — never random:

| # | Slot | Rule | Example on `/build/mpesa-stk-push/laravel` |
|---|---|---|---|
| 1 | **Breadcrumb up** | Parent hub | → `/build/mpesa-stk-push` |
| 2 | **Sibling, axis A** | Same rail, different stack (pick 3, rotate deterministically by hash) | → `/build/mpesa-stk-push/nodejs` |
| 3 | **Sibling, axis B** | Same stack, different rail | → `/build/etims-invoicing/laravel` |
| 4 | **Cross-cluster: problem** | Most relevant error page | → `/errors/mpesa/2001` |
| 5 | **Cross-cluster: concept** | Glossary term used on the page | → `/glossary/stk-push` |
| 6 | **Commercial** | The service that solves this | → `/services/web-development` |

**Rules enforced in code:**
- Links are derived from data relationships (shared rail, shared stack, referenced error code, referenced term), never from a random selector — random internal linking is a recognisable footprint.
- Descriptive anchor text pulled from the target's H1. Never "click here", never exact-match keyword stuffing.
- **Zero orphans:** a build-time check fails the build if any indexable URL has fewer than 3 inbound internal links.
- **Reciprocity cap:** no two pages may be each other's only link partner.
- Every hub links to *all* its children (paginated at 50 with `rel` pagination), so crawl paths stay shallow.
- Commercial pages (`/services/*`) receive links from every relevant leaf — this is how informational authority flows into the pages that sell.

## Link equity direction

Informational tiers (3, 4, 7, 8) are where you'll earn links. Tiers 2, 9 and `/services/*` are where you convert. Slot 6 is the pipe between them. Don't over-optimise it — one contextual commercial link per page, placed after the content solves the problem, not before.

---

# PART 4 — Dynamic SEO metadata system

Every page's metadata generates from structured data, with uniqueness enforced at build time.

## Per-entity required fields

Every record in every dataset carries:

```ts
interface SeoEntity {
  slug: string
  title: string          // < 60 chars, unique across the entire site
  metaDescription: string // 120–155 chars, unique across the entire site
  h1: string             // must differ from title
  primaryKeyword: string
  intent: 'informational' | 'commercial' | 'transactional' | 'emergency'
  lastVerified: string   // ISO date
  contentHash: string    // computed from body content
  linkTargets: {...}     // the 6 slots above
  schema: SchemaType[]
}
```

## Build-time uniqueness gates — the build fails if any trip

1. **Duplicate title or description** → fail, listing the collisions.
2. **Title or description exceeds length limits** → fail.
3. **Content similarity:** compute a shingled similarity score between every page and every other page in the same template. **Any pair above 70% similarity fails the build.** This single check is what prevents you from ever rebuilding the doorway problem. It is the most important thing in this document.
4. **Thin content:** any page under 350 words of substantive body content (excluding nav, footer, CTA, boilerplate) is excluded from the sitemap and marked `noindex` automatically.
5. **Orphan check:** fewer than 3 inbound internal links → fail.
6. **Staleness:** `lastVerified` older than 180 days on a compliance or pricing page → build warning, and after 365 days, automatic `noindex`.

## Schema per tier

| Tier | JSON-LD |
|---|---|
| Integration playbooks | `TechArticle` + `HowTo` + `SoftwareSourceCode` + `BreadcrumbList` |
| Error codes | `TechArticle` + `FAQPage` + `BreadcrumbList` |
| Comparisons | `Article` + `ItemList` + `FAQPage` |
| Cost pages | `Article` + `Dataset` (with methodology) |
| Compliance | `Article` + `FAQPage`, with `dateModified` |
| Glossary | `DefinedTerm` + `DefinedTermSet` |
| Service / city | `Service` + `LocalBusiness` + `FAQPage` |
| Tools | `WebApplication` + `SoftwareApplication` |

## Rendering and crawl

- **SSG** (`generateStaticParams`) for everything stable. ISR with a 24h revalidate only for pages with live data.
- Sitemap **index** with per-tier sitemaps, max 5,000 URLs each: `/sitemap.xml` → `/sitemaps/build.xml`, `/sitemaps/errors.xml`, etc.
- Sitemaps contain **only** pages that passed every gate above.
- Return `304` correctly and set sensible `Cache-Control` — with 1,500 pages, crawl efficiency is a real variable.

---

# PART 5 — Data model

```
/data
  /rails          15 records — endpoints, auth, sandbox, callback shape, gotchas
  /stacks         12 records — language, framework, http client, idiom notes
  /playbooks      rail × stack — code (verified: bool), repo URL, failure modes
  /errors         420 records — provider, code, meaning, triggers, fix, snippet
  /vendors        ~60 records — fees, settlement, API, eTIMS status, verifiedAt
  /comparisons    generated pairs, with a differenceScore gate
  /costs          survey data — ranges, sample size, methodology, year
  /compliance     140 records — requirement, who it applies to, deadline, source URL
  /glossary       180 records — term, definition, Kenyan example, related terms
  /industries     12 records — workflow, constraints, typical stack
  /cities         4 records — gated unique content
```

Everything is typed, everything is validated with Zod at build, `verified: false` records never render.

---

# PART 6 — Shipping sequence

**Do not deploy 1,500 pages at once.** A domain that goes from 130 to 1,500 pages overnight, while possibly already under a quality demotion, is requesting a manual review. Ship in batches, watch Search Console between them.

| Phase | Weeks | Ships | Cumulative | Gate before next phase |
|---|---|---|---|---|
| 0 | 1–2 | Run the previous remediation prompt: 410 the old city pages, consolidate URLs, fix claims, GBP, hreflang | ~40 | **Manual Actions clear.** Do not proceed otherwise. |
| 1 | 3–6 | Error reference: M-Pesa + eTIMS only (180) | ~220 | 60%+ indexed within 4 weeks |
| 2 | 7–10 | Integration playbooks: verified combinations only (~30), + 4 tools | ~254 | Indexation holding, impressions rising |
| 3 | 11–16 | Glossary (180) + compliance (140) | ~574 | Indexation rate still above 60% |
| 4 | 17–24 | Remaining error providers (240) + comparisons batch 1 (120) | ~934 | Verified vendor data collected |
| 5 | 25–32 | Comparisons batch 2 (190) + industries (60) + cities (24) | ~1,208 | — |
| 6 | 33–40 | Remaining playbooks (150) + cost pages after survey (120) + tools | ~1,528 | — |

**Kill switch:** if indexation rate for any batch falls below 40% after six weeks, stop publishing, `noindex` the worst-performing half of that batch, and diagnose before continuing. Indexation rate is your early warning that Google has started classifying the template as low quality.

---

# PART 7 — What actually determines whether this works

Ranked honestly, because the architecture is the easy part:

1. **Whether the data is real.** 420 error pages with researched fixes will outrank 4,000 generated ones, permanently.
2. **Backlinks.** You currently have close to none. The calculators (Tier 11) and the cost survey (Tier 6) are your acquisition mechanism — build them early, pitch them to Kenyan dev communities, Techweez, iHub, and the Safaricom developer forums. Without links, 1,500 pages still rank for nothing.
3. **Whether the Manual Action is cleared.** Everything here is void until that's resolved.
4. **Whether the pages convert.** 10,000 developers reading error pages is worth nothing without a path from "you fixed my bug" to "you could build this for us." Slot 6 plus a genuinely useful lead magnet per cluster.
5. **Maintenance.** Fee data, regulations and API versions change. Stale programmatic content decays into exactly the thin content you're trying to escape. Budget ongoing hours, not just build hours.

## Honest expectations

- **Months 1–2:** traffic likely flat or down as the doorway pages are removed. This is correct and necessary.
- **Months 3–5:** error and glossary pages begin picking up long-tail impressions. Low volume, very high intent.
- **Months 6–9:** compounding as internal links and the first backlinks take effect. First inbound leads attributable to organic.
- **Months 9–18:** comparison and cost pages mature; these carry the commercial intent.

Anyone promising faster than this on a domain in your current position is selling you the thing that got you here.

---

# PART 8 — Implementation prompt for Antigravity

> Run the previous remediation prompt to completion **first**. This one assumes a clean, consolidated site.

---

**ROLE:** You are a senior Next.js engineer building a programmatic SEO system for bitworkske.com. You are implementing the architecture specified above. Read it fully before writing code.

**PRIME DIRECTIVE:** You are building the *system*, not the content. Content comes from typed, validated data files that a human fills. **Never generate placeholder body copy to make a page render.** A page without real data must not build. If you find yourself writing filler prose to satisfy a word count, stop and report it — that is the exact failure this system exists to prevent.

**BUILD IN THIS ORDER:**

1. **Data layer.** Create `/data` with the directory structure in Part 5. Define Zod schemas for every entity type matching the `SeoEntity` interface. Write a loader that validates at build time and throws on any invalid or `verified: false` record. Seed each dataset with **3 real, fully-populated example records** — no more — so the system is demonstrably working without shipping thin pages.

2. **SEO gate module** (`lib/seo-gates.ts`). Implement all six build-time gates from Part 4. The similarity gate is the critical one: implement shingled n-gram comparison (n=5) across all pages sharing a template, failing the build on any pair above 0.70 similarity, and printing the offending slugs. Write unit tests for it, including a deliberately duplicated pair that must fail.

3. **Internal link engine** (`lib/internal-links.ts`). Implement the six-slot model from Part 3, deriving every link from data relationships. Deterministic rotation by slug hash so sibling selection is stable across builds. Include the orphan check (minimum 3 inbound) and the reciprocity cap as build-time assertions.

4. **Metadata engine** (`lib/seo-metadata.ts`). `generateMetadata` per template producing unique title, description, canonical, OG, Twitter, and tier-appropriate JSON-LD per Part 4.

5. **Route templates.** Build `/build/[rail]/[stack]`, `/errors/[provider]/[code]`, `/compare/[category]/[slug]`, `/glossary/[term]`, `/compliance/[topic]`, `/cost/[item]`, `/industries/[industry]`, plus every hub index with pagination. Each uses `generateStaticParams` filtered to records that pass all gates.

6. **Sitemap index.** Per-tier sitemaps under `/sitemaps/`, referenced from `/sitemap.xml`, containing only gate-passing URLs. Add `robots.txt` pointing at the index.

7. **Content ops tooling.** A CLI (`npm run content:check`) that reports per-tier: total records, gate-passing records, failures with reasons, orphan pages, duplicate titles, similarity collisions, and staleness warnings. This is what makes the system maintainable — build it properly.

8. **Three real tools** from Tier 11: M-Pesa fee calculator, PAYE/NSSF/SHIF payroll calculator, Daraja error decoder (which deep-links into `/errors/mpesa/*`). Fully working, with schema markup and embeddable widget code — these are the link magnets.

**DO NOT:**
- Generate more than 3 seed records per dataset
- Write body content for any entity
- Ship any route whose dataset is empty
- Weaken or disable any gate to make the build pass — if a gate fails, report it
- Create the pairwise comparison pages until vendor data with a `differenceScore` above threshold exists

**DELIVER:**
- A report of every gate, how it's implemented, and its test coverage
- A content-entry guide: exactly which fields a human must fill per tier, with one worked example
- The `content:check` output on the seed data
- A projected page count per tier once data is filled, with the gates applied

---

## CHECKLIST

**Foundation**
- [ ] Previous remediation prompt completed; Manual Actions clear
- [ ] `/data` structure created with Zod schemas for all 11 datasets
- [ ] Loader validates at build, throws on invalid or unverified records
- [ ] 3 real seed records per dataset, no filler

**Gates** *(the part that keeps you safe)*
- [ ] Duplicate title/description gate
- [ ] Length gate (60 / 155)
- [ ] **Similarity gate at 0.70, with tests**
- [ ] Thin content gate (350 words, auto-noindex)
- [ ] Orphan gate (min 3 inbound links)
- [ ] Staleness gate (180d warn / 365d noindex)
- [ ] No gate can be bypassed by config

**Internal linking**
- [ ] Six slots implemented, all relationship-derived
- [ ] Deterministic sibling rotation
- [ ] Descriptive anchors from target H1
- [ ] Reciprocity cap enforced
- [ ] Hubs link to all children, paginated
- [ ] Max depth 3 from home verified

**Metadata**
- [ ] Unique title/description/canonical per page
- [ ] Tier-appropriate JSON-LD, validating in Rich Results Test
- [ ] OG images generated per tier
- [ ] hreflang preserved from previous work

**Routes**
- [ ] All 8 dynamic templates + hubs built
- [ ] `generateStaticParams` filtered to gate-passing records only
- [ ] Sitemap index with per-tier files
- [ ] Empty datasets produce no routes

**Tools**
- [ ] M-Pesa fee calculator
- [ ] Payroll calculator (PAYE/NSSF/SHIF)
- [ ] Daraja error decoder linked into `/errors/mpesa/*`
- [ ] Embeddable widget code for link acquisition

**Ops**
- [ ] `npm run content:check` reporting all gates
- [ ] Content-entry guide with worked example
- [ ] Per-tier projected page counts
- [ ] Batch-release plan wired to Part 6 phases

---

# PART 9 — The one thing to take from this

You asked for 1,500 pages because you want visibility and sales. The architecture above gets you there — but the pages aren't what produces the result. What produces it is that a developer in Nairobi with a broken M-Pesa callback at 11pm finds your page, it fixes their problem in four minutes, and three weeks later their MD asks who could build the rest of it.

Every gate in Part 4 exists to stop you shipping pages that can't do that. Don't disable them. They are the difference between this system and the one currently sitting on your domain.
