# Security and Compliance Practices at BitWorks

URL: `/about/security-and-compliance`            Wave: 2        Owner role: Lead Security / Systems Architect  
Buyer segment: US/UK Enterprise / NGO Procurement / FinTech SME  
Search intent: commercial / security due diligence  
Primary keyword: `software security practices`     Secondary keywords: `kenya data protection act software`, `ndas ip ownership outsourcing africa`  
Title tag (<=60 chars): `Security & Compliance Practices | BitWorks` *(42 chars)*  
Meta description (150-155 chars): `Inspect BitWorks' implemented security controls: encryption, RBAC, IP ownership, NDAs, Kenya ODPC data protection alignment, and clean SSDLC checks.` *(150 chars)*  
H1: `Security, IP Protection & Compliance Practices at BitWorks`  
Purpose and conversion goal: Replace the dishonest `/us/compliance` & `/uk/compliance` pages (which claimed unverified ISO 27001 / SOC 2 / GDPR Audited badges `BW-001`) with an honest, auditor-respecting breakdown of real engineering controls (`Row 206`).

Sections in order:
1. Hero — verifiable security posture built into every repository (no inflated paper badges).
2. Implemented Application Security Controls (`TLS 1.3`, `AES-256 encryption at rest`, `RBAC & least privilege`, `Parametrized queries & XSS protection`, `Secret rotation / KMS`, `Audit trails`, `Automated backups`).
3. Software Supply Chain & Code Access Governance (branch protection, PR review, dependency vulnerability scanning, zero production PII on local developer laptops — synthetic staging seeds only).
4. IP Ownership, NDAs & Contract Jurisdiction (100% client IP transfer on payment; standard mutual NDA; MSA options).
5. Regional Data Privacy Frameworks (`Kenya Data Protection Act 2019 / ODPC` obligations for SMEs & NGOs; `GDPR / UK-GDPR` client-region VPC hosting for US/UK squads).
6. Vendor Verification Note (link `/ngo/procurement-and-registration` for NGOs).
7. FAQs & CTA.

Unique content requirements:
- **CRITICAL (`BW-001`):** Absolutely **zero** mentions claiming `ISO 27001 Certified`, `SOC 2 Type II Certified`, `HIPAA Certified`, or `GDPR Audited`. Explicitly phrase as *"Alignment with OWASP ASVS & client compliance controls"*.

Proof elements:
- Clear checklist of technical controls verifiable inside a client architecture call + sample Mutual NDA / Data-Handling Summary.

Pricing and timeline block:
- Included by default across all builds; dedicated Security / ODPC / DQA Hardening Sprint available (`KES 95k–220k`).

FAQs (5-8):
1. Is BitWorks ISO 27001 or SOC 2 certified? *(Answer candidly: "No — here are the concrete technical controls we enforce inside client-owned VPC environments instead.")*
2. Where is production application and beneficiary data hosted? (Explain client-chosen AWS/Azure/GCP/DO Africa or EU regions.)
3. Do developers download live customer or beneficiary PII onto personal laptops? (Explain synthetic staging seed rule.)
4. How do US and UK companies secure intellectual property (IP) under BitWorks contracts?
5. How does BitWorks handle NGO beneficiary data under Kenya's Data Protection Act (2019)?

Schema types: `WebPage`, `FAQPage`, `BreadcrumbList`  
Internal links: up to `/about`, across `/about/how-we-work`, `/ngo/procurement-and-registration`, down `/book-a-call`, `/us`  
CTA: Primary `Schedule Technical Security Review` (`/book-a-call`), Secondary `View NGO Procurement Pack` (`/ngo/procurement-and-registration`)  
Canonical and hreflang: Self-canonical; consolidates `/us/compliance` & `/uk/compliance` cleanly (or keeps thin US/UK mirrors cleanly updated without fake certs per `12-redirect-and-consolidation-map.csv`).  
Acceptance criteria:
- Passes `BW-001` audit cleanly (`0` unverified ISO/SOC2/GDPR claims); answers FAQ #1 candidly; 301s verified.
