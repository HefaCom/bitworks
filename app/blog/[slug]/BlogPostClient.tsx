'use client';

import { motion } from 'framer-motion';
import { useHydration } from '../../hooks/useHydration';
import {
  Calendar,
  User,
  Tag,
  ArrowRight,
  Clock,
  Eye,
  Share2,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Twitter,
  Linkedin,
  Mail,
  Star,
  CheckCircle,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    bio: string;
    avatar: string;
    social: {
      twitter: string;
      linkedin: string;
      github: string;
    };
  };
  date: string;
  readTime: string;
  views: number;
  category: string;
  tags: string[];
  image: string;
  featured: boolean;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  relatedPosts: number[];
}

interface BlogPostClientProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
}

export default function BlogPostClient({ post, relatedPosts }: BlogPostClientProps) {
  const isHydrated = useHydration();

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
    <main>
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 bg-gradient-to-br from-[#0047AB] to-[#00C896] overflow-hidden">
        {/* Background Curve */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-0">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] sm:h-[100px] lg:h-[150px] fill-white">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25"></path>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5"></path>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Side - Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6 text-center lg:text-left"
            >
              {/* Breadcrumb */}
              <nav className="mb-4 flex justify-center lg:justify-start">
                <Link href="/blog" className="text-white/80 hover:text-white transition-colors flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                  <ChevronLeft className="w-4 h-4" />
                  <span className="text-sm font-medium">Back to Blog</span>
                </Link>
              </nav>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white">
                {post.title}
              </h1>

              <p className="text-lg sm:text-xl text-white/90 leading-relaxed font-light">
                {post.excerpt}
              </p>

              {/* Meta Information */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-white/90 text-sm sm:text-base bg-white/5 p-4 rounded-xl backdrop-blur-sm border border-white/10 flex">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFD700]" />
                  <span className="font-medium">{post.author.name}</span>
                </div>
                <div className="flex items-center space-x-2 border-l border-white/20 pl-4">
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#00C896]" />
                  <span>{new Date(post.date).toLocaleDateString('en-GB')}</span>
                </div>
                <div className="flex items-center space-x-2 border-l border-white/20 pl-4">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF6B6B]" />
                  <span>{post.readTime}</span>
                </div>
              </div>

              {/* Business Excellence Badge */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="hidden lg:flex mt-8 bg-white rounded-xl shadow-2xl p-3 max-w-sm items-center gap-3 relative transform hover:scale-105 transition-transform duration-300"
              >
                <div className="relative w-12 h-12 flex-shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700] to-[#B8860B] rounded-full flex items-center justify-center shadow-lg border-2 border-[#FAFAD2] z-10">
                    <div className="text-center">
                      <span className="block text-[10px] font-bold text-[#8B4513] leading-none">100%</span>
                      <span className="block text-[8px] font-bold text-[#8B4513] leading-tight">BEST</span>
                    </div>
                  </div>
                  <div className="absolute bottom-[-5px] left-[8px] w-3 h-5 bg-[#DAA520] transform rotate-12 z-0 clip-ribbon"></div>
                  <div className="absolute bottom-[-5px] right-[8px] w-3 h-5 bg-[#B8860B] transform -rotate-12 z-0 clip-ribbon"></div>
                </div>
                <div className="text-left">
                  <p className="text-gray-800 font-bold text-sm">Verified Insight</p>
                  <p className="text-[#0047AB] font-bold text-xs">Expert Analysis</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Side - Visual - Desktop Only */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative transform scale-90">
                {/* Background Circle */}
                <motion.div
                  className="absolute inset-0 w-full h-full"
                  animate={isHydrated ? { rotate: 360 } : { rotate: 0 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <div className="w-full h-full border-4 border-white/20 rounded-full"></div>
                </motion.div>

                {/* Article Features Grid */}
                <div className="relative z-10 grid grid-cols-2 gap-4 p-8">
                  <motion.div
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-2">
                      <Tag className="w-4 h-4 text-[#1C1C1C]" />
                    </div>
                    <p className="text-white text-sm font-medium">{post.category}</p>
                  </motion.div>
                  <motion.div
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-8 h-8 bg-[#00C896] rounded-full flex items-center justify-center mx-auto mb-2">
                      <Eye className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-white text-sm font-medium">{post.views.toLocaleString()} Reads</p>
                  </motion.div>
                  <motion.div
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-8 h-8 bg-[#FF6B6B] rounded-full flex items-center justify-center mx-auto mb-2">
                      <BookOpen className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-white text-sm font-medium">{post.readTime}</p>
                  </motion.div>
                  <motion.div
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-2">
                      <Sparkles className="w-4 h-4 text-[#1C1C1C]" />
                    </div>
                    <p className="text-white text-sm font-medium">Featured</p>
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
                  <BookOpen className="w-8 h-8 text-[#1C1C1C]" />
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 w-12 h-12 bg-[#00C896] rounded-full flex items-center justify-center shadow-lg"
                  animate={isHydrated ? {
                    y: [0, 10, 0],
                    scale: [1, 1.1, 1]
                  } : { y: 0, scale: 1 }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                >
                  <Star className="w-6 h-6 text-white" />
                </motion.div>
              </div>
            </motion.div>

            {/* Mobile Visual */}
            <motion.div
              className="relative lg:hidden flex flex-col justify-center items-center py-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative w-64 h-64 flex items-center justify-center">
                <motion.div
                  className="absolute inset-0 w-full h-full"
                  animate={isHydrated ? { rotate: 360 } : { rotate: 0 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <div className="w-full h-full border-2 border-white/20 rounded-full"></div>
                </motion.div>

                <div className="relative z-10 w-48 h-48 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10">
                  <div className="w-32 h-32 bg-gradient-to-br from-[#FFD700]/20 to-[#00C896]/20 rounded-full flex items-center justify-center">
                    <BookOpen className="w-16 h-16 text-white/80" />
                  </div>
                </div>
              </div>

              {/* Mobile Badge */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 bg-white rounded-xl shadow-xl p-3 flex items-center gap-3 relative max-w-xs"
              >
                <div className="relative w-12 h-12 flex-shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700] to-[#B8860B] rounded-full flex items-center justify-center shadow-lg border border-[#FAFAD2]">
                    <div className="text-center">
                      <span className="block text-[9px] font-bold text-[#8B4513] leading-none">100%</span>
                      <span className="block text-[8px] font-bold text-[#8B4513] leading-tight">BEST</span>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-gray-800 font-bold text-sm">Verified Insight</p>
                  <p className="text-[#5D8CA6] font-bold text-xs">Expert Analysis</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="prose prose-base md:prose-lg max-w-none w-full"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="sticky top-24 space-y-8"
              >
                {/* Share Buttons */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-[#1C1C1C] mb-4">Share this article</h3>
                  <div className="flex space-x-3">
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=https://www.bitworkske.com/blog/${post.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?url=https://www.bitworkske.com/blog/${post.slug}&text=${encodeURIComponent(post.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-blue-400 text-white rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors"
                    >
                      <Twitter className="w-5 h-5" />
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=https://www.bitworkske.com/blog/${post.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-blue-700 text-white rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(`Check out this article: https://www.bitworkske.com/blog/${post.slug}`)}`}
                      className="w-10 h-10 bg-gray-600 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                {/* Tags */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-[#1C1C1C] mb-4">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-white text-gray-700 rounded-full text-sm hover:bg-gray-100 transition-colors cursor-pointer"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Author Info */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-[#1C1C1C] mb-4">About the Author</h3>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#0047AB] to-[#00C896] rounded-full flex items-center justify-center text-white font-bold">
                      {post.author.avatar}
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1C1C1C]">{post.author.name}</h4>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{post.author.bio}</p>
                  <div className="flex space-x-3">
                    <a
                      href={post.author.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      <Twitter className="w-5 h-5" />
                    </a>
                    <a
                      href={post.author.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-blue-600 transition-colors"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href={post.author.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-[#1C1C1C] mb-4">Related Articles</h2>
              <p className="text-gray-600">Continue reading with these related articles</p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView={isHydrated ? "animate" : "initial"}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {relatedPosts.map((relatedPost, index) => (
                <motion.article
                  key={relatedPost.id}
                  variants={fadeInUp}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <Link href={`/blog/${relatedPost.slug}`}>
                    <div className="relative">
                      <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                        <div className="w-16 h-16 bg-gradient-to-r from-[#0047AB] to-[#00C896] rounded-xl flex items-center justify-center text-white">
                          <span className="text-2xl font-bold">B</span>
                        </div>
                      </div>
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/90 rounded-full text-sm font-medium text-gray-700">
                          {relatedPost.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(relatedPost.date).toLocaleDateString('en-GB')}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{relatedPost.readTime}</span>
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-[#1C1C1C] mb-3 group-hover:text-[#0047AB] transition-colors">
                        {relatedPost.title}
                      </h3>

                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {relatedPost.excerpt}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{relatedPost.author.name}</span>
                        </div>

                        <div className="flex items-center text-[#0047AB] font-medium group-hover:translate-x-1 transition-transform">
                          <span>Read More</span>
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-[#0047AB] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help you implement the strategies discussed in this article.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-[#FFD700] text-[#1C1C1C] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#E6C200] transition-colors flex items-center justify-center space-x-2"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/services"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#0047AB] transition-colors"
              >
                View Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
