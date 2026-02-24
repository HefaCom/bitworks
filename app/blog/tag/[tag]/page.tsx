import { blogPosts } from '../../data';
import TagClient from './TagClient';
import { Metadata } from 'next';

interface TagPageProps {
    params: Promise<{
        tag: string;
    }>;
}

export async function generateStaticParams() {
    // Extract all unique tags
    const tags = Array.from(new Set(blogPosts.flatMap((post) => post.tags)));

    return tags.map((tag) => ({
        tag: tag.toLowerCase(),
    }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
    const { tag } = await params;
    const decodedTag = decodeURIComponent(tag);

    return {
        title: `${decodedTag} Articles | BitWorks Blog`,
        description: `Read all the latest articles and insights tagged with ${decodedTag} from the BitWorks team.`,
    };
}

export default async function TagPage({ params }: TagPageProps) {
    const { tag } = await params;
    const decodedTag = decodeURIComponent(tag);

    // Filter posts that include the tag (case-insensitive)
    const filteredPosts = blogPosts.filter(
        (post) => post.tags.some(t => t.toLowerCase() === decodedTag.toLowerCase())
    );

    return <TagClient tag={tag} posts={filteredPosts} />;
}
