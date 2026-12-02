# Safaricom Daraja Go-Live Support

URL: `/offers/daraja-go-live-support`            Wave: 1        Owner role: Senior Backend Engineer  
Buyer segment: Kenya SME / In-House Dev Teams  
Search intent: transactional  
Primary keyword: `safaricom daraja go live`     Secondary keywords: `daraja production approval kenya`, `fix daraja go live errors`  
Title tag (<=60 chars): `Daraja Go-Live Support: Pass Safaricom Review | BitWorks` *(56 chars)*  
Meta description (150-155 chars): `Stuck in Safaricom Daraja sandbox? We fix test-case rejections, Initiator Security Credentials, OTP linking, and go live in 3–5 business days.` *(142 chars)*  
H1: `Daraja Go-Live Support: Get Your M-Pesa API Approved Fast`  
Purpose and conversion goal: Rescue founders and dev teams stalled at Safaricom's Go-Live certification stage with a fast 3–5 day rescue sprint.

Sections in order:
1. Hero (`OfferSprintHero`) — rescue offer for blocked Daraja apps.
2. Top 6 Reasons Daraja Go-Live Applications Fail (wrong Shortcode Owner OTP vs Organization role, unencrypted `SecurityCredential` using sandbox vs production `.cer`, invalid public HTTPS callback returning non-200, missing mandatory test-case logs, misconfigured `PartyA`/`PartyB`, expired portal admin certificates).
3. What BitWorks Completes in 3–5 Business Days (code & payload audit, test-case verification, Safaricom Org Portal role setup checklist, production cutover smoke test).
4. Supported Daraja APIs (Express STK, C2B, B2C, B2B, Transaction Status, Account Balance, Reversal).
5. Pricing & Timeline Block.
6. FAQs & CTA Band.

Unique content requirements:
- Explain the distinction between `.cer` sandbox vs production certificates for `SecurityCredential` generation in B2C/Status APIs.
- Link straight into `/tools/daraja-error-decoder` for common auth (`400.002.02`, `500.001.1001`) codes.

Proof elements:
- Checklist of exact Safaricom Organization Portal prerequisites + error resolution examples verified from `daraja-error-decoder`.

Pricing and timeline block:
- Rescue Sprint Fee: **KES 35,000 – 65,000 (`$270 – $500`)** | **3–5 Business Days**.
- Includes end-to-end payload debug, Go-Live test-case completion, production `.cer` encryption helper, and live KES 1–10 production verification test.

FAQs (5-8):
1. Why is my Daraja app stuck on "Under Review" or rejected during Go-Live?
2. Can you help if our in-house or freelance developer disappeared mid-integration?
3. What do you need from our Safaricom M-Pesa Business Portal to trigger OTP approval?
4. Do we need an SSL certificate with TLS 1.2+ on our callback domain?
5. What happens if our code still fails after production credentials are issued?

Schema types: `Service` (+ `Offer`), `FAQPage`, `BreadcrumbList`  
Internal links: up to `/services/mpesa-integration-kenya`, across `/offers/mpesa-stk-push-14-days`, `/offers/mpesa-paybill-reconciliation`, down `/tools/daraja-error-decoder`  
CTA: Primary `Unblock My Daraja Go-Live` (`/get-a-quote?offer=daraja-golive`), Secondary `WhatsApp Support`  
Canonical and hreflang: Self-canonical; no hreflang.  
Acceptance criteria:
- Clearly separates Safaricom portal timelines from BitWorks engineering work; includes KES/USD fee; links to `/tools/daraja-error-decoder`.
