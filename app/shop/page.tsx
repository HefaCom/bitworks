// app/shop/page.tsx
'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { CertificationsMarquee } from '../components/ui/CompanyMarquee';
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
  CheckCircle2,
  Download,
  Star,
  Check,
  Package,
  Layers,
  FileCode,
  Lock,
  ExternalLink
} from 'lucide-react';

const categoryIcons: Record<string, any> = {
  'Developer Kits': Code,
  'Business Templates': Calendar,
  'E-Books': BookOpen
};

const categoryTags: Record<string, string[]> = {
  'mpesa-boilerplate': ['Next.js 15', 'M-Pesa STK Push', 'TypeScript', 'Webhooks Decoupling'],
  'sme-notion-os': ['Notion Workspace', 'KRA Tax Ledger', 'Cashflow OS', 'Invoicing'],
  'local-seo-blueprint': ['Google Maps 3-Pack', 'Local Citations', 'Video Verification', 'Schema']
};

const categoryFormats: Record<string, string> = {
  'Developer Kits': 'Full Source Code (ZIP)',
  'Business Templates': 'Notion Workspace Template',
  'E-Books': 'Verified Strategy Guide (PDF)'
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
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  
  // Fallback products if DB is loading
  const fallbackProducts = [
    {
      id: 1,
      name: 'M-Pesa API Integration Boilerplate',
      slug: 'mpesa-boilerplate',
      price: 6400,
      description: 'Clean, production-ready Next.js & React Native code to trigger STK Push payments, verify signatures, and receive webhooks with queue decoupling.',
      short_description: 'Production-ready Next.js 15 & React Native STK Push billing engine with idempotency.',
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
      short_description: 'Complete operating system with Cashflow, Sales Ledger, Invoicing, and KRA Tax Planner.',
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
      short_description: 'Actionable playbook to rank in Google Maps 3-pack in Nairobi & East Africa.',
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

  const categories = useMemo(() => {
    const cats = Array.from(new Set(products.map((p: any) => p.category).filter(Boolean)));
    return ['All', ...cats];
  }, [products]);

  // Filter & sort logic
  const filteredProducts = useMemo(() => {
    return products
      .filter(p => p.status !== 'draft')
      .filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                              p.description.toLowerCase().includes(search.toLowerCase()) ||
                              (p.category && p.category.toLowerCase().includes(search.toLowerCase()));
        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return (b.id || 0) - (a.id || 0);
      });
  }, [products, search, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#E5A83B] selection:text-white">
      <Navigation />

      <main className="pt-20 sm:pt-24">
        {/* ═══════════════════════════════════════
           1. HERO SECTION (Consistent with BitWorks Portfolio & Blog)
           ═══════════════════════════════════════ */}
        <section className="relative pt-8 pb-14 sm:pb-20 bg-white border-b border-slate-100 overflow-hidden">
          {/* Subtle architectural background wave */}
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <svg
              className="w-full h-full text-slate-200"
              viewBox="0 0 1000 600"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M-50 200 C 150 100, 350 300, 600 180 S 900 120, 1100 220"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <path
                d="M-50 260 C 200 150, 450 360, 750 220 S 1000 180, 1150 280"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-6">
              <Link href="/" className="hover:text-[#0047AB] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[#0047AB] font-bold">Engineering Shop &amp; Boilerplates</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column (7 cols): Title & Description */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-[#0047AB] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#E5A83B]" />
                  <span>BitWorks Engineering Digital Products</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-black text-[#0B1B3D] tracking-tight leading-[1.1] uppercase">
                  Production Boilerplates &amp; Digital Assets
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                  Bypass hundreds of custom engineering hours. Deploy battle-tested Next.js 15 boilerplates, automated Safaricom M-Pesa payment gateways, and business operating systems engineered for East Africa.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#catalog-grid"
                    className="inline-flex items-center space-x-2 bg-[#E5A83B] hover:bg-[#D4972A] text-white font-bold px-7 py-3.5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 text-sm uppercase tracking-wider"
                  >
                    <span>BROWSE CATALOG</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <Link
                    href="/contact"
                    className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-6 py-3.5 rounded-lg transition-colors text-sm uppercase tracking-wider"
                  >
                    <span>CUSTOM ENGINEERING SCOPE</span>
                  </Link>
                </div>
              </div>

              {/* Right Column (5 cols): 2x2 Dark Navy Proof Cards with Concentric Textures */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative bg-[#091836] border border-[#162D58] rounded-xl p-5 text-white overflow-hidden shadow-md flex flex-col justify-between min-h-[130px]">
                  <div className="text-3xl font-black text-[#E5A83B] mb-1">
                    100%
                  </div>
                  <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                    Full Source Ownership
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Zero lock-in. Clean code with uncompressed repo files.
                  </p>
                </div>

                <div className="relative bg-[#091836] border border-[#162D58] rounded-xl p-5 text-white overflow-hidden shadow-md flex flex-col justify-between min-h-[130px]">
                  <div className="text-3xl font-black text-[#E5A83B] mb-1">
                    &lt; 5s
                  </div>
                  <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                    Instant Delivery
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Automated email dispatch upon Paystack payment approval.
                  </p>
                </div>

                <div className="relative bg-[#091836] border border-[#162D58] rounded-xl p-5 text-white overflow-hidden shadow-md flex flex-col justify-between min-h-[130px]">
                  <div className="text-3xl font-black text-[#E5A83B] mb-1">
                    M-Pesa
                  </div>
                  <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                    Local Kenyan Rails
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Instant STK Push prompts and Visa/Mastercard support.
                  </p>
                </div>

                <div className="relative bg-[#091836] border border-[#162D58] rounded-xl p-5 text-white overflow-hidden shadow-md flex flex-col justify-between min-h-[130px]">
                  <div className="text-3xl font-black text-[#E5A83B] mb-1">
                    7-Day
                  </div>
                  <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                    Engineer Warranty
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Direct developer setup and integration guidance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           2. FILTER & SEARCH TOOLBAR
           ═══════════════════════════════════════ */}
        <div id="catalog-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 sm:p-5 mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
              {categories.map((cat) => {
                const count = cat === 'All' 
                  ? products.filter(p => p.status !== 'draft').length 
                  : products.filter(p => p.status !== 'draft' && p.category === cat).length;
                const isSelected = selectedCategory === cat;

                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-2
                      ${isSelected 
                        ? 'bg-[#0047AB] text-white shadow-sm' 
                        : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'}`}
                  >
                    <span>{cat}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded ${isSelected ? 'bg-blue-800 text-white' : 'bg-slate-100 text-slate-500'}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search and Sort Inputs */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search templates & tools..."
                  className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0047AB] focus:ring-1 focus:ring-[#0047AB] transition-all"
                />
                {search && (
                  <button 
                    onClick={() => setSearch('')}
                    className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                aria-label="Sort product catalog"
                className="bg-white border border-slate-200 rounded-xl py-2.5 px-3 text-xs text-slate-700 font-semibold focus:outline-none focus:border-[#0047AB] transition-all cursor-pointer shrink-0"
              >
                <option value="featured">Featured Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* ═══════════════════════════════════════
             3. PRODUCT CARDS GRID
             ═══════════════════════════════════════ */}
          {loading ? (
            <div className="h-96 flex flex-col items-center justify-center space-y-4">
              <div className="w-8 h-8 rounded-full border-3 border-slate-200 border-t-3 border-t-[#0047AB] animate-spin"></div>
              <p className="text-xs text-slate-500 font-medium">Loading digital products...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-16 text-center max-w-xl mx-auto space-y-4 mb-16">
              <div className="w-12 h-12 bg-white border border-slate-200 rounded-xl flex items-center justify-center mx-auto text-slate-400">
                <Filter className="w-6 h-6 text-[#0047AB]" />
              </div>
              <h3 className="text-base font-bold text-slate-900">No products found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                No items match your search for "{search}". Try clearing filters or searching for "M-Pesa" or "SEO".
              </p>
              <button
                onClick={() => { setSearch(''); setSelectedCategory('All'); }}
                className="px-4 py-2 rounded-lg bg-[#0047AB] hover:bg-blue-700 text-white text-xs font-bold transition-all cursor-pointer uppercase tracking-wider"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
              {filteredProducts.map((product) => {
                const Icon = categoryIcons[product.category] || Code;
                const productImages = parseProductImages(product.images || product.image_url);
                const coverImage = productImages[0] || 'https://images.unsplash.com/photo-1563013544-824ae1d704d3?w=800&auto=format&fit=crop&q=80';
                const tags = categoryTags[product.slug] || [product.category || 'Software', 'TypeScript'];
                const formatLabel = categoryFormats[product.category] || 'Digital Package';

                return (
                  <div 
                    key={product.id}
                    className="bg-white rounded-2xl border border-slate-200 hover:border-slate-300 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
                  >
                    {/* Thumbnail Stage */}
                    <div>
                      <div className="h-52 w-full overflow-hidden bg-slate-100 relative">
                        <img 
                          src={coverImage} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                        
                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/95 backdrop-blur text-[10px] font-bold uppercase tracking-wider text-[#0047AB] shadow-sm border border-slate-200">
                            <Icon className="w-3 h-3 text-[#0047AB]" />
                            {product.category}
                          </span>

                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-[10px] font-bold uppercase tracking-wider text-emerald-700 border border-emerald-200 shadow-sm">
                            <Check className="w-3 h-3 text-emerald-600" />
                            Verified
                          </span>
                        </div>

                        {/* Format tag */}
                        <div className="absolute bottom-3 left-3">
                          <span className="text-[10px] font-semibold text-slate-700 bg-white/90 backdrop-blur px-2.5 py-1 rounded-md border border-slate-200 shadow-sm">
                            📦 {formatLabel}
                          </span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-6 space-y-3">
                        <h3 className="text-lg font-bold text-[#0B1B3D] group-hover:text-[#0047AB] transition-colors line-clamp-1">
                          {product.name}
                        </h3>
                        
                        <p className="text-xs text-slate-500 font-normal leading-relaxed line-clamp-2">
                          {product.short_description || product.description}
                        </p>

                        {/* Tech Stack Pills */}
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {tags.map((tag: string) => (
                            <span 
                              key={tag} 
                              className="px-2.5 py-0.5 rounded-md bg-slate-100 text-[10px] font-medium text-slate-700 border border-slate-200"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Pricing & CTA Bottom Row */}
                    <div className="p-6 pt-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                          Price
                        </span>
                        <span className="text-2xl font-black text-[#0B1B3D] leading-none">
                          Ksh {Number(product.price).toLocaleString()}
                        </span>
                      </div>

                      <Link
                        href={`/shop/${product.slug}`}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#E5A83B] hover:bg-[#D4972A] text-white font-bold text-xs tracking-wider uppercase transition-all duration-300 shadow-sm hover:shadow group/btn cursor-pointer"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ═══════════════════════════════════════
           4. COMPANY CLIENT MARQUEE & ASSURANCE
           ═══════════════════════════════════════ */}
        <section className="py-16 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 mb-10">
            <span className="text-xs font-bold text-[#0047AB] uppercase tracking-widest">
              Commercial Enterprise Grade
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] tracking-tight uppercase">
              Trusted by Product Founders &amp; Engineering Teams
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
              Our pre-built architectures power mission-critical web applications and financial rails across Kenya and East Africa.
            </p>
          </div>

          <CertificationsMarquee />
        </section>
      </main>

      <Footer />
    </div>
  );
}
