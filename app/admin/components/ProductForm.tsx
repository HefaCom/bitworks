// app/admin/components/ProductForm.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Save,
  Upload,
  ShoppingBag,
  FileText,
  DollarSign,
  Globe,
  Image as ImageIcon,
  Settings,
  Sparkles,
  Trash2,
  Edit3,
  Plus,
  Layers,
  HelpCircle,
  Wand2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';
import { ADMIN_ROUTES } from '@/lib/admin-routes';
import {
  ProductFaq,
  ProductTechSpec,
  FALLBACK_PRODUCTS_MAP,
  parseDeliverablesList,
  parseProductTechSpecs,
  resolveProductAnatomy,
  resolveProductSpecificFaqs,
  suggestProductSeoFaqs,
} from '@/lib/products-catalog';
import AdminPageHeader from './AdminPageHeader';
import MediaPickerModal, { type GalleryMediaItem } from './MediaPickerModal';

interface ProductFormProps {
  productId?: string;
}

const parseProductImages = (imagesStr: string): string[] => {
  if (!imagesStr) return [];
  try {
    const parsed = JSON.parse(imagesStr);
    if (Array.isArray(parsed)) return parsed;
  } catch {}
  return imagesStr.split(',').map((s) => s.trim()).filter(Boolean);
};

export default function ProductForm({ productId }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(Boolean(productId));
  const [dbId, setDbId] = useState<number | string | null>(null);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [images, setImages] = useState<string[]>(['', '', '', '', '', '']);
  const [fileUrl, setFileUrl] = useState('');
  const [category, setCategory] = useState('Developer Kits');
  const [status, setStatus] = useState<'published' | 'draft'>('published');
  const [deliverables, setDeliverables] = useState<string[]>([]);
  const [techSpecs, setTechSpecs] = useState<ProductTechSpec[]>([]);
  const [fileStructure, setFileStructure] = useState('');
  const [faqs, setFaqs] = useState<ProductFaq[]>([]);

  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ text: string; tone?: 'ok' | 'err' } | null>(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedImageSlot, setSelectedImageSlot] = useState<number | null>(null);

  const showNotice = (text: string, tone: 'ok' | 'err' = 'ok') => {
    setMessage({ text, tone });
    setTimeout(() => setMessage(null), 3500);
  };

  // Pre-fill Cover Slot 1 if navigated from /admin/media?image=...
  useEffect(() => {
    if (productId || typeof window === 'undefined') return;
    const preset = new URLSearchParams(window.location.search).get('image');
    if (preset) {
      setImages((prev) => {
        const next = [...prev];
        next[0] = preset;
        return next;
      });
    }
  }, [productId]);

  useEffect(() => {
    if (!productId) return;
    fetchFromApi<any>(`/api/admin/products?id=${encodeURIComponent(productId)}`)
      .then((resData) => {
        if (resData.success && resData.data) {
          const p = resData.data;
          setDbId(p.id);
          setName(p.name || '');
          setSlug(p.slug || '');
          setPrice(p.price !== undefined ? p.price.toString() : '');
          setDescription(p.description || '');
          setShortDescription(p.short_description || '');
          setMetaTitle(p.meta_title || '');
          setMetaDescription(p.meta_description || '');
          setFileUrl(p.file_url || '');
          setCategory(p.category || 'Developer Kits');

          const parsedImages = parseProductImages(p.images || p.image_url);
          const paddedImages = [...parsedImages];
          while (paddedImages.length < 6) {
            paddedImages.push('');
          }
          setImages(paddedImages);
          setStatus(p.status || 'published');

          const fallback = p.slug ? FALLBACK_PRODUCTS_MAP[p.slug] : undefined;
          const hasDbDeliverables = typeof p.deliverables === 'string' && p.deliverables.trim().length > 0;
          if (hasDbDeliverables && p.deliverables.trim() === '[]') {
            setDeliverables([]);
          } else if (hasDbDeliverables) {
            setDeliverables(parseDeliverablesList(p.deliverables, p.category));
          } else if (fallback?.deliverables) {
            setDeliverables(parseDeliverablesList(fallback.deliverables, p.category));
          }

          const dbSpecs = parseProductTechSpecs(p.tech_stack);
          if (dbSpecs.length > 0) {
            setTechSpecs(dbSpecs);
          } else if (fallback?.tech_stack) {
            setTechSpecs(parseProductTechSpecs(fallback.tech_stack));
          }

          if (typeof p.file_structure === 'string' && p.file_structure.trim()) {
            setFileStructure(p.file_structure.trim());
          } else if (fallback?.file_structure) {
            setFileStructure(fallback.file_structure.trim());
          }

          const hasDbFaqs =
            typeof p.faqs === 'string' && p.faqs.trim().length > 0 && p.faqs.trim() !== '[]';
          setFaqs(
            hasDbFaqs
              ? resolveProductSpecificFaqs(p)
              : resolveProductSpecificFaqs({ ...(fallback || {}), ...p, faqs: fallback?.faqs })
          );
        }
        setFetching(false);
      })
      .catch((err) => {
        console.error('Failed to fetch product:', err);
        setFetching(false);
      });
  }, [productId]);

  const handleNameChange = (val: string) => {
    setName(val);
    if (!productId) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
      setSlug(generatedSlug);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', 'downloads');

    try {
      const data = await fetchFromApi<any>('/api/admin/media', {
        method: 'POST',
        body: formData,
      });
      if (data.success && data.url) {
        setFileUrl(data.url);
        showNotice('Digital payload uploaded.');
      } else {
        showNotice(data.error || 'Upload failed.', 'err');
      }
    } catch (err: any) {
      showNotice(err.message || 'Upload error.', 'err');
    } finally {
      setUploading(false);
    }
  };

  const handleGallerySelect = (asset: GalleryMediaItem) => {
    if (selectedImageSlot === null) return;
    setImages((prev) => {
      const next = [...prev];
      next[selectedImageSlot] = asset.url;
      return next;
    });
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => {
      const next = [...prev];
      next[index] = '';
      return next;
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !slug || price === '') {
      showNotice('Product name, slug, and price are required.', 'err');
      return;
    }

    setLoading(true);
    const targetId =
      dbId !== null && dbId !== undefined
        ? dbId
        : productId && !isNaN(Number(productId))
        ? Number(productId)
        : productId;

    const cleanDeliverables = deliverables.map((d) => d.trim()).filter(Boolean);
    const cleanTechSpecsObj = Object.fromEntries(
      techSpecs
        .map((s) => [s.key.trim(), s.value.trim()] as [string, string])
        .filter(([k, v]) => k.length > 0 && v.length > 0)
    );
    const cleanFaqs = faqs
      .map((f) => ({ q: f.q.trim(), a: f.a.trim() }))
      .filter((f) => f.q.length > 0 && f.a.length > 0);

    const payload = {
      id: targetId,
      name,
      slug,
      price: Number(price),
      description,
      short_description: shortDescription,
      meta_title: metaTitle,
      meta_description: metaDescription,
      images: JSON.stringify(images.filter(Boolean)),
      file_url: fileUrl,
      category,
      status,
      deliverables: JSON.stringify(cleanDeliverables),
      tech_stack: JSON.stringify(cleanTechSpecsObj),
      file_structure: fileStructure.trim(),
      faqs: JSON.stringify(cleanFaqs),
    };

    try {
      const method = productId || dbId ? 'PUT' : 'POST';
      const data = await fetchFromApi('/api/admin/products', {
        method,
        body: JSON.stringify(payload),
      });
      if (data.success) {
        router.push(ADMIN_ROUTES.products);
      } else {
        showNotice(data.error || 'Failed to save changes.', 'err');
      }
    } catch (err: any) {
      showNotice(err.message || 'Server communication error.', 'err');
    } finally {
      setLoading(false);
    }
  };

  const handleAutoPopulateAnatomy = () => {
    const baseDeliverables =
      deliverables.filter((d) => d.trim()).length > 0
        ? deliverables.filter((d) => d.trim())
        : parseDeliverablesList(undefined, category);
    if (deliverables.filter((d) => d.trim()).length === 0) {
      setDeliverables(baseDeliverables);
    }
    const generated = resolveProductAnatomy({
      name: name || 'Digital Product',
      slug,
      category,
      file_url: fileUrl,
      deliverables: JSON.stringify(baseDeliverables),
    });
    setTechSpecs(generated.specs);
    setFileStructure(generated.fileStructure);
  };

  const handleAutoSuggestFaqs = () => {
    const suggestions = suggestProductSeoFaqs({
      name: name || 'Digital Product',
      slug,
      category,
      file_url: fileUrl,
      deliverables: JSON.stringify(deliverables.filter((d) => d.trim())),
    });
    setFaqs((prev) => {
      const existing = new Set(prev.map((item) => item.q.toLowerCase().trim()));
      const merged = [...prev];
      for (const s of suggestions) {
        if (!existing.has(s.q.toLowerCase().trim())) {
          merged.push(s);
        }
      }
      return merged;
    });
  };

  if (fetching) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-[#071124] animate-spin" />
      </div>
    );
  }

  const seoWarnings: string[] = [];
  if (!slug) seoWarnings.push('Slug pointer is missing');
  if (shortDescription.length < 40) seoWarnings.push('Short description target > 40 chars');
  if (!metaTitle) seoWarnings.push('Meta title not configured');
  if (metaDescription.length < 50) seoWarnings.push('Meta description target > 50 chars');
  if (faqs.filter((f) => f.q.trim() && f.a.trim()).length === 0) {
    seoWarnings.push('Add at least 1 product SEO FAQ');
  }

  const inputClass =
    'w-full bg-[#FAFBFD] border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB] transition-colors';
  const labelClass = 'text-[11px] font-mono font-bold text-slate-500 uppercase tracking-wider block';

  return (
    <form onSubmit={handleSave} className="space-y-8 pb-16">
      <AdminPageHeader
        eyebrow={productId ? 'Store Catalog · Edit' : 'Store Catalog · New'}
        title={productId ? 'Edit Shop Product' : 'New Shop Product'}
        subtitle="Configure KES settlement pricing, gallery screenshots, package specs, and product FAQ schema."
        backHref={ADMIN_ROUTES.products}
        backLabel="Back to Shop Products"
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
                href={`/shop/${slug}`}
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Listing</span>
              </Link>
            )}
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5 text-[#E5A83B]" />
              <span>{loading ? 'Saving…' : 'Save Product'}</span>
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Main Column */}
        <div className="xl:col-span-8 space-y-6">
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-4">
            <div className="space-y-1.5">
              <label className={labelClass}>Product Name *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Lipa na M-Pesa Next.js Boilerplate"
                className={`${inputClass} text-sm font-bold`}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className={labelClass}>Product Slug *</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="mpesa-boilerplate"
                className={`${inputClass} font-mono`}
                required
              />
            </div>
          </div>

          {/* Inventory Specifications */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#071124] flex items-center gap-2 border-b border-slate-100 pb-3">
              <ShoppingBag className="w-4 h-4 text-[#0047AB]" />
              <span>Inventory Specifications</span>
            </h2>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className={labelClass}>Short Card Summary</label>
                <span className="text-[10px] font-mono text-slate-400">{shortDescription.length} chars</span>
              </div>
              <textarea
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                rows={2}
                placeholder="Concise summary shown on storefront product cards..."
                className={`${inputClass} resize-none`}
              />
            </div>

            <div className="space-y-1.5">
              <label className={labelClass}>Full Product Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={7}
                placeholder="What buyers receive, architecture highlights, and setup documentation..."
                className={inputClass}
              />
            </div>

            <div className="space-y-2 pt-3 border-t border-slate-100">
              <label className={labelClass}>Digital Payload URL (ZIP / PDF)</label>
              <div className="relative">
                <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={fileUrl}
                  onChange={(e) => setFileUrl(e.target.value)}
                  placeholder="https://assets.bitworkske.com/downloads/..."
                  className={`${inputClass} pl-10 pr-24 font-mono`}
                />
                <label className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 rounded-lg bg-[#071124] hover:bg-[#0047AB] text-white text-[11px] font-bold cursor-pointer inline-flex items-center gap-1">
                  <Upload className="w-3 h-3" />
                  <span>{uploading ? '…' : 'Upload'}</span>
                  <input type="file" className="hidden" onChange={handleFileUpload} disabled={uploading} />
                </label>
              </div>
            </div>
          </div>

          {/* SEO & SERP Preview */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#071124] flex items-center gap-2 border-b border-slate-100 pb-3">
              <Globe className="w-4 h-4 text-[#0047AB]" />
              <span>SERP Listing &amp; Metadata</span>
            </h2>

            <div className="rounded-2xl bg-[#050C1B] text-white border border-white/[0.1] p-4 space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#00C896]">
                Google Search Preview
              </span>
              <div className="text-xs font-mono text-slate-400">
                https://www.bitworkske.com/shop/{slug || 'your-product'}
              </div>
              <div className="text-sm font-bold text-sky-300 truncate">
                {metaTitle || name || 'Product Title | BitWorks Shop'}
              </div>
              <p className="text-xs text-slate-300 line-clamp-2">
                {metaDescription || shortDescription || 'Digital software kit & engineering boilerplate.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className={labelClass}>Meta Title</label>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  placeholder="SEO Search Title..."
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className={labelClass}>Meta Description</label>
                <textarea
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  rows={2}
                  placeholder="Concise SERP description..."
                  className={`${inputClass} resize-none`}
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <span className={labelClass}>Metadata Audit</span>
              {seoWarnings.length === 0 ? (
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 p-3 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>All product metadata checks pass.</span>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {seoWarnings.map((w) => (
                    <div
                      key={w}
                      className="flex items-center gap-2 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{w}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Package Anatomy */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-start gap-2">
                <Layers className="w-4 h-4 text-[#0047AB] mt-0.5 shrink-0" />
                <div>
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#071124]">
                    Package Anatomy &amp; Specs
                  </h2>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Leave blank to auto-synthesize from category, or define custom deliverables &amp; tree.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleAutoPopulateAnatomy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 hover:bg-blue-100 border border-blue-200 text-[#0047AB] text-xs font-bold cursor-pointer shrink-0"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span>Auto-Generate</span>
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className={labelClass}>Included Deliverables ({deliverables.length})</span>
                <button
                  type="button"
                  onClick={() => setDeliverables((prev) => [...prev, ''])}
                  className="text-xs font-bold text-[#0047AB] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Item
                </button>
              </div>
              {deliverables.length > 0 && (
                <div className="space-y-2">
                  {deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={item}
                        onChange={(e) =>
                          setDeliverables((prev) => prev.map((r, i) => (i === idx ? e.target.value : r)))
                        }
                        placeholder={`Deliverable #${idx + 1}`}
                        className={inputClass}
                      />
                      <button
                        type="button"
                        onClick={() => setDeliverables((prev) => prev.filter((_, i) => i !== idx))}
                        className="p-2 rounded-xl border border-slate-200 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className={labelClass}>Technical Spec Cards ({techSpecs.length})</span>
                <button
                  type="button"
                  onClick={() => setTechSpecs((prev) => [...prev, { key: '', value: '' }])}
                  className="text-xs font-bold text-[#0047AB] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Spec
                </button>
              </div>
              {techSpecs.length > 0 && (
                <div className="space-y-2">
                  {techSpecs.map((spec, idx) => (
                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                      <input
                        type="text"
                        value={spec.key}
                        onChange={(e) =>
                          setTechSpecs((prev) =>
                            prev.map((row, i) => (i === idx ? { ...row, key: e.target.value } : row))
                          )
                        }
                        placeholder="Label"
                        className={`${inputClass} sm:col-span-4 font-bold`}
                      />
                      <input
                        type="text"
                        value={spec.value}
                        onChange={(e) =>
                          setTechSpecs((prev) =>
                            prev.map((row, i) => (i === idx ? { ...row, value: e.target.value } : row))
                          )
                        }
                        placeholder="Value"
                        className={`${inputClass} sm:col-span-7`}
                      />
                      <button
                        type="button"
                        onClick={() => setTechSpecs((prev) => prev.filter((_, i) => i !== idx))}
                        className="sm:col-span-1 text-slate-400 hover:text-rose-600 flex justify-end cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-100">
              <label className={labelClass}>Package Directory Tree</label>
              <textarea
                rows={6}
                value={fileStructure}
                onChange={(e) => setFileStructure(e.target.value)}
                placeholder={'package.zip\n├── src/\n└── README.md'}
                className={`${inputClass} font-mono leading-relaxed`}
              />
            </div>
          </div>

          {/* Product SEO FAQs */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-[#0047AB] mt-0.5 shrink-0" />
                <div>
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#071124]">
                    Product SEO FAQs ({faqs.length})
                  </h2>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Rendered on product pages and emitted as FAQPage JSON-LD.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleAutoSuggestFaqs}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-blue-50 hover:bg-blue-100 border border-blue-200 text-[#0047AB] text-xs font-bold cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Suggest FAQs
                </button>
                <button
                  type="button"
                  onClick={() => setFaqs((prev) => [...prev, { q: '', a: '' }])}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add FAQ
                </button>
              </div>
            </div>

            {faqs.length === 0 ? (
              <p className="text-xs text-slate-500 bg-[#FAFBFD] border border-dashed border-slate-200 rounded-xl p-5 text-center">
                No product FAQs configured yet. Click Suggest FAQs or Add FAQ above.
              </p>
            ) : (
              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#FAFBFD] border border-slate-200/80 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold uppercase text-[#0047AB]">
                        FAQ #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => setFaqs((prev) => prev.filter((_, i) => i !== idx))}
                        className="text-xs font-semibold text-rose-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    </div>
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) =>
                        setFaqs((prev) => prev.map((r, i) => (i === idx ? { ...r, q: e.target.value } : r)))
                      }
                      placeholder="Question..."
                      className={`${inputClass} bg-white font-semibold`}
                    />
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) =>
                        setFaqs((prev) => prev.map((r, i) => (i === idx ? { ...r, a: e.target.value } : r)))
                      }
                      placeholder="Answer..."
                      className={`${inputClass} bg-white resize-none`}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="xl:col-span-4 space-y-6">
          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#071124] flex items-center gap-2 border-b border-slate-100 pb-3">
              <Settings className="w-4 h-4 text-[#0047AB]" />
              <span>Pricing &amp; Visibility</span>
            </h3>

            <div className="space-y-1.5">
              <label className={labelClass}>Price (KES) *</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="6400"
                  className={`${inputClass} pl-9 font-mono font-bold`}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className={labelClass}>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={`${inputClass} cursor-pointer`}
              >
                <option value="Developer Kits">Developer Kits</option>
                <option value="Business Templates">Business Templates</option>
                <option value="E-Books">E-Books</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className={labelClass}>Visibility</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'published' | 'draft')}
                className={`${inputClass} cursor-pointer`}
              >
                <option value="published">Published Live</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#071124] flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#0047AB]" />
                <span>Product Screenshots</span>
              </h3>
              <span className="text-[10px] font-mono font-bold text-slate-500">
                {images.filter(Boolean).length} / 6
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {images.map((imgUrl, index) => (
                <div key={index} className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 block text-center">
                    {index === 0 ? 'Cover Slot' : `Slot ${index + 1}`}
                  </span>
                  {imgUrl ? (
                    <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200 relative bg-[#050C1B] group">
                      <img src={imgUrl} alt={`Slot ${index + 1}`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-[#040914]/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedImageSlot(index);
                            setGalleryOpen(true);
                          }}
                          className="p-1.5 rounded-lg bg-white text-[#071124] cursor-pointer"
                          title="Replace from Gallery"
                        >
                          <Edit3 className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="p-1.5 rounded-lg bg-rose-600 text-white cursor-pointer"
                          title="Remove"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedImageSlot(index);
                        setGalleryOpen(true);
                      }}
                      className="aspect-video w-full rounded-xl border border-dashed border-slate-300 hover:border-[#0047AB] bg-[#FAFBFD] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer group"
                    >
                      <ImageIcon className="w-4 h-4 text-slate-400 group-hover:text-[#0047AB]" />
                      <span className="text-[10px] font-semibold text-slate-500 group-hover:text-[#0047AB]">
                        App Gallery
                      </span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <MediaPickerModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        onSelect={handleGallerySelect}
        targetLabel={selectedImageSlot !== null ? `Product Slot ${selectedImageSlot + 1}` : 'Product Image'}
        defaultCategory="Case Studies & UI"
        confirmLabel="Apply to Product Slot"
      />
    </form>
  );
}
