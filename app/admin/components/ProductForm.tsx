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
  DollarSign
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';

interface ProductFormProps {
  productId?: string;
}

export default function ProductForm({ productId }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!!productId);
  
  // Form states
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [fileUrl, setFileUrl] = useState('');
  const [category, setCategory] = useState('Developer Kits');
  
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  // Fetch product data if editing
  useEffect(() => {
    if (productId) {
      fetchFromApi<any>(`/api/products?id=${productId}`)
        .then(resData => {
          if (resData.success && resData.data) {
            const p = resData.data;
            setName(p.name);
            setSlug(p.slug);
            setPrice(p.price.toString());
            setDescription(p.description || '');
            setFileUrl(p.file_url || '');
            setCategory(p.category || 'Developer Kits');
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

  // Handle R2 file upload (ZIP, PDF, etc.)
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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !slug || !price) {
      setMessage('Name, slug, and price are required.');
      return;
    }

    setLoading(true);
    const payload = {
      id: productId ? Number(productId) : undefined,
      name,
      slug,
      price: Number(price),
      description,
      file_url: fileUrl,
      category
    };

    try {
      const method = productId ? 'PUT' : 'POST';
      const data = await fetchFromApi('/api/products', {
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
        <div className="w-8 h-8 rounded-full border-2 border-blue-500/20 border-t-2 border-t-blue-500 animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      
      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1f2833]/30 pb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/admin/products')}
            className="p-2 border border-[#1f2833]/50 hover:border-[#1f2833] rounded-xl text-gray-400 hover:text-white transition-all cursor-pointer bg-[#0d0f14]/40"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl font-black text-white tracking-wide">
              {productId ? 'Modify Product Node' : 'Compose Product Node'}
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">Authoring e-commerce inventory details to SQLite database.</p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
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

      {/* Editor Panels */}
      <div className="bg-[#0d0f14]/60 border border-[#1f2833]/40 rounded-3xl p-8 space-y-6">
        
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 pb-3 border-b border-[#1f2833]/20">
          <ShoppingBag className="w-4 h-4 text-blue-400" />
          Product Specifications
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Product Name */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block">Product Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g. Lipa na M-Pesa NextJS Boilerplate"
              className="w-full bg-[#151922]/80 border border-[#1f2833]/60 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all"
              required
            />
          </div>

          {/* Product Slug */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block">Product Slug / URL Pointer</label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="mpesa-boilerplate"
              className="w-full bg-[#151922]/80 border border-[#1f2833]/60 rounded-xl px-4 py-2.5 text-xs text-gray-400 font-mono placeholder-gray-700 focus:outline-none"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Price (KES) */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block">Settlement Price (KES)</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="6400"
                className="w-full bg-[#151922]/80 border border-[#1f2833]/60 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all"
                required
              />
            </div>
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-[#151922] border border-[#1f2833]/60 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 transition-all cursor-pointer"
            >
              <option value="Developer Kits">Developer Kits</option>
              <option value="Business Templates">Business Templates</option>
              <option value="E-Books">E-Books</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block">Product Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="Provide a detailed sales pitch / description of what the buyer receives..."
            className="w-full bg-[#151922]/80 border border-[#1f2833]/60 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all resize-none"
          />
        </div>

        {/* Digital file R2 Upload */}
        <div className="space-y-3 pt-3 border-t border-[#1f2833]/20">
          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block">Digital Asset Payload (ZIP, PDF, E-Book file)</label>
          
          <div className="relative">
            <FileText className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={fileUrl}
              onChange={(e) => setFileUrl(e.target.value)}
              placeholder="https://assets.bitworkske.com/downloads/..."
              className="w-full bg-[#151922]/80 border border-[#1f2833]/60 rounded-xl pl-9 pr-12 py-3 text-xs text-white placeholder-gray-600 focus:outline-none"
            />
            <label className="absolute right-3 top-2.5 text-gray-500 hover:text-white cursor-pointer transition-colors">
              {uploading ? (
                <div className="w-5 h-5 rounded-full border-2 border-blue-500/20 border-t-2 border-t-blue-500 animate-spin"></div>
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
          <span className="text-[9px] text-gray-500 block leading-tight">
            Upload the payload to Cloudflare R2 bucket. This file path is dispatched in delivery emails to buyers.
          </span>
        </div>

      </div>

    </div>
  );
}
