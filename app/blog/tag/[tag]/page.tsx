import { blogPosts } from '../../data';
import TagClient from './TagClient';
import { Metadata } from 'next';

interface TagPageProps {
  params: Promise<{
    tag: string;
  }>;
}

export async function generateStaticParams() {
  const rawTags = Array.from(new Set(blogPosts.flatMap((post) => post.tags || [])));
  const set = new Set<string>();

  rawTags.forEach((t) => {
    if (!t) return;
    set.add(t);
    set.add(t.toLowerCase());
    const slugified = t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    if (slugified) set.add(slugified);
  });

  return Array.from(set).map((tag) => ({
    tag,
  }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const prettyName = decodedTag
    .split(/[-_ ]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return {
    title: `${prettyName} Articles & Guides | BitWorks`,
    description: `Explore practical business technology guides, software architecture insights, and tutorials tagged with ${prettyName} from BitWorks.`,
    alternates: {
      canonical: `https://www.bitworkske.com/blog/tag/${encodeURIComponent(tag.toLowerCase())}`,
    },
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const normalizedTarget = decodedTag.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const filteredPosts = blogPosts.filter((post) =>
    (post.tags || []).some((t) => {
      const norm = t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      return norm === normalizedTarget || t.toLowerCase() === decodedTag.toLowerCase();
    })
  );

  return <TagClient tag={tag} posts={filteredPosts} />;
}
