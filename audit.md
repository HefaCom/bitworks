bitworkske.com: why the traffic and the clients aren't arriving
A crawl-based review of the live site. Twelve findings, ranked by how much each one is costing you, with the specific fix for each.

19 September 2026
Pages crawled: home (/ and /us), services, service detail, city page, portfolio, contact
Method: live fetch + index check
Short version: nothing is broken in a way that throws an error. The site loads, looks modern, and is built on a solid stack. The problem is structural and it is self-inflicted in three places.

One: the same six services are published at four different URL patterns, so the site competes with itself for every keyword it targets.

Two: roughly 130 auto-generated city pages are live — Nairobi, Cairo, Riyadh, Casablanca, Johannesburg and more — each about 95% identical to its parent. This is the exact pattern Google's spam policy names as doorway pages and scaled content abuse. It is the most likely reason the whole domain is being held down, not just those pages.

Three: for the visitors who do land, the page argues against itself. One page claims 1,000+ businesses served, another claims 50+. Pricing shows a 93% discount off an anchor that isn't real. The contact form's smallest budget option is roughly 25× your own cheapest package.

Fixing one and two is what unblocks traffic. Fixing three is what converts it. Doing three without one and two just means a more persuasive page that nobody finds.

The findings
CRITICAL · Indexing
1. Four parallel URL systems for the same six services
Every service exists at multiple live addresses, and your own internal links disagree about which one is real.

Footer links to /seo-optimization, /web-development, /data-analytics-ai.
The services dropdown links to /services/seo-optimization, /services/web-mobile-development.
The services page body links to /services/web-development.
The SEO page's own footer CTA says "View full service details" and points to /services/seo-optimization — a different page from the one you're reading.
The US section adds a fifth: /us/seo-marketing, /us/web-design.
Google has to choose one version per service and discards the rest. Your internal links, which are the strongest ranking signal you control, are spread across all of them. Neither version accumulates enough authority to rank.

Fix: pick one canonical path per service — I'd keep /services/<name> — 301 every other variant to it, set a self-referencing canonical tag on each, and update every internal link including the footer. This is a one-day job and it is the highest-leverage change on the list.

CRITICAL · Spam risk
2. ~130 auto-generated city pages that Google treats as doorway pages
Six services × 21 cities. I compared /seo-optimization/nairobi against its parent /seo-optimization line by line: identical stats block (50+ / 200+ / 98% / 5+), identical "common challenges" list, identical pricing table, identical tech stack, identical FAQ, identical CTA. The only differences are the city name and a two-line blurb about the city's population.

Cities published: Nairobi, Mombasa, Nakuru, Kisumu, Eldoret, Thika, Ruiru, Kampala, Entebbe, Mogadishu, Hargeisa, Johannesburg, Cape Town, Durban, Cairo, Alexandria, Casablanca, Marrakesh, Riyadh, Jeddah, Dammam.

Proof it's templated: the indexed page /automation-integration/jeddah contains the sentence "designed for the Kenyan market" — the Kenya boilerplate leaked straight into a Saudi Arabia page.
Google's spam policies cover this explicitly under doorway pages and scaled content abuse. The consequence is rarely "those pages don't rank" — it's a sitewide quality demotion or a manual action that suppresses everything, including the pages that deserve to rank.

There's a business-credibility dimension too. A Nairobi agency with no local entity claiming to serve Riyadh, Cairo and Casablanca reads as unserious to anyone who checks.

Fix: keep at most four cities you can genuinely serve and can write 600+ unique words about — Nairobi, Mombasa, Kisumu, Kampala. Serve 410 Gone for the rest (faster de-indexing than noindex), remove every internal link to them, and submit the removals in Search Console. Then open the Manual Actions report immediately — if there's a penalty, that's where it will be, and nothing else you do matters until it's cleared.

CRITICAL · Crawling
3. The homepage IP-redirects, and Googlebot lands on the wrong one
Requesting https://www.bitworkske.com/ from outside Kenya redirects to /us — a completely different brand: "Grow Your American Business", plans from $249/mo, "Trusted by businesses across the US". Googlebot crawls predominantly from US IP ranges, so Google's primary understanding of your homepage is the American page.

That page then contradicts itself in its own footer: "We help Kenyan businesses, startups, and influencers" above a Nairobi address and a +254 number. You are simultaneously telling Google you're a US agency and a Kenyan one, on the same URL.

Fix: stop redirecting the root by IP. Serve a stable homepage at /, keep /us as a separate page, and connect them with hreflang (en-KE, en-US, plus x-default). If you want geo-personalisation, offer a dismissible banner — "Looking for our US plans?" — rather than a redirect.

HIGH · Trust
4. Your numbers contradict each other between pages
Claim	Homepage / US page	Service pages
Businesses served	1,000+	50+
Satisfaction / retention	97% retention, 4.9/5 from 500+ reviews	98% satisfaction
Traffic growth	320% average	not stated
A prospect who visits two pages sees 1,000+ and 50+ within thirty seconds. At that point every other number on the site is suspect, including your prices and your timelines. This is likely doing more damage to conversion than any design issue.

The "Google Partner" and "Top Rated Agency" badges compound it. Google Partner is a verifiable status with a public directory listing — if you don't hold it, that badge is a legal as well as a credibility problem.

Fix: decide the true figure, put it in one place in the codebase, and render it everywhere from that source. If the real number is 50 clients in five years, say 50 — it's believable, and believable beats impressive.

HIGH · Trust
5. The pricing and urgency read as fabricated
SEO Starter: KSh 350,000 → KSh 25,000 (a 93% discount).
SEO Enterprise: KSh 75,000 — less than a quarter of the Starter plan's own anchor price.
"Only 3 spots left for new clients this month" — identical text on all ~130 pages.
"New client onboarded 2 hours ago" and "Limited onboarding spots available this month" on the US homepage.
The struck-through anchor doesn't survive five seconds of arithmetic, and a B2B buyer spending KSh 500,000 does that arithmetic. Permanent scarcity counters ("only 3 spots" on every page, every month) are a recognised dark pattern and are the kind of thing a serious client's procurement person screenshots.

Fix: remove every struck-through anchor price and every countdown or spot-counter. State real prices. If capacity is genuinely limited, say "we take on four new retainers a quarter" — that's specific and it's true.

HIGH · Conversion
6. The contact form disqualifies the clients you actually want
The budget dropdown's smallest option is "Under $10,000" — about KSh 1,300,000. Your own site sells a web MVP at KSh 50,000 and SEO Starter at KSh 25,000.

So a Nairobi SME with a realistic KSh 80,000 budget — precisely your target customer — opens the form, sees that the entry tier starts 16× above what they have, and leaves. The form is filtering out your entire actual market. Currency is wrong too: USD ranges on a page selling in KES.

Fix: replace with KES bands matched to your real packages — Under KSh 50,000 / KSh 50,000–150,000 / KSh 150,000–500,000 / KSh 500,000+ / Not sure yet. Make budget optional. Cut the form to name, email, WhatsApp, and "what do you need" — every extra required field costs you submissions. And test the form end to end today; I can't verify from outside that submissions are actually being delivered, and a silently failing form would explain "no clients" on its own.

HIGH · Proof
7. Sixteen portfolio projects, zero named clients
The portfolio lists 16 case studies with no client names, no logos, no named testimonials, and no measurable outcomes. Several names — QuickCart E-commerce, FleetFlow Logistics, StayNow Hospitality, PropFlow Real Estate CRM, AidTrack, CivicFlow, GridSense — read as placeholders rather than delivered work, and the tech-stack chips are the only concrete detail on each card.

Buyers don't evaluate breadth, they evaluate evidence. Sixteen anonymous projects convert worse than two real ones.

Fix: pick the two or three projects you can name. For each: client name and logo (with permission), the problem, what you built, and one measured result with a date — "cut checkout drop-off from 68% to 41% over four months". Add a named testimonial with a face and a job title. Delete or clearly relabel anything that wasn't a paid client engagement; one invented case study discovered is worse than an empty portfolio.

HIGH · Traffic
8. No blog, no articles, no content of any kind
There is no blog link in the navigation or the footer, and no editorial content anywhere on the site. Meanwhile your Professional plan promises clients "1–2 SEO blog posts per month".

This matters twice. Commercially, an SEO agency that publishes nothing has no demonstration of the service it sells. Technically, service pages only capture people already searching "SEO agency Nairobi" — a tiny, expensive, competitive slice. Everything upstream of that ("how much does a website cost in Kenya", "M-Pesa Daraja integration guide", "Google Business Profile setup Kenya") is where the volume is, and you have nothing aimed at it.

Fix: one genuinely useful article every two weeks, written from real project experience — M-Pesa integration gotchas, Kenyan hosting and latency, what a website actually costs here and why. Ten of those will out-earn 130 city pages, and they'll survive Google's next update.

MEDIUM · On-page
9. Metadata is missing or duplicated on key pages
/portfolio and /contact both ship the generic homepage title "BitWorks - Turning Ideas into Digital Reality" and the homepage meta description.
/services, /portfolio and /contact have no canonical tag.
Every page carries a meta keywords tag — ignored by Google since 2009.
No structured data observed for Organization, LocalBusiness, Service or FAQPage, despite the site having FAQ blocks on nearly every page.
Fix: unique title (under 60 characters) and description (under 155) per page, self-referencing canonicals everywhere, drop the keywords tags, and add JSON-LD: Organization and LocalBusiness sitewide, FAQPage on pages with real FAQs, BreadcrumbList on service pages. FAQ markup is the cheapest way to take extra space in results.

MEDIUM · UX
10. Dead links and a phone number that can't be dialled
Contact page: "Schedule a Call" → #. "Visit our office in Nairobi" → #. "Hours" → #.
Footer phone renders as (707) 615 535 — US formatting applied to a Kenyan number. It looks like an Oregon area code and is not dialable as shown.
Footer social links render as raw URLs (https://www.linkedin.com/company/...) instead of labels or icons.
"Schedule a Call" going nowhere is the single most expensive dead link on the site — it's the highest-intent action a visitor can take.

Fix: wire "Schedule a Call" to a real booking link (Cal.com or Google Calendar appointments, both free). Render the phone as +254 707 615 535 everywhere. Remove or populate the empty anchors.

MEDIUM · Local SEO
11. No verified local presence — and this is your fastest traffic win
The footer gives "Nairobi, Kenya" with no street address. The contact page embeds a map pointing at Westlands. There's no link to a Google Business Profile anywhere, and no consistent name/address/phone block for Google to match against.

For "web developer Nairobi" type searches, the map pack sits above the organic results. You cannot appear there without a verified Business Profile with consistent details. You're selling Google Business Profile optimisation while not having done it yourself.

Fix: claim and verify a Google Business Profile with the exact business name, a real Westlands address, +254 707 615 535, and your hours. Publish the identical details in the site footer and in LocalBusiness JSON-LD. Then ask your existing clients for reviews — ten genuine Google reviews will move the needle harder than anything else on this list, and faster.

MEDIUM · Positioning
12. The site can't decide which market it's for
The US homepage's footer sells to Kenyan businesses. The Jeddah automation page describes the Kenyan market. The services page prices in KES; the contact form asks for budget in USD. Copy written for one market keeps surfacing in another.

Google decides what a site is about by consistency of signal. Mixed signals produce a domain that ranks confidently for nothing. So does a homepage that can't tell a human visitor who it serves.

Fix: lead with Kenya and East Africa. That's where you are, where your M-Pesa and SACCO expertise is genuinely differentiated, and where you can win. Keep /us as a deliberate secondary landing page with its own consistent copy, or drop it. Half-committing to the US market is costing you the Kenyan one.

What to do, in order
Check Search Console → Manual Actions today. If there's a doorway or scaled-content penalty, that's your answer and everything else waits. While you're in there: compare impressions to clicks, and check the Pages report for how many URLs are "Crawled – currently not indexed". That count will tell you how much of the city-page set Google already rejected.
Delete the city pages. Keep three or four, 410 the rest, strip the internal links. This is the fix most likely to lift the whole domain.
Consolidate to one URL per service. 301 the duplicates, self-referencing canonicals, fix every internal link including the footer.
Stop the homepage IP redirect and put hreflang between / and /us.
Make every claim true. One source for the stats, no fake anchor prices, no permanent "3 spots left", no unverified badges. This takes an afternoon.
Fix the contact form — KES budget bands, fewer required fields, working "Schedule a Call" — and send yourself a test submission to confirm it delivers.
Claim the Google Business Profile and start collecting reviews. Fastest real traffic on this list.
Rebuild the portfolio around two or three named clients with measured results.
Start publishing. One useful article every two weeks, from real project experience.
What I couldn't test from outside
This audit is based on fetching and reading the live pages. Five things need access you have and I don't:

Search Console — manual actions, actual indexed page count, which queries you already get impressions for. This is the single most informative data source and it's free.
Real-world performance — Core Web Vitals on a Kenyan mobile connection. Run PageSpeed Insights on the homepage and the heaviest service page; the Next.js image handling looked reasonable but field data is what counts.
Backlinks — whether anything credible links to you at all. A new domain with no links won't rank regardless of on-page work.
robots.txt and sitemap.xml — I couldn't fetch them. Confirm the sitemap doesn't still list the city pages after you remove them.
Analytics and form delivery — whether GA4 is installed correctly, and whether form submissions actually reach an inbox. Test both.
