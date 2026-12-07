// app/shop/ShopClient.tsx
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Code,
  BookOpen,
  Calendar,
  ArrowRight,
  Search,
  Filter,
  ShieldCheck,
  Zap,
  Layers,
  X,
  CreditCard,
  CheckCircle2,
  Wrench,
} from 'lucide-react';
import StudioPageHero from '../components/studio/StudioPageHero';
import DeviceStageFrame from '../components/studio/DeviceStageFrame';
import { CertificationsMarquee } from '../components/ui/CompanyMarquee';
import { fetchFromApi } from '@/lib/api-client';
import {
  DEFAULT_PRODUCT_COVER,
  resolveProductFormatLabel,
  resolveProductGalleryImages,
} from '@/lib/products-catalog';

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'Developer Kits': Code,
  'Business Templates': Calendar,
  'E-Books': BookOpen,
};

const categoryTags: Record<string, string[]> = {
  'mpesa-boilerplate': ['Next.js 15', 'M-Pesa STK Push', 'TypeScript', 'Webhooks'],
  'sme-notion-os': ['Notion OS', 'KRA Tax Ledger', 'Cashflow', 'Client CRM'],
  'local-seo-blueprint': ['Google 3-Pack', 'Video Script', 'Citations', 'Schema'],
};

interface ShopClientProps {
  initialProducts: any[];
}

export default function ShopClient({ initialProducts }: ShopClientProps) {
  const [products, setProducts] = useState<any[]>(initialProducts);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  useEffect(() => {
    fetchFromApi<any[]>('/api/products')
      .then((res) => {
        if (res.success && Array.isArray(res.data) && res.data.length > 0) {
          setProducts(res.data);
        }
      })
      .catch(() => {});
  }, []);

  const categories = useMemo(() => {
    const cats = Array.from(
      new Set(products.filter((p) => p.status !== 'draft').map((p) => p.category).filter(Boolean))
    );
    return ['All', ...cats];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products
      .filter((p) => p.status !== 'draft')
      .filter((p) => {
        const matchesSearch =
          !q ||
          (p.name || '').toLowerCase().includes(q) ||
          (p.description || '').toLowerCase().includes(q) ||
          (p.short_description || '').toLowerCase().includes(q) ||
          (p.category || '').toLowerCase().includes(q);
        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return Number(a.price || 0) - Number(b.price || 0);
        if (sortBy === 'price-desc') return Number(b.price || 0) - Number(a.price || 0);
        return Number(b.featured || 0) - Number(a.featured || 0) || Number(b.id || 0) - Number(a.id || 0);
      });
  }, [products, search, selectedCategory, sortBy]);

  const heroRightCard = (
    <DeviceStageFrame pathLabel="store.bitworks / instant-fulfillment" badge="M-Pesa & Cards">
      <div className="space-y-5">
        <div className="pb-4 border-b border-white/[0.08] flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#00C896] block">
              Automated Digital Store
            </span>
            <h2 className="text-lg font-extrabold text-white mt-1 tracking-tight">
              Paystack Verified · Instant Access
            </h2>
          </div>
          <CreditCard className="w-5 h-5 text-[#E5A83B] shrink-0" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          {[
            { k: 'Source Ownership', v: '100% Unlocked', tone: 'text-white' },
            { k: 'Dispatch Speed', v: '< 5s Email Link', tone: 'text-[#00C896]' },
            { k: 'Payment Rails', v: 'M-Pesa STK & Card', tone: 'text-[#E5A83B]' },
            { k: 'Support Window', v: '7-Day Warranty', tone: 'text-white' },
          ].map((stat) => (
            <div key={stat.k} className="p-3.5 rounded-xl bg-[#040914] border border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                {stat.k}
              </span>
              <span className={`font-bold mt-1 block ${stat.tone}`}>{stat.v}</span>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs">
          <Link
            href="/offers/mpesa-stk-push-14-days"
            className="text-slate-300 hover:text-white inline-flex items-center gap-1.5 font-medium transition-colors"
          >
            <Wrench className="w-3.5 h-3.5 text-[#E5A83B]" />
            <span>Need done-for-you deployment?</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </DeviceStageFrame>
  );

  return (
    <>
      <StudioPageHero
        variant="obsidian"
        specCode={`STORE // ${products.length} READY ASSETS`}
        breadcrumbs={[{ label: 'Digital Shop' }]}
        eyebrow="Production Boilerplates, SME Templates & Kenyan Playbooks"
        eyebrowIcon={<Zap className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />}
        title="Production Digital Kits &"
        accentWord="Operating Systems"
        subtitle="Bypass weeks of boilerplate setup and manual operations. Instant Paystack & M-Pesa STK checkout with automated email delivery, full source rights, and 7-day engineering support."
        primaryCta={{ label: 'Browse All Assets', href: '#catalog-grid' }}
        secondaryCta={{ label: 'Request Custom Build', href: '/get-a-quote' }}
        rightCard={heroRightCard}
      />

      <main id="catalog-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14 scroll-mt-20">
        {/* Responsive Mobile-First Filter & Search Control Panel */}
        <section aria-label="Catalog filters" className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-sm space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
            {/* Touch-Friendly Scrollable Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 -mx-1 px-1">
              {categories.map((cat) => {
                const count =
                  cat === 'All'
                    ? products.filter((p) => p.status !== 'draft').length
                    : products.filter((p) => p.status !== 'draft' && p.category === cat).length;
                const active = selectedCategory === cat;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-2 shrink-0 ${
                      active
                        ? 'bg-[#071124] text-white border-[#071124]'
                        : 'bg-[#FAFBFD] text-slate-700 border-slate-200 hover:border-[#0047AB]/50 hover:text-[#0047AB]'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] font-mono ${
                        active ? 'text-[#E5A83B]' : 'text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search & Sort (16px font on mobile to avoid iOS Safari auto-zoom) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search M-Pesa, Notion, SEO…"
                  aria-label="Search digital products"
                  className="w-full min-h-[42px] bg-[#FAFBFD] border border-slate-200 rounded-xl pl-10 pr-9 py-2 text-base sm:text-xs text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB]"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    aria-label="Clear product search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-[#071124] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort digital products"
                className="min-h-[42px] bg-[#FAFBFD] border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#071124] focus:bg-white focus:outline-none focus:border-[#0047AB] cursor-pointer shrink-0"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200/90 p-12 sm:p-16 text-center max-w-xl mx-auto space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#050C1B] text-[#E5A83B] flex items-center justify-center mx-auto">
              <Filter className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-extrabold text-[#071124]">No matching products found</h2>
            <p className="text-xs sm:text-sm text-slate-600">
              No assets matched &ldquo;{search}&rdquo;. Clear your search or switch category tabs above.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedCategory('All');
              }}
              className="px-5 py-2.5 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold cursor-pointer"
            >
              Show All Assets
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const Icon = categoryIcons[product.category] || Layers;
              const productImages = resolveProductGalleryImages(product);
              const coverImage = productImages[0] || DEFAULT_PRODUCT_COVER;
              const tags = categoryTags[product.slug] || [product.category || 'Digital Kit', 'Verified'];
              const formatLabel = resolveProductFormatLabel(product.category, product.file_url);

              return (
                <article
                  key={product.slug || product.id}
                  className="rounded-3xl bg-white border border-slate-200/90 hover:border-[#0047AB]/50 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-[0_20px_50px_-20px_rgba(7,17,36,0.18)] transition-all group"
                >
                  <div>
                    <Link href={`/shop/${product.slug}`} className="block relative aspect-[16/10] w-full bg-[#050C1B] overflow-hidden">
                      <img
                        src={coverImage}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#050C1B]/85 backdrop-blur-sm text-[11px] font-mono text-white border border-white/[0.12]">
                          <Icon className="w-3 h-3 text-[#E5A83B]" />
                          <span>{product.category}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#050C1B]/85 backdrop-blur-sm text-[10px] font-mono font-bold text-[#00C896] border border-white/[0.12]">
                          <CheckCircle2 className="w-3 h-3" />
                          Verified
                        </span>
                      </div>
                    </Link>

                    <div className="p-6 space-y-3">
                      <div className="text-[11px] font-mono font-semibold text-[#0047AB]">
                        {formatLabel}
                      </div>

                      <h2 className="text-lg font-extrabold text-[#071124] group-hover:text-[#0047AB] transition-colors tracking-tight leading-snug">
                        <Link href={`/shop/${product.slug}`}>{product.name}</Link>
                      </h2>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {product.short_description || product.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full bg-[#FAFBFD] text-[11px] font-medium text-slate-600 border border-slate-200/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-[#FAFBFD] border-t border-slate-100 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                        One-Time License
                      </span>
                      <span className="text-xl font-extrabold font-mono text-[#071124] tabular-nums">
                        KSh {Number(product.price || 0).toLocaleString()}
                      </span>
                    </div>

                    <Link
                      href={`/shop/${product.slug}`}
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold transition-colors shrink-0"
                    >
                      <span>View &amp; Buy</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Obsidian Custom Implementation & Companion Tools Banner */}
        <section className="rounded-3xl bg-[#050C1B] text-white border border-white/[0.1] p-7 sm:p-10 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#0047AB]/25 blur-[100px]"
          />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#E5A83B]">
                <ShieldCheck className="w-3.5 h-3.5" />
                Need Turnkey Implementation?
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Deploy With Our Nairobi Engineering Team
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                Prefer BitWorks to integrate M-Pesa STK Push, KRA eTIMS invoicing, or custom internal dashboards directly into your production infrastructure? Pair any boilerplate with a fixed-price sprint or test payloads with our free calculators.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <Link
                href="/offers/mpesa-stk-push-14-days"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#050B18] text-xs font-bold"
              >
                <span>14-Day M-Pesa Sprint</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/tools/daraja-error-decoder"
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.14] text-white text-xs font-semibold"
              >
                <span>Daraja Decoder</span>
              </Link>
              <Link
                href="/tools/mpesa-fee-calculator"
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.14] text-white text-xs font-semibold"
              >
                <span>M-Pesa Calculator</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Enterprise Certifications Strip */}
      <section className="py-14 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2 mb-8">
          <span className="text-[11px] font-mono font-semibold text-[#0047AB] uppercase tracking-widest">
            Verified Quality Standard
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124] tracking-tight">
            Trusted Across Kenyan Fintech, Retail &amp; SaaS Builds
          </h2>
        </div>
        <CertificationsMarquee />
      </section>
    </>
  );
}
