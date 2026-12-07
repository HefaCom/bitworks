import { z } from 'zod';

// Base SEO Entity Schema
export const BaseSeoEntitySchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(10).max(65, 'Title must be under 65 chars for optimal SERP display'),
  metaDescription: z.string().min(110).max(160, 'Meta description should be 110-160 chars'),
  h1: z.string().min(10),
  primaryKeyword: z.string().min(3),
  intent: z.enum(['informational', 'commercial', 'transactional', 'emergency']),
  lastVerified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'lastVerified must be in YYYY-MM-DD format'),
  verified: z.boolean(),
  summary: z.string().min(50),
  body: z.string().min(200), // substantive markdown content
  commercialServiceId: z.string().optional(), // Slot 6 link target (e.g. 'web-mobile-development', 'automation-integration')
});

export type BaseSeoEntity = z.infer<typeof BaseSeoEntitySchema>;

// Tier 3: Rails & Stacks
export const RailSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.enum(['mobile_money', 'card', 'tax', 'bank', 'aggregator']),
  authType: z.string(),
  sandboxUrl: z.string().url(),
  productionUrl: z.string().url(),
  callbackShape: z.string(),
  gotchas: z.array(z.string()),
});
export type Rail = z.infer<typeof RailSchema>;

export const StackSchema = z.object({
  id: z.string(),
  name: z.string(),
  language: z.string(),
  framework: z.string(),
  httpClient: z.string(),
  idiomNotes: z.array(z.string()),
  archProse: z.string().optional(),
  codeExample: z.string().optional(),
  webhookExample: z.string().optional(),
});
export type Stack = z.infer<typeof StackSchema>;

export const PlaybookSchema = BaseSeoEntitySchema.extend({
  railId: z.string(),
  stackId: z.string(),
  repoUrl: z.string().url().optional(),
  codeSnippet: z.string().min(100),
  webhookHandlerCode: z.string().min(50),
  sandboxSteps: z.array(z.string()).min(3),
  failureModes: z.array(
    z.object({
      issue: z.string(),
      cause: z.string(),
      fix: z.string(),
    })
  ).min(2),
  faq: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
    })
  ).min(2),
});
export type Playbook = z.infer<typeof PlaybookSchema>;

// Tier 4: Errors
export const ErrorCodeSchema = BaseSeoEntitySchema.extend({
  providerId: z.string(),
  errorCode: z.string(),
  literalString: z.string(),
  meaning: z.string().min(30),
  triggers: z.array(z.string()).min(2),
  resolutionSteps: z.array(z.string()).min(3),
  codeFixSnippet: z.string().min(30),
  confusedWith: z.array(z.string()),
  retryable: z.boolean(),
  backoffStrategy: z.string(),
  faq: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
    })
  ).min(2),
});
export type ErrorCode = z.infer<typeof ErrorCodeSchema>;

// Tier 5: Vendors & Comparisons
export const VendorSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.enum(['payment-gateways', 'hosting', 'business-software']),
  transactionFeeKes: z.string(),
  transactionFeeCard: z.string(),
  settlementTime: z.string(),
  etimsCompliant: z.boolean(),
  kesSupport: z.boolean(),
  apiAvailability: z.string(),
  uptimeSla: z.string(),
  supportChannels: z.array(z.string()),
  pricingSummary: z.string(),
  pros: z.array(z.string()),
  cons: z.array(z.string()),
  verifiedAt: z.string(),
});
export type Vendor = z.infer<typeof VendorSchema>;

export const ComparisonSchema = BaseSeoEntitySchema.extend({
  category: z.enum(['payment-gateways', 'hosting', 'business-software']),
  vendorAId: z.string(),
  vendorBId: z.string(),
  differenceScore: z.number().min(4, 'Comparisons must have at least 4 differing dimensions'),
  dimensions: z.array(
    z.object({
      dimensionName: z.string(),
      vendorAValue: z.string(),
      vendorBValue: z.string(),
      winner: z.enum(['A', 'B', 'Tie']),
      notes: z.string(),
    })
  ).min(4),
  verdict: z.string().min(100),
  bestForA: z.string(),
  bestForB: z.string(),
  feeDataDate: z.string(),
  faq: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
    })
  ).min(2),
});
export type Comparison = z.infer<typeof ComparisonSchema>;

// Tier 6: Cost Data
export const CostDataSchema = BaseSeoEntitySchema.extend({
  surveyYear: z.number(),
  sampleSize: z.number().min(5),
  methodology: z.string().min(50),
  currency: z.enum(['KES', 'USD']),
  priceRangeLow: z.number(),
  priceRangeHigh: z.number(),
  priceRangeTypical: z.number(),
  costBreakdown: z.array(
    z.object({
      item: z.string(),
      low: z.union([z.number(), z.string()]),
      high: z.union([z.number(), z.string()]),
      notes: z.string(),
    })
  ).min(3),
  factorsAffectingCost: z.array(z.string()).min(3),
  hiddenCostsToAvoid: z.array(z.string()).min(2),
  faq: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
    })
  ).min(2),
});
export type CostData = z.infer<typeof CostDataSchema>;

// Tier 7: Compliance
export const ComplianceGuideSchema = BaseSeoEntitySchema.extend({
  authority: z.enum(['KRA', 'CBK', 'ODPC', 'County Government', 'Ministry of ICT']),
  legalBasis: z.string(),
  applicableTo: z.array(z.string()).min(2),
  exemptions: z.array(z.string()),
  penaltyForNonCompliance: z.string(),
  stepByStepObligations: z.array(z.string()).min(3),
  deadlineOrFrequency: z.string(),
  sourceUrl: z.string().url(),
  faq: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
    })
  ).min(2),
});
export type ComplianceGuide = z.infer<typeof ComplianceGuideSchema>;

// Tier 8: Glossary
export const GlossaryTermSchema = BaseSeoEntitySchema.extend({
  term: z.string(),
  shortDefinition: z.string().min(40),
  kenyanContextExample: z.string().min(80),
  technicalDeepDive: z.string().min(120),
  commonMisconceptions: z.array(z.string()).min(1),
  relatedTerms: z.array(z.string()),
});
export type GlossaryTerm = z.infer<typeof GlossaryTermSchema>;

// Tier 9: Industries
export const IndustrySolutionSchema = BaseSeoEntitySchema.extend({
  industryName: z.string(),
  coreWorkflow: z.string().min(100),
  complianceConstraints: z.array(z.string()).min(2),
  typicalTechStack: z.array(z.string()).min(3),
  keyIntegrations: z.array(z.string()).min(2),
  recommendedServices: z.array(z.string()),
  caseStudyHighlight: z.object({
    title: z.string(),
    challenge: z.string(),
    solution: z.string(),
    outcome: z.string(),
  }),
  faq: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
    })
  ).min(2),
});
export type IndustrySolution = z.infer<typeof IndustrySolutionSchema>;
