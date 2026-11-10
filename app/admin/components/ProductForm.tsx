// app/admin/components/ProductForm.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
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
  Edit3
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';

interface ProductFormProps {
  productId?: string;
}

const parseProductImages = (imagesStr: string): string[] => {
  if (!imagesStr) return [];
  try {
    const parsed = JSON.parse(imagesStr);
    if (Array.isArray(parsed)) return parsed;
  } catch (e) {}
  // Fallback to comma separated
  return imagesStr.split(',').map(s => s.trim()).filter(Boolean);
};

export default function ProductForm({ productId }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!!productId);
  const [dbId, setDbId] = useState<number | string | null>(null);
  
  // Form states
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
  
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  // Media Gallery Modal states
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryImages, setGalleryImages] = useState<any[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(false);
  const [galleryTab, setGalleryTab] = useState<'upload' | 'library'>('library');
  const [selectedGalleryUrl, setSelectedGalleryUrl] = useState('');
  const [selectedImageSlot, setSelectedImageSlot] = useState<number | null>(null);

  // Fetch product data if editing
  useEffect(() => {
    if (productId) {
      fetchFromApi<any>(`/api/admin/products?id=${encodeURIComponent(productId)}`)
        .then(resData => {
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

            // Parse and pad images
            const parsedImages = parseProductImages(p.images || p.image_url);
            const paddedImages = [...parsedImages];
            while (paddedImages.length < 6) {
              paddedImages.push('');
            }
            setImages(paddedImages);
            setStatus(p.status || 'published');
          }
          setFetching(false);
        })
        .catch(err => {
          console.error('Failed to fetch product:', err);
          setFetching(false);
        });
    }
  }, [productId]);

  // Auto-generate slug from name
  const handleNameChange = (val: string) => {
    setName(val);
    if (!productId) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '') // remove special chars
        .replace(/\s+/g, '-')         // replace spaces with hyphens
        .replace(/-+/g, '-');         // remove duplicate hyphens
      setSlug(generatedSlug);
    }
  };

  // Handle R2 file upload for ZIP/PDF payload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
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
        setFileUrl(data.url);
        setMessage('Payload file uploaded to Cloudflare R2!');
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

  // Media library functions
  const fetchGallery = async () => {
    setLoadingGallery(true);
    try {
      const data = await fetchFromApi<any>('/api/media');
      if (data.success && data.media) {
        setGalleryImages(data.media);
      }
    } catch (e) {
      console.error('Failed to fetch gallery:', e);
    } finally {
      setLoadingGallery(false);
    }
  };

  const openGallery = (slotIndex: number) => {
    setSelectedImageSlot(slotIndex);
    setSelectedGalleryUrl('');
    setGalleryOpen(true);
    setGalleryTab('library');
    fetchGallery();
  };

  const handleSelectFromGallery = () => {
    if (!selectedGalleryUrl || selectedImageSlot === null) return;

    const newImages = [...images];
    newImages[selectedImageSlot] = selectedGalleryUrl;
    setImages(newImages);
    setGalleryOpen(false);
  };

  const handleRemoveImage = (index: number) => {
    const newImages = [...images];
    newImages[index] = '';
    setImages(newImages);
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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !slug || price === '') {
      setMessage('Name, slug, and price are required.');
      return;
    }

    setLoading(true);
    const targetId = dbId !== null && dbId !== undefined
      ? dbId
      : (productId && !isNaN(Number(productId)) ? Number(productId) : productId);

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
      status
    };

    try {
      const method = (productId || dbId) ? 'PUT' : 'POST';
      const data = await fetchFromApi('/api/admin/products', {
        method,
        body: JSON.stringify(payload)
      });
      if (data.success) {
        router.push('/admin/products');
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
        <div className="w-8 h-8 rounded-full border-2 border-admin-accent/20 border-t-2 border-t-admin-accent animate-spin"></div>
      </div>
    );
  }

  // Real-time SEO checks
  const seoWarnings = [];
  if (!slug) seoWarnings.push('Slug pointer is missing');
  if (shortDescription.length < 40) seoWarnings.push('Short description is too brief (target > 40 chars)');
  if (!metaTitle) seoWarnings.push('Meta title is not configured');
  if (metaDescription.length < 50) seoWarnings.push('Meta description is too brief (target > 50 chars)');

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto text-admin-text">
      
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-admin-border pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/admin/products')}
            className="p-2 border border-admin-border-solid hover:border-admin-accent rounded-xl text-admin-muted hover:text-admin-white transition-all cursor-pointer bg-admin-input"
          >
            <ArrowLeft className="w-4 h-4 text-admin-text" />
          </button>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              {productId ? 'Edit Product' : 'Add New Product'}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">Configure product details, pricing, assets, and SEO settings.</p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          {message && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#0047AB] bg-blue-50 border border-blue-200 px-3.5 py-1.5 rounded-lg">
              {message}
            </span>
          )}

          <button
            onClick={handleSave}
            disabled={loading}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0047AB] hover:bg-blue-700 text-white font-bold text-xs tracking-wider uppercase transition-colors shadow-xs cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-2 border-t-white animate-spin"></div>
            ) : (
              <Save className="w-4 h-4" />
            )}
            Save Product
          </button>
        </div>
      </div>

      {/* Main 70/30 Split Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Column (70%) */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Main workspace info */}
          <div className="bg-admin-panel border border-admin-border rounded-3xl p-6 space-y-4 backdrop-blur-md">
            
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest block">Product Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Lipa na M-Pesa NextJS Boilerplate"
                className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-3 text-sm text-admin-text placeholder-admin-muted/40 focus:outline-none focus:border-admin-accent transition-all font-bold"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest block">Product Slug / URL Pointer</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="mpesa-boilerplate"
                className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-2.5 text-xs text-admin-text font-mono placeholder-admin-muted/40 focus:outline-none focus:border-admin-accent transition-all"
                required
              />
            </div>

          </div>

          {/* Product Descriptions and Payload */}
          <div className="bg-admin-panel border border-admin-border rounded-3xl p-6 space-y-6 backdrop-blur-md">
            
            <h3 className="text-xs font-bold text-admin-white uppercase tracking-wider flex items-center gap-2 pb-3 border-b border-admin-border">
              <ShoppingBag className="w-4 h-4 text-admin-accent" />
              Inventory Specifications
            </h3>

            {/* Short Description */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest block">Short Description</label>
                <span className="text-[9px] text-admin-muted">{shortDescription.length} characters</span>
              </div>
              <textarea
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                rows={2}
                placeholder="A compelling, short summary to display on product cards..."
                className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-2.5 text-xs text-admin-text placeholder-admin-muted/40 focus:outline-none focus:border-admin-accent transition-all resize-none"
              />
            </div>

            {/* Long Rich Description */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest block">Full Sales Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={8}
                placeholder="Provide a detailed description of what the buyer receives, setup instructions, features, etc..."
                className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-3 text-xs text-admin-text placeholder-admin-muted/40 focus:outline-none focus:border-admin-accent transition-all resize-none font-sans"
              />
            </div>

            {/* Digital file R2 Upload */}
            <div className="space-y-3 pt-3 border-t border-admin-border">
              <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest block">Digital Asset Payload (ZIP, PDF, E-Book file)</label>
              
              <div className="relative">
                <FileText className="absolute left-3 top-3 w-4 h-4 text-admin-muted" />
                <input
                  type="text"
                  value={fileUrl}
                  onChange={(e) => setFileUrl(e.target.value)}
                  placeholder="https://assets.bitworkske.com/downloads/..."
                  className="w-full bg-admin-input border border-admin-border rounded-xl pl-9 pr-12 py-3 text-xs text-admin-text placeholder-admin-muted/40 focus:outline-none focus:border-admin-accent transition-all"
                />
                <label className="absolute right-3 top-2.5 text-admin-muted hover:text-admin-accent cursor-pointer transition-colors">
                  {uploading ? (
                    <div className="w-5 h-5 rounded-full border-2 border-admin-accent/20 border-t-2 border-t-admin-accent animate-spin"></div>
                  ) : (
                    <>
                      <Upload className="w-5 h-5" />
                      <input 
                        type="file" 
                        className="hidden" 
                        onChange={handleFileUpload} 
                      />
                    </>
                  )}
                </label>
              </div>
              <span className="text-[9px] text-admin-muted block leading-tight">
                Upload the product download payload to Cloudflare R2 bucket. This file path is dispatched in delivery emails to buyers.
              </span>
            </div>

          </div>

          {/* Premium SEO Panel */}
          <div className="bg-admin-panel border border-admin-border rounded-3xl p-6 space-y-6 backdrop-blur-md">
            
            <h3 className="text-xs font-bold text-admin-white uppercase tracking-wider flex items-center gap-2 pb-3 border-b border-admin-border">
              <Globe className="w-4 h-4 text-admin-accent" />
              SEO Engine & Search Listing
            </h3>

            {/* Google snippet preview */}
            <div className="p-4 bg-admin-input border border-admin-border rounded-2xl space-y-1.5">
              <span className="text-[9px] font-black uppercase text-admin-accent tracking-widest block">Google Search Preview Snippet</span>
              
              <div className="space-y-0.5 max-w-xl">
                <div className="text-[10px] text-admin-muted truncate">
                  https://bitworkske.com/shop/<span className="font-mono">{slug || 'your-product'}</span>
                </div>
                <div className="text-sm font-semibold text-blue-400 hover:underline cursor-pointer truncate">
                  {metaTitle || name || 'Product Title | BitWorks Shop'}
                </div>
                <p className="text-xs text-admin-text line-clamp-2 leading-relaxed">
                  {metaDescription || shortDescription || 'Purchase premium developer kits, business setups, templates, and e-books directly from BitWorks...'}
                </p>
              </div>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest block">Meta Title</label>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  placeholder="SEO Search Title..."
                  className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-2.5 text-xs text-admin-text placeholder-admin-muted/40 focus:outline-none focus:border-admin-accent transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest block">Meta Description</label>
                <textarea
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  rows={2}
                  placeholder="Provide a search snippet meta description..."
                  className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-2.5 text-xs text-admin-text placeholder-admin-muted/40 focus:outline-none focus:border-admin-accent transition-all resize-none"
                />
              </div>
            </div>

            {/* Keyword analysis alerts */}
            <div className="pt-3 border-t border-admin-border/50">
              <span className="text-[10px] font-black text-admin-white uppercase block mb-2 tracking-wider">SEO Analysis</span>
              
              {seoWarnings.length === 0 ? (
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/25 p-3 rounded-2xl">
                  <span>✓</span>
                  <span>Perfect! The product listing meets all metadata SEO guidelines.</span>
                </div>
              ) : (
                <div className="space-y-1.5">
                  {seoWarnings.map((w, i) => (
                    <div key={i} className="flex items-center gap-2 text-[10px] text-amber-400 font-black uppercase tracking-wider bg-amber-500/5 border border-amber-500/10 px-3 py-2 rounded-xl">
                      <span>⚠</span>
                      <span>{w}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

        {/* Right Sidebar Column (30%) */}
        <div className="xl:col-span-1 space-y-6">
          
          {/* Card 1: Publish & Settings */}
          <div className="bg-admin-panel border border-admin-border rounded-3xl p-6 space-y-4 backdrop-blur-md">
            <h3 className="text-xs font-bold text-admin-white uppercase tracking-wider border-b border-admin-border pb-3 flex items-center gap-2">
              <Settings className="w-4 h-4 text-admin-accent" />
              Settings
            </h3>

            {/* Price */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest block">Settlement Price (KES)</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-2.5 w-4 h-4 text-admin-muted" />
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="6400"
                  className="w-full bg-admin-input border border-admin-border rounded-xl pl-9 pr-4 py-2.5 text-xs text-admin-text placeholder-admin-muted/40 focus:outline-none focus:border-admin-accent transition-all font-mono"
                  required
                />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest block">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-admin-input border border-admin-border rounded-xl px-3 py-2.5 text-xs text-admin-text focus:outline-none focus:border-admin-accent transition-all cursor-pointer"
              >
                <option value="Developer Kits" className="bg-admin-panel-solid text-admin-text">Developer Kits</option>
                <option value="Business Templates" className="bg-admin-panel-solid text-admin-text">Business Templates</option>
                <option value="E-Books" className="bg-admin-panel-solid text-admin-text">E-Books</option>
                <option value="Other" className="bg-admin-panel-solid text-admin-text">Other</option>
              </select>
            </div>

            {/* Visibility Status */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest block">Visibility Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'published' | 'draft')}
                className="w-full bg-admin-input border border-admin-border rounded-xl px-3 py-2.5 text-xs text-admin-text focus:outline-none focus:border-admin-accent transition-all cursor-pointer"
              >
                <option value="published" className="bg-admin-panel-solid text-admin-text">Published (Visible in Shop)</option>
                <option value="draft" className="bg-admin-panel-solid text-admin-text">Draft (Hidden from Shop)</option>
              </select>
            </div>

          </div>

          {/* Card 2: Product Images (6 slots) */}
          <div className="bg-admin-panel border border-admin-border rounded-3xl p-6 space-y-4 backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-admin-border pb-3">
              <h3 className="text-xs font-bold text-admin-white uppercase tracking-wider flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-admin-accent" />
                Product Gallery
              </h3>
              <span className="text-[9px] font-black bg-admin-input px-2 py-0.5 rounded text-admin-muted">
                {images.filter(Boolean).length} / 6
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {images.map((imgUrl, index) => (
                <div key={index} className="space-y-1">
                  <span className="text-[8px] font-black text-admin-muted uppercase block text-center">
                    {index === 0 ? 'Image 1 (Cover)' : `Image ${index + 1}`}
                  </span>
                  
                  {imgUrl ? (
                    <div className="aspect-video w-full rounded-2xl overflow-hidden border border-admin-border relative bg-black/40 group">
                      <img src={imgUrl} alt={`Product ${index + 1}`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openGallery(index)}
                          title="Change Image"
                          className="p-1.5 bg-admin-accent hover:opacity-90 text-white rounded-lg text-[10px] cursor-pointer"
                        >
                          <Edit3 className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          title="Delete Image"
                          className="p-1.5 bg-red-600 hover:bg-red-500 text-white rounded-lg text-[10px] cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openGallery(index)}
                      className="aspect-video w-full rounded-2xl border border-dashed border-admin-border hover:border-admin-accent/50 bg-admin-input/10 flex flex-col items-center justify-center gap-1 transition-colors group cursor-pointer"
                    >
                      <Upload className="w-4 h-4 text-admin-muted group-hover:text-admin-accent transition-colors" />
                      <span className="text-[8px] font-bold text-admin-muted uppercase group-hover:text-admin-text tracking-wider transition-colors">
                        Add Image
                      </span>
                    </button>
                  )}
                </div>
              ))}
            </div>
            
            <p className="text-[8px] text-admin-muted text-center pt-2 leading-tight">
              Recommended specs: 800x600 px or aspect ratio 4:3. Cover image displays as main listing banner.
            </p>
          </div>

        </div>

      </div>

      {/* WordPress Media Library Modal */}
      {galleryOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-admin-panel-solid border border-admin-border w-full max-w-4xl rounded-3xl overflow-hidden flex flex-col h-[600px] shadow-2xl animate-scale-up text-admin-text">
            
            {/* Modal Header */}
            <div className="bg-admin-panel border-b border-admin-border px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-admin-white uppercase tracking-wider">WordPress Media Library</span>
                <span className="text-[10px] bg-admin-input text-admin-accent px-2.5 py-0.5 rounded-full font-bold uppercase">
                  Target slot: Image {selectedImageSlot !== null ? selectedImageSlot + 1 : ''}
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
                  <span className="font-mono bg-admin-input px-2.5 py-1 rounded border border-admin-border block truncate text-admin-text font-semibold">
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
                  Apply Image to Slot
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
