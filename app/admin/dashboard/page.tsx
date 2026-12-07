// app/admin/dashboard/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  Users,
  ShoppingBag,
  ArrowUpRight,
  Mail,
  CheckCircle,
  Clock,
  Briefcase,
  BookOpen,
  Plus,
  Image as ImageIcon,
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';
import { ADMIN_ROUTES } from '@/lib/admin-routes';
import AdminPageHeader from '../components/AdminPageHeader';
import type { GalleryMediaItem } from '../components/MediaPickerModal';

export default function AdminDashboard() {
  const [crmData, setCrmData] = useState<any>({ leads: [], orders: [], counts: {} });
  const [caseStudiesCount, setCaseStudiesCount] = useState(0);
  const [blogsCount, setBlogsCount] = useState(0);
  const [productsCount, setProductsCount] = useState(0);
  const [galleryPreview, setGalleryPreview] = useState<GalleryMediaItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchFromApi<any>('/api/crm'),
      fetchFromApi<any[]>('/api/case-studies'),
      fetchFromApi<any[]>('/api/blog'),
      fetchFromApi<any[]>('/api/admin/products'),
      fetchFromApi<any>('/api/admin/media'),
    ])
      .then(([crmRes, csRes, blogRes, prodRes, mediaRes]) => {
        if (crmRes.success && crmRes.data) {
          setCrmData(crmRes.data);
          if (crmRes.data.counts) {
            setCaseStudiesCount(crmRes.data.counts.case_studies || 0);
            setBlogsCount(crmRes.data.counts.posts || 0);
            setProductsCount(crmRes.data.counts.products || 0);
          }
        }
        if (csRes.success && csRes.data && !crmRes.data?.counts?.case_studies) {
          setCaseStudiesCount(csRes.data.length);
        }
        if (blogRes.success && blogRes.data && !crmRes.data?.counts?.posts) {
          setBlogsCount(blogRes.data.length);
        }
        if (prodRes.success && prodRes.data && !crmRes.data?.counts?.products) {
          setProductsCount(prodRes.data.length);
        }
        const rawMedia = mediaRes?.data || mediaRes?.media;
        if (mediaRes.success && Array.isArray(rawMedia)) {
          const blogFirst = [
            ...rawMedia.filter((m: GalleryMediaItem) => m.category === 'Blog Heroes'),
            ...rawMedia.filter((m: GalleryMediaItem) => m.category !== 'Blog Heroes'),
          ];
          setGalleryPreview(blogFirst.slice(0, 6));
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load dashboard data:', err);
        setLoading(false);
      });
  }, []);

  const totalSalesKES =
    crmData.counts?.totalRevenue !== undefined
      ? crmData.counts.totalRevenue
      : (crmData.orders || []).reduce((sum: number, order: any) => sum + (Number(order.amount) || 0), 0);

  const stats = [
    {
      name: 'Digital Revenue',
      value: `KES ${Number(totalSalesKES).toLocaleString()}`,
      subtext: `${(crmData.orders || []).length} Completed Orders`,
      href: ADMIN_ROUTES.crmTab('orders'),
      icon: TrendingUp,
    },
    {
      name: 'Inquiry Leads',
      value: (crmData.leads || []).length.toString(),
      subtext: `${(crmData.leads || []).filter((l: any) => l.status === 'new').length} New Inquiries`,
      href: ADMIN_ROUTES.crmTab('leads'),
      icon: Users,
    },
    {
      name: 'Case Studies',
      value: caseStudiesCount.toString(),
      subtext: 'Portfolio Deliverables',
      href: ADMIN_ROUTES.caseStudies,
      icon: Briefcase,
    },
    {
      name: 'Blog Articles',
      value: blogsCount.toString(),
      subtext: 'Editorial Library',
      href: ADMIN_ROUTES.blog,
      icon: BookOpen,
    },
    {
      name: 'Shop Catalog',
      value: productsCount.toString(),
      subtext: 'Digital Products',
      href: ADMIN_ROUTES.products,
      icon: ShoppingBag,
    },
  ];

  if (loading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center space-y-3">
        <div className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-[#071124] animate-spin" />
        <p className="text-xs text-slate-500 font-mono">Loading executive dashboard…</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <AdminPageHeader
        eyebrow="Executive Studio · Live D1 Sync"
        title="Operations Overview"
        subtitle="Unified command center for inbound inquiries, editorial publications, visual media assets, portfolio proof, and shop revenue."
        actions={
          <>
            <Link
              href={ADMIN_ROUTES.media}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-[#0047AB]/50 text-xs font-semibold text-[#071124] transition-colors"
            >
              <ImageIcon className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />
              <span>App Gallery</span>
            </Link>
            <Link
              href={ADMIN_ROUTES.blogNew}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-[#E5A83B]" aria-hidden="true" />
              <span>Compose Article</span>
            </Link>
          </>
        }
      />

      {/* Unified Architectural KPI Strip */}
      <section aria-label="Key Metrics" className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.name}
              href={stat.href}
              className="p-5 hover:bg-[#FAFBFD] transition-colors group flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500">
                  {stat.name}
                </span>
                <Icon className="w-4 h-4 text-slate-400 group-hover:text-[#0047AB] transition-colors" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#071124] tracking-tight tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                  <span>{stat.subtext}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#0047AB] transition-opacity" />
                </div>
              </div>
            </Link>
          );
        })}
      </section>

      {/* Quick-Author From App Gallery Strip */}
      {galleryPreview.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
                Visual Library Ready
              </span>
              <h2 className="text-lg font-extrabold text-[#071124] tracking-tight">
                Start an Article Using Existing App Gallery Artwork
              </h2>
            </div>
            <Link
              href={ADMIN_ROUTES.media}
              className="text-xs font-semibold text-[#0047AB] hover:underline inline-flex items-center gap-1"
            >
              <span>Browse Full Gallery</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {galleryPreview.map((item) => (
              <Link
                key={item.key}
                href={ADMIN_ROUTES.blogNewWithImage(item.url, item.title)}
                className="group rounded-2xl bg-white border border-slate-200/80 hover:border-[#0047AB]/50 overflow-hidden transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-[#050C1B] overflow-hidden">
                  <img
                    src={item.url}
                    alt={item.title || item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-2.5 flex-1 flex flex-col justify-between gap-1">
                  <div className="text-[11px] font-bold text-[#071124] truncate group-hover:text-[#0047AB]">
                    {item.title || item.name}
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 truncate">
                    Use in article →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Minimalist Split Activity Feed */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Leads */}
        <div className="rounded-2xl bg-white border border-slate-200/80 p-6 flex flex-col h-[390px]">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-extrabold text-[#071124]">Recent Client Inquiries</h2>
              <p className="text-xs text-slate-500 mt-0.5">Latest scoped quotes and project consultations.</p>
            </div>
            <Link
              href={ADMIN_ROUTES.crmTab('leads')}
              className="text-xs font-semibold text-[#0047AB] hover:underline inline-flex items-center gap-1"
            >
              <span>Manage CRM</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex-1 overflow-y-auto pt-4 space-y-2.5 pr-1">
            {(crmData.leads || []).length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <Mail className="w-7 h-7 mb-2 opacity-40" />
                <p className="text-xs">No active inquiries recorded yet.</p>
              </div>
            ) : (
              (crmData.leads || []).slice(0, 6).map((lead: any) => (
                <div
                  key={lead.id}
                  className="p-3.5 rounded-xl bg-[#FAFBFD] border border-slate-200/70 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs font-bold text-[#071124] truncate">{lead.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{lead.email}</p>
                    <p className="text-[10px] font-mono text-[#0047AB]">
                      {lead.service || 'Software Engineering'}
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border shrink-0 ${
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
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Store Orders */}
        <div className="rounded-2xl bg-white border border-slate-200/80 p-6 flex flex-col h-[390px]">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-extrabold text-[#071124]">Recent Store Fulfillments</h2>
              <p className="text-xs text-slate-500 mt-0.5">Latest digital boilerplates and template orders.</p>
            </div>
            <Link
              href={ADMIN_ROUTES.crmTab('orders')}
              className="text-xs font-semibold text-[#0047AB] hover:underline inline-flex items-center gap-1"
            >
              <span>All Orders</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex-1 overflow-y-auto pt-4 space-y-2.5 pr-1">
            {(crmData.orders || []).length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <Clock className="w-7 h-7 mb-2 opacity-40" />
                <p className="text-xs">No store transactions recorded yet.</p>
              </div>
            ) : (
              (crmData.orders || []).slice(0, 6).map((order: any) => (
                <div
                  key={order.id}
                  className="p-3.5 rounded-xl bg-[#FAFBFD] border border-slate-200/70 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs font-mono font-bold text-emerald-700">
                      +KES {Number(order.amount).toLocaleString()}
                    </p>
                    <p className="text-[11px] font-semibold text-[#071124] truncate">{order.email}</p>
                    <p className="text-[10px] font-mono text-slate-400 truncate">{order.product_id}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle className="w-2.5 h-2.5" /> Paid
                    </span>
                    <p className="text-[10px] font-mono text-slate-400 mt-1">
                      {new Date(order.created_at || Date.now()).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
