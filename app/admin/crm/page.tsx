// app/admin/crm/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Users,
  ShoppingBag,
  Search,
  RefreshCw,
  Briefcase,
  BookOpen,
  Plus,
  Edit2,
  Trash2,
  DollarSign,
  ExternalLink,
  CheckCircle,
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';
import { ADMIN_ROUTES, type AdminCrmTab } from '@/lib/admin-routes';
import AdminPageHeader from '../components/AdminPageHeader';

const VALID_TABS: AdminCrmTab[] = ['leads', 'orders', 'case-studies', 'blogs', 'products'];

export default function AdminCrmPage() {
  const [activeTab, setActiveTab] = useState<AdminCrmTab>('leads');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [crmData, setCrmData] = useState<any>({ leads: [], orders: [], counts: {} });
  const [caseStudies, setCaseStudies] = useState<any[]>([]);
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [deleteConfirmKey, setDeleteConfirmKey] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const tabParam = new URLSearchParams(window.location.search).get('tab') as AdminCrmTab | null;
    if (tabParam && VALID_TABS.includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, []);

  const switchTab = (tab: AdminCrmTab) => {
    setActiveTab(tab);
    setSearch('');
    setStatusFilter('all');
    setDeleteConfirmKey(null);
    if (typeof window !== 'undefined') {
      const nextUrl = ADMIN_ROUTES.crmTab(tab);
      window.history.replaceState(null, '', nextUrl);
    }
  };

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [crmRes, csRes, blogRes, prodRes] = await Promise.all([
        fetchFromApi<any>('/api/crm'),
        fetchFromApi<any[]>('/api/case-studies'),
        fetchFromApi<any[]>('/api/blog'),
        fetchFromApi<any[]>('/api/admin/products'),
      ]);

      if (crmRes.success && crmRes.data) setCrmData(crmRes.data);
      if (csRes.success && csRes.data) setCaseStudies(csRes.data);
      if (blogRes.success && blogRes.data) setBlogPosts(blogRes.data);
      if (prodRes.success && prodRes.data) setProducts(prodRes.data);
    } catch (err) {
      console.error('Failed to load CRM data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const updateLeadStatus = async (id: number, newStatus: string) => {
    try {
      const resData = await fetchFromApi('/api/crm', {
        method: 'PUT',
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (resData.success) {
        setCrmData((prev: any) => ({
          ...prev,
          leads: prev.leads.map((l: any) => (l.id === id ? { ...l, status: newStatus } : l)),
        }));
      }
    } catch (err) {
      console.error('Failed to update lead status:', err);
    }
  };

  const toggleStatus = async (
    kind: 'case-studies' | 'blogs' | 'products',
    item: any
  ) => {
    const nextStatus = item.status === 'published' ? 'draft' : 'published';
    const endpoint =
      kind === 'case-studies'
        ? '/api/case-studies'
        : kind === 'blogs'
        ? '/api/blog'
        : '/api/admin/products';

    try {
      const res = await fetchFromApi(endpoint, {
        method: 'PUT',
        body: JSON.stringify({ ...item, status: nextStatus }),
      });
      if (!res.success) return;

      if (kind === 'case-studies') {
        setCaseStudies((prev) => prev.map((c) => (c.id === item.id ? { ...c, status: nextStatus } : c)));
      } else if (kind === 'blogs') {
        setBlogPosts((prev) => prev.map((b) => (b.id === item.id ? { ...b, status: nextStatus } : b)));
      } else {
        setProducts((prev) => prev.map((p) => (p.id === item.id ? { ...p, status: nextStatus } : p)));
      }
    } catch (e) {
      console.error('Failed to toggle visibility status:', e);
    }
  };

  const handleDelete = async (
    kind: 'case-studies' | 'blogs' | 'products',
    id: string | number
  ) => {
    const endpoint =
      kind === 'case-studies'
        ? `/api/case-studies?id=${encodeURIComponent(String(id))}`
        : kind === 'blogs'
        ? `/api/blog?id=${encodeURIComponent(String(id))}`
        : `/api/admin/products?id=${encodeURIComponent(String(id))}`;

    try {
      const res = await fetchFromApi(endpoint, { method: 'DELETE' });
      if (!res.success) return;
      if (kind === 'case-studies') {
        setCaseStudies((prev) => prev.filter((c) => c.id !== id));
      } else if (kind === 'blogs') {
        setBlogPosts((prev) => prev.filter((b) => b.id !== id));
      } else {
        setProducts((prev) => prev.filter((p) => p.id !== id));
      }
      setDeleteConfirmKey(null);
    } catch (e) {
      console.error('Delete failed:', e);
    }
  };

  const q = search.toLowerCase();

  const filteredLeads = (crmData.leads || []).filter((l: any) => {
    const matchSearch =
      (l.name || '').toLowerCase().includes(q) ||
      (l.email || '').toLowerCase().includes(q) ||
      (l.company || '').toLowerCase().includes(q);
    return matchSearch && (statusFilter === 'all' || l.status === statusFilter);
  });

  const filteredOrders = (crmData.orders || []).filter((o: any) => {
    const matchSearch =
      (o.email || '').toLowerCase().includes(q) ||
      (o.product_id || '').toLowerCase().includes(q);
    return matchSearch && (statusFilter === 'all' || o.status === statusFilter);
  });

  const filteredCaseStudies = caseStudies.filter((c: any) => {
    const matchSearch =
      (c.title || '').toLowerCase().includes(q) ||
      (c.category || '').toLowerCase().includes(q) ||
      (c.client || '').toLowerCase().includes(q);
    return matchSearch && (statusFilter === 'all' || (c.status || 'published') === statusFilter);
  });

  const filteredBlogs = blogPosts.filter((b: any) => {
    const matchSearch =
      (b.title || '').toLowerCase().includes(q) ||
      (b.category || '').toLowerCase().includes(q);
    return matchSearch && (statusFilter === 'all' || (b.status || 'published') === statusFilter);
  });

  const filteredProducts = products.filter((p: any) => {
    const matchSearch =
      (p.name || '').toLowerCase().includes(q) ||
      (p.category || '').toLowerCase().includes(q);
    return matchSearch && (statusFilter === 'all' || (p.status || 'published') === statusFilter);
  });

  const totalRevenue = (crmData.orders || []).reduce(
    (sum: number, o: any) => sum + (Number(o.amount) || 0),
    0
  );

  const tabs: { id: AdminCrmTab; name: string; count: number | string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'leads', name: 'Inquiries', count: (crmData.leads || []).length, icon: Users },
    { id: 'orders', name: 'Orders', count: (crmData.orders || []).length, icon: DollarSign },
    { id: 'case-studies', name: 'Case Studies', count: caseStudies.length, icon: Briefcase },
    { id: 'blogs', name: 'Blog Articles', count: blogPosts.length, icon: BookOpen },
    { id: 'products', name: 'Shop Products', count: products.length, icon: ShoppingBag },
  ];

  const contextualCreate =
    activeTab === 'case-studies'
      ? { label: 'New Case Study', href: ADMIN_ROUTES.caseStudyNew }
      : activeTab === 'blogs'
      ? { label: 'Compose Article', href: ADMIN_ROUTES.blogNew }
      : activeTab === 'products'
      ? { label: 'New Product', href: ADMIN_ROUTES.productNew }
      : null;

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Pipeline & Store Revenue"
        title="CRM & Content Operations"
        subtitle={`Active sales inquiries, KES ${totalRevenue.toLocaleString()} digital fulfillment ledger, and cross-linked records.`}
        actions={
          <button
            type="button"
            onClick={fetchAllData}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-slate-300 text-xs font-semibold text-[#071124] cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Sync Records</span>
          </button>
        }
      />

      {/* Unified Segmented Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200/80">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => switchTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#071124] text-white'
                  : 'text-slate-600 hover:text-[#071124] hover:bg-[#FAFBFD]'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#E5A83B]' : 'text-slate-400'}`} />
              <span>{tab.name}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                  active ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter Bar */}
      <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={`Search ${activeTab.replace('-', ' ')}…`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#FAFBFD] border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB]"
          />
        </div>

        <div className="flex items-center gap-2.5 justify-end">
          {activeTab !== 'orders' && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#FAFBFD] border border-slate-200 rounded-xl py-2 px-3 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#0047AB] cursor-pointer"
            >
              <option value="all">All Statuses</option>
              {activeTab === 'leads' ? (
                <>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="converted">Converted</option>
                  <option value="archived">Archived</option>
                </>
              ) : (
                <>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </>
              )}
            </select>
          )}

          {contextualCreate && (
            <Link
              href={contextualCreate.href}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold transition-colors shrink-0"
            >
              <Plus className="w-3.5 h-3.5 text-[#E5A83B]" />
              <span>{contextualCreate.label}</span>
            </Link>
          )}
        </div>
      </div>

      {/* Tables */}
      <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          {activeTab === 'leads' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAFBFD] border-b border-slate-200/80 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3.5 px-5">Contact</th>
                  <th className="py-3.5 px-5">Scope</th>
                  <th className="py-3.5 px-5">Brief</th>
                  <th className="py-3.5 px-5">Date</th>
                  <th className="py-3.5 px-5">Stage</th>
                  <th className="py-3.5 px-5 text-right">Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      Loading inquiries…
                    </td>
                  </tr>
                ) : filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      No matching inquiries found.
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead: any) => (
                    <tr key={lead.id} className="hover:bg-[#FAFBFD] transition-colors">
                      <td className="py-3.5 px-5">
                        <div className="font-bold text-[#071124]">{lead.name}</div>
                        <div className="text-[11px] text-slate-500">{lead.email}</div>
                        {lead.phone && <div className="text-[11px] font-mono text-slate-400">{lead.phone}</div>}
                      </td>
                      <td className="py-3.5 px-5 font-semibold text-[#0047AB]">
                        {lead.service || 'Software Consulting'}
                      </td>
                      <td className="py-3.5 px-5 max-w-xs truncate text-slate-600">
                        {lead.message || 'No brief attached'}
                      </td>
                      <td className="py-3.5 px-5 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                        {new Date(lead.created_at || Date.now()).toLocaleDateString()}
                      </td>
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                            lead.status === 'new'
                              ? 'bg-blue-50 text-[#0047AB] border-blue-200'
                              : lead.status === 'contacted'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : lead.status === 'converted'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                        >
                          {lead.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <select
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                          className="bg-white border border-slate-200 rounded-lg py-1 px-2.5 text-[11px] font-semibold text-slate-700 cursor-pointer"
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
          )}

          {activeTab === 'orders' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAFBFD] border-b border-slate-200/80 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3.5 px-5">Order ID</th>
                  <th className="py-3.5 px-5">Customer</th>
                  <th className="py-3.5 px-5">Product</th>
                  <th className="py-3.5 px-5">Amount</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      Loading orders…
                    </td>
                  </tr>
                ) : filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      No orders recorded yet.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order: any) => (
                    <tr key={order.id} className="hover:bg-[#FAFBFD] transition-colors">
                      <td className="py-3.5 px-5 font-mono font-bold text-slate-700">#{order.id}</td>
                      <td className="py-3.5 px-5 font-semibold text-[#071124]">{order.email}</td>
                      <td className="py-3.5 px-5 font-mono text-slate-600">{order.product_id}</td>
                      <td className="py-3.5 px-5 font-mono font-bold text-emerald-700">
                        KES {Number(order.amount).toLocaleString()}
                      </td>
                      <td className="py-3.5 px-5">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle className="w-3 h-3" /> Paid
                        </span>
                      </td>
                      <td className="py-3.5 px-5 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                        {new Date(order.created_at || Date.now()).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}

          {activeTab === 'case-studies' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAFBFD] border-b border-slate-200/80 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3.5 px-5">Case Study</th>
                  <th className="py-3.5 px-5">Category</th>
                  <th className="py-3.5 px-5">Client</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400">
                      Loading case studies…
                    </td>
                  </tr>
                ) : filteredCaseStudies.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400">
                      No case studies found.
                    </td>
                  </tr>
                ) : (
                  filteredCaseStudies.map((study: any) => {
                    const confirmKey = `cs-${study.id}`;
                    return (
                      <tr key={study.id} className="hover:bg-[#FAFBFD] transition-colors">
                        <td className="py-3.5 px-5">
                          <div className="font-bold text-[#071124]">{study.title}</div>
                          <div className="text-[11px] text-slate-400 font-mono">/portfolio/{study.id}</div>
                        </td>
                        <td className="py-3.5 px-5 font-medium text-slate-700">{study.category}</td>
                        <td className="py-3.5 px-5 text-slate-600">{study.client || 'Enterprise Client'}</td>
                        <td className="py-3.5 px-5 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => toggleStatus('case-studies', study)}
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border cursor-pointer ${
                              study.status !== 'draft'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-slate-100 text-slate-600 border-slate-200'
                            }`}
                          >
                            {study.status || 'published'}
                          </button>
                        </td>
                        <td className="py-3.5 px-5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <Link
                              href={`/portfolio/${study.id}`}
                              target="_blank"
                              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#071124]"
                              title="View Live"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </Link>
                            <Link
                              href={ADMIN_ROUTES.caseStudyEdit(study.id)}
                              className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-500 hover:text-[#0047AB]"
                              title="Edit Case Study"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </Link>
                            {deleteConfirmKey === confirmKey ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleDelete('case-studies', study.id)}
                                  className="px-2.5 py-1 rounded-full bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
                                >
                                  Delete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDeleteConfirmKey(null)}
                                  className="px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setDeleteConfirmKey(confirmKey)}
                                className="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 cursor-pointer"
                                title="Delete Case Study"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          )}

          {activeTab === 'blogs' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAFBFD] border-b border-slate-200/80 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3.5 px-5">Article</th>
                  <th className="py-3.5 px-5">Category</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-slate-400">
                      Loading articles…
                    </td>
                  </tr>
                ) : filteredBlogs.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-slate-400">
                      No articles found.
                    </td>
                  </tr>
                ) : (
                  filteredBlogs.map((post: any) => {
                    const confirmKey = `blog-${post.id}`;
                    return (
                      <tr key={post.id} className="hover:bg-[#FAFBFD] transition-colors">
                        <td className="py-3.5 px-5">
                          <div className="font-bold text-[#071124]">{post.title}</div>
                          <div className="text-[11px] text-slate-400 font-mono">/blog/{post.slug}</div>
                        </td>
                        <td className="py-3.5 px-5 font-medium text-slate-700">{post.category}</td>
                        <td className="py-3.5 px-5 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => toggleStatus('blogs', post)}
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border cursor-pointer ${
                              post.status !== 'draft'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-slate-100 text-slate-600 border-slate-200'
                            }`}
                          >
                            {post.status || 'published'}
                          </button>
                        </td>
                        <td className="py-3.5 px-5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <Link
                              href={`/blog/${post.slug}`}
                              target="_blank"
                              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#071124]"
                              title="View Live"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </Link>
                            <Link
                              href={ADMIN_ROUTES.blogEdit(post.id)}
                              className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-500 hover:text-[#0047AB]"
                              title="Edit Article"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </Link>
                            {deleteConfirmKey === confirmKey ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleDelete('blogs', post.id)}
                                  className="px-2.5 py-1 rounded-full bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
                                >
                                  Delete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDeleteConfirmKey(null)}
                                  className="px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setDeleteConfirmKey(confirmKey)}
                                className="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 cursor-pointer"
                                title="Delete Article"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          )}

          {activeTab === 'products' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAFBFD] border-b border-slate-200/80 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3.5 px-5">Product Name</th>
                  <th className="py-3.5 px-5">Category</th>
                  <th className="py-3.5 px-5">Price</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400">
                      Loading products…
                    </td>
                  </tr>
                ) : filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400">
                      No shop products found.
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((prod: any) => {
                    const confirmKey = `prod-${prod.id}`;
                    return (
                      <tr key={prod.id} className="hover:bg-[#FAFBFD] transition-colors">
                        <td className="py-3.5 px-5">
                          <div className="font-bold text-[#071124]">{prod.name}</div>
                          <div className="text-[11px] text-slate-400 font-mono">/shop/{prod.slug}</div>
                        </td>
                        <td className="py-3.5 px-5 font-medium text-slate-700">{prod.category}</td>
                        <td className="py-3.5 px-5 font-mono font-bold text-[#071124]">
                          KES {Number(prod.price).toLocaleString()}
                        </td>
                        <td className="py-3.5 px-5 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => toggleStatus('products', prod)}
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border cursor-pointer ${
                              prod.status !== 'draft'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-slate-100 text-slate-600 border-slate-200'
                            }`}
                          >
                            {prod.status || 'published'}
                          </button>
                        </td>
                        <td className="py-3.5 px-5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <Link
                              href={`/shop/${prod.slug}`}
                              target="_blank"
                              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#071124]"
                              title="View Live"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </Link>
                            <Link
                              href={ADMIN_ROUTES.productEdit(prod.id)}
                              className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-500 hover:text-[#0047AB]"
                              title="Edit Product"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </Link>
                            {deleteConfirmKey === confirmKey ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleDelete('products', prod.id)}
                                  className="px-2.5 py-1 rounded-full bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
                                >
                                  Delete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDeleteConfirmKey(null)}
                                  className="px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setDeleteConfirmKey(confirmKey)}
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
                  })
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
