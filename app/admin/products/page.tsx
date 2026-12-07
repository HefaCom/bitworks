// app/admin/products/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Plus, Edit2, Trash2, Search, DollarSign, Layers, ExternalLink } from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';
import { ADMIN_ROUTES } from '@/lib/admin-routes';
import AdminPageHeader from '../components/AdminPageHeader';

const parseProductImages = (imagesStr: string): string[] => {
  if (!imagesStr) return [];
  try {
    const parsed = JSON.parse(imagesStr);
    if (Array.isArray(parsed)) return parsed.filter(Boolean);
  } catch {}
  return imagesStr.split(',').map((s) => s.trim()).filter(Boolean);
};

export default function AdminProductsListPage() {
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
      const res = await fetchFromApi(`/api/admin/products?id=${id}`, { method: 'DELETE' });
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
        body: JSON.stringify({ ...product, status: newStatus }),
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
      (product.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (product.category || '').toLowerCase().includes(search.toLowerCase())
  );

  const tabFiltered = searchFiltered.filter((product) => {
    if (activeTab === 'published') return product.status !== 'draft';
    if (activeTab === 'draft') return product.status === 'draft';
    return true;
  });

  const avgPrice = products.length
    ? Math.round(products.reduce((sum, p) => sum + (Number(p.price) || 0), 0) / products.length)
    : 0;

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Digital Storefront"
        title="Shop Products Manager"
        subtitle="Configure digital boilerplates, Notion operating systems, licensing FAQs, pricing in KES, and gallery previews."
        actions={
          <Link
            href={ADMIN_ROUTES.productNew}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-[#E5A83B]" />
            <span>Add Product</span>
          </Link>
        }
      />

      {/* Unified Metrics Strip */}
      <div className="rounded-2xl bg-white border border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
        <div className="p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
              Catalog Size
            </span>
            <p className="text-2xl font-extrabold text-[#071124] mt-1 font-mono">{products.length}</p>
          </div>
          <ShoppingBag className="w-5 h-5 text-slate-300" />
        </div>

        <div className="p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
              Average Ticket
            </span>
            <p className="text-2xl font-extrabold text-emerald-700 mt-1 font-mono">
              KES {avgPrice.toLocaleString()}
            </p>
          </div>
          <DollarSign className="w-5 h-5 text-slate-300" />
        </div>

        <div className="p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
              Active Categories
            </span>
            <p className="text-2xl font-extrabold text-[#0047AB] mt-1 font-mono">
              {new Set(products.map((p) => p.category)).size}
            </p>
          </div>
          <Layers className="w-5 h-5 text-slate-300" />
        </div>
      </div>

      {/* Controls */}
      <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-[#FAFBFD] border border-slate-200/80 self-start">
          {[
            { id: 'all' as const, label: 'All', count: searchFiltered.length },
            { id: 'published' as const, label: 'Published', count: searchFiltered.filter((p) => p.status !== 'draft').length },
            { id: 'draft' as const, label: 'Drafts', count: searchFiltered.filter((p) => p.status === 'draft').length },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#071124] text-white'
                  : 'text-slate-600 hover:text-[#071124]'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search catalog…"
            className="w-full bg-[#FAFBFD] border border-slate-200 rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB]"
          />
        </div>
      </div>

      {/* Products Table */}
      <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="h-60 flex flex-col items-center justify-center gap-3">
            <div className="w-7 h-7 rounded-full border-2 border-slate-200 border-t-[#071124] animate-spin" />
            <span className="text-xs font-mono text-slate-500">Loading products…</span>
          </div>
        ) : tabFiltered.length === 0 ? (
          <div className="p-16 text-center text-xs text-slate-500">
            No digital products match the current filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAFBFD] border-b border-slate-200/80 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3.5 px-5">Product Details</th>
                  <th className="py-3.5 px-5">Category</th>
                  <th className="py-3.5 px-5">Price</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tabFiltered.map((product) => {
                  const imgs = parseProductImages(product.images || product.image_url);
                  const thumb = imgs[0] || '/images/dashboard.png';

                  return (
                    <tr key={product.id} className="hover:bg-[#FAFBFD] transition-colors">
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={thumb}
                            alt={product.name}
                            className="w-12 h-9 rounded-lg object-cover border border-slate-200 shrink-0 bg-[#050C1B]"
                          />
                          <div className="min-w-0">
                            <Link
                              href={ADMIN_ROUTES.productEdit(product.id)}
                              className="font-bold text-[#071124] hover:text-[#0047AB] truncate block max-w-sm"
                            >
                              {product.name}
                            </Link>
                            <div className="text-[11px] font-mono text-slate-400">/shop/{product.slug}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-5 font-medium text-slate-700">{product.category}</td>
                      <td className="py-3.5 px-5 font-mono font-bold text-[#071124]">
                        KES {Number(product.price).toLocaleString()}
                      </td>
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => toggleStatus(product)}
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border cursor-pointer ${
                            product.status !== 'draft'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                        >
                          {product.status || 'published'}
                        </button>
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <Link
                            href={`/shop/${product.slug}`}
                            target="_blank"
                            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#071124]"
                            title="View Live Storefront"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            href={ADMIN_ROUTES.productEdit(product.id)}
                            className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-500 hover:text-[#0047AB]"
                            title="Edit Product"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Link>
                          {deleteConfirmId === product.id ? (
                            <span className="inline-flex items-center gap-1 pl-1">
                              <button
                                type="button"
                                onClick={() => handleDelete(product.id)}
                                className="px-2.5 py-1 rounded-full bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
                              >
                                Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteConfirmId(null)}
                                className="px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] cursor-pointer"
                              >
                                Cancel
                              </button>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setDeleteConfirmId(product.id)}
                              className="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 cursor-pointer"
                              title="Delete Product"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
