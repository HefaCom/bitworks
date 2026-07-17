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
  Eye, 
  Calendar,
  AlertCircle,
  MessageSquare
} from 'lucide-react';

import { fetchFromApi } from '@/lib/api-client';

export default function AdminBlogList() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

  const fetchPosts = () => {
    setLoading(true);
    fetchFromApi<any[]>('/api/blog')
      .then(res => {
        if (res.success && res.data) {
          setPosts(res.data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load posts:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      const data = await fetchFromApi(`/api/blog?id=${id}`, {
        method: 'DELETE'
      });
      if (data.success) {
        setPosts(prev => prev.filter(p => p.id !== id));
        setDeleteConfirmId(null);
      }
    } catch (err) {
      console.error('Failed to delete post:', err);
    }
  };

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(search.toLowerCase()) ||
    post.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in text-admin-text">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-admin-white tracking-wide">Blog Content Manager</h1>
          <p className="text-sm text-admin-muted mt-1">Publish, schedule, edit, or delete articles and publications.</p>
        </div>
        <div className="flex items-center gap-3 self-start md:self-auto">
          <Link 
            href="/admin/blog/comments"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-admin-border-solid hover:border-admin-accent text-admin-text font-bold text-xs tracking-wide transition-all bg-admin-input cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-admin-accent" />
            Comments Moderator
          </Link>
          <Link 
            href="/admin/blog/new"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-admin-accent hover:opacity-90 text-white font-bold text-xs tracking-wide transition-all shadow-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Compose Publication
          </Link>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-3 w-4 h-4 text-admin-muted" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search articles by title or category..."
          className="w-full bg-admin-input border border-admin-border rounded-2xl py-2.5 pl-11 pr-4 text-xs text-admin-text placeholder-admin-muted focus:outline-none focus:border-admin-accent transition-all duration-200"
        />
      </div>

      {/* Blog Cards Grid */}
      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-admin-accent/20 border-t-2 border-t-admin-accent animate-spin"></div>
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="bg-admin-panel border border-admin-border rounded-3xl p-16 text-center text-admin-muted text-xs shadow-sm">
          No articles created yet. Get started by composing a new post.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <div 
              key={post.id} 
              className="bg-admin-panel border border-admin-border rounded-3xl overflow-hidden flex flex-col h-[420px] relative group hover:border-admin-border-solid transition-all duration-300 shadow-sm"
            >
              {/* Image Preview */}
              <div className="h-44 w-full bg-admin-input relative overflow-hidden">
                <img 
                  src={post.image || 'https://placehold.co/400x250.png'} 
                  alt={post.title}
                  className="object-cover w-full h-full opacity-70 group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Category tag overlay */}
                <span className="absolute top-4 left-4 px-2.5 py-0.5 rounded-md bg-admin-bg/85 border border-admin-border text-[9px] font-black text-admin-accent uppercase tracking-widest">
                  {post.category}
                </span>

                {/* Featured overlay */}
                {post.featured === 1 && (
                  <span className="absolute top-4 right-4 px-2.5 py-0.5 rounded-md bg-admin-accent text-[9px] font-black text-white uppercase tracking-widest shadow-lg">
                    Featured
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[10px] text-admin-muted font-mono">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        {post.views || 0} Views
                      </span>
                    </div>
                    {post.status === 'published' ? (
                      <span className="text-[9px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 uppercase tracking-widest">
                        Published
                      </span>
                    ) : (
                      <span className="text-[9px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20 uppercase tracking-widest">
                        Draft
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-md font-bold text-admin-white leading-snug line-clamp-2 group-hover:text-admin-accent transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-xs text-admin-muted line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                {/* Card Actions Footer */}
                <div className="border-t border-admin-border pt-4 flex items-center justify-between">
                  <span className="text-[10px] text-admin-muted font-bold uppercase tracking-wider">
                    Author: {post.author_name}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <Link 
                      href={`/admin/blog/edit/${post.id}`}
                      className="p-2 bg-admin-input border border-admin-border hover:border-admin-accent hover:text-admin-accent text-admin-muted rounded-xl transition-all cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      onClick={() => setDeleteConfirmId(post.id)}
                      className="p-2 bg-red-950/10 border border-red-500/20 hover:border-red-500/50 hover:text-red-400 text-red-500/60 rounded-xl transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Delete Overlay Confirmation */}
              {deleteConfirmId === post.id && (
                <div className="absolute inset-0 bg-admin-bg/95 backdrop-blur-sm p-6 flex flex-col justify-center items-center text-center space-y-4 z-20 animate-fade-in">
                  <AlertCircle className="w-10 h-10 text-red-500 animate-bounce" />
                  <div>
                    <h4 className="text-sm font-bold text-admin-white">Irreversible Operation</h4>
                    <p className="text-xs text-admin-muted mt-1 max-w-[200px] mx-auto leading-relaxed">
                      Are you sure you want to permanently delete this article?
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setDeleteConfirmId(null)}
                      className="px-4 py-2 border border-admin-border rounded-xl text-xs font-bold text-admin-muted hover:text-white transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded-xl text-xs font-bold text-white transition-all cursor-pointer"
                    >
                      Confirm Delete
                    </button>
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
