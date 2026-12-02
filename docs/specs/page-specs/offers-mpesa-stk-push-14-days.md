# M-Pesa STK Push in 14 Days (Fixed-Price Offer)

URL: `/offers/mpesa-stk-push-14-days`            Wave: 1        Owner role: Full-Stack Engineer + Product Lead  
Buyer segment: Kenya SME  
Search intent: transactional  
Primary keyword: `mpesa stk push integration`     Secondary keywords: `lipa na mpesa online integration`, `stk push developer kenya`  
Title tag (<=60 chars): `M-Pesa STK Push Integration Live in 14 Days | BitWorks` *(55 chars)*  
Meta description (150-155 chars): `Fixed-price M-Pesa STK Push integration in Kenya. Sandbox build, Safaricom go-live tests, callback verification, and automatic order updates in 14 days.` *(152 chars)*  
H1: `M-Pesa STK Push Integration: Fixed Price, Live in 14 Days`  
Purpose and conversion goal: Convert high-intent e-commerce/SaaS/app owners into instant WhatsApp/Quote sprint bookings.

Sections in order:
1. Sprint Offer Hero (`OfferSprintHero`) — 14-day guarantee, price pill, CTA.
2. What Is Included vs Excluded — clear scope checklist preventing scope creep.
3. Day-by-Day 14-Day Sprint Breakdown (Days 1–3 credentials & OAuth, Days 4–8 Express STK + callback endpoint + Query fallback, Days 9–12 Go-Live test cases, Days 13–14 production verification & handover).
4. Supported Tech Stacks (Next.js/Node, Laravel, Django, WooCommerce, Shopify middleware, React Native/Flutter).
5. Callback Failure-Proofing (Handling result codes `1032` user cancelled, `1` insufficient funds, `1037` DS timeout, and `STK Query` backup).
6. Pricing & Timeline Block.
7. FAQs & CTA Band.

Unique content requirements:
- Cite specific Daraja STK result-code behaviors and link error diagnostics directly to `/tools/daraja-error-decoder`.
- State prerequisites clearly: Business Till or Paybill, Safaricom Business Administrator Portal login, and HTTPS callback domain.

Proof elements:
- Sequence diagram (`Checkout -> /stkpush -> Safaricom -> Callback -> /stkquery`) + verified code snippet + link to `/tools/daraja-error-decoder`.

Pricing and timeline block:
- Fixed Sprint Price: **KES 65,000 – 95,000 (`$500 – $730`)** depending on existing codebase complexity | **14 Calendar Days**.
- Includes: Express STK Push, `ResultCode` state handling, Transaction Status query cron/fallback, Daraja go-live checklist completion, 30-day post-launch bug support. Excludes B2C payouts or multi-tenant ledger splits.

FAQs (5-8):
1. Do I need a Paybill or Buy Goods Till before starting this 14-day sprint?
2. What happens if a customer closes the STK prompt without entering their PIN (`ResultCode 1032`)?
3. How do you ensure a payment isn't lost if Safaricom's callback times out?
4. Is the 14-day timeline realistic if I don't yet have Safaricom Daraja Production approval?
5. Can you integrate STK Push into an existing Laravel or WordPress/WooCommerce site without downtime?

Schema types: `Service` (+ `Offer`), `FAQPage`, `BreadcrumbList`  
Internal links: up to `/services/mpesa-integration-kenya`, across `/offers/daraja-go-live-support`, `/compare/stk-push-vs-c2b`, down `/pricing/mpesa-integration`, `/tools/daraja-error-decoder`  
CTA: Primary `Book 14-Day Sprint` (`/get-a-quote?offer=stk-push-14d`), Secondary `WhatsApp Sprint Desk`  
Canonical and hreflang: Self-canonical; no hreflang.  
Acceptance criteria:
- Renders KES & USD sprint rates cleanly; 301 receives `/mpesa-stk-push-daraja-api-integration-kenya`; GA4 `generate_lead` & `whatsapp_click` verified.
