// app/shop/[slug]/page.tsx
import { runQuery } from '@/lib/cloudflare-db';
import ProductDetailClient from './ProductDetailClient';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import { Metadata } from 'next';

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }> | any;
}

const fallbackProducts: Record<string, any> = {
  'mpesa-boilerplate': {
    id: 1,
    name: 'M-Pesa API Integration Boilerplate',
    slug: 'mpesa-boilerplate',
    price: 6400,
    description: 'Clean, production-ready Next.js & React Native code to trigger STK Push payments, verify signatures, and receive webhooks with queue decoupling.',
    short_description: 'Clean, production-ready Next.js & React Native STK Push billing code.',
    category: 'Developer Kits',
    images: JSON.stringify(['https://images.unsplash.com/photo-1563013544-824ae1d704d3?w=800&auto=format&fit=crop&q=80']),
    status: 'published'
  },
  'sme-notion-os': {
    id: 2,
    name: 'Kenyan SME Growth OS (Notion Template)',
    slug: 'sme-notion-os',
    price: 2500,
    description: 'All-in-one Notion workspace tailored for local businesses, featuring Sales Ledger, KRA Tax Estimator, Invoicing, and Cashflow planner.',
    short_description: 'All-in-one Notion workspace with Cashflow and KRA Tax Ledger.',
    category: 'Business Templates',
    images: JSON.stringify(['https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=800&auto=format&fit=crop&q=80']),
    status: 'published'
  },
  'local-seo-blueprint': {
    id: 3,
    name: 'Local SEO & Google Business Profile Blueprint',
    slug: 'local-seo-blueprint',
    price: 1200,
    description: 'Step-by-step PDF playbook showing how to optimize your Nairobi/Kenyan local business for Google Map packs and ranking.',
    short_description: 'PDF playbook showing how to optimize Google local search results.',
    category: 'E-Books',
    images: JSON.stringify(['https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&auto=format&fit=crop&q=80']),
    status: 'published'
  }
};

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
  return fallbackProducts[slug] || null;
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
