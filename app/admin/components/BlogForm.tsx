// app/admin/components/BlogForm.tsx
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Save,
  Eye,
  Edit3,
  Upload,
  Sparkles,
  FileText,
  Bold,
  Italic,
  Link2,
  Quote,
  List,
  ListOrdered,
  Code,
  Image as ImageIcon,
  Minus,
  Search,
  CheckCircle2,
  AlertCircle,
  Download,
  ExternalLink,
  X,
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';
import { renderMarkdownToHtml, extractFrontmatter } from '@/lib/markdown';
import { ADMIN_ROUTES } from '@/lib/admin-routes';
import AdminPageHeader from './AdminPageHeader';
import MediaPickerModal, { type GalleryMediaItem } from './MediaPickerModal';

interface BlogFormProps {
  postId?: string;
}

const CATEGORY_OPTIONS = [
  'Web Development',
  'Custom Software Development',
  'Fintech & Integrations',
  'Product Engineering',
  'E-commerce & Retail',
  'Automation & Integration',
  'FinTech & Financial Services',
  'AI & Automation',
  'Local SEO & Marketing',
  'Mobile & Web Applications',
  'Hospitality & Website Design',
  'Data Analytics & AI',
  'Insights',
  'Development',
  'AI & ML',
  'Tips',
  'Success Stories',
];

const SEARCH_INTENT_OPTIONS = [
  'Commercial investigation',
  'Informational / commercial',
  'Informational',
  'Transactional',
];

export default function BlogForm({ postId }: BlogFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(Boolean(postId));
  const [dbId, setDbId] = useState<number | string | null>(null);

  // Core Content States
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [authorName, setAuthorName] = useState('Hezron Okoko');
  const [category, setCategory] = useState('Web Development');
  const [image, setImage] = useState('');
  const [featured, setFeatured] = useState(false);

  // Status & Tags
  const [status, setStatus] = useState<'draft' | 'published'>('draft');
  const [tags, setTags] = useState('');

  // SEO & SERP States
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [canonicalUrl, setCanonicalUrl] = useState('');
  const [primaryKeyword, setPrimaryKeyword] = useState('');
  const [secondaryKeywords, setSecondaryKeywords] = useState('');
  const [searchIntent, setSearchIntent] = useState('Commercial investigation');
  const [market, setMarket] = useState('Kenya, East Africa');
  const [openGraphTitle, setOpenGraphTitle] = useState('');
  const [openGraphDescription, setOpenGraphDescription] = useState('');
  const [featuredImageAlt, setFeaturedImageAlt] = useState('');
  const [dateModified, setDateModified] = useState(new Date().toISOString().split('T')[0]);

  // Modals & Editor UI State
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [rawMarkdownImport, setRawMarkdownImport] = useState('');
  const [importError, setImportError] = useState('');

  const [editorMode, setEditorMode] = useState<'write' | 'preview' | 'split'>('split');
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ text: string; tone?: 'ok' | 'err' } | null>(null);

  // App Visual Gallery integration
  const [imageError, setImageError] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [insertTarget, setInsertTarget] = useState<'featured' | 'editor'>('featured');
  const [quickGallery, setQuickGallery] = useState<GalleryMediaItem[]>([]);

  const showNotice = (text: string, tone: 'ok' | 'err' = 'ok') => {
    setMessage({ text, tone });
    setTimeout(() => setMessage(null), 3500);
  };

  useEffect(() => {
    setImageError(false);
  }, [image]);

  // Preload built-in quick-pick visuals from App Gallery for zero-upload cover selection
  useEffect(() => {
    fetchFromApi<any>('/api/admin/media')
      .then((res) => {
        const list = res.data || res.media;
        if (res.success && Array.isArray(list)) {
          const prioritized = [
            ...list.filter((i: GalleryMediaItem) => i.category === 'Blog Heroes'),
            ...list.filter((i: GalleryMediaItem) => i.category === 'Social OG Banners'),
            ...list.filter(
              (i: GalleryMediaItem) => i.category !== 'Blog Heroes' && i.category !== 'Social OG Banners'
            ),
          ];
          setQuickGallery(prioritized.slice(0, 8));
        }
      })
      .catch(() => {});
  }, []);

  // Pre-fill cover image if navigated from /admin/media?image=...&alt=...
  useEffect(() => {
    if (postId || typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const presetImg = params.get('image');
    const presetAlt = params.get('alt');
    if (presetImg) {
      setImage(presetImg);
      if (presetAlt) {
        setFeaturedImageAlt((prev) => prev || presetAlt);
      }
    }
  }, [postId]);

  // Fetch existing article on edit
  useEffect(() => {
    if (!postId) return;
    fetchFromApi<any>(`/api/blog?id=${encodeURIComponent(postId)}`)
      .then((resData) => {
        if (resData.success && resData.data) {
          const p = resData.data;
          setDbId(p.id);
          setTitle(p.title || '');
          setSlug(p.slug || '');
          setExcerpt(p.excerpt || '');
          setContent(p.content || '');
          setAuthorName(p.author_name || 'Hezron Okoko');
          setCategory(p.category || 'Web Development');
          setImage(p.image || '');
          setFeatured(p.featured === 1);
          setStatus(p.status || 'draft');
          setTags(p.tags || '');
          setMetaTitle(p.meta_title || '');
          setMetaDescription(p.meta_description || '');
          setCanonicalUrl(p.canonical_url || '');
          setPrimaryKeyword(p.primary_keyword || '');
          setSecondaryKeywords(
            Array.isArray(p.secondary_keywords)
              ? p.secondary_keywords.join(', ')
              : typeof p.secondary_keywords === 'string' && p.secondary_keywords.startsWith('[')
              ? (() => {
                  try {
                    return JSON.parse(p.secondary_keywords).join(', ');
                  } catch {
                    return p.secondary_keywords;
                  }
                })()
              : p.secondary_keywords || ''
          );
          setSearchIntent(p.search_intent || 'Commercial investigation');
          setMarket(
            Array.isArray(p.market)
              ? p.market.join(', ')
              : typeof p.market === 'string' && p.market.startsWith('[')
              ? (() => {
                  try {
                    return JSON.parse(p.market).join(', ');
                  } catch {
                    return p.market;
                  }
                })()
              : p.market || 'Kenya, East Africa'
          );
          setOpenGraphTitle(p.open_graph_title || '');
          setOpenGraphDescription(p.open_graph_description || '');
          setFeaturedImageAlt(p.featured_image_alt || '');
          setDateModified(p.date_modified || new Date().toISOString().split('T')[0]);
        }
        setFetching(false);
      })
      .catch((err) => {
        console.error('Failed to fetch post:', err);
        setFetching(false);
      });
  }, [postId]);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!postId) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
      setSlug(generatedSlug);
    }
  };

  const handleImportMarkdown = () => {
    if (!rawMarkdownImport.trim()) return;
    setImportError('');

    try {
      const { frontmatter, content: cleanBody } = extractFrontmatter(rawMarkdownImport);

      if (frontmatter.title) setTitle(frontmatter.title);
      if (frontmatter.slug) setSlug(frontmatter.slug);
      if (frontmatter.excerpt) setExcerpt(frontmatter.excerpt);
      if (frontmatter.category) setCategory(frontmatter.category);
      if (frontmatter.canonical_url || frontmatter.canonicalUrl) {
        setCanonicalUrl(frontmatter.canonical_url || frontmatter.canonicalUrl || '');
      }
      if (frontmatter.primary_keyword || frontmatter.primaryKeyword) {
        setPrimaryKeyword(frontmatter.primary_keyword || frontmatter.primaryKeyword || '');
      }
      if (frontmatter.secondary_keywords || frontmatter.secondaryKeywords) {
        const sec = frontmatter.secondary_keywords || frontmatter.secondaryKeywords;
        setSecondaryKeywords(Array.isArray(sec) ? sec.join(', ') : String(sec || ''));
      }
      if (frontmatter.search_intent || frontmatter.searchIntent) {
        setSearchIntent(frontmatter.search_intent || frontmatter.searchIntent || '');
      }
      if (frontmatter.market) {
        setMarket(Array.isArray(frontmatter.market) ? frontmatter.market.join(', ') : String(frontmatter.market));
      }
      if (frontmatter.seo_title || frontmatter.seoTitle || frontmatter.meta_title) {
        setMetaTitle(frontmatter.seo_title || frontmatter.seoTitle || frontmatter.meta_title || '');
      }
      if (frontmatter.meta_description || frontmatter.metaDescription) {
        setMetaDescription(frontmatter.meta_description || frontmatter.metaDescription || '');
      }
      if (frontmatter.open_graph_title || frontmatter.openGraphTitle) {
        setOpenGraphTitle(frontmatter.open_graph_title || frontmatter.openGraphTitle || '');
      }
      if (frontmatter.open_graph_description || frontmatter.openGraphDescription) {
        setOpenGraphDescription(frontmatter.open_graph_description || frontmatter.openGraphDescription || '');
      }
      if (frontmatter.featured_image_alt || frontmatter.featuredImageAlt) {
        setFeaturedImageAlt(frontmatter.featured_image_alt || frontmatter.featuredImageAlt || '');
      }
      if (frontmatter.tags) {
        setTags(Array.isArray(frontmatter.tags) ? frontmatter.tags.join(', ') : String(frontmatter.tags));
      }
      if (frontmatter.author) {
        setAuthorName(String(frontmatter.author).replace(/,\s*BitWorks/i, ''));
      }

      setContent(cleanBody);
      setImportModalOpen(false);
      setRawMarkdownImport('');
      showNotice('Markdown & SEO frontmatter imported.');
    } catch (err: any) {
      setImportError(err.message || 'Failed to parse frontmatter YAML.');
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', 'blog');

    try {
      const data = await fetchFromApi<any>('/api/admin/media', {
        method: 'POST',
        body: formData,
      });
      if (data.success && data.url) {
        setImage(data.url);
        if (!featuredImageAlt) {
          setFeaturedImageAlt(file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' '));
        }
        showNotice('Image uploaded and attached.');
      } else {
        showNotice(data.error || 'Upload failed.', 'err');
      }
    } catch (err: any) {
      showNotice(err.message || 'Upload error.', 'err');
    } finally {
      setUploading(false);
    }
  };

  const insertFormatting = (before: string, after: string = '') => {
    const textarea = document.getElementById('editor-textarea') as HTMLTextAreaElement | null;
    if (!textarea) {
      setContent((prev) => `${prev}${before}${after}`);
      return;
    }

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selected = text.substring(start, end);
    const replacement = before + selected + after;

    setContent(text.substring(0, start) + replacement + text.substring(end));

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, start + before.length + selected.length);
    }, 0);
  };

  const insertBlockFormatting = (
    prefix: string,
    mode: 'single' | 'lines' | 'ordered' | 'divider' = 'lines'
  ) => {
    const textarea = document.getElementById('editor-textarea') as HTMLTextAreaElement | null;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selected = text.substring(start, end);
    const lineStartIdx = text.lastIndexOf('\n', Math.max(0, start - 1)) + 1;
    const textBeforeOnLine = text.slice(lineStartIdx, start);

    if (mode === 'divider') {
      const leading = start === 0 ? '' : textBeforeOnLine.trim() === '' ? '\n' : '\n\n';
      const replacement = `${leading}---\n\n`;
      setContent(text.slice(0, start) + replacement + text.slice(end));
      setTimeout(() => {
        textarea.focus();
        const cursor = start + replacement.length;
        textarea.setSelectionRange(cursor, cursor);
      }, 0);
      return;
    }

    if (selected.includes('\n') && (mode === 'lines' || mode === 'ordered')) {
      const lines = selected.split('\n');
      let orderIndex = 1;
      const prefixed = lines
        .map((line) => {
          if (!line.trim()) return line;
          const marker = mode === 'ordered' ? `${orderIndex++}. ` : prefix;
          return `${marker}${line}`;
        })
        .join('\n');
      const leading = textBeforeOnLine.trim().length > 0 ? '\n' : '';
      const replacement = `${leading}${prefixed}`;
      setContent(text.slice(0, start) + replacement + text.slice(end));
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + leading.length, start + replacement.length);
      }, 0);
      return;
    }

    const needsNewline = textBeforeOnLine.trim().length > 0;
    const actualBefore = needsNewline ? `\n${prefix}` : prefix;
    insertFormatting(actualBefore, '');
  };

  const handleGalleryPick = (asset: GalleryMediaItem) => {
    if (insertTarget === 'featured') {
      setImage(asset.url);
      if (!featuredImageAlt) {
        setFeaturedImageAlt(asset.title || asset.name);
      }
      showNotice(`Cover image set from App Gallery (${asset.title || asset.name}).`);
    } else {
      const alt = asset.title || asset.name || 'BitWorks visual';
      insertFormatting(`![${alt}](${asset.url})\n`);
      showNotice(`Inserted gallery asset into article markdown.`);
    }
  };

  const handleSave = async (e: React.FormEvent, statusOverride?: 'draft' | 'published') => {
    e.preventDefault();
    if (!title || !slug || !content) {
      showNotice('Please complete title, slug, and article body.', 'err');
      return;
    }

    const currentStatus = statusOverride || status;
    setLoading(true);

    const targetId =
      dbId !== null && dbId !== undefined
        ? dbId
        : postId && !isNaN(Number(postId))
        ? Number(postId)
        : postId;

    const formattedSecondary = secondaryKeywords
      ? secondaryKeywords.split(',').map((s) => s.trim()).filter(Boolean)
      : [];

    const formattedMarket = market
      ? market.split(',').map((s) => s.trim()).filter(Boolean)
      : ['Kenya', 'East Africa'];

    const payload = {
      id: targetId,
      title,
      slug,
      excerpt,
      content,
      author_name: authorName,
      category,
      image,
      featured: featured ? 1 : 0,
      status: currentStatus,
      tags,
      meta_title: metaTitle || title,
      meta_description: metaDescription || excerpt,
      canonical_url: canonicalUrl || `https://www.bitworkske.com/blog/${slug}`,
      primary_keyword: primaryKeyword,
      secondary_keywords: formattedSecondary,
      search_intent: searchIntent,
      market: formattedMarket,
      open_graph_title: openGraphTitle || metaTitle || title,
      open_graph_description: openGraphDescription || metaDescription || excerpt,
      featured_image_alt: featuredImageAlt || title,
      date_modified: new Date().toISOString().split('T')[0],
    };

    try {
      const method = postId || dbId ? 'PUT' : 'POST';
      const data = await fetchFromApi('/api/blog', {
        method,
        body: JSON.stringify(payload),
      });
      if (data.success) {
        setStatus(currentStatus);
        router.push(ADMIN_ROUTES.blog);
      } else {
        showNotice(data.error || 'Failed to save changes.', 'err');
      }
    } catch (err: any) {
      showNotice(err.message || 'Server communication error.', 'err');
    } finally {
      setLoading(false);
    }
  };

  const seoTitleToDisplay = metaTitle || title || 'Article Headline';
  const metaDescToDisplay =
    metaDescription ||
    excerpt ||
    'Add a concise meta description to preview how Google displays your snippet.';
  const titleCharCount = seoTitleToDisplay.length;
  const descCharCount = metaDescToDisplay.length;

  const keywordChecklist = useMemo(() => {
    if (!primaryKeyword.trim()) return null;
    const kw = primaryKeyword.toLowerCase().trim();
    return {
      inTitle: title.toLowerCase().includes(kw) || metaTitle.toLowerCase().includes(kw),
      inSlug: slug.toLowerCase().includes(kw.replace(/\s+/g, '-')),
      inDesc: metaDescription.toLowerCase().includes(kw) || excerpt.toLowerCase().includes(kw),
      inContent: content.toLowerCase().includes(kw),
    };
  }, [primaryKeyword, title, metaTitle, slug, metaDescription, excerpt, content]);

  if (fetching) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-[#071124] animate-spin" />
      </div>
    );
  }

  const inputClass =
    'w-full bg-[#FAFBFD] border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB] transition-colors';

  const labelClass = 'text-[11px] font-mono font-bold text-slate-500 uppercase tracking-wider block';

  return (
    <div className="space-y-8 pb-12">
      <AdminPageHeader
        eyebrow={postId ? 'Editorial Authoring · Update' : 'Editorial Authoring · Draft'}
        title={postId ? 'Edit Article' : 'Compose Article'}
        subtitle="Write Markdown technical guides with real-time SERP diagnostics and instant App Gallery artwork."
        backHref={ADMIN_ROUTES.blog}
        backLabel="Back to Engineering Blog"
        actions={
          <>
            {message && (
              <span
                className={`text-xs font-semibold px-3.5 py-1.5 rounded-full border ${
                  message.tone === 'err'
                    ? 'bg-rose-50 text-rose-700 border-rose-200'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}
              >
                {message.text}
              </span>
            )}
            {slug && (
              <Link
                href={`/blog/${slug}`}
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Live URL</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => setImportModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-[#0047AB]/50 text-xs font-semibold text-[#0047AB] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Import .md</span>
            </button>
            <button
              type="button"
              onClick={(e) => handleSave(e, 'draft')}
              disabled={loading}
              className="px-4 py-2 rounded-full border border-slate-200 bg-white hover:bg-[#FAFBFD] text-xs font-bold text-[#071124] cursor-pointer disabled:opacity-50"
            >
              Save Draft
            </button>
            <button
              type="button"
              onClick={(e) => handleSave(e, 'published')}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <div className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5 text-[#E5A83B]" aria-hidden="true" />
              )}
              <span>{postId ? 'Update Article' : 'Publish'}</span>
            </button>
          </>
        }
      />

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Main Editor (8 cols) */}
        <div className="xl:col-span-8 space-y-6">
          {/* Headline & Permalink Card */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-4">
            <input
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Article Title (e.g. Website Design Cost in Kenya 2027)"
              className="w-full bg-transparent border-b border-slate-200 pb-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#071124] placeholder:text-slate-300 focus:outline-none focus:border-[#0047AB]"
              required
            />

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Permalink
              </span>
              <div className="flex items-center bg-[#FAFBFD] border border-slate-200 rounded-lg px-2.5 py-1 font-mono text-xs text-slate-500 max-w-full">
                <span className="shrink-0">bitworkske.com/blog/</span>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="bg-transparent text-[#0047AB] font-semibold focus:outline-none ml-0.5 min-w-[140px]"
                  required
                />
              </div>
            </div>
          </div>

          {/* Markdown Editor Surface */}
          <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden flex flex-col h-[620px]">
            <div className="px-5 py-3 bg-[#FAFBFD] border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold text-[#071124]">Markdown Studio</span>
                <span className="text-[11px] font-mono text-slate-400">GFM Tables Supported</span>
              </div>

              <div className="inline-flex p-1 rounded-xl bg-white border border-slate-200">
                {[
                  { id: 'write' as const, label: 'Write', icon: Edit3 },
                  { id: 'preview' as const, label: 'Preview', icon: Eye },
                  { id: 'split' as const, label: 'Split', icon: Sparkles },
                ].map((m) => {
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setEditorMode(m.id)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                        editorMode === m.id
                          ? 'bg-[#071124] text-white'
                          : 'text-slate-600 hover:text-[#071124]'
                      }`}
                    >
                      <Icon className="w-3 h-3" aria-hidden="true" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {(editorMode === 'write' || editorMode === 'split') && (
              <div className="px-5 py-2 border-b border-slate-200/80 bg-white flex items-center gap-1 overflow-x-auto shrink-0">
                <button
                  type="button"
                  onClick={() => insertFormatting('**', '**')}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#071124] cursor-pointer"
                  title="Bold"
                >
                  <Bold className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertFormatting('*', '*')}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#071124] cursor-pointer"
                  title="Italic"
                >
                  <Italic className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertFormatting('[', '](https://)')}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#071124] cursor-pointer"
                  title="Link"
                >
                  <Link2 className="w-3.5 h-3.5" />
                </button>
                <span className="w-px h-4 bg-slate-200 mx-1" />
                <button
                  type="button"
                  onClick={() => insertBlockFormatting('# ', 'single')}
                  className="px-2 py-1 rounded-lg hover:bg-slate-100 text-slate-600 text-[11px] font-mono font-bold cursor-pointer"
                >
                  H1
                </button>
                <button
                  type="button"
                  onClick={() => insertBlockFormatting('## ', 'single')}
                  className="px-2 py-1 rounded-lg hover:bg-slate-100 text-slate-600 text-[11px] font-mono font-bold cursor-pointer"
                >
                  H2
                </button>
                <button
                  type="button"
                  onClick={() => insertBlockFormatting('### ', 'single')}
                  className="px-2 py-1 rounded-lg hover:bg-slate-100 text-slate-600 text-[11px] font-mono font-bold cursor-pointer"
                >
                  H3
                </button>
                <span className="w-px h-4 bg-slate-200 mx-1" />
                <button
                  type="button"
                  onClick={() => insertBlockFormatting('> ', 'lines')}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#071124] cursor-pointer"
                  title="Blockquote"
                >
                  <Quote className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertBlockFormatting('- ', 'lines')}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#071124] cursor-pointer"
                  title="Bulleted List"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertBlockFormatting('1. ', 'ordered')}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#071124] cursor-pointer"
                  title="Numbered List"
                >
                  <ListOrdered className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertBlockFormatting('---', 'divider')}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#071124] cursor-pointer"
                  title="Divider"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertFormatting('\n```ts\n', '\n```\n')}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#071124] cursor-pointer"
                  title="Code Block"
                >
                  <Code className="w-3.5 h-3.5" />
                </button>
                <span className="w-px h-4 bg-slate-200 mx-1" />
                <button
                  type="button"
                  onClick={() => {
                    setInsertTarget('editor');
                    setGalleryOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAFBFD] border border-slate-200 hover:border-[#0047AB]/50 text-[#0047AB] text-[11px] font-bold cursor-pointer shrink-0"
                >
                  <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Insert From Gallery</span>
                </button>
              </div>
            )}

            <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-0">
              {(editorMode === 'write' || editorMode === 'split') && (
                <textarea
                  id="editor-textarea"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Compose article in Markdown (# Heading, tables, lists, quotes)..."
                  className={`bg-white p-5 text-xs text-[#071124] placeholder:text-slate-400 font-mono focus:outline-none resize-none overflow-y-auto leading-relaxed border-slate-200 ${
                    editorMode === 'split'
                      ? 'w-full h-1/2 md:w-1/2 md:h-full border-b md:border-b-0 md:border-r'
                      : 'w-full h-full'
                  }`}
                />
              )}

              {(editorMode === 'preview' || editorMode === 'split') && (
                <div
                  className={`p-5 overflow-y-auto bg-[#FAFBFD] max-w-none ${
                    editorMode === 'split'
                      ? 'w-full h-1/2 md:w-1/2 md:h-full'
                      : 'w-full h-full'
                  }`}
                >
                  {content ? (
                    <div
                      className="blog-prose blog-prose-compact max-w-none break-words"
                      dangerouslySetInnerHTML={{ __html: renderMarkdownToHtml(content) }}
                    />
                  ) : (
                    <div className="h-full flex items-center justify-center text-slate-400 text-xs font-mono">
                      Markdown live preview renders here…
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* SEO & SERP Optimization Suite */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-[#0047AB]" aria-hidden="true" />
                <h2 className="text-sm font-extrabold text-[#071124]">
                  SERP Preview &amp; Search Optimization
                </h2>
              </div>
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500">
                Canonical + OG Metadata
              </span>
            </div>

            {/* Obsidian SERP Snippet Card */}
            <div className="rounded-2xl bg-[#050C1B] text-white border border-white/[0.1] p-5 space-y-1.5">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#00C896] block">
                Google Search Result Preview
              </span>
              <div className="text-xs font-mono text-slate-400">
                https://www.bitworkske.com/blog/{slug || 'article-slug'}
              </div>
              <div className="text-base font-bold text-sky-300 leading-snug">
                {seoTitleToDisplay.includes('BitWorks') ? seoTitleToDisplay : `${seoTitleToDisplay} | BitWorks`}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">{metaDescToDisplay}</p>
            </div>

            {keywordChecklist && (
              <div className="p-4 rounded-xl bg-[#FAFBFD] border border-slate-200/80 space-y-2.5">
                <span className={labelClass}>Keyword Placement (&ldquo;{primaryKeyword}&rdquo;)</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-medium">
                  {[
                    { ok: keywordChecklist.inTitle, label: 'Title Tag' },
                    { ok: keywordChecklist.inSlug, label: 'URL Slug' },
                    { ok: keywordChecklist.inDesc, label: 'Meta Desc' },
                    { ok: keywordChecklist.inContent, label: 'Article Body' },
                  ].map((chk) => (
                    <div
                      key={chk.label}
                      className={`flex items-center gap-1.5 ${
                        chk.ok ? 'text-emerald-700' : 'text-slate-400'
                      }`}
                    >
                      {chk.ok ? (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>{chk.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className={labelClass}>Primary Target Keyword</label>
                <input
                  type="text"
                  value={primaryKeyword}
                  onChange={(e) => setPrimaryKeyword(e.target.value)}
                  placeholder="e.g. website design cost in Kenya"
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className={labelClass}>Secondary Keywords</label>
                <input
                  type="text"
                  value={secondaryKeywords}
                  onChange={(e) => setSecondaryKeywords(e.target.value)}
                  placeholder="Comma separated"
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className={labelClass}>Target Market</label>
                <input
                  type="text"
                  value={market}
                  onChange={(e) => setMarket(e.target.value)}
                  placeholder="Kenya, East Africa"
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className={labelClass}>Search Intent</label>
                <select
                  value={searchIntent}
                  onChange={(e) => setSearchIntent(e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  {SEARCH_INTENT_OPTIONS.map((intent) => (
                    <option key={intent} value={intent}>
                      {intent}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className={labelClass}>SEO Title Override</label>
                  <span className="text-[10px] font-mono text-slate-500">{titleCharCount} / 60</span>
                </div>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  placeholder="Leave empty to use article title"
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className={labelClass}>Meta Description</label>
                  <span className="text-[10px] font-mono text-slate-500">{descCharCount} / 160</span>
                </div>
                <textarea
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  rows={2}
                  placeholder="Concise search summary..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="space-y-1.5">
                <label className={labelClass}>Canonical URL Override</label>
                <input
                  type="text"
                  value={canonicalUrl}
                  onChange={(e) => setCanonicalUrl(e.target.value)}
                  placeholder="https://www.bitworkske.com/blog/..."
                  className={`${inputClass} font-mono`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div className="space-y-1.5">
                  <label className={labelClass}>Open Graph Title</label>
                  <input
                    type="text"
                    value={openGraphTitle}
                    onChange={(e) => setOpenGraphTitle(e.target.value)}
                    placeholder="Defaults to SEO Title"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className={labelClass}>Open Graph Description</label>
                  <input
                    type="text"
                    value={openGraphDescription}
                    onChange={(e) => setOpenGraphDescription(e.target.value)}
                    placeholder="Defaults to Meta Description"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar (4 cols) */}
        <div className="xl:col-span-4 space-y-6">
          {/* Publish Settings */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#071124] border-b border-slate-100 pb-3">
              Publish &amp; Visibility
            </h3>

            <div className="space-y-1.5">
              <label className={labelClass}>Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'draft' | 'published')}
                className={`${inputClass} cursor-pointer font-semibold`}
              >
                <option value="draft">Draft</option>
                <option value="published">Published Live</option>
              </select>
            </div>

            <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBFD] border border-slate-200/80 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-[#0047AB]"
              />
              <span className="text-xs font-semibold text-[#071124]">Pin to Featured Spotlight</span>
            </label>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Date Modified
              </span>
              <span className="font-mono font-semibold text-[#071124]">{dateModified}</span>
            </div>
          </div>

          {/* Gallery-First Cover Image Selector */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#071124]">
                Featured Cover Visual
              </h3>
              <button
                type="button"
                onClick={() => {
                  setInsertTarget('featured');
                  setGalleryOpen(true);
                }}
                className="text-[11px] font-bold text-[#0047AB] hover:underline cursor-pointer"
              >
                Browse All →
              </button>
            </div>

            {image && !imageError ? (
              <div className="relative h-44 w-full rounded-xl overflow-hidden border border-slate-200 bg-[#050C1B] group">
                <img
                  src={image}
                  alt={featuredImageAlt || 'Featured cover'}
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#040914]/65 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setInsertTarget('featured');
                      setGalleryOpen(true);
                    }}
                    className="px-3.5 py-1.5 rounded-full bg-white text-[#071124] text-xs font-bold cursor-pointer"
                  >
                    Switch from Gallery
                  </button>
                  <button
                    type="button"
                    onClick={() => setImage('')}
                    className="px-3.5 py-1.5 rounded-full bg-rose-600 text-white text-xs font-bold cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-[#FAFBFD] p-5 text-center space-y-3">
                <ImageIcon className="w-7 h-7 text-slate-400 mx-auto" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#071124]">Select Cover Artwork</p>
                  <p className="text-[11px] text-slate-500">
                    Pick directly from existing app heroes or upload a custom graphic.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setInsertTarget('featured');
                      setGalleryOpen(true);
                    }}
                    className="px-4 py-2 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold cursor-pointer transition-colors"
                  >
                    Pick from App Gallery
                  </button>
                  <label className="px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer inline-flex items-center gap-1.5">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{uploading ? 'Uploading…' : 'Upload File'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* Instant Zero-Modal App Gallery Strip */}
            {quickGallery.length > 0 && (
              <div className="space-y-2 pt-1">
                <span className={labelClass}>Quick-Pick From App Gallery</span>
                <div className="grid grid-cols-4 gap-2">
                  {quickGallery.map((asset) => {
                    const active = image === asset.url;
                    return (
                      <button
                        key={asset.key}
                        type="button"
                        onClick={() => {
                          setImage(asset.url);
                          if (!featuredImageAlt) {
                            setFeaturedImageAlt(asset.title || asset.name);
                          }
                        }}
                        title={asset.title || asset.name}
                        className={`relative aspect-[16/10] rounded-lg overflow-hidden border transition-all cursor-pointer bg-[#050C1B] ${
                          active
                            ? 'border-[#0047AB] ring-2 ring-[#0047AB]/30'
                            : 'border-slate-200 hover:border-[#0047AB]/60'
                        }`}
                      >
                        <img
                          src={asset.url}
                          alt={asset.title || asset.name}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <label className={labelClass}>Image URL</label>
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="/images/blog_hero/..."
                className={`${inputClass} font-mono`}
              />
            </div>

            <div className="space-y-1.5">
              <label className={labelClass}>Alt Text (Accessibility &amp; SEO)</label>
              <input
                type="text"
                value={featuredImageAlt}
                onChange={(e) => setFeaturedImageAlt(e.target.value)}
                placeholder="Descriptive factual alt text..."
                className={inputClass}
              />
            </div>
          </div>

          {/* Categorization */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#071124] border-b border-slate-100 pb-3">
              Pillar &amp; Author
            </h3>

            <div className="space-y-1.5">
              <label className={labelClass}>Pillar Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={`${inputClass} cursor-pointer`}
              >
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className={labelClass}>Author Name</label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className={inputClass}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className={labelClass}>Tags (Comma Separated)</label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="M-Pesa Daraja, Next.js, Kenya"
                className={inputClass}
              />
            </div>
          </div>

          {/* Excerpt */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#071124] border-b border-slate-100 pb-3">
              Article Excerpt
            </h3>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={3}
              placeholder="Concise summary for article cards and feeds..."
              className={`${inputClass} resize-none`}
            />
          </div>
        </div>
      </div>

      {/* Markdown YAML Frontmatter Import Modal */}
      {importModalOpen && (
        <div
          className="fixed inset-0 bg-[#040914]/75 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 w-full max-w-2xl rounded-2xl overflow-hidden flex flex-col shadow-2xl max-h-[85vh]">
            <div className="px-6 py-4 bg-[#050C1B] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#E5A83B]" />
                <span className="text-sm font-bold">Import Markdown with YAML Frontmatter</span>
              </div>
              <button
                type="button"
                onClick={() => setImportModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto">
              <p className="text-xs text-slate-600 leading-relaxed">
                Paste Markdown with YAML metadata (`title`, `slug`, `category`, `primary_keyword`, `canonical_url`) to auto-populate every field.
              </p>
              {importError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                  {importError}
                </div>
              )}
              <textarea
                value={rawMarkdownImport}
                onChange={(e) => setRawMarkdownImport(e.target.value)}
                rows={12}
                placeholder={'---\ntitle: ...\nslug: ...\ncategory: ...\n---\n\n# Article Heading...'}
                className={`${inputClass} font-mono leading-relaxed`}
              />
            </div>

            <div className="px-6 py-4 bg-[#FAFBFD] border-t border-slate-200 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setImportModalOpen(false)}
                className="px-4 py-2 rounded-full border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleImportMarkdown}
                disabled={!rawMarkdownImport.trim()}
                className="px-5 py-2 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold cursor-pointer disabled:opacity-40"
              >
                Parse &amp; Populate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Shared App Visual Gallery Modal */}
      <MediaPickerModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        onSelect={handleGalleryPick}
        targetLabel={insertTarget === 'featured' ? 'Blog Cover Image' : 'Markdown Body Image'}
        defaultCategory="Blog Heroes"
        confirmLabel={insertTarget === 'featured' ? 'Set Featured Cover' : 'Insert Into Markdown'}
      />
    </div>
  );
}
