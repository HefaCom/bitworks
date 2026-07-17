// app/admin/blog/comments/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  MessageSquare, 
  Check, 
  X, 
  Trash2, 
  AlertTriangle,
  Clock,
  ExternalLink
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';

export default function AdminCommentsList() {
  const router = useRouter();
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'spam'>('all');
  const [actionMessage, setActionMessage] = useState('');

  const fetchComments = () => {
    setLoading(true);
    fetchFromApi<any[]>('/api/comments')
      .then(res => {
        if (res.success && res.data) {
          setComments(res.data);
        }
        setLoading(false);
      })
      .catch(err => {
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
        body: JSON.stringify({ id, status })
      });
      if (data.success) {
        setComments(prev => prev.map(c => c.id === id ? { ...c, status } : c));
        setActionMessage(`Comment status changed to: ${status}`);
        setTimeout(() => setActionMessage(''), 3000);
      }
    } catch (err: any) {
      console.error('Failed to moderate comment:', err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const data = await fetchFromApi(`/api/comments?id=${id}`, {
        method: 'DELETE'
      });
      if (data.success) {
        setComments(prev => prev.filter(c => c.id !== id));
        setActionMessage('Comment permanently deleted.');
        setTimeout(() => setActionMessage(''), 3000);
      }
    } catch (err: any) {
      console.error('Failed to delete comment:', err);
    }
  };

  const filteredComments = comments.filter(c => {
    if (activeTab === 'all') return true;
    return c.status === activeTab;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return (
          <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
            <Check className="w-3 h-3" /> Approved
          </span>
        );
      case 'spam':
        return (
          <span className="flex items-center gap-1 text-[10px] font-bold text-red-500 bg-red-500/10 px-2 py-0.5 rounded-full border border-red-500/20">
            <AlertTriangle className="w-3 h-3" /> Spam
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1 text-[10px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
            <Clock className="w-3 h-3" /> Pending
          </span>
        );
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-admin-text max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-admin-border pb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/admin/blog')}
            className="p-2 border border-admin-border-solid hover:border-admin-accent rounded-xl text-admin-muted hover:text-admin-white transition-all cursor-pointer bg-admin-input"
          >
            <ArrowLeft className="w-4 h-4 text-admin-text" />
          </button>
          <div>
            <h1 className="text-3xl font-extrabold text-admin-white tracking-wide flex items-center gap-2">
              <MessageSquare className="w-8 h-8 text-admin-accent" />
              Comment Moderation Engine
            </h1>
            <p className="text-xs text-admin-muted mt-1">Review, approve, flag, or delete commenter feedback across publications.</p>
          </div>
        </div>

        {actionMessage && (
          <span className="text-xs font-bold text-admin-accent animate-pulse bg-admin-input border border-admin-accent/20 px-4 py-2 rounded-full">
            {actionMessage}
          </span>
        )}
      </div>

      {/* Tabs Menu */}
      <div className="flex bg-admin-input p-1 rounded-xl border border-admin-border max-w-md">
        {(['all', 'pending', 'approved', 'spam'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer text-center
              ${activeTab === tab ? 'bg-admin-accent text-white shadow-md shadow-admin-accent/10' : 'text-admin-muted hover:text-admin-text'}`}
          >
            {tab} ({comments.filter(c => tab === 'all' ? true : c.status === tab).length})
          </button>
        ))}
      </div>

      {/* Main Table / Grid */}
      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-admin-accent/20 border-t-2 border-t-admin-accent animate-spin"></div>
        </div>
      ) : filteredComments.length === 0 ? (
        <div className="bg-admin-panel border border-admin-border rounded-3xl p-16 text-center text-admin-muted text-xs shadow-sm">
          No comments matching filters found.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredComments.map((comment) => (
            <div 
              key={comment.id} 
              className={`bg-admin-panel border rounded-3xl p-6 transition-all duration-300 relative flex flex-col md:flex-row gap-6 justify-between items-start md:items-center
                ${comment.status === 'pending' ? 'border-amber-500/25 bg-amber-500/[0.01]' : 'border-admin-border'}`}
            >
              
              {/* Left Column: Author and Content */}
              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-black text-admin-white">{comment.author_name}</span>
                  <span className="text-[10px] text-admin-muted">({comment.author_email})</span>
                  {getStatusBadge(comment.status)}
                  <span className="text-[10px] text-admin-muted font-mono">
                    {new Date(comment.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                
                <p className="text-xs text-admin-text leading-relaxed bg-admin-input/30 p-3 rounded-xl border border-admin-border/10 font-sans">
                  {comment.content}
                </p>

                <div className="flex items-center gap-1.5 text-[9px] text-admin-muted">
                  <span>Posted on:</span>
                  <a 
                    href={`/blog/${comment.post_slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-admin-accent hover:underline flex items-center gap-1 font-bold"
                  >
                    {comment.post_title} <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>

              {/* Right Column: Moderation Actions */}
              <div className="flex flex-wrap gap-2 shrink-0 self-end md:self-auto">
                {comment.status !== 'approved' && (
                  <button
                    onClick={() => handleModerate(comment.id, 'approved')}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/20 text-[10px] font-bold transition-all cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" /> Approve
                  </button>
                )}
                
                {comment.status !== 'pending' && (
                  <button
                    onClick={() => handleModerate(comment.id, 'pending')}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 border border-amber-500/20 text-[10px] font-bold transition-all cursor-pointer"
                  >
                    <Clock className="w-3.5 h-3.5" /> Hold
                  </button>
                )}

                {comment.status !== 'spam' && (
                  <button
                    onClick={() => handleModerate(comment.id, 'spam')}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 text-[10px] font-bold transition-all cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Spam
                  </button>
                )}

                <button
                  onClick={() => handleDelete(comment.id)}
                  className="flex items-center justify-center p-1.5 rounded-xl bg-admin-input border border-admin-border hover:border-red-500/30 text-admin-muted hover:text-red-500 transition-all cursor-pointer"
                  title="Delete Comment Permanently"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
