---
title: "M-Pesa Daraja API Integration in Kenya: Requirements and Production Checklist"
slug: "m-pesa-daraja-api-integration-what-actually-breaks"
canonical_url: "https://www.bitworkske.com/blog/m-pesa-daraja-api-integration-what-actually-breaks"
publication_action: "Refresh and substantially expand the existing production-focused Daraja article at this URL. Avoid publishing a second page targeting the same primary keyword."
publish_date: "2026-12-15"
category: "Fintech & Integrations"
market: ["Kenya", "East Africa"]
search_intent: "Informational with strong commercial investigation"
primary_keyword: "M-Pesa API integration Kenya"
secondary_keywords:
  - "Safaricom Daraja API integration"
  - "Daraja API requirements"
  - "M-Pesa STK Push integration"
  - "M-Pesa payment gateway integration"
  - "M-Pesa C2B callback"
seo_title: "M-Pesa Daraja API Integration in Kenya | BitWorks"
meta_description: "Learn how to plan a reliable M-Pesa Daraja integration in Kenya, including onboarding, STK Push, C2B callbacks, reconciliation, security and testing."
excerpt: "A production-ready M-Pesa integration needs more than an STK Push prompt. Plan onboarding, callbacks, transaction states, reconciliation, security and operational support."
open_graph_title: "M-Pesa Daraja API Integration: From Sandbox to Production"
open_graph_description: "A practical checklist for Kenyan businesses planning M-Pesa payments on a website, mobile app or custom platform."
featured_image_filename: "mpesa-daraja-api-integration-kenya.webp"
featured_image_alt: "Developer testing a mobile money payment flow on a laptop and smartphone"
featured_image_brief: "Realistic fintech editorial visual showing an online checkout on a laptop and a generic mobile money prompt on a phone; do not reproduce Safaricom logos or fake transaction confirmations."
author: "Hezron Okoko, BitWorks"
review_required: "Before publishing, verify all current Daraja product names, onboarding steps, access requirements and supported APIs in the live Safaricom portal. Never publish live credentials or production endpoint secrets."
tags: ["M-Pesa", "Daraja API", "Fintech Kenya", "Payment Integration", "Webhooks"]
---

# M-Pesa Daraja API Integration in Kenya: Requirements and Production Checklist

Adding M-Pesa to a website or mobile application can make it easier for Kenyan customers to complete payments using a familiar mobile money channel. But an integration is not complete when a payment prompt appears on a phone. The business also needs a dependable way to confirm payment, update an order, reconcile transactions and investigate failures.

Safaricom's [Daraja Developer Portal](https://developer.safaricom.co.ke/) provides access to Safaricom and M-PESA APIs for connecting payment functionality to web and mobile applications. The correct integration depends on the payment journey, the type of business account and the services available to that business.

This guide is for business owners, product managers and technical teams planning an M-Pesa integration in Kenya. It explains the decisions to make before development and the production checks that should not be skipped.

> **Important:** API products, onboarding requirements and portal procedures can change. Confirm current requirements, eligibility and technical documentation directly in the [official Daraja portal](https://developer.safaricom.co.ke/) before implementation.

## Table of contents

- [Choose the payment flow](#choose-the-payment-flow)
- [What to prepare before development](#what-to-prepare-before-development)
- [How a reliable integration should work](#how-a-reliable-integration-should-work)
- [Production risks to plan for](#production-risks-to-plan-for)
- [Security and reconciliation](#security-and-reconciliation)
- [Testing checklist](#testing-checklist)
- [Frequently asked questions](#frequently-asked-questions)

## Choose the payment flow

The business process should determine the API flow, not the other way around. Common payment patterns include:

### Lipa na M-Pesa Online / STK Push

An application initiates a payment request and the customer receives a prompt on their handset to complete the transaction. This can be suitable for an online checkout, booking deposit, invoice or account payment, depending on the business setup and current API terms.

The application should display a clear pending state while the customer responds. Do not mark an order as paid merely because the request was accepted for processing or the prompt was initiated.

### Customer-to-Business (C2B)

In a C2B flow, the customer initiates payment through the M-Pesa menu or another supported channel using the business payment details and an account reference. The application must be designed to receive and process the resulting transaction information using the configured confirmation and validation process.

This can be useful where the customer already knows the Paybill or Till process, or where the business wants to accept payments outside a website checkout.

### Business-to-Customer (B2C)

B2C is a payout pattern rather than a normal customer checkout. It may be relevant for approved business processes such as refunds, disbursements or other payments to recipients, subject to the business's access, controls and Safaricom's current terms.

Payout functions require particularly careful authorisation, beneficiary validation, limits, audit logs and approval processes. Do not expose payout credentials or allow arbitrary users to trigger transfers.

## What to prepare before development

Before asking a developer for a quotation, prepare:

1. **Business details:** the legal or trading entity, relevant M-Pesa payment arrangement and the person authorised to manage the integration.
2. **Daraja access:** an account and application configuration through the official developer portal, subject to current onboarding requirements.
3. **Payment use case:** checkout, invoice settlement, subscriptions, donations, booking deposits, payouts or another clearly described workflow.
4. **Account references:** how each incoming payment will be associated with a customer, invoice, order or member.
5. **Technical environment:** website or app platform, backend hosting, database, domain and callback endpoint requirements.
6. **Operational ownership:** who monitors payments, handles failed or disputed transactions and reconciles business records.

The [Safaricom Daraja portal](https://developer.safaricom.co.ke/) is the authoritative place to confirm the currently supported APIs and developer onboarding details.

## How a reliable integration should work

A robust payment workflow normally follows these stages:

1. The customer selects a product, service, invoice or booking and confirms the amount.
2. The application creates an internal payment record with a unique reference and an initial pending status.
3. The backend validates the amount, currency, customer context and order state before initiating the provider request.
4. The provider response is recorded for traceability. A request being accepted is not treated as final payment confirmation.
5. The application receives a provider callback or confirmation through the configured mechanism.
6. The backend validates the callback, locates the matching pending transaction and checks for duplicate processing.
7. The payment record and related order are updated using a controlled state transition.
8. The customer receives a clear outcome, while the business retains a record for reconciliation and support.

Design the process around transaction states such as `created`, `pending`, `successful`, `failed`, `cancelled`, `expired` and `requires_review`. The exact state model should reflect the current provider responses and your business process.

## Production risks to plan for

### A customer closes the page before completing payment

The user interface may lose contact with the customer, but the backend must continue to track the transaction. Provide a way to check payment status rather than asking the customer to start another payment immediately.

### The callback is delayed or not received

A timeout does not prove that a payment failed. Store the transaction reference, maintain a pending state, and implement a safe verification or reconciliation process based on the provider's documented capabilities. Alert the operations team when transactions remain unresolved beyond a defined period.

### The same callback arrives more than once

Webhook and callback handlers should be idempotent. Use a stable provider transaction identifier and enforce uniqueness or equivalent deduplication at the database level. Reprocessing the same event must not create duplicate orders, credits, receipts or ledger entries.

### An amount or reference does not match

Validate the amount, currency, account reference and internal order before marking the transaction successful. Route mismatches to a review queue rather than silently crediting an account.

### The customer pays but the application does not update

Keep payment processing separate from the front-end success screen. The server should own the authoritative payment state, while the interface reads that status. This reduces the risk of a user seeing a failed screen when the transaction later completes.

## Security and reconciliation

Payment systems process financially important events. Apply controls appropriate to the business and the integration:

- Keep secrets on the server and use environment-specific secret storage; never embed them in browser or mobile application code.
- Use HTTPS for application traffic and callback endpoints.
- Validate inbound callback structure and authenticity using the provider's documented mechanisms.
- Restrict access to payment administration and payout functions using least privilege.
- Record who initiated or changed a transaction and when.
- Avoid storing unnecessary personal or payment data.
- Protect logs from exposing credentials, tokens or sensitive customer information.
- Back up payment records and test restoration procedures.
- Reconcile application records against provider statements or reports on a defined schedule.

For Kenyan systems processing personal data, consult the [Data Protection Act and ODPC guidance](https://www.odpc.go.ke/). Technical implementation should be reviewed against the actual legal, contractual and payment-provider requirements that apply to the business.

## M-Pesa integration testing checklist

Before go-live, test the complete customer and operations journey:

- Successful payment with the expected amount and reference.
- Customer cancellation or timeout.
- Insufficient balance or rejected transaction.
- Network interruption during initiation or callback processing.
- Duplicate callback delivery.
- Delayed callback and transaction status recovery.
- Wrong amount, wrong reference and unknown transaction.
- Repeated customer clicks or multiple payment attempts.
- Refund, reversal or correction process where supported and applicable.
- Daily reconciliation and exception reporting.
- Restricted access to credentials and payment administration.
- Monitoring, alerting, backups and support ownership.

Test with the current sandbox and approved production process. Do not assume that a sandbox success guarantees production readiness.

## Frequently asked questions

### What is Safaricom Daraja?

Daraja is Safaricom's developer platform that provides access to Safaricom and M-PESA APIs for connecting services to web and mobile applications. Check the official portal for current products, documentation and onboarding requirements.

### Can M-Pesa be integrated into an existing website?

Often, yes, provided the website's architecture and hosting environment can support the required backend integration and callback handling. The developer should assess the current platform before promising a fixed scope.

### Is STK Push the same as C2B?

No. They represent different customer payment journeys. STK Push initiates a prompt from the application, while C2B generally involves the customer initiating a payment to a business payment number and the system receiving the resulting transaction information.

### How long does M-Pesa integration take?

The timeline depends on the existing application, access approvals, API flow, testing, production onboarding and reconciliation requirements. A simple integration into a prepared application is different from building a complete commerce or financial workflow.

### What happens if the callback is delayed?

The application should keep the transaction pending until the status can be safely established. Build a controlled recovery and reconciliation process; do not treat a timeout alone as proof of failure or success.

## Need M-Pesa integration for your platform?

BitWorks supports custom software, API integrations and automation for business systems. We can help assess the payment journey, backend architecture, callback handling, reconciliation requirements and operational risks before development begins.

**Planning an M-Pesa checkout, collection or payment workflow?** Explain your platform, payment use case and current technical setup.

- [Explore BitWorks custom software development](https://www.bitworkske.com/services/custom-software-development)
- [Explore automation and integration services](https://www.bitworkske.com/services/automation-integration)
- [Read the existing production integration discussion](https://www.bitworkske.com/blog/m-pesa-daraja-api-integration-what-actually-breaks)
- [Contact BitWorks](https://www.bitworkske.com/contact)
- [Discuss an M-Pesa integration on WhatsApp](https://wa.me/254707615535?text=Hello%20BitWorks%2C%20I%20need%20help%20with%20an%20M-Pesa%20Daraja%20integration.)

### Official and technical references

- [Safaricom Daraja Developer Portal](https://developer.safaricom.co.ke/).
- [Office of the Data Protection Commissioner, Kenya](https://www.odpc.go.ke/).
- [OWASP API Security Project](https://owasp.org/www-project-api-security/).

*This article is technical information, not a statement of Safaricom approval, partnership status or guaranteed API availability. Confirm current product terms, access and implementation details with Safaricom.*

<!-- Keep the existing canonical URL. Add BlogPosting schema with the actual last-modified timestamp and correct article image after editorial review. -->
