// app/admin/blog/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Plus,
  Edit2,
  Trash2,
  Search,
  MessageSquare,
  ExternalLink,
  RefreshCw,
  Image as ImageIcon,
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';
import { ADMIN_ROUTES } from '@/lib/admin-routes';
import AdminPageHeader from '../components/AdminPageHeader';

export default function AdminBlogListPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

  const fetchPosts = () => {
    setLoading(true);
    fetchFromApi<any[]>('/api/blog')
      .then((res) => {
        if (res.success && res.data) {
          setPosts(res.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load posts:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      const data = await fetchFromApi(`/api/blog?id=${id}`, { method: 'DELETE' });
      if (data.success) {
        setPosts((prev) => prev.filter((p) => p.id !== id));
        setDeleteConfirmId(null);
      }
    } catch (err) {
      console.error('Failed to delete post:', err);
    }
  };

  const toggleStatus = async (post: any) => {
    const nextStatus = post.status === 'draft' ? 'published' : 'draft';
    try {
      setPosts((prev) => prev.map((p) => (p.id === post.id ? { ...p, status: nextStatus } : p)));
      await fetchFromApi('/api/blog', {
        method: 'PUT',
        body: JSON.stringify({ ...post, status: nextStatus }),
      });
    } catch (e) {
      console.error('Failed to update status:', e);
      fetchPosts();
    }
  };

  const searchMatches = posts.filter(
    (post) =>
      (post.title || '').toLowerCase().includes(search.toLowerCase()) ||
      (post.category || '').toLowerCase().includes(search.toLowerCase())
  );

  const filteredPosts = searchMatches.filter((post) => {
    if (statusFilter === 'published') return post.status !== 'draft';
    if (statusFilter === 'draft') return post.status === 'draft';
    return true;
  });

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Editorial Studio"
        title="Engineering Articles"
        subtitle="Author, optimize, and publish technical articles with integrated SERP preview and one-click App Gallery cover selection."
        actions={
          <>
            <Link
              href={ADMIN_ROUTES.media}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-[#0047AB]/50 text-xs font-semibold text-[#071124] transition-colors"
            >
              <ImageIcon className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />
              <span>App Gallery</span>
            </Link>
            <Link
              href={ADMIN_ROUTES.comments}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-[#0047AB]/50 text-xs font-semibold text-[#071124] transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />
              <span>Comments</span>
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

      {/* Filter & Search Toolbar */}
      <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="inline-flex items-center p-1 rounded-xl bg-[#FAFBFD] border border-slate-200/80 self-start">
          {[
            { id: 'all' as const, label: 'All', count: searchMatches.length },
            { id: 'published' as const, label: 'Published', count: searchMatches.filter((p) => p.status !== 'draft').length },
            { id: 'draft' as const, label: 'Drafts', count: searchMatches.filter((p) => p.status === 'draft').length },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-[#071124] text-white'
                  : 'text-slate-600 hover:text-[#071124]'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5 flex-1 sm:max-w-md justify-end">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title or category…"
              className="w-full bg-[#FAFBFD] border border-slate-200 rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB]"
            />
          </div>
          <button
            type="button"
            onClick={fetchPosts}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-[#FAFBFD] text-xs font-semibold text-slate-600 cursor-pointer shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* Articles Table */}
      <div className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="h-60 flex flex-col items-center justify-center gap-3">
            <div className="w-7 h-7 rounded-full border-2 border-slate-200 border-t-[#071124] animate-spin" />
            <span className="text-xs font-mono text-slate-500">Loading publications…</span>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="p-16 text-center space-y-3">
            <BookOpen className="w-9 h-9 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-[#071124]">No articles match your filter</p>
            <Link
              href={ADMIN_ROUTES.blogNew}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#071124] text-white text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5 text-[#E5A83B]" />
              <span>Compose New Article</span>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAFBFD] border-b border-slate-200/80 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3.5 px-5">Article &amp; Cover</th>
                  <th className="py-3.5 px-5">Pillar</th>
                  <th className="py-3.5 px-5">Author</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-[#FAFBFD] transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3.5">
                        <div className="w-14 h-10 rounded-lg bg-[#050C1B] border border-slate-200/80 overflow-hidden shrink-0">
                          {post.image ? (
                            <img
                              src={post.image}
                              alt={post.featured_image_alt || post.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-500">
                              <ImageIcon className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <Link
                            href={ADMIN_ROUTES.blogEdit(post.id)}
                            className="font-bold text-[#071124] hover:text-[#0047AB] text-sm block truncate max-w-md transition-colors"
                          >
                            {post.title}
                          </Link>
                          <div className="text-slate-400 text-[11px] font-mono mt-0.5 truncate max-w-md">
                            /blog/{post.slug}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-5 font-medium text-slate-700 whitespace-nowrap">
                      {post.category}
                    </td>
                    <td className="py-3.5 px-5 text-slate-500 whitespace-nowrap">
                      {post.author_name || post.author || 'Hezron Okoko'}
                    </td>
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => toggleStatus(post)}
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border cursor-pointer ${
                          post.status !== 'draft'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                            : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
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
                          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#071124] transition-colors"
                          title="View Live Article"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href={ADMIN_ROUTES.blogEdit(post.id)}
                          className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-500 hover:text-[#0047AB] transition-colors"
                          title="Edit Article"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </Link>
                        {deleteConfirmId === post.id ? (
                          <span className="inline-flex items-center gap-1 pl-1">
                            <button
                              type="button"
                              onClick={() => handleDelete(post.id)}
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
                            onClick={() => setDeleteConfirmId(post.id)}
                            className="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                            title="Delete Article"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
