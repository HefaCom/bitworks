// app/shop/ShopClient.tsx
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
  Filter,
  ShieldCheck,
  Zap,
  CheckCircle,
  Users,
  Star
} from 'lucide-react';
import { motion } from 'framer-motion';

const MotionLink = motion(Link);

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

// Digital format helper
const getFormatLabel = (url: string) => {
  if (!url) return 'Source Repository';
  const ext = url.split('.').pop()?.toLowerCase();
  if (ext === 'zip') return 'ZIP Package';
  if (ext === 'pdf') return 'PDF E-Book';
  if (ext === 'json') return 'JSON Dump';
  return 'Digital Asset';
};

interface ShopClientProps {
  initialProducts: any[];
}

export default function ShopClient({ initialProducts }: ShopClientProps) {
  const [products, setProducts] = useState<any[]>(initialProducts);
  const [loading, setLoading] = useState(initialProducts.length === 0);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Resource efficiency: show 6 products initially
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    fetchFromApi<any[]>('/api/products')
      .then(res => {
        if (res.success && res.data && res.data.length > 0) {
          setProducts(res.data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load products from API:', err);
        setLoading(false);
      });
  }, []);

  // Filter logic
  const filteredProducts = products
    .filter(p => p.status !== 'draft')
    .filter(p => {
      const matchesSearch = (p.name || '').toLowerCase().includes(search.toLowerCase()) || 
                            (p.description || '').toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

  const categories = ['All', 'Developer Kits', 'Business Templates', 'E-Books'];

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 6);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const staggerContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900 mt-20 relative overflow-hidden">
      <Navigation />

      {/* Decorative Blur Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-400/5 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-indigo-400/5 rounded-full blur-3xl pointer-events-none z-0"></div>

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 relative z-10">
        
        {/* Header Hero Banner */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 text-[10px] font-black uppercase tracking-widest text-blue-600 border border-blue-100 shadow-sm">
            <ShoppingBag className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
            Engineering Resource Hub
          </span>
          <h1 className="text-4xl sm:text-7xl font-black tracking-tight text-slate-900 leading-[1.05]">
            High-Value Digital Assets <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 bg-clip-text text-transparent">
              Engineered for Scale
            </span>
          </h1>
          <p className="text-sm sm:text-md text-slate-500 leading-relaxed font-light max-w-2xl mx-auto">
            Skip development cycles. Leverage battle-tested templates, integrations, and playbooks curated by engineering leads to scale business logic and SEO rankings.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-white/80 backdrop-blur-md border border-slate-100 rounded-3xl p-4 sm:p-5 mb-12 shadow-[0_15px_30px_-15px_rgba(0,0,0,0.02)] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(6); // Reset pagination count on category change
                }}
                className={`px-4 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap border
                  ${selectedCategory === cat 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10 scale-[0.98]' 
                    : 'bg-slate-50 text-slate-400 hover:text-slate-700 border-slate-100'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar widget */}
          <div className="relative w-full md:max-w-xs shrink-0 flex items-center justify-end gap-3">
            <span className="text-[10px] font-bold text-slate-400 hidden xl:inline">
              Showing {Math.min(filteredProducts.length, visibleCount)} of {filteredProducts.length} items
            </span>
            <div className="relative w-full">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(6); // Reset pagination on search change
                }}
                placeholder="Search catalog..."
                className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl py-3 pl-11 pr-4 text-xs text-slate-950 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-all shadow-inner font-semibold"
              />
            </div>
          </div>
        </div>

        {/* Store Grid */}
        {loading ? (
          <div className="h-96 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-4 border-blue-500/20 border-t-4 border-t-blue-600 animate-spin"></div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white border border-slate-100 rounded-[2.5rem] p-20 text-center shadow-sm max-w-xl mx-auto space-y-4">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto text-slate-400">
              <Filter className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">No resources found</h3>
            <p className="text-xs text-slate-400">Try adjusting your filters or refining your search parameters.</p>
          </div>
        ) : (
          <div className="space-y-16">
            <motion.div 
              key={`${selectedCategory}_${search}_${visibleCount}`}
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProducts.slice(0, visibleCount).map((product) => {
                const Icon = categoryIcons[product.category] || Code;
                const productImages = parseProductImages(product.images || product.image_url);
                const coverImage = productImages[0] || 'https://images.unsplash.com/photo-1563013544-824ae1d704d3?w=800&auto=format&fit=crop&q=80';

                return (
                  <MotionLink
                    key={product.id}
                    href={`/shop/${product.slug}`}
                    variants={fadeInUp}
                    className="bg-white rounded-[2.5rem] border border-slate-100 hover:border-slate-200/80 overflow-hidden flex flex-col h-[480px] shadow-sm hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-500 group cursor-pointer relative"
                  >
                    {/* Thumbnail Cover Banner */}
                    <div className="h-56 w-full overflow-hidden bg-slate-100 relative">
                      <img 
                        src={coverImage} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-700 opacity-95 group-hover:opacity-100" 
                      />
                      {/* Category Overlay Tag */}
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/95 backdrop-blur text-[8px] font-black uppercase tracking-widest text-blue-600 shadow-sm border border-slate-100">
                        <Icon className="w-3 h-3 text-blue-500" />
                        {product.category}
                      </span>
                    </div>

                    {/* Body Info */}
                    <div className="p-8 flex flex-col justify-between flex-1 relative bg-white border-t border-slate-50">
                      <div className="space-y-3">
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                          {product.name}
                        </h3>
                        {product.short_description ? (
                          <p className="text-xs text-slate-400 font-semibold leading-relaxed italic line-clamp-2">
                            "{product.short_description}"
                          </p>
                        ) : (
                          <p className="text-xs text-slate-455 font-light leading-relaxed line-clamp-2">
                            {product.description}
                          </p>
                        )}
                      </div>

                      {/* Pricing / CTA Row */}
                      <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block font-mono">Investment</span>
                          <span className="text-2xl font-black text-slate-900 leading-tight">
                            Ksh {product.price.toLocaleString()}
                          </span>
                        </div>
                        
                        <span className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs tracking-widest uppercase transition-all shadow-md shadow-blue-500/10 group-hover:translate-x-1 duration-300">
                          Get Access
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </MotionLink>
                );
              })}
            </motion.div>

            {/* Load More Trigger (Resource Efficiency) */}
            {filteredProducts.length > visibleCount && (
              <div className="text-center py-6">
                <button
                  onClick={handleLoadMore}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white border border-slate-100 rounded-2xl hover:border-slate-200 text-xs font-black uppercase tracking-wider text-slate-700 shadow-sm hover:shadow hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                >
                  Load More Resources
                  <ArrowRight className="w-4 h-4 text-blue-500" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* 📚 Landing Section 1: The Core Tech Advantage */}
        <section className="mt-32 pt-20 border-t border-slate-200 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Curated Engineering Excellence</h2>
            <p className="text-xs sm:text-sm text-slate-450 leading-relaxed font-light">
              Skip weeks of boilerplate configuration. Every asset inside our catalog is engineered to comply with modern telemetry, performance, and UI standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-slate-100 rounded-3xl p-8 space-y-4 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.01]">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-650">
                <Code className="w-6 h-6" />
              </div>
              <h3 className="text-md font-bold text-slate-800">Production-Ready Boilerplates</h3>
              <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                No mock bindings. We ship code complete with D1 migrations, Paystack callback handshakes, and local SQLite backup systems ready for deployment.
              </p>
            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-8 space-y-4 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.01]">
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-md font-bold text-slate-800">Vetted Security Standards</h3>
              <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                Clean imports only. Every codebase has gone through dependency audit protocols to ensure zero security vulnerabilities or telemetry backdoors.
              </p>
            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-8 space-y-4 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.01]">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-650">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-md font-bold text-slate-800">Automated Instant Delivery</h3>
              <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                Immediately after your secure checkout payment callback fires, download links are dispatched straight to your email inbox via automatic webhooks.
              </p>
            </div>
          </div>
        </section>

        {/* 📚 Landing Section 2: Trust / Social Proof */}
        <section className="mt-32 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Trusted by local & regional leads</h2>
            <p className="text-xs sm:text-sm text-slate-450 leading-relaxed font-light">
              See how developers and product teams leverage BitWorks assets to speed up project launch timelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 space-y-6 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex text-amber-400 gap-0.5">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-xs text-slate-500 italic leading-relaxed font-light">
                  "The M-Pesa API Boilerplate saved us nearly two weeks of reading integration docs. The STK Push callback verified correctly in our D1 environment on the first deploy."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-50">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-xs font-bold text-slate-650">EO</div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Emmanuel Odera</h4>
                  <p className="text-[9px] text-slate-400 font-mono">Lead Mobile App Architect</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 space-y-6 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex text-amber-400 gap-0.5">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-xs text-slate-500 italic leading-relaxed font-light">
                  "As a local business lead, setting up sales spreadsheets was tedious. The Kenyan SME Growth Notion workspace had everything prefilled, including estimates for KRA tax returns."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-50">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-xs font-bold text-slate-650">WM</div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Wanjiku Maina</h4>
                  <p className="text-[9px] text-slate-400 font-mono">Co-founder, Spotless Cleaners</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 📚 Landing Section 3: Bespoke Customization Pitch CTA */}
        <section className="mt-32">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-[3rem] p-8 sm:p-16 text-center space-y-6 relative overflow-hidden shadow-xl border border-slate-800">
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
            <Sparkles className="w-8 h-8 text-amber-400 mx-auto animate-pulse" />
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight max-w-2xl mx-auto">
              Need custom integrations or bespoke product builds?
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light max-w-xl mx-auto">
              Our engineering leads are available to deploy custom e-commerce setups, local SEO sweeps, billing integrations, or Notion dashboards tailored for your specific company operations.
            </p>
            <div className="pt-4">
              <Link 
                href="/contact" 
                className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-slate-50 text-slate-950 text-xs font-black uppercase tracking-wider rounded-2xl shadow-lg transition-all hover:scale-[1.02] cursor-pointer"
              >
                Hire BitWorks Engineers
                <ArrowRight className="w-4 h-4 text-blue-500" />
              </Link>
            </div>
          </div>
        </section>

      </main>
      
      <Footer />
    </div>
  );
}
