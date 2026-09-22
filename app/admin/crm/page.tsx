// app/admin/crm/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { 
  Users, 
  ShoppingBag, 
  Search, 
  RefreshCw, 
  Mail, 
  Phone, 
  Briefcase, 
  BookOpen, 
  Plus, 
  Edit2, 
  Trash2, 
  DollarSign, 
  ExternalLink,
  Eye,
  CheckCircle,
  Clock,
  ChevronDown
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';

export default function AdminCrm() {
  const [activeTab, setActiveTab] = useState<'leads' | 'orders' | 'case-studies' | 'blogs' | 'products'>('leads');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Data states
  const [crmData, setCrmData] = useState<any>({ leads: [], orders: [], counts: {} });
  const [caseStudies, setCaseStudies] = useState<any[]>([]);
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [deleteConfirmId, setDeleteConfirmId] = useState<any | null>(null);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [crmRes, csRes, blogRes, prodRes] = await Promise.all([
        fetchFromApi<any>('/api/crm'),
        fetchFromApi<any[]>('/api/case-studies'),
        fetchFromApi<any[]>('/api/blog'),
        fetchFromApi<any[]>('/api/admin/products')
      ]);

      if (crmRes.success && crmRes.data) {
        setCrmData(crmRes.data);
      }
      if (csRes.success && csRes.data) {
        setCaseStudies(csRes.data);
      }
      if (blogRes.success && blogRes.data) {
        setBlogPosts(blogRes.data);
      }
      if (prodRes.success && prodRes.data) {
        setProducts(prodRes.data);
      }
    } catch (err) {
      console.error('Failed to load CRM data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Update lead status
  const updateLeadStatus = async (id: number, newStatus: string) => {
    try {
      const resData = await fetchFromApi('/api/crm', {
        method: 'PUT',
        body: JSON.stringify({ id, status: newStatus })
      });
      if (resData.success) {
        setCrmData((prev: any) => ({
          ...prev,
          leads: prev.leads.map((l: any) => l.id === id ? { ...l, status: newStatus } : l)
        }));
      }
    } catch (err) {
      console.error('Failed to update lead status:', err);
    }
  };

  // Toggle Case Study status (draft <-> published)
  const toggleCaseStudyStatus = async (item: any) => {
    const nextStatus = item.status === 'published' ? 'draft' : 'published';
    try {
      const res = await fetchFromApi('/api/case-studies', {
        method: 'PUT',
        body: JSON.stringify({ ...item, status: nextStatus })
      });
      if (res.success) {
        setCaseStudies(prev => prev.map(c => c.id === item.id ? { ...c, status: nextStatus } : c));
      }
    } catch (e) {
      console.error('Failed to toggle case study status:', e);
    }
  };

  // Toggle Blog Post status (draft <-> published)
  const toggleBlogStatus = async (post: any) => {
    const nextStatus = post.status === 'published' ? 'draft' : 'published';
    try {
      const res = await fetchFromApi('/api/blog', {
        method: 'PUT',
        body: JSON.stringify({ ...post, status: nextStatus })
      });
      if (res.success) {
        setBlogPosts(prev => prev.map(b => b.id === post.id ? { ...b, status: nextStatus } : b));
      }
    } catch (e) {
      console.error('Failed to toggle blog status:', e);
    }
  };

  // Toggle Product status (draft <-> published)
  const toggleProductStatus = async (prod: any) => {
    const nextStatus = prod.status === 'published' ? 'draft' : 'published';
    try {
      const res = await fetchFromApi('/api/admin/products', {
        method: 'PUT',
        body: JSON.stringify({ ...prod, status: nextStatus })
      });
      if (res.success) {
        setProducts(prev => prev.map(p => p.id === prod.id ? { ...p, status: nextStatus } : p));
      }
    } catch (e) {
      console.error('Failed to toggle product status:', e);
    }
  };

  // Delete handlers
  const handleDeleteCaseStudy = async (id: string) => {
    try {
      const res = await fetchFromApi(`/api/case-studies?id=${id}`, { method: 'DELETE' });
      if (res.success) {
        setCaseStudies(prev => prev.filter(c => c.id !== id));
        setDeleteConfirmId(null);
      }
    } catch (e) {
      console.error('Delete failed:', e);
    }
  };

  const handleDeleteBlogPost = async (id: number) => {
    try {
      const res = await fetchFromApi(`/api/blog?id=${id}`, { method: 'DELETE' });
      if (res.success) {
        setBlogPosts(prev => prev.filter(b => b.id !== id));
        setDeleteConfirmId(null);
      }
    } catch (e) {
      console.error('Delete failed:', e);
    }
  };

  const handleDeleteProduct = async (id: number) => {
    try {
      const res = await fetchFromApi(`/api/admin/products?id=${id}`, { method: 'DELETE' });
      if (res.success) {
        setProducts(prev => prev.filter(p => p.id !== id));
        setDeleteConfirmId(null);
      }
    } catch (e) {
      console.error('Delete failed:', e);
    }
  };

  // Filtered collections
  const filteredLeads = (crmData.leads || []).filter((l: any) => {
    const matchSearch = (l.name || '').toLowerCase().includes(search.toLowerCase()) ||
                        (l.email || '').toLowerCase().includes(search.toLowerCase()) ||
                        (l.company || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || l.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const filteredOrders = (crmData.orders || []).filter((o: any) => {
    const matchSearch = (o.email || '').toLowerCase().includes(search.toLowerCase()) ||
                        (o.product_id || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const filteredCaseStudies = caseStudies.filter((c: any) => {
    const matchSearch = (c.title || '').toLowerCase().includes(search.toLowerCase()) ||
                        (c.category || '').toLowerCase().includes(search.toLowerCase()) ||
                        (c.client || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || (c.status || 'published') === statusFilter;
    return matchSearch && matchStatus;
  });

  const filteredBlogs = blogPosts.filter((b: any) => {
    const matchSearch = (b.title || '').toLowerCase().includes(search.toLowerCase()) ||
                        (b.category || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || (b.status || 'published') === statusFilter;
    return matchSearch && matchStatus;
  });

  const filteredProducts = products.filter((p: any) => {
    const matchSearch = (p.name || '').toLowerCase().includes(search.toLowerCase()) ||
                        (p.category || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || (p.status || 'published') === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalRevenue = (crmData.orders || []).reduce((sum: number, o: any) => sum + (Number(o.amount) || 0), 0);

  return (
    <div className="space-y-6 font-sans">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] tracking-tight">CRM & Portal Hub</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Centralized management for customer inquiries, case studies, technical articles, and digital store catalog.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchAllData}
            className="flex items-center gap-2 px-3.5 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg text-xs font-bold text-slate-700 bg-white transition-colors cursor-pointer shadow-xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh Data
          </button>
        </div>
      </div>

      {/* High-Level Metric Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Inquiries</span>
            <Users className="w-4 h-4 text-[#0047AB]" />
          </div>
          <div className="mt-2">
            <span className="text-xl font-black text-[#0B1B3D]">{(crmData.leads || []).length}</span>
            <p className="text-[10px] text-blue-600 font-semibold mt-0.5">Pipeline Leads</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Store Orders</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2">
            <span className="text-xl font-black text-[#0B1B3D]">KES {totalRevenue.toLocaleString()}</span>
            <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">{(crmData.orders || []).length} Orders</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Case Studies</span>
            <Briefcase className="w-4 h-4 text-purple-600" />
          </div>
          <div className="mt-2">
            <span className="text-xl font-black text-[#0B1B3D]">{caseStudies.length}</span>
            <p className="text-[10px] text-purple-600 font-semibold mt-0.5">{caseStudies.filter(c => c.status !== 'draft').length} Live</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Articles</span>
            <BookOpen className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2">
            <span className="text-xl font-black text-[#0B1B3D]">{blogPosts.length}</span>
            <p className="text-[10px] text-amber-600 font-semibold mt-0.5">{blogPosts.filter(b => b.status !== 'draft').length} Published</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
            <span>Products</span>
            <ShoppingBag className="w-4 h-4 text-cyan-600" />
          </div>
          <div className="mt-2">
            <span className="text-xl font-black text-[#0B1B3D]">{products.length}</span>
            <p className="text-[10px] text-cyan-600 font-semibold mt-0.5">{products.filter(p => p.status !== 'draft').length} In Shop</p>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-200 gap-1 sm:gap-2 overflow-x-auto pb-0.5 scrollbar-none">
        {[
          { id: 'leads', name: 'Inquiry Leads', count: (crmData.leads || []).length, icon: Users },
          { id: 'orders', name: 'Orders & Purchases', count: (crmData.orders || []).length, icon: DollarSign },
          { id: 'case-studies', name: 'Case Studies', count: caseStudies.length, icon: Briefcase },
          { id: 'blogs', name: 'Engineering Articles', count: blogPosts.length, icon: BookOpen },
          { id: 'products', name: 'Shop Products', count: products.length, icon: ShoppingBag },
        ].map((tab) => {
          const TabIcon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id as any); setSearch(''); setStatusFilter('all'); }}
              className={`pb-3 px-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap
                ${isActive 
                  ? 'border-[#0047AB] text-[#0047AB]' 
                  : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'}`}
            >
              <TabIcon className="w-4 h-4" />
              <span>{tab.name}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold
                ${isActive ? 'bg-blue-100 text-[#0047AB]' : 'bg-slate-100 text-slate-600'}`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search and Filters Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
          <input
            type="text"
            placeholder={`Search ${activeTab.replace('-', ' ')}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0047AB] focus:bg-white transition-all"
          />
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-end">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border border-slate-200 rounded-lg py-2 px-3 text-xs text-slate-700 font-medium focus:outline-none focus:border-[#0047AB] cursor-pointer"
          >
            <option value="all">All Statuses</option>
            {activeTab === 'leads' && (
              <>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="converted">Converted</option>
                <option value="archived">Archived</option>
              </>
            )}
            {activeTab !== 'leads' && activeTab !== 'orders' && (
              <>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </>
            )}
          </select>

          {/* Contextual Action Button */}
          {activeTab === 'case-studies' && (
            <Link
              href="/admin/case-studies/new"
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#0047AB] hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors shrink-0 shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              New Study
            </Link>
          )}
          {activeTab === 'blogs' && (
            <Link
              href="/admin/blog/new"
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#0047AB] hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors shrink-0 shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              Compose Article
            </Link>
          )}
          {activeTab === 'products' && (
            <Link
              href="/admin/products"
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#0047AB] hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors shrink-0 shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Product
            </Link>
          )}
        </div>
      </div>

      {/* ═══════════════════════════════════════
         TAB 1: LEADS TABLE
         ═══════════════════════════════════════ */}
      {activeTab === 'leads' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">Requested Service</th>
                  <th className="py-3 px-4">Message / Scope</th>
                  <th className="py-3 px-4">Received</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">Loading inquiries...</td>
                  </tr>
                ) : filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">No matching inquiries found</td>
                  </tr>
                ) : (
                  filteredLeads.map((lead: any) => (
                    <tr key={lead.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">{lead.name}</div>
                        <div className="text-[11px] text-slate-500">{lead.email}</div>
                        {lead.phone && <div className="text-[11px] text-slate-400">{lead.phone}</div>}
                      </td>
                      <td className="py-3 px-4 font-medium text-[#0047AB]">
                        {lead.service || 'Software Consulting'}
                      </td>
                      <td className="py-3 px-4 max-w-xs truncate text-slate-600">
                        {lead.message || 'No description provided'}
                      </td>
                      <td className="py-3 px-4 text-slate-400 whitespace-nowrap">
                        {new Date(lead.created_at || Date.now()).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border
                          ${lead.status === 'new' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                            lead.status === 'contacted' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                            lead.status === 'converted' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            'bg-slate-100 text-slate-600 border-slate-200'}`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <select
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                          className="bg-white border border-slate-200 rounded-md py-1 px-2 text-[11px] text-slate-700 font-medium cursor-pointer"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="converted">Converted</option>
                          <option value="archived">Archived</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════
         TAB 2: ORDERS TABLE
         ═══════════════════════════════════════ */}
      {activeTab === 'orders' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-4">Customer Email</th>
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">Loading orders...</td>
                  </tr>
                ) : filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">No customer orders recorded yet</td>
                  </tr>
                ) : (
                  filteredOrders.map((order: any) => (
                    <tr key={order.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-slate-700">
                        #{order.id}
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900">
                        {order.email}
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {order.product_id}
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-emerald-700">
                        KES {Number(order.amount).toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle className="w-3 h-3 text-emerald-600" />
                          Paid
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                        {new Date(order.created_at || Date.now()).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════
         TAB 3: CASE STUDIES TABLE
         ═══════════════════════════════════════ */}
      {activeTab === 'case-studies' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Case Study</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Client</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400">Loading case studies...</td>
                  </tr>
                ) : filteredCaseStudies.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400">No case studies found</td>
                  </tr>
                ) : (
                  filteredCaseStudies.map((study: any) => (
                    <tr key={study.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">{study.title}</div>
                        <div className="text-[11px] text-slate-400 font-mono">/portfolio/{study.id}</div>
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-700">
                        {study.category}
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {study.client || 'Enterprise Client'}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <button
                          onClick={() => toggleCaseStudyStatus(study)}
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border cursor-pointer
                            ${study.status !== 'draft' 
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' 
                              : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'}`}
                        >
                          {study.status || 'published'}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/portfolio/${study.id}`}
                            target="_blank"
                            className="p-1.5 rounded-md hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                            title="View on Live Site"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            href={`/admin/case-studies/${study.id}`}
                            className="p-1.5 rounded-md hover:bg-blue-50 text-slate-500 hover:text-[#0047AB] transition-colors"
                            title="Edit Case Study"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            onClick={() => handleDeleteCaseStudy(study.id)}
                            className="p-1.5 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                            title="Delete Case Study"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════
         TAB 4: BLOG ARTICLES TABLE
         ═══════════════════════════════════════ */}
      {activeTab === 'blogs' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Article Title</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-slate-400">Loading articles...</td>
                  </tr>
                ) : filteredBlogs.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-slate-400">No blog articles found</td>
                  </tr>
                ) : (
                  filteredBlogs.map((post: any) => (
                    <tr key={post.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">{post.title}</div>
                        <div className="text-[11px] text-slate-400 font-mono">/blog/{post.slug}</div>
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-700">
                        {post.category}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <button
                          onClick={() => toggleBlogStatus(post)}
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border cursor-pointer
                            ${post.status !== 'draft' 
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' 
                              : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'}`}
                        >
                          {post.status || 'published'}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/blog/${post.slug}`}
                            target="_blank"
                            className="p-1.5 rounded-md hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                            title="View on Live Site"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            href={`/admin/blog/${post.slug || post.id}`}
                            className="p-1.5 rounded-md hover:bg-blue-50 text-slate-500 hover:text-[#0047AB] transition-colors"
                            title="Edit Article"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            onClick={() => handleDeleteBlogPost(post.id)}
                            className="p-1.5 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                            title="Delete Article"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════
         TAB 5: SHOP PRODUCTS TABLE
         ═══════════════════════════════════════ */}
      {activeTab === 'products' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Product Name</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400">Loading products...</td>
                  </tr>
                ) : filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400">No shop products found</td>
                  </tr>
                ) : (
                  filteredProducts.map((prod: any) => (
                    <tr key={prod.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">{prod.name}</div>
                        <div className="text-[11px] text-slate-400 font-mono">/shop/{prod.slug}</div>
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-700">
                        {prod.category}
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900">
                        KES {Number(prod.price).toLocaleString()}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <button
                          onClick={() => toggleProductStatus(prod)}
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border cursor-pointer
                            ${prod.status !== 'draft' 
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' 
                              : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'}`}
                        >
                          {prod.status || 'published'}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/shop/${prod.slug}`}
                            target="_blank"
                            className="p-1.5 rounded-md hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                            title="View on Live Store"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            href="/admin/products"
                            className="p-1.5 rounded-md hover:bg-blue-50 text-slate-500 hover:text-[#0047AB] transition-colors"
                            title="Edit Product"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            onClick={() => handleDeleteProduct(prod.id)}
                            className="p-1.5 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                            title="Delete Product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
