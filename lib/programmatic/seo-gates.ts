import { BaseSeoEntity } from './types';

export interface GateResult {
  passed: boolean;
  gateName: string;
  message: string;
  offendingSlugs?: string[];
  metrics?: Record<string, any>;
}

export interface ComprehensiveAuditReport {
  timestamp: string;
  totalEntitiesAudited: number;
  allPassed: boolean;
  gateResults: GateResult[];
}

/**
 * 1. Duplicate Title and Meta Description Gate
 */
export function checkDuplicateMetadata(entities: BaseSeoEntity[]): GateResult {
  const titles = new Map<string, string[]>();
  const descriptions = new Map<string, string[]>();
  const duplicates: string[] = [];

  for (const entity of entities) {
    // Check title
    const t = entity.title.trim().toLowerCase();
    const existingT = titles.get(t) || [];
    existingT.push(entity.slug);
    titles.set(t, existingT);

    // Check description
    const d = entity.metaDescription.trim().toLowerCase();
    const existingD = descriptions.get(d) || [];
    existingD.push(entity.slug);
    descriptions.set(d, existingD);
  }

  for (const [, slugs] of titles) {
    if (slugs.length > 1) {
      duplicates.push(`Duplicate Title found on: [${slugs.join(', ')}]`);
    }
  }

  for (const [, slugs] of descriptions) {
    if (slugs.length > 1) {
      duplicates.push(`Duplicate Meta Description found on: [${slugs.join(', ')}]`);
    }
  }

  return {
    passed: duplicates.length === 0,
    gateName: 'Duplicate Metadata Gate',
    message: duplicates.length === 0 ? 'No duplicate titles or descriptions.' : duplicates.join('; '),
    offendingSlugs: duplicates,
  };
}

/**
 * 2. Length & No-Truncation Gate (Title <= 65, zero '...' cutoffs, Description 100-165 chars)
 */
export function checkMetadataLengths(entities: BaseSeoEntity[]): GateResult {
  const violations: string[] = [];

  for (const entity of entities) {
    const title = (entity.title || '').trim();
    const desc = (entity.metaDescription || '').trim();
    if (title.endsWith('...') || title.endsWith('…')) {
      violations.push(`${entity.slug}: Title truncated with '...'`);
    }
    if (desc.endsWith('...') || desc.endsWith('…')) {
      violations.push(`${entity.slug}: Description truncated with '...'`);
    }
    if (title.length > 65) {
      violations.push(`${entity.slug}: Title too long (${title.length} chars, max 65)`);
    }
    if (title.length < 10) {
      violations.push(`${entity.slug}: Title too short (${title.length} chars, min 10)`);
    }
    if (desc.length > 165) {
      violations.push(`${entity.slug}: Description too long (${desc.length} chars, max 165)`);
    }
    if (desc.length < 100) {
      violations.push(`${entity.slug}: Description too short (${desc.length} chars, min 100)`);
    }
  }

  return {
    passed: violations.length === 0,
    gateName: 'Metadata Length & Truncation Gate',
    message: violations.length === 0 ? 'All titles and descriptions satisfy length and non-truncation constraints.' : violations.join('; '),
    offendingSlugs: violations,
  };
}

/**
 * 2b. Unverified Claims & Broken GitHub Blocklist Gate
 */
const BLOCKED_CLAIM_PATTERNS: { pattern: RegExp; label: string }[] = [
  { pattern: /\bISO\s*27001\b/i, label: 'Unverified ISO 27001 reference' },
  { pattern: /\bSOC\s*2\b/i, label: 'Unverified SOC 2 reference' },
  { pattern: /\bGDPR Audited\b/i, label: 'Unverified GDPR Audited reference' },
  { pattern: /\bPayStack Nairobi\b|\bShopEasy Kenya\b/i, label: 'Synthetic testimonial' },
  { pattern: /github\.com\/HefaCom\//i, label: 'Broken HefaCom GitHub 404 URL' },
];

export function checkUnverifiedClaims(entities: any[]): GateResult {
  const hits: string[] = [];
  for (const entity of entities) {
    const text = extractEntityFullText(entity);
    for (const rule of BLOCKED_CLAIM_PATTERNS) {
      if (rule.pattern.test(text)) {
        hits.push(`${entity.slug || 'unknown'}: ${rule.label}`);
        break;
      }
    }
  }
  return {
    passed: hits.length === 0,
    gateName: 'Truthfulness & Link Hygiene Gate',
    message: hits.length === 0 ? 'Zero unverified claims or broken GitHub starter URLs detected.' : hits.join('; '),
    offendingSlugs: hits,
  };
}

/**
 * 3. 5-gram Shingle Content Similarity Gate (Threshold: 0.70)
 * Uses Jaccard similarity of 5-word shingles across all body texts.
 */
export function createShingles(text: string, n = 5): Set<string> {
  const words = text
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 0);

  const shingles = new Set<string>();
  if (words.length < n) {
    shingles.add(words.join(' '));
    return shingles;
  }

  for (let i = 0; i <= words.length - n; i++) {
    shingles.add(words.slice(i, i + n).join(' '));
  }
  return shingles;
}

export function computeJaccardSimilarity(
  a: Set<string> | string,
  b: Set<string> | string,
  n = 5
): number {
  const setA = typeof a === 'string' ? createShingles(a, n) : a;
  const setB = typeof b === 'string' ? createShingles(b, n) : b;

  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  for (const elem of setA) {
    if (setB.has(elem)) {
      intersection++;
    }
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

export function extractEntityFullText(entity: any): string {
  if (!entity || typeof entity !== 'object') return '';
  const textParts: string[] = [];

  function collect(val: any) {
    if (typeof val === 'string') {
      textParts.push(val);
    } else if (Array.isArray(val)) {
      val.forEach(collect);
    } else if (val && typeof val === 'object') {
      Object.values(val).forEach(collect);
    }
  }

  collect(entity);
  return textParts.join(' ');
}

export function checkContentSimilarity(
  entities: BaseSeoEntity[],
  threshold = 0.70
): GateResult {
  const shinglesMap = new Map<string, Set<string>>();
  const collisions: string[] = [];

  for (const entity of entities) {
    const fullText = extractEntityFullText(entity);
    shinglesMap.set(entity.slug, createShingles(fullText, 5));
  }

  const keys = Array.from(shinglesMap.keys());
  for (let i = 0; i < keys.length; i++) {
    for (let j = i + 1; j < keys.length; j++) {
      const slugA = keys[i];
      const slugB = keys[j];
      const setA = shinglesMap.get(slugA)!;
      const setB = shinglesMap.get(slugB)!;
      const sim = computeJaccardSimilarity(setA, setB);

      if (sim >= threshold) {
        collisions.push(
          `Similarity Collision: ${slugA} vs ${slugB} has similarity ${(sim * 100).toFixed(1)}% (Limit: ${(threshold * 100)}%)`
        );
      }
    }
  }

  return {
    passed: collisions.length === 0,
    gateName: '5-Gram Content Similarity Gate (< 70%)',
    message: collisions.length === 0 ? 'All content pairs are distinct (similarity < 70%).' : collisions.join('; '),
    offendingSlugs: collisions,
  };
}

/**
 * 4. Thin Content Gate (Minimum 200 words of substantive text)
 */
export function countSubstantiveWords(text: string = ''): number {
  return (text || '')
    .replace(/<[^>]*>/g, '') // remove html
    .replace(/```[\s\S]*?```/g, '') // remove code blocks from word count
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // markdown links
    .split(/\s+/)
    .filter(Boolean).length;
}

export function checkThinContent(
  entities: BaseSeoEntity[],
  minWords = 150
): GateResult {
  const thinPages: string[] = [];

  for (const entity of entities) {
    const fullText = extractEntityFullText(entity);
    const wordCount = countSubstantiveWords(fullText);
    if (wordCount < minWords) {
      thinPages.push(`${entity.slug}: ${wordCount} words (Minimum required: ${minWords})`);
    }
  }

  return {
    passed: thinPages.length === 0,
    gateName: `Thin Content Gate (>= ${minWords} words)`,
    message: thinPages.length === 0 ? `All pages contain substantive content >= ${minWords} words.` : thinPages.join('; '),
    offendingSlugs: thinPages,
  };
}

/**
 * 5. Staleness Gate (Warns if > 180 days, Fails/Noindexes if > 365 days)
 */
export function checkStaleness(
  entities: BaseSeoEntity[],
  maxDaysWarn = 180,
  maxDaysFail = 365
): GateResult {
  const now = new Date();
  const warnings: string[] = [];
  const failures: string[] = [];

  for (const entity of entities) {
    const verifiedDate = new Date(entity.lastVerified);
    const diffDays = Math.floor((now.getTime() - verifiedDate.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays > maxDaysFail) {
      failures.push(`${entity.slug}: Last verified ${diffDays} days ago (Exceeds ${maxDaysFail}d hard limit)`);
    } else if (diffDays > maxDaysWarn) {
      warnings.push(`${entity.slug}: Last verified ${diffDays} days ago (Exceeds ${maxDaysWarn}d review advisory)`);
    }
  }

  return {
    passed: failures.length === 0,
    gateName: 'Staleness & Verification Gate',
    message: failures.length === 0
      ? (warnings.length > 0 ? `Passed with warnings: ${warnings.join('; ')}` : 'All records are freshly verified.')
      : failures.join('; '),
    offendingSlugs: [...failures, ...warnings],
    metrics: { warningsCount: warnings.length, failuresCount: failures.length },
  };
}

/**
 * Run All SEO Gates on an entity dataset
 */
export function runAllSeoGates(entities: BaseSeoEntity[]): ComprehensiveAuditReport {
  const results: GateResult[] = [
    checkDuplicateMetadata(entities),
    checkMetadataLengths(entities),
    checkUnverifiedClaims(entities),
    checkContentSimilarity(entities),
    checkThinContent(entities, 200), // seed data threshold (configurable)
    checkStaleness(entities),
  ];

  const allPassed = results.every((r) => r.passed);

  return {
    timestamp: new Date().toISOString(),
    totalEntitiesAudited: entities.length,
    allPassed,
    gateResults: results,
  };
}
