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
  FileText
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';

export default function AdminProductsList() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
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

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(search.toLowerCase()) ||
    product.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-wide">Product Catalog Manager</h1>
          <p className="text-sm text-gray-500 mt-1">WooCommerce-style digital products listing and pricing nodes.</p>
        </div>
        <Link 
          href="/admin/products/new"
          className="self-start md:self-auto flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs tracking-wide transition-all shadow-lg shadow-blue-600/10 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add New Product
        </Link>
      </div>

      {/* Stats summary row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-[#0d0f14]/60 border border-[#1f2833]/40 rounded-3xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block font-mono">Catalog Size</span>
            <span className="text-xl font-black text-white">{products.length} Products</span>
          </div>
        </div>

        <div className="bg-[#0d0f14]/60 border border-[#1f2833]/40 rounded-3xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block font-mono">Avg Asset Price</span>
            <span className="text-xl font-black text-white">
              Ksh {products.length ? Math.round(products.reduce((sum, p) => sum + p.price, 0) / products.length).toLocaleString() : 0}
            </span>
          </div>
        </div>

        <div className="bg-[#0d0f14]/60 border border-[#1f2833]/40 rounded-3xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block font-mono">Categories</span>
            <span className="text-xl font-black text-white">
              {new Set(products.map(p => p.category)).size} Active
            </span>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-3 w-4 h-4 text-gray-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by product name or category..."
          className="w-full bg-[#0d0f14]/60 border border-[#1f2833]/40 rounded-2xl py-2.5 pl-11 pr-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all duration-200"
        />
      </div>

      {/* Products Table */}
      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-blue-500/20 border-t-2 border-t-blue-500 animate-spin"></div>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-[#0d0f14]/30 border border-[#1f2833]/40 rounded-3xl p-16 text-center text-gray-600 text-xs animate-fade-in">
          No digital products found in your database.
        </div>
      ) : (
        <div className="bg-[#0d0f14]/30 border border-[#1f2833]/40 rounded-3xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1f2833]/30 bg-[#0d0f14]/60 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <th className="px-6 py-4">Product details</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Delivery Payload</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1f2833]/20 text-xs">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-[#151922]/30 transition-colors relative">
                    <td className="px-6 py-5 max-w-sm">
                      <p className="font-bold text-white text-sm">{product.name}</p>
                      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mt-1">{product.description}</p>
                      <span className="text-[9px] text-gray-600 font-mono block mt-1">slug: {product.slug}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[9px] font-bold uppercase tracking-wider">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-5 max-w-xs">
                      {product.file_url ? (
                        <div className="flex items-center gap-1.5 text-gray-300 font-mono text-[10px] bg-[#0d0f14]/40 p-2.5 rounded-xl border border-[#1f2833]/20 truncate">
                          <FileText className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                          <span className="truncate">{product.file_url}</span>
                        </div>
                      ) : (
                        <span className="text-red-400/80 italic text-[10px]">No payload uploaded</span>
                      )}
                    </td>
                    <td className="px-6 py-5 font-black text-emerald-400 text-sm">
                      Ksh {product.price.toLocaleString()}
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link 
                          href={`/admin/products/edit/${product.id}`}
                          className="p-2 bg-[#151922] border border-[#1f2833]/40 hover:border-blue-500/50 hover:text-blue-400 text-gray-400 rounded-xl transition-all cursor-pointer"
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

                    {/* Delete Confirmation Overlay inside Table Row */}
                    {deleteConfirmId === product.id && (
                      <td colSpan={5} className="absolute inset-0 bg-[#07080d]/95 backdrop-blur-sm px-6 py-4 flex items-center justify-between z-10 animate-fade-in">
                        <div className="flex items-center gap-3">
                          <AlertCircle className="w-5 h-5 text-red-500 animate-pulse" />
                          <div className="text-left">
                            <p className="text-xs font-bold text-white">Permanently delete product "{product.name}"?</p>
                            <p className="text-[10px] text-gray-500 mt-0.5">This will remove the product and prevent client purchases.</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setDeleteConfirmId(null)}
                            className="px-4 py-1.5 border border-[#1f2833]/50 rounded-xl text-[10px] font-bold text-gray-400 hover:text-white transition-all cursor-pointer"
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
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
