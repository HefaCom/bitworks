// app/shop/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { fetchFromApi } from '@/lib/api-client';
import { 
  ShoppingBag, 
  Code, 
  BookOpen, 
  Calendar, 
  ArrowRight,
  Search,
  Sparkles,
  ChevronRight,
  Filter
} from 'lucide-react';

const categoryIcons: Record<string, any> = {
  'Developer Kits': Code,
  'Business Templates': Calendar,
  'E-Books': BookOpen
};

const parseProductImages = (imagesStr: string): string[] => {
  if (!imagesStr) return [];
  try {
    const parsed = JSON.parse(imagesStr);
    if (Array.isArray(parsed)) return parsed.filter(Boolean);
  } catch (e) {}
  return imagesStr.split(',').map(s => s.trim()).filter(Boolean);
};

export default function ShopPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Fallback products if DB is empty/loading fails
  const fallbackProducts = [
    {
      id: 1,
      name: 'M-Pesa API Integration Boilerplate',
      slug: 'mpesa-boilerplate',
      price: 6400,
      description: 'Clean, production-ready Next.js & React Native code to trigger STK Push payments, verify signatures, and receive webhooks.',
      short_description: 'Clean, production-ready Next.js & React Native STK Push billing code.',
      category: 'Developer Kits',
      images: JSON.stringify(['https://images.unsplash.com/photo-1563013544-824ae1d704d3?w=800&auto=format&fit=crop&q=80']),
      status: 'published'
    },
    {
      id: 2,
      name: 'Kenyan SME Growth OS (Notion Template)',
      slug: 'sme-notion-os',
      price: 2500,
      description: 'All-in-one Notion workspace tailored for local businesses, featuring Sales Ledger, KRA Tax Estimator, Invoicing, and Cashflow planner.',
      short_description: 'All-in-one Notion workspace with Cashflow and KRA Tax Ledger.',
      category: 'Business Templates',
      images: JSON.stringify(['https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=800&auto=format&fit=crop&q=80']),
      status: 'published'
    },
    {
      id: 3,
      name: 'Local SEO & Google Business Profile Blueprint',
      slug: 'local-seo-blueprint',
      price: 1200,
      description: 'Step-by-step PDF playbook showing how to optimize your Nairobi/Kenyan local business for Google Map packs and ranking.',
      short_description: 'PDF playbook showing how to optimize Google local search results.',
      category: 'E-Books',
      images: JSON.stringify(['https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&auto=format&fit=crop&q=80']),
      status: 'published'
    }
  ];

  useEffect(() => {
    fetchFromApi<any[]>('/api/products')
      .then(res => {
        if (res.success && res.data && res.data.length > 0) {
          setProducts(res.data);
        } else {
          setProducts(fallbackProducts);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load products from API, using static fallbacks:', err);
        setProducts(fallbackProducts);
        setLoading(false);
      });
  }, []);

  // Filter logic
  const filteredProducts = products
    .filter(p => p.status !== 'draft')
    .filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                            p.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

  const categories = ['All', 'Developer Kits', 'Business Templates', 'E-Books'];

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900 mt-20 relative overflow-hidden">
      
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-400/5 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-indigo-400/5 rounded-full blur-3xl pointer-events-none z-0"></div>

      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 relative z-10">
        
        {/* Header Hero */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-[10px] font-black uppercase tracking-widest text-blue-600 border border-blue-100 shadow-sm animate-pulse">
            <ShoppingBag className="w-3.5 h-3.5" />
            Engineering Resource Hub
          </span>
          <h1 className="text-4xl sm:text-7xl font-black tracking-tight text-slate-900 leading-none">
            High-Value Digital Assets <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 bg-clip-text text-transparent">
              Engineered for Scale
            </span>
          </h1>
          <p className="text-md sm:text-lg text-slate-500 leading-relaxed font-light max-w-2xl mx-auto">
            Skip development cycles. Leverage battle-tested templates, integrations, and playbooks curated by engineering leads to scale business logic and SEO rankings.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-white border border-slate-100 rounded-3xl p-4 sm:p-6 mb-12 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Categories select cards */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-thin">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap
                  ${selectedCategory === cat 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 scale-[0.98]' 
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-800'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar widget */}
          <div className="relative w-full md:max-w-xs shrink-0">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search catalog..."
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-11 pr-4 text-xs text-slate-950 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-all shadow-inner"
            />
          </div>
        </div>

        {/* Store Grid */}
        {loading ? (
          <div className="h-96 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border-2 border-blue-500/20 border-t-2 border-t-blue-600 animate-spin"></div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white border border-slate-100 rounded-3xl p-20 text-center shadow-sm max-w-xl mx-auto space-y-4">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto text-slate-400">
              <Filter className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">No resources found</h3>
            <p className="text-xs text-slate-400">Try adjusting your filters or refining your search parameters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const Icon = categoryIcons[product.category] || Code;
              const productImages = parseProductImages(product.images || product.image_url);
              const coverImage = productImages[0] || 'https://placehold.co/800x600.png?text=No+Image';

              return (
                <div 
                  key={product.id}
                  className="bg-white rounded-[2.5rem] border border-slate-100 hover:border-slate-200/80 overflow-hidden flex flex-col h-[480px] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group relative"
                >
                  {/* Thumbnail Cover Banner */}
                  <div className="h-48 w-full overflow-hidden bg-slate-100 relative relative z-0">
                    <img 
                      src={coverImage} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" 
                    />
                    {/* Category Overlay Tag */}
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-white/90 backdrop-blur text-[8px] font-black uppercase tracking-widest text-blue-600 shadow-sm">
                      <Icon className="w-2.5 h-2.5" />
                      {product.category}
                    </span>
                  </div>

                  {/* Body Info */}
                  <div className="p-8 flex flex-col justify-between flex-1 relative z-10 bg-white">
                    <div className="space-y-3">
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-400 font-medium leading-relaxed italic line-clamp-2">
                        "{product.short_description || product.description}"
                      </p>
                      <p className="text-[11px] text-slate-500 font-light leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    {/* Pricing / CTA Row */}
                    <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Investment</span>
                        <span className="text-2xl font-black text-slate-900 leading-tight">
                          Ksh {product.price.toLocaleString()}
                        </span>
                      </div>
                      
                      <Link
                        href={`/shop/${product.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/10 text-white font-bold text-xs tracking-wider transition-all cursor-pointer hover:translate-x-0.5"
                      >
                        Get Access
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
