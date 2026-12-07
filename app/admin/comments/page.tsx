'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, X, Trash2, AlertTriangle, Clock, ExternalLink, RefreshCw, MessageSquare } from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';
import { ADMIN_ROUTES } from '@/lib/admin-routes';
import AdminPageHeader from '@/app/admin/components/AdminPageHeader';

export default function AdminCommentsPage() {
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'spam'>('all');
  const [actionMessage, setActionMessage] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const fetchComments = () => {
    setLoading(true);
    fetchFromApi<any[]>('/api/comments')
      .then((res) => {
        if (res.success && res.data) {
          setComments(res.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load comments:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchComments();
  }, []);

  const handleModerate = async (id: number, status: 'approved' | 'pending' | 'spam') => {
    try {
      const data = await fetchFromApi('/api/comments', {
        method: 'PUT',
        body: JSON.stringify({ id, status }),
      });
      if (data.success) {
        setComments((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
        setActionMessage(`Updated status to ${status}`);
        setTimeout(() => setActionMessage(''), 2500);
      }
    } catch (err) {
      console.error('Failed to moderate comment:', err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const data = await fetchFromApi(`/api/comments?id=${id}`, { method: 'DELETE' });
      if (data.success) {
        setComments((prev) => prev.filter((c) => c.id !== id));
        setConfirmDeleteId(null);
        setActionMessage('Comment removed');
        setTimeout(() => setActionMessage(''), 2500);
      }
    } catch (err) {
      console.error('Failed to delete comment:', err);
    }
  };

  const filtered = comments.filter((c) => activeTab === 'all' || c.status === activeTab);

  const statusPill = (status: string) => {
    if (status === 'approved') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <Check className="w-3 h-3" /> Approved
        </span>
      );
    }
    if (status === 'spam') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">
          <AlertTriangle className="w-3 h-3" /> Spam
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
        <Clock className="w-3 h-3" /> Pending
      </span>
    );
  };

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Editorial Moderation"
        title="Reader Comments"
        subtitle="Review, approve, quarantine, or remove discussion replies across published blog articles."
        backHref={ADMIN_ROUTES.blog}
        backLabel="Back to Engineering Blog"
        actions={
          <div className="flex items-center gap-2.5">
            {actionMessage && (
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
                {actionMessage}
              </span>
            )}
            <button
              type="button"
              onClick={fetchComments}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        }
      />

      {/* Filter Tabs */}
      <div className="inline-flex items-center p-1 rounded-2xl bg-white border border-slate-200/80">
        {(['all', 'pending', 'approved', 'spam'] as const).map((tab) => {
          const count = comments.filter((c) => (tab === 'all' ? true : c.status === tab)).length;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold capitalize transition-colors cursor-pointer ${
                activeTab === tab
                  ? 'bg-[#071124] text-white'
                  : 'text-slate-600 hover:text-[#071124]'
              }`}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      {/* Comments Feed */}
      {loading ? (
        <div className="h-56 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-center">
          <div className="w-7 h-7 rounded-full border-2 border-slate-200 border-t-[#071124] animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200/80 p-16 text-center space-y-2">
          <MessageSquare className="w-9 h-9 text-slate-300 mx-auto" />
          <p className="text-sm font-bold text-[#071124]">No comments in this queue</p>
          <p className="text-xs text-slate-500">Approved and incoming article discussions appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((comment) => (
            <div
              key={comment.id}
              className="rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
            >
              <div className="space-y-2.5 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-sm font-bold text-[#071124]">{comment.author_name}</span>
                  <span className="text-xs text-slate-500">{comment.author_email}</span>
                  {statusPill(comment.status)}
                  <span className="text-[11px] font-mono text-slate-400">
                    {new Date(comment.created_at).toLocaleDateString()}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-[#FAFBFD] p-3.5 rounded-xl border border-slate-200/70">
                  {comment.content}
                </p>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  <span>Article:</span>
                  <Link
                    href={`/blog/${comment.post_slug}`}
                    target="_blank"
                    className="font-semibold text-[#0047AB] hover:underline inline-flex items-center gap-1"
                  >
                    <span>{comment.post_title}</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {comment.status !== 'approved' && (
                  <button
                    type="button"
                    onClick={() => handleModerate(comment.id, 'approved')}
                    className="px-3 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" /> Approve
                  </button>
                )}
                {comment.status !== 'pending' && (
                  <button
                    type="button"
                    onClick={() => handleModerate(comment.id, 'pending')}
                    className="px-3 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Clock className="w-3.5 h-3.5" /> Hold
                  </button>
                )}
                {comment.status !== 'spam' && (
                  <button
                    type="button"
                    onClick={() => handleModerate(comment.id, 'spam')}
                    className="px-3 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Spam
                  </button>
                )}

                {confirmDeleteId === comment.id ? (
                  <div className="inline-flex items-center gap-1.5 pl-2">
                    <button
                      type="button"
                      onClick={() => handleDelete(comment.id)}
                      className="px-3 py-1.5 rounded-full bg-rose-600 text-white text-xs font-bold cursor-pointer"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-2.5 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(comment.id)}
                    aria-label="Delete comment"
                    className="p-2 rounded-full border border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-200 cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
