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
    <div className="space-y-8 animate-fade-in text-admin-text">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-admin-white tracking-wide">CRM & Sales Ledger</h1>
          <p className="text-sm text-admin-muted mt-1">Manage pipeline leads and review paystack transactions.</p>
        </div>
        <button
          onClick={fetchCrmData}
          className="self-start md:self-auto flex items-center gap-2 px-4 py-2 border border-admin-border hover:border-admin-border-solid rounded-xl text-xs font-bold text-admin-text bg-admin-panel/40 transition-all cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Synchronize Nodes
        </button>
      </div>

      {/* Tabs Row */}
      <div className="flex border-b border-admin-border gap-6">
        <button
          onClick={() => { setActiveTab('leads'); setSearch(''); }}
          className={`pb-4 text-sm font-bold tracking-wide flex items-center gap-2.5 transition-colors cursor-pointer relative
            ${activeTab === 'leads' ? 'text-admin-white' : 'text-admin-muted hover:text-admin-white'}`}
        >
          <Users className="w-4 h-4" />
          Consultation Leads ({data.leads.length})
          {activeTab === 'leads' && <div className="absolute bottom-0 inset-x-0 h-[2px] bg-admin-accent"></div>}
        </button>
        <button
          onClick={() => { setActiveTab('orders'); setSearch(''); }}
          className={`pb-4 text-sm font-bold tracking-wide flex items-center gap-2.5 transition-colors cursor-pointer relative
            ${activeTab === 'orders' ? 'text-admin-white' : 'text-admin-muted hover:text-admin-white'}`}
        >
          <ShoppingBag className="w-4 h-4" />
          Paystack Storefront Orders ({data.orders.length})
          {activeTab === 'orders' && <div className="absolute bottom-0 inset-x-0 h-[2px] bg-admin-accent"></div>}
        </button>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-4 top-3 w-4 h-4 text-admin-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={activeTab === 'leads' ? "Search client name, email or message..." : "Search buyer email, reference or product..."}
            className="w-full bg-admin-input border border-admin-border rounded-2xl py-2.5 pl-11 pr-4 text-xs text-admin-text placeholder-admin-muted focus:outline-none focus:border-admin-accent transition-all duration-200"
          />
        </div>

        {activeTab === 'leads' && (
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-admin-muted" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-admin-input border border-admin-border rounded-xl px-4 py-2 text-xs text-admin-text focus:outline-none focus:border-admin-accent transition-all cursor-pointer"
            >
              <option value="all" className="bg-admin-panel-solid">All Statuses</option>
              <option value="new" className="bg-admin-panel-solid">New</option>
              <option value="contacted" className="bg-admin-panel-solid">Contacted</option>
              <option value="converted" className="bg-admin-panel-solid">Converted</option>
              <option value="lost" className="bg-admin-panel-solid">Lost</option>
            </select>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-admin-accent/20 border-t-2 border-t-admin-accent animate-spin"></div>
        </div>
      ) : (
        <div className="bg-admin-panel border border-admin-border rounded-3xl overflow-hidden shadow-sm">
          {activeTab === 'leads' ? (
            /* Leads Table */
            filteredLeads.length === 0 ? (
              <div className="p-16 text-center text-admin-muted text-xs">
                No pipeline leads matching criteria found.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-admin-border bg-admin-input/50 text-[10px] font-black text-admin-muted uppercase tracking-widest">
                      <th className="px-6 py-4">Client Contact</th>
                      <th className="px-6 py-4">Inquiry / Message</th>
                      <th className="px-6 py-4">Received Date</th>
                      <th className="px-6 py-4">Pipeline Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-admin-border text-xs">
                    {filteredLeads.map((lead: any) => (
                      <tr key={lead.id} className="hover:bg-admin-input/10 transition-colors">
                        <td className="px-6 py-5 space-y-1">
                          <p className="font-bold text-admin-white text-sm">{lead.name}</p>
                          <div className="flex items-center gap-1.5 text-admin-text font-medium">
                            <Mail className="w-3 h-3 text-admin-muted" />
                            <a href={`mailto:${lead.email}`} className="hover:text-admin-accent">{lead.email}</a>
                          </div>
                          {lead.phone && (
                            <div className="flex items-center gap-1.5 text-admin-muted font-mono text-[10px]">
                              <Phone className="w-3 h-3 text-admin-muted" />
                              <span>{lead.phone}</span>
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-5 max-w-xs md:max-w-md">
                          <div className="flex items-start gap-2 text-admin-text bg-admin-input/30 p-3 rounded-2xl border border-admin-border">
                            <MessageSquare className="w-4 h-4 text-admin-muted flex-shrink-0 mt-0.5" />
                            <p className="line-clamp-3 leading-relaxed">{lead.message}</p>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-admin-muted font-mono text-[10px]">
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
                              'bg-admin-input text-admin-muted border border-admin-border'}`}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <select
                            value={lead.status}
                            onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                            className="bg-admin-input border border-admin-border rounded-xl px-2.5 py-1.5 text-[10px] font-bold text-admin-text focus:outline-none focus:border-admin-accent transition-all cursor-pointer"
                          >
                            <option value="new" className="bg-admin-panel-solid">Mark New</option>
                            <option value="contacted" className="bg-admin-panel-solid">Mark Contacted</option>
                            <option value="converted" className="bg-admin-panel-solid">Convert Lead</option>
                            <option value="lost" className="bg-admin-panel-solid">Mark Lost</option>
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
              <div className="p-16 text-center text-admin-muted text-xs">
                No transaction logs matching criteria found.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-admin-border bg-admin-input/50 text-[10px] font-black text-admin-muted uppercase tracking-widest">
                      <th className="px-6 py-4">Buyer Entity</th>
                      <th className="px-6 py-4">Product Identifier</th>
                      <th className="px-6 py-4">Reference Key</th>
                      <th className="px-6 py-4">Revenue Settlement</th>
                      <th className="px-6 py-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-admin-border text-xs">
                    {filteredOrders.map((order: any) => (
                      <tr key={order.id} className="hover:bg-admin-input/10 transition-colors">
                        <td className="px-6 py-5">
                          <p className="font-bold text-admin-white">{order.email}</p>
                          <span className="text-[10px] text-admin-muted font-mono">{new Date(order.created_at).toLocaleString()}</span>
                        </td>
                        <td className="px-6 py-5">
                          <span className="inline-flex px-2 py-0.5 bg-admin-input border border-admin-border text-admin-accent rounded text-[10px] font-mono tracking-wider uppercase">
                            {order.product_id}
                          </span>
                        </td>
                        <td className="px-6 py-5 font-mono text-admin-text text-[10px] tracking-wider">
                          <span className="flex items-center gap-1">
                            {order.reference}
                            <ExternalLink className="w-3.5 h-3.5 text-admin-muted cursor-pointer hover:text-admin-white" />
                          </span>
                        </td>
                        <td className="px-6 py-5 font-black text-emerald-500 text-sm">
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
