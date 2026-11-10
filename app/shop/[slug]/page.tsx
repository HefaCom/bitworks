// app/shop/[slug]/page.tsx
import { runQuery } from '@/lib/cloudflare-db';
import { FALLBACK_PRODUCTS_MAP } from '@/lib/products-catalog';
import ProductDetailClient from './ProductDetailClient';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import { Metadata } from 'next';

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }> | any;
}

async function getProduct(slug: string) {
  try {
    const res = await runQuery('SELECT * FROM products WHERE slug = ?', [slug]);
    if (res.results && res.results.length > 0) {
      const prod = res.results[0] as any;
      if (prod && prod.status !== 'draft') {
        return prod;
      }
    }
  } catch (err) {
    console.error('Failed to query product from database:', err);
  }
  return FALLBACK_PRODUCTS_MAP[slug] || null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  if (!slug) {
    return {
      title: 'Digital Product Hub | BitWorks',
    };
  }

  const product = await getProduct(slug);
  if (product) {
    let imagesList: string[] = [];
    try {
      imagesList = typeof product.images === 'string' ? JSON.parse(product.images) : (product.images || []);
    } catch {
      imagesList = [];
    }
    const ogImage = imagesList[0] || 'https://placehold.co/1200x630.png';

    return {
      title: product.meta_title || `${product.name} | BitWorks Shop`,
      description: product.meta_description || product.short_description || product.description,
      openGraph: {
        title: product.meta_title || product.name,
        description: product.meta_description || product.short_description,
        images: [{ url: ogImage }],
        type: 'website'
      },
      twitter: {
        card: 'summary_large_image',
        title: product.meta_title || product.name,
        description: product.meta_description || product.short_description,
        images: [ogImage],
      }
    };
  }

  return {
    title: 'Digital Product Hub | BitWorks',
    description: 'Purchase premium developer boilerplates, tools, and books.'
  };
}

export default async function ProductPage({ params }: PageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  
  const product = slug ? await getProduct(slug) : null;

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navigation />
      <ProductDetailClient product={product} />
      <Footer />
    </div>
  );
}
