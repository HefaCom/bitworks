'use client';

import { motion } from 'framer-motion';
import ReactMarkdown, { Components } from 'react-markdown';
import Navigation from './Navigation';
import Footer from './Footer';
import { useHydration } from '../hooks/useHydration';

interface LegalClientProps {
    title: string;
    lastUpdated: string;
    markdownContent: string;
}

export default function LegalClient({ title, lastUpdated, markdownContent }: LegalClientProps) {
    const isHydrated = useHydration();

    const components: Components = {
        h1: ({ children }) => <h1 className="text-3xl font-bold mt-12 mb-6 text-gray-900 border-b pb-4">{children}</h1>,
        h2: ({ children }) => <h2 className="text-2xl font-semibold mt-10 mb-4 text-[#0047AB]">{children}</h2>,
        h3: ({ children }) => <h3 className="text-xl font-medium mt-8 mb-3 text-gray-800">{children}</h3>,
        p: ({ children }) => <p className="mb-6 text-gray-600 leading-relaxed text-lg">{children}</p>,
        ul: ({ children }) => <ul className="list-disc pl-8 mb-6 space-y-2 text-gray-600 text-lg">{children}</ul>,
        ol: ({ children }) => <ol className="list-decimal pl-8 mb-6 space-y-2 text-gray-600 text-lg">{children}</ol>,
        li: ({ children }) => <li className="pl-2">{children}</li>,
        a: ({ href, children }) => (
            <a href={href} className="text-[#00C896] hover:text-[#0047AB] underline transition-colors" target="_blank" rel="noopener noreferrer">
                {children}
            </a>
        ),
        strong: ({ children }) => <strong className="font-bold text-gray-900">{children}</strong>,
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pt-20">
            <Navigation />

            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <div className="inline-block px-4 py-1.5 bg-blue-100 text-[#0047AB] rounded-full text-sm font-semibold mb-6 tracking-wide">
                        Legal Statement
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
                        {title}
                    </h1>
                    <p className="text-lg text-gray-500 font-medium">
                        Effective Date: {lastUpdated}
                    </p>
                </motion.div>

                {/* Content Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12 lg:p-16"
                >
                    <div className="prose prose-lg max-w-none">
                        {/* Removing the first H1 tag from the markdown string itself as it's included in the page header */}
                        <ReactMarkdown components={components}>
                            {markdownContent.replace(/^#\s.*$/m, '')}
                        </ReactMarkdown>
                    </div>
                </motion.div>
            </main>

            <Footer />
        </div>
    );
}
