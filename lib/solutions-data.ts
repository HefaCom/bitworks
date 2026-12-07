import type { FaqEntry } from '@/app/components/studio/FaqAccordion';

export interface SolutionPillarData {
  slug: string;
  segment: 'NGO & M&E' | 'Kenya Vertical';
  categoryTag: string;
  title: string;
  metaDescription: string;
  h1: string;
  accentWord: string;
  subtitle: string;
  syntheticNotice?: string;
  pains: { title: string; detail: string }[];
  architectureSteps: { step: string; title: string; detail: string }[];
  honestAdviceTitle: string;
  honestAdviceBody: string;
  pricingCards: { label: string; kes: string; usd: string; timeline: string }[];
  quoteQuery: string;
  secondaryCta: { label: string; href: string };
  relatedLinks: { label: string; href: string }[];
  faqs: FaqEntry[];
}

export const SOLUTIONS_DATA: SolutionPillarData[] = [
  // ── 8 NGO & M&E Solutions ─────────────────────────────────────────────
  {
    slug: 'ngo-me-software-kenya',
    segment: 'NGO & M&E',
    categoryTag: 'Flagship NGO Solution · Open Standards',
    title: 'M&E Software for NGOs in Kenya: Collect, Track, Report',
    metaDescription:
      'Custom NGO monitoring and evaluation software in Kenya. Connect KoboToolbox/ODK, deduplicate beneficiaries, reconcile M-Pesa CVA, and pass donor DQAs.',
    h1: 'M&E Software for NGOs in Kenya:',
    accentWord: 'Collect, Track, Report',
    subtitle:
      'Unify offline ASAL field collection, normalized KoboToolbox/ODK warehouses, beneficiary deduplication, and automated USAID/FCDO/EU Indicator Tracking Tables without recurring USD SaaS tolls.',
    syntheticNotice:
      'Synthetic Program Demo Data — Not Live Beneficiary Records. BitWorks operates strictly with generated synthetic figures in all public M&E previews.',
    pains: [
      {
        title: 'Multi-Partner Excel Chaos Before Quarterly Deadlines',
        detail: 'Consolidating emailed partner workbooks introduces broken formulas and zero link back to raw surveys.',
      },
      {
        title: 'ASAL County Offline Dead Zones',
        detail: 'Heavy web dashboards stall completely in Turkana, Garissa, Marsabit, or Wajir when 3G signals vanish.',
      },
      {
        title: 'Duplicate Beneficiaries & Unaudited Cash Transfers',
        detail: 'Dispersed spreadsheets miss repeat household enrollments and break USAID/FCDO DQA lineage requirements.',
      },
      {
        title: 'Per-Seat USD SaaS Subscription Inflation',
        detail: 'External implementing partners and county staff force costly annual USD/EUR license renewals.',
      },
    ],
    architectureSteps: [
      { step: '01 Capture', title: 'Offline Field App / Kobo-ODK', detail: 'Enumerators collect offline via KoboCollect, ODK Collect, or custom Flutter SQLite.' },
      { step: '02 Clean', title: 'SQL Deduplication Engine', detail: 'Flattens nested repeat groups and flags phonetic, phone & ID duplicates automatically.' },
      { step: '03 Track', title: 'Logframe & ITT Portal', detail: 'Disaggregates totals by county, age, sex, and implementing partner in real time.' },
      { step: '04 Audit', title: 'CVA & Donor Exports', detail: 'Reconciles M-Pesa B2C ConversationIDs and emits DQA-traceable PDF/Excel reports.' },
    ],
    honestAdviceTitle: 'When Free KoboToolbox or National DHIS2 Beats Custom Engineering',
    honestAdviceBody:
      'Under Kenya’s Data Protection Act (2019), NGOs do not qualify for small-entity exemptions and must govern PII strictly. However, if you run a single pilot project collecting under 5,000 forms monthly without M-Pesa payouts or multi-partner logins, stay on free KoboToolbox Community until scale demands dedicated infrastructure.',
    pricingCards: [
      { label: 'Kobo/ODK Pipeline Sprint', kes: 'KES 450,000 – 950,000', usd: '$3,500 – $7,300', timeline: '2–3 Weeks' },
      { label: '30-Day Core M&E Sprint', kes: 'KES 1,100,000 – 1,600,000', usd: '$8,500 – $12,300', timeline: '30 Days' },
      { label: 'Multi-Donor + CVA Build', kes: 'KES 3,800,000 – 7,800,000', usd: '$29,000 – $60,000', timeline: '8–14 Weeks' },
    ],
    quoteQuery: 'segment=ngo_me&topic=me-platform',
    secondaryCta: { label: 'Download NGO Capability Statement', href: '/ngo/capability-statement' },
    relatedLinks: [
      { label: 'NGO & M&E Program Hub', href: '/ngo' },
      { label: 'An M&E System in 30 Days', href: '/offers/me-system-in-30-days' },
      { label: 'KoboToolbox & ODK Pipeline Sprint', href: '/offers/kobotoolbox-odk-custom-integration' },
      { label: 'Custom M&E vs Off-the-Shelf SaaS', href: '/compare/custom-me-system-vs-off-the-shelf' },
      { label: 'NGO M&E Pricing Guide', href: '/pricing/me-system' },
    ],
    faqs: [
      {
        q: 'Should our NGO buy TolaData/ActivityInfo/DevResults or build custom M&E software?',
        a: 'Choose plug-and-play SaaS for rapid single-team reporting with low customization needs. Choose a build-to-own pipeline when coordinating dozens of sub-grantees, needing offline custom registries, or reconciling M-Pesa CVA disbursements without escalating annual USD/EUR license renewals.',
      },
      {
        q: 'Can this platform sync directly with our existing KoboToolbox or ODK Central forms?',
        a: 'Yes. Field officers keep using KoboCollect or ODK Collect while our ETL engine syncs new submissions straight into your clean PostgreSQL warehouse.',
      },
      {
        q: 'How do field officers collect data in ASAL counties with zero mobile network coverage?',
        a: 'Submissions cache locally in encrypted storage with UUID deduplication keys and sync automatically once handsets reconnect.',
      },
      {
        q: 'How does the system help our team pass USAID or FCDO Data Quality Assessments (DQAs)?',
        a: 'Every aggregated numerator links down to timestamped primary submission IDs, supervisor validation notes, and immutable edit history.',
      },
      {
        q: 'What happens to our data and dashboards when our current grant ends?',
        a: 'Because you own 100% of code and run on standard VPS/AWS hosting (~$15–$50/mo), historical archives stay live indefinitely without per-seat tolls.',
      },
    ],
  },
  {
    slug: 'offline-data-collection-app-kenya',
    segment: 'NGO & M&E',
    categoryTag: 'ASAL Field Resilience · SQLite Sync',
    title: 'Offline Mobile Data Collection for Field Teams | BitWorks',
    metaDescription:
      'Collect household surveys, GPS polygons, and health/relief intake reliably in zero-signal ASAL zones with local SQLite sync and conflict handling.',
    h1: 'Offline Mobile Data Collection for',
    accentWord: 'NGO Field Teams',
    subtitle:
      'Built specifically for Turkana, Marsabit, Garissa, Wajir, Isiolo & remote rural clinics—keeping field intake smooth on 2–3 GB RAM Android handsets with zero duplicate retries over spotty 2G/3G.',
    syntheticNotice:
      'Synthetic Program Demo Data — All offline sync queue states and sample beneficiary records displayed are synthetic examples.',
    pains: [
      { title: 'Zero Network Dead Zones', detail: 'Web apps hang and drop unsaved interviews when safaricom/airtel bars vanish.' },
      { title: 'Budget 2–3 GB RAM Handset Crashes', detail: 'Bloated JS wrappers crash mid-survey on field enumerator Android Go phones.' },
      { title: 'Partial-Sync Duplicates on Spotty 2G', detail: 'Retried uploads without idempotent UUIDs double-count households in server tables.' },
    ],
    architectureSteps: [
      { step: '01 Local Draft', title: 'Encrypted Device SQLite', detail: 'Every draft writes atomically on device with client-generated `uuid:v4` key.' },
      { step: '02 Queued', title: 'Media Compression', detail: 'Auto-shrinks facility/receipt photos locally before queuing bandwidth-friendly chunks.' },
      { step: '03 Syncing', title: 'Conflict-Safe Retry', detail: 'Resumes partial uploads safely over fluctuating 2G/3G with zero duplicate inserts.' },
      { step: '04 Ack', title: 'Server Warehouse', detail: 'Confirms receipt back to handset and routes records directly into supervisor review.' },
    ],
    honestAdviceTitle: 'ODK Collect / KoboCollect vs Custom Offline Flutter App',
    honestAdviceBody:
      'Use free ODK Collect or KoboCollect for 80% of standard one-way baseline surveys and XLSForms. Commission a Custom Flutter/SQLite App only when enumerators need offline longitudinal beneficiary lookup, two-way case follow-up history, QR voucher validation, or native M-Pesa field verification.',
    pricingCards: [
      { label: 'Self-Hosted ODK Central + Forms', kes: 'KES 350,000 – 650,000', usd: '$2,700 – $5,000', timeline: '2–3 Weeks' },
      { label: 'Custom Offline Flutter App + Portal', kes: 'KES 1,200,000 – 2,400,000', usd: '$9,230 – $18,460', timeline: '6–10 Weeks' },
    ],
    quoteQuery: 'segment=ngo_me&topic=offline',
    secondaryCta: { label: 'Compare Kobo vs ODK vs CommCare', href: '/compare/kobotoolbox-vs-odk-vs-commcare' },
    relatedLinks: [
      { label: 'NGO & M&E Hub', href: '/ngo' },
      { label: 'Kobo vs ODK vs CommCare Comparison', href: '/compare/kobotoolbox-vs-odk-vs-commcare' },
      { label: 'MediConsult HealthTech Precedent', href: '/case-studies/mediconsult-clinic-booking' },
      { label: 'M&E Pricing Breakdown', href: '/pricing/me-system' },
    ],
    faqs: [
      { q: 'Do enumerators lose unsynced forms if a tablet battery dies in the field?', a: 'No. Every step commits straight into transactional on-device SQLite storage, restoring exact form progress immediately on power-up.' },
      { q: 'Should we customize ODK Collect or build a bespoke Android offline app?', a: 'Keep ODK Collect for standard surveys; build bespoke Flutter/SQLite apps when field officers must inspect offline longitudinal history or reconcile payments on site.' },
      { q: 'How do you prevent duplicate submissions when retries happen over weak 2G?', a: 'Every form carries an immutable handset UUID v4 key enforced with unique database upsert constraints on the server.' },
      { q: 'How is sensitive data protected on stolen/lost field tablets?', a: 'Device storage uses local encryption, short PIN locks, and remote session revocation.' },
    ],
  },
  {
    slug: 'donor-reporting-software-ngo',
    segment: 'NGO & M&E',
    categoryTag: 'DQA Lineage · Quarterly ITT Automation',
    title: 'Donor Reporting Software That Automates Reports | BitWorks',
    metaDescription:
      'Automate quarterly USAID, FCDO, and EU donor reports with traceable Indicator Tracking Tables, disaggregations, and DQA-ready audit lineage.',
    h1: 'Donor Reporting Software That Automates',
    accentWord: 'Quarterly Reports',
    subtitle:
      'End quarterly Excel merge marathons. Click-to-generate Age x Sex x County x Partner disaggregations where every summary number drills cleanly down to primary source timestamps.',
    syntheticNotice:
      'Synthetic Program Demo Data — Indicator Tracking Table values illustrate DQA traceability logic without real program figures.',
    pains: [
      { title: 'Dispersed Partner Excel Workbooks', detail: 'Incompatible date/county headers stall national M&E consolidation for weeks.' },
      { title: 'Opaque Rolled-Up Numerators', detail: 'Inability to trace quarterly summary totals straight back to verifiable survey IDs during DQA.' },
      { title: 'Conflicting Multi-Donor Fiscal Quarters', detail: 'Tracking overlapping USAID, FCDO, and EU reporting calendars in manual copies.' },
    ],
    architectureSteps: [
      { step: '01 Define', title: 'Versioned PIRS & ITT Matrix', detail: 'Configure indicator numerators/denominators and multi-donor target baselines.' },
      { step: '02 Validate', title: 'Partner Submission Gates', detail: 'Implementing partners submit monthly numbers into isolated schemas with auto schema checks.' },
      { step: '03 Aggregate', title: 'Multi-Dimensional Rollup', detail: 'Automatic disaggregation across county, sex, age band & grant period.' },
      { step: '04 Export', title: 'DQA Audit & Donor Packs', detail: 'Drill from KPI cell straight to underlying source survey + one-click PDF/Excel.' },
    ],
    honestAdviceTitle: 'Honest Tool Fit: Plug-and-Play SaaS vs Custom Reporting Pipeline',
    honestAdviceBody:
      'Use TolaData or ActivityInfo when you want standard browser ITT tables without engineering work. Commission custom reporting middleware when unifying KoboToolbox surveys alongside QuickBooks financials, M-Pesa CVA payouts, and multi-partner portal isolation.',
    pricingCards: [
      { label: 'Reporting & Dashboard Sprint', kes: 'KES 650,000 – 1,250,000', usd: '$5,000 – $9,600', timeline: '3–4 Weeks' },
      { label: 'Multi-Partner Portal + Sync', kes: 'KES 1,600,000 – 3,500,000', usd: '$12,300 – $26,900', timeline: '6–10 Weeks' },
    ],
    quoteQuery: 'segment=ngo_me&topic=donor-reporting',
    secondaryCta: { label: 'Book M&E System Demo', href: '/book-a-call?segment=ngo_me' },
    relatedLinks: [
      { label: '3-Week M&E Dashboard Sprint', href: '/offers/me-dashboard-sprint' },
      { label: '5-Day NGO Data Quality Audit', href: '/offers/ngo-data-quality-audit' },
      { label: 'Grant-Cycle M&E Pricing', href: '/pricing/me-system' },
    ],
    faqs: [
      { q: 'Can one platform track indicators across multiple donors with conflicting quarters?', a: 'Yes—reporting windows tag source observations cleanly across US Gov Oct–Sep, UK Apr–Mar, and calendar schedules simultaneously.' },
      { q: 'How does automated DQA lineage protect us during verification visits?', a: 'Clicking any indicator total opens exact filtered rows showing collection date, county, surveyor role, and approval logs.' },
      { q: 'Can sub-grantees log in without seeing other partners’ files?', a: 'Yes—row-level database isolation enforces strict tenant separation per partner.' },
    ],
  },
  {
    slug: 'beneficiary-management-system-kenya',
    segment: 'NGO & M&E',
    categoryTag: 'Master Registry · ODPC Safeguards',
    title: 'Beneficiary Management System with Deduplication | BitWorks',
    metaDescription:
      'Prevent duplicate registrations and ghost beneficiaries in Kenyan relief, health, and CVA programs with ODPC-compliant ID matching and audit logs.',
    h1: 'Beneficiary Management System with',
    accentWord: 'Smart Deduplication',
    subtitle:
      'Establish one clean source of truth across counties and distribution cycles—stopping accidental duplicate payouts via salted ID/phone hashes and fuzzy matching without high biometric risk.',
    syntheticNotice:
      'Synthetic Program Demo Data — All household IDs and deduplication queue examples are synthetic simulations.',
    pains: [
      { title: 'Phonetic Spelling Variations & Missing IDs', detail: 'ASAL/refugee settings exhibit spelling variants (`Mohammed/Mohamed`) breaking exact string lookups.' },
      { title: 'Cross-Partner Overlap Blindness', detail: 'Multiple field teams enroll identical households into fragmented spreadsheets.' },
      { title: 'Biometric ODPC Compliance Risks', detail: 'Collecting raw fingerprints without formal ODPC Data Protection Impact Assessments invites regulatory breach.' },
    ],
    architectureSteps: [
      { step: '01 Deterministic', title: 'Salted ID & Phone Hash', detail: 'Privacy-preserving exact comparison on National ID, ration card, and normalized 2547XX MSISDN.' },
      { step: '02 Probabilistic', title: 'Fuzzy Phonetic Scoring', detail: 'Matches near-identical names + DOB + sub-location villages into Supervisor Review Queues.' },
      { step: '03 Graph', title: 'Household Deduplication', detail: 'Maps alternate guardians and dependents cleanly so household units do not double-claim.' },
      { step: '04 Optional', title: 'DPIA-Gated Biometrics / QR', detail: 'QR voucher cards as clean low-risk baseline; biometric hardware added strictly post-DPIA.' },
    ],
    honestAdviceTitle: 'ODPC Privacy Warning: Skip Biometrics Unless DPIA-Justified',
    honestAdviceBody:
      'Kenya’s Data Protection Act (2019) classifies biometric identifiers as sensitive personal data requiring formal DPIA justification. For 90% of programs, salted phone/ID deduplication paired with QR distribution cards launches faster, costs 60% less, and avoids unnecessary biometric exposure.',
    pricingCards: [
      { label: 'Registry + Fuzzy Deduplication', kes: 'KES 1,400,000 – 2,800,000', usd: '$10,770 – $21,540', timeline: '5–8 Weeks' },
      { label: 'Master Registry + QR + M-Pesa CVA', kes: 'KES 2,800,000 – 5,500,000', usd: '$21,540 – $42,300', timeline: '8–12 Weeks' },
    ],
    quoteQuery: 'segment=ngo_me&topic=beneficiary',
    secondaryCta: { label: 'Review ODPC Procurement Rules', href: '/ngo/procurement-and-registration' },
    relatedLinks: [
      { label: 'Kenya Data Protection Act Guide for NGOs', href: '/blog/kenya-data-protection-act-ngos' },
      { label: 'M-Pesa Cash Transfer Disbursement', href: '/solutions/cash-transfer-mpesa-disbursement-ngo' },
      { label: 'NGO M&E Pricing Breakdown', href: '/pricing/me-system' },
    ],
    faqs: [
      { q: 'How do you deduplicate beneficiaries lacking National IDs?', a: 'We combine phonetic Metaphone/Levenshtein name scoring with alternate phone, household head links, age range, and village/camp coordinates.' },
      { q: 'Do we legally need an ODPC Data Protection Impact Assessment (DPIA) before collecting fingerprints?', a: 'Yes under Section 31 of Kenya’s Data Protection Act (2019) when processing high-risk biometric PII at scale.' },
      { q: 'Can field teams verify duplicate checks while offline?', a: 'Yes—lightweight salted one-way lookup Bloom filters or anonymized token sets sync cleanly to field tablets offline.' },
    ],
  },
  {
    slug: 'cash-transfer-mpesa-disbursement-ngo',
    segment: 'NGO & M&E',
    categoryTag: 'CVA FinTech · Separation of Duties',
    title: 'M-Pesa Cash Transfer Disbursement for NGOs | BitWorks',
    metaDescription:
      'Automate NGO M-Pesa Cash & Voucher Assistance (CVA) payouts with maker-checker approvals, Daraja B2C verification, and donor acquittal reports.',
    h1: 'M-Pesa Cash Transfer Disbursement &',
    accentWord: 'Reconciliation for NGOs',
    subtitle:
      'Bridge verified beneficiary rosters straight to your NGO’s own Safaricom Business B2C account with strict Maker-Reviewer-Approver controls and instant donor acquittal packs.',
    syntheticNotice:
      'Synthetic Program Demo Data — BitWorks never holds or custodies donor cash funds; all payouts execute directly from your NGO Safaricom B2C portal.',
    pains: [
      { title: 'Broken CSV-to-M-Pesa Portal Uploads', detail: 'Manual bulk uploads miss SIM-swap mismatches, unreachable numbers, and retry queues.' },
      { title: 'Weak Internal Segregation of Duties', detail: 'Auditors flag systems allowing roster uploaders to authorize cash tranches unilaterally.' },
      { title: 'Slow End-of-Grant Donor Acquittal Audits', detail: 'Finance spends weeks hunting Safaricom ConversationID receipts matching household stipends.' },
    ],
    architectureSteps: [
      { step: '01 Maker', title: 'M&E / Program Roster', detail: 'Locks verified beneficiary IDs, normalized 2547XX MSISDNs & tranche grant codes.' },
      { step: '02 Checker', title: 'Pre-Disbursement Guard', detail: 'Validates registered name compliance, stipend caps, and duplicate recipient guards.' },
      { step: '03 Finance', title: 'Dual-Approval B2C Trigger', detail: 'Authorized Finance signatories release payouts straight from NGO Safaricom Utility float.' },
      { step: '04 Reconcile', title: 'Acquittal Report Export', detail: 'Auto-pairs Safaricom TransactionID callbacks to grant budget lines & flags failed items.' },
    ],
    honestAdviceTitle: 'Strict Custody Clarification: Zero Intermediary Fund Handling',
    honestAdviceBody:
      'BitWorks builds software executing API requests straight from your organization’s registered Safaricom M-Pesa Organization Portal (`Working/Utility Account`). Donor grant money never touches BitWorks accounts at any point.',
    pricingCards: [
      { label: 'CVA B2C Reconciliation Module', kes: 'KES 950,000 – 1,900,000', usd: '$7,300 – $14,600', timeline: '4–6 Weeks' },
      { label: 'Full Beneficiary Registry + Offline + CVA', kes: 'KES 2,800,000 – 5,500,000', usd: '$21,540 – $42,300', timeline: '8–12 Weeks' },
    ],
    quoteQuery: 'segment=ngo_me&topic=cva',
    secondaryCta: { label: 'Read M-Pesa CVA Reconciliation Guide', href: '/blog/mpesa-cash-transfers-ngo-reconciliation' },
    relatedLinks: [
      { label: 'M-Pesa CVA Audit Guide (Blog)', href: '/blog/mpesa-cash-transfers-ngo-reconciliation' },
      { label: 'M-Pesa Charges Calculator (Model B2C)', href: '/tools/mpesa-fee-calculator' },
      { label: 'Penta-O SACCO Core B2C Precedent', href: '/case-studies/penta-o-sacco-core-banking' },
    ],
    faqs: [
      { q: 'Does BitWorks process NGO cash funds directly?', a: 'No—never. All B2C tranches fire straight from your organization’s prefunded Safaricom Business shortcode float under your dual portal OTPs.' },
      { q: 'What audit controls prevent unauthorized disbursements inside our organization?', a: 'Cryptographic Maker-Checker separation forbids the roster uploader from approving payments and enforces max per-beneficiary / batch ceilings.' },
      { q: 'How are failed B2C transactions handled?', a: 'Callback codes (unreachable, invalid number, daily wallet limit) automatically isolate into an Exceptions Queue for field number correction and clean single retry.' },
    ],
  },
  {
    slug: 'grant-management-software-ngo',
    segment: 'NGO & M&E',
    categoryTag: 'Consortium Sub-Grants · Kenya',
    title: 'Grant & Sub-Grantee Tracking Software for NGOs | BitWorks',
    metaDescription:
      'Manage consortium implementing-partner budgets, milestone liquidations, indicator deliverables, and compliance expiry alerts in one portal.',
    h1: 'Consortium Grant & Sub-Grantee',
    accentWord: 'Tracking Portal',
    subtitle:
      'Track prime-to-sub-grantee milestone burn rates, supporting voucher uploads, and narrative deliverables across county partners without bloated international SaaS seats.',
    syntheticNotice: 'Synthetic Program Demo Data — Visual budget variance figures shown in previews are synthetic templates.',
    pains: [
      { title: 'Late Partner Financial & Narrative Submissions', detail: 'Chasing inconsistent emailed budget PDFs across 8–20 CBO partners every quarter.' },
      { title: 'Lapsed CR12 / TCC / Audit Certificates', detail: 'Missed compliance expiry dates risk donor audit findings on prime awards.' },
    ],
    architectureSteps: [
      { step: '01 Budget', title: 'Partner Grant Line Setup', detail: 'Upload approved donor budget lines, ceilings & milestone disbursement schedules.' },
      { step: '02 Liquidate', title: 'Milestone Voucher Uploads', detail: 'Partners submit quarterly financial burn + M&E progress against target.' },
      { step: '03 Alert', title: 'Variance & Expiry Flags', detail: 'Highlights over/under-spend lines and compliance certificate renewals automatically.' },
    ],
    honestAdviceTitle: 'Keep Accounting Inside QuickBooks/Sage While Coordinating Partners Online',
    honestAdviceBody:
      'Never ask software portals to replace formal general-ledger accounting—integrate cleanly so partners upload structured liquidation sheets that sync smoothly into your finance review desk.',
    pricingCards: [
      { label: 'Partner Grant Tracking Portal', kes: 'KES 950,000 – 1,800,000', usd: '$7,300 – $13,850', timeline: '5–7 Weeks' },
    ],
    quoteQuery: 'segment=ngo_me&topic=grant-portal',
    secondaryCta: { label: 'Request NGO Capability Pack', href: '/ngo/capability-statement' },
    relatedLinks: [
      { label: 'NGO & M&E Program Hub', href: '/ngo' },
      { label: 'Donor Reporting Software NGO', href: '/solutions/donor-reporting-software-ngo' },
    ],
    faqs: [
      { q: 'Can sub-grantees view only their own grant balance and upload vouchers?', a: 'Yes—tenant-isolated partner logins keep cross-partner financials completely separated.' },
    ],
  },
  {
    slug: 'feedback-accountability-portal-ngo',
    segment: 'NGO & M&E',
    categoryTag: 'CRM / Feedback & Safeguarding',
    title: 'Beneficiary Feedback & Complaints Portal (CRM) | BitWorks',
    metaDescription:
      'Multichannel community feedback & safeguarding ticketing system for Kenyan NGOs via SMS, USSD/toll-free logging, WhatsApp, and escalation SLAs.',
    h1: 'Beneficiary Feedback & Community',
    accentWord: 'Accountability Portal',
    subtitle:
      'Capture community feedback, CVA helpline inquiries, and confidential PSEAH safeguarding reports cleanly via SMS shortcodes, hotline agent consoles, and SLA-enforced escalations.',
    syntheticNotice:
      'Synthetic Program Demo Data — Feedback and safeguarding case triage queues use generated non-personal test records.',
    pains: [
      { title: 'Sensitive Safeguarding Notes in Shared Sheets', detail: 'PSEAH complaints demand strict encryption and isolation away from general field coordinators.' },
      { title: 'Untracked Hotline Resolution Loops', detail: 'Beneficiaries raise valid CVA payout questions with zero ticket audit trail.' },
    ],
    architectureSteps: [
      { step: '01 Intake', title: 'SMS / Hotline / Web Triage', detail: 'Logs Africa’s Talking shortcodes or operator call intake tickets cleanly.' },
      { step: '02 Shield', title: 'Sensitive Case Partitioning', detail: 'Routes safeguarding cases straight to isolated Governance leads unseen by regular staff.' },
      { step: '03 Resolve', title: 'Loop-Closing SLA Metrics', detail: 'Tracks time-to-close feedback rates ready for Core Humanitarian Standard (CHS) audits.' },
    ],
    honestAdviceTitle: 'Zero-Mixup Segregation for Safeguarding Cases',
    honestAdviceBody:
      'Our RBAC isolation partitions general M-Pesa helpline tickets separately from sensitive protection complaints right at database row level.',
    pricingCards: [
      { label: 'Community CRM + SMS Triage Portal', kes: 'KES 680,000 – 1,350,000', usd: '$5,230 – $10,385', timeline: '4–6 Weeks' },
    ],
    quoteQuery: 'segment=ngo_me&topic=crm',
    secondaryCta: { label: 'Read ODPC Privacy Guide', href: '/ngo/procurement-and-registration' },
    relatedLinks: [
      { label: 'NGO & M&E Program Hub', href: '/ngo' },
      { label: 'M-Pesa CVA Disbursements', href: '/solutions/cash-transfer-mpesa-disbursement-ngo' },
    ],
    faqs: [
      { q: 'Can sensitive safeguarding cases stay hidden from technical system admins?', a: 'Yes—zero-knowledge encrypted payload options restrict sensitive fields solely to designated Safeguarding Directors.' },
    ],
  },
  {
    slug: 'dhis2-powerbi-integration-kenya',
    segment: 'NGO & M&E',
    categoryTag: 'Interoperability · Health & Data Sync',
    title: 'DHIS2 & Power BI Integration Engineering Kenya | BitWorks',
    metaDescription:
      'Automate bi-directional data synchronization between KoboToolbox/ODK/EMRs, Kenya DHIS2 national indicators, PostgreSQL warehouses, and Power BI.',
    h1: 'DHIS2, KoboToolbox & Power BI',
    accentWord: 'Pipeline Integration',
    subtitle:
      'Eliminate manual facility data re-entry. Transform Kobo, ODK, and outpatient EMR metrics safely into validated DHIS2 metadata elements and live Power BI visuals.',
    syntheticNotice:
      'Synthetic Program Demo Data — Facility names and indicator percentages shown in diagrams are synthetic sample records.',
    pains: [
      { title: 'Double Entry Across Project App & DHIS2', detail: 'Field clinics waste clinical hours re-keying monthly aggregate sums manually.' },
      { title: 'Broken Org-Unit Code Mappings', detail: 'County/Sub-county hierarchies drift between custom field tools and national DHIS2 UIDs.' },
    ],
    architectureSteps: [
      { step: '01 Extract', title: 'Kobo / ODK / EMR Feed', detail: 'Pulls clean longitudinal records continuously via authenticated REST APIs.' },
      { step: '02 Map', title: 'UID & Disaggregation Transform', detail: 'Maps county/ward codes & age/sex combos strictly to target DHIS2 dataElement IDs.' },
      { step: '03 Push / BI', title: 'Idempotent Dispatch & Warehouse', detail: 'Posts validated payloads to DHIS2 Web API alongside direct Power BI PostgreSQL views.' },
    ],
    honestAdviceTitle: 'Validate Metadata Mapping in Staging First',
    honestAdviceBody:
      'Every DHIS2 push validates CategoryOptionCombo & OrgUnit UID parity inside a staging sandbox before scheduling automated monthly synchronization.',
    pricingCards: [
      { label: 'Kobo / EMR to DHIS2 + BI Bridge', kes: 'KES 550,000 – 1,200,000', usd: '$4,230 – $9,230', timeline: '3–5 Weeks' },
    ],
    quoteQuery: 'segment=ngo_me&topic=dhis2',
    secondaryCta: { label: 'See Kobo/ODK Pipeline Sprint', href: '/offers/kobotoolbox-odk-custom-integration' },
    relatedLinks: [
      { label: 'KoboToolbox & ODK Pipeline', href: '/offers/kobotoolbox-odk-custom-integration' },
      { label: 'MediConsult HealthTech Precedent', href: '/case-studies/mediconsult-clinic-booking' },
    ],
    faqs: [
      { q: 'Does it preserve existing DHIS2 CategoryOptionCombo structures?', a: 'Yes—lookup configuration tables map form categories straight onto exact DHIS2 metadata UIDs.' },
    ],
  },

  // ── 6 Kenya SME Vertical Solutions ────────────────────────────────────
  {
    slug: 'sacco-software-kenya',
    segment: 'Kenya Vertical',
    categoryTag: 'FinTech Vertical · SACCO Ledgers',
    title: 'SACCO Software & M-Pesa Core Banking Kenya | BitWorks',
    metaDescription:
      'Custom Kenyan SACCO core ledgers, member web & mobile apps, digital guarantors, loan interest calculation, and automated M-Pesa STK/C2B reconciliation.',
    h1: 'Custom SACCO Software & Member',
    accentWord: 'Banking Portal',
    subtitle:
      'Empower Kenyan SACCOs with real-time member self-service portals, automated M-Pesa C2B Paybill posting, maker-checker emergency B2C loans, and clean double-entry accounting.',
    pains: [
      { title: 'Spreadsheet Drift & Manual Interest Math', detail: 'Slow manual dividend and reducing-balance loan schedules frustrate members.' },
      { title: 'Per-Member Cloud SaaS Tax', detail: 'Legacy foreign/cloud SACCO systems hike fees every time membership grows.' },
    ],
    architectureSteps: [
      { step: '01 Ledger', title: 'Double-Entry PostgreSQL Core', detail: 'Immutable ACID journal enforcing zero balance discrepancies across shares & loans.' },
      { step: '02 Payments', title: 'STK Push + C2B + B2C Rails', detail: 'Instant member M-Pesa deposits & dual-approved mobile loan payouts.' },
      { step: '03 Member UX', title: 'Web Portal & Android App', detail: 'Real-time statements, loan guarantor acceptance & automated SMS receipts.' },
    ],
    honestAdviceTitle: 'Based on Real Kenyan SACCO Engineering (Penta-O SACCO)',
    honestAdviceBody:
      'Review our Penta-O SACCO Core Banking & Mobile Self-Service architecture before purchasing rigid legacy software you cannot customize.',
    pricingCards: [
      { label: 'Member Portal + Paybill Sync', kes: 'KES 550,000 – 850,000', usd: '$4,230 – $6,540', timeline: '4–5 Weeks' },
      { label: 'Turnkey Core + B2C + Android App', kes: 'KES 950,000 – 1,800,000', usd: '$7,300 – $13,850', timeline: '6–8 Weeks' },
    ],
    quoteQuery: 'sacco-launch',
    secondaryCta: { label: 'Read Penta-O SACCO Case Study', href: '/case-studies/penta-o-sacco-core-banking' },
    relatedLinks: [
      { label: 'SACCO System Launch Offer', href: '/offers/sacco-system-launch' },
      { label: 'SACCO System Pricing Breakdown', href: '/pricing/sacco-system' },
      { label: 'Penta-O SACCO Case Study', href: '/case-studies/penta-o-sacco-core-banking' },
    ],
    faqs: [
      { q: 'Can you migrate existing historical member balances safely?', a: 'Yes—automated opening-balance checks verify zero variance before cutover.' },
    ],
  },
  {
    slug: 'school-management-software-kenya',
    segment: 'Kenya Vertical',
    categoryTag: 'EdTech Vertical · Fee Reconciliation',
    title: 'School Management & Fees M-Pesa Software Kenya | BitWorks',
    metaDescription:
      'Kenyan school fee reconciliation linked directly to School Paybill, instant parent SMS alerts, CBC academic reports, and zero per-student term tolls.',
    h1: 'School Management & M-Pesa Fee',
    accentWord: 'Reconciliation Software',
    subtitle:
      'Eliminate beginning-of-term bursar queues and mismatched fee slips. Credit student ledgers instantly via Safaricom C2B webhooks and send parents automated balance receipts.',
    pains: [
      { title: 'Parent Payment Slips Lost at Term Opening', detail: 'Accounts clerks waste full weeks matching manual Paybill SMS confirmations.' },
      { title: 'Per-Student Termly SaaS Tolls', detail: 'Own your campus ERP permanently instead of paying per-learner fees every term.' },
    ],
    architectureSteps: [
      { step: '01 Bill', title: 'Term & Stream Fee Rules', detail: 'Generate tuition, bus, lunch & boarding term invoices effortlessly.' },
      { step: '02 Collect', title: 'Paybill C2B & STK Link', detail: 'Match admission numbers automatically or route typos straight to Bursar Suspense.' },
      { step: '03 Notify', title: 'Parent SMS & Portal', detail: 'Send instant SMS balance receipts and printable statements anytime.' },
    ],
    honestAdviceTitle: 'Start With Fee Reconciliation First If Academics Already Work',
    honestAdviceBody:
      'Schools often gain highest immediate ROI by deploying our 2–3 week School Fees M-Pesa Portal first before layering full CBC/exam portals later.',
    pricingCards: [
      { label: 'School Fees M-Pesa Package', kes: 'KES 280,000 – 520,000', usd: '$2,150 – $4,000', timeline: '2–3 Weeks' },
      { label: 'Full School ERP + CBC Portal', kes: 'KES 550,000 – 980,000', usd: '$4,230 – $7,540', timeline: '5–8 Weeks' },
    ],
    quoteQuery: 'school-fees',
    secondaryCta: { label: 'View School Pricing Guide', href: '/pricing/school-system' },
    relatedLinks: [
      { label: 'School Fees M-Pesa Package', href: '/offers/school-fees-mpesa-package' },
      { label: 'School System Pricing Breakdown', href: '/pricing/school-system' },
    ],
    faqs: [
      { q: 'Can one payment split between two siblings’ accounts?', a: 'Yes—bursars allocate sibling splits cleanly with full receipt lineage.' },
    ],
  },
  {
    slug: 'clinic-management-software-kenya',
    segment: 'Kenya Vertical',
    categoryTag: 'HealthTech Vertical · EMR & M-Pesa',
    title: 'Clinic Management & Telehealth Software Kenya | BitWorks',
    metaDescription:
      'Outpatient clinic queue portals, doctor booking, SOAP clinical EMR, pharmacy/lab requisitions, SHIF/insurance splits, and M-Pesa STK checkout in Kenya.',
    h1: 'Outpatient Clinic EMR, Booking &',
    accentWord: 'Billing Software',
    subtitle:
      'Digitize patient flow from reception booking and triage vitals through doctor prescribing, lab/pharmacy inventory, corporate insurance splits, and M-Pesa STK settlement.',
    pains: [
      { title: 'Unlinked Lab, Pharmacy & Cashier Billing', detail: 'Paper prescriptions leak clinic revenue when patients walk straight past reception.' },
      { title: 'Clinical Record Privacy Exposure', detail: 'Shared logins let billing clerks view private patient consultation notes.' },
    ],
    architectureSteps: [
      { step: '01 Book', title: 'Queue & Doctor Calendar', detail: 'Online/SMS patient scheduling with automated visit reminders.' },
      { step: '02 Consult', title: 'ODPC-Isolated SOAP EMR', detail: 'Restricted clinician-only charting dispatching lab/pharmacy orders.' },
      { step: '03 Settle', title: 'M-Pesa & Co-Pay Cashier', detail: 'Instant STK Push receipts & clean insurer claim schedules.' },
    ],
    honestAdviceTitle: 'Built on Our MediConsult Outpatient & Telehealth Foundations',
    honestAdviceBody:
      'Designed specifically around Kenyan outpatient waiting room speeds and strict clinician vs receptionist role isolation.',
    pricingCards: [
      { label: 'Clinic Booking + EMR + M-Pesa', kes: 'KES 340,000 – 620,000', usd: '$2,615 – $4,770', timeline: '3–4 Weeks' },
      { label: 'Multi-Branch Telehealth Suite', kes: 'KES 850,000 – 1,650,000', usd: '$6,540 – $12,690', timeline: '6–10 Weeks' },
    ],
    quoteQuery: 'clinic-mpesa',
    secondaryCta: { label: 'Read MediConsult Case Study', href: '/case-studies/mediconsult-clinic-booking' },
    relatedLinks: [
      { label: 'Clinic Booking M-Pesa Offer', href: '/offers/clinic-booking-mpesa' },
      { label: 'Clinic System Pricing', href: '/pricing/clinic-system' },
      { label: 'MediConsult HealthTech Case Study', href: '/case-studies/mediconsult-clinic-booking' },
    ],
    faqs: [
      { q: 'Does billing enforce deposit check before releasing lab/pharmacy items?', a: 'Yes—pharmacy and lab desks see real-time green clearance straight from cashier webhooks.' },
    ],
  },
  {
    slug: 'logistics-fleet-software-kenya',
    segment: 'Kenya Vertical',
    categoryTag: 'Logistics & Distribution · Kenya',
    title: 'Logistics, Fleet & Parcel Tracking Software Kenya | BitWorks',
    metaDescription:
      'Custom East Africa courier, rider dispatch, parcel manifest tracking, fuel expense control, and M-Pesa Pay-on-Delivery apps with live customer SMS.',
    h1: 'Logistics, Fleet Dispatch &',
    accentWord: 'Parcel Tracking Systems',
    subtitle:
      'Gain real-time visibility from Nairobi dispatch hubs across upcountry routes—automating courier rider apps, proof-of-delivery signatures, fuel logs, and M-Pesa POD confirmation.',
    pains: [
      { title: 'Untracked Cash-on-Delivery Rider Collections', detail: 'Missing delivery deposits erode fleet profitability weekly.' },
      { title: 'Manual Parcel Manifest Confusion', detail: 'Customers repeatedly calling reception asking where upcountry parcels sit.' },
    ],
    architectureSteps: [
      { step: '01 Dispatch', title: 'Manifest & Rider Assignment', detail: 'Assign route manifests and push barcode tasks to driver Android apps.' },
      { step: '02 Track', title: 'GPS & SMS Waypoints', detail: 'Notify recipients automatically with live tracking link + hub pickup PIN.' },
      { step: '03 Settle', title: 'STK Push POD Reconciliation', detail: 'Rider triggers STK prompt on doorstep and clears parcel instantly via webhook.' },
    ],
    honestAdviceTitle: 'Start With Dispatch Manifest + STK POD Before Heavy GPS Hardware',
    honestAdviceBody:
      'Smartphone rider telemetry paired with Safaricom STK Push proof-of-delivery solves 85% of revenue leakage immediately without expensive proprietary OBD vehicle trackers.',
    pricingCards: [
      { label: 'Dispatch Web + Courier POD App', kes: 'KES 750,000 – 1,500,000', usd: '$5,770 – $11,540', timeline: '5–8 Weeks' },
    ],
    quoteQuery: 'logistics-fleet',
    secondaryCta: { label: 'Explore Mobile App Engineering', href: '/services/mobile-app-development-kenya' },
    relatedLinks: [
      { label: 'Mobile App Development Kenya', href: '/services/mobile-app-development-kenya' },
      { label: 'M-Pesa STK Push 14-Day Sprint', href: '/offers/mpesa-stk-push-14-days' },
    ],
    faqs: [
      { q: 'Can riders reconcile Pay-on-Delivery via M-Pesa straight inside the Android app?', a: 'Yes—rider clicks Collect Payment to push an STK request onto the buyer’s phone and unlocks release upon confirmed webhook.' },
    ],
  },
  {
    slug: 'real-estate-property-software-kenya',
    segment: 'Kenya Vertical',
    categoryTag: 'PropTech Vertical · Rent & Listings',
    title: 'Real Estate & Property Management Software Kenya | BitWorks',
    metaDescription:
      'Automated monthly tenant rent + water billing, M-Pesa Paybill unit reconciliation, landlord statements, caretaker tasks, and Kenyan property portals.',
    h1: 'Real Estate Portals & Automated',
    accentWord: 'Rent M-Pesa Software',
    subtitle:
      'Built from HaoSwipe Kenyan PropTech engineering—combining automated apartment/commercial billing, Paybill unit matching, landlord commission statements, and tenant service portals.',
    pains: [
      { title: 'Mixed Water, Service Charge & Rent Receipts', detail: 'Tenants wire irregular amounts leaving arrears disputed monthly.' },
      { title: 'Time-Consuming Landlord Monthly Payout Packs', detail: 'Property managers burn days compiling per-building income vs repair deductions.' },
    ],
    architectureSteps: [
      { step: '01 Invoice', title: 'Automated 1st-of-Month SMS', detail: 'Sends itemized rent + water bills alongside 1-tap STK Push checkout link.' },
      { step: '02 Match', title: 'Paybill Unit Auto-Ledger', detail: 'Maps `Block/House Code` C2B webhooks directly to open lease balances.' },
      { step: '03 Remit', title: 'Landlord Statement PDF', detail: 'Generates management fee deductions, caretaker repair receipts & net payout.' },
    ],
    honestAdviceTitle: 'Scale Across Uncapped Units Without Per-Door SaaS Tax',
    honestAdviceBody:
      'Property agencies managing 200 to 3,000 doors eliminate runaway monthly per-unit software fees permanently through build-to-own architecture.',
    pricingCards: [
      { label: 'Rent & M-Pesa Agency Portal', kes: 'KES 320,000 – 580,000', usd: '$2,460 – $4,460', timeline: '3–4 Weeks' },
      { label: 'PropTech Marketplace + App', kes: 'KES 750,000 – 1,450,000', usd: '$5,770 – $11,150', timeline: '6–10 Weeks' },
    ],
    quoteQuery: 'property-mpesa',
    secondaryCta: { label: 'Read HaoSwipe Case Study', href: '/case-studies/haoswipe-real-estate-app' },
    relatedLinks: [
      { label: 'Property Management Offer', href: '/offers/property-management-mpesa' },
      { label: 'Property System Pricing', href: '/pricing/property-system' },
      { label: 'HaoSwipe PropTech Case Study', href: '/case-studies/haoswipe-real-estate-app' },
    ],
    faqs: [
      { q: 'Can caretakers enter water meter readings via smartphone?', a: 'Yes—mobile forms compute consumption automatically before billing cycles run.' },
    ],
  },
  {
    slug: 'retail-pos-software-kenya',
    segment: 'Kenya Vertical',
    categoryTag: 'Retail & Wholesale · POS + eTIMS',
    title: 'Retail & Wholesale POS with KRA eTIMS Kenya | BitWorks',
    metaDescription:
      'Fast multi-branch Kenyan POS combining offline checkout persistence, Safaricom M-Pesa Till verification, branch stock control, and native KRA eTIMS QR fiscalization.',
    h1: 'Retail & Wholesale POS with Native',
    accentWord: 'eTIMS & M-Pesa',
    subtitle:
      'Run busy shop counters effortlessly even through network flickers—blocking fake SMS M-Pesa scams while dispatching validated KRA eTIMS QR thermal receipts automatically.',
    pains: [
      { title: 'Re-Keying Sales Twice onto KRA Portal', detail: 'Double-entry wastes cashiers’ nights and generates monthly VAT errors.' },
      { title: 'Fake M-Pesa SMS Fraud at Busy Tills', detail: 'Staff visually checking buyer phones lose inventory to edited SMS tools.' },
    ],
    architectureSteps: [
      { step: '01 Ring Up', title: 'Barcode & Offline IndexedDB', detail: 'Fast browser/tablet register keeps ringing sales during temporary ISP outages.' },
      { step: '02 Verify', title: 'Live Webhook Settlement', detail: 'Screen flashes green only on genuine Safaricom production server webhook confirmation.' },
      { step: '03 Fiscalize', title: 'eTIMS OSCU + Thermal QR', detail: 'Dispatches VAT/exempt line items cleanly to KRA and prints QR code on receipt.' },
    ],
    honestAdviceTitle: 'Skip Custom POS If Only Processing < 10 Invoices Daily',
    honestAdviceBody:
      'Micro kiosks raising under 10 receipts daily should utilize KRA’s free eTIMS Lite portal. Growing supermarkets, pharmacies, and wholesalers save massive hours automating directly at checkout.',
    pricingCards: [
      { label: 'POS + M-Pesa + eTIMS Package', kes: 'KES 240,000 – 450,000', usd: '$1,850 – $3,460', timeline: '2–3 Weeks' },
      { label: 'Multi-Branch Wholesale ERP', kes: 'KES 480,000 – 850,000', usd: '$3,690 – $6,540', timeline: '4–6 Weeks' },
    ],
    quoteQuery: 'pos-etims',
    secondaryCta: { label: 'View POS + eTIMS Pricing', href: '/pricing/pos-etims' },
    relatedLinks: [
      { label: 'POS + eTIMS Turnkey Package', href: '/offers/pos-etims-package' },
      { label: 'KRA eTIMS Integration Sprint', href: '/offers/etims-integration-sprint' },
      { label: 'POS + eTIMS Pricing', href: '/pricing/pos-etims' },
    ],
    faqs: [
      { q: 'Does it work cleanly with existing 80mm receipt printers and USB barcode scanners?', a: 'Yes—standard plug-and-play USB scanners and thermal ESC/POS printers run seamlessly without proprietary locked boxes.' },
    ],
  },
];

export function getSolutionBySlug(slug: string): SolutionPillarData | undefined {
  return SOLUTIONS_DATA.find((s) => s.slug === slug);
}

export function getAllSolutionSlugs(): string[] {
  return SOLUTIONS_DATA.map((s) => s.slug);
}
