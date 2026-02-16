'use client';

import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
    const allItems: BreadcrumbItem[] = [
        { label: 'Home', href: '/' },
        ...items,
    ];

    // JSON-LD BreadcrumbList schema
    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: allItems.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.label,
            ...(item.href ? { item: `https://www.bitworkske.com${item.href}` } : {}),
        })),
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <nav aria-label="Breadcrumb" className="bg-gray-50 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ol className="flex items-center space-x-2 py-3 text-sm overflow-x-auto hide-scrollbar">
                        {allItems.map((item, index) => (
                            <li key={index} className="flex items-center whitespace-nowrap">
                                {index > 0 && (
                                    <ChevronRight className="w-4 h-4 text-gray-400 mx-1 flex-shrink-0" />
                                )}
                                {index === 0 && (
                                    <Home className="w-4 h-4 mr-1 text-gray-400 flex-shrink-0" />
                                )}
                                {item.href && index < allItems.length - 1 ? (
                                    <Link
                                        href={item.href}
                                        className="text-[#0047AB] hover:text-[#003A8A] font-medium transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                ) : (
                                    <span className="text-gray-600 font-medium">{item.label}</span>
                                )}
                            </li>
                        ))}
                    </ol>
                </div>
            </nav>
        </>
    );
}
