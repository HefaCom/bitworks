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
  AlertCircle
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
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-wide">Blog Content Manager</h1>
          <p className="text-sm text-gray-500 mt-1">Publish, schedule, edit, or delete articles and publications.</p>
        </div>
        <Link 
          href="/admin/blog/new"
          className="self-start md:self-auto flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs tracking-wide transition-all shadow-lg shadow-blue-600/10 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Compose Publication
        </Link>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-3 w-4 h-4 text-gray-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search articles by title or category..."
          className="w-full bg-[#0d0f14]/60 border border-[#1f2833]/40 rounded-2xl py-2.5 pl-11 pr-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all duration-200"
        />
      </div>

      {/* Blog Cards Grid */}
      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-blue-500/20 border-t-2 border-t-blue-500 animate-spin"></div>
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="bg-[#0d0f14]/30 border border-[#1f2833]/40 rounded-3xl p-16 text-center text-gray-600 text-xs">
          No articles created yet. Get started by composing a new post.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <div 
              key={post.id} 
              className="bg-[#0d0f14]/60 border border-[#1f2833]/40 rounded-3xl overflow-hidden flex flex-col h-[420px] relative group hover:border-[#1f2833]/80 transition-all duration-300 shadow-lg hover:shadow-blue-500/5"
            >
              {/* Image Preview */}
              <div className="h-44 w-full bg-[#151922] relative overflow-hidden">
                <img 
                  src={post.image || '/api/placeholder/400/250'} 
                  alt={post.title}
                  className="object-cover w-full h-full opacity-70 group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Category tag overlay */}
                <span className="absolute top-4 left-4 px-2.5 py-0.5 rounded-md bg-[#0b0c10]/80 border border-[#1f2833]/50 text-[9px] font-black text-emerald-400 uppercase tracking-widest">
                  {post.category}
                </span>

                {/* Featured overlay */}
                {post.featured === 1 && (
                  <span className="absolute top-4 right-4 px-2.5 py-0.5 rounded-md bg-blue-600/90 text-[9px] font-black text-white uppercase tracking-widest shadow-lg">
                    Featured
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-[10px] text-gray-500 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" />
                      {post.views || 0} Views
                    </span>
                  </div>
                  
                  <h3 className="text-md font-bold text-white leading-snug line-clamp-2 group-hover:text-blue-400 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                {/* Card Actions Footer */}
                <div className="border-t border-[#1f2833]/30 pt-4 flex items-center justify-between">
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                    Author: {post.author_name}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <Link 
                      href={`/admin/blog/edit/${post.id}`}
                      className="p-2 bg-[#151922] border border-[#1f2833]/40 hover:border-blue-500/50 hover:text-blue-400 text-gray-400 rounded-xl transition-all cursor-pointer"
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
                <div className="absolute inset-0 bg-[#07080d]/95 backdrop-blur-sm p-6 flex flex-col justify-center items-center text-center space-y-4 z-20 animate-fade-in">
                  <AlertCircle className="w-10 h-10 text-red-500 animate-bounce" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Irreversible Operation</h4>
                    <p className="text-xs text-gray-500 mt-1 max-w-[200px] mx-auto leading-relaxed">
                      Are you sure you want to permanently delete this article?
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setDeleteConfirmId(null)}
                      className="px-4 py-2 border border-[#1f2833]/50 rounded-xl text-xs font-bold text-gray-400 hover:text-white transition-all cursor-pointer"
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
