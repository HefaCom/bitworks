import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { runQuery } from '@/lib/cloudflare-db';
import {
  DEFAULT_PRODUCTS,
  GENERAL_PRODUCT_FAQS,
  normalizeProductRecord,
  resolveProductGalleryImages,
} from '@/lib/products-catalog';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import FaqAccordion, { type FaqEntry } from '@/app/components/studio/FaqAccordion';
import ShopClient from './ShopClient';

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  path: '/shop',
  title: 'M-Pesa Boilerplates, SME Notion Systems & Playbooks Kenya | BitWorks Shop',
  description:
    'Download production Next.js M-Pesa Daraja 3.0 boilerplates, Kenyan SME Notion finance & KRA tax workspaces, and local SEO playbooks with instant M-Pesa STK checkout.',
});

const SHOP_FAQS: FaqEntry[] = [
  ...GENERAL_PRODUCT_FAQS.map((f) => ({ q: f.q, a: f.a })),
  {
    q: 'Can BitWorks customize or integrate a purchased kit directly into our existing system?',
    a: 'Yes. If you want our engineering team to deploy and configure M-Pesa Daraja, KRA eTIMS, or custom Next.js workflows directly inside your infrastructure, book our 14-day implementation sprint or request a scoped quote.',
  },
];

async function getPublishedProducts() {
  let rawList: any[] = [];
  try {
    const res = await runQuery<any>('SELECT * FROM products ORDER BY id DESC');
    if (res.results && res.results.length > 0) {
      rawList = res.results.filter((p: any) => p.status !== 'draft');
    }
  } catch {
    // Fallback to catalog defaults below
  }

  if (rawList.length === 0) {
    rawList = DEFAULT_PRODUCTS.filter((p) => p.status !== 'draft');
  }

  return rawList.map((item) => normalizeProductRecord(item));
}

export default async function ShopPage() {
  const products = await getPublishedProducts();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'BitWorks Digital Shop — Engineering Boilerplates, Notion Systems & Playbooks',
        url: 'https://www.bitworkske.com/shop',
        description:
          'Curated M-Pesa Daraja boilerplates, Kenyan SME Notion financial systems, and local SEO playbooks built by BitWorks engineers in Nairobi.',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: products.length,
          itemListElement: products.map((p, idx) => {
            const imgs = resolveProductGalleryImages(p);
            const cover = imgs[0].startsWith('http')
              ? imgs[0]
              : `https://www.bitworkske.com${imgs[0]}`;
            return {
              '@type': 'ListItem',
              position: idx + 1,
              item: {
                '@type': 'Product',
                name: p.name,
                url: `https://www.bitworkske.com/shop/${p.slug}`,
                image: cover,
                description: p.short_description || p.description,
                offers: {
                  '@type': 'Offer',
                  priceCurrency: 'KES',
                  price: Number(p.price || 0),
                  availability: 'https://schema.org/InStock',
                },
              },
            };
          }),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
          { '@type': 'ListItem', position: 2, name: 'Digital Shop', item: 'https://www.bitworkske.com/shop' },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: SHOP_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <ShopClient initialProducts={products} />
      <FaqAccordion faqs={SHOP_FAQS} />
      <Footer />
    </div>
  );
}
