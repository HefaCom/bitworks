// app/admin/dashboard/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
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
  ShieldCheck
} from 'lucide-react';
import Link from 'next/link';
import { fetchFromApi } from '@/lib/api-client';

export default function AdminDashboard() {
  const [crmData, setCrmData] = useState<any>({ leads: [], orders: [], counts: {} });
  const [caseStudiesCount, setCaseStudiesCount] = useState(0);
  const [blogsCount, setBlogsCount] = useState(0);
  const [productsCount, setProductsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchFromApi<any>('/api/crm'),
      fetchFromApi<any[]>('/api/case-studies'),
      fetchFromApi<any[]>('/api/blog'),
      fetchFromApi<any[]>('/api/products')
    ])
      .then(([crmRes, csRes, blogRes, prodRes]) => {
        if (crmRes.success && crmRes.data) {
          setCrmData(crmRes.data);
          if (crmRes.data.counts) {
            setCaseStudiesCount(crmRes.data.counts.case_studies || 0);
            setBlogsCount(crmRes.data.counts.posts || 0);
            setProductsCount(crmRes.data.counts.products || 0);
          }
        }
        if (csRes.success && csRes.data && (!crmRes.data?.counts?.case_studies)) {
          setCaseStudiesCount(csRes.data.length);
        }
        if (blogRes.success && blogRes.data && (!crmRes.data?.counts?.posts)) {
          setBlogsCount(blogRes.data.length);
        }
        if (prodRes.success && prodRes.data && (!crmRes.data?.counts?.products)) {
          setProductsCount(prodRes.data.length);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load dashboard data:', err);
        setLoading(false);
      });
  }, []);

  const totalSalesKES = crmData.counts?.totalRevenue !== undefined 
    ? crmData.counts.totalRevenue 
    : (crmData.orders || []).reduce((sum: number, order: any) => sum + (Number(order.amount) || 0), 0);

  const stats = [
    {
      name: 'Digital Revenue',
      value: `KES ${totalSalesKES.toLocaleString()}`,
      subtext: `${(crmData.orders || []).length} Completed Orders`,
      icon: TrendingUp,
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    },
    {
      name: 'Inquiry Leads',
      value: (crmData.leads || []).length.toString(),
      subtext: `${(crmData.leads || []).filter((l: any) => l.status === 'new').length} New Inquiries`,
      icon: Users,
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200'
    },
    {
      name: 'Case Studies',
      value: caseStudiesCount.toString(),
      subtext: 'Delivered Projects',
      icon: Briefcase,
      badgeColor: 'bg-purple-50 text-purple-700 border-purple-200'
    },
    {
      name: 'Blog Articles',
      value: blogsCount.toString(),
      subtext: 'Engineering Publications',
      icon: BookOpen,
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200'
    },
    {
      name: 'Shop Catalog',
      value: productsCount.toString(),
      subtext: 'Digital Products',
      icon: ShoppingBag,
      badgeColor: 'bg-cyan-50 text-cyan-700 border-cyan-200'
    }
  ];

  if (loading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center space-y-3">
        <div className="w-8 h-8 rounded-full border-3 border-slate-200 border-t-3 border-t-[#0047AB] animate-spin" />
        <p className="text-xs text-slate-500 font-medium">Loading executive dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 font-sans">
      {/* Top Banner / Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] tracking-tight">Executive Dashboard</h1>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              Database Connected
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Overview of client inquiries, delivered portfolio case studies, articles, and digital store orders.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link 
            href="/admin/case-studies/new" 
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs border border-slate-200 transition-colors shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            New Case Study
          </Link>
          <Link 
            href="/admin/blog/new" 
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0047AB] hover:bg-blue-700 text-white font-bold text-xs transition-colors shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            New Article
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div 
              key={i} 
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{stat.name}</span>
                <div className={`p-2 rounded-lg border ${stat.badgeColor}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-black text-[#0B1B3D] tracking-tight">{stat.value}</h2>
                <p className="text-[11px] text-slate-500 mt-1 font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {stat.subtext}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Access Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/admin/crm"
          className="bg-white border border-slate-200 hover:border-[#0047AB]/50 p-6 rounded-xl transition-all shadow-xs group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider">CRM Inbound</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0047AB] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <h3 className="text-base font-bold text-[#0B1B3D] mt-2">Manage Leads & Orders</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Track client inquiries, review requested technology scopes, update statuses, and inspect receipts.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <span>{(crmData.leads || []).length} Active Inquiries</span>
          </div>
        </Link>

        <Link
          href="/admin/case-studies"
          className="bg-white border border-slate-200 hover:border-[#0047AB]/50 p-6 rounded-xl transition-all shadow-xs group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">Portfolio Hub</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <h3 className="text-base font-bold text-[#0B1B3D] mt-2">Portfolio Deliverables</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Manage published case studies, configure client KPIs, and link live production demonstrations.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <span>{caseStudiesCount} Case Studies Documented</span>
          </div>
        </Link>

        <Link
          href="/admin/products"
          className="bg-white border border-slate-200 hover:border-[#0047AB]/50 p-6 rounded-xl transition-all shadow-xs group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-700 uppercase tracking-wider">Store Catalog</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <h3 className="text-base font-bold text-[#0B1B3D] mt-2">Shop Digital Products</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Create and edit boilerplates, update prices in KES, upload screenshots, and manage inventory files.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <span>{productsCount} Products Active</span>
          </div>
        </Link>
      </div>

      {/* CRM & Recent Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent CRM Leads */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col h-[380px] shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-[#0B1B3D] tracking-wide">Recent Inquiries</h3>
              <p className="text-xs text-slate-500">Inbound consultation requests requiring follow-up.</p>
            </div>
            <Link href="/admin/crm" className="text-xs font-bold text-[#0047AB] hover:underline flex items-center gap-1">
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
            {(crmData.leads || []).length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <Mail className="w-8 h-8 mb-2 opacity-40" />
                <p className="text-xs">No active inquiries registered</p>
              </div>
            ) : (
              (crmData.leads || []).slice(0, 5).map((lead: any) => (
                <div key={lead.id} className="p-3 bg-slate-50 hover:bg-slate-100/80 border border-slate-200/80 rounded-lg flex items-start justify-between transition-colors">
                  <div className="space-y-0.5 overflow-hidden">
                    <p className="text-xs font-bold text-slate-900 truncate">{lead.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{lead.email}</p>
                    <p className="text-[10px] text-[#0047AB] font-medium">{lead.service || 'Software Consulting'}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border
                    ${lead.status === 'new' ? 'bg-blue-50 text-blue-700 border-blue-200' : 
                      lead.status === 'contacted' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                      lead.status === 'converted' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      'bg-slate-100 text-slate-600 border-slate-200'}`}>
                    {lead.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Product Orders */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col h-[380px] shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-[#0B1B3D] tracking-wide">Recent Customer Orders</h3>
              <p className="text-xs text-slate-500">Paystack transactions and digital asset fulfillments.</p>
            </div>
            <span className="text-[11px] text-slate-400 font-medium">Live Activity</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
            {(crmData.orders || []).length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <Clock className="w-8 h-8 mb-2 opacity-40" />
                <p className="text-xs">Waiting for customer orders...</p>
              </div>
            ) : (
              (crmData.orders || []).slice(0, 5).map((order: any) => (
                <div key={order.id} className="p-3 bg-slate-50 hover:bg-slate-100/80 border border-slate-200/80 rounded-lg flex items-center justify-between transition-colors">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-emerald-700 font-mono">+KES {Number(order.amount).toLocaleString()}</p>
                    <p className="text-[11px] text-slate-700 truncate max-w-[200px]">{order.email}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-mono">{order.product_id}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle className="w-2.5 h-2.5 text-emerald-600" />
                      Paid
                    </span>
                    <p className="text-[9px] text-slate-400 font-mono mt-0.5">
                      {new Date(order.created_at || Date.now()).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
