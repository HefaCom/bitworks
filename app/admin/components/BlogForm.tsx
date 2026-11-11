// app/admin/components/BlogForm.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Save,
  Eye,
  Edit3,
  Upload,
  Sparkles,
  Check,
  FileText,
  Bold,
  Italic,
  Link2,
  Quote,
  List,
  ListOrdered,
  Code,
  Image as ImageIcon,
  Minus
} from 'lucide-react';

import { fetchFromApi } from '@/lib/api-client';
import { renderMarkdownToHtml } from '@/lib/markdown';

interface BlogFormProps {
  postId?: string;
}

export default function BlogForm({ postId }: BlogFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!!postId);
  const [dbId, setDbId] = useState<number | string | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [authorName, setAuthorName] = useState('BitWorks');
  const [category, setCategory] = useState('Insights');
  const [image, setImage] = useState('');
  const [featured, setFeatured] = useState(false);

  // WordPress-like Expansion Form States
  const [status, setStatus] = useState<'draft' | 'published'>('draft');
  const [tags, setTags] = useState('');
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');

  // Editor mode: 'write' or 'preview' (in split screen they are side-by-side on desktop, but toggled on mobile)
  const [editorMode, setEditorMode] = useState<'write' | 'preview' | 'split'>('split');
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  
  // Media Gallery & Image Fallback States
  const [imageError, setImageError] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryImages, setGalleryImages] = useState<any[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(false);
  const [galleryTab, setGalleryTab] = useState<'upload' | 'library'>('library');
  const [selectedGalleryUrl, setSelectedGalleryUrl] = useState('');
  const [insertTarget, setInsertTarget] = useState<'featured' | 'editor'>('featured');

  useEffect(() => {
    setImageError(false);
  }, [image]);

  // Fetch post data if editing
  useEffect(() => {
    if (postId) {
      fetchFromApi<any>(`/api/blog?id=${encodeURIComponent(postId)}`)
        .then(resData => {
          if (resData.success && resData.data) {
            const p = resData.data;
            setDbId(p.id);
            setTitle(p.title || '');
            setSlug(p.slug || '');
            setExcerpt(p.excerpt || '');
            setContent(p.content || '');
            setAuthorName(p.author_name || 'Admin');
            setCategory(p.category || 'Insights');
            setImage(p.image || '');
            setFeatured(p.featured === 1);
            setStatus(p.status || 'draft');
            setTags(p.tags || '');
            setMetaTitle(p.meta_title || '');
            setMetaDescription(p.meta_description || '');
          }
          setFetching(false);
        })
        .catch(err => {
          console.error('Failed to fetch post:', err);
          setFetching(false);
        });
    }
  }, [postId]);

  // Auto-generate slug from title
  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!postId) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '') // remove special chars
        .replace(/\s+/g, '-')         // replace spaces with hyphens
        .replace(/-+/g, '-');         // remove duplicate hyphens
      setSlug(generatedSlug);
    }
  };

  // Handle R2 image upload
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const data = await fetchFromApi<any>('/api/media', {
        method: 'POST',
        body: formData
      });
      if (data.success && data.url) {
        setImage(data.url);
        setMessage('Image uploaded to Cloudflare R2!');
      } else {
        setMessage(data.error || 'Upload failed');
      }
    } catch (err: any) {
      console.error(err);
      setMessage(err.message || 'Upload error');
    } finally {
      setUploading(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const insertFormatting = (before: string, after: string = '') => {
    const textarea = document.getElementById('editor-textarea') as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selected = text.substring(start, end);
    const replacement = before + selected + after;

    setContent(text.substring(0, start) + replacement + text.substring(end));

    // Focus back and set selection
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, start + before.length + selected.length);
    }, 0);
  };

  const insertBlockFormatting = (prefix: string, mode: 'single' | 'lines' | 'ordered' | 'divider' = 'lines') => {
    const textarea = document.getElementById('editor-textarea') as HTMLTextAreaElement;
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

  const fetchGallery = async () => {
    setLoadingGallery(true);
    try {
      const data = await fetchFromApi<any>('/api/media');
      if (data.success && (data.data || data.media)) {
        setGalleryImages(data.data || data.media);
      }
    } catch (e) {
      console.error('Failed to fetch gallery:', e);
    } finally {
      setLoadingGallery(false);
    }
  };

  const openGallery = (target: 'featured' | 'editor') => {
    setInsertTarget(target);
    setSelectedGalleryUrl('');
    setGalleryOpen(true);
    setGalleryTab('library');
    fetchGallery();
  };

  const handleSelectFromGallery = () => {
    if (!selectedGalleryUrl) return;

    if (insertTarget === 'featured') {
      setImage(selectedGalleryUrl);
    } else {
      insertFormatting(`![Image](${selectedGalleryUrl})`);
    }

    setGalleryOpen(false);
  };

  const handleGalleryImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const data = await fetchFromApi<any>('/api/media', {
        method: 'POST',
        body: formData
      });
      if (data.success && data.url) {
        setSelectedGalleryUrl(data.url);
        setGalleryTab('library');
        fetchGallery();
        setMessage('Image uploaded to Cloudflare R2!');
      } else {
        setMessage(data.error || 'Upload failed');
      }
    } catch (err: any) {
      console.error(err);
      setMessage(err.message || 'Upload error');
    } finally {
      setUploading(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleSave = async (e: React.FormEvent, statusOverride?: 'draft' | 'published') => {
    e.preventDefault();
    if (!title || !slug || !content) {
      setMessage('Please complete all required fields.');
      return;
    }

    const currentStatus = statusOverride || status;

    setLoading(true);
    const targetId = dbId !== null && dbId !== undefined
      ? dbId
      : (postId && !isNaN(Number(postId)) ? Number(postId) : postId);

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
      meta_title: metaTitle,
      meta_description: metaDescription
    };

    try {
      const method = (postId || dbId) ? 'PUT' : 'POST';
      const data = await fetchFromApi('/api/blog', {
        method,
        body: JSON.stringify(payload)
      });
      if (data.success) {
        setStatus(currentStatus);
        router.push('/admin/blog');
      } else {
        setMessage(data.error || 'Failed to preserve changes.');
      }
    } catch (err: any) {
      console.error(err);
      setMessage(err.message || 'Server communication error.');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-blue-500/20 border-t-2 border-t-blue-500 animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-[1600px] mx-auto text-admin-text pb-12">

      {/* Top action bar (WordPress Style) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-admin-border pb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/admin/blog')}
            className="p-2 border border-admin-border-solid hover:border-admin-accent rounded-xl text-admin-muted hover:text-admin-white transition-all cursor-pointer bg-admin-input"
          >
            <ArrowLeft className="w-4 h-4 text-admin-text" />
          </button>
          <div>
            <h1 className="text-2xl font-black text-admin-white tracking-wide">
              {postId ? 'Edit Post' : 'Add New Post'}
            </h1>
            <p className="text-xs text-admin-muted mt-0.5">Authoring publication using WordPress-style CMS workspace.</p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          {message && (
            <span className="text-xs font-bold text-admin-accent bg-admin-input border border-admin-accent/20 px-4 py-1.5 rounded-full animate-pulse">
              {message}
            </span>
          )}

          <button
            onClick={(e) => handleSave(e, 'draft')}
            disabled={loading}
            className="px-4 py-2.5 rounded-xl border border-admin-border hover:border-admin-text hover:text-admin-white text-admin-text font-bold text-xs tracking-wide transition-all bg-admin-input cursor-pointer disabled:opacity-50"
          >
            Save Draft
          </button>

          <button
            onClick={(e) => handleSave(e, 'published')}
            disabled={loading}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-admin-accent hover:opacity-90 text-white font-bold text-xs tracking-wide transition-all shadow-lg cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-2 border-t-white animate-spin"></div>
            ) : (
              <Save className="w-4 h-4" />
            )}
            {postId ? 'Update' : 'Publish'}
          </button>
        </div>
      </div>

      {/* Main Form Grid: 2 Columns (Left Editor + Yoast 70%, Right Settings 30%) */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        {/* Main Left Column (70%) */}
        <div className="xl:col-span-2 space-y-6">

          {/* Post Title Card */}
          <div className="bg-admin-panel border border-admin-border rounded-3xl p-6 backdrop-blur-md">
            <input
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Add Title"
              className="w-full bg-transparent border-b border-admin-border/50 text-admin-white text-3xl font-extrabold pb-4 focus:outline-none focus:border-admin-accent transition-all placeholder-admin-muted/40"
              required
            />
            {/* Slug row */}
            <div className="flex flex-wrap items-center gap-1.5 mt-3 text-[10px] text-admin-muted">
              <span className="font-bold uppercase tracking-wider">Permalink:</span>
              <span className="font-mono bg-admin-input/50 px-2 py-0.5 rounded border border-admin-border flex items-center">
                https://www.bitworkske.com/blog/
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="bg-transparent text-admin-accent focus:outline-none border-b border-transparent focus:border-admin-accent font-mono ml-0.5 outline-none"
                  required
                />
              </span>
            </div>
          </div>

          {/* Editor Workspace Card */}
          <div className="flex flex-col bg-admin-panel border border-admin-border rounded-3xl overflow-hidden h-[620px] backdrop-blur-md">

            {/* Workspace Header */}
            <div className="bg-admin-panel-solid/80 border-b border-admin-border px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-bold text-admin-white tracking-wide uppercase">Workspace Editor</span>

              {/* Tab Switchers */}
              <div className="flex bg-admin-input p-1 rounded-xl border border-admin-border">
                <button
                  type="button"
                  onClick={() => setEditorMode('write')}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer
                    ${editorMode === 'write' ? 'bg-admin-accent text-white' : 'text-admin-muted hover:text-admin-text'}`}
                >
                  <Edit3 className="w-3 h-3" />
                  Write
                </button>
                <button
                  type="button"
                  onClick={() => setEditorMode('preview')}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer
                    ${editorMode === 'preview' ? 'bg-admin-accent text-white' : 'text-admin-muted hover:text-admin-text'}`}
                >
                  <Eye className="w-3 h-3" />
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => setEditorMode('split')}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer
                    ${editorMode === 'split' ? 'bg-admin-accent text-white' : 'text-admin-muted hover:text-admin-text'}`}
                >
                  <Sparkles className="w-3 h-3" />
                  Split
                </button>
              </div>
            </div>

            {/* Markdown Toolbar (Only visible in Write or Split modes) */}
            {(editorMode === 'write' || editorMode === 'split') && (
              <div className="flex items-center gap-1.5 border-b border-admin-border bg-admin-panel-solid/40 px-6 py-2.5 overflow-x-auto hide-scrollbar shrink-0">
                <button
                  type="button"
                  onClick={() => insertFormatting('**', '**')}
                  className="p-1.5 rounded hover:bg-admin-input hover:text-admin-accent transition-colors text-admin-muted cursor-pointer shrink-0"
                  title="Bold (**text**)"
                >
                  <Bold className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertFormatting('*', '*')}
                  className="p-1.5 rounded hover:bg-admin-input hover:text-admin-accent transition-colors text-admin-muted cursor-pointer shrink-0"
                  title="Italic (*text*)"
                >
                  <Italic className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertFormatting('[', '](https://)')}
                  className="p-1.5 rounded hover:bg-admin-input hover:text-admin-accent transition-colors text-admin-muted cursor-pointer shrink-0"
                  title="Link ([text](url))"
                >
                  <Link2 className="w-3.5 h-3.5" />
                </button>
                <div className="w-px h-4 bg-admin-border mx-1 shrink-0"></div>
                <button
                  type="button"
                  onClick={() => insertBlockFormatting('# ', 'single')}
                  className="px-2 py-0.5 rounded hover:bg-admin-input hover:text-admin-accent transition-colors text-admin-muted text-[10px] font-bold cursor-pointer shrink-0"
                  title="Heading 1 (# )"
                >
                  H1
                </button>
                <button
                  type="button"
                  onClick={() => insertBlockFormatting('## ', 'single')}
                  className="px-2 py-0.5 rounded hover:bg-admin-input hover:text-admin-accent transition-colors text-admin-muted text-[10px] font-bold cursor-pointer shrink-0"
                  title="Heading 2 (## )"
                >
                  H2
                </button>
                <button
                  type="button"
                  onClick={() => insertBlockFormatting('### ', 'single')}
                  className="px-2 py-0.5 rounded hover:bg-admin-input hover:text-admin-accent transition-colors text-admin-muted text-[10px] font-bold cursor-pointer shrink-0"
                  title="Heading 3 (### )"
                >
                  H3
                </button>
                <div className="w-px h-4 bg-admin-border mx-1 shrink-0"></div>
                <button
                  type="button"
                  onClick={() => insertBlockFormatting('> ', 'lines')}
                  className="p-1.5 rounded hover:bg-admin-input hover:text-admin-accent transition-colors text-admin-muted cursor-pointer shrink-0"
                  title="Blockquote (> )"
                >
                  <Quote className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertBlockFormatting('- ', 'lines')}
                  className="p-1.5 rounded hover:bg-admin-input hover:text-admin-accent transition-colors text-admin-muted cursor-pointer shrink-0"
                  title="Bulleted List (- )"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertBlockFormatting('1. ', 'ordered')}
                  className="p-1.5 rounded hover:bg-admin-input hover:text-admin-accent transition-colors text-admin-muted cursor-pointer shrink-0"
                  title="Numbered List (1. )"
                >
                  <ListOrdered className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertBlockFormatting('---', 'divider')}
                  className="p-1.5 rounded hover:bg-admin-input hover:text-admin-accent transition-colors text-admin-muted cursor-pointer shrink-0"
                  title="Horizontal Divider (---)"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <div className="w-px h-4 bg-admin-border mx-1 shrink-0"></div>
                <button
                  type="button"
                  onClick={() => insertFormatting('\n```\n', '\n```\n')}
                  className="p-1.5 rounded hover:bg-admin-input hover:text-admin-accent transition-colors text-admin-muted cursor-pointer shrink-0"
                  title="Code Block (```)"
                >
                  <Code className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => openGallery('editor')}
                  className="p-1.5 rounded hover:bg-admin-input hover:text-admin-accent transition-colors text-admin-muted cursor-pointer shrink-0"
                  title="Upload / Insert Image from Gallery"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Editor Workspace */}
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-[#0d0f14]/10 min-h-0">

              {/* Textarea Code Area */}
              {(editorMode === 'write' || editorMode === 'split') && (
                <textarea
                  id="editor-textarea"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Compose using Markdown (#, ##, >, -, 1., ```) or HTML..."
                  className={`bg-transparent p-6 text-xs text-admin-text placeholder-admin-muted/40 font-mono focus:outline-none resize-none overflow-y-auto leading-relaxed border-admin-border
                    ${editorMode === 'split' ? 'w-full h-1/2 md:w-1/2 md:h-full border-b md:border-b-0 md:border-r' : 'w-full h-full'}`}
                />
              )}

              {/* Render Preview Pane */}
              {(editorMode === 'preview' || editorMode === 'split') && (
                <div
                  className={`p-6 overflow-y-auto bg-white max-w-none
                    ${editorMode === 'split' ? 'w-full h-1/2 md:w-1/2 md:h-full' : 'w-full h-full'}`}
                >
                  {content ? (
                    <div
                      className="blog-prose blog-prose-compact max-w-none break-words"
                      dangerouslySetInnerHTML={{ __html: renderMarkdownToHtml(content) }}
                    />
                  ) : (
                    <div className="h-full flex items-center justify-center text-slate-400 text-xs">
                      <p>Workspace content renders here...</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Yoast SEO Settings Card */}
          <div className="bg-admin-panel border border-admin-border rounded-3xl p-6 space-y-4 backdrop-blur-md">
            <span className="text-xs font-bold text-admin-white uppercase tracking-wider block">Yoast SEO Settings</span>
            <div className="w-24 h-0.5 bg-admin-accent rounded-full mb-2"></div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-admin-muted uppercase block">SEO Title Override</label>
              <input
                type="text"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="Leave empty to use publication title"
                className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-2.5 text-xs text-admin-text placeholder-admin-muted/40 focus:outline-none focus:border-admin-accent transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-admin-muted uppercase block">Meta Description</label>
              <textarea
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                rows={3}
                placeholder="Provide a compelling search engine meta description..."
                className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-2.5 text-xs text-admin-text placeholder-admin-muted/40 focus:outline-none focus:border-admin-accent transition-all resize-none"
              />
            </div>
          </div>

        </div>

        {/* Right Sidebar Column (30%) */}
        <div className="xl:col-span-1 space-y-6">

          {/* Panel 1: Publish Settings */}
          <div className="bg-admin-panel border border-admin-border rounded-3xl p-6 space-y-4 backdrop-blur-md">
            <h3 className="text-xs font-bold text-admin-white uppercase tracking-wider border-b border-admin-border pb-3">Publish Info</h3>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-admin-muted uppercase block">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'draft' | 'published')}
                className="w-full bg-admin-input border border-admin-border rounded-xl px-3 py-2.5 text-xs text-admin-text focus:outline-none focus:border-admin-accent transition-all cursor-pointer"
              >
                <option value="draft" className="bg-admin-panel-solid text-admin-text">Draft</option>
                <option value="published" className="bg-admin-panel-solid text-admin-text">Published</option>
              </select>
            </div>

            <div className="flex items-center gap-3 p-3 bg-admin-input border border-admin-border rounded-2xl">
              <input
                type="checkbox"
                id="featured"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 rounded border-admin-border text-admin-accent focus:ring-admin-accent cursor-pointer"
              />
              <label htmlFor="featured" className="text-xs font-bold text-admin-text cursor-pointer select-none">
                Pin to Featured Banner
              </label>
            </div>
          </div>

          {/* Panel 2: Categorization */}
          <div className="bg-admin-panel border border-admin-border rounded-3xl p-6 space-y-4 backdrop-blur-md">
            <h3 className="text-xs font-bold text-admin-white uppercase tracking-wider border-b border-admin-border pb-3">Categorization</h3>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-admin-muted uppercase block">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-admin-input border border-admin-border rounded-xl px-3 py-2.5 text-xs text-admin-text focus:outline-none focus:border-admin-accent transition-all cursor-pointer"
              >
                <option value="Insights" className="bg-admin-panel-solid text-admin-text">Insights</option>
                <option value="Development" className="bg-admin-panel-solid text-admin-text">Development</option>
                <option value="AI & ML" className="bg-admin-panel-solid text-admin-text">AI & ML</option>
                <option value="Tips" className="bg-admin-panel-solid text-admin-text">Tips</option>
                <option value="Success Stories" className="bg-admin-panel-solid text-admin-text">Success Stories</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-admin-muted uppercase block">Author</label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-2.5 text-xs text-admin-text focus:outline-none focus:border-admin-accent transition-all"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-admin-muted uppercase block">Tags (Comma Sep)</label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="marketing, seo, news"
                className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-2.5 text-xs text-admin-text placeholder-admin-muted/40 focus:outline-none focus:border-admin-accent transition-all"
              />
            </div>
          </div>

          {/* Panel 3: Featured Image Uploader */}
          <div className="bg-admin-panel border border-admin-border rounded-3xl p-6 space-y-4 backdrop-blur-md">
            <h3 className="text-xs font-bold text-admin-white uppercase tracking-wider border-b border-admin-border pb-3">Featured Image</h3>

            {image && !imageError ? (
              <div className="h-44 w-full rounded-2xl overflow-hidden border border-admin-border relative bg-black/40 group">
                <img 
                  src={image} 
                  alt="Featured thumbnail" 
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-300" 
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setImage('')}
                    className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    Remove Image
                  </button>
                </div>
              </div>
            ) : image ? (
              <div className="h-44 w-full rounded-2xl overflow-hidden border border-dashed border-red-500/30 relative bg-admin-panel flex flex-col items-center justify-center p-4 text-center gap-2">
                <span className="text-red-400 font-bold text-[10px] uppercase tracking-wider">Failed to Load Image</span>
                <span className="text-[9px] text-admin-muted truncate w-full">{image}</span>
                <button
                  type="button"
                  onClick={() => setImage('')}
                  className="px-3 py-1 bg-admin-input text-admin-text border border-admin-border hover:border-red-400 rounded-lg text-[9px] font-bold cursor-pointer"
                >
                  Reset Link
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <label className="h-36 w-full rounded-2xl border border-dashed border-admin-border hover:border-admin-accent/50 transition-colors flex flex-col items-center justify-center gap-2 cursor-pointer bg-admin-input/10 group">
                  {uploading ? (
                    <div className="w-6 h-6 rounded-full border-2 border-admin-accent/20 border-t-2 border-t-admin-accent animate-spin"></div>
                  ) : (
                    <>
                      <Upload className="w-6 h-6 text-admin-muted group-hover:text-admin-accent transition-colors" />
                      <span className="text-[10px] font-bold text-admin-muted group-hover:text-admin-text uppercase tracking-wider transition-colors">Upload Image File</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                    disabled={uploading}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => openGallery('featured')}
                  className="w-full bg-admin-input border border-admin-border hover:border-admin-accent hover:text-admin-white text-admin-text py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer"
                >
                  Or Select from Gallery
                </button>
              </div>
            )}

            <div className="space-y-1.5 pt-2 border-t border-admin-border/50">
              <label className="text-[10px] font-black text-admin-muted uppercase block">Image Resource URL</label>
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://assets.bitworkske.com/..."
                className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-2.5 text-xs text-admin-text placeholder-admin-muted/40 focus:outline-none focus:border-admin-accent transition-all"
              />
            </div>
          </div>

          {/* Panel 4: Excerpt */}
          <div className="bg-admin-panel border border-admin-border rounded-3xl p-6 space-y-4 backdrop-blur-md">
            <h3 className="text-xs font-bold text-admin-white uppercase tracking-wider border-b border-admin-border pb-3">Excerpt Summary</h3>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={3}
              placeholder="Provide a brief summary of the article..."
              className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-2.5 text-xs text-admin-text placeholder-admin-muted/40 focus:outline-none focus:border-admin-accent transition-all resize-none"
            />
          </div>

        </div>

      </div>

      {/* Media Library Modal */}
      {galleryOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-admin-panel-solid border border-admin-border w-full max-w-4xl rounded-3xl overflow-hidden flex flex-col h-[600px] shadow-2xl animate-fade-in text-admin-text">
            
            {/* Modal Header */}
            <div className="bg-admin-panel border-b border-admin-border px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-admin-white uppercase tracking-wider">WordPress Media Library</span>
                <span className="text-[10px] bg-admin-input text-admin-accent px-2.5 py-0.5 rounded-full font-bold uppercase">
                  Target: {insertTarget === 'featured' ? 'Featured Image' : 'Editor Markdown'}
                </span>
              </div>
              <button 
                type="button" 
                onClick={() => setGalleryOpen(false)}
                className="text-admin-muted hover:text-admin-accent text-xs font-black uppercase cursor-pointer transition-colors"
              >
                ✕ Close
              </button>
            </div>

            {/* Modal Tabs Header */}
            <div className="bg-admin-input/50 border-b border-admin-border px-6 py-1 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setGalleryTab('library')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer
                  ${galleryTab === 'library' ? 'border-admin-accent text-admin-white font-black' : 'border-transparent text-admin-muted hover:text-admin-text'}`}
              >
                Media Gallery
              </button>
              <button
                type="button"
                onClick={() => setGalleryTab('upload')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer
                  ${galleryTab === 'upload' ? 'border-admin-accent text-admin-white font-black' : 'border-transparent text-admin-muted hover:text-admin-text'}`}
              >
                Upload Files
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 min-h-0 bg-admin-bg">
              
              {/* Tab 1: Library Grid */}
              {galleryTab === 'library' && (
                loadingGallery ? (
                  <div className="h-full flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full border-2 border-admin-accent/20 border-t-2 border-t-admin-accent animate-spin"></div>
                  </div>
                ) : galleryImages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 gap-3">
                    <span className="text-admin-muted text-xs">No media assets found in ASSETS_BUCKET.</span>
                    <button
                      type="button"
                      onClick={() => setGalleryTab('upload')}
                      className="px-4 py-2 bg-admin-accent text-white rounded-xl text-xs font-bold cursor-pointer hover:opacity-90 transition-opacity"
                    >
                      Upload First Image
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
                    {galleryImages.map((img) => (
                      <div 
                        key={img.key}
                        onClick={() => setSelectedGalleryUrl(img.url)}
                        className={`aspect-video w-full rounded-xl overflow-hidden border relative cursor-pointer group transition-all bg-black/10
                          ${selectedGalleryUrl === img.url 
                            ? 'border-admin-accent ring-2 ring-admin-accent/30 scale-[0.98]' 
                            : 'border-admin-border hover:border-admin-accent/50'}`}
                      >
                        <img 
                          src={img.url} 
                          alt={img.key} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                        />
                        <div className="absolute bottom-0 inset-x-0 bg-black/70 px-2 py-1 text-[8px] text-white truncate transition-colors">
                          {img.key.replace(/^blog\//, '')}
                        </div>
                        {selectedGalleryUrl === img.url && (
                          <div className="absolute top-2 right-2 bg-admin-accent text-white w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shadow shadow-black/40">
                            ✓
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )
              )}

              {/* Tab 2: Upload Zone */}
              {galleryTab === 'upload' && (
                <div className="h-full flex flex-col items-center justify-center">
                  <label className="border-2 border-dashed border-admin-border hover:border-admin-accent/50 rounded-3xl w-full max-w-lg p-12 flex flex-col items-center justify-center gap-4 cursor-pointer bg-admin-input group transition-all">
                    {uploading ? (
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-8 h-8 rounded-full border-2 border-admin-accent/20 border-t-2 border-t-admin-accent animate-spin"></div>
                        <span className="text-xs text-admin-muted">Uploading file to Cloudflare R2...</span>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-10 h-10 text-admin-muted group-hover:text-admin-accent transition-colors" />
                        <div className="text-center">
                          <p className="text-xs font-bold text-admin-text uppercase tracking-wider mb-1">Upload New Media Asset</p>
                          <p className="text-[10px] text-admin-muted">Supported formats: PNG, JPG, JPEG, GIF, WEBP</p>
                        </div>
                      </>
                    )}
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={handleGalleryImageUpload}
                      disabled={uploading}
                    />
                  </label>
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="bg-admin-panel border-t border-admin-border px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-[10px] text-admin-muted truncate max-w-full sm:max-w-md w-full">
                {selectedGalleryUrl ? (
                  <span className="font-mono bg-admin-input px-2.5 py-1 rounded border border-admin-border block truncate text-admin-text">
                    Selected: {selectedGalleryUrl}
                  </span>
                ) : (
                  'No image selected.'
                )}
              </div>
              <div className="flex items-center gap-3 self-end sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setGalleryOpen(false)}
                  className="px-4 py-2 border border-admin-border text-admin-text font-bold text-xs rounded-xl hover:border-admin-text hover:bg-admin-input cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSelectFromGallery}
                  disabled={!selectedGalleryUrl}
                  className="px-5 py-2 bg-admin-accent text-white font-bold text-xs rounded-xl hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  {insertTarget === 'featured' ? 'Use as Featured Image' : 'Insert Into Post'}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
