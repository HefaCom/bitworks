import {
  getValidatedPlaybooks,
  getValidatedErrors,
  getValidatedComparisons,
  getValidatedCostPages,
  getValidatedComplianceGuides,
  getValidatedGlossaryTerms,
  getValidatedIndustrySolutions,
} from './loader';
import { canonicalServices } from '../services-data';

export interface InternalLinkItem {
  slot: number;
  slotName: 'Breadcrumb Up' | 'Sibling Axis A' | 'Sibling Axis B' | 'Cross-Cluster Problem' | 'Cross-Cluster Concept' | 'Commercial Conversion';
  href: string;
  anchorText: string;
  relationshipContext: string;
}

/**
 * Stable integer hash from string for deterministic rotation
 */
export function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

/**
 * Get the 6 mandatory internal link slots for any programmatic page.
 * Uses a bidirectional ring + cross-cluster rotation to guarantee >= 3 inbound links for every URL.
 */
export function getInternalLinksForPage(
  currentSlug: string,
  tier: 'playbook' | 'error' | 'comparison' | 'cost' | 'compliance' | 'glossary' | 'industry'
): InternalLinkItem[] {
  const links: InternalLinkItem[] = [];
  const playbooks = getValidatedPlaybooks();
  const errors = getValidatedErrors();
  const glossary = getValidatedGlossaryTerms();
  const comparisons = getValidatedComparisons();
  const costs = getValidatedCostPages();
  const compliance = getValidatedComplianceGuides();
  const industries = getValidatedIndustrySolutions();

  const h = hashString(currentSlug);

  // 1. Breadcrumb Up (Slot 1)
  const hubMap = {
    playbook: { href: '/build', text: 'Integration Playbooks Hub' },
    error: { href: '/errors', text: 'Developer Error Code Reference' },
    comparison: { href: '/compare', text: 'Vendor & Software Comparisons' },
    cost: { href: '/cost', text: 'Kenya Software Cost Benchmarks' },
    compliance: { href: '/compliance', text: 'Regulatory & Tax Compliance Hub' },
    glossary: { href: '/glossary', text: 'Fintech & Developer Glossary' },
    industry: { href: '/industries', text: 'Industry Solutions Hub' },
  };

  links.push({
    slot: 1,
    slotName: 'Breadcrumb Up',
    href: hubMap[tier].href,
    anchorText: hubMap[tier].text,
    relationshipContext: 'Parent Directory Hub',
  });

  // 2. Sibling Axis A (Slot 2 - Next in Ring)
  if (tier === 'playbook') {
    const idx = playbooks.findIndex((p) => p.slug === currentSlug);
    const target = playbooks[(idx + 1 + playbooks.length) % playbooks.length];
    if (target) {
      links.push({
        slot: 2,
        slotName: 'Sibling Axis A',
        href: `/build/${target.railId}/${target.stackId}`,
        anchorText: target.h1,
        relationshipContext: `Next integration playbook in cluster`,
      });
    }
  } else if (tier === 'error') {
    const idx = errors.findIndex((e) => e.slug === currentSlug);
    const target = errors[(idx + 1 + errors.length) % errors.length];
    if (target) {
      links.push({
        slot: 2,
        slotName: 'Sibling Axis A',
        href: `/errors/${target.providerId}/${target.errorCode}`,
        anchorText: target.h1,
        relationshipContext: `Related error troubleshooting guide`,
      });
    }
  } else if (tier === 'comparison') {
    const idx = comparisons.findIndex((c) => c.slug === currentSlug);
    const target = comparisons[(idx + 1 + comparisons.length) % comparisons.length];
    if (target) {
      links.push({
        slot: 2,
        slotName: 'Sibling Axis A',
        href: `/compare/${target.category}/${target.slug}`,
        anchorText: target.h1,
        relationshipContext: `Alternative vendor comparison`,
      });
    }
  } else if (tier === 'cost') {
    const idx = costs.findIndex((c) => c.slug === currentSlug);
    const target = costs[(idx + 1 + costs.length) % costs.length];
    if (target) {
      links.push({
        slot: 2,
        slotName: 'Sibling Axis A',
        href: `/cost/${target.slug}`,
        anchorText: target.h1,
        relationshipContext: `Related Kenya cost benchmark`,
      });
    }
  } else if (tier === 'compliance') {
    const idx = compliance.findIndex((c) => c.slug === currentSlug);
    const target = compliance[(idx + 1 + compliance.length) % compliance.length];
    if (target) {
      links.push({
        slot: 2,
        slotName: 'Sibling Axis A',
        href: `/compliance/${target.slug}`,
        anchorText: target.h1,
        relationshipContext: `Related statutory compliance requirement`,
      });
    }
  } else if (tier === 'glossary') {
    const idx = glossary.findIndex((g) => g.slug === currentSlug);
    const target = glossary[(idx + 1 + glossary.length) % glossary.length];
    if (target) {
      links.push({
        slot: 2,
        slotName: 'Sibling Axis A',
        href: `/glossary/${target.slug}`,
        anchorText: target.h1,
        relationshipContext: `Next technical glossary term`,
      });
    }
  } else {
    const idx = industries.findIndex((i) => i.slug === currentSlug);
    const target = industries[(idx + 1 + industries.length) % industries.length];
    if (target) {
      links.push({
        slot: 2,
        slotName: 'Sibling Axis A',
        href: `/industries/${target.slug}`,
        anchorText: target.h1,
        relationshipContext: `Related industry tech blueprint`,
      });
    }
  }

  // 3. Sibling Axis B (Slot 3 - Previous in Ring)
  if (tier === 'playbook') {
    const idx = playbooks.findIndex((p) => p.slug === currentSlug);
    const target = playbooks[(idx - 1 + playbooks.length) % playbooks.length];
    if (target) {
      links.push({
        slot: 3,
        slotName: 'Sibling Axis B',
        href: `/build/${target.railId}/${target.stackId}`,
        anchorText: target.h1,
        relationshipContext: `Previous integration playbook in cluster`,
      });
    }
  } else if (tier === 'error') {
    const idx = errors.findIndex((e) => e.slug === currentSlug);
    const target = errors[(idx - 1 + errors.length) % errors.length];
    if (target) {
      links.push({
        slot: 3,
        slotName: 'Sibling Axis B',
        href: `/errors/${target.providerId}/${target.errorCode}`,
        anchorText: target.h1,
        relationshipContext: `Previous error troubleshooting guide`,
      });
    }
  } else if (tier === 'comparison') {
    const idx = comparisons.findIndex((c) => c.slug === currentSlug);
    const target = comparisons[(idx - 1 + comparisons.length) % comparisons.length];
    if (target) {
      links.push({
        slot: 3,
        slotName: 'Sibling Axis B',
        href: `/compare/${target.category}/${target.slug}`,
        anchorText: target.h1,
        relationshipContext: `Previous vendor comparison`,
      });
    }
  } else if (tier === 'cost') {
    const idx = costs.findIndex((c) => c.slug === currentSlug);
    const target = costs[(idx - 1 + costs.length) % costs.length];
    if (target) {
      links.push({
        slot: 3,
        slotName: 'Sibling Axis B',
        href: `/cost/${target.slug}`,
        anchorText: target.h1,
        relationshipContext: `Previous cost benchmark guide`,
      });
    }
  } else if (tier === 'compliance') {
    const idx = compliance.findIndex((c) => c.slug === currentSlug);
    const target = compliance[(idx - 1 + compliance.length) % compliance.length];
    if (target) {
      links.push({
        slot: 3,
        slotName: 'Sibling Axis B',
        href: `/compliance/${target.slug}`,
        anchorText: target.h1,
        relationshipContext: `Previous statutory compliance guide`,
      });
    }
  } else if (tier === 'glossary') {
    const idx = glossary.findIndex((g) => g.slug === currentSlug);
    const target = glossary[(idx - 1 + glossary.length) % glossary.length];
    if (target) {
      links.push({
        slot: 3,
        slotName: 'Sibling Axis B',
        href: `/glossary/${target.slug}`,
        anchorText: target.h1,
        relationshipContext: `Previous technical glossary definition`,
      });
    }
  } else {
    const idx = industries.findIndex((i) => i.slug === currentSlug);
    const target = industries[(idx - 1 + industries.length) % industries.length];
    if (target) {
      links.push({
        slot: 3,
        slotName: 'Sibling Axis B',
        href: `/industries/${target.slug}`,
        anchorText: target.h1,
        relationshipContext: `Previous industry software blueprint`,
      });
    }
  }

  // 4. Cross-Cluster Problem / Blueprint (Slot 4)
  if (tier === 'compliance' || tier === 'cost') {
    const compTarget = comparisons[h % comparisons.length];
    links.push({
      slot: 4,
      slotName: 'Cross-Cluster Problem',
      href: `/compare/${compTarget.category}/${compTarget.slug}`,
      anchorText: compTarget.h1,
      relationshipContext: 'Platform comparison & vendor selection guide',
    });
  } else if (tier === 'industry') {
    const costTarget = costs[h % costs.length];
    links.push({
      slot: 4,
      slotName: 'Cross-Cluster Problem',
      href: `/cost/${costTarget.slug}`,
      anchorText: costTarget.h1,
      relationshipContext: 'Estimated industry system capital requirements',
    });
  } else {
    const errorTarget = errors[h % errors.length];
    links.push({
      slot: 4,
      slotName: 'Cross-Cluster Problem',
      href: `/errors/${errorTarget.providerId}/${errorTarget.errorCode}`,
      anchorText: errorTarget.h1,
      relationshipContext: 'Common API failure mode and diagnostic fix',
    });
  }

  // 5. Cross-Cluster Regulatory / Concept / Solution (Slot 5)
  if (tier === 'playbook' || tier === 'comparison') {
    const complTarget = compliance[h % compliance.length];
    links.push({
      slot: 5,
      slotName: 'Cross-Cluster Concept',
      href: `/compliance/${complTarget.slug}`,
      anchorText: complTarget.h1,
      relationshipContext: 'Kenyan regulatory compliance requirements',
    });
  } else if (tier === 'cost' || tier === 'error' || tier === 'compliance') {
    const indTarget = industries[h % industries.length];
    links.push({
      slot: 5,
      slotName: 'Cross-Cluster Concept',
      href: `/industries/${indTarget.slug}`,
      anchorText: indTarget.h1,
      relationshipContext: 'Applied industry technical blueprint',
    });
  } else {
    const glossaryTarget = glossary[h % glossary.length];
    links.push({
      slot: 5,
      slotName: 'Cross-Cluster Concept',
      href: `/glossary/${glossaryTarget.slug}`,
      anchorText: glossaryTarget.h1,
      relationshipContext: 'Core architectural definition',
    });
  }

  // 6. Commercial Conversion Link (Slot 6 - /offers/*, /pricing/*, /ngo, /get-a-quote)
  const conversionTargets = [
    { href: '/offers/mpesa-stk-push-14-days', anchorText: 'M-Pesa STK Push Integration Sprint (14 Days)' },
    { href: '/offers/etims-integration-sprint', anchorText: 'KRA eTIMS Integration Sprint for POS & ERP' },
    { href: '/pricing', anchorText: '2026 Kenya Software & App Pricing Index' },
    { href: '/ngo', anchorText: 'NGO M&E Systems & KoboToolbox Pipelines' },
    { href: '/get-a-quote', anchorText: 'Calculate Instant Software Development Quote' },
    { href: '/book-a-call', anchorText: 'Book a 15- or 30-Min Architecture Discovery Call' },
  ];
  const serviceTarget = canonicalServices[h % canonicalServices.length];
  if (h % 2 === 0) {
    const conv = conversionTargets[h % conversionTargets.length];
    links.push({
      slot: 6,
      slotName: 'Commercial Conversion',
      href: conv.href,
      anchorText: conv.anchorText,
      relationshipContext: 'Fixed-scope sprint, transparent pricing, and direct engineering quote',
    });
  } else {
    links.push({
      slot: 6,
      slotName: 'Commercial Conversion',
      href: `/services/${serviceTarget.id}`,
      anchorText: `Professional ${serviceTarget.title} by BitWorks`,
      relationshipContext: 'Direct engineering and deployment consultation',
    });
  }

  return links;
}

/**
 * Validate internal link graph ensuring no orphans (minimum 3 inbound links per page)
 */
export function validateInternalLinkGraph(): {
  totalUrls: number;
  orphanUrls: string[];
  passed: boolean;
} {
  const allUrls: string[] = [];
  const inboundCount = new Map<string, number>();

  // Collect all valid URLs
  const playbooks = getValidatedPlaybooks();
  const errors = getValidatedErrors();
  const comparisons = getValidatedComparisons();
  const costs = getValidatedCostPages();
  const compliance = getValidatedComplianceGuides();
  const glossary = getValidatedGlossaryTerms();
  const industries = getValidatedIndustrySolutions();

  playbooks.forEach((p) => allUrls.push(`/build/${p.railId}/${p.stackId}`));
  errors.forEach((e) => allUrls.push(`/errors/${e.providerId}/${e.errorCode}`));
  comparisons.forEach((c) => allUrls.push(`/compare/${c.category}/${c.slug}`));
  costs.forEach((c) => allUrls.push(`/cost/${c.slug}`));
  compliance.forEach((c) => allUrls.push(`/compliance/${c.slug}`));
  glossary.forEach((g) => allUrls.push(`/glossary/${g.slug}`));
  industries.forEach((i) => allUrls.push(`/industries/${i.slug}`));

  // Initialize count
  allUrls.forEach((url) => inboundCount.set(url, 0));

  // 1. Hubs link to all their children (1 inbound)
  allUrls.forEach((url) => {
    inboundCount.set(url, (inboundCount.get(url) || 0) + 1);
  });

  // 2. Compute inbound counts from the 6-slot links
  playbooks.forEach((p) => {
    const slots = getInternalLinksForPage(p.slug, 'playbook');
    slots.forEach((s) => {
      if (inboundCount.has(s.href)) {
        inboundCount.set(s.href, (inboundCount.get(s.href) || 0) + 1);
      }
    });
  });

  errors.forEach((e) => {
    const slots = getInternalLinksForPage(e.slug, 'error');
    slots.forEach((s) => {
      if (inboundCount.has(s.href)) {
        inboundCount.set(s.href, (inboundCount.get(s.href) || 0) + 1);
      }
    });
  });

  comparisons.forEach((c) => {
    const slots = getInternalLinksForPage(c.slug, 'comparison');
    slots.forEach((s) => {
      if (inboundCount.has(s.href)) {
        inboundCount.set(s.href, (inboundCount.get(s.href) || 0) + 1);
      }
    });
  });

  costs.forEach((c) => {
    const slots = getInternalLinksForPage(c.slug, 'cost');
    slots.forEach((s) => {
      if (inboundCount.has(s.href)) {
        inboundCount.set(s.href, (inboundCount.get(s.href) || 0) + 1);
      }
    });
  });

  compliance.forEach((c) => {
    const slots = getInternalLinksForPage(c.slug, 'compliance');
    slots.forEach((s) => {
      if (inboundCount.has(s.href)) {
        inboundCount.set(s.href, (inboundCount.get(s.href) || 0) + 1);
      }
    });
  });

  glossary.forEach((g) => {
    const slots = getInternalLinksForPage(g.slug, 'glossary');
    slots.forEach((s) => {
      if (inboundCount.has(s.href)) {
        inboundCount.set(s.href, (inboundCount.get(s.href) || 0) + 1);
      }
    });
  });

  industries.forEach((i) => {
    const slots = getInternalLinksForPage(i.slug, 'industry');
    slots.forEach((s) => {
      if (inboundCount.has(s.href)) {
        inboundCount.set(s.href, (inboundCount.get(s.href) || 0) + 1);
      }
    });
  });

  const orphans = allUrls.filter((url) => (inboundCount.get(url) || 0) < 3);

  return {
    totalUrls: allUrls.length,
    orphanUrls: orphans,
    passed: orphans.length === 0,
  };
}
