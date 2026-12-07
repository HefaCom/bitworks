// app/shop/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { runQuery } from '@/lib/cloudflare-db';
import {
  DEFAULT_PRODUCTS,
  FALLBACK_PRODUCTS_MAP,
  normalizeProductRecord,
  parseDeliverablesList,
  resolveProductGalleryImages,
  resolveAllProductFaqs,
} from '@/lib/products-catalog';
import ProductDetailClient from './ProductDetailClient';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getProduct(slug: string) {
  try {
    const res = await runQuery<any>('SELECT * FROM products WHERE slug = ?', [slug]);
    if (res.results && res.results.length > 0) {
      const dbProd = res.results[0];
      if (dbProd && dbProd.status !== 'draft') {
        const fallback = FALLBACK_PRODUCTS_MAP[slug];
        if (!fallback) return dbProd;
        const hasJsonContent = (v: unknown) =>
          typeof v === 'string' && v.trim().length > 0 && v.trim() !== '[]' && v.trim() !== '{}';
        const hasText = (v: unknown) => typeof v === 'string' && v.trim().length > 0;
        return normalizeProductRecord({
          ...fallback,
          ...dbProd,
          images: hasJsonContent(dbProd.images) ? dbProd.images : fallback.images,
          deliverables: hasJsonContent(dbProd.deliverables)
            ? dbProd.deliverables
            : fallback.deliverables,
          tech_stack: hasJsonContent(dbProd.tech_stack)
            ? dbProd.tech_stack
            : fallback.tech_stack,
          file_structure: hasText(dbProd.file_structure)
            ? dbProd.file_structure
            : fallback.file_structure,
          faqs: hasJsonContent(dbProd.faqs) ? dbProd.faqs : fallback.faqs,
        });
      }
      return null;
    }
  } catch (err) {
    console.error('Failed to query product from database:', err);
  }
  const fallbackOnly = FALLBACK_PRODUCTS_MAP[slug];
  return fallbackOnly ? normalizeProductRecord(fallbackOnly) : null;
}

async function getRelatedProducts(currentSlug: string) {
  let pool: any[] = [];
  try {
    const res = await runQuery<any>('SELECT * FROM products ORDER BY id DESC');
    if (res.results && res.results.length > 0) {
      pool = res.results.filter((p: any) => p.status !== 'draft' && p.slug !== currentSlug);
    }
  } catch {
    // Fallback below
  }

  if (pool.length === 0) {
    pool = DEFAULT_PRODUCTS.filter((p) => p.slug !== currentSlug);
  }

  return pool.slice(0, 3).map(normalizeProductRecord);
}

export async function generateStaticParams() {
  const slugSet = new Set<string>(DEFAULT_PRODUCTS.map((p) => p.slug));
  try {
    const res = await runQuery<{ slug: string; status?: string }>(
      'SELECT slug, status FROM products'
    );
    if (res.results) {
      res.results.forEach((r) => {
        if (r.slug && r.status !== 'draft') slugSet.add(r.slug);
      });
    }
  } catch {
    // Use catalog fallback slugs
  }

  return Array.from(slugSet).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = slug ? await getProduct(slug) : null;

  if (!product) {
    return {
      title: 'Product Not Found | BitWorks Digital Shop',
      description: 'The requested digital engineering resource could not be found.',
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `https://www.bitworkske.com/shop/${product.slug}`;
  const imagesList = resolveProductGalleryImages(product);
  const rawOg = imagesList[0] || '/images/og/og-default.jpg';
  const ogImage = rawOg.startsWith('http') ? rawOg : `https://www.bitworkske.com${rawOg}`;
  const formattedKes = Number(product.price || 0).toLocaleString();
  const title = product.meta_title || `${product.name} (KSh ${formattedKes}) | BitWorks Shop`;
  const description =
    product.meta_description || product.short_description || product.description;

  return {
    title,
    description,
    keywords: [
      product.name,
      product.category || 'Digital Product',
      'BitWorks Shop Kenya',
      'M-Pesa Integration Kenya',
      'KRA eTIMS & Tax Ledger',
      'Kenyan Software Boilerplates',
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'website',
      locale: 'en_KE',
      siteName: 'BitWorks',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = slug ? await getProduct(slug) : null;

  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(product.slug);
  const canonicalUrl = `https://www.bitworkske.com/shop/${product.slug}`;
  const productImages = resolveProductGalleryImages(product);
  const schemaImages = productImages.map((img) =>
    img.startsWith('http') ? img : `https://www.bitworkske.com${img}`
  );
  const faqs = resolveAllProductFaqs(product);
  const deliverables = parseDeliverablesList(product.deliverables || product.features, product.category);

  const combinedSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: product.name,
        description: product.short_description || product.description,
        image: schemaImages,
        sku: product.slug,
        category: product.category || 'Digital Software Asset',
        brand: {
          '@type': 'Brand',
          name: 'BitWorks',
        },
        additionalProperty: deliverables.slice(0, 5).map((item) => ({
          '@type': 'PropertyValue',
          name: 'Included Deliverable',
          value: item,
        })),
        offers: {
          '@type': 'Offer',
          url: canonicalUrl,
          priceCurrency: 'KES',
          price: Number(product.price || 0),
          availability: 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/NewCondition',
          seller: {
            '@type': 'Organization',
            name: 'BitWorks',
            url: 'https://www.bitworkske.com',
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
          { '@type': 'ListItem', position: 2, name: 'Digital Shop', item: 'https://www.bitworkske.com/shop' },
          { '@type': 'ListItem', position: 3, name: product.name, item: canonicalUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] font-sans text-[#071124]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(combinedSchema) }}
      />
      <Navigation />
      <ProductDetailClient product={product} initialRelatedProducts={relatedProducts} />
      <Footer />
    </div>
  );
}
