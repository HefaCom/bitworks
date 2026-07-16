// app/admin/crm/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { 
  Users, 
  ShoppingBag, 
  Search, 
  Filter, 
  RefreshCw, 
  Mail, 
  Phone,
  MessageSquare,
  CheckCircle,
  ExternalLink
} from 'lucide-react';

import { fetchFromApi } from '@/lib/api-client';

export default function AdminCrm() {
  const [activeTab, setActiveTab] = useState<'leads' | 'orders'>('leads');
  const [data, setData] = useState<any>({ leads: [], orders: [] });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchCrmData = () => {
    setLoading(true);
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
  };

  useEffect(() => {
    fetchCrmData();
  }, []);

  const updateLeadStatus = async (id: number, newStatus: string) => {
    try {
      const resData = await fetchFromApi('/api/crm', {
        method: 'PUT',
        body: JSON.stringify({ id, status: newStatus })
      });
      if (resData.success) {
        // Optimistically update local state
        setData((prev: any) => ({
          ...prev,
          leads: prev.leads.map((lead: any) => 
            lead.id === id ? { ...lead, status: newStatus } : lead
          )
        }));
      }
    } catch (err) {
      console.error('Failed to update lead status:', err);
    }
  };

  // Filter Leads
  const filteredLeads = data.leads.filter((lead: any) => {
    const matchesSearch = lead.name.toLowerCase().includes(search.toLowerCase()) || 
                          lead.email.toLowerCase().includes(search.toLowerCase()) ||
                          (lead.message && lead.message.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Filter Orders
  const filteredOrders = data.orders.filter((order: any) => {
    return order.email.toLowerCase().includes(search.toLowerCase()) || 
           order.product_id.toLowerCase().includes(search.toLowerCase()) ||
           order.reference.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-wide">CRM & Sales Ledger</h1>
          <p className="text-sm text-gray-500 mt-1">Manage pipeline leads and review paystack transactions.</p>
        </div>
        <button
          onClick={fetchCrmData}
          className="self-start md:self-auto flex items-center gap-2 px-4 py-2 border border-[#1f2833]/50 hover:border-[#1f2833] rounded-xl text-xs font-bold text-gray-300 hover:text-white bg-[#0d0f14]/40 transition-all cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Synchronize Nodes
        </button>
      </div>

      {/* Tabs Row */}
      <div className="flex border-b border-[#1f2833]/30 gap-6">
        <button
          onClick={() => { setActiveTab('leads'); setSearch(''); }}
          className={`pb-4 text-sm font-bold tracking-wide flex items-center gap-2.5 transition-colors cursor-pointer relative
            ${activeTab === 'leads' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
        >
          <Users className="w-4 h-4" />
          Consultation Leads ({data.leads.length})
          {activeTab === 'leads' && <div className="absolute bottom-0 inset-x-0 h-[2px] bg-blue-500"></div>}
        </button>
        <button
          onClick={() => { setActiveTab('orders'); setSearch(''); }}
          className={`pb-4 text-sm font-bold tracking-wide flex items-center gap-2.5 transition-colors cursor-pointer relative
            ${activeTab === 'orders' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
        >
          <ShoppingBag className="w-4 h-4" />
          Paystack Storefront Orders ({data.orders.length})
          {activeTab === 'orders' && <div className="absolute bottom-0 inset-x-0 h-[2px] bg-blue-500"></div>}
        </button>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-4 top-3 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={activeTab === 'leads' ? "Search client name, email or message..." : "Search buyer email, reference or product..."}
            className="w-full bg-[#0d0f14]/60 border border-[#1f2833]/40 rounded-2xl py-2.5 pl-11 pr-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all duration-200"
          />
        </div>

        {activeTab === 'leads' && (
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#0d0f14]/60 border border-[#1f2833]/40 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-500 transition-all cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="converted">Converted</option>
              <option value="lost">Lost</option>
            </select>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-blue-500/20 border-t-2 border-t-blue-500 animate-spin"></div>
        </div>
      ) : (
        <div className="bg-[#0d0f14]/30 border border-[#1f2833]/40 rounded-3xl overflow-hidden shadow-xl">
          {activeTab === 'leads' ? (
            /* Leads Table */
            filteredLeads.length === 0 ? (
              <div className="p-16 text-center text-gray-600 text-xs">
                No pipeline leads matching criteria found.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#1f2833]/30 bg-[#0d0f14]/60 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                      <th className="px-6 py-4">Client Contact</th>
                      <th className="px-6 py-4">Inquiry / Message</th>
                      <th className="px-6 py-4">Received Date</th>
                      <th className="px-6 py-4">Pipeline Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1f2833]/20 text-xs">
                    {filteredLeads.map((lead: any) => (
                      <tr key={lead.id} className="hover:bg-[#151922]/30 transition-colors">
                        <td className="px-6 py-5 space-y-1">
                          <p className="font-bold text-white text-sm">{lead.name}</p>
                          <div className="flex items-center gap-1.5 text-gray-400 font-medium">
                            <Mail className="w-3 h-3 text-gray-500" />
                            <a href={`mailto:${lead.email}`} className="hover:text-blue-400">{lead.email}</a>
                          </div>
                          {lead.phone && (
                            <div className="flex items-center gap-1.5 text-gray-500 font-mono text-[10px]">
                              <Phone className="w-3 h-3 text-gray-600" />
                              <span>{lead.phone}</span>
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-5 max-w-xs md:max-w-md">
                          <div className="flex items-start gap-2 text-gray-300 bg-[#0d0f14]/40 p-3 rounded-2xl border border-[#1f2833]/20">
                            <MessageSquare className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
                            <p className="line-clamp-3 leading-relaxed">{lead.message}</p>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-gray-500 font-mono text-[10px]">
                          {new Date(lead.created_at).toLocaleString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                            hour: 'numeric',
                            minute: '2-digit'
                          })}
                        </td>
                        <td className="px-6 py-5">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider
                            ${lead.status === 'new' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 
                              lead.status === 'contacted' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                              lead.status === 'converted' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                              'bg-gray-500/10 text-gray-400 border border-gray-500/20'}`}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <select
                            value={lead.status}
                            onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                            className="bg-[#151922] border border-[#1f2833]/40 rounded-xl px-2.5 py-1.5 text-[10px] font-bold text-white focus:outline-none focus:border-blue-500 transition-all cursor-pointer"
                          >
                            <option value="new">Mark New</option>
                            <option value="contacted">Mark Contacted</option>
                            <option value="converted">Convert Lead</option>
                            <option value="lost">Mark Lost</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          ) : (
            /* Orders Table */
            filteredOrders.length === 0 ? (
              <div className="p-16 text-center text-gray-600 text-xs">
                No transaction logs matching criteria found.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#1f2833]/30 bg-[#0d0f14]/60 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                      <th className="px-6 py-4">Buyer Entity</th>
                      <th className="px-6 py-4">Product Identifier</th>
                      <th className="px-6 py-4">Reference Key</th>
                      <th className="px-6 py-4">Revenue Settlement</th>
                      <th className="px-6 py-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1f2833]/20 text-xs">
                    {filteredOrders.map((order: any) => (
                      <tr key={order.id} className="hover:bg-[#151922]/30 transition-colors">
                        <td className="px-6 py-5">
                          <p className="font-bold text-white">{order.email}</p>
                          <span className="text-[10px] text-gray-500 font-mono">{new Date(order.created_at).toLocaleString()}</span>
                        </td>
                        <td className="px-6 py-5">
                          <span className="inline-flex px-2 py-0.5 bg-blue-950/40 border border-blue-800/30 text-blue-400 rounded text-[10px] font-mono tracking-wider uppercase">
                            {order.product_id}
                          </span>
                        </td>
                        <td className="px-6 py-5 font-mono text-gray-400 text-[10px] tracking-wider">
                          <span className="flex items-center gap-1">
                            {order.reference}
                            <ExternalLink className="w-3.5 h-3.5 text-gray-600 cursor-pointer hover:text-white" />
                          </span>
                        </td>
                        <td className="px-6 py-5 font-black text-emerald-400 text-sm">
                          Ksh {order.amount.toLocaleString()}
                        </td>
                        <td className="px-6 py-5 text-right">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            <CheckCircle className="w-3 h-3" />
                            Settled
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}
        </div>
      )}

    </div>
  );
}
