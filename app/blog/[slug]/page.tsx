// app/blog/[slug]/page.tsx
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import BlogPostClient from './BlogPostClient';
import { notFound } from 'next/navigation';
import { runQuery } from '@/lib/cloudflare-db';

import { blogPosts } from '../data';

export const dynamic = 'force-dynamic';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  
  let post: any = null;
  let relatedPosts: any[] = [];

  try {
    const [postRes, relatedRes] = await Promise.all([
      runQuery<any>('SELECT * FROM posts WHERE slug = ?', [slug]),
      runQuery<any>('SELECT * FROM posts WHERE slug != ? AND status = ? LIMIT 3', [slug, 'published'])
    ]);

    if (postRes.success && postRes.results && postRes.results.length > 0) {
      post = postRes.results[0];
    }
    if (relatedRes.success && relatedRes.results && relatedRes.results.length > 0) {
      relatedPosts = relatedRes.results;
    }
  } catch (err) {
    console.error('Failed to parallel load from D1:', err);
  }

  // Fallback to static mock post if not found in database
  if (!post) {
    post = blogPosts.find(p => p.slug === slug);
  }

  if (!post) {
    notFound();
  }

  if (relatedPosts.length === 0) {
    const relatedIds = post.relatedPosts || [];
    relatedPosts = blogPosts.filter(p => relatedIds.includes(p.id));
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <BlogPostClient post={post} relatedPosts={relatedPosts} />
      <Footer />
    </div>
  );
}

// Generate metadata for SEO dynamically
export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  
  let post: any = null;
  try {
    const res = await runQuery<any>('SELECT * FROM posts WHERE slug = ?', [slug]);
    if (res.success && res.results && res.results.length > 0) {
      post = res.results[0];
    }
  } catch (e) {}

  if (!post) {
    post = blogPosts.find(p => p.slug === slug);
  }

  if (!post) {
    return {
      title: 'Blog Post Not Found | BitWorks',
      description: 'The requested blog post could not be found.',
    };
  }

  const title = post.meta_title || post.title || post.seo?.title || 'BitWorks Blog';
  const description = post.meta_description || post.excerpt || post.seo?.description || '';
  const keywords = post.tags || (post.seo?.keywords ? post.seo.keywords.join(', ') : '');

  return {
    title: `${title} | BitWorks`,
    description,
    keywords,
    authors: [{ name: post.author_name || post.author?.name || 'Admin' }],
    openGraph: {
      title,
      description,
      type: 'article',
      locale: 'en_KE',
      siteName: 'BitWorks',
      publishedTime: post.created_at || post.date,
      authors: [post.author_name || post.author?.name || 'Admin'],
      tags: post.tags ? post.tags.split(',').map((t: string) => t.trim()) : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    alternates: {
      canonical: `https://www.bitworkske.com/blog/${post.slug}`,
    },
  };
}
