
import { Metadata } from 'next';
import { projects } from '../../data/projects';
import ProjectDetailClient from './ProjectDetailClient';

interface Props {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const project = projects.find((p) => p.id === Number(id));

    if (!project) {
        return {
            title: 'Project Not Found | BitWorks Kenya',
            description: 'The requested project could not be found.',
        };
    }

    return {
        title: `${project.title} | BitWorks Kenya Portfolio`,
        description: project.description,
        openGraph: {
            title: `${project.title} | BitWorks Kenya Portfolio`,
            description: project.description,
            type: 'website',
            images: [
                {
                    url: project.image,
                    width: 1200,
                    height: 630,
                    alt: project.title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${project.title} | BitWorks Kenya Portfolio`,
            description: project.description,
            images: [project.image],
        },
    };
}

export default function Page() {
    return <ProjectDetailClient />;
}
