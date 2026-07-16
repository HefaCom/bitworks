// app/admin/components/BlogForm.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { 
  ArrowLeft, 
  Save, 
  Eye, 
  Edit3, 
  Upload, 
  Sparkles, 
  Check, 
  FileText
} from 'lucide-react';

import { fetchFromApi } from '@/lib/api-client';

interface BlogFormProps {
  postId?: string;
}

export default function BlogForm({ postId }: BlogFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!!postId);
  
  // Form states
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [authorName, setAuthorName] = useState('Admin');
  const [category, setCategory] = useState('Insights');
  const [image, setImage] = useState('');
  const [featured, setFeatured] = useState(false);
  
  // Editor mode: 'write' or 'preview' (in split screen they are side-by-side on desktop, but toggled on mobile)
  const [editorMode, setEditorMode] = useState<'write' | 'preview' | 'split'>('split');
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  // Fetch post data if editing
  useEffect(() => {
    if (postId) {
      fetchFromApi<any>(`/api/blog?id=${postId}`)
        .then(resData => {
          if (resData.success && resData.data) {
            const p = resData.data;
            setTitle(p.title);
            setSlug(p.slug);
            setExcerpt(p.excerpt);
            setContent(p.content);
            setAuthorName(p.author_name || 'Admin');
            setCategory(p.category || 'Insights');
            setImage(p.image || '');
            setFeatured(p.featured === 1);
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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !slug || !content) {
      setMessage('Please complete all required fields.');
      return;
    }

    setLoading(true);
    const payload = {
      id: postId ? Number(postId) : undefined,
      title,
      slug,
      excerpt,
      content,
      author_name: authorName,
      category,
      image,
      featured: featured ? 1 : 0
    };

    try {
      const method = postId ? 'PUT' : 'POST';
      const data = await fetchFromApi('/api/blog', {
        method,
        body: JSON.stringify(payload)
      });
      if (data.success) {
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
    <div className="space-y-6 animate-fade-in max-w-[1600px] mx-auto">
      
      {/* Top action bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1f2833]/30 pb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/admin/blog')}
            className="p-2 border border-[#1f2833]/50 hover:border-[#1f2833] rounded-xl text-gray-400 hover:text-white transition-all cursor-pointer bg-[#0d0f14]/40"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl font-black text-white tracking-wide">
              {postId ? 'Modifying Document' : 'New Publication Node'}
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">Authoring markdown content to SQLite database.</p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          {/* Quick status message */}
          {message && (
            <span className="text-xs font-bold text-blue-400 animate-pulse bg-blue-950/20 border border-blue-500/20 px-4 py-1.5 rounded-full">
              {message}
            </span>
          )}

          <button
            onClick={handleSave}
            disabled={loading}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs tracking-wide transition-all shadow-lg shadow-blue-600/10 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-2 border-t-white animate-spin"></div>
            ) : (
              <Save className="w-4 h-4" />
            )}
            Preserve Changes
          </button>
        </div>
      </div>

      {/* Main form grid splits: Left Fields, Right Markdown workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Left Side: Metadata Card */}
        <div className="xl:col-span-1 space-y-6">
          <div className="bg-[#0d0f14]/60 border border-[#1f2833]/40 rounded-3xl p-6 space-y-5">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 pb-3 border-b border-[#1f2833]/20">
              <FileText className="w-4 h-4 text-blue-400" />
              Document Metadata
            </h3>

            {/* Title */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block">Publication Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Navigating Digital Solutions in Kenya"
                className="w-full bg-[#151922]/80 border border-[#1f2833]/60 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all"
                required
              />
            </div>

            {/* Slug */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block">Resource Pointer / Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="navigating-digital-solutions-kenya"
                className="w-full bg-[#151922]/80 border border-[#1f2833]/60 rounded-xl px-4 py-2.5 text-xs text-gray-400 font-mono placeholder-gray-700 focus:outline-none focus:border-blue-500 transition-all"
                required
              />
            </div>

            {/* Excerpt */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block">Short Summary / Excerpt</label>
              <textarea
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                rows={3}
                placeholder="Provide a brief summary of the article..."
                className="w-full bg-[#151922]/80 border border-[#1f2833]/60 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all resize-none"
              />
            </div>

            {/* Grid for Category and Author */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#151922] border border-[#1f2833]/60 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 transition-all cursor-pointer"
                >
                  <option value="Insights">Insights</option>
                  <option value="Development">Development</option>
                  <option value="AI & ML">AI & ML</option>
                  <option value="Tips">Tips</option>
                  <option value="Success Stories">Success Stories</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block">Author</label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full bg-[#151922]/80 border border-[#1f2833]/60 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all"
                  required
                />
              </div>
            </div>

            {/* Featured Checkbox */}
            <div className="flex items-center gap-3 p-3 bg-[#151922]/40 border border-[#1f2833]/20 rounded-2xl">
              <input
                type="checkbox"
                id="featured"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <label htmlFor="featured" className="text-xs font-bold text-gray-300 cursor-pointer select-none">
                Pin to Featured Banner
              </label>
            </div>

            {/* Cloudflare R2 Upload Image */}
            <div className="space-y-3 pt-3 border-t border-[#1f2833]/20">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block">Featured Image (Cloudflare R2)</label>
              
              {image && (
                <div className="h-28 w-full rounded-2xl overflow-hidden border border-[#1f2833]/40 relative bg-black/40">
                  <img src={image} alt="Preview" className="w-full h-full object-cover opacity-85" />
                  <button
                    type="button"
                    onClick={() => setImage('')}
                    className="absolute top-2 right-2 p-1.5 bg-[#0b0c10]/80 text-red-400 hover:text-red-300 rounded-lg text-xs"
                  >
                    Clear
                  </button>
                </div>
              )}

              <div className="relative">
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://assets.bitworkske.com/..."
                  className="w-full bg-[#151922]/80 border border-[#1f2833]/60 rounded-xl px-4 py-2.5 pr-12 text-xs text-white placeholder-gray-600 focus:outline-none"
                />
                <label className="absolute right-3 top-2.5 text-gray-500 hover:text-white cursor-pointer transition-colors">
                  {uploading ? (
                    <div className="w-5 h-5 rounded-full border-2 border-blue-500/20 border-t-2 border-t-blue-500 animate-spin"></div>
                  ) : (
                    <>
                      <Upload className="w-5 h-5" />
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={handleImageUpload} 
                      />
                    </>
                  )}
                </label>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Markdown Workspace with Live Preview split pane */}
        <div className="xl:col-span-2 flex flex-col bg-[#0d0f14]/60 border border-[#1f2833]/40 rounded-3xl overflow-hidden h-[680px]">
          {/* Pane Header Controls */}
          <div className="bg-[#0b0c10]/80 border-b border-[#1f2833]/40 px-6 py-4 flex items-center justify-between">
            <span className="text-xs font-bold text-white tracking-wide uppercase">Markdown Workspace</span>
            
            {/* View Mode triggers */}
            <div className="flex bg-[#151922] p-1 rounded-xl border border-[#1f2833]/30">
              <button
                type="button"
                onClick={() => setEditorMode('write')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer
                  ${editorMode === 'write' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-300'}`}
              >
                <Edit3 className="w-3 h-3" />
                Code
              </button>
              <button
                type="button"
                onClick={() => setEditorMode('preview')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer
                  ${editorMode === 'preview' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-300'}`}
              >
                <Eye className="w-3 h-3" />
                Render
              </button>
              <button
                type="button"
                onClick={() => setEditorMode('split')}
                className={`hidden md:flex px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider items-center gap-1.5 transition-all cursor-pointer
                  ${editorMode === 'split' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-300'}`}
              >
                <Sparkles className="w-3 h-3" />
                Split
              </button>
            </div>
          </div>

          {/* Editor Areas */}
          <div className="flex-1 flex overflow-hidden">
            
            {/* Markdown Code Textarea */}
            {(editorMode === 'write' || editorMode === 'split') && (
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="## Introduction&#10;Write your post content using standard markdown syntax..."
                className={`w-full h-full bg-transparent p-6 text-xs text-white placeholder-gray-700 font-mono focus:outline-none resize-none overflow-y-auto leading-relaxed border-r border-[#1f2833]/20
                  ${editorMode === 'split' ? 'md:w-1/2' : 'w-full'}`}
              />
            )}

            {/* Markdown Live Preview Container */}
            {(editorMode === 'preview' || editorMode === 'split') && (
              <div 
                className={`p-6 overflow-y-auto prose prose-invert max-w-none text-xs text-gray-300 leading-relaxed font-sans
                  ${editorMode === 'split' ? 'md:w-1/2 w-full' : 'w-full'}`}
              >
                {content ? (
                  <ReactMarkdown 
                    components={{
                      h1: ({node, ...props}) => <h1 className="text-white text-xl font-black mt-6 mb-3 border-b border-[#1f2833]/20 pb-2" {...props} />,
                      h2: ({node, ...props}) => <h2 className="text-white text-lg font-bold mt-5 mb-2.5" {...props} />,
                      h3: ({node, ...props}) => <h3 className="text-white text-md font-bold mt-4 mb-2" {...props} />,
                      p: ({node, ...props}) => <p className="mb-4" {...props} />,
                      ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-4 space-y-1.5" {...props} />,
                      ol: ({node, ...props}) => <ol className="list-decimal pl-6 mb-4 space-y-1.5" {...props} />,
                      li: ({node, ...props}) => <li className="pl-1" {...props} />,
                      blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-blue-500 pl-4 py-1 italic bg-blue-950/10 rounded-r-xl my-4 text-gray-400" {...props} />,
                      code: ({node, ...props}) => <code className="bg-[#151922] px-1.5 py-0.5 rounded font-mono text-[10px] text-emerald-400 border border-[#1f2833]/20" {...props} />,
                      pre: ({node, ...props}) => <pre className="bg-[#0b0c10] border border-[#1f2833]/40 p-4 rounded-2xl font-mono text-[10px] overflow-x-auto my-4 text-emerald-300" {...props} />,
                      a: ({node, ...props}) => <a className="text-blue-400 underline hover:text-blue-300" {...props} />,
                    }}
                  >
                    {content}
                  </ReactMarkdown>
                ) : (
                  <div className="h-full flex items-center justify-center text-gray-600">
                    <p>Live preview matches markup...</p>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
