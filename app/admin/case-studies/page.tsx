// app/admin/case-studies/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Briefcase, Plus, Edit2, Trash2, Search, ExternalLink, RefreshCw } from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';
import { ADMIN_ROUTES } from '@/lib/admin-routes';
import AdminPageHeader from '../components/AdminPageHeader';

export default function AdminCaseStudiesListPage() {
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
      const res = await fetchFromApi(`/api/case-studies?id=${encodeURIComponent(id)}`, {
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
    const q = search.toLowerCase();
    const matchSearch =
      (cs.title || '').toLowerCase().includes(q) ||
      (cs.client || '').toLowerCase().includes(q) ||
      (cs.category || '').toLowerCase().includes(q);
    const matchStatus = statusFilter === 'all' || (cs.status || 'published') === statusFilter;
    const matchCategory = categoryFilter === 'all' || cs.category === categoryFilter;
    return matchSearch && matchStatus && matchCategory;
  });

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Portfolio & Client Proof"
        title="Case Studies Manager"
        subtitle="Manage shipped software deliverables, client outcomes, tech stacks, and showcase media."
        actions={
          <>
            <button
              type="button"
              onClick={fetchCaseStudies}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-slate-300 text-xs font-semibold text-[#071124] cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <Link
              href={ADMIN_ROUTES.caseStudyNew}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-[#E5A83B]" />
              <span>New Case Study</span>
            </Link>
          </>
        }
      />

      {/* Unified Summary Strip */}
      <div className="rounded-2xl bg-white border border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
        <div className="p-5">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
            Total Studies
          </span>
          <p className="text-2xl font-extrabold text-[#071124] mt-1 font-mono">{caseStudies.length}</p>
        </div>
        <div className="p-5">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
            Published Live
          </span>
          <p className="text-2xl font-extrabold text-emerald-700 mt-1 font-mono">
            {caseStudies.filter((c) => c.status !== 'draft').length}
          </p>
        </div>
        <div className="p-5">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
            Verticals Covered
          </span>
          <p className="text-2xl font-extrabold text-[#0047AB] mt-1 font-mono">{categories.length}</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by project, client, or vertical…"
            className="w-full bg-[#FAFBFD] border border-slate-200 rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB]"
          />
        </div>

        <div className="flex items-center gap-2.5 justify-end">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-[#FAFBFD] border border-slate-200 rounded-xl py-2 px-3 text-xs font-semibold text-slate-700 cursor-pointer"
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
            className="bg-[#FAFBFD] border border-slate-200 rounded-xl py-2 px-3 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            <option value="all">All Visibility</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="h-60 flex flex-col items-center justify-center gap-3">
            <div className="w-7 h-7 rounded-full border-2 border-slate-200 border-t-[#071124] animate-spin" />
            <span className="text-xs font-mono text-slate-500">Loading case studies…</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center space-y-2">
            <Briefcase className="w-9 h-9 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-[#071124]">No case studies match your filters</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAFBFD] border-b border-slate-200/80 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3.5 px-5">Project &amp; Client</th>
                  <th className="py-3.5 px-5">Vertical</th>
                  <th className="py-3.5 px-5">Delivery</th>
                  <th className="py-3.5 px-5">Tech Stack</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((cs: any) => {
                  const techList = Array.isArray(cs.technologies)
                    ? cs.technologies
                    : typeof cs.technologies === 'string'
                    ? (() => {
                        try {
                          return JSON.parse(cs.technologies || '[]');
                        } catch {
                          return [];
                        }
                      })()
                    : [];

                  return (
                    <tr key={cs.id} className="hover:bg-[#FAFBFD] transition-colors">
                      <td className="py-3.5 px-5">
                        <Link
                          href={ADMIN_ROUTES.caseStudyEdit(cs.id)}
                          className="font-bold text-[#071124] hover:text-[#0047AB] text-sm block"
                        >
                          {cs.title}
                        </Link>
                        <div className="text-slate-400 text-[11px] font-mono mt-0.5">
                          {cs.client || 'Enterprise Client'} · /portfolio/{cs.id}
                        </div>
                      </td>
                      <td className="py-3.5 px-5 font-medium text-slate-700">{cs.category}</td>
                      <td className="py-3.5 px-5 text-slate-500 whitespace-nowrap">
                        {cs.duration || '8 Weeks'} · {cs.budget || 'Custom Scope'}
                      </td>
                      <td className="py-3.5 px-5 max-w-xs">
                        <div className="flex flex-wrap gap-1">
                          {techList.slice(0, 3).map((t: string) => (
                            <span key={t} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium">
                              {t}
                            </span>
                          ))}
                          {techList.length > 3 && (
                            <span className="text-[10px] font-mono text-slate-400">+{techList.length - 3}</span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => toggleStatus(cs)}
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border cursor-pointer ${
                            cs.status !== 'draft'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                        >
                          {cs.status || 'published'}
                        </button>
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <Link
                            href={`/portfolio/${cs.id}`}
                            target="_blank"
                            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#071124]"
                            title="View Live Case Study"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            href={ADMIN_ROUTES.caseStudyEdit(cs.id)}
                            className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-500 hover:text-[#0047AB]"
                            title="Edit Case Study"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Link>
                          {deleteConfirmId === cs.id ? (
                            <span className="inline-flex items-center gap-1 pl-1">
                              <button
                                type="button"
                                onClick={() => handleDelete(cs.id)}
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
                              onClick={() => setDeleteConfirmId(cs.id)}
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
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
