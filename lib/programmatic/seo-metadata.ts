import type { Metadata } from 'next';
import {
  Playbook,
  ErrorCode,
  Comparison,
  CostData,
  ComplianceGuide,
  GlossaryTerm,
  IndustrySolution,
} from './types';

const BASE_URL = 'https://www.bitworkske.com';

export function buildMetadata(
  title: string,
  description: string,
  canonicalPath: string,
  publishedDate?: string
): Metadata {
  const url = `${BASE_URL}${canonicalPath}`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      locale: 'en_KE',
      url,
      siteName: 'BitWorks',
      publishedTime: publishedDate,
      images: [
        {
          url: `${BASE_URL}/images/og-image.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${BASE_URL}/images/og-image.png`],
    },
    alternates: {
      canonical: url,
    },
  };
}

/**
 * 1. Playbook JSON-LD Schema
 */
export function generatePlaybookSchema(playbook: Playbook) {
  const url = `${BASE_URL}/build/${playbook.railId}/${playbook.stackId}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${url}#article`,
        headline: playbook.h1,
        name: playbook.title,
        description: playbook.metaDescription,
        url,
        datePublished: playbook.lastVerified,
        dateModified: playbook.lastVerified,
        author: {
          '@type': 'Organization',
          name: 'BitWorks Engineering Team',
          url: BASE_URL,
        },
        publisher: {
          '@type': 'Organization',
          name: 'BitWorks',
          url: BASE_URL,
          logo: `${BASE_URL}/images/branding/logo-full-transparent.png`,
        },
        programmingLanguage: playbook.stackId,
      },
      {
        '@type': 'HowTo',
        '@id': `${url}#howto`,
        name: playbook.h1,
        description: playbook.summary,
        step: playbook.sandboxSteps.map((step, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: `Step ${idx + 1}`,
          text: step,
        })),
      },
      {
        '@type': 'SoftwareSourceCode',
        '@id': `${url}#code`,
        programmingLanguage: playbook.stackId,
        codeSampleType: 'full snippet',
        ...(playbook.repoUrl ? { codeRepository: playbook.repoUrl } : { url }),
        text: playbook.codeSnippet,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Integration Playbooks', item: `${BASE_URL}/build` },
          { '@type': 'ListItem', position: 3, name: playbook.title, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: playbook.faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * 2. Error Code JSON-LD Schema
 */
export function generateErrorSchema(error: ErrorCode) {
  const url = `${BASE_URL}/errors/${error.providerId}/${error.errorCode}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: error.h1,
        description: error.meaning,
        url,
        dateModified: error.lastVerified,
        author: { '@type': 'Organization', name: 'BitWorks Dev Support', url: BASE_URL },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: `What causes ${error.providerId.toUpperCase()} Error ${error.errorCode}?`,
            acceptedAnswer: { '@type': 'Answer', text: error.meaning },
          },
          ...error.faq.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Error Reference', item: `${BASE_URL}/errors` },
          { '@type': 'ListItem', position: 3, name: `${error.providerId.toUpperCase()} ${error.errorCode}`, item: url },
        ],
      },
    ],
  };
}

/**
 * 3. Comparison JSON-LD Schema
 */
export function generateComparisonSchema(comp: Comparison) {
  const url = `${BASE_URL}/compare/${comp.category}/${comp.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: comp.h1,
        description: comp.metaDescription,
        url,
        dateModified: comp.lastVerified,
        author: { '@type': 'Organization', name: 'BitWorks Fintech Analysts', url: BASE_URL },
      },
      {
        '@type': 'ItemList',
        name: `${comp.h1} Dimension Comparison`,
        itemListElement: comp.dimensions.map((dim, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: dim.dimensionName,
          description: dim.notes,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: comp.faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Comparisons', item: `${BASE_URL}/compare` },
          { '@type': 'ListItem', position: 3, name: comp.h1, item: url },
        ],
      },
    ],
  };
}

/**
 * 4. Cost Data JSON-LD Schema
 */
export function generateCostSchema(cost: CostData) {
  const url = `${BASE_URL}/cost/${cost.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: cost.h1,
        description: cost.metaDescription,
        url,
        datePublished: cost.lastVerified,
        dateModified: cost.lastVerified,
        author: { '@type': 'Organization', name: 'BitWorks Research Team', url: BASE_URL },
      },
      {
        '@type': 'Dataset',
        name: cost.title,
        description: cost.methodology,
        temporalCoverage: `${cost.surveyYear}`,
        spatialCoverage: 'Kenya',
        creator: { '@type': 'Organization', name: 'BitWorks' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: cost.faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

/**
 * 5. Compliance JSON-LD Schema
 */
export function generateComplianceSchema(comp: ComplianceGuide) {
  const url = `${BASE_URL}/compliance/${comp.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: comp.h1,
        description: comp.metaDescription,
        url,
        dateModified: comp.lastVerified,
        author: { '@type': 'Organization', name: 'BitWorks Regulatory Practice', url: BASE_URL },
      },
      {
        '@type': 'FAQPage',
        mainEntity: comp.faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Comparisons', item: `${BASE_URL}/compare` },
          { '@type': 'ListItem', position: 3, name: comp.h1, item: url },
        ],
      },
    ],
  };
}

/**
 * 6. Glossary JSON-LD Schema
 */
export function generateGlossarySchema(term: GlossaryTerm) {
  const url = `${BASE_URL}/glossary/${term.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'DefinedTermSet',
        '@id': `${BASE_URL}/glossary#terms`,
        name: 'BitWorks Kenyan Fintech & Developer Glossary',
        url: `${BASE_URL}/glossary`,
      },
      {
        '@type': 'DefinedTerm',
        '@id': url,
        name: term.term,
        description: term.shortDefinition,
        inDefinedTermSet: `${BASE_URL}/glossary#terms`,
        url,
      },
    ],
  };
}

/**
 * 7. Industry Solution JSON-LD Schema
 */
export function generateIndustrySchema(ind: IndustrySolution) {
  const url = `${BASE_URL}/industries/${ind.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: ind.h1,
        description: ind.metaDescription,
        url,
        dateModified: ind.lastVerified,
        author: { '@type': 'Organization', name: 'BitWorks Solutions Architecture', url: BASE_URL },
      },
      {
        '@type': 'FAQPage',
        mainEntity: ind.faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}
