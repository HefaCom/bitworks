'use client';

import { useState, useEffect } from 'react';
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
  Sparkles,
  MessageSquare
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { fetchFromApi } from '@/lib/api-client';

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author?: {
    name: string;
    bio: string;
    avatar: string;
    social: {
      twitter: string;
      linkedin: string;
      github: string;
    };
  };
  author_name?: string;
  date: string;
  readTime?: string;
  read_time?: string;
  views: number;
  category: string;
  categoryImage?: string;
  tags?: any;
  image?: string;
  accentColors?: { top: string; bottom: string };
  featured?: any;
  seo?: {
    title: string;
    description: string;
    keywords: string[];
  };
  relatedPosts?: number[];
}

interface BlogPostClientProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
}

export default function BlogPostClient({ post, relatedPosts }: BlogPostClientProps) {
  const isHydrated = useHydration();

  const [comments, setComments] = useState<any[]>([]);
  const [loadingComments, setLoadingComments] = useState(true);
  const [cmtName, setCmtName] = useState('');
  const [cmtEmail, setCmtEmail] = useState('');
  const [cmtContent, setCmtContent] = useState('');
  const [submittingCmt, setSubmittingCmt] = useState(false);
  const [cmtMessage, setCmtMessage] = useState('');

  // 1. Increment page views on mount
  useEffect(() => {
    fetchFromApi('/api/blog/view', {
      method: 'POST',
      body: JSON.stringify({ slug: post.slug })
    }).catch(err => console.error('Failed to increment view count:', err));
  }, [post.slug]);

  // 2. Fetch approved comments
  const fetchApprovedComments = () => {
    if (!post.id) return;
    setLoadingComments(true);
    fetchFromApi<any[]>(`/api/comments?post_id=${post.id}&status=approved`)
      .then(res => {
        if (res.success && res.data) {
          setComments(res.data);
        }
        setLoadingComments(false);
      })
      .catch(err => {
        console.error('Failed to fetch comments:', err);
        setLoadingComments(false);
      });
  };

  useEffect(() => {
    fetchApprovedComments();
  }, [post.id]);

  // 3. Handle comment submission
  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmtName || !cmtEmail || !cmtContent) {
      setCmtMessage('Please fill all required fields.');
      return;
    }

    setSubmittingCmt(true);
    setCmtMessage('');

    try {
      const data = await fetchFromApi('/api/comments', {
        method: 'POST',
        body: JSON.stringify({
          post_id: post.id,
          author_name: cmtName,
          author_email: cmtEmail,
          content: cmtContent
        })
      });
      if (data.success) {
        setCmtName('');
        setCmtEmail('');
        setCmtContent('');
        setCmtMessage('Thank you! Your comment has been submitted and is awaiting approval.');
      } else {
        setCmtMessage(`Failed to submit comment: ${data.error}`);
      }
    } catch (err: any) {
      console.error('Failed to post comment:', err);
      setCmtMessage('Failed to submit comment due to a server connection error.');
    } finally {
      setSubmittingCmt(false);
    }
  };

  const postTagsList: string[] = typeof post.tags === 'string'
    ? post.tags.split(',').map((t: string) => t.trim()).filter(Boolean)
    : Array.isArray(post.tags)
      ? post.tags
      : [];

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
      <section className="relative pt-32 pb-32 overflow-hidden min-h-[70vh] flex flex-col justify-end">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={post.categoryImage || post.image || 'https://placehold.co/1200x500.png'}
            alt={post.category || 'Insights'}
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-gray-900/40" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Breadcrumb */}
            <nav className="mb-8">
              <Link href="/blog" className="text-white/80 hover:text-white transition-colors flex items-center space-x-2 inline-flex bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                <ChevronLeft className="w-4 h-4" />
                <span className="text-sm font-medium">Back to Blog</span>
              </Link>
            </nav>

            <div className="flex items-center space-x-3 mb-4">
              <Link href={`/blog/category/${encodeURIComponent(post.category.toLowerCase())}`} className="px-4 py-1.5 bg-[#00C896] text-white text-sm font-bold rounded-full hover:opacity-80 transition-opacity cursor-pointer">
                {post.category}
              </Link>
              {post.featured && (
                <span className="px-4 py-1.5 bg-[#FFD700] text-gray-900 text-sm font-bold rounded-full flex items-center">
                  <Star className="w-4 h-4 mr-1 fill-current" />
                  Featured
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              {post.title}
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed font-light max-w-3xl">
              {post.excerpt}
            </p>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 pt-6 mt-6 border-t border-white/20">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#0047AB] to-[#00C896] rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {post.author?.avatar || (post.author_name || 'Admin')[0].toUpperCase()}
                </div>
                <div>
                  <p className="text-white font-medium text-sm">{post.author?.name || post.author_name || 'Admin'}</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 text-gray-300 text-sm">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>{post.readTime || post.read_time || '5 min read'}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Eye className="w-4 h-4" />
                  <span>{(post.views || 0).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </motion.div>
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
                className="prose prose-lg max-w-none w-full prose-headings:text-gray-900 prose-a:text-[#0047AB] hover:prose-a:text-[#FF6B6B]"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Comments Section */}
              <div className="mt-16 pt-12 border-t border-gray-100 space-y-10">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <MessageSquare className="w-6 h-6 text-[#0047AB]" />
                  Comments ({comments.length})
                </h3>

                {/* Submit Form */}
                <form onSubmit={handleCommentSubmit} className="bg-gray-50 p-6 sm:p-8 rounded-3xl border border-gray-100 space-y-4">
                  <span className="text-sm font-bold text-gray-900 block">Leave a comment</span>
                  <p className="text-xs text-gray-500">Your email address will not be published. Required fields are marked *</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 block">Name *</label>
                      <input
                        type="text"
                        required
                        value={cmtName}
                        onChange={(e) => setCmtName(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0047AB] transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 block">Email *</label>
                      <input
                        type="email"
                        required
                        value={cmtEmail}
                        onChange={(e) => setCmtEmail(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0047AB] transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700 block">Comment *</label>
                    <textarea
                      required
                      value={cmtContent}
                      onChange={(e) => setCmtContent(e.target.value)}
                      rows={4}
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0047AB] transition-all resize-none"
                      placeholder="Type your comment here..."
                    />
                  </div>

                  {cmtMessage && (
                    <div className={`text-xs font-bold ${cmtMessage.includes('Failed') ? 'text-red-500 bg-red-50 px-4 py-2 rounded-xl border border-red-100' : 'text-emerald-500 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100'}`}>
                      {cmtMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submittingCmt}
                    className="px-6 py-3 rounded-full bg-[#0047AB] hover:bg-[#0047AB]/90 text-white font-bold text-xs tracking-wider uppercase transition-all shadow-md shadow-blue-500/10 cursor-pointer disabled:opacity-50"
                  >
                    {submittingCmt ? 'Submitting...' : 'Post Comment'}
                  </button>
                </form>

                {/* Comments List */}
                {loadingComments ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="w-6 h-6 rounded-full border-2 border-[#0047AB]/20 border-t-2 border-t-[#0047AB] animate-spin"></div>
                  </div>
                ) : comments.length === 0 ? (
                  <p className="text-sm text-gray-500 italic">No comments yet. Be the first to share your thoughts!</p>
                ) : (
                  <div className="space-y-6">
                    {comments.map((cmt) => (
                      <div key={cmt.id} className="bg-white border border-gray-100 p-6 rounded-2xl flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-gray-900">{cmt.author_name}</span>
                            <span className="text-[10px] text-gray-400 font-mono">
                              {new Date(cmt.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed font-sans">{cmt.content}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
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
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-900 mb-4">Share this article</h3>
                  <div className="flex space-x-3">
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=https://www.bitworkske.com/blog/${post.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-white text-gray-600 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?url=https://www.bitworkske.com/blog/${post.slug}&text=${encodeURIComponent(post.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-white text-gray-600 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-sm"
                    >
                      <Twitter className="w-5 h-5" />
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=https://www.bitworkske.com/blog/${post.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-white text-gray-600 rounded-full flex items-center justify-center hover:bg-blue-700 hover:text-white transition-all shadow-sm"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(`Check out this article: https://www.bitworkske.com/blog/${post.slug}`)}`}
                      className="w-10 h-10 bg-white text-gray-600 rounded-full flex items-center justify-center hover:bg-[#00C896] hover:text-white transition-all shadow-sm"
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                {/* Tags */}
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-900 mb-4">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {postTagsList.map((tag: string, index: number) => (
                      <Link
                        key={index}
                        href={`/blog/tag/${encodeURIComponent(tag.toLowerCase())}`}
                        className="px-3 py-1.5 bg-white text-gray-600 border border-gray-200 rounded-full text-sm hover:border-[#0047AB] hover:text-[#0047AB] transition-colors cursor-pointer"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Author Info */}
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200 shadow-sm">
                  <h3 className="font-bold text-gray-900 mb-6 text-center">About the Author</h3>
                  <div className="flex flex-col items-center text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#0047AB] to-[#00C896] rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg mb-4 ring-4 ring-white">
                      {post.author?.avatar || (post.author_name || 'Admin')[0].toUpperCase()}
                    </div>
                    <h4 className="font-bold text-gray-900 text-lg">{post.author?.name || post.author_name || 'Admin'}</h4>
                    <p className="text-gray-600 text-sm mt-3 mb-6 leading-relaxed">
                      {post.author?.bio || 'Experienced software developer, author, and technical writer sharing insights on modern tech systems.'}
                    </p>
                    <div className="flex space-x-4">
                      <a
                        href={post.author?.social?.twitter || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-black transition-colors"
                      >
                        <Twitter className="w-5 h-5" />
                      </a>
                      <a
                        href={post.author?.social?.linkedin || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-blue-600 transition-colors"
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </article>
      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[#0047AB] to-blue-900 text-white relative overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[150%] bg-gradient-to-br from-[#00C896]/20 to-transparent -rotate-12 blur-3xl"></div>
          <div className="absolute top-[20%] -right-[10%] w-[40%] h-[100%] bg-gradient-to-bl from-[#FF6B6B]/20 to-transparent rotate-12 blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Let's discuss how we can help you implement the strategies discussed in this article to scale your operations.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-[#FFD700] text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-colors flex items-center justify-center space-x-2 shadow-xl hover:shadow-[#FFD700]/20"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/services"
                className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors backdrop-blur-sm"
              >
                View Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-24 bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Related Articles</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-[#0047AB] to-[#00C896] mx-auto rounded-full"></div>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView={isHydrated ? "animate" : "initial"}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {relatedPosts.map((relatedPost) => (
                <motion.article
                  key={relatedPost.id}
                  variants={fadeInUp}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col h-full border border-gray-100"
                >
                  <Link href={`/blog/${relatedPost.slug}`} className="flex flex-col h-full">
                    <div className="relative h-56 overflow-hidden">
                      {/* Using the static placeholder image like main blog page */}
                      <Image
                        src={relatedPost.image || 'https://placehold.co/400x250.png'}
                        alt={relatedPost.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Decorative Shapes based on accent colors */}
                      <div
                        className="absolute top-0 right-0 w-32 h-32 opacity-80"
                        style={{
                          background: `radial-gradient(circle at top right, ${relatedPost.accentColors?.top || '#0047AB'}, transparent 70%)`
                        }}
                      />
                      <div
                        className="absolute bottom-0 left-0 w-40 h-40 opacity-80"
                        style={{
                          background: `radial-gradient(circle at bottom left, ${relatedPost.accentColors?.bottom || '#00C896'}, transparent 70%)`
                        }}
                      />

                      <div className="absolute top-4 left-4">
                        <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold text-gray-900 uppercase tracking-wider shadow-sm">
                          {relatedPost.category}
                        </span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    <div className="p-8 flex flex-col flex-grow">
                      <div className="flex items-center space-x-4 text-xs font-medium text-gray-500 mb-4 uppercase tracking-wide">
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1.5 text-[#0047AB]" />
                          {relatedPost.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1.5 text-[#00C896]" />
                          {relatedPost.readTime || relatedPost.read_time || '5 min read'}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#0047AB] transition-colors line-clamp-2">
                        {relatedPost.title}
                      </h3>

                      <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3 text-sm flex-grow">
                        {relatedPost.excerpt}
                      </p>

                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                        <div className="font-bold text-[#0047AB] flex items-center group-hover:text-[#FF6B6B] transition-colors">
                          Read Case Study
                          <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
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


    </main>
  );
}
