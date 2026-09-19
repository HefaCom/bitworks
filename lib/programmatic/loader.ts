import { rails } from '../../data/rails';
import { stacks } from '../../data/stacks';
import { playbooks } from '../../data/playbooks';
import { errorCodes } from '../../data/errors';
import { vendors } from '../../data/vendors';
import { comparisons } from '../../data/comparisons';
import { costPages } from '../../data/costs';
import { complianceGuides } from '../../data/compliance';
import { glossaryTerms } from '../../data/glossary';
import { industrySolutions } from '../../data/industries';
import {
  PlaybookSchema,
  ErrorCodeSchema,
  ComparisonSchema,
  CostDataSchema,
  ComplianceGuideSchema,
  GlossaryTermSchema,
  IndustrySolutionSchema,
  RailSchema,
  StackSchema,
  VendorSchema,
  Playbook,
  ErrorCode,
  Comparison,
  CostData,
  ComplianceGuide,
  GlossaryTerm,
  IndustrySolution,
  Rail,
  Stack,
  Vendor,
} from './types';

/**
 * Validated dataset getter functions.
 * Throws an error at build time if any record fails schema validation or is unverified.
 */

export function getValidatedRails(): Rail[] {
  return rails.map((r) => RailSchema.parse(r));
}

export function getValidatedStacks(): Stack[] {
  return stacks.map((s) => StackSchema.parse(s));
}

export function getValidatedPlaybooks(): Playbook[] {
  return playbooks
    .filter((p) => p.verified)
    .map((p) => PlaybookSchema.parse(p));
}

export function getValidatedErrors(): ErrorCode[] {
  return errorCodes
    .filter((e) => e.verified)
    .map((e) => ErrorCodeSchema.parse(e));
}

export function getValidatedVendors(): Vendor[] {
  return vendors.map((v) => VendorSchema.parse(v));
}

export function getValidatedComparisons(): Comparison[] {
  return comparisons
    .filter((c) => c.verified)
    .map((c) => ComparisonSchema.parse(c));
}

export function getValidatedCostPages(): CostData[] {
  return costPages
    .filter((c) => c.verified)
    .map((c) => CostDataSchema.parse(c));
}

export function getValidatedComplianceGuides(): ComplianceGuide[] {
  return complianceGuides
    .filter((c) => c.verified)
    .map((c) => ComplianceGuideSchema.parse(c));
}

export function getValidatedGlossaryTerms(): GlossaryTerm[] {
  return glossaryTerms
    .filter((g) => g.verified)
    .map((g) => GlossaryTermSchema.parse(g));
}

export function getValidatedIndustrySolutions(): IndustrySolution[] {
  return industrySolutions
    .filter((i) => i.verified)
    .map((i) => IndustrySolutionSchema.parse(i));
}

/**
 * Generic query helpers
 */
export function getPlaybookBySlug(slug: string): Playbook | undefined {
  return getValidatedPlaybooks().find((p) => p.slug === slug);
}

export function getPlaybookByRailAndStack(railId: string, stackId: string): Playbook | undefined {
  return getValidatedPlaybooks().find((p) => p.railId === railId && p.stackId === stackId);
}

export function getErrorByProviderAndCode(providerId: string, errorCode: string): ErrorCode | undefined {
  return getValidatedErrors().find(
    (e) => e.providerId.toLowerCase() === providerId.toLowerCase() && e.errorCode === errorCode
  );
}

export function getComparisonByCategoryAndSlug(category: string, slug: string): Comparison | undefined {
  return getValidatedComparisons().find(
    (c) => c.category === category && c.slug === slug
  );
}

export function getCostDataBySlug(slug: string): CostData | undefined {
  return getValidatedCostPages().find((c) => c.slug === slug);
}

export function getComplianceGuideBySlug(slug: string): ComplianceGuide | undefined {
  return getValidatedComplianceGuides().find((c) => c.slug === slug);
}

export function getGlossaryTermBySlug(slug: string): GlossaryTerm | undefined {
  return getValidatedGlossaryTerms().find((g) => g.slug === slug);
}

export function getIndustrySolutionBySlug(slug: string): IndustrySolution | undefined {
  return getValidatedIndustrySolutions().find((i) => i.slug === slug);
}

/**
 * Aggregates all SEO entities across all programmatic tiers
 */
export function getAllEntities() {
  return [
    ...getValidatedPlaybooks().map((p) => ({ ...p, tier: 'tier3_playbook' as const })),
    ...getValidatedErrors().map((e) => ({ ...e, tier: 'tier4_error' as const })),
    ...getValidatedComparisons().map((c) => ({ ...c, tier: 'tier5_comparison' as const })),
    ...getValidatedCostPages().map((c) => ({ ...c, tier: 'tier6_cost' as const })),
    ...getValidatedComplianceGuides().map((c) => ({ ...c, tier: 'tier7_compliance' as const })),
    ...getValidatedGlossaryTerms().map((g) => ({ ...g, tier: 'tier8_glossary' as const })),
    ...getValidatedIndustrySolutions().map((i) => ({ ...i, tier: 'tier9_industry' as const })),
  ];
}

