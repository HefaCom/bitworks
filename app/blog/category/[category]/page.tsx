import { blogPosts } from '../../data';
import CategoryClient from './CategoryClient';
import { Metadata } from 'next';

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  const rawCategories = Array.from(new Set(blogPosts.map((post) => post.category)));
  const set = new Set<string>();

  rawCategories.forEach((cat) => {
    set.add(cat);
    set.add(cat.toLowerCase());
    const slugified = cat.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    set.add(slugified);
  });

  return Array.from(set).map((category) => ({
    category,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const decodedCategory = decodeURIComponent(category);
  const slugified = decodedCategory
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const prettyName = decodedCategory
    .split(/[-_ ]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return {
    title: `${prettyName} Articles & Guides | BitWorks`,
    description: `Explore practical business technology guides, development pricing, and implementation architectures for ${prettyName} from BitWorks.`,
    alternates: {
      canonical: `https://www.bitworkske.com/blog/category/${slugified}`,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const decodedCategory = decodeURIComponent(category);
  const normalizedTarget = decodedCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  // Filter posts that match the category (case-insensitive or slugified match)
  const filteredPosts = blogPosts.filter((post) => {
    const catNorm = post.category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return catNorm === normalizedTarget || post.category.toLowerCase() === decodedCategory.toLowerCase();
  });

  return <CategoryClient category={category} posts={filteredPosts} />;
}
