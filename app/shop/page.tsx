// app/shop/page.tsx
import { Metadata } from 'next';
import ShopClient from './ShopClient';
import { runQuery } from '@/lib/cloudflare-db';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Digital Product Hub & Boilerplates | BitWorks Shop',
    description: 'Purchase premium developer boilerplates, Notion templates, and digital assets optimized for scale, telemetry, and conversion.',
    openGraph: {
      title: 'Digital Product Hub & Boilerplates | BitWorks Shop',
      description: 'Purchase premium developer boilerplates, Notion templates, and digital assets optimized for scale, telemetry, and conversion.',
      url: 'https://www.bitworkske.com/shop',
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Digital Product Hub & Boilerplates | BitWorks Shop',
      description: 'Purchase premium developer boilerplates, Notion templates, and digital assets.',
    },
    alternates: {
      canonical: 'https://www.bitworkske.com/shop'
    }
  };
}

export default async function ShopPage() {
  let initialProducts: any[] = [];
  
  try {
    const res = await runQuery<any>("SELECT * FROM products WHERE status != 'draft' ORDER BY created_at DESC");
    if (res.success && res.results) {
      initialProducts = res.results;
    }
  } catch (err) {
    console.error('Failed to load products from D1 on server render:', err);
  }

  // Schema LD+JSON markup for ItemList
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "BitWorks Digital Product Hub",
    "description": "Premium developer boilerplates, tools, and business templates curated by BitWorks engineering leads.",
    "url": "https://www.bitworkske.com/shop",
    "numberOfItems": initialProducts.length,
    "itemListElement": initialProducts.map((p, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "url": `https://www.bitworkske.com/shop/${p.slug}`,
      "name": p.name
    }))
  };

  // Schema BreadcrumbList
  const breadcrumbMarkup = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.bitworkske.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Shop",
        "item": "https://www.bitworkske.com/shop"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbMarkup) }}
      />
      <ShopClient initialProducts={initialProducts} />
    </>
  );
}
