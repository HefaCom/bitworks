'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { useHydration } from '../hooks/useHydration';
import Link from 'next/link';
import { 
  Calendar, 
  User, 
  Tag, 
  ArrowRight,
  Search,
  Filter,
  Clock,
  Eye
} from 'lucide-react';

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  views: number;
  category: string;
  tags: string[];
  image: string;
  featured: boolean;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: 'future-ecommerce-kenya-trends-opportunities',
    title: 'The Future of E-commerce in Kenya: Trends and Opportunities',
    excerpt: 'Explore the rapidly evolving e-commerce landscape in Kenya and discover key trends that are shaping the future of online retail.',
    content: 'Full article content...',
    author: 'John Mwangi',
    date: '2024-01-15',
    readTime: '5 min read',
    views: 1250,
    category: 'E-commerce',
    tags: ['E-commerce', 'Kenya', 'Digital Trends', 'Online Retail'],
    image: '/api/placeholder/400/250',
    featured: true
  },
  {
    id: 2,
    slug: 'mpesa-integration-complete-developer-guide',
    title: 'M-Pesa Integration: A Complete Guide for Developers',
    excerpt: 'Learn how to integrate M-Pesa payments into your web and mobile applications with our comprehensive developer guide.',
    content: 'Full article content...',
    author: 'Sarah Wanjiku',
    date: '2024-01-10',
    readTime: '8 min read',
    views: 2100,
    category: 'Development',
    tags: ['M-Pesa', 'Payment Integration', 'API', 'Mobile Money'],
    image: '/api/placeholder/400/250',
    featured: true
  },
  {
    id: 3,
    slug: 'data-analytics-small-businesses-getting-started',
    title: 'Data Analytics for Small Businesses: Getting Started',
    excerpt: 'Discover how small businesses in Kenya can leverage data analytics to make better decisions and drive growth.',
    content: 'Full article content...',
    author: 'David Kimani',
    date: '2024-01-05',
    readTime: '6 min read',
    views: 980,
    category: 'Analytics',
    tags: ['Data Analytics', 'Small Business', 'Business Intelligence', 'Growth'],
    image: '/api/placeholder/400/250',
    featured: false
  },
  {
    id: 4,
    slug: 'building-mobile-first-websites-best-practices',
    title: 'Building Mobile-First Websites: Best Practices',
    excerpt: 'With 80% of Kenyans accessing the internet via mobile, learn the essential practices for mobile-first web design.',
    content: 'Full article content...',
    author: 'Grace Akinyi',
    date: '2024-01-01',
    readTime: '7 min read',
    views: 1500,
    category: 'Design',
    tags: ['Mobile-First', 'Web Design', 'UX', 'Responsive Design'],
    image: '/api/placeholder/400/250',
    featured: false
  },
  {
    id: 5,
    slug: 'ai-machine-learning-kenyan-businesses',
    title: 'AI and Machine Learning in Kenyan Businesses',
    excerpt: 'How artificial intelligence and machine learning are transforming businesses across Kenya and East Africa.',
    content: 'Full article content...',
    author: 'David Kimani',
    date: '2023-12-28',
    readTime: '9 min read',
    views: 1750,
    category: 'AI & ML',
    tags: ['Artificial Intelligence', 'Machine Learning', 'Automation', 'Innovation'],
    image: '/api/placeholder/400/250',
    featured: false
  },
  {
    id: 6,
    slug: 'startup-funding-kenya-digital-solutions-attract-investors',
    title: 'Startup Funding in Kenya: Digital Solutions That Attract Investors',
    excerpt: 'Learn about the digital solutions and technologies that are attracting investors to Kenyan startups.',
    content: 'Full article content...',
    author: 'John Mwangi',
    date: '2023-12-20',
    readTime: '6 min read',
    views: 1100,
    category: 'Startups',
    tags: ['Startups', 'Funding', 'Investment', 'Technology'],
    image: '/api/placeholder/400/250',
    featured: false
  }
];

const categories = ['All', 'E-commerce', 'Development', 'Analytics', 'Design', 'AI & ML', 'Startups'];

export default function BlogPage() {
  const isHydrated = useHydration();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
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
    <div className="min-h-screen mt-20">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-br from-[#0047AB] to-[#00C896] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Left Side - Content */}
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6 sm:space-y-8 text-center lg:text-left"
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight px-4 sm:px-0">
                  Blog & <span className="text-[#FFD700]">Insights</span>
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl text-white/90 leading-relaxed px-4 sm:px-0 max-w-2xl mx-auto lg:mx-0">
                  Stay updated with the latest trends, insights, and best practices in digital transformation and technology.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start px-4 sm:px-0">
                  <button className="bg-[#FFD700] text-[#1C1C1C] px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-[#E6C200] transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto">
                    <span>Subscribe</span>
                    <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                  </button>
                  <button className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-white hover:text-[#0047AB] transition-colors text-center w-full sm:w-auto">
                    Latest Posts
                  </button>
                </div>
              </motion.div>

              {/* Right Side - Visual - Desktop Only */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="relative">
                  {/* Background Circle */}
                  <motion.div
                    className="absolute inset-0 w-full h-full"
                    animate={isHydrated ? { rotate: 360 } : { rotate: 0 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="w-full h-full border-4 border-white/20 rounded-full"></div>
                  </motion.div>

                  {/* Blog Categories Grid */}
                  <div className="relative z-10 grid grid-cols-2 gap-4 p-8">
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-[#1C1C1C] font-bold text-sm">T</span>
                      </div>
                      <p className="text-white text-sm font-medium">Tech Trends</p>
                    </motion.div>
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-[#00C896] rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-white font-bold text-sm">B</span>
                      </div>
                      <p className="text-white text-sm font-medium">Business</p>
                    </motion.div>
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-[#FF6B6B] rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-white font-bold text-sm">D</span>
                      </div>
                      <p className="text-white text-sm font-medium">Development</p>
                    </motion.div>
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-[#1C1C1C] font-bold text-sm">A</span>
                      </div>
                      <p className="text-white text-sm font-medium">Analytics</p>
                    </motion.div>
                  </div>

                  {/* Floating Elements */}
                  <motion.div
                    className="absolute -top-4 -right-4 w-16 h-16 bg-[#FFD700] rounded-full flex items-center justify-center shadow-lg"
                    animate={isHydrated ? { 
                      y: [0, -10, 0],
                      scale: [1, 1.1, 1]
                    } : { y: 0, scale: 1 }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="text-[#1C1C1C] font-bold text-lg">📝</span>
                  </motion.div>

                  <motion.div
                    className="absolute -bottom-4 -left-4 w-12 h-12 bg-[#00C896] rounded-full flex items-center justify-center shadow-lg"
                    animate={isHydrated ? { 
                      y: [0, 10, 0],
                      scale: [1, 1.1, 1]
                    } : { y: 0, scale: 1 }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                  >
                    <span className="text-white font-bold text-lg">💡</span>
                  </motion.div>
                </div>
              </motion.div>

              {/* Mobile Visual - Simple floating elements */}
              <motion.div
                className="relative lg:hidden flex justify-center items-center py-8"
                initial={{ opacity: 0, y: 20 }}
                animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="relative w-64 h-64 flex items-center justify-center">
                  {/* Mobile Background Circle */}
                  <motion.div
                    className="absolute inset-0 w-full h-full"
                    animate={isHydrated ? { rotate: 360 } : { rotate: 0 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="w-full h-full border-2 border-white/20 rounded-full"></div>
                  </motion.div>

                  {/* Mobile Central Visual */}
                  <div className="relative z-10 w-48 h-48 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <div className="w-32 h-32 bg-gradient-to-br from-[#FFD700]/20 to-[#00C896]/20 rounded-full flex items-center justify-center">
                      <span className="text-6xl">📝</span>
                    </div>
                  </div>

                  {/* Mobile Floating Elements */}
                  <motion.div
                    className="absolute -top-2 -right-2 w-12 h-12 bg-[#FFD700] rounded-full flex items-center justify-center shadow-lg"
                    animate={isHydrated ? { 
                      y: [0, -8, 0],
                      scale: [1, 1.1, 1]
                    } : { y: 0, scale: 1 }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="text-[#1C1C1C] font-bold text-lg">📝</span>
                  </motion.div>

                  <motion.div
                    className="absolute -bottom-2 -left-2 w-10 h-10 bg-[#00C896] rounded-full flex items-center justify-center shadow-lg"
                    animate={isHydrated ? { 
                      y: [0, 8, 0],
                      scale: [1, 1.1, 1]
                    } : { y: 0, scale: 1 }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                  >
                    <span className="text-white font-bold text-lg">💡</span>
                  </motion.div>

                  {/* Mobile Blog Indicators */}
                  <motion.div
                    className="absolute top-4 -left-4 bg-white/95 rounded-xl p-3 shadow-lg max-w-[200px] backdrop-blur-sm"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 1 }}
                  >
                    <div className="flex items-center space-x-1 mb-1">
                      <div className="w-1.5 h-1.5 bg-[#FFD700] rounded-full"></div>
                      <div className="w-1.5 h-1.5 bg-[#00C896] rounded-full"></div>
                      <div className="w-1.5 h-1.5 bg-[#FF6B6B] rounded-full"></div>
                    </div>
                    <p className="text-xs text-gray-700 font-medium">Our Blog</p>
                  </motion.div>

                  <motion.div
                    className="absolute bottom-4 -right-4 bg-[#FFD700] rounded-xl p-3 shadow-lg max-w-[180px]"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 1.5 }}
                  >
                    <div className="flex items-center space-x-1">
                      <span className="text-xs font-bold text-[#1C1C1C]">💡</span>
                      <span className="text-xs font-bold text-[#1C1C1C]">Insights</span>
                    </div>
                    <p className="text-xs text-[#1C1C1C] mt-0.5">Latest Trends</p>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="py-8 bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0047AB] focus:border-transparent"
                />
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                      selectedCategory === category
                        ? 'bg-[#0047AB] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        {selectedCategory === 'All' && (
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="text-3xl font-bold text-[#1C1C1C] mb-4">Featured Articles</h2>
                <p className="text-gray-600">Handpicked articles that showcase the latest insights and trends.</p>
              </motion.div>

              <motion.div
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                {featuredPosts.map((post, index) => (
                  <Link key={post.id} href={`/blog/${post.slug}`}>
                    <motion.article
                      
                      variants={fadeInUp}
                      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group"
                    >
                    <div className="relative">
                      <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                        <div className="w-16 h-16 bg-gradient-to-r from-[#0047AB] to-[#00C896] rounded-xl flex items-center justify-center text-white">
                          <span className="text-2xl font-bold">B</span>
                        </div>
                      </div>
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-[#FFD700] text-[#1C1C1C] rounded-full text-sm font-medium">
                          Featured
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(post.date).toLocaleDateString()}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{post.readTime}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Eye className="w-4 h-4" />
                          <span>{post.views} views</span>
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-[#1C1C1C] mb-3 group-hover:text-[#0047AB] transition-colors">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{post.author}</span>
                        </div>
                        
                        <div className="flex items-center text-[#0047AB] font-medium group-hover:translate-x-1 transition-transform">
                          <span>Read More</span>
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </div>
                      </div>
                    </div>
                  </motion.article>
                </Link>
                ))}
              </motion.div>
            </div>
          </section>
        )}

        {/* Regular Posts */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold text-[#1C1C1C] mb-4">
                {selectedCategory === 'All' ? 'All Articles' : `${selectedCategory} Articles`}
              </h2>
              <p className="text-gray-600">
                {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} found
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {regularPosts.map((post, index) => (
                <Link href={`/blog/${post.slug}`}>
                  <motion.article
                    key={post.id}
                    variants={fadeInUp}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group border border-gray-100"
                  >
                  <div className="relative">
                    <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-[#0047AB] to-[#00C896] rounded-xl flex items-center justify-center text-white">
                        <span className="text-lg font-bold">B</span>
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/90 rounded-full text-sm font-medium text-gray-700">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#1C1C1C] mb-3 group-hover:text-[#0047AB] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 2).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                      {post.tags.length > 2 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                          +{post.tags.length - 2} more
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{post.author}</span>
                      </div>
                      
                      <div className="flex items-center text-[#0047AB] font-medium group-hover:translate-x-1 transition-transform">
                        <span className="text-sm">Read</span>
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </div>
                    </div>
                  </div>
                  </motion.article>
                </Link>
              ))}
            </motion.div>

            {regularPosts.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-600 mb-2">No articles found</h3>
                <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 bg-[#0047AB] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Stay Updated
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Subscribe to our newsletter and never miss the latest insights, trends, and updates from the world of digital transformation.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                />
                <button className="bg-[#FFD700] text-[#1C1C1C] px-6 py-3 rounded-lg font-bold hover:bg-[#E6C200] transition-colors">
                  Subscribe
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
