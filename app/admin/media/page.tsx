// app/admin/media/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Image as ImageIcon,
  Upload,
  Copy,
  Check,
  Search,
  ExternalLink,
  Share2,
  BookOpen,
  LayoutGrid,
  List,
  Eye,
  RefreshCw,
  FolderOpen,
  Briefcase,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';
import { ADMIN_ROUTES } from '@/lib/admin-routes';
import AdminPageHeader from '../components/AdminPageHeader';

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
  deletable?: boolean;
}

export default function AdminMediaGalleryPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const [uploading, setUploading] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null);
  const [socialSimTab, setSocialSimTab] = useState<'whatsapp' | 'twitter' | 'linkedin'>('whatsapp');
  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);

  useEffect(() => {
    loadMedia();
  }, []);

  const loadMedia = async () => {
    setLoading(true);
    try {
      const res = await fetchFromApi<any>('/api/admin/media');
      const list = res.data || res.media;
      if (res.success && Array.isArray(list)) {
        setItems(list);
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
    setUploadNotice(`Uploading ${files.length} file(s)...`);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', file.name.startsWith('og-') ? 'og' : 'blog');
      formData.append('name', file.name);

      try {
        await fetchFromApi<any>('/api/admin/media', {
          method: 'POST',
          body: formData,
        });
      } catch (err) {
        console.error('Upload failed for', file.name, err);
      }
    }

    setUploading(false);
    setUploadNotice(null);
    loadMedia();
  };

  const handleDeleteAsset = async (item: MediaItem) => {
    try {
      const res = await fetchFromApi(`/api/admin/media?key=${encodeURIComponent(item.key)}`, {
        method: 'DELETE',
      });
      if (res.success) {
        setItems((prev) => prev.filter((m) => m.key !== item.key));
        setConfirmDeleteKey(null);
        if (activeItem?.key === item.key) setActiveItem(null);
      }
    } catch (err) {
      console.error('Failed to delete media:', err);
    }
  };

  const copyToClipboard = (text: string, key: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setCopiedType(type);
    setTimeout(() => {
      setCopiedKey(null);
      setCopiedType(null);
    }, 2200);
  };

  const categories = [
    'ALL',
    ...Array.from(new Set(items.map((i) => i.category || 'General Media'))),
  ];

  const filteredItems = items.filter((item) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      (item.name && item.name.toLowerCase().includes(q)) ||
      (item.title && item.title.toLowerCase().includes(q)) ||
      (item.category && item.category.toLowerCase().includes(q)) ||
      (item.description && item.description.toLowerCase().includes(q));

    if (!matchesSearch) return false;
    if (selectedCategory === 'ALL') return true;
    return item.category === selectedCategory;
  });

  const blogHeroesCount = items.filter((i) => i.category === 'Blog Heroes').length;
  const ogBannersCount = items.filter((i) => i.isOgBanner).length;
  const uploadedCount = items.filter((i) => i.deletable).length;

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Shared App Assets & CDN"
        title="Visual Media Gallery"
        subtitle="Reuse curated blog hero covers, 1200×630 Open Graph banners, case study screenshots, or upload custom media."
        actions={
          <>
            <button
              type="button"
              onClick={loadMedia}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-slate-300 text-xs font-semibold text-[#071124] cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Sync</span>
            </button>
            <label className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold transition-colors">
              <Upload className="w-3.5 h-3.5 text-[#E5A83B]" aria-hidden="true" />
              <span>{uploading ? 'Uploading…' : 'Upload New'}</span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
          </>
        }
      />

      {/* Minimalist Architectural Asset Metrics Strip */}
      <div className="rounded-2xl bg-[#050C1B] text-white border border-white/[0.1] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
        {[
          { label: 'Total Assets Indexed', val: items.length, accent: 'text-white' },
          { label: 'Blog Hero Library', val: blogHeroesCount, accent: 'text-[#00C896]' },
          { label: 'Social OG Banners', val: ogBannersCount, accent: 'text-[#E5A83B]' },
          { label: 'Custom / R2 Uploads', val: uploadedCount, accent: 'text-sky-300' },
        ].map((stat) => (
          <div key={stat.label} className="p-4 sm:p-5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block">
              {stat.label}
            </span>
            <span className={`text-2xl font-extrabold font-mono mt-1 block tabular-nums ${stat.accent}`}>
              {stat.val}
            </span>
          </div>
        ))}
      </div>

      {uploadNotice && (
        <div className="rounded-xl bg-blue-50 border border-blue-200 text-[#0047AB] px-4 py-3 flex items-center gap-2.5 text-xs font-semibold">
          <RefreshCw className="w-4 h-4 animate-spin" />
          <span>{uploadNotice}</span>
        </div>
      )}

      {/* Search & Category Filter Rail */}
      <div className="rounded-2xl bg-white border border-slate-200/80 p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by keyword, file name, or vertical…"
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-[#FAFBFD] text-xs text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB]"
            />
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 p-1 bg-[#FAFBFD] self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid View"
              className={`p-1.5 rounded-lg cursor-pointer ${
                viewMode === 'grid' ? 'bg-[#071124] text-white' : 'text-slate-500 hover:text-[#071124]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List View"
              className={`p-1.5 rounded-lg cursor-pointer ${
                viewMode === 'list' ? 'bg-[#071124] text-white' : 'text-slate-500 hover:text-[#071124]'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 border transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#071124] text-white border-[#071124]'
                  : 'bg-[#FAFBFD] text-slate-600 border-slate-200 hover:border-[#0047AB]/50'
              }`}
            >
              {cat === 'ALL' ? `All Assets (${items.length})` : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Assets Canvas */}
      {loading ? (
        <div className="py-20 rounded-2xl bg-white border border-slate-200/80 flex flex-col items-center justify-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-[#071124] animate-spin" />
          <p className="text-xs font-mono text-slate-500">Scanning gallery &amp; CDN assets…</p>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="py-16 text-center rounded-2xl bg-white border border-slate-200/80 p-8 space-y-3">
          <FolderOpen className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-[#071124]">No matching assets found</h3>
          <p className="text-xs text-slate-500">Clear your filter or upload a new graphic.</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const isCopiedUrl = copiedKey === item.key && copiedType === 'url';
            const isCopiedMd = copiedKey === item.key && copiedType === 'md';
            return (
              <div
                key={item.key + item.url}
                className="group rounded-2xl bg-white border border-slate-200/80 hover:border-[#0047AB]/40 overflow-hidden flex flex-col justify-between transition-all"
              >
                <div
                  className="relative aspect-[16/10] w-full bg-[#050C1B] cursor-pointer overflow-hidden"
                  onClick={() => setActiveItem(item)}
                >
                  <img
                    src={item.url}
                    alt={item.title || item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-[#050C1B]/80 backdrop-blur-sm text-white text-[10px] font-mono">
                      {item.category}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-[#040914]/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#071124] text-xs font-bold shadow">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview &amp; Use</span>
                    </span>
                  </div>
                </div>

                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <h3 className="font-bold text-[#071124] text-sm truncate">{item.title || item.name}</h3>
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span className="truncate max-w-[180px]">{item.name}</span>
                      <span>{item.size ? `${Math.round(item.size / 1024)} KB` : item.storage}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => copyToClipboard(item.url, item.key, 'url')}
                      className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 border cursor-pointer ${
                        isCopiedUrl
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-[#FAFBFD] border-slate-200 text-slate-700 hover:border-[#0047AB]/50'
                      }`}
                    >
                      {isCopiedUrl ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{isCopiedUrl ? 'Copied' : 'URL'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => copyToClipboard(`![${item.title || item.name}](${item.url})`, item.key, 'md')}
                      className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 border cursor-pointer ${
                        isCopiedMd
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-[#FAFBFD] border-slate-200 text-slate-700 hover:border-[#0047AB]/50'
                      }`}
                    >
                      {isCopiedMd ? <Check className="w-3 h-3" /> : <BookOpen className="w-3 h-3" />}
                      <span>{isCopiedMd ? 'Copied' : 'MD'}</span>
                    </button>

                    <Link
                      href={ADMIN_ROUTES.blogNewWithImage(item.url, item.title || item.name)}
                      className="py-1.5 px-2 rounded-lg bg-[#071124] hover:bg-[#0047AB] text-white text-[11px] font-bold flex items-center justify-center gap-1 transition-colors"
                    >
                      <span>Use Cover</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAFBFD] border-b border-slate-200/80 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3.5 px-5">Preview</th>
                  <th className="py-3.5 px-5">Asset</th>
                  <th className="py-3.5 px-5">Collection</th>
                  <th className="py-3.5 px-5">Storage</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredItems.map((item) => (
                  <tr key={item.key + item.url} className="hover:bg-[#FAFBFD]">
                    <td className="py-3 px-5">
                      <button
                        type="button"
                        onClick={() => setActiveItem(item)}
                        className="w-16 h-10 rounded-lg overflow-hidden bg-[#050C1B] cursor-pointer block"
                      >
                        <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                      </button>
                    </td>
                    <td className="py-3 px-5">
                      <div className="font-bold text-[#071124]">{item.title || item.name}</div>
                      <div className="text-[11px] font-mono text-slate-400">{item.url}</div>
                    </td>
                    <td className="py-3 px-5">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-medium">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3 px-5 font-mono text-[11px] text-slate-500">
                      {item.storage}
                    </td>
                    <td className="py-3 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => copyToClipboard(item.url, item.key, 'url')}
                          className="px-2.5 py-1 rounded-full border border-slate-200 bg-white hover:border-[#0047AB]/50 text-[11px] font-semibold cursor-pointer"
                        >
                          Copy URL
                        </button>
                        <Link
                          href={ADMIN_ROUTES.blogNewWithImage(item.url, item.title || item.name)}
                          className="px-3 py-1 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-[11px] font-bold"
                        >
                          New Article
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Inspector Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-[#040914]/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-slate-200">
            <div className="px-6 py-4 bg-[#050C1B] text-white flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <ImageIcon className="w-4 h-4 text-[#E5A83B] shrink-0" />
                <div className="min-w-0">
                  <h3 className="font-bold text-sm truncate">{activeItem.title || activeItem.name}</h3>
                  <span className="text-[11px] font-mono text-slate-400">
                    {activeItem.category} · {activeItem.storage}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#050C1B] aspect-[16/9] w-full">
                <img
                  src={activeItem.url}
                  alt={activeItem.title || activeItem.name}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="rounded-xl bg-[#FAFBFD] border border-slate-200 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#071124] inline-flex items-center gap-1.5">
                    <Share2 className="w-3.5 h-3.5 text-[#0047AB]" /> Social Share Preview
                  </span>
                  <div className="inline-flex gap-1">
                    {(['whatsapp', 'twitter', 'linkedin'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setSocialSimTab(tab)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold capitalize cursor-pointer ${
                          socialSimTab === tab
                            ? 'bg-[#071124] text-white'
                            : 'bg-white text-slate-600 border border-slate-200'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {socialSimTab === 'whatsapp' && (
                  <div className="max-w-sm mx-auto bg-[#DCF8C6] rounded-xl p-2.5 border border-emerald-200 space-y-1.5">
                    <div className="rounded-lg overflow-hidden aspect-[1.91/1] bg-[#050C1B]">
                      <img src={activeItem.url} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="text-xs font-bold text-[#071124]">{activeItem.title || activeItem.name}</div>
                    <div className="text-[10px] text-slate-500">bitworkske.com</div>
                  </div>
                )}

                {socialSimTab === 'twitter' && (
                  <div className="max-w-md mx-auto bg-[#050C1B] text-white rounded-xl p-3 space-y-2">
                    <div className="rounded-lg overflow-hidden aspect-[1.91/1]">
                      <img src={activeItem.url} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="text-xs font-bold">{activeItem.title || activeItem.name}</div>
                    <div className="text-[11px] text-slate-400">bitworkske.com</div>
                  </div>
                )}

                {socialSimTab === 'linkedin' && (
                  <div className="max-w-md mx-auto bg-white rounded-xl border border-slate-300 overflow-hidden">
                    <div className="aspect-[1.91/1]">
                      <img src={activeItem.url} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-3 bg-slate-50 border-t border-slate-200">
                      <div className="text-xs font-bold text-[#071124]">{activeItem.title || activeItem.name}</div>
                      <div className="text-[11px] text-slate-500">bitworkske.com</div>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">Resource URL</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={activeItem.url}
                      className="w-full px-3 py-2 rounded-xl bg-[#FAFBFD] border border-slate-200 text-xs font-mono text-[#071124]"
                    />
                    <button
                      type="button"
                      onClick={() => copyToClipboard(activeItem.url, activeItem.key, 'url')}
                      className="px-3.5 py-2 rounded-xl bg-[#071124] text-white text-xs font-bold cursor-pointer"
                    >
                      Copy
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">Markdown Tag</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={`![${activeItem.title || activeItem.name}](${activeItem.url})`}
                      className="w-full px-3 py-2 rounded-xl bg-[#FAFBFD] border border-slate-200 text-xs font-mono text-[#071124]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        copyToClipboard(`![${activeItem.title || activeItem.name}](${activeItem.url})`, activeItem.key, 'md')
                      }
                      className="px-3.5 py-2 rounded-xl bg-[#071124] text-white text-xs font-bold cursor-pointer"
                    >
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-[#FAFBFD] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={ADMIN_ROUTES.blogNewWithImage(activeItem.url, activeItem.title || activeItem.name)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#E5A83B]" />
                  <span>New Blog Article</span>
                </Link>
                <Link
                  href={ADMIN_ROUTES.caseStudyNewWithImage(activeItem.url)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-[#0047AB]/50 text-[#071124] text-xs font-semibold"
                >
                  <Briefcase className="w-3.5 h-3.5 text-[#0047AB]" />
                  <span>New Case Study</span>
                </Link>
                <Link
                  href={ADMIN_ROUTES.productNewWithImage(activeItem.url)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-[#0047AB]/50 text-[#071124] text-xs font-semibold"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#0047AB]" />
                  <span>New Product</span>
                </Link>
              </div>

              <div className="flex items-center gap-2">
                {activeItem.deletable && (
                  confirmDeleteKey === activeItem.key ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleDeleteAsset(activeItem)}
                        className="px-3 py-1.5 rounded-full bg-rose-600 text-white text-xs font-bold cursor-pointer"
                      >
                        Confirm Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteKey(null)}
                        className="px-3 py-1.5 rounded-full bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteKey(activeItem.key)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete Upload</span>
                    </button>
                  )
                )}
                <a
                  href={activeItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-[#0047AB] text-xs font-semibold"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Raw</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
