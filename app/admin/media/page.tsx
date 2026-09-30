// app/admin/media/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Image as ImageIcon,
  Upload,
  Copy,
  Check,
  Search,
  ExternalLink,
  Download,
  Filter,
  Sparkles,
  Share2,
  BookOpen,
  LayoutGrid,
  List,
  Layers,
  CheckCircle2,
  Eye,
  RefreshCw,
  FolderOpen,
  Tag,
  Info,
  Maximize2,
  X
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';

interface MediaItem {
  key: string;
  name: string;
  title?: string;
  category?: string;
  description?: string;
  url: string;
  size?: number;
  uploadedAt?: string;
  isOgBanner?: boolean;
  storage?: string;
}

export default function AdminMediaGalleryPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedType, setCopiedType] = useState<string | null>(null);
  
  // Upload state
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);
  
  // Lightbox / Inspect state
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null);
  const [socialSimTab, setSocialSimTab] = useState<'whatsapp' | 'twitter' | 'linkedin'>('whatsapp');

  useEffect(() => {
    loadMedia();
  }, []);

  const loadMedia = async () => {
    setLoading(true);
    try {
      const res = await fetchFromApi<any>('/api/admin/media');
      if (res.success && Array.isArray(res.data || res.media)) {
        setItems(res.data || res.media);
      }
    } catch (err) {
      console.error('Failed to load media:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setUploadProgress(`Uploading ${files.length} file(s) to Cloudflare R2...`);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', file.name.startsWith('og-') ? 'og' : 'blog');
      formData.append('name', file.name);

      try {
        await fetchFromApi<any>('/api/admin/media', {
          method: 'POST',
          body: formData
        });
      } catch (err) {
        console.error('Upload failed for', file.name, err);
      }
    }

    setUploading(false);
    setUploadProgress(null);
    loadMedia();
  };

  const copyToClipboard = (text: string, key: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setCopiedType(type);
    setTimeout(() => {
      setCopiedKey(null);
      setCopiedType(null);
    }, 2500);
  };

  // Categories extracted from items
  const categories = ['ALL', 'Social OG Banners', ...Array.from(new Set(items.map(i => i.category || 'General Media').filter(c => c && c !== 'Social OG Banners')))];

  const filteredItems = items.filter(item => {
    const matchesSearch = 
      (item.name && item.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.title && item.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.category && item.category.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedCategory === 'ALL') return true;
    if (selectedCategory === 'Social OG Banners') return item.isOgBanner;
    return item.category === selectedCategory;
  });

  const totalOgBanners = items.filter(i => i.isOgBanner).length;
  const totalSizeBytes = items.reduce((acc, curr) => acc + (curr.size || 0), 0);
  const totalSizeFormatted = (totalSizeBytes / (1024 * 1024)).toFixed(2);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#0B1B3D] via-[#0047AB] to-[#002866] rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-400/20 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-blue-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Cloudflare R2 Storage & Asset Hub</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Media & Campaign Gallery
            </h1>
            <p className="text-sm text-blue-100/90 max-w-2xl">
              High-resolution social media open graph banners (1200×630px), campaign graphics, and blog visual assets synced to Cloudflare CDN storage.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#0047AB] hover:bg-blue-50 font-bold text-xs shadow-md transition-all active:scale-95">
              <Upload className="w-4 h-4" />
              <span>Upload New Asset</span>
              <input 
                type="file" 
                multiple 
                accept="image/*" 
                onChange={handleFileUpload} 
                className="hidden" 
                disabled={uploading}
              />
            </label>

            <button
              onClick={loadMedia}
              disabled={loading}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition-all backdrop-blur-md"
              title="Refresh Media List"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Sync</span>
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
            <span className="text-[11px] text-blue-200 block font-medium">Total Assets</span>
            <span className="text-xl font-black text-white">{items.length}</span>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
            <span className="text-[11px] text-blue-200 block font-medium">Social OG Banners</span>
            <span className="text-xl font-black text-emerald-300">{totalOgBanners} Industries</span>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
            <span className="text-[11px] text-blue-200 block font-medium">Storage Used</span>
            <span className="text-xl font-black text-white">{totalSizeFormatted} MB</span>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
            <span className="text-[11px] text-blue-200 block font-medium">Storage Engine</span>
            <span className="text-xl font-black text-cyan-300">Cloudflare R2</span>
          </div>
        </div>
      </div>

      {uploadProgress && (
        <div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-xl flex items-center gap-3 animate-pulse text-xs font-semibold">
          <RefreshCw className="w-4 h-4 animate-spin text-[#0047AB]" />
          <span>{uploadProgress}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by industry, name, or keywords (e.g. M-Pesa, Healthcare)..."
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0047AB] focus:border-transparent bg-slate-50/50"
            />
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex rounded-lg border border-slate-200 p-1 bg-slate-50">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-md text-xs font-medium transition-all ${viewMode === 'grid' ? 'bg-white text-[#0047AB] shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-md text-xs font-medium transition-all ${viewMode === 'list' ? 'bg-white text-[#0047AB] shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg font-bold shrink-0 transition-all text-[11px] ${
                selectedCategory === cat
                  ? 'bg-[#0047AB] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {cat === 'ALL' ? 'All Assets' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Media Grid / List Content */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center space-y-3 bg-white rounded-2xl border border-slate-200">
          <div className="w-8 h-8 rounded-full border-3 border-slate-200 border-t-3 border-t-[#0047AB] animate-spin" />
          <p className="text-xs font-bold text-slate-600">Loading Cloudflare Media Assets...</p>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
          <FolderOpen className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-800">No assets found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search terms or upload new graphics into the gallery.
          </p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const isCopiedUrl = copiedKey === item.key && copiedType === 'url';
            const isCopiedMd = copiedKey === item.key && copiedType === 'md';
            const isCopiedTag = copiedKey === item.key && copiedType === 'tag';

            return (
              <div
                key={item.key}
                className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between hover:border-blue-300"
              >
                {/* Thumbnail Preview */}
                <div 
                  className="relative aspect-[1.91/1] w-full bg-slate-900 cursor-pointer overflow-hidden group/img"
                  onClick={() => setActiveItem(item)}
                >
                  <img
                    src={item.url}
                    alt={item.title || item.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover/img:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end justify-between p-3">
                    <span className="text-[11px] font-bold text-white flex items-center gap-1.5 drop-shadow">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect & Preview</span>
                    </span>
                    <span className="text-[10px] font-bold bg-white/20 backdrop-blur-md px-2 py-0.5 rounded text-white border border-white/30">
                      1200×630
                    </span>
                  </div>

                  {/* Top Badges */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    {item.isOgBanner && (
                      <span className="px-2 py-0.5 rounded-md bg-[#0047AB] text-white text-[10px] font-black uppercase tracking-wider shadow-sm">
                        OG Banner
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-md text-slate-200 text-[10px] font-medium border border-white/10">
                      {item.category || 'Media'}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-1 group-hover:text-[#0047AB] transition-colors">
                      {item.title || item.name}
                    </h3>
                    {item.description && (
                      <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="text-[10px] text-slate-400 font-mono flex items-center justify-between border-t border-slate-100 pt-2.5">
                    <span className="truncate max-w-[170px]">{item.name}</span>
                    <span>{item.size ? `${(item.size / 1024).toFixed(0)} KB` : 'R2'}</span>
                  </div>

                  {/* Action Toolbar */}
                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    <button
                      onClick={() => copyToClipboard(item.url, item.key, 'url')}
                      className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all border ${
                        isCopiedUrl 
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-700' 
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-blue-50 hover:text-[#0047AB] hover:border-blue-200'
                      }`}
                      title="Copy public CDN link to clipboard"
                    >
                      {isCopiedUrl ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{isCopiedUrl ? 'Copied' : 'Link'}</span>
                    </button>

                    <button
                      onClick={() => copyToClipboard(`![${item.title || item.name}](${item.url})`, item.key, 'md')}
                      className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all border ${
                        isCopiedMd 
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-700' 
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-blue-50 hover:text-[#0047AB] hover:border-blue-200'
                      }`}
                      title="Copy markdown code for blog posts"
                    >
                      {isCopiedMd ? <Check className="w-3 h-3 text-emerald-600" /> : <BookOpen className="w-3 h-3" />}
                      <span>{isCopiedMd ? 'Copied' : 'MD'}</span>
                    </button>

                    <button
                      onClick={() => copyToClipboard(`<meta property="og:image" content="${item.url}" />`, item.key, 'tag')}
                      className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all border ${
                        isCopiedTag 
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-700' 
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-blue-50 hover:text-[#0047AB] hover:border-blue-200'
                      }`}
                      title="Copy HTML OpenGraph Meta Tag"
                    >
                      {isCopiedTag ? <Check className="w-3 h-3 text-emerald-600" /> : <Tag className="w-3 h-3" />}
                      <span>{isCopiedTag ? 'Copied' : 'Meta'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4">Preview</th>
                  <th className="py-3 px-4">Title & Industry</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Dimensions</th>
                  <th className="py-3 px-4">Size</th>
                  <th className="py-3 px-4 text-right">Quick Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs font-medium">
                {filteredItems.map((item) => (
                  <tr key={item.key} className="hover:bg-blue-50/40 transition-colors">
                    <td className="py-3 px-4">
                      <div 
                        className="w-16 h-10 rounded-lg overflow-hidden bg-slate-900 relative cursor-pointer"
                        onClick={() => setActiveItem(item)}
                      >
                        <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-900">
                      <div>{item.title || item.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{item.name}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold">
                        {item.category || 'General'}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-500">1200×630</td>
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-500">
                      {item.size ? `${(item.size / 1024).toFixed(0)} KB` : '—'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => copyToClipboard(item.url, item.key, 'url')}
                          className="px-2.5 py-1 rounded bg-slate-100 hover:bg-[#0047AB] hover:text-white text-slate-700 text-[11px] font-bold transition-all"
                        >
                          Copy Link
                        </button>
                        <button
                          onClick={() => copyToClipboard(`![${item.title || item.name}](${item.url})`, item.key, 'md')}
                          className="px-2.5 py-1 rounded bg-slate-100 hover:bg-[#0047AB] hover:text-white text-slate-700 text-[11px] font-bold transition-all"
                        >
                          MD
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Lightbox / Inspector Modal with Social Card Simulation */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-slate-200">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#0047AB] text-white flex items-center justify-center font-bold">
                  <ImageIcon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{activeItem.title || activeItem.name}</h3>
                  <span className="text-[11px] text-slate-500">{activeItem.category} • 1200×630px</span>
                </div>
              </div>
              <button
                onClick={() => setActiveItem(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-slate-200/60 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              {/* Full Image Preview */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-950 aspect-[1.91/1] w-full relative shadow-inner">
                <img
                  src={activeItem.url}
                  alt={activeItem.title || activeItem.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Social Share Simulation Tabs */}
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-[#0047AB]" />
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Social Link Preview Simulation
                    </h4>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {(['whatsapp', 'twitter', 'linkedin'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setSocialSimTab(tab)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold capitalize transition-all ${
                          socialSimTab === tab 
                            ? 'bg-[#0047AB] text-white shadow-xs' 
                            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Preview Box */}
                {socialSimTab === 'whatsapp' && (
                  <div className="max-w-sm mx-auto bg-[#DCF8C6] rounded-xl p-2.5 shadow-sm space-y-1.5 border border-emerald-200">
                    <div className="rounded-lg overflow-hidden bg-slate-900 aspect-[1.91/1]">
                      <img src={activeItem.url} alt="WhatsApp Preview" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-1">
                      <div className="text-[13px] font-bold text-slate-900 leading-tight">
                        {activeItem.title || 'BitWorks Custom Software'}
                      </div>
                      <div className="text-[11px] text-slate-600 line-clamp-1 mt-0.5">
                        {activeItem.description || 'Enterprise software engineering and fintech automation.'}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1">bitworkske.com</div>
                    </div>
                  </div>
                )}

                {socialSimTab === 'twitter' && (
                  <div className="max-w-md mx-auto bg-black text-white rounded-2xl p-3 border border-slate-800 space-y-2">
                    <div className="rounded-xl overflow-hidden aspect-[1.91/1]">
                      <img src={activeItem.url} alt="Twitter Preview" className="w-full h-full object-cover" />
                    </div>
                    <div className="px-1">
                      <div className="text-[11px] text-slate-400 uppercase tracking-wider">bitworkske.com</div>
                      <div className="text-xs font-bold text-white">{activeItem.title}</div>
                      <div className="text-[11px] text-slate-400 line-clamp-1">{activeItem.description}</div>
                    </div>
                  </div>
                )}

                {socialSimTab === 'linkedin' && (
                  <div className="max-w-md mx-auto bg-white rounded-xl border border-slate-300 overflow-hidden shadow-sm">
                    <div className="aspect-[1.91/1]">
                      <img src={activeItem.url} alt="LinkedIn Preview" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-3 bg-slate-50 border-t border-slate-200">
                      <div className="text-xs font-bold text-slate-900">{activeItem.title}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">bitworkske.com • 1 min read</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Direct Code Snippets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-600">Direct CDN Link:</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={activeItem.url}
                      className="w-full px-3 py-2 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono text-slate-800 select-all"
                    />
                    <button
                      onClick={() => copyToClipboard(activeItem.url, activeItem.key, 'url')}
                      className="px-3 py-2 rounded-lg bg-[#0047AB] text-white text-xs font-bold shrink-0 hover:bg-blue-700"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-600">Blog Markdown Snippet:</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={`![${activeItem.title || activeItem.name}](${activeItem.url})`}
                      className="w-full px-3 py-2 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono text-slate-800 select-all"
                    />
                    <button
                      onClick={() => copyToClipboard(`![${activeItem.title || activeItem.name}](${activeItem.url})`, activeItem.key, 'md')}
                      className="px-3 py-2 rounded-lg bg-[#0047AB] text-white text-xs font-bold shrink-0 hover:bg-blue-700"
                    >
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
              <Link
                href={`/admin/blog/new`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 text-[#0047AB] hover:bg-blue-100 font-bold text-xs transition-all"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Create Blog Article With This Asset</span>
              </Link>

              <div className="flex items-center gap-2">
                <a
                  href={activeItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-[#0047AB] font-bold text-xs flex items-center gap-1.5 shadow-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Full Image</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
