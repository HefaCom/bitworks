import { blogPosts } from '../../data';
import CategoryClient from './CategoryClient';
import { Metadata } from 'next';

interface CategoryPageProps {
    params: Promise<{
        category: string;
    }>;
}

export async function generateStaticParams() {
    // Extract all unique categories
    const categories = Array.from(new Set(blogPosts.map((post) => post.category)));

    return categories.map((category) => ({
        category: category,
    }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const { category } = await params;
    const decodedCategory = decodeURIComponent(category);

    return {
        title: `${decodedCategory} Articles | BitWorks Blog`,
        description: `Read all the latest articles and insights about ${decodedCategory} from the BitWorks team.`,
    };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
    const { category } = await params;
    const decodedCategory = decodeURIComponent(category);

    // Filter posts that match the category (case-insensitive)
    const filteredPosts = blogPosts.filter(
        (post) => post.category.toLowerCase() === decodedCategory.toLowerCase()
    );

    return <CategoryClient category={category} posts={filteredPosts} />;
}
