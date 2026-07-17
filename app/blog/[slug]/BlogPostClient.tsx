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
  MessageSquare,
  ThumbsUp,
  Reply,
  CornerDownRight
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { fetchFromApi } from '@/lib/api-client';

const parseMarkdownContent = (htmlContent: string): string => {
  if (!htmlContent) return '';
  // Replace ![alt](url) with <img src="url" alt="alt" />
  let parsed = htmlContent.replace(
    /!\[([^\]]*)\]\(([^)]+)\)/g,
    '<img src="$2" alt="$1" class="rounded-3xl border border-gray-100 my-8 w-full object-cover max-h-[500px]" />'
  );
  // Also parse markdown links: [text](url) -> <a href="url">text</a>
  parsed = parsed.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" class="text-[#0047AB] hover:underline hover:text-[#FF6B6B]" target="_blank" rel="noopener noreferrer">$1</a>'
  );

  // Inject ids into H2 headings for Table of Contents smooth scrolling
  parsed = parsed.replace(
    /<h2>(.*?)<\/h2>/g,
    (match, text) => {
      const cleanText = text.replace(/<[^>]*>/g, '').trim();
      const id = cleanText.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return `<h2 id="${id}">${text}</h2>`;
    }
  );

  // Inject in-article sponsored ad banner before the second H2 heading
  let h2Count = 0;
  parsed = parsed.replace(
    /<h2 id="([^"]+)">/g,
    (match, id) => {
      h2Count++;
      if (h2Count === 2) {
        const adHtml = `
          <div class="my-10 p-6 sm:p-8 bg-gradient-to-br from-blue-50/70 via-indigo-50/40 to-transparent border border-blue-100 rounded-3xl flex flex-col md:flex-row items-center gap-6 justify-between shadow-sm hover:shadow-md transition-all duration-300">
            <div class="space-y-2 text-left">
              <span class="text-[9px] font-black uppercase tracking-widest text-[#0047AB] bg-blue-100/60 px-2 py-0.5 rounded-md">Featured Placement</span>
              <h4 class="text-base font-extrabold text-gray-900 leading-tight">Kenyan SME Growth OS (Notion Workspace)</h4>
              <p class="text-xs text-gray-600 max-w-lg leading-relaxed">Complete sales tracking ledger, KRA tax estimator, cashflow planner, and invoice templates custom built for Kenyan SMEs.</p>
            </div>
            <a href="/shop/sme-notion-os" class="px-5 py-3 bg-[#0047AB] hover:bg-[#0047AB]/90 text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap shadow-md shadow-blue-500/10">Get OS Template</a>
          </div>
        `;
        return adHtml + match;
      }
      return match;
    }
  );

  return parsed;
};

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
  const [views, setViews] = useState(post.views || 0);
  const [loadingComments, setLoadingComments] = useState(true);
  const [likedComments, setLikedComments] = useState<number[]>([]);
  const [replyToCommentId, setReplyToCommentId] = useState<number | null>(null);
  const [replyToAuthorName, setReplyToAuthorName] = useState('');
  const [expandedCommentIds, setExpandedCommentIds] = useState<number[]>([]);
  const [visibleCommentsCount, setVisibleCommentsCount] = useState(3);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [headings, setHeadings] = useState<{ id: string; text: string }[]>([]);
  const [backUrl, setBackUrl] = useState('/blog');

  // Referrer tracking for breadcrumbs back url
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const referrer = document.referrer;
      if (referrer) {
        try {
          const refUrl = new URL(referrer);
          if (refUrl.origin === window.location.origin && refUrl.pathname !== window.location.pathname && refUrl.pathname.startsWith('/blog')) {
            sessionStorage.setItem('blog_post_referrer', refUrl.pathname + refUrl.search);
            setBackUrl(refUrl.pathname + refUrl.search);
            return;
          }
        } catch (e) {}
      }
      
      const savedReferrer = sessionStorage.getItem('blog_post_referrer');
      if (savedReferrer) {
        setBackUrl(savedReferrer);
      }
    }
  }, []);

  const toggleReplies = (commentId: number) => {
    setExpandedCommentIds(prev =>
      prev.includes(commentId)
        ? prev.filter(id => id !== commentId)
        : [...prev, commentId]
    );
  };

  // Extract headings from post content for dynamic Table of Contents
  useEffect(() => {
    if (!post.content) return;
    const regex = /<h2>(.*?)<\/h2>/g;
    const matches: { id: string; text: string }[] = [];
    let match;
    while ((match = regex.exec(post.content)) !== null) {
      const text = match[1].replace(/<[^>]*>/g, '').trim();
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      matches.push({ id, text });
    }
    setHeadings(matches);
  }, [post.content]);

  // Track scroll progress for scroll indicator bar
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Load comment details & likes from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedName = localStorage.getItem('bitworks_comment_name') || '';
      const savedEmail = localStorage.getItem('bitworks_comment_email') || '';
      if (savedName) setCmtName(savedName);
      if (savedEmail) setCmtEmail(savedEmail);

      try {
        const liked = JSON.parse(localStorage.getItem('bitworks_liked_comments') || '[]');
        if (Array.isArray(liked)) {
          setLikedComments(liked);
        }
      } catch (e) { }
    }
  }, []);

  const handleLikeComment = async (commentId: number) => {
    if (likedComments.includes(commentId)) return;

    // Optimistic update
    setComments(prev => prev.map(c => c.id === commentId ? { ...c, likes: (c.likes || 0) + 1 } : c));
    const newLiked = [...likedComments, commentId];
    setLikedComments(newLiked);
    if (typeof window !== 'undefined') {
      localStorage.setItem('bitworks_liked_comments', JSON.stringify(newLiked));
    }

    try {
      await fetchFromApi('/api/comments/like', {
        method: 'POST',
        body: JSON.stringify({ id: commentId })
      });
    } catch (e) {
      console.error('Failed to register comment like:', e);
    }
  };
  const [cmtName, setCmtName] = useState('');
  const [cmtEmail, setCmtEmail] = useState('');
  const [cmtContent, setCmtContent] = useState('');
  const [submittingCmt, setSubmittingCmt] = useState(false);
  const [cmtMessage, setCmtMessage] = useState('');

  // 1. Increment page views on mount
  useEffect(() => {
    fetchFromApi<any>('/api/blog/view', {
      method: 'POST',
      body: JSON.stringify({ slug: post.slug })
    })
      .then(res => {
        if (res.success && typeof res.views === 'number') {
          setViews(res.views);
        } else {
          setViews(v => v + 1);
        }
      })
      .catch(err => {
        console.error('Failed to increment view count:', err);
        setViews(v => v + 1);
      });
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
          content: cmtContent,
          parent_id: replyToCommentId
        })
      });
      if (data.success) {
        if (typeof window !== 'undefined') {
          localStorage.setItem('bitworks_comment_name', cmtName);
          localStorage.setItem('bitworks_comment_email', cmtEmail);
        }
        setCmtContent('');
        setReplyToCommentId(null);
        setReplyToAuthorName('');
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
    <>
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3.5px] bg-gradient-to-r from-blue-500 via-[#00C896] to-[#0047AB] z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Blog Detail Header */}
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

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Breadcrumb */}
            <nav className="mb-8">
              <Link href={backUrl} className="text-white/80 hover:text-white transition-colors flex items-center space-x-2 inline-flex bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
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
                  {post.author?.avatar || (post.author_name || 'BitWorks')[0].toUpperCase()}
                </div>
                <div>
                  <p className="text-white font-medium text-sm">{post.author?.name || post.author_name || 'BitWorks'}</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 text-gray-300 text-sm">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>{getReadTime(post.content, post.readTime || post.read_time)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Eye className="w-4 h-4" />
                  <span>{views.toLocaleString()} views</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Sticky Share Bar (Desktop Only) */}
            <div className="hidden lg:block lg:col-span-1">
              <div className="sticky top-28 flex flex-col items-center gap-4">
                <span className="text-[9px] font-black uppercase text-gray-400 tracking-widest [writing-mode:vertical-lr] rotate-180 mb-2">Share</span>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=https://www.bitworkske.com/blog/${post.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white border border-gray-100 text-gray-400 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-sm cursor-pointer"
                  title="Share on Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=https://www.bitworkske.com/blog/${post.slug}&text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white border border-gray-100 text-gray-400 rounded-full flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all shadow-sm cursor-pointer"
                  title="Share on Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=https://www.bitworkske.com/blog/${post.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white border border-gray-100 text-gray-400 rounded-full flex items-center justify-center hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-all shadow-sm cursor-pointer"
                  title="Share on LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(`Check out this article: https://www.bitworkske.com/blog/${post.slug}`)}`}
                  className="w-10 h-10 bg-white border border-gray-100 text-gray-400 rounded-full flex items-center justify-center hover:bg-[#00C896] hover:text-white hover:border-[#00C896] transition-all shadow-sm cursor-pointer"
                  title="Share via Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="prose prose-lg max-w-none w-full prose-headings:text-gray-900 prose-a:text-[#0047AB] hover:prose-a:text-[#FF6B6B]"
                dangerouslySetInnerHTML={{ __html: parseMarkdownContent(post.content) }}
              />

              {/* Mobile Share Bar */}
              <div className="lg:hidden mt-8 py-6 border-t border-b border-gray-100 flex items-center justify-between">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Share this article:</span>
                <div className="flex space-x-3">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=https://www.bitworkske.com/blog/${post.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-gray-50 text-gray-500 border border-gray-100 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all cursor-pointer"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=https://www.bitworkske.com/blog/${post.slug}&text=${encodeURIComponent(post.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-gray-50 text-gray-500 border border-gray-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=https://www.bitworkske.com/blog/${post.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-gray-50 text-gray-500 border border-gray-100 rounded-full flex items-center justify-center hover:bg-blue-700 hover:text-white transition-all cursor-pointer"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(`Check out this article: https://www.bitworkske.com/blog/${post.slug}`)}`}
                    className="w-9 h-9 bg-gray-50 text-gray-500 border border-gray-100 rounded-full flex items-center justify-center hover:bg-[#00C896] hover:text-white transition-all cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Comments Section */}
              <div className="mt-16 pt-12 border-t border-gray-100 space-y-10">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <MessageSquare className="w-6 h-6 text-[#0047AB]" />
                  Comments ({comments.length})
                </h3>

                {/* Submit Form */}
                <form id="comment-form" onSubmit={handleCommentSubmit} className="bg-gray-50 p-6 sm:p-8 rounded-3xl border border-gray-100 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-sm font-bold text-gray-900 block">
                        {replyToCommentId ? 'Post a Reply' : 'Leave a comment'}
                      </span>
                      <p className="text-xs text-gray-500 mt-0.5">Your email address will not be published. Required fields are marked *</p>
                    </div>
                    {replyToCommentId && (
                      <button
                        type="button"
                        onClick={() => {
                          setReplyToCommentId(null);
                          setReplyToAuthorName('');
                        }}
                        className="px-3 py-1 bg-red-50 border border-red-200 text-red-500 rounded-xl text-[10px] font-black uppercase tracking-wider hover:bg-red-100 cursor-pointer self-start sm:self-auto"
                      >
                        ✕ Cancel Reply
                      </button>
                    )}
                  </div>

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
                    {(() => {
                      const topLevelComments = comments.filter(c => !c.parent_id);
                      const repliesByParentId = comments.reduce((acc, c) => {
                        if (c.parent_id) {
                          if (!acc[c.parent_id]) acc[c.parent_id] = [];
                          acc[c.parent_id].push(c);
                        }
                        return acc;
                      }, {} as Record<number, any[]>);

                      const visibleTopLevel = topLevelComments.slice(0, visibleCommentsCount);

                      return (
                        <div className="space-y-6">
                          {visibleTopLevel.map((cmt) => {
                            const replies = repliesByParentId[cmt.id] || [];
                            const isExpanded = expandedCommentIds.includes(cmt.id);

                            return (
                              <div key={cmt.id} className="space-y-4">
                                {/* Top Level Comment Card */}
                                <div className="bg-white border border-gray-100 p-6 rounded-2xl flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                      <span className="text-sm font-bold text-gray-900">{cmt.author_name}</span>
                                      <span className="text-[10px] text-gray-400 font-mono">
                                        {new Date(cmt.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                      </span>
                                    </div>
                                  </div>
                                  <p className="text-sm text-gray-700 leading-relaxed font-sans">{cmt.content}</p>

                                  {/* Actions Footer */}
                                  <div className="flex items-center gap-3 pt-2 border-t border-gray-50 mt-1">
                                    <button
                                      onClick={() => handleLikeComment(cmt.id)}
                                      className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl border transition-all cursor-pointer focus:outline-none
                                        ${likedComments.includes(cmt.id)
                                          ? 'bg-blue-50 border-blue-200 text-[#0047AB]'
                                          : 'bg-slate-50 border-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-100'}`}
                                    >
                                      <ThumbsUp className="w-3.5 h-3.5" />
                                      <span>{(cmt.likes || 0).toLocaleString()} Likes</span>
                                    </button>

                                    <button
                                      onClick={() => {
                                        setReplyToCommentId(cmt.id);
                                        setReplyToAuthorName(cmt.author_name);
                                        document.getElementById('comment-form')?.scrollIntoView({ behavior: 'smooth' });
                                      }}
                                      className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl border border-slate-100 bg-slate-50 text-slate-400 hover:text-slate-755 hover:bg-slate-100 transition-all cursor-pointer focus:outline-none"
                                    >
                                      <Reply className="w-3.5 h-3.5" />
                                      <span>Reply</span>
                                    </button>

                                    {replies.length > 0 && (
                                      <button
                                        onClick={() => toggleReplies(cmt.id)}
                                        className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl border border-slate-100 bg-slate-50 text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-all cursor-pointer focus:outline-none ml-auto"
                                      >
                                        <span>{isExpanded ? 'Hide Replies' : `Show Replies (${replies.length})`}</span>
                                      </button>
                                    )}
                                  </div>
                                </div>

                                {/* Nested Replies */}
                                {isExpanded && replies.map((reply: any) => (
                                  <div key={reply.id} className="ml-8 border-l-2 border-slate-100 pl-6 space-y-3 relative animate-fade-in">
                                    <div className="absolute -left-[25px] top-6 w-5 h-px bg-slate-200"></div>
                                    <div className="bg-slate-50/50 border border-slate-100 p-5 rounded-2xl flex flex-col gap-2 shadow-sm">
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                          <span className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                                            <CornerDownRight className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                            {reply.author_name}
                                          </span>
                                          <span className="text-[10px] text-gray-400 font-mono">
                                            {new Date(reply.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                          </span>
                                        </div>
                                      </div>
                                      <p className="text-sm text-gray-700 leading-relaxed font-sans">{reply.content}</p>

                                      <div className="flex items-center justify-between pt-2 border-t border-gray-100 mt-1">
                                        <button
                                          onClick={() => handleLikeComment(reply.id)}
                                          className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl border transition-all cursor-pointer focus:outline-none
                                            ${likedComments.includes(reply.id)
                                              ? 'bg-blue-50 border-blue-200 text-[#0047AB]'
                                              : 'bg-slate-50 border-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-100'}`}
                                        >
                                          <ThumbsUp className="w-3.5 h-3.5" />
                                          <span>{(reply.likes || 0).toLocaleString()} Likes</span>
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            );
                          })}

                          {topLevelComments.length > visibleCommentsCount && (
                            <div className="flex justify-center pt-6 border-t border-slate-50">
                              <button
                                onClick={() => setVisibleCommentsCount(prev => prev + 5)}
                                className="px-6 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-800 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer focus:outline-none shadow-sm"
                              >
                                Load More Comments
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="sticky top-24 space-y-8"
              >

                {/* Table of Contents */}
                {headings.length > 0 && (
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
                    <h3 className="font-bold text-gray-900">Table of Contents</h3>
                    <ul className="space-y-2.5">
                      {headings.map((heading) => (
                        <li key={heading.id}>
                          <a
                            href={`#${heading.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              document.getElementById(heading.id)?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="text-sm text-gray-600 hover:text-[#0047AB] transition-colors leading-relaxed block border-l-2 border-transparent hover:border-blue-500 pl-3 -ml-0.5 font-medium"
                          >
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Custom Native Sidebar Banner Ad */}
                <div className="bg-gradient-to-br from-[#0047AB] to-[#002D62] text-white p-6 rounded-3xl shadow-lg relative overflow-hidden flex flex-col gap-4">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-xl -mr-6 -mt-6"></div>
                  <div className="space-y-1">
                    <span className="text-[8px] font-bold tracking-widest bg-white/20 px-2 py-0.5 rounded uppercase">Sponsored Promotion</span>
                    <h4 className="text-base font-extrabold leading-tight">Need a High-Converting Web Solution?</h4>
                  </div>
                  <p className="text-xs text-blue-100 leading-relaxed">
                    Get custom e-commerce stores, automated billing systems, and Lipa na M-Pesa integrations built by BitWorks engineers.
                  </p>
                  <Link
                    href="/#contact"
                    className="mt-2 w-full py-2.5 bg-white text-[#0047AB] rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-blue-50 transition-all text-center"
                  >
                    Get Free Consultation
                  </Link>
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
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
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


    </>
  );
}
