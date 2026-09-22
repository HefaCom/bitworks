import { Metadata } from 'next';
import { projects } from '../../data/projects';
import ProjectDetailClient from './ProjectDetailClient';

interface Props {
    params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
    return projects.map((p) => ({
        id: p.id,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const project = projects.find((p) => p.id === id);

    if (!project) {
        return {
            title: 'Project Not Found | BitWorks Portfolio',
            description: 'The requested engineering case study could not be found.',
        };
    }

    const canonicalUrl = `https://bitworks.com/portfolio/${project.id}`;

    return {
        title: `${project.title} | BitWorks Case Study & Portfolio`,
        description: project.longDescription || project.description,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: `${project.title} | BitWorks Case Study`,
            description: project.description,
            url: canonicalUrl,
            type: 'article',
            images: [
                {
                    url: project.images[0],
                    width: 1200,
                    height: 630,
                    alt: project.title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${project.title} | BitWorks Case Study`,
            description: project.description,
            images: [project.images[0]],
        },
    };
}

export default async function Page({ params }: Props) {
    const { id } = await params;
    const project = projects.find((p) => p.id === id);

    const breadcrumbJsonLd = project
        ? {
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
                    name: 'Portfolio',
                    item: 'https://bitworks.com/portfolio',
                },
                {
                    '@type': 'ListItem',
                    position: 3,
                    name: project.title,
                    item: `https://bitworks.com/portfolio/${project.id}`,
                },
            ],
        }
        : null;

    const caseStudyJsonLd = project
        ? {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: project.title,
            applicationCategory: project.category,
            operatingSystem: 'All',
            description: project.longDescription || project.description,
            author: {
                '@type': 'Organization',
                name: 'BitWorks',
                url: 'https://bitworks.com',
            },
        }
        : null;

    return (
        <>
            {breadcrumbJsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
                />
            )}
            {caseStudyJsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
                />
            )}
            <ProjectDetailClient initialId={id} />
        </>
    );
}
