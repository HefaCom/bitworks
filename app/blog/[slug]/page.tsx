// app/blog/[slug]/page.tsx
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import BlogPostClient from './BlogPostClient';
import { notFound } from 'next/navigation';
import { runQuery } from '@/lib/cloudflare-db';
import { blogPosts } from '../data';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  
  let post: any = null;
  let relatedPosts: any[] = [];

  // 1. Query Cloudflare D1 database first for real-time live content
  try {
    const [postRes, allPublishedRes] = await Promise.all([
      runQuery<any>('SELECT * FROM posts WHERE slug = ?', [slug]),
      runQuery<any>('SELECT * FROM posts WHERE status = ? ORDER BY id DESC', ['published'])
    ]);

    if (postRes.success && postRes.results && postRes.results.length > 0) {
      post = postRes.results[0];
    }
    if (allPublishedRes.success && allPublishedRes.results && allPublishedRes.results.length > 0) {
      relatedPosts = allPublishedRes.results
        .filter((p: any) => p.slug !== slug && p.slug !== 'testing-blog' && (p.content || '').length > 100)
        .slice(0, 3);
    }
  } catch (err) {
    console.error('Failed to parallel load from D1:', err);
  }

  // 2. Fallback to local static blog data if not found in DB
  if (!post) {
    post = blogPosts.find((p) => p.slug === slug);
  }

  if (!post) {
    notFound();
  }

  const normalizeDate = (p: any) => {
    if (p.date && p.date.trim() !== '') return p.date;
    if (p.created_at) {
      const parsed = new Date(p.created_at);
      if (!isNaN(parsed.getTime())) {
        return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      }
    }
    return 'September 27, 2026';
  };

  const computeReadTime = (p: any) => {
    if (p.readTime && p.readTime.trim() !== '' && p.readTime !== '5 min read') return p.readTime;
    if (p.read_time && p.read_time.trim() !== '' && p.read_time !== '5 min read') return p.read_time;
    const text = (p.content || '').replace(/<[^>]*>/g, ' ').trim();
    const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
    const mins = Math.max(1, Math.ceil(words / 220));
    return `${mins} min read`;
  };

  post = {
    ...post,
    date: normalizeDate(post),
    readTime: computeReadTime(post),
  };

  // Determine related articles cleanly and exclude current post
  relatedPosts = relatedPosts.filter((p: any) => p.slug !== slug);
  if (relatedPosts.length === 0) {
    const relatedIds = post.relatedPosts || [];
    relatedPosts = blogPosts
      .filter((p) => (relatedIds.includes(p.id) || p.category === post.category) && p.slug !== post.slug)
      .slice(0, 3);
    if (relatedPosts.length < 3) {
      const existingSlugs = new Set([post.slug, ...relatedPosts.map((p: any) => p.slug)]);
      const extras = blogPosts.filter((p) => !existingSlugs.has(p.slug)).slice(0, 3 - relatedPosts.length);
      relatedPosts = [...relatedPosts, ...extras];
    }
  }

  relatedPosts = relatedPosts.map((rp: any) => ({
    ...rp,
    date: normalizeDate(rp),
    readTime: computeReadTime(rp),
  }));

  const isTechArticle = post.category === 'Engineering' || post.category === 'Cloud Architecture' || (Array.isArray(post.tags) && post.tags.includes('Engineering'));

  const isoDate = (() => {
    try {
      const d = new Date(post.date || post.created_at || '2026-03-01');
      return isNaN(d.getTime()) ? '2026-03-01' : d.toISOString().split('T')[0];
    } catch {
      return '2026-03-01';
    }
  })();

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": isTechArticle ? "TechArticle" : "BlogPosting",
    "headline": post.title,
    "description": post.excerpt || post.meta_description,
    "image": post.image ? [post.image] : ["https://www.bitworkske.com/logo.png"],
    "author": {
      "@type": "Person",
      "name": post.author?.name || post.author_name || "Hezron Okoko",
      "jobTitle": post.author?.role || "Lead Systems Architect & Principal Consultant",
      "url": "https://www.bitworkske.com/about"
    },
    "publisher": {
      "@type": "Organization",
      "name": "BitWorks Software Limited",
      "url": "https://www.bitworkske.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.bitworkske.com/logo.png"
      }
    },
    "datePublished": isoDate,
    "dateModified": isoDate,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.bitworkske.com/blog/${post.slug}`
    },
    "keywords": Array.isArray(post.tags) ? post.tags.join(', ') : post.tags || ""
  };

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
        "name": "Engineering Blog",
        "item": "https://www.bitworkske.com/blog"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `https://www.bitworkske.com/blog/${post.slug}`
      }
    ]
  };

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbMarkup) }}
      />
      <Navigation />
      <BlogPostClient post={post} relatedPosts={relatedPosts} />
      <Footer />
    </div>
  );
}

// Generate rich SEO metadata dynamically
export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  
  let post: any = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    try {
      const res = await runQuery<any>('SELECT * FROM posts WHERE slug = ?', [slug]);
      if (res.success && res.results && res.results.length > 0) {
        post = res.results[0];
      }
    } catch (e) {}
  }

  if (!post) {
    return {
      title: 'Blog Post Not Found | BitWorks Engineering',
      description: 'The requested engineering article could not be found.',
    };
  }

  const title = post.meta_title || post.title || post.seo?.title || 'BitWorks Engineering Blog';
  const description = post.meta_description || post.excerpt || post.seo?.description || '';
  const canonicalUrl = `https://www.bitworkske.com/blog/${post.slug}`;
  const authorName = post.author?.name || post.author_name || 'Hezron Okoko';

  return {
    title: `${title} | BitWorks Engineering`,
    description,
    authors: [{ name: authorName }],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'article',
      locale: 'en_KE',
      siteName: 'BitWorks Engineering',
      publishedTime: post.date || post.created_at,
      authors: [authorName],
      tags: Array.isArray(post.tags) ? post.tags : (post.tags ? post.tags.split(',').map((t: string) => t.trim()) : []),
      images: [
        {
          url: post.image || 'https://placehold.co/1200x630.png',
          width: 1200,
          height: 630,
          alt: title,
        }
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [post.image || 'https://placehold.co/1200x630.png'],
      creator: '@hezronokoko',
    },
  };
}
