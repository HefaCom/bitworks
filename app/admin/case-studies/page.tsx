// app/admin/case-studies/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { 
  Briefcase, 
  Plus, 
  Edit2, 
  Trash2, 
  Search, 
  ExternalLink,
  RefreshCw
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';

export default function AdminCaseStudiesList() {
  const [caseStudies, setCaseStudies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const fetchCaseStudies = () => {
    setLoading(true);
    fetchFromApi<any[]>('/api/case-studies')
      .then((res) => {
        if (res.success && res.data) {
          setCaseStudies(res.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load case studies:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCaseStudies();
  }, []);

  const toggleStatus = async (item: any) => {
    const nextStatus = item.status === 'draft' ? 'published' : 'draft';
    try {
      setCaseStudies((prev) => prev.map((cs) => (cs.id === item.id ? { ...cs, status: nextStatus } : cs)));
      await fetchFromApi('/api/case-studies', {
        method: 'PUT',
        body: JSON.stringify({ id: item.id, status: nextStatus }),
      });
    } catch (err) {
      console.error('Failed to update status:', err);
      fetchCaseStudies();
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetchFromApi(`/api/case-studies?id=${id}`, {
        method: 'DELETE',
      });
      if (res.success) {
        setCaseStudies((prev) => prev.filter((cs) => cs.id !== id));
        setDeleteConfirmId(null);
      }
    } catch (err) {
      console.error('Failed to delete case study:', err);
    }
  };

  const categories = Array.from(new Set(caseStudies.map((cs) => cs.category).filter(Boolean)));

  const filtered = caseStudies.filter((cs) => {
    const matchSearch =
      (cs.title || '').toLowerCase().includes(search.toLowerCase()) ||
      (cs.client || '').toLowerCase().includes(search.toLowerCase()) ||
      (cs.category || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || (cs.status || 'published') === statusFilter;
    const matchCategory = categoryFilter === 'all' || cs.category === categoryFilter;
    return matchSearch && matchStatus && matchCategory;
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] tracking-tight">Case Studies & Work</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage delivered enterprise architectures, client portfolios, and live proof points.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchCaseStudies}
            className="flex items-center gap-2 px-3.5 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg text-xs font-bold text-slate-700 bg-white transition-colors cursor-pointer shadow-xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <Link
            href="/admin/case-studies/new"
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#0047AB] hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors shrink-0 shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            New Case Study
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Total Case Studies</span>
          <p className="text-xl font-black text-[#0B1B3D] mt-1">{caseStudies.length}</p>
        </div>
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Live Published</span>
          <p className="text-xl font-black text-emerald-700 mt-1">
            {caseStudies.filter((c) => c.status !== 'draft').length}
          </p>
        </div>
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Industry Verticals</span>
          <p className="text-xl font-black text-[#0047AB] mt-1">{categories.length}</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, client, or category..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0047AB] focus:bg-white transition-all"
          />
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-end">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-white border border-slate-200 rounded-lg py-2 px-3 text-xs text-slate-700 font-medium focus:outline-none focus:border-[#0047AB] cursor-pointer"
          >
            <option value="all">All Verticals</option>
            {categories.map((cat: string) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="bg-white border border-slate-200 rounded-lg py-2 px-3 text-xs text-slate-700 font-medium focus:outline-none focus:border-[#0047AB] cursor-pointer"
          >
            <option value="all">All Visibility</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
          </select>
        </div>
      </div>

      {/* Case Studies Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center space-y-3">
            <div className="w-8 h-8 rounded-full border-3 border-slate-200 border-t-3 border-t-[#0047AB] animate-spin" />
            <p className="text-xs text-slate-500 font-medium">Loading case studies...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center text-slate-500 text-xs">
            <Briefcase className="w-10 h-10 mx-auto mb-3 opacity-30 text-slate-400" />
            <p className="text-sm font-medium text-slate-700">No case studies found matching your filters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Project & Client</th>
                  <th className="py-3 px-4">Vertical</th>
                  <th className="py-3 px-4">Duration & Budget</th>
                  <th className="py-3 px-4">Tech Stack</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((cs: any) => {
                  const techList = Array.isArray(cs.technologies)
                    ? cs.technologies
                    : typeof cs.technologies === 'string'
                    ? JSON.parse(cs.technologies || '[]')
                    : [];

                  return (
                    <tr key={cs.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900 text-sm">{cs.title}</div>
                        <div className="text-slate-500 text-xs mt-0.5">{cs.client || 'Enterprise Client'}</div>
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-700">
                        {cs.category}
                      </td>
                      <td className="py-3 px-4 text-slate-500">
                        {cs.duration || '8 Weeks'} • {cs.budget || 'Custom Scope'}
                      </td>
                      <td className="py-3 px-4 max-w-xs">
                        <div className="flex flex-wrap gap-1">
                          {techList.slice(0, 3).map((t: string) => (
                            <span key={t} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-medium">
                              {t}
                            </span>
                          ))}
                          {techList.length > 3 && (
                            <span className="text-[10px] text-slate-400 font-medium">
                              +{techList.length - 3}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <button
                          onClick={() => toggleStatus(cs)}
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border cursor-pointer
                            ${cs.status !== 'draft' 
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' 
                              : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'}`}
                        >
                          {cs.status || 'published'}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/portfolio/${cs.id}`}
                            target="_blank"
                            className="p-1.5 rounded-md hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                            title="View on Live Site"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            href={`/admin/case-studies/edit/${cs.id}`}
                            className="p-1.5 rounded-md hover:bg-blue-50 text-slate-500 hover:text-[#0047AB] transition-colors"
                            title="Edit Case Study"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            onClick={() => handleDelete(cs.id)}
                            className="p-1.5 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                            title="Delete Case Study"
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
        )}
      </div>
    </div>
  );
}
