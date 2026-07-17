// app/admin/products/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { 
  ShoppingBag, 
  Plus, 
  Edit2, 
  Trash2, 
  Search, 
  DollarSign, 
  Layers,
  AlertCircle,
  FileText,
  Eye,
  EyeOff
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';

const parseProductImages = (imagesStr: string): string[] => {
  if (!imagesStr) return [];
  try {
    const parsed = JSON.parse(imagesStr);
    if (Array.isArray(parsed)) return parsed.filter(Boolean);
  } catch (e) {}
  return imagesStr.split(',').map(s => s.trim()).filter(Boolean);
};

export default function AdminProductsList() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'published' | 'draft'>('all');
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

  const fetchProducts = () => {
    setLoading(true);
    fetchFromApi<any[]>('/api/products')
      .then(res => {
        if (res.success && res.data) {
          setProducts(res.data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load products:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      const res = await fetchFromApi(`/api/products?id=${id}`, {
        method: 'DELETE'
      });
      if (res.success) {
        setProducts(prev => prev.filter(p => p.id !== id));
        setDeleteConfirmId(null);
      }
    } catch (err) {
      console.error('Failed to delete product:', err);
    }
  };

  const toggleStatus = async (product: any) => {
    const newStatus = product.status === 'draft' ? 'published' : 'draft';
    try {
      // Optimitic update
      setProducts(prev => prev.map(p => p.id === product.id ? { ...p, status: newStatus } : p));
      
      const res = await fetchFromApi('/api/products', {
        method: 'PUT',
        body: JSON.stringify({
          ...product,
          status: newStatus
        })
      });
      if (!res.success) {
        // Rollback
        setProducts(prev => prev.map(p => p.id === product.id ? { ...p, status: product.status } : p));
      }
    } catch (e) {
      console.error('Failed to toggle visibility status:', e);
      // Rollback
      setProducts(prev => prev.map(p => p.id === product.id ? { ...p, status: product.status } : p));
    }
  };

  // Filters
  const searchFiltered = products.filter(product => 
    product.name.toLowerCase().includes(search.toLowerCase()) ||
    product.category.toLowerCase().includes(search.toLowerCase())
  );

  const tabFiltered = searchFiltered.filter(product => {
    if (activeTab === 'published') return product.status !== 'draft';
    if (activeTab === 'draft') return product.status === 'draft';
    return true;
  });

  // Tab counts
  const allCount = searchFiltered.length;
  const publishedCount = searchFiltered.filter(p => p.status !== 'draft').length;
  const draftCount = searchFiltered.filter(p => p.status === 'draft').length;

  return (
    <div className="space-y-6 animate-fade-in text-admin-text max-w-7xl mx-auto">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-admin-border pb-5">
        <div>
          <h1 className="text-2xl font-black text-admin-white tracking-wide">Product Catalog Manager</h1>
          <p className="text-xs text-admin-muted mt-0.5">WooCommerce-style digital products listing and pricing nodes.</p>
        </div>
        <Link 
          href="/admin/products/new"
          className="self-start md:self-auto flex items-center gap-2 px-5 py-2.5 rounded-xl bg-admin-accent hover:opacity-90 text-white font-bold text-xs tracking-wider uppercase transition-all shadow-lg cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add New Product
        </Link>
      </div>

      {/* Stats summary row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-admin-panel border border-admin-border rounded-3xl p-6 flex items-center gap-4 shadow-sm backdrop-blur-md">
          <div className="w-12 h-12 rounded-2xl bg-admin-accent/10 text-admin-accent flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-admin-muted uppercase tracking-widest block font-mono">Catalog Size</span>
            <span className="text-xl font-black text-admin-white">{products.length} Products</span>
          </div>
        </div>

        <div className="bg-admin-panel border border-admin-border rounded-3xl p-6 flex items-center gap-4 shadow-sm backdrop-blur-md">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-admin-muted uppercase tracking-widest block font-mono">Avg Asset Price</span>
            <span className="text-xl font-black text-admin-white">
              Ksh {products.length ? Math.round(products.reduce((sum, p) => sum + p.price, 0) / products.length).toLocaleString() : 0}
            </span>
          </div>
        </div>

        <div className="bg-admin-panel border border-admin-border rounded-3xl p-6 flex items-center gap-4 shadow-sm backdrop-blur-md">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-admin-muted uppercase tracking-widest block font-mono">Categories</span>
            <span className="text-xl font-black text-admin-white">
              {new Set(products.map(p => p.category)).size} Active
            </span>
          </div>
        </div>
      </div>

      {/* Control Row: Tabs & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
        {/* WordPress-like status filters */}
        <div className="flex items-center gap-1.5 border-b border-admin-border md:border-b-0 pb-2 md:pb-0">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer
              ${activeTab === 'all' ? 'bg-admin-input text-admin-white font-black' : 'text-admin-muted hover:text-admin-text'}`}
          >
            All <span className="text-[10px] font-mono opacity-60 ml-0.5">({allCount})</span>
          </button>
          <button
            onClick={() => setActiveTab('published')}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer
              ${activeTab === 'published' ? 'bg-admin-input text-admin-white font-black' : 'text-admin-muted hover:text-admin-text'}`}
          >
            Published <span className="text-[10px] font-mono opacity-60 ml-0.5">({publishedCount})</span>
          </button>
          <button
            onClick={() => setActiveTab('draft')}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer
              ${activeTab === 'draft' ? 'bg-admin-input text-admin-white font-black' : 'text-admin-muted hover:text-admin-text'}`}
          >
            Drafts <span className="text-[10px] font-mono opacity-60 ml-0.5">({draftCount})</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-4 top-3 w-4 h-4 text-admin-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search catalog..."
            className="w-full bg-admin-input border border-admin-border rounded-xl py-2.5 pl-11 pr-4 text-xs text-admin-text placeholder-admin-muted/40 focus:outline-none focus:border-admin-accent transition-all duration-200"
          />
        </div>
      </div>

      {/* Products Table */}
      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-admin-accent/20 border-t-2 border-t-admin-accent animate-spin"></div>
        </div>
      ) : tabFiltered.length === 0 ? (
        <div className="bg-admin-panel border border-admin-border rounded-3xl p-16 text-center text-admin-muted text-xs animate-fade-in backdrop-blur-md">
          No digital products found matching your current filter.
        </div>
      ) : (
        <div className="bg-admin-panel border border-admin-border rounded-3xl overflow-hidden shadow-sm backdrop-blur-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-admin-border bg-admin-input/50 text-[10px] font-black text-admin-muted uppercase tracking-widest">
                  <th className="px-6 py-4">Product details</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Visibility</th>
                  <th className="px-6 py-4">Delivery Payload</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-admin-border text-xs">
                {tabFiltered.map((product) => {
                  const productImages = parseProductImages(product.images || product.image_url);
                  const coverImage = productImages[0] || 'https://placehold.co/80x60.png?text=Cover';

                  return (
                    <tr key={product.id} className="hover:bg-admin-input/10 transition-colors relative">
                      
                      {/* Title & Cover */}
                      <td className="px-6 py-5 max-w-sm">
                        <div className="flex gap-4">
                          <img 
                            src={coverImage} 
                            alt={product.name} 
                            className="w-16 h-12 rounded-xl object-cover border border-admin-border bg-black/20 flex-shrink-0"
                          />
                          <div className="space-y-0.5 truncate">
                            <p className="font-bold text-admin-white text-sm truncate">{product.name}</p>
                            <p className="text-xs text-admin-muted line-clamp-2 leading-normal">{product.short_description || product.description}</p>
                            <span className="text-[9px] text-admin-muted font-mono block">slug: {product.slug}</span>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-5">
                        <span className="px-2.5 py-1 rounded-lg bg-admin-input text-admin-accent border border-admin-border text-[9px] font-bold uppercase tracking-wider">
                          {product.category}
                        </span>
                      </td>

                      {/* Visibility Status Toggle Badge */}
                      <td className="px-6 py-5">
                        <button
                          onClick={() => toggleStatus(product)}
                          title="Click to toggle visibility status"
                          className={`px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-wider border cursor-pointer flex items-center gap-1.5 transition-all
                            ${product.status === 'draft' 
                              ? 'bg-amber-500/10 border-amber-500/20 text-amber-500 hover:bg-amber-500/20' 
                              : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500 hover:bg-emerald-500/20'}`}
                        >
                          {product.status === 'draft' ? (
                            <>
                              <EyeOff className="w-3 h-3" />
                              Draft / Hidden
                            </>
                          ) : (
                            <>
                              <Eye className="w-3 h-3" />
                              Published
                            </>
                          )}
                        </button>
                      </td>

                      {/* Delivery Payload */}
                      <td className="px-6 py-5 max-w-xs">
                        {product.file_url ? (
                          <div className="flex items-center gap-1.5 text-admin-text font-mono text-[9px] bg-admin-input/30 p-2.5 rounded-xl border border-admin-border truncate">
                            <FileText className="w-3.5 h-3.5 text-admin-muted flex-shrink-0" />
                            <span className="truncate">{product.file_url}</span>
                          </div>
                        ) : (
                          <span className="text-red-400 italic text-[9px]">No payload uploaded</span>
                        )}
                      </td>

                      {/* Price */}
                      <td className="px-6 py-5 font-black text-emerald-500 text-sm">
                        Ksh {product.price.toLocaleString()}
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link 
                            href={`/admin/products/edit/${product.id}`}
                            className="p-2 bg-admin-input border border-admin-border hover:border-admin-accent hover:text-admin-accent text-admin-muted rounded-xl transition-all cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            onClick={() => setDeleteConfirmId(product.id)}
                            className="p-2 bg-red-950/10 border border-red-500/20 hover:border-red-500/50 hover:text-red-400 text-red-500/60 rounded-xl transition-all cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>

                      {/* Delete Confirmation Overlay */}
                      {deleteConfirmId === product.id && (
                        <td colSpan={6} className="absolute inset-0 bg-admin-bg/95 backdrop-blur-sm px-6 py-4 flex items-center justify-between z-10 animate-fade-in">
                          <div className="flex items-center gap-3">
                            <AlertCircle className="w-5 h-5 text-red-500 animate-pulse" />
                            <div className="text-left">
                              <p className="text-xs font-bold text-admin-white">Permanently delete product "{product.name}"?</p>
                              <p className="text-[10px] text-admin-muted mt-0.5">This will remove the product and prevent client purchases.</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => setDeleteConfirmId(null)}
                              className="px-4 py-1.5 border border-admin-border rounded-xl text-[10px] font-bold text-admin-muted hover:text-admin-white transition-all cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleDelete(product.id)}
                              className="px-4 py-1.5 bg-red-600 hover:bg-red-500 rounded-xl text-[10px] font-bold text-white transition-all cursor-pointer"
                            >
                              Confirm Delete
                            </button>
                          </div>
                        </td>
                      )}

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
