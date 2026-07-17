'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { useHydration } from '../hooks/useHydration';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';

import { BlogPost, blogPosts } from './data';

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

const categories = ['All', 'Development', 'Cloud & IT', 'AI & ML', 'Success Stories', 'Insights'];
const pillCategories = ['All', 'Newsletter', 'Tips', 'Insight', 'Success Stories'];

export default function BlogPage() {
  const isHydrated = useHydration();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFromApi<any[]>('/api/blog?status=published')
      .then(res => {
        if (res.success && res.data) {
          setPosts(res.data.length > 0 ? res.data : blogPosts);
        } else {
          setPosts(blogPosts);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load posts:', err);
        setPosts(blogPosts);
        setLoading(false);
      });
  }, []);

  const filteredPosts = posts.filter(post => {
    if (selectedCategory === 'All') return true;
    return post.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      selectedCategory.toLowerCase().includes(post.category.toLowerCase());
  });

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
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-24 lg:mb-32">
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 mb-12 lg:mb-0 space-y-6"
          >
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-900">
              Our Blog & Insight
            </h1>
            <p className="text-lg text-gray-600 max-w-[90%] leading-relaxed font-light">
              We delve into the world of IT & Software, exploring the latest trends,
              innovations, and best practices that drive reliable digital operations.
            </p>
          </motion.div>

          {/* Right Illustration Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-1/2 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[500px] aspect-[4/3] bg-gray-50 rounded-full flex items-center justify-center overflow-hidden border border-gray-100 shadow-sm transition-transform hover:scale-105 duration-700">
              {/* Abstract geometric illustration mimicking a tech/data worker */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gray-200 w-full" style={{ borderRadius: '50% 50% 0 0 / 100% 100% 0 0', transform: 'scale(1.5)', transformOrigin: 'bottom' }}></div>

              {/* Floating Data Screens */}
              <div className="absolute top-1/4 left-8 bg-white p-2 rounded shadow-md border border-gray-100 animate-[bounce_4s_infinite]">
                <div className="w-16 h-2 bg-blue-100 rounded mb-1"></div>
                <div className="w-12 h-2 bg-[#0047AB]/20 rounded"></div>
              </div>

              <div className="absolute top-1/6 right-16 bg-white p-3 rounded-full shadow-md border border-gray-100 animate-[bounce_5s_infinite_0.5s]">
                <div className="w-4 h-4 rounded-full border-2 border-[#FF6B6B]"></div>
              </div>

              <div className="absolute top-1/3 right-8 bg-white p-2 text-xs font-bold text-[#00C896] shadow-md border border-gray-100 flex items-center gap-1 rounded animate-[bounce_6s_infinite_1s]">
                <div className="w-3 h-3 bg-red-100 flex items-center justify-center rounded-sm"><span className="text-[8px] text-[#FF6B6B]">▲</span></div>
                 ////
              </div>

              {/* Central "Character" Shape (Abstract) */}
              <div className="relative z-10 flex flex-col items-center mt-12 w-48 h-64">
                {/* Helmet/Head */}
                <div className="w-16 h-16 bg-[#FFD700] rounded-full border-4 border-[#1C1C1C] flex flex-col justify-end overflow-hidden mb-1 relative z-20">
                  <div className="w-full h-8 bg-[#8B4513] border-t-2 border-[#1C1C1C]"></div>
                </div>
                {/* Body */}
                <div className="w-24 h-32 bg-[#FF6B6B] rounded-3xl border-4 border-[#1C1C1C] relative z-10 flex flex-col overflow-hidden">
                  <div className="w-full h-8 bg-[#0047AB] mt-auto border-t-4 border-[#1C1C1C]"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Filters & Search Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 border-b border-gray-100 pb-4 gap-4">
          <div className="flex gap-2 lg:gap-4 overflow-x-auto hide-scrollbar snap-x w-full md:w-auto">
            {pillCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 whitespace-nowrap rounded-full text-sm font-medium border transition-colors cursor-pointer snap-start
                  ${selectedCategory === cat
                    ? 'border-[#0047AB] text-[#0047AB] bg-blue-50/50'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative flex-shrink-0 self-end md:self-auto">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-5 py-2 border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:border-gray-300 transition-colors bg-white"
            >
              <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              Categories
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-50">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setIsDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0047AB]"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Blog Post Grid */}
        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-[#0047AB]/20 border-t-2 border-t-[#0047AB] animate-spin"></div>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            No articles found for the selected category.
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={isHydrated ? "animate" : "animate"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
          >
            {filteredPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <motion.div variants={fadeInUp} className="group cursor-pointer flex flex-col h-full">
                  {/* Image Area with Abstract Shapes */}
                  <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100 mb-6 drop-shadow-sm border border-gray-100 group-hover:drop-shadow-md transition-all">
                    {/* Placeholder Image */}
                    <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gray-200">
                      <img src={post.image || 'https://placehold.co/400x250.png'} alt={post.title} className="object-cover w-full h-full opacity-60 mix-blend-multiply group-hover:scale-105 transition-transform duration-700" />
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

                    {/* Bottom Abstract Shape */}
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
                    {/* Category Pill */}
                    <div>
                      <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-[10px] font-bold uppercase tracking-wide rounded-sm mx-0">
                        {post.category}
                      </span>
                    </div>

                    {/* Meta Row */}
                    <div className="text-xs text-gray-400 font-medium tracking-wide flex items-center gap-1.5 flex-wrap">
                      <span>{post.date}</span>
                      <span>&middot;</span>
                      <span>{getReadTime(post.content, post.readTime || post.read_time)}</span>
                      <span>&middot;</span>
                      <span>{(post.views || 0).toLocaleString()} views</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-900 leading-snug group-hover:text-[#0047AB] transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Tags */}
                    {post.tags && (
                      <div className="flex flex-wrap gap-1 pt-2">
                        {post.tags.split(',').map((tag: string) => (
                          <span key={tag} className="text-[9px] font-medium text-gray-500 bg-gray-50 border border-gray-150 px-2 py-0.5 rounded-full">
                            #{tag.trim()}
                          </span>
                        ))}
                      </div>
                    )}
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
