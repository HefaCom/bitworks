// lib/products-catalog.ts

export interface ProductFaq {
  q: string;
  a: string;
}

export interface ProductHighlight {
  value: string;
  label: string;
  description: string;
}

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
  meta_title?: string;
  meta_description?: string;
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
      '/images/blog_hero/mpesa-daraja-api-integration.jpg',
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
    tech_stack: JSON.stringify({
      Framework: 'Next.js 15 App Router / Node.js & React Native',
      'API Protocol': 'Safaricom Daraja 3.0 (OAuth2, STK Push, STK Query)',
      'Type Safety': 'TypeScript 5.x Strict Schemas & Signature Verification',
      Deployment: 'Vercel, Cloudflare Workers, Docker & AWS Lambda Ready',
    }),
    file_structure: [
      'mpesa-boilerplate.zip',
      '├── src/',
      '│   ├── app/api/mpesa/',
      '│   │   ├── stk-push/route.ts       # Authenticated STK trigger endpoint',
      '│   │   ├── webhook/route.ts        # Idempotent callback receiver',
      '│   │   └── query/route.ts          # Fallback status polling route',
      '│   ├── lib/daraja/client.ts        # Token caching & password builder',
      '│   ├── hooks/useMpesaPayment.ts    # Client UI polling state hook',
      '│   └── types/daraja.d.ts           # Request & callback interfaces',
      '├── mobile/useStkCheckout.tsx       # React Native payment hook',
      '├── .env.example                    # Consumer Key, Passkey & Shortcode',
      '└── README.md                       # Sandbox to Production rollout guide',
    ].join('\n'),
    faqs: JSON.stringify([
      {
        q: 'Does this M-Pesa boilerplate support both Till Numbers (Buy Goods) and Paybill shortcodes?',
        a: 'Yes. The Daraja STK Push client is pre-configured to switch cleanly between CustomerPayBillOnline and CustomerBuyGoodsOnline transaction types via environment variables.',
      },
      {
        q: 'How does the webhook prevent duplicate fulfillment if Safaricom retries a callback?',
        a: 'The callback handler enforces idempotency keyed on CheckoutRequestID and MpesaReceiptNumber inside atomic database transactions before triggering order fulfillment or email dispatch.',
      },
      {
        q: 'Can I integrate this into both a Next.js web app and a React Native mobile app?',
        a: 'Yes. The package includes App Router API routes, strict TypeScript Daraja types, a Next.js client polling hook, and a portable React Native STK checkout hook.',
      },
      {
        q: 'Does it cover Safaricom Daraja sandbox testing and production go-live requirements?',
        a: 'Yes. README.md walks step by step through sandbox testing, callback URL HTTPS verification, whitelist IP guidance, and Daraja production app promotion.',
      },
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
      '/images/blog_hero/business-intelligence-dashboard.jpg',
      '/images/blog_hero/business-process-automation-smes.jpg',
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
    tech_stack: JSON.stringify({
      Platform: 'Notion (Free, Plus & Business Plans Supported)',
      'Currency & Tax': 'KES Ledgers, Turnover Tax & 16% VAT Estimators',
      Databases: 'Sales Ledger, CRM Pipeline, Cashflow & Inventory',
      Collaboration: 'Role-Scoped Team Views & Operational SOP Wiki',
    }),
    file_structure: [
      'Kenyan SME Growth OS (Notion Workspace)',
      '├── 01_Executive_Dashboard/',
      '│   └── Monthly_Revenue_vs_Burn_Rate_Overview',
      '├── 02_Finance_&_KRA_Compliance/',
      '│   ├── Sales_Ledger_&_Invoice_Generator',
      '│   ├── M-Pesa_Till_Paybill_Reconciliation_Log',
      '│   └── KRA_Turnover_Tax_&_VAT_Estimator',
      '├── 03_Client_CRM_&_Pipeline/',
      '│   └── Leads_Quotes_&_FollowUp_Reminders',
      '└── 04_Operations_&_SOP_Wiki/',
      '    ├── Service_&_Inventory_Catalog',
      '    └── Team_Tasks_&_Onboarding_SOPs',
    ].join('\n'),
    faqs: JSON.stringify([
      {
        q: 'Do I need a paid Notion plan to run the Kenyan SME Growth OS?',
        a: 'No. Every relational database, dashboard rollup, and KRA tax formula works on Notion free accounts as well as paid Plus and Business workspaces.',
      },
      {
        q: 'How do the M-Pesa receipt reconciliation and KRA tax estimator work?',
        a: 'Transactions logged in the Sales Ledger track M-Pesa reference codes alongside automated formula views that calculate estimated 16% VAT or Turnover Tax exposure per period.',
      },
      {
        q: 'Can I customize invoice currencies, tax rates, and workflows after duplicating?',
        a: 'Yes. Once duplicated into your private Notion account, all database properties, formulas, categories, and views are 100% unlocked for customization.',
      },
      {
        q: 'Can my finance team or operations staff collaborate inside the workspace?',
        a: 'Yes. You can invite partners, accountants, or team members directly inside Notion and configure custom permission levels per page or database.',
      },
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
      '/images/blog_hero/google-business-profile-kenya.jpg',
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
    tech_stack: JSON.stringify({
      'Deliverable Pack': 'Searchable High-Resolution PDF + Schema Templates',
      'Target Market': 'Nairobi, Mombasa, Kisumu, Nakuru & East Africa',
      'Verification Kit': '90-Second Google Business Video Verification Script',
      'Technical Assets': 'LocalBusiness JSON-LD & Kenyan Citation CSV List',
    }),
    file_structure: [
      'local-seo-blueprint-pack.zip',
      '├── 01_Playbook/',
      '│   └── Local_SEO_Kenyan_Business_Blueprint.pdf',
      '├── 02_Verification_&_Audits/',
      '│   ├── Video_Verification_90Sec_Script.pdf',
      '│   └── NAP_Consistency_Audit_Sheet.xlsx',
      '├── 03_Citation_Directories/',
      '│   └── Kenya_High_Authority_Directories.csv',
      '└── 04_Schema_&_Review_Templates/',
      '    ├── LocalBusiness_Schema_JSON-LD.json',
      '    └── WhatsApp_Review_Request_Scripts.txt',
    ].join('\n'),
    faqs: JSON.stringify([
      {
        q: 'Does this blueprint cover passing Google Business Profile video verification in Kenya?',
        a: 'Yes. It includes our step-by-step 90-second continuous video recording script covering exterior signage, street markers, workspace entry, and verification documents.',
      },
      {
        q: 'Which Kenyan cities and business types benefit most from this blueprint?',
        a: 'The citation directories, category selection framework, and WhatsApp review scripts are built for service businesses, clinics, restaurants, retail stores, and agencies across Nairobi, Mombasa, Kisumu, Nakuru, and East Africa.',
      },
      {
        q: 'Is technical coding required to apply the Google Maps ranking tactics?',
        a: 'No coding is required for profile optimization, NAP audits, or review generation. Ready-to-paste Schema.org JSON-LD snippets are also included for developers.',
      },
      {
        q: 'Are Kenyan local business citation directories included?',
        a: 'Yes. The package includes a vetted CSV directory list for building consistent Name, Address, and Phone (NAP) local authority signals.',
      },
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

export const DEFAULT_PRODUCT_COVER =
  '/images/blog_hero/business-intelligence-dashboard.jpg';

const LEGACY_PLACEHOLDER_PATTERNS = [
  'images.unsplash.com/photo-1616469829581-73993eb86b02',
  'images.unsplash.com/photo-1563013544-824ae1d704d3',
  'images.unsplash.com/photo-1432888498266-38ffec3eaf0a',
  'haoswipe.workers.dev/api/media/file/img-1784271586188',
];

export function isLegacyPlaceholderImage(url: string): boolean {
  const lower = (url || '').toLowerCase();
  return LEGACY_PLACEHOLDER_PATTERNS.some((pat) => lower.includes(pat));
}

export function resolveProductGalleryImages(product: Partial<DigitalProduct> & { image_url?: string }): string[] {
  const rawList = parseProductImages(product?.images || product?.image_url);
  const customValid = rawList.filter((u) => !isLegacyPlaceholderImage(u));
  if (customValid.length > 0) return customValid;

  const fallback = product?.slug ? FALLBACK_PRODUCTS_MAP[product.slug] : undefined;
  const fallbackImgs = fallback ? parseProductImages(fallback.images) : [];
  if (fallbackImgs.length > 0) return fallbackImgs;

  return [DEFAULT_PRODUCT_COVER];
}

export function normalizeProductRecord<T extends Partial<DigitalProduct> & { image_url?: string }>(
  item: T
): T {
  return {
    ...item,
    images: JSON.stringify(resolveProductGalleryImages(item)),
  };
}

export function parseProductImages(imagesRaw: unknown): string[] {
  if (Array.isArray(imagesRaw)) {
    return imagesRaw.map((s) => String(s || '').trim()).filter(Boolean);
  }
  if (typeof imagesRaw === 'string' && imagesRaw.trim()) {
    try {
      const parsed = JSON.parse(imagesRaw);
      if (Array.isArray(parsed)) {
        return parsed.map((s) => String(s || '').trim()).filter(Boolean);
      }
    } catch {
      return imagesRaw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return [];
}

export function resolveProductFormatLabel(category?: string, fileUrl?: string): string {
  const cleanUrl = (fileUrl || '').split('?')[0].toLowerCase();
  if (cleanUrl.endsWith('.zip') || category === 'Developer Kits') {
    return 'Full Source Archive (ZIP)';
  }
  if (cleanUrl.endsWith('.pdf') || category === 'E-Books') {
    return 'PDF Playbook & Templates';
  }
  if (cleanUrl.includes('notion.so') || cleanUrl.includes('notion.site') || category === 'Business Templates') {
    return 'Notion Workspace Duplicate';
  }
  if (cleanUrl.endsWith('.json')) {
    return 'JSON Schema & Data Pack';
  }
  return 'Instant Digital Download';
}

export interface ProductTechSpec {
  key: string;
  value: string;
}

export interface ProductAnatomy {
  eyebrow: string;
  heading: string;
  treeComment: string;
  fileStructure: string;
  specs: ProductTechSpec[];
}

type ProductAnatomyInput = Partial<DigitalProduct> & {
  technologies?: unknown;
  deliverables?: unknown;
  tech_stack?: unknown;
  file_structure?: unknown;
  faqs?: unknown;
};

function normalizeFilenameToken(input: string, fallback = 'BitWorks_Package'): string {
  const cleaned = input
    .trim()
    .replace(/[^a-zA-Z0-9\s_-]+/g, ' ')
    .replace(/\s+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '');
  return cleaned || fallback;
}

function extractFilenameFromUrl(fileUrl?: string | null): string | null {
  if (!isValidResourceUrl(fileUrl)) return null;
  const cleanUrl = String(fileUrl).split('?')[0].split('#')[0];
  if (cleanUrl.toLowerCase().includes('notion.so') || cleanUrl.toLowerCase().includes('notion.site')) {
    return null;
  }
  const segment = cleanUrl.split('/').filter(Boolean).pop();
  if (!segment || !segment.includes('.')) return null;
  return segment;
}

function getExtensionFromFormatOrCategory(fileUrl?: string | null, category?: string): string {
  const fileFromUrl = extractFilenameFromUrl(fileUrl);
  if (fileFromUrl) {
    const ext = fileFromUrl.split('.').pop()?.toLowerCase();
    if (ext) return ext;
  }
  if (category === 'E-Books') return 'pdf';
  if (category === 'Developer Kits') return 'zip';
  if (category === 'Business Templates') return 'notion';
  return 'zip';
}

export function parseProductTechSpecs(raw: unknown): ProductTechSpec[] {
  let candidate: unknown = raw;
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    try {
      candidate = JSON.parse(trimmed);
    } catch {
      const colonLines = trimmed
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const idx = line.indexOf(':');
          if (idx <= 0) return null;
          const key = line.slice(0, idx).trim();
          const value = line.slice(idx + 1).trim();
          return key && value ? { key, value } : null;
        })
        .filter((item): item is ProductTechSpec => Boolean(item));
      return colonLines;
    }
  }

  if (Array.isArray(candidate)) {
    return candidate
      .map((item: any) => ({
        key: String(item?.key ?? item?.label ?? item?.name ?? '').trim(),
        value: String(item?.value ?? item?.detail ?? '').trim(),
      }))
      .filter((item) => item.key && item.value);
  }

  if (candidate && typeof candidate === 'object') {
    return Object.entries(candidate as Record<string, unknown>)
      .map(([k, v]) => ({ key: String(k).trim(), value: String(v ?? '').trim() }))
      .filter((item) => item.key && item.value);
  }

  return [];
}

function buildDynamicFileStructure(product: ProductAnatomyInput): string {
  const category = product.category || 'Developer Kits';
  const deliverables = parseDeliverablesList(product.deliverables, category);
  const urlFilename = extractFilenameFromUrl(product.file_url);
  const stem = normalizeFilenameToken(product.name || product.slug || 'Digital_Package');
  const ext = getExtensionFromFormatOrCategory(product.file_url, category);
  const rootLabel =
    category === 'Business Templates'
      ? `${product.name || 'Workspace System'} (Notion Workspace)`
      : urlFilename || `${stem}.${ext}`;

  const moduleLines = deliverables.slice(0, 5).map((item, idx) => {
    const prefix = `0${idx + 1}_`;
    const token = normalizeFilenameToken(item.slice(0, 48), `Module_${idx + 1}`);
    const isLastModule = idx === Math.min(deliverables.length, 5) - 1;
    const nestedBranch = isLastModule ? '└──' : '├──';

    if (category === 'Developer Kits') {
      const codeExt = idx === deliverables.length - 1 ? 'md' : 'ts';
      return `│   ${nestedBranch} ${prefix}${token.toLowerCase()}.${codeExt}`;
    }
    if (category === 'Business Templates') {
      return `│   ${nestedBranch} ${prefix}${token}`;
    }
    const assetExt = idx === 0 ? (ext === 'notion' ? 'pdf' : ext) : 'pdf';
    return `├── ${prefix}${token}.${assetExt}`;
  });

  if (category === 'Developer Kits') {
    return [
      rootLabel,
      '├── src/',
      ...moduleLines,
      '├── .env.example',
      '└── README_QUICKSTART.md',
    ].join('\n');
  }

  if (category === 'Business Templates') {
    return [
      rootLabel,
      '├── 00_Dashboard_Overview',
      ...moduleLines,
      '└── Quick_Setup_Guide',
    ].join('\n');
  }

  return [
    rootLabel,
    ...moduleLines,
    '└── Commercial_License_&_Updates.txt',
  ].join('\n');
}

function buildDynamicSpecs(product: ProductAnatomyInput): ProductTechSpec[] {
  const category = product.category || 'Developer Kits';
  const formatLabel = resolveProductFormatLabel(category, product.file_url);
  const urlFilename = extractFilenameFromUrl(product.file_url);
  const deliverables = parseDeliverablesList(product.deliverables, category);
  const topModules = deliverables.slice(0, 2).join(' • ');

  if (category === 'Business Templates') {
    return [
      { key: 'Format', value: formatLabel },
      { key: 'Category', value: category },
      { key: 'Core Modules', value: topModules || `${deliverables.length} Connected Databases` },
      { key: 'Access & License', value: '1-Click Workspace Duplicate • Commercial Rights' },
    ];
  }

  if (category === 'E-Books') {
    return [
      { key: 'Edition Format', value: urlFilename ? `${formatLabel} (${urlFilename})` : formatLabel },
      { key: 'Category', value: category },
      { key: 'Included Assets', value: topModules || `${deliverables.length} Actionable Resources` },
      { key: 'Usage Rights', value: 'Instant Inbox Delivery • Unlimited Business & Agency Use' },
    ];
  }

  return [
    { key: 'Package Type', value: urlFilename ? `${formatLabel} (${urlFilename})` : formatLabel },
    { key: 'Category', value: category },
    { key: 'Core Modules', value: topModules || `${deliverables.length} Production Deliverables` },
    { key: 'Fulfillment', value: 'Automated Download Link • 7-Day Engineer Support' },
  ];
}

export function resolveProductAnatomy(product: ProductAnatomyInput): ProductAnatomy {
  const category = product.category || 'Developer Kits';
  const productLabel = product.name?.trim();

  let eyebrow = 'PACKAGE ANATOMY';
  let heading = 'Technical Specs & Package Contents';
  let treeComment = '// Included Package Structure';

  if (category === 'E-Books') {
    eyebrow = 'EDITION ANATOMY';
    heading = productLabel ? `Inside ${productLabel}` : 'Edition Specs & Included Modules';
    treeComment = '// Playbook Files & Included Templates';
  } else if (category === 'Business Templates') {
    eyebrow = 'SYSTEM ARCHITECTURE';
    heading = productLabel ? `${productLabel} Structure` : 'Workspace Modules & Database Specs';
    treeComment = '// Notion Workspace Architecture';
  } else if (category === 'Developer Kits') {
    eyebrow = 'PACKAGE ANATOMY';
    heading = productLabel ? `${productLabel} Architecture` : 'Technical Stack & Directory Structure';
    treeComment = '// Repository Layout & Module Tree';
  }

  const customSpecs = parseProductTechSpecs(product.tech_stack ?? product.technologies);
  const customStructure =
    typeof product.file_structure === 'string' && product.file_structure.trim()
      ? product.file_structure.trim()
      : '';

  return {
    eyebrow,
    heading,
    treeComment,
    fileStructure: customStructure || buildDynamicFileStructure(product),
    specs: customSpecs.length > 0 ? customSpecs : buildDynamicSpecs(product),
  };
}

export function resolveProductTechStack(
  raw: unknown,
  category?: string,
  product?: Partial<DigitalProduct>
): Record<string, string> {
  const anatomy = resolveProductAnatomy({
    ...(product || {}),
    category: category ?? product?.category,
    tech_stack: typeof raw === 'string' ? raw : raw ? JSON.stringify(raw) : product?.tech_stack,
  });
  return Object.fromEntries(anatomy.specs.map((item) => [item.key, item.value]));
}

export function resolveProductFileStructure(
  raw: unknown,
  category?: string,
  product?: Partial<DigitalProduct>
): string {
  const anatomy = resolveProductAnatomy({
    ...(product || {}),
    category: category ?? product?.category,
    file_structure: typeof raw === 'string' ? raw : product?.file_structure,
  });
  return anatomy.fileStructure;
}

export const GENERAL_PRODUCT_FAQS: ProductFaq[] = [
  {
    q: 'How does instant digital delivery work after payment?',
    a: 'Immediately upon Paystack payment confirmation (via M-Pesa STK Push or Visa/Mastercard), our backend verifies the transaction signature and dispatches a secure access link directly to your delivery email—typically within seconds.',
  },
  {
    q: 'What license and commercial usage rights are included?',
    a: 'Every BitWorks digital asset includes an unrestricted commercial license allowing you to deploy or apply the package across your own business and client projects without recurring seat fees. Reselling the raw asset as a standalone competing product is not permitted.',
  },
  {
    q: 'Do I receive a payment receipt and invoice record?',
    a: 'Yes. Every completed Paystack checkout triggers an automated payment receipt and unique order reference to your delivery inbox for business accounting and expense tracking.',
  },
  {
    q: 'What updates and post-purchase support are included?',
    a: 'All editions include access to future product updates and a 7-day setup support window. Email hello@bitworkske.com with your Paystack order reference whenever you need implementation assistance.',
  },
];

export function getGeneralProductFaqs(_category?: string): ProductFaq[] {
  return GENERAL_PRODUCT_FAQS;
}

export function parseProductFaqs(raw: unknown): ProductFaq[] {
  let candidate: unknown = raw;
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    try {
      candidate = JSON.parse(trimmed);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(candidate)) return [];
  return candidate
    .map((item: any) => ({
      q: String(item?.q ?? item?.question ?? '').trim(),
      a: String(item?.a ?? item?.answer ?? '').trim(),
    }))
    .filter((item) => item.q && item.a);
}

export function resolveProductSpecificFaqs(product: Partial<DigitalProduct>): ProductFaq[] {
  const raw = product.faqs;
  // Preserve explicit empty JSON array '[]' saved by CRM admins
  if (typeof raw === 'string' && raw.trim() === '[]') {
    return [];
  }

  const parsedCustom = parseProductFaqs(raw);
  if (parsedCustom.length > 0) {
    return parsedCustom;
  }

  if (product.slug && FALLBACK_PRODUCTS_MAP[product.slug]?.faqs) {
    return parseProductFaqs(FALLBACK_PRODUCTS_MAP[product.slug].faqs);
  }

  return [];
}

export function resolveAllProductFaqs(product: Partial<DigitalProduct>): ProductFaq[] {
  const specific = resolveProductSpecificFaqs(product);
  const general = getGeneralProductFaqs(product.category);
  const seen = new Set<string>();
  const combined: ProductFaq[] = [];

  for (const item of [...specific, ...general]) {
    const normalized = item.q.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (!normalized || seen.has(normalized)) continue;
    seen.add(normalized);
    combined.push(item);
  }

  return combined;
}

export function resolveProductFaqs(
  raw: unknown,
  category?: string,
  product?: Partial<DigitalProduct>
): ProductFaq[] {
  return resolveAllProductFaqs({
    ...(product || {}),
    category: category ?? product?.category,
    faqs: typeof raw === 'string' ? raw : Array.isArray(raw) ? JSON.stringify(raw) : product?.faqs,
  });
}

export function suggestProductSeoFaqs(product: Partial<DigitalProduct>): ProductFaq[] {
  const name = product.name?.trim() || 'this digital package';
  const category = product.category || 'Developer Kits';
  const formatLabel = resolveProductFormatLabel(category, product.file_url);
  const deliverables = parseDeliverablesList(product.deliverables, category);
  const deliverableSummary = deliverables.slice(0, 3).join(', ');

  return [
    {
      q: `What is specifically included inside ${name}?`,
      a: `${name} is delivered as a ${formatLabel} containing ${deliverableSummary || 'the complete digital asset bundle'} plus commercial usage rights.`,
    },
    {
      q: `Who is ${name} designed for?`,
      a:
        category === 'Developer Kits'
          ? `${name} is engineered for software developers, agencies, and product teams in Kenya and East Africa looking to ship production-ready functionality without rebuilding boilerplate infrastructure.`
          : category === 'Business Templates'
            ? `${name} is built for Kenyan SMEs, founders, finance operators, and service teams wanting a structured operational workflow they can duplicate immediately.`
            : `${name} is written for business owners, marketing leads, and digital consultants seeking step-by-step execution checklists and copy-paste templates.`,
    },
    {
      q: `Can ${name} be customized for my own business or client projects?`,
      a: `Yes. Everything inside ${name} is completely unlocked and comes with a commercial license so you can adapt workflows, branding, or configurations for both internal use and unlimited client projects.`,
    },
  ];
}

export function resolveProductHighlights(category?: string): ProductHighlight[] {
  if (category === 'E-Books') {
    return [
      { value: 'PDF', label: 'Instant Playbook', description: 'High-resolution strategy guide & templates.' },
      { value: 'Instant', label: 'Inbox Dispatch', description: 'Automated download link sent right after payment.' },
      { value: 'M-Pesa', label: 'STK & Card Pay', description: 'Seamless checkout via Safaricom M-Pesa or Visa/Mastercard.' },
      { value: 'Agency', label: 'Commercial Rights', description: 'Apply across your business or unlimited client sites.' },
    ];
  }
  if (category === 'Business Templates') {
    return [
      { value: '1-Click', label: 'Notion Clone', description: 'Duplicate directly into your private Notion account.' },
      { value: 'KES', label: 'Local Ready', description: 'Built for Kenyan ledgers, M-Pesa & KRA planning.' },
      { value: 'M-Pesa', label: 'STK & Card Pay', description: 'Fast checkout powered by verified Paystack rails.' },
      { value: 'Lifetime', label: 'Workspace Access', description: 'Zero recurring template fees once duplicated.' },
    ];
  }
  return [
    { value: '100%', label: 'Full Codebase', description: 'Uncompressed, typed production source code.' },
    { value: '< 5s', label: 'Instant Dispatch', description: 'Automated download link sent directly to your inbox.' },
    { value: 'M-Pesa', label: 'STK & Card Pay', description: 'Supports instant M-Pesa prompt & international cards.' },
    { value: '7-Day', label: 'Engineer Support', description: 'Direct setup guidance from BitWorks engineers.' },
  ];
}

