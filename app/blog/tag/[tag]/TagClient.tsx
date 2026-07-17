'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { BlogPost, blogPosts } from '../../data';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import { useHydration } from '../../../hooks/useHydration';
import { ChevronLeft } from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';

const getReadTime = (content: string, configuredReadTime?: string): string => {
  if (configuredReadTime && configuredReadTime !== '5 min read' && configuredReadTime.trim() !== '') {
    return configuredReadTime;
  }
  if (!content) return '1 min read';
  const textOnly = content.replace(/<[^>]*>/g, '').trim();
  if (!textOnly) return '1 min read';
  const words = textOnly.split(/\s+/).filter(Boolean).length;
  const time = Math.max(1, Math.ceil(words / 225)); // 225 words per min avg
  return `${time} min read`;
};

interface TagClientProps {
    tag: string;
    posts: BlogPost[];
}

export default function TagClient({ tag, posts }: TagClientProps) {
    const isHydrated = useHydration();
    const [postsList, setPostsList] = useState<any[]>(posts);
    const [loading, setLoading] = useState(true);

    const decodedTag = decodeURIComponent(tag);

    useEffect(() => {
        fetchFromApi<any[]>('/api/blog?status=published')
            .then(res => {
                if (res.success && res.data && res.data.length > 0) {
                    const filtered = res.data.filter((post: any) => {
                        const tags = typeof post.tags === 'string'
                            ? post.tags.split(',').map((t: string) => t.trim().toLowerCase())
                            : Array.isArray(post.tags)
                                ? post.tags.map((t: string) => t.toLowerCase())
                                : [];
                        return tags.includes(decodedTag.toLowerCase());
                    });
                    setPostsList(filtered.length > 0 ? filtered : posts);
                } else {
                    setPostsList(posts);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error('Failed to fetch dynamic tag posts:', err);
                setPostsList(posts);
                setLoading(false);
            });
    }, [decodedTag, posts]);

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 }
    };

    const staggerContainer = {
        initial: {},
        animate: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 mt-20">
            <Navigation />

            <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
                {/* Header Section */}
                <div className="mb-16">
                    <Link href="/blog" className="text-gray-500 hover:text-[#0047AB] transition-colors flex items-center space-x-2 inline-flex mb-8">
                        <ChevronLeft className="w-4 h-4" />
                        <span className="text-sm font-medium">Back to All Articles</span>
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
                            Tag: <span className="text-[#0047AB]">{decodedTag}</span>
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl leading-relaxed font-light">
                            Browsing all articles tagged with {decodedTag}.
                        </p>
                    </motion.div>
                </div>

                {/* Blog Post Grid */}
                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <div className="w-8 h-8 rounded-full border-4 border-[#0047AB]/20 border-t-4 border-t-[#0047AB] animate-spin"></div>
                    </div>
                ) : postsList.length === 0 ? (
                    <div className="text-center py-20 text-gray-500 text-lg">
                        No articles found for this tag.
                    </div>
                ) : (
                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        animate={isHydrated ? "animate" : "animate"}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
                    >
                        {postsList.map((post) => (
                            <Link key={post.id} href={`/blog/${post.slug}`}>
                                <motion.div variants={fadeInUp} className="group cursor-pointer flex flex-col h-full">
                                    {/* Image Area with Abstract Shapes */}
                                    <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100 mb-6 drop-shadow-sm border border-gray-100 group-hover:drop-shadow-md transition-all">
                                        <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gray-200">
                                            <img src={post.image || 'https://placehold.co/400x250.png'} alt={post.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" />
                                        </div>

                                        {/* Top Abstract Shape */}
                                        <div
                                            className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full ${post.id % 2 !== 0 ? 'opacity-90' : 'opacity-0'}`}
                                            style={{ backgroundColor: post.accentColors?.top || '#0047AB' }}
                                        />
                                        {post.id % 2 === 0 && (
                                            <div
                                                className="absolute top-0 left-0 w-24 h-24 rounded-br-full opacity-90"
                                                style={{ backgroundColor: post.accentColors?.top || '#0047AB' }}
                                            />
                                        )}

                                        <div
                                            className={`absolute bottom-0 left-0 w-24 h-24 rounded-tr-full opacity-90`}
                                            style={{
                                                backgroundColor: post.accentColors?.bottom || '#00C896',
                                                ...(post.id % 2 === 0 ? { right: 0, left: 'auto', borderRadius: '100% 0 0 0' } : {})
                                            }}
                                        />
                                    </div>

                                    {/* Content Area */}
                                    <div className="space-y-3 flex-grow flex flex-col justify-start">
                                        <div>
                                            <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-[10px] font-bold uppercase tracking-wide rounded-sm mx-0">
                                                {post.category}
                                            </span>
                                        </div>

                                        <div className="text-xs text-gray-400 font-medium tracking-wide flex items-center gap-1.5 flex-wrap">
                                            <span>{post.date}</span>
                                            <span>&middot;</span>
                                            <span>{getReadTime(post.content, post.readTime || post.read_time)}</span>
                                            <span>&middot;</span>
                                            <span>{(post.views || 0).toLocaleString()} views</span>
                                        </div>

                                        <h3 className="text-xl font-bold text-gray-900 leading-snug group-hover:text-[#0047AB] transition-colors line-clamp-2">
                                            {post.title}
                                        </h3>

                                        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                                            {post.excerpt}
                                        </p>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </motion.div>
                )}
            </main>

            <Footer />
        </div>
    );
}
