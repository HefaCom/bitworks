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
  ExternalLink,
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
  return imagesStr.split(',').map((s) => s.trim()).filter(Boolean);
};

export default function AdminProductsList() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'published' | 'draft'>('all');
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

  const fetchProducts = () => {
    setLoading(true);
    fetchFromApi<any[]>('/api/admin/products')
      .then((res) => {
        if (res.success && res.data) {
          setProducts(res.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load products:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      const res = await fetchFromApi(`/api/admin/products?id=${id}`, {
        method: 'DELETE',
      });
      if (res.success) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
        setDeleteConfirmId(null);
      }
    } catch (err) {
      console.error('Failed to delete product:', err);
    }
  };

  const toggleStatus = async (product: any) => {
    const newStatus = product.status === 'draft' ? 'published' : 'draft';
    try {
      setProducts((prev) => prev.map((p) => (p.id === product.id ? { ...p, status: newStatus } : p)));
      
      const res = await fetchFromApi('/api/admin/products', {
        method: 'PUT',
        body: JSON.stringify({
          ...product,
          status: newStatus,
        }),
      });
      if (!res.success) {
        setProducts((prev) => prev.map((p) => (p.id === product.id ? { ...p, status: product.status } : p)));
      }
    } catch (e) {
      console.error('Failed to toggle status:', e);
      setProducts((prev) => prev.map((p) => (p.id === product.id ? { ...p, status: product.status } : p)));
    }
  };

  const searchFiltered = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase())
  );

  const tabFiltered = searchFiltered.filter((product) => {
    if (activeTab === 'published') return product.status !== 'draft';
    if (activeTab === 'draft') return product.status === 'draft';
    return true;
  });

  const allCount = searchFiltered.length;
  const publishedCount = searchFiltered.filter((p) => p.status !== 'draft').length;
  const draftCount = searchFiltered.filter((p) => p.status === 'draft').length;

  return (
    <div className="space-y-6 font-sans">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] tracking-tight">Shop Products Manager</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage digital boilerplates, e-books, Notion templates, and store pricing.
          </p>
        </div>
        <Link 
          href="/admin/products/new"
          className="flex items-center gap-1.5 px-3.5 py-2 bg-[#0047AB] hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors shrink-0 shadow-xs"
        >
          <Plus className="w-3.5 h-3.5" />
          Add New Product
        </Link>
      </div>

      {/* Summary KPI row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0047AB] flex items-center justify-center">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Catalog Size</span>
            <span className="text-lg font-black text-[#0B1B3D]">{products.length} Products</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Average Price</span>
            <span className="text-lg font-black text-[#0B1B3D]">
              KES {products.length ? Math.round(products.reduce((sum, p) => sum + (Number(p.price) || 0), 0) / products.length).toLocaleString() : 0}
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Categories</span>
            <span className="text-lg font-black text-[#0B1B3D]">
              {new Set(products.map((p) => p.category)).size} Active
            </span>
          </div>
        </div>
      </div>

      {/* Control Row: Tabs & Search */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Status filters */}
        <div className="flex items-center gap-1">
          {[
            { id: 'all', label: 'All', count: allCount },
            { id: 'published', label: 'Published', count: publishedCount },
            { id: 'draft', label: 'Drafts', count: draftCount },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5
                ${activeTab === tab.id 
                  ? 'bg-blue-50 text-[#0047AB] border border-blue-200' 
                  : 'text-slate-600 hover:text-slate-900'}`}
            >
              <span>{tab.label}</span>
              <span className="text-[10px] font-mono opacity-70">({tab.count})</span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-9 pr-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0047AB] focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Products Table */}
      {loading ? (
        <div className="h-64 flex flex-col items-center justify-center space-y-3">
          <div className="w-8 h-8 rounded-full border-3 border-slate-200 border-t-3 border-t-[#0047AB] animate-spin" />
          <p className="text-xs text-slate-500 font-medium">Loading products...</p>
        </div>
      ) : tabFiltered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-16 text-center text-slate-500 text-xs shadow-xs">
          No digital products found matching your current filter.
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Product Details</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tabFiltered.map((product) => {
                  const images = parseProductImages(product.images || product.image_url);
                  const thumb = images[0] || 'https://placehold.co/100x100.png';

                  return (
                    <tr key={product.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img 
                            src={thumb} 
                            alt={product.name} 
                            className="w-12 h-10 rounded-lg object-cover border border-slate-200 shrink-0 bg-slate-100" 
                          />
                          <div className="min-w-0">
                            <h4 className="font-bold text-slate-900 truncate max-w-sm">{product.name}</h4>
                            <p className="text-[11px] text-slate-400 font-mono">/shop/{product.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-700">
                        {product.category}
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900">
                        KES {Number(product.price).toLocaleString()}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <button
                          onClick={() => toggleStatus(product)}
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border cursor-pointer
                            ${product.status !== 'draft'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                              : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'}`}
                        >
                          {product.status || 'published'}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/shop/${product.slug}`}
                            target="_blank"
                            className="p-1.5 rounded-md hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                            title="View on Live Store"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            href={`/admin/products/edit/${product.id}`}
                            className="p-1.5 rounded-md hover:bg-blue-50 text-slate-500 hover:text-[#0047AB] transition-colors"
                            title="Edit Product"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="p-1.5 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                            title="Delete Product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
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
