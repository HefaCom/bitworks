// lib/products-catalog.ts
import { runQuery } from './cloudflare-db';
import { resolveAbsoluteUrl } from './site-url';

export interface DigitalProduct {
  id?: number | string;
  name: string;
  slug: string;
  price: number;
  description: string;
  short_description: string;
  file_url: string;
  category: string;
  images: string;
  status: string;
  featured?: number;
  deliverables?: string;
  tech_stack?: string;
  file_structure?: string;
  faqs?: string;
}

export interface ResolvedProduct {
  id?: number | string;
  name: string;
  slug: string;
  price: number;
  category: string;
  description: string;
  shortDescription: string;
  fileUrl: string;
  hasValidFileUrl: boolean;
  deliverables: string[];
  instructions: string;
  actionLabel: string;
}

export const DEFAULT_PRODUCTS: DigitalProduct[] = [
  {
    id: 1,
    name: 'M-Pesa API Integration Boilerplate',
    slug: 'mpesa-boilerplate',
    price: 6400,
    description:
      'Production-ready, battle-tested Next.js 15, Node.js & React Native boilerplate for Daraja 3.0 API. Features automated STK Push prompts, serverless webhook receiver with idempotency locks, short-polling fallback hooks, and secure credential handling.',
    short_description: 'Production-ready Next.js 15 & React Native STK Push billing engine with idempotency.',
    file_url: 'https://bitworkske.com/downloads/mpesa-boilerplate.zip',
    category: 'Developer Kits',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1563013544-824ae1d704d3?w=800&auto=format&fit=crop&q=80',
    ]),
    status: 'published',
    featured: 1,
    deliverables: JSON.stringify([
      'Next.js 15 App Router + React Native STK Push Client',
      'Production Idempotent Webhook Handler with DB Transactions',
      'Type-Safe Daraja 3.0 TypeScript SDK Client',
      'Environment Secrets Template with Vault Security Guide',
      'Dockerfile & Serverless Deployment Configs (Cloudflare / Vercel / AWS)',
      'Automated Query Polling Hook with Exponential Backoff',
    ]),
  },
  {
    id: 2,
    name: 'Kenyan SME Growth OS (Notion Template)',
    slug: 'sme-notion-os',
    price: 2500,
    description:
      'All-in-one Notion workspace tailored for local businesses, featuring Sales Ledger, KRA Tax Estimator, Invoicing, and Cashflow planner.',
    short_description: 'Complete operating system with Cashflow, Sales Ledger, Invoicing, and KRA Tax Planner.',
    file_url: 'https://notion.so/templates/sme-growth-os',
    category: 'Business Templates',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=800&auto=format&fit=crop&q=80',
    ]),
    status: 'published',
    featured: 1,
    deliverables: JSON.stringify([
      '1-Click Notion Workspace Complete System Duplicate Link',
      'Automated KRA Turnover Tax & VAT Estimator Database',
      'Sales Ledger, Invoicing & M-Pesa Receipt Reconciliation Matrix',
      'Client CRM & Lead Pipeline with Follow-Up Reminders',
      'Monthly Cash Flow & Expense Burn-Rate Visualizer',
      'Employee Task Management & Standard Operating Procedures (SOPs)',
    ]),
  },
  {
    id: 3,
    name: 'Local SEO & Google Business Profile Blueprint',
    slug: 'local-seo-blueprint',
    price: 1200,
    description:
      'Step-by-step PDF playbook showing how to optimize your Nairobi/Kenyan local business for Google Map packs and ranking.',
    short_description: 'Actionable playbook to rank in Google Maps 3-pack in Nairobi & East Africa.',
    file_url: 'https://bitworkske.com/downloads/local-seo-blueprint.pdf',
    category: 'E-Books',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&auto=format&fit=crop&q=80',
    ]),
    status: 'published',
    featured: 0,
    deliverables: JSON.stringify([
      'Comprehensive Actionable Strategy Playbook (PDF)',
      'Local Kenyan Citations & High-Domain Authority Directory List',
      'Step-by-Step Video Verification Checklist & Script',
      'Automated Customer Review Generation Templates (WhatsApp/SMS)',
      'Copy-Paste Schema.org JSON-LD Structured Data Templates',
      'Quarterly Updates on Google Maps Algorithm Shifts',
    ]),
  },
];

export const FALLBACK_PRODUCTS_MAP: Record<string, DigitalProduct> = DEFAULT_PRODUCTS.reduce(
  (acc, item) => {
    acc[item.slug] = item;
    return acc;
  },
  {} as Record<string, DigitalProduct>
);

export function isValidResourceUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#') return false;
  if (trimmed.includes('error-delivery.zip')) return false;
  return /^https?:\/\//i.test(trimmed);
}

export function parseDeliverablesList(field: unknown, category?: string): string[] {
  if (Array.isArray(field)) {
    const cleaned = field.map((item) => String(item).trim()).filter(Boolean);
    if (cleaned.length > 0) return cleaned;
  }

  if (typeof field === 'string' && field.trim()) {
    try {
      const parsed = JSON.parse(field);
      if (Array.isArray(parsed)) {
        const cleaned = parsed.map((item) => String(item).trim()).filter(Boolean);
        if (cleaned.length > 0) return cleaned;
      }
    } catch {
      const lines = field
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
      if (lines.length > 0) return lines;
    }
  }

  if (category === 'E-Books') {
    return [
      'Full High-Resolution Strategy Blueprint (PDF)',
      'Actionable Implementation Checklists & Templates',
      'Commercial Agency Usage Rights & Lifetime Updates',
    ];
  }
  if (category === 'Business Templates') {
    return [
      '1-Click Workspace Duplication Link',
      'Pre-Built Formulas, Trackers & Operating Templates',
      'Lifetime Access & Future System Updates',
    ];
  }
  if (category === 'Developer Kits') {
    return [
      'Complete Production Source Code Archive',
      'Environment Configuration & Deployment Guide',
      'Unlimited Commercial License + 7-Day Engineer Support',
    ];
  }

  return [
    'Full Digital Asset Package',
    'Documentation & Quick-Start Guide',
    'Unlimited Commercial License',
  ];
}

export function getProductSetupInstructions(category?: string, fileUrl?: string): string {
  const lowerUrl = (fileUrl || '').toLowerCase();

  if (lowerUrl.includes('notion.so') || lowerUrl.includes('notion.site') || category === 'Business Templates') {
    return 'Open the template link below and click "Duplicate" in the top-right corner of Notion to clone the complete workspace directly into your private Notion account.';
  }

  if (lowerUrl.endsWith('.pdf') || category === 'E-Books') {
    return 'Download your PDF blueprint using the button below. Save a copy to your device or cloud drive for instant offline access across desktop and mobile.';
  }

  if (lowerUrl.endsWith('.zip') || category === 'Developer Kits') {
    return 'Download the complete source code archive using the button below, extract the package, review README.md, and configure your .env variables following the included production guide.';
  }

  return 'Use the secure access button below to download or open your digital product package. Keep your order reference for license verification and 7-day engineering support.';
}

export function getProductActionLabel(category?: string, fileUrl?: string): string {
  const lowerUrl = (fileUrl || '').toLowerCase();

  if (lowerUrl.includes('notion.so') || lowerUrl.includes('notion.site') || category === 'Business Templates') {
    return 'Open & Duplicate Template';
  }
  if (lowerUrl.endsWith('.pdf') || category === 'E-Books') {
    return 'Download PDF Blueprint';
  }
  if (lowerUrl.endsWith('.zip') || category === 'Developer Kits') {
    return 'Download Source Package';
  }
  return 'Access Digital Resource';
}

export async function resolveProductBySlugOrId(
  productId: string,
  baseUrl?: string
): Promise<ResolvedProduct | null> {
  const normalizedId = (productId || '').trim();
  if (!normalizedId) return null;

  let dbProduct: any = null;
  try {
    const bySlug = await runQuery<any>('SELECT * FROM products WHERE slug = ?', [normalizedId]);
    if (bySlug.success && bySlug.results.length > 0) {
      dbProduct = bySlug.results[0];
    } else if (/^\d+$/.test(normalizedId)) {
      const byId = await runQuery<any>('SELECT * FROM products WHERE id = ?', [Number(normalizedId)]);
      if (byId.success && byId.results.length > 0) {
        dbProduct = byId.results[0];
      }
    }
  } catch (err) {
    console.warn('Product database lookup failed, checking fallback catalog:', err);
  }

  const fallback = FALLBACK_PRODUCTS_MAP[dbProduct?.slug || normalizedId] || null;
  if (!dbProduct && !fallback) {
    return null;
  }

  const name = dbProduct?.name || fallback?.name || 'BitWorks Digital Resource';
  const slug = dbProduct?.slug || fallback?.slug || normalizedId;
  const price = Number(dbProduct?.price ?? fallback?.price ?? 0);
  const category = dbProduct?.category || fallback?.category || 'Digital Product';
  const description = dbProduct?.description || fallback?.description || '';
  const shortDescription = dbProduct?.short_description || fallback?.short_description || description;

  const rawFileUrl = (dbProduct?.file_url || '').trim() || fallback?.file_url || '';
  const resolvedUrl = resolveAbsoluteUrl(rawFileUrl, baseUrl);
  const hasValidFileUrl = isValidResourceUrl(resolvedUrl);

  const deliverables = parseDeliverablesList(
    dbProduct?.deliverables && dbProduct.deliverables !== '[]'
      ? dbProduct.deliverables
      : fallback?.deliverables,
    category
  );

  return {
    id: dbProduct?.id ?? fallback?.id,
    name,
    slug,
    price,
    category,
    description,
    shortDescription,
    fileUrl: hasValidFileUrl ? resolvedUrl : '',
    hasValidFileUrl,
    deliverables,
    instructions: getProductSetupInstructions(category, resolvedUrl),
    actionLabel: getProductActionLabel(category, resolvedUrl),
  };
}

