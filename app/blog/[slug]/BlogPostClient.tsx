'use client';

import { useState, useEffect, useRef } from 'react';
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
  CornerDownRight,
  ShieldCheck,
  Code2,
  Cpu
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { fetchFromApi } from '@/lib/api-client';
import { renderMarkdownToHtml } from '@/lib/markdown';
import { resolveBlogCTA, ResolvedBlogCTA } from '@/lib/blog-seo';
import HireModal, { HireModalContext } from '../../components/programmatic/HireModal';
import { getTechHireHref } from '../../utils/techHireLinks';

const parseMarkdownContent = (htmlContent: string, postCategory?: string, postSlug?: string, postMarket?: string[]): string => {
  if (!htmlContent) return '';

  let parsed = renderMarkdownToHtml(htmlContent);

  // Strip a duplicate leading <h1> if the markdown starts with `# Title`,
  // and demote any remaining body <h1> tags to <h2> so each post has strictly 1 <h1>.
  parsed = parsed
    .replace(/^\s*<h1\b[^>]*>[\s\S]*?<\/h1>\s*/i, '')
    .replace(/<(\/?)h1\b([^>]*)>/gi, '<$1h2$2>');

  // Wrap tables in responsive horizontal scroll wrapper if not already wrapped
  if (!parsed.includes('overflow-x-auto')) {
    parsed = parsed.replace(
      /<table\b([^>]*)>([\s\S]*?)<\/table>/gi,
      '<div class="overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm not-prose"><table$1 style="margin:0;border:none;">$2</table></div>'
    );
  }

  // Inject ids into H2 headings for Table of Contents smooth scrolling if missing
  const usedIds = new Set<string>();
  parsed = parsed.replace(
    /<h2([^>]*)>([\s\S]*?)<\/h2>/gi,
    (orig, attrs, text) => {
      if (attrs.includes('id=')) return orig;
      const cleanText = text.replace(/<[^>]*>/g, '').trim();
      let id = cleanText.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      if (!id) id = `section-${usedIds.size + 1}`;
      if (usedIds.has(id)) {
        id = `${id}-${usedIds.size + 1}`;
      }
      usedIds.add(id);
      const cleanedAttrs = attrs.replace(/\s*class="[^"]*"/i, '').trim();
      const attrSuffix = cleanedAttrs ? ` ${cleanedAttrs}` : '';
      return `<h2 id="${id}" class="scroll-mt-28"${attrSuffix}>${text}</h2>`;
    }
  );

  // Count total H2s so contextual advisory CTA only appears midway through full-length articles
  const totalH2s = (parsed.match(/<h2\b/gi) || []).length;
  const targetH2Index = totalH2s >= 4 ? 3 : totalH2s === 3 ? 2 : -1;

  if (targetH2Index > 0) {
    const resolvedCTA = resolveBlogCTA(postCategory || '', postSlug || '', postMarket);
    const inArticle = resolvedCTA.inArticle;

    let h2Count = 0;
    parsed = parsed.replace(
      /<h2\b[^>]*>/gi,
      (match) => {
        h2Count++;
        if (h2Count === targetH2Index) {
          const highlightsBoxes = (inArticle.pitchHighlights || [])
            .map(
              (h) => `
              <div class="p-3 sm:p-3.5 rounded-2xl bg-white/[0.05] border border-white/10 flex items-start gap-2.5 shadow-sm">
                <span class="w-5 h-5 rounded-full bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-black text-xs flex-shrink-0 mt-0.5">✓</span>
                <span class="text-xs text-slate-200 font-medium leading-relaxed">${h}</span>
              </div>`
            )
            .join('');

          const adHtml = `
          <div class="my-10 p-6 sm:p-8 bg-gradient-to-br from-[#07162c] via-[#091b36] to-[#0d2244] text-white border border-blue-500/30 rounded-3xl shadow-2xl not-prose relative overflow-hidden">
            <div class="absolute -right-10 -top-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <!-- Header Row: Category Badge + Sub-badge + Status -->
            <div class="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div class="flex flex-wrap items-center gap-2">
                <span class="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black bg-[#E5A83B]/20 text-[#E5A83B] border border-[#E5A83B]/40 tracking-widest uppercase">
                  ${inArticle.badge}
                </span>
                <span class="text-xs text-slate-300 font-medium">${inArticle.subBadge}</span>
              </div>
              <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 rounded-full">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>24-48h Scoping</span>
              </span>
            </div>

            <!-- Main Pitch: Headline + Body -->
            <div class="relative z-10 pt-4 space-y-2.5">
              <h4 class="text-xl sm:text-2xl font-black text-white leading-tight tracking-tight">
                ${inArticle.title}
              </h4>
              <p class="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-3xl">
                ${inArticle.description}
              </p>
            </div>

            <!-- Deliverables / Highlight Cards -->
            ${highlightsBoxes ? `
            <div class="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2.5 my-5">
              ${highlightsBoxes}
            </div>` : ''}

            <!-- Action Bar Footer -->
            <div class="relative z-10 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3.5">
              <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a href="${inArticle.primaryButtonHref}" data-analytics-event="blog_cta_click" class="hire-trigger-btn px-6 py-3.5 bg-[#E5A83B] hover:bg-[#D4972A] text-slate-950 hover:text-black rounded-xl font-black text-xs uppercase tracking-wider transition-all whitespace-nowrap shadow-lg shadow-amber-900/40 cursor-pointer text-center flex items-center justify-center gap-2 hover:-translate-y-0.5">
                  <span>${inArticle.primaryButtonText}</span>
                </a>
                <a href="https://wa.me/254707615535?text=${encodeURIComponent(inArticle.whatsappMessage)}" target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_click" class="px-5 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer text-center flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5">
                  <span>Chat on WhatsApp →</span>
                </a>
              </div>
              <span class="text-[11px] text-slate-400 font-medium text-center sm:text-right">
                ⚡ Direct engineer consultation • Zero obligation
              </span>
            </div>
          </div>
          `;
          return adHtml + match;
        }
        return match;
      }
    );
  }

  return parsed;
};

const getReadTime = (content: string, configuredReadTime?: string): string => {
  if (configuredReadTime && configuredReadTime !== '5 min read' && configuredReadTime.trim() !== '') {
    return configuredReadTime;
  }
  if (!content) return '4 min read';
  const textOnly = content.replace(/<[^>]*>/g, '').trim();
  if (!textOnly) return '4 min read';
  const words = textOnly.split(/\s+/).filter(Boolean).length;
  const time = Math.max(1, Math.ceil(words / 220));
  return `${time} min read`;
};

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  market?: string[];
  canonical_url?: string;
  canonicalUrl?: string;
  primary_keyword?: string;
  primaryKeyword?: string;
  secondary_keywords?: string[];
  secondaryKeywords?: string[];
  search_intent?: string;
  searchIntent?: string;
  open_graph_title?: string;
  openGraphTitle?: string;
  open_graph_description?: string;
  openGraphDescription?: string;
  featured_image_alt?: string;
  featuredImageAlt?: string;
  publish_date?: string;
  publishDate?: string;
  date_modified?: string;
  dateModified?: string;
  author?: {
    name: string;
    role?: string;
    bio: string;
    avatar: string;
    social: {
      twitter: string;
      linkedin: string;
      github?: string;
    };
  };
  author_name?: string;
  date: string;
  created_at?: string;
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

  // HireModal state
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<HireModalContext>({
    title: 'Principal Systems Architect Consultation',
    category: post.category || 'Custom Software Development',
    suggestedScope: `Technical advisory on ${post.title}`,
  });

  const openHireModal = (customScope?: string) => {
    setModalContext({
      title: 'Principal Systems Architect Consultation',
      category: post.category || 'Custom Software Development',
      suggestedScope: customScope || `Consultation on: ${post.title}`,
    });
    setIsHireModalOpen(true);
  };

  const articleContentRef = useRef<HTMLDivElement>(null);

  // Comments & stats state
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

  // Form states
  const [cmtName, setCmtName] = useState('');
  const [cmtEmail, setCmtEmail] = useState('');
  const [cmtContent, setCmtContent] = useState('');
  const [submittingCmt, setSubmittingCmt] = useState(false);
  const [cmtMessage, setCmtMessage] = useState('');

  // Event listener for in-article CTAs
  useEffect(() => {
    const el = articleContentRef.current;
    if (!el) return;

    const handleArticleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('[data-hire-trigger="true"]') || target.classList.contains('hire-trigger-btn')) {
        e.preventDefault();
        openHireModal('Article In-Line Advisory Request');
      }
    };

    el.addEventListener('click', handleArticleClick);
    return () => el.removeEventListener('click', handleArticleClick);
  }, [post.title]);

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
    const contentToScan = renderMarkdownToHtml(post.content);

    const regex = /<h2\b[^>]*>([\s\S]*?)<\/h2>/gi;
    const matches: { id: string; text: string }[] = [];
    const usedIds = new Set<string>();
    let match;

    while ((match = regex.exec(contentToScan)) !== null) {
      const text = match[1].replace(/<[^>]*>/g, '').trim();
      if (!text) continue;
      let id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      if (!id) id = `section-${usedIds.size + 1}`;
      if (usedIds.has(id)) {
        id = `${id}-${usedIds.size + 1}`;
      }
      usedIds.add(id);
      matches.push({ id, text });
    }
    setHeadings(matches);
  }, [post.content]);

  // Track scroll progress for reading indicator
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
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
      } catch (e) {}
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

  // 1. Increment page views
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

  // 2. Fetch approved comments for this specific post
  const fetchApprovedComments = () => {
    const postIdentifier = post.id || post.slug;
    if (!postIdentifier) return;
    setLoadingComments(true);
    fetchFromApi<any[]>(`/api/comments?post_id=${post.id || ''}&slug=${post.slug || ''}&status=approved`)
      .then(res => {
        if (res.success && Array.isArray(res.data)) {
          // Strict defensive filter: only accept real comment rows matching this post
          const validComments = res.data.filter((c: any) => {
            if (!c || typeof c !== 'object') return false;
            // Exclude any raw blog post objects (which have slug + title + excerpt instead of post_id)
            if ('excerpt' in c && 'category' in c && !('post_id' in c)) return false;
            if (!c.author_name && !c.content) return false;
            if (post.slug && c.post_slug && c.post_slug !== post.slug) return false;
            if (post.id && c.post_id && String(c.post_id) !== String(post.id) && String(c.post_id) !== post.slug) return false;
            return true;
          });
          setComments(validComments);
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
  }, [post.id, post.slug]);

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
        setCmtMessage('Thank you! Your comment has been submitted and is awaiting engineering review.');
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

  const authorAvatar = post.author?.avatar;
  const isImageAvatar = authorAvatar && (authorAvatar.startsWith('/') || authorAvatar.startsWith('http'));

  const shareUrl = typeof window !== 'undefined' ? window.location.href : `https://www.bitworkske.com/blog/${post.slug}`;

  const displayDate = post.date && post.date.trim() !== ''
    ? post.date
    : (post.created_at ? new Date(post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Recently updated');

  return (
    <>
      {/* Top Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3.5px] bg-gradient-to-r from-[#0047AB] via-[#00C896] to-blue-400 z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Hero / Header Section */}
      <section className="relative pt-32 pb-20 bg-slate-950 text-white overflow-hidden">
        {/* Subtle architectural grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }}
        />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Top Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Link
                  href={backUrl}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-1.5 rounded-full border border-slate-700 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back to Blog</span>
                </Link>
                <span className="text-slate-600 text-xs hidden sm:inline">/</span>
                <Link
                  href={`/blog/category/${encodeURIComponent(post.category.toLowerCase())}`}
                  className="text-xs text-slate-400 hover:text-blue-400 transition-colors font-medium hidden sm:inline"
                >
                  {post.category}
                </Link>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/blog/category/${encodeURIComponent(post.category.toLowerCase())}`}
                  className="px-3 py-1 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-400 text-xs font-bold rounded-full uppercase tracking-wider transition-colors"
                >
                  {post.category}
                </Link>
                {post.featured && (
                  <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold rounded-full flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    Featured
                  </span>
                )}
              </div>
            </div>

            {/* Article Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight">
              {post.title}
            </h1>

            {/* Article Excerpt */}
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-normal max-w-4xl">
              {post.excerpt}
            </p>

            {/* Author & Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-800">
              <div className="flex items-center gap-3.5">
                {isImageAvatar ? (
                  <Image
                    src={authorAvatar}
                    alt={post.author?.name || 'Author'}
                    width={44}
                    height={44}
                    className="w-11 h-11 rounded-full object-cover border-2 border-blue-500/40"
                    unoptimized
                  />
                ) : (
                  <div className="w-11 h-11 bg-gradient-to-br from-[#0047AB] to-[#00C896] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
                    {(post.author?.name || post.author_name || 'BW')[0].toUpperCase()}
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-white font-semibold text-sm">{post.author?.name || post.author_name || 'Hezron Okoko'}</p>
                    <ShieldCheck className="w-4 h-4 text-[#00C896]" />
                  </div>
                  <p className="text-xs text-slate-400">{post.author?.role || 'Principal Systems Architect'}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-slate-400 text-xs sm:text-sm font-medium">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  <span>{displayDate}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-500" />
                  <span>{getReadTime(post.content, post.readTime || post.read_time)}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-slate-500" />
                  <span>{views.toLocaleString()} views</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content & Sidebar Grid */}
      <article className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Sticky Share Bar (Desktop) */}
            <div className="hidden lg:block lg:col-span-1">
              <div className="sticky top-28 flex flex-col items-center gap-3.5">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-widest [writing-mode:vertical-lr] rotate-180 mb-2">Share</span>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-50 border border-slate-200 text-slate-600 rounded-full flex items-center justify-center hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-all shadow-sm"
                  title="Share on LinkedIn"
                  aria-label="Share on LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-50 border border-slate-200 text-slate-600 rounded-full flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all shadow-sm"
                  title="Share on X / Twitter"
                  aria-label="Share on X"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-50 border border-slate-200 text-slate-600 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-sm"
                  title="Share on Facebook"
                  aria-label="Share on Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(`Check out this engineering article from BitWorks: ${shareUrl}`)}`}
                  className="w-10 h-10 bg-slate-50 border border-slate-200 text-slate-600 rounded-full flex items-center justify-center hover:bg-[#00C896] hover:text-white hover:border-[#00C896] transition-all shadow-sm"
                  title="Share via Email"
                  aria-label="Share via Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Center Content Column */}
            <div className="lg:col-span-7 min-w-0">
              {/* Rendered HTML Content */}
              <div
                ref={articleContentRef}
                className="blog-prose max-w-none w-full break-words"
                dangerouslySetInnerHTML={{ __html: parseMarkdownContent(post.content, post.category, post.slug, post.market) }}
              />

              {/* Strategic Commercial Conversion Block */}
              {(() => {
                const ctaInfo = resolveBlogCTA(post.category, post.slug, post.market);
                const finalCta = ctaInfo.finalCta;
                return (
                  <div className="mt-12 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#07162c] via-[#091b36] to-[#0d2244] text-white border border-[#162D58] relative overflow-hidden shadow-2xl not-prose">
                    <div className="relative z-10 space-y-4">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-[#E5A83B]/20 text-[#E5A83B] border border-[#E5A83B]/30">
                          {finalCta.badge}
                        </span>
                        <span className="text-xs text-slate-400">BitWorks Client Acquisition</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
                        {finalCta.headline}
                      </h3>
                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
                        {finalCta.description}
                      </p>
                      <div className="pt-2 flex flex-wrap items-center gap-4">
                        <Link
                          href={finalCta.buttonHref}
                          data-analytics-event="blog_cta_click"
                          className="px-7 py-3.5 bg-[#E5A83B] hover:bg-[#D4972A] text-slate-950 hover:text-black font-black rounded-xl text-xs uppercase tracking-wider transition-all shadow-md shadow-amber-900/40 flex items-center gap-2 hover:-translate-y-0.5"
                        >
                          <span>{finalCta.buttonText}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <a
                          href={finalCta.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-analytics-event="whatsapp_click"
                          className="px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all flex items-center gap-2 hover:-translate-y-0.5"
                        >
                          <span>{finalCta.whatsappText}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Mobile Share Bar */}
              <div className="lg:hidden mt-10 py-6 border-t border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Share this article:</span>
                <div className="flex space-x-2.5">
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-slate-50 text-slate-600 border border-slate-200 rounded-full flex items-center justify-center hover:bg-blue-700 hover:text-white transition-all"
                    aria-label="Share on LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-slate-50 text-slate-600 border border-slate-200 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all"
                    aria-label="Share on X"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-slate-50 text-slate-600 border border-slate-200 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all"
                    aria-label="Share on Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(shareUrl)}`}
                    className="w-9 h-9 bg-slate-50 text-slate-600 border border-slate-200 rounded-full flex items-center justify-center hover:bg-[#00C896] hover:text-white transition-all"
                    aria-label="Share via Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Comments Section */}
              <div className="mt-16 pt-12 border-t border-slate-200 space-y-10">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
                    <MessageSquare className="w-6 h-6 text-[#0047AB]" />
                    Engineering Discussion ({comments.length})
                  </h3>
                  <span className="text-xs text-slate-400 font-medium">Peer-reviewed technical forum</span>
                </div>

                {/* Comment Form */}
                <form id="comment-form" onSubmit={handleCommentSubmit} className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-sm font-bold text-slate-900 block">
                        {replyToCommentId ? `Replying to ${replyToAuthorName}` : 'Add your technical insight or question'}
                      </span>
                      <p className="text-xs text-slate-500 mt-0.5">Your email address will not be published. Moderated for quality.</p>
                    </div>
                    {replyToCommentId && (
                      <button
                        type="button"
                        onClick={() => {
                          setReplyToCommentId(null);
                          setReplyToAuthorName('');
                        }}
                        className="px-3 py-1 bg-red-50 border border-red-200 text-red-600 rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-red-100 cursor-pointer self-start sm:self-auto"
                      >
                        ✕ Cancel Reply
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={cmtName}
                        onChange={(e) => setCmtName(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0047AB] focus:border-transparent transition-all"
                        placeholder="e.g. Dennis Mutua"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block">Work Email *</label>
                      <input
                        type="email"
                        required
                        value={cmtEmail}
                        onChange={(e) => setCmtEmail(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0047AB] focus:border-transparent transition-all"
                        placeholder="dennis@company.co.ke"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">Technical Comment *</label>
                    <textarea
                      required
                      value={cmtContent}
                      onChange={(e) => setCmtContent(e.target.value)}
                      rows={4}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0047AB] focus:border-transparent transition-all resize-none"
                      placeholder="Share your architecture perspective, benchmarks, or question..."
                    />
                  </div>

                  {cmtMessage && (
                    <div className={`text-xs font-semibold ${cmtMessage.includes('Failed') ? 'text-red-600 bg-red-50 px-4 py-2.5 rounded-xl border border-red-200' : 'text-emerald-700 bg-emerald-50 px-4 py-2.5 rounded-xl border border-emerald-200'}`}>
                      {cmtMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submittingCmt}
                    className="px-6 py-3 rounded-full bg-[#0047AB] hover:bg-blue-700 text-white font-bold text-xs tracking-wider uppercase transition-all shadow-md shadow-blue-900/10 cursor-pointer disabled:opacity-50"
                  >
                    {submittingCmt ? 'Submitting...' : 'Post Comment'}
                  </button>
                </form>

                {/* Comments List */}
                {loadingComments ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="w-6 h-6 rounded-full border-2 border-[#0047AB]/20 border-t-2 border-t-[#0047AB] animate-spin" />
                  </div>
                ) : comments.length === 0 ? (
                  <div className="text-center py-8 bg-slate-50 rounded-2xl border border-slate-200">
                    <p className="text-sm text-slate-500 italic">No comments yet. Be the first engineer to share your perspectives!</p>
                  </div>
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
                                <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2.5">
                                      <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center border border-slate-200">
                                        {(cmt.author_name || 'Anonymous')[0]?.toUpperCase()}
                                      </div>
                                      <span className="text-sm font-bold text-slate-900">{cmt.author_name || 'Anonymous'}</span>
                                      <span className="text-[11px] text-slate-400 font-mono">
                                        {cmt.created_at ? new Date(cmt.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}
                                      </span>
                                    </div>
                                  </div>
                                  <p className="text-sm text-slate-700 leading-relaxed break-words whitespace-pre-line">{cmt.content}</p>

                                  <div className="flex items-center gap-3 pt-3 border-t border-slate-100 mt-1">
                                    <button
                                      onClick={() => handleLikeComment(cmt.id)}
                                      className={`flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl border transition-all cursor-pointer focus:outline-none
                                        ${likedComments.includes(cmt.id)
                                          ? 'bg-blue-50 border-blue-200 text-[#0047AB]'
                                          : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-100'}`}
                                    >
                                      <ThumbsUp className="w-3.5 h-3.5" />
                                      <span>{(cmt.likes || 0).toLocaleString()}</span>
                                    </button>

                                    <button
                                      onClick={() => {
                                        setReplyToCommentId(cmt.id);
                                        setReplyToAuthorName(cmt.author_name);
                                        document.getElementById('comment-form')?.scrollIntoView({ behavior: 'smooth' });
                                      }}
                                      className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-all cursor-pointer focus:outline-none"
                                    >
                                      <Reply className="w-3.5 h-3.5" />
                                      <span>Reply</span>
                                    </button>

                                    {replies.length > 0 && (
                                      <button
                                        onClick={() => toggleReplies(cmt.id)}
                                        className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all cursor-pointer focus:outline-none ml-auto"
                                      >
                                        <span>{isExpanded ? 'Hide Replies' : `Show Replies (${replies.length})`}</span>
                                      </button>
                                    )}
                                  </div>
                                </div>

                                {/* Nested Replies */}
                                {isExpanded && replies.map((reply: any) => (
                                  <div key={reply.id} className="ml-6 sm:ml-8 border-l-2 border-slate-200 pl-4 sm:pl-6 space-y-3 relative">
                                    <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col gap-2 shadow-sm">
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                          <CornerDownRight className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                          <span className="text-sm font-bold text-slate-900">{reply.author_name || 'Anonymous'}</span>
                                          <span className="text-[10px] text-slate-400 font-mono">
                                            {reply.created_at ? new Date(reply.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}
                                          </span>
                                        </div>
                                      </div>
                                      <p className="text-sm text-slate-700 leading-relaxed break-words whitespace-pre-line">{reply.content}</p>

                                      <div className="flex items-center justify-between pt-2 border-t border-slate-200 mt-1">
                                        <button
                                          onClick={() => handleLikeComment(reply.id)}
                                          className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl border transition-all cursor-pointer focus:outline-none
                                            ${likedComments.includes(reply.id)
                                              ? 'bg-blue-50 border-blue-200 text-[#0047AB]'
                                              : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'}`}
                                        >
                                          <ThumbsUp className="w-3.5 h-3.5" />
                                          <span>{(reply.likes || 0).toLocaleString()}</span>
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            );
                          })}

                          {topLevelComments.length > visibleCommentsCount && (
                            <div className="flex justify-center pt-4">
                              <button
                                onClick={() => setVisibleCommentsCount(prev => prev + 5)}
                                className="px-6 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm"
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

            {/* Right Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              <div className="sticky top-24 space-y-8">
                {/* Table of Contents */}
                {headings.length > 0 && (
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                    <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#0047AB]" />
                      Table of Contents
                    </h3>
                    <ul className="space-y-2">
                      {headings.map((heading) => (
                        <li key={heading.id}>
                          <a
                            href={`#${heading.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              document.getElementById(heading.id)?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="text-xs text-slate-600 hover:text-[#0047AB] transition-colors leading-relaxed block border-l-2 border-transparent hover:border-blue-500 pl-3 -ml-0.5 font-medium"
                          >
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Dynamic Pitch-Driven Sidebar Conversion Card */}
                {(() => {
                  const resolvedCTA = resolveBlogCTA(post.category, post.slug, post.market);
                  const inArticle = resolvedCTA.inArticle;
                  return (
                    <div className="bg-gradient-to-br from-[#07162c] via-[#091b36] to-[#0d2244] text-white p-7 rounded-3xl border-2 border-blue-500/30 shadow-xl relative overflow-hidden flex flex-col gap-4 not-prose">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
                      <div className="space-y-1.5 relative z-10">
                        <span className="text-[9px] font-bold tracking-widest bg-amber-400/20 text-amber-300 border border-amber-400/40 px-2.5 py-0.5 rounded-full uppercase">
                          {inArticle.sidebarBadge || inArticle.badge}
                        </span>
                        <h4 className="text-lg font-black text-white leading-snug">
                          {inArticle.sidebarHeadline}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed relative z-10">
                        {inArticle.sidebarBody}
                      </p>
                      <div className="space-y-2 pt-1 relative z-10">
                        <Link
                          href={inArticle.sidebarButtonHref || inArticle.primaryButtonHref}
                          data-analytics-event="blog_sidebar_cta_click"
                          className="w-full py-3 bg-[#E5A83B] hover:bg-[#D4972A] text-slate-950 font-black text-xs uppercase tracking-wider transition-all text-center rounded-xl shadow-lg shadow-amber-900/30 block"
                        >
                          {inArticle.sidebarButtonText}
                        </Link>
                        <a
                          href={`https://wa.me/254707615535?text=${encodeURIComponent(inArticle.whatsappMessage)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-analytics-event="whatsapp_click"
                          className="w-full py-2.5 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 rounded-xl font-bold text-[11px] uppercase tracking-wider transition-all text-center flex items-center justify-center gap-1.5"
                        >
                          <span>Chat on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  );
                })()}

                {/* About Author Card */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-slate-400 mb-5">
                    About the Author
                  </h3>
                  <div className="flex flex-col items-center text-center">
                    {isImageAvatar ? (
                      <Image
                        src={authorAvatar}
                        alt={post.author?.name || 'Author'}
                        width={72}
                        height={72}
                        className="w-18 h-18 rounded-full object-cover border-2 border-blue-500/30 mb-3 shadow-md"
                        unoptimized
                      />
                    ) : (
                      <div className="w-18 h-18 bg-gradient-to-br from-[#0047AB] to-[#00C896] rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md mb-3">
                        {(post.author?.name || post.author_name || 'BW')[0].toUpperCase()}
                      </div>
                    )}
                    <h4 className="font-bold text-slate-900 text-base">{post.author?.name || post.author_name || 'Hezron Okoko'}</h4>
                    <p className="text-xs font-medium text-[#0047AB] mb-3">{post.author?.role || 'Principal Systems Architect'}</p>
                    <p className="text-slate-600 text-xs leading-relaxed mb-5">
                      {post.author?.bio || 'Lead Systems Architect & Principal Consultant at BitWorks, specializing in distributed systems, fintech payment rails, and enterprise cloud architecture.'}
                    </p>
                    <div className="flex items-center space-x-3">
                      <a
                        href={post.author?.social?.twitter || 'https://x.com/hezronokoko'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-black hover:bg-slate-200 transition-colors"
                        title="Author on Twitter"
                        aria-label="Author Twitter profile"
                      >
                        <Twitter className="w-4 h-4" />
                      </a>
                      <a
                        href={post.author?.social?.linkedin || 'https://linkedin.com/in/hezronokoko'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-blue-700 hover:bg-slate-200 transition-colors"
                        title="Author on LinkedIn"
                        aria-label="Author LinkedIn profile"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Article Tags & Internal Hire Links */}
                {postTagsList.length > 0 && (
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                    <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <Tag className="w-4 h-4 text-[#0047AB]" />
                      Related Technologies & Skills
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {postTagsList.map((tag: string, index: number) => {
                        const hireHref = getTechHireHref(tag);
                        return (
                          <Link
                            key={index}
                            href={hireHref}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-slate-700 border border-slate-200 rounded-lg text-xs font-medium hover:border-[#0047AB] hover:text-[#0047AB] hover:bg-blue-50/50 transition-all shadow-2xs"
                          >
                            <span>{tag}</span>
                            <ArrowRight className="w-3 h-3 text-slate-400" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Consultative Bottom CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#0047AB] to-blue-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`, backgroundSize: '24px 24px' }} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-white border border-white/20 backdrop-blur-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00C896]" />
              Direct Engineering Consultation
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Ready to Architect Your Next Production System?
            </h2>
            <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
              Schedule a 30-minute discovery call directly with a senior BitWorks engineer to assess your stack, validate architecture, or scale your development team.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button
                type="button"
                onClick={() => openHireModal('Bottom Article Consultation Request')}
                className="bg-white text-[#0047AB] px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-blue-50 transition-all flex items-center justify-center space-x-2 shadow-xl cursor-pointer"
              >
                <span>Book Technical Discovery Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/portfolio"
                className="border border-white/30 text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-white/10 transition-colors backdrop-blur-sm flex items-center justify-center"
              >
                Explore Production Case Studies
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Engineering Insights */}
      {relatedPosts.length > 0 && (
        <section className="py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0047AB]">Continue Reading</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">Related Engineering Articles</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <article
                  key={relatedPost.id}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col group"
                >
                  <Link href={`/blog/${relatedPost.slug}`} className="flex flex-col h-full">
                    <div className="relative h-48 bg-slate-100 overflow-hidden">
                      <Image
                        src={relatedPost.image || 'https://placehold.co/600x350.png'}
                        alt={relatedPost.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-md text-[11px] font-bold text-slate-900 uppercase tracking-wide">
                          {relatedPost.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                        <span>{relatedPost.date || (relatedPost.created_at ? new Date(relatedPost.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent')}</span>
                        <span>•</span>
                        <span>{getReadTime(relatedPost.content, relatedPost.readTime || relatedPost.read_time)}</span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0047AB] transition-colors line-clamp-2 mb-2">
                        {relatedPost.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                        {relatedPost.excerpt}
                      </p>

                      <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0047AB]">
                        <span>Read Technical Article</span>
                        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Interactive HireModal for consultative engagement */}
      <HireModal
        isOpen={isHireModalOpen}
        onClose={() => setIsHireModalOpen(false)}
        context={modalContext}
      />
    </>
  );
}
