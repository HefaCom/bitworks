// app/blog/[slug]/page.tsx
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import BlogPostClient from './BlogPostClient';
import { notFound } from 'next/navigation';
import { runQuery } from '@/lib/cloudflare-db';
import { blogPosts } from '../data';
import { buildArticleSchema, resolveBlogOgImage } from '@/lib/blog-seo';
import { extractFaqs } from '@/lib/markdown';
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
      runQuery<any>('SELECT * FROM posts WHERE status = ? ORDER BY id DESC', ['published']),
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
    if (p.publish_date) {
      const parsed = new Date(p.publish_date);
      if (!isNaN(parsed.getTime())) {
        return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      }
    }
    if (p.created_at) {
      const parsed = new Date(p.created_at);
      if (!isNaN(parsed.getTime())) {
        return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      }
    }
    return 'Dec 1, 2026';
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

  const canonicalUrl = post.canonical_url || post.canonicalUrl || `https://www.bitworkske.com/blog/${post.slug}`;
  const ogImageUrl = resolveBlogOgImage(post.category, post.image || post.featured_image_filename);
  const faqs = extractFaqs(post.content || '');

  // Generate complete Schema.org structured data graph (Article + BreadcrumbList + FAQPage)
  const fullSchemaMarkup = buildArticleSchema({
    post,
    canonicalUrl,
    imageUrl: ogImageUrl,
    faqs,
  });

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(fullSchemaMarkup) }}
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
      title: 'Article Not Found | BitWorks Blog',
      description: 'The requested guide or article could not be found.',
    };
  }

  const rawTitle = post.meta_title || post.metaTitle || post.seo_title || post.seoTitle || post.title || 'BitWorks Blog';
  const cleanTitle = rawTitle.includes('BitWorks') ? rawTitle : `${rawTitle} | BitWorks`;

  const description =
    post.meta_description || post.metaDescription || post.excerpt || post.seo?.description || '';

  const canonicalUrl = post.canonical_url || post.canonicalUrl || `https://www.bitworkske.com/blog/${post.slug}`;
  const authorName = post.author?.name || post.author_name || 'Hezron Okoko';
  const ogImageUrl = resolveBlogOgImage(post.category, post.image || post.featured_image_filename);

  const ogTitle = post.open_graph_title || post.openGraphTitle || cleanTitle;
  const ogDescription = post.open_graph_description || post.openGraphDescription || description;

  const rawTags = post.tags;
  const tagsList: string[] = Array.isArray(rawTags)
    ? rawTags
    : typeof rawTags === 'string'
    ? rawTags.split(',').map((t: string) => t.trim()).filter(Boolean)
    : [];

  const publishDate = post.publishDate || post.publish_date || post.date || post.created_at;
  const modifiedDate = post.dateModified || post.date_modified || publishDate;

  return {
    title: cleanTitle,
    description,
    authors: [{ name: authorName }],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      type: 'article',
      locale: 'en_KE',
      siteName: 'BitWorks',
      publishedTime: publishDate,
      modifiedTime: modifiedDate,
      authors: [authorName],
      tags: tagsList,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: post.featured_image_alt || post.featuredImageAlt || cleanTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      images: [ogImageUrl],
      creator: '@_hezron__',
    },
  };
}
