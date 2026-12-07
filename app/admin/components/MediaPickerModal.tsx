'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Upload,
  Check,
  X,
  Image as ImageIcon,
  FolderOpen,
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';

export interface GalleryMediaItem {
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

interface MediaPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (asset: GalleryMediaItem) => void;
  targetLabel?: string;
  defaultCategory?: string;
  confirmLabel?: string;
}

export default function MediaPickerModal({
  isOpen,
  onClose,
  onSelect,
  targetLabel = 'Selected Asset',
  defaultCategory = 'ALL',
  confirmLabel = 'Use Selected Image',
}: MediaPickerModalProps) {
  const [items, setItems] = useState<GalleryMediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<'gallery' | 'upload'>('gallery');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(defaultCategory);
  const [selected, setSelected] = useState<GalleryMediaItem | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const loadGallery = async () => {
    setLoading(true);
    try {
      const res = await fetchFromApi<any>('/api/admin/media');
      const list = Array.isArray(res.data || res.media) ? res.data || res.media : [];
      setItems(list);
    } catch (err) {
      console.error('Failed to load app media gallery:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      setCategory(defaultCategory);
      setSelected(null);
      setUploadError('');
      setTab('gallery');
      loadGallery();
    }
  }, [isOpen, defaultCategory]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((i) => i.category || 'General Media')));
    return ['ALL', ...unique];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== 'ALL' && item.category !== category) return false;
      if (!q) return true;
      return (
        (item.title || '').toLowerCase().includes(q) ||
        (item.name || '').toLowerCase().includes(q) ||
        (item.category || '').toLowerCase().includes(q) ||
        (item.description || '').toLowerCase().includes(q)
      );
    });
  }, [items, category, query]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError('');
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', file.name.startsWith('og-') ? 'og' : 'blog');

    try {
      const data = await fetchFromApi<any>('/api/admin/media', {
        method: 'POST',
        body: formData,
      });
      if (data.success && data.url) {
        const uploadedAsset: GalleryMediaItem = {
          key: data.key || data.name || file.name,
          name: data.name || file.name,
          title: file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' '),
          category: 'Uploaded Media',
          url: data.url,
          storage: 'Uploaded',
        };
        await loadGallery();
        setSelected(uploadedAsset);
        setTab('gallery');
      } else {
        setUploadError(data.error || 'Upload failed. Check file size or connection.');
      }
    } catch (err: any) {
      setUploadError(err.message || 'Upload error.');
    } finally {
      setUploading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#040914]/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="BitWorks App Visual Gallery"
    >
      <div className="w-full max-w-5xl h-[82vh] max-h-[720px] rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-[#050C1B] text-white flex items-center justify-between gap-4 border-b border-white/[0.08]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-white/[0.08] border border-white/[0.12] flex items-center justify-center shrink-0">
              <ImageIcon className="w-4 h-4 text-[#E5A83B]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold tracking-tight text-white">BitWorks App Gallery</h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.08] text-[#00C896] border border-white/[0.1] truncate">
                  {targetLabel}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Reuse curated blog heroes, OG banners, case study screenshots, or upload new artwork.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close visual gallery"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter & Tab Strip */}
        <div className="px-6 py-3 bg-[#FAFBFD] border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex items-center p-1 rounded-xl bg-white border border-slate-200 self-start">
            <button
              type="button"
              onClick={() => setTab('gallery')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                tab === 'gallery'
                  ? 'bg-[#071124] text-white'
                  : 'text-slate-600 hover:text-[#071124]'
              }`}
            >
              Browse App Gallery ({items.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('upload')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                tab === 'upload'
                  ? 'bg-[#071124] text-white'
                  : 'text-slate-600 hover:text-[#071124]'
              }`}
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Upload New</span>
            </button>
          </div>

          {tab === 'gallery' && (
            <div className="relative w-full sm:w-72">
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, vertical, filename..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs text-[#071124] placeholder:text-slate-400 focus:outline-none focus:border-[#0047AB]"
              />
            </div>
          )}
        </div>

        {tab === 'gallery' && (
          <div className="px-6 py-2.5 bg-white border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold shrink-0 border transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#0047AB] text-white border-[#0047AB]'
                    : 'bg-[#FAFBFD] text-slate-600 border-slate-200 hover:border-[#0047AB]/50'
                }`}
              >
                {cat === 'ALL' ? 'All Assets' : cat}
              </button>
            ))}
          </div>
        )}

        {/* Canvas */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#FAFBFD] min-h-0">
          {tab === 'upload' ? (
            <div className="h-full flex flex-col items-center justify-center">
              <label className="w-full max-w-lg rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#0047AB] bg-white p-12 flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors">
                {uploading ? (
                  <>
                    <div className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-[#0047AB] animate-spin" />
                    <span className="text-xs font-semibold text-slate-600">Uploading asset...</span>
                  </>
                ) : (
                  <>
                    <div className="w-11 h-11 rounded-xl bg-[#050C1B] text-[#E5A83B] flex items-center justify-center">
                      <Upload className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="text-center space-y-1">
                      <p className="text-xs font-bold text-[#071124]">
                        Click to upload an image into the gallery
                      </p>
                      <p className="text-[11px] text-slate-500">
                        PNG, JPG, WEBP or SVG — synced automatically for reuse across articles.
                      </p>
                    </div>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUpload}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
              {uploadError && (
                <p className="text-xs font-semibold text-rose-600 mt-3">{uploadError}</p>
              )}
            </div>
          ) : loading ? (
            <div className="h-full flex flex-col items-center justify-center gap-3">
              <div className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-[#0047AB] animate-spin" />
              <span className="text-xs text-slate-500 font-medium">Loading app visual library...</span>
            </div>
          ) : filtered.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-2">
              <FolderOpen className="w-9 h-9 text-slate-300" aria-hidden="true" />
              <p className="text-sm font-bold text-[#071124]">No matching gallery assets</p>
              <p className="text-xs text-slate-500">Try a different keyword or switch category filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {filtered.map((item) => {
                const isSelected = selected?.url === item.url;
                return (
                  <button
                    key={item.key + item.url}
                    type="button"
                    onClick={() => setSelected(item)}
                    onDoubleClick={() => {
                      onSelect(item);
                      onClose();
                    }}
                    className={`group text-left rounded-2xl bg-white border overflow-hidden transition-all cursor-pointer flex flex-col ${
                      isSelected
                        ? 'border-[#0047AB] ring-2 ring-[#0047AB]/25 shadow-md'
                        : 'border-slate-200/90 hover:border-[#0047AB]/50 hover:shadow-sm'
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full bg-[#050C1B] overflow-hidden">
                      <img
                        src={item.url}
                        alt={item.title || item.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#050C1B]/80 backdrop-blur-sm text-[10px] font-mono text-white">
                        {item.category}
                      </span>
                      {isSelected && (
                        <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#0047AB] text-white flex items-center justify-center shadow">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    <div className="p-2.5 space-y-0.5">
                      <div className="text-xs font-bold text-[#071124] truncate">
                        {item.title || item.name}
                      </div>
                      <div className="text-[10px] font-mono text-slate-400 truncate">{item.name}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-slate-600 truncate min-w-0">
            {selected ? (
              <span className="inline-flex items-center gap-2 font-mono text-[11px] bg-[#FAFBFD] border border-slate-200 px-3 py-1 rounded-lg text-[#071124]">
                <Check className="w-3.5 h-3.5 text-[#00C896] shrink-0" aria-hidden="true" />
                <span className="truncate">{selected.url}</span>
              </span>
            ) : (
              <span>Click an asset to select it (or double-click to apply immediately).</span>
            )}
          </div>

          <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-slate-200 text-xs font-bold text-slate-600 hover:text-[#071124] hover:border-slate-300 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!selected}
              onClick={() => {
                if (selected) {
                  onSelect(selected);
                  onClose();
                }
              }}
              className="px-5 py-2 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold transition-colors disabled:opacity-40 cursor-pointer"
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
