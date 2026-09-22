import { Metadata } from 'next';
import BlogClient from './BlogClient';
import { blogPosts } from './data';

export const metadata: Metadata = {
  title: 'Engineering Blog & Architectural Guides | BitWorks',
  description:
    'Deep dives on custom web development, M-Pesa fintech integrations, cloud infrastructure, and search optimization—written directly by practicing software architects in Nairobi.',
  alternates: {
    canonical: 'https://bitworks.com/blog',
  },
  openGraph: {
    title: 'Engineering Blog & Architectural Guides | BitWorks',
    description:
      'Deep dives on custom software development, fintech architectures, and cloud engineering from BitWorks software architects.',
    url: 'https://bitworks.com/blog',
    type: 'website',
    images: [
      {
        url: 'https://bitworks.com/images/og-image.png',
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
    images: ['https://bitworks.com/images/og-image.png'],
  },
};

export default function BlogPage() {
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'BitWorks Engineering Blog',
    description:
      'Architectural guides on custom web systems, fintech payment pipelines, and digital engineering.',
    url: 'https://bitworks.com/blog',
    publisher: {
      '@type': 'Organization',
      name: 'BitWorks',
      url: 'https://bitworks.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://bitworks.com/logo.png',
      },
    },
    blogPost: blogPosts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      url: `https://bitworks.com/blog/${post.slug}`,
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
        item: 'https://bitworks.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://bitworks.com/blog',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogClient initialPosts={blogPosts} />
    </>
  );
}
