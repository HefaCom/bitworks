// app/admin/dashboard/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  Percent, 
  ArrowUpRight, 
  Mail, 
  CheckCircle,
  Clock
} from 'lucide-react';
import Link from 'next/link';

import { fetchFromApi } from '@/lib/api-client';

export default function AdminDashboard() {
  const [data, setData] = useState<any>({ leads: [], orders: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFromApi<any>('/api/crm')
      .then(resData => {
        if (resData.success && resData.data) {
          setData(resData.data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load CRM data:', err);
        setLoading(false);
      });
  }, []);

  const totalSalesKES = data.orders.reduce((sum: number, order: any) => sum + order.amount, 0);
  const targetKES = 130000; // $1,000 equivalent
  const targetProgress = Math.min(Math.round((totalSalesKES / targetKES) * 100), 100);

  const stats = [
    {
      name: 'Digital Revenue',
      value: `Ksh ${totalSalesKES.toLocaleString()}`,
      subtext: `${targetProgress}% of $1k Monthly Target`,
      icon: TrendingUp,
      color: 'from-blue-500 to-cyan-400'
    },
    {
      name: 'Leads & Inquiries',
      value: data.leads.length.toString(),
      subtext: `${data.leads.filter((l: any) => l.status === 'new').length} Unhandled Leads`,
      icon: Users,
      color: 'from-emerald-500 to-teal-400'
    },
    {
      name: 'Product Downloads',
      value: data.orders.length.toString(),
      subtext: 'Successful Deliveries',
      icon: ShoppingBag,
      color: 'from-purple-500 to-indigo-400'
    },
    {
      name: 'Lead Conversion',
      value: data.leads.length 
        ? `${Math.round((data.leads.filter((l: any) => l.status === 'converted').length / data.leads.length) * 100)}%`
        : '0%',
      subtext: 'Target: 15% conversion',
      icon: Percent,
      color: 'from-amber-500 to-orange-400'
    }
  ];

  if (loading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-blue-500/20 border-t-2 border-t-blue-500 animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-fade-in">
      
      {/* Top Banner / Welcome */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-wide">Command Center</h1>
          <p className="text-sm text-gray-500 mt-1">Real-time indicators, digital product sales, and lead analysis node.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link 
            href="/admin/blog/new" 
            className="px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs tracking-wide transition-all shadow-lg shadow-blue-600/10 cursor-pointer"
          >
            Create Blog Post
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div 
              key={i} 
              className="bg-[#0d0f14]/60 border border-[#1f2833]/40 rounded-3xl p-6 relative overflow-hidden group hover:border-[#1f2833]/80 transition-all duration-300"
            >
              {/* Background Glow */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-all duration-500"></div>

              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{stat.name}</span>
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${stat.color} bg-clip-text text-transparent opacity-80`}>
                  <Icon className="w-5 h-5 text-blue-400" />
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-black text-white tracking-wide">{stat.value}</h3>
                <p className="text-xs text-gray-400 mt-2 font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  {stat.subtext}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue Target Progress Meter */}
      <div className="bg-[#0d0f14]/60 border border-[#1f2833]/40 rounded-3xl p-8 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">30-Day Revenue Milestone ($1k USD Target)</h3>
            <p className="text-xs text-gray-500">Tracking progress toward your monthly digital product sales target.</p>
          </div>
          <span className="text-lg font-black text-blue-400">{targetProgress}% Done</span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-3 bg-[#151922] rounded-full overflow-hidden p-[1px] border border-[#1f2833]/30">
          <div 
            className="h-full bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-400 rounded-full transition-all duration-1000"
            style={{ width: `${targetProgress}%` }}
          ></div>
        </div>

        <div className="flex justify-between text-xs text-gray-600 font-mono">
          <span>0 KES</span>
          <span>Target: 130,000 KES (~$1,000)</span>
        </div>
      </div>

      {/* CRM & Recent Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recent CRM Leads */}
        <div className="bg-[#0d0f14]/60 border border-[#1f2833]/40 rounded-3xl p-6 flex flex-col h-[400px]">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#1f2833]/30">
            <div>
              <h3 className="text-md font-bold text-white tracking-wide">New Inquiries & Leads</h3>
              <p className="text-xs text-gray-500">Client form submissions needing contact.</p>
            </div>
            <Link href="/admin/crm" className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 group">
              View CRM
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {data.leads.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-600">
                <Mail className="w-10 h-10 mb-2 stroke-[1.5]" />
                <p className="text-xs">No active inquiries registered</p>
              </div>
            ) : (
              data.leads.slice(0, 5).map((lead: any) => (
                <div key={lead.id} className="p-4 bg-[#151922]/50 hover:bg-[#151922] border border-[#1f2833]/20 rounded-2xl flex items-start justify-between transition-colors">
                  <div className="space-y-1 overflow-hidden">
                    <p className="text-sm font-bold text-white truncate">{lead.name}</p>
                    <p className="text-xs text-gray-400 truncate">{lead.email}</p>
                    <p className="text-[10px] text-gray-600 font-medium truncate font-mono">{lead.phone}</p>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider
                    ${lead.status === 'new' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 
                      lead.status === 'contacted' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                      lead.status === 'converted' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      'bg-gray-500/10 text-gray-400 border border-gray-500/20'}`}>
                    {lead.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Product Orders */}
        <div className="bg-[#0d0f14]/60 border border-[#1f2833]/40 rounded-3xl p-6 flex flex-col h-[400px]">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#1f2833]/30">
            <div>
              <h3 className="text-md font-bold text-white tracking-wide">Digital Purchase Logs</h3>
              <p className="text-xs text-gray-500">Paystack transactional webhook telemetry.</p>
            </div>
            <span className="text-xs text-gray-500 font-mono">Real-time Stream</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {data.orders.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-600">
                <Clock className="w-10 h-10 mb-2 stroke-[1.5]" />
                <p className="text-xs">Waiting for first purchase webhook...</p>
              </div>
            ) : (
              data.orders.slice(0, 5).map((order: any) => (
                <div key={order.id} className="p-4 bg-[#151922]/50 hover:bg-[#151922] border border-[#1f2833]/20 rounded-2xl flex items-center justify-between transition-colors">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-emerald-400 font-mono">+{order.amount.toLocaleString()} KES</p>
                    <p className="text-xs text-white truncate max-w-[200px]">{order.email}</p>
                    <p className="text-[10px] text-gray-500 tracking-wider uppercase font-mono">{order.product_id}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <CheckCircle className="w-2.5 h-2.5" />
                      Paid
                    </span>
                    <p className="text-[9px] text-gray-600 font-mono mt-1">{new Date(order.created_at).toLocaleDateString()}</p>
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
