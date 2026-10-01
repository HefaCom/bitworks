import { Metadata } from 'next';
import BlogClient from './BlogClient';
import { blogPosts, BlogPost } from './data';
import { runQuery } from '@/lib/cloudflare-db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Engineering Blog & Architectural Guides | BitWorks',
  description:
    'Deep dives on custom web development, M-Pesa fintech integrations, cloud infrastructure, and search optimization—written directly by practicing software architects in Nairobi.',
  alternates: {
    canonical: 'https://www.bitworkske.com/blog',
  },
  openGraph: {
    title: 'Engineering Blog & Architectural Guides | BitWorks',
    description:
      'Deep dives on custom software development, fintech architectures, and cloud engineering from BitWorks software architects.',
    url: 'https://www.bitworkske.com/blog',
    type: 'website',
    images: [
      {
        url: 'https://www.bitworkske.com/images/og/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'BitWorks Engineering Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engineering Blog & Architectural Guides | BitWorks',
    description:
      'Deep dives on custom software development, fintech architectures, and cloud engineering.',
    images: ['https://www.bitworkske.com/images/og/og-default.jpg'],
  },
};

export default async function BlogPage() {
  let dbPosts: BlogPost[] = [];
  try {
    const res = await runQuery<any>('SELECT * FROM posts WHERE status = ? ORDER BY id DESC', ['published']);
    if (res.success && res.results && res.results.length > 0) {
      dbPosts = res.results.map((p: any) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt || '',
        content: p.content || '',
        author: {
          name: p.author_name || 'Hezron Okoko',
          role: 'Principal Systems Architect',
          bio: 'Lead Systems Architect & Principal Consultant at BitWorks, specializing in distributed systems, fintech payment rails, and enterprise cloud architecture.',
          avatar: '/images/team/hezron-okoko.svg',
          social: {
            twitter: 'https://x.com/hezronokoko',
            linkedin: 'https://linkedin.com/in/hezronokoko',
            github: 'https://github.com/hezronokoko',
          },
        },
        date: p.date && p.date.trim() ? p.date : new Date(p.created_at || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        readTime: (() => {
          if (p.read_time && p.read_time.trim() && p.read_time !== '5 min read') {
            return p.read_time;
          }
          const wordCount = (p.content || '').replace(/<[^>]*>/g, ' ').replace(/[#*`_\[\]]/g, ' ').trim().split(/\s+/).filter(Boolean).length;
          const mins = Math.max(1, Math.ceil(wordCount / 200));
          return `${mins} min read`;
        })(),
        views: typeof p.views === 'number' ? p.views : (p.views ? Number(p.views) : 0),
        category: p.category || 'Engineering',
        categoryImage: p.category_image || p.image || '/images/blog_hero/development.png',
        tags: typeof p.tags === 'string' ? p.tags.split(',').map((t: string) => t.trim()).filter(Boolean) : (p.tags || []),
        image: p.image || 'https://placehold.co/800x450.png',
        accentColors: { top: '#0047AB', bottom: '#00C896' },
        featured: Boolean(p.featured),
        seo: {
          title: p.meta_title || p.title,
          description: p.meta_description || p.excerpt || '',
          keywords: typeof p.tags === 'string' ? p.tags.split(',') : (p.tags || []),
        },
        relatedPosts: [],
      }));
    }
  } catch (err) {
    console.error('Failed to query blog posts from DB:', err);
  }

  const postsToRender = dbPosts.length > 0 ? dbPosts : blogPosts;

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'BitWorks Engineering Blog',
    description:
      'Architectural guides on custom web systems, fintech payment pipelines, and digital engineering.',
    url: 'https://www.bitworkske.com/blog',
    publisher: {
      '@type': 'Organization',
      name: 'BitWorks Software Limited',
      url: 'https://www.bitworkske.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.bitworkske.com/logo.png',
      },
    },
    blogPost: postsToRender.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      url: `https://www.bitworkske.com/blog/${post.slug}`,
      datePublished: post.date,
      author: {
        '@type': 'Person',
        name: post.author.name,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.bitworkske.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Engineering Blog',
        item: 'https://www.bitworkske.com/blog',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogClient initialPosts={postsToRender} />
    </div>
  );
}
