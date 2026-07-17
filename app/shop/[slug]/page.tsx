// app/shop/[slug]/page.tsx
import { fetchFromApi } from '@/lib/api-client';
import ProductDetailClient from './ProductDetailClient';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }> | any;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  if (!slug) {
    return {
      title: 'Digital Product Hub | BitWorks',
    };
  }

  try {
    const res = await fetchFromApi<any>(`/api/products?slug=${slug}`);
    if (res.success && res.data) {
      const product = res.data;
      const imagesList = product.images ? JSON.parse(product.images) : [];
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
  } catch (e) {
    console.error('Failed to generate metadata:', e);
  }
  return {
    title: 'Digital Product Hub | BitWorks',
    description: 'Purchase premium developer boilerplates, tools, and books.'
  };
}

export default async function ProductPage({ params }: PageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  
  let product = null;
  if (slug) {
    const res = await fetchFromApi<any>(`/api/products?slug=${slug}`);
    if (res.success && res.data) {
      product = res.data;
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900 mt-20">
      <Navigation />
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
        <ProductDetailClient product={product} />
      </main>
      <Footer />
    </div>
  );
}
