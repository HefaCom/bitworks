'use client';

import LeadMagnetEmailGate from '@/app/components/studio/LeadMagnetEmailGate';
import { trackEvent } from '@/lib/analytics';

export default function BuyersGuideDownloadClient() {
  const downloadTorTemplate = () => {
    trackEvent('lead_magnet_submit', {
      source_page: '/resources/me-systems-buyers-guide',
      segment: 'ngo_me',
      resource: 'ngo_me_rfp_tor_template',
    });
    const text = [
      'TERMS OF REFERENCE (TOR) SKELETON: MONITORING & EVALUATION (M&E) SOFTWARE',
      '========================================================================',
      '',
      '1. OBJECTIVE & PROGRAM STAGE',
      '- Implementing Partner / Consortium Logframe tracking across County & Sub-County zones.',
      '- Offline field capture resilient to zero-connectivity zones (compatible with KoboCollect/ODK Collect or SQLite mobile).',
      '',
      '2. MANDATORY TECHNICAL & LEGAL CLAUSES (COPY INTO RFP)',
      '- 100% IP & Database Ownership: Contractor must deploy code into Contracting NGO cloud repository/VPS; zero per-seat SaaS lock-in at grant end.',
      '- Audit Lineage (DQA Readiness): All quarterly aggregated indicators must drill directly down to immutable timestamped primary submission IDs and editor logs.',
      '- Kenya Data Protection Act (2019): Vendor must implement role-based isolation (RBAC), encrypted transport (TLS 1.3), encryption at rest, consent checkboxes, and strictly synthetic staging records.',
      '- End-of-Grant Sustainability: System must remain functional on low-cost cloud infrastructure (~$15-$50/mo) after grant closure.',
      '',
      '3. VENDOR STATUTORY PREQUALIFICATION CHECKLIST',
      '- Certificate of Incorporation & current CR12 (< 6 months)',
      '- Valid KRA Tax Compliance Certificate (TCC) & eTIMS invoicing readiness',
      '- Signed Safeguarding & PSEAH Code of Conduct',
      '- Verifiable reference projects (demonstrating M-Pesa, offline sync, or health/finance audit trails)',
      '',
      'Reference Guide: https://www.bitworkske.com/resources/me-systems-buyers-guide',
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'NGO_ME_System_TOR_and_RFP_Template_2026.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <LeadMagnetEmailGate
      title="Download Copyable RFP & TOR Template (.txt)"
      subtitle="Unlock our complete M&E Terms of Reference skeleton with mandatory ODPC, IP ownership, offline ASAL, and DQA evaluation rubric clauses."
      buttonLabel="Download TOR Template"
      sourcePage="/resources/me-systems-buyers-guide"
      segment="ngo_me"
      resourceLabel="ngo_me_rfp_tor_template"
      onUnlock={downloadTorTemplate}
    />
  );
}
