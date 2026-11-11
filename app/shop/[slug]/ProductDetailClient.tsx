// app/shop/[slug]/ProductDetailClient.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { motion, MotionConfig } from 'framer-motion';
import {
  ShoppingBag,
  Code,
  BookOpen,
  CheckCircle2,
  CreditCard,
  Cpu,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Layers,
  HelpCircle,
  Package,
  ShieldCheck,
  Zap,
  Lock,
  Terminal,
  FileCode,
  Mail,
  ZoomIn,
  X,
  Images,
} from 'lucide-react';
import {
  DEFAULT_PRODUCT_COVER,
  getGeneralProductFaqs,
  parseDeliverablesList,
  parseProductImages,
  resolveProductAnatomy,
  resolveProductFormatLabel,
  resolveProductHighlights,
  resolveProductSpecificFaqs,
} from '@/lib/products-catalog';

interface ProductDetailClientProps {
  product: any;
  initialRelatedProducts?: any[];
}

function getCategoryIcon(category?: string) {
  if (category === 'Developer Kits') return Code;
  if (category === 'E-Books') return BookOpen;
  return Layers;
}

function getSupportCopy(category?: string) {
  if (category === 'E-Books') {
    return {
      title: 'Verified Implementation Support',
      body: 'Need assistance applying our Google Business Profile verification or JSON-LD schema checklists? Reach us at hello@bitworkske.com.',
    };
  }
  if (category === 'Business Templates') {
    return {
      title: 'Workspace Onboarding Support',
      body: 'Need help customizing your KRA tax rates, ledgers, or team permissions in Notion? Email hello@bitworkske.com for quick onboarding help.',
    };
  }
  return {
    title: 'BitWorks Engineering Guarantee',
    body: 'Includes a 7-day setup support window for environment configuration and Safaricom M-Pesa API integration at hello@bitworkske.com.',
  };
}

export default function ProductDetailClient({
  product,
  initialRelatedProducts = [],
}: ProductDetailClientProps) {
  const [backUrl, setBackUrl] = useState('/shop');
  const parsedImages = parseProductImages(product?.images || product?.image_url);
  const galleryImages = parsedImages.length > 0 ? parsedImages : [DEFAULT_PRODUCT_COVER];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [email, setEmail] = useState('');
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState<string | null>(() =>
    resolveProductSpecificFaqs(product || {}).length > 0 ? 'specific-0' : 'general-0'
  );
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    setActiveImageIndex(0);
    setLightboxOpen(false);
    setOpenFaq(resolveProductSpecificFaqs(product || {}).length > 0 ? 'specific-0' : 'general-0');
  }, [product?.slug]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      if (galleryImages.length > 1) {
        if (event.key === 'ArrowRight') {
          setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
        } else if (event.key === 'ArrowLeft') {
          setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, galleryImages.length]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const referrer = document.referrer;
    if (referrer) {
      try {
        const refUrl = new URL(referrer);
        if (
          refUrl.origin === window.location.origin &&
          refUrl.pathname !== window.location.pathname &&
          refUrl.pathname.startsWith('/shop')
        ) {
          const pathWithQuery = refUrl.pathname + refUrl.search;
          sessionStorage.setItem('shop_product_referrer', pathWithQuery);
          setBackUrl(pathWithQuery);
          return;
        }
      } catch {
        // Ignore malformed referrer URLs
      }
    }
    const saved = sessionStorage.getItem('shop_product_referrer');
    if (saved) setBackUrl(saved);
  }, []);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 pt-32 pb-24 space-y-4 max-w-md mx-auto">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center">
          <ShoppingBag className="w-7 h-7 text-[#0047AB]" />
        </div>
        <h1 className="text-2xl font-black text-[#081836] tracking-tight">Product Not Found</h1>
        <p className="text-xs text-slate-500 leading-relaxed">
          The requested digital asset does not exist or has been archived from the public catalog.
        </p>
        <Link
          href={backUrl}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0047AB] hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Catalog</span>
        </Link>
      </div>
    );
  }

  const safeIndex = Math.min(activeImageIndex, Math.max(galleryImages.length - 1, 0));
  const activeImage = galleryImages[safeIndex] || DEFAULT_PRODUCT_COVER;
  const hasMultipleImages = galleryImages.length > 1;

  const showPrevImage = () =>
    setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  const showNextImage = () =>
    setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !hasMultipleImages) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) showNextImage();
      else showPrevImage();
    }
    touchStartX.current = null;
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return;

    setCheckoutLoading(true);
    setError('');

    try {
      const response = await fetch('/api/paystack/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: trimmedEmail,
          amountKsh: product.price,
          productId: product.slug,
          originHint: typeof window !== 'undefined' ? window.location.origin : undefined,
        }),
      });

      const res = await response.json();
      if (!response.ok || !res.success || !res.authorizationUrl) {
        setError(res.error || 'Payment initialization failed.');
        setCheckoutLoading(false);
        return;
      }

      window.location.href = res.authorizationUrl;
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Payment initialization failed. Please try again.');
      setCheckoutLoading(false);
    }
  };

  const CategoryIcon = getCategoryIcon(product.category);
  const formatLabel = resolveProductFormatLabel(product.category, product.file_url);
  const deliverables = parseDeliverablesList(
    product.deliverables || product.features,
    product.category
  );
  const anatomy = resolveProductAnatomy(product);
  const productFaqs = resolveProductSpecificFaqs(product);
  const generalFaqs = getGeneralProductFaqs(product.category);
  const faqGroups = [
    ...(productFaqs.length > 0
      ? [
          {
            id: 'specific',
            badge: 'Product-Specific SEO Q&A',
            title: `${product.name} — Specific Questions`,
            items: productFaqs,
          },
        ]
      : []),
    {
      id: 'general',
      badge: 'Platform & Storefront Policy',
      title: 'General Delivery, Licensing & Billing FAQs',
      items: generalFaqs,
    },
  ];
  const highlights = resolveProductHighlights(product.category);
  const supportCopy = getSupportCopy(product.category);
  const formattedPrice = Number(product.price || 0).toLocaleString();

  const relatedGridClass =
    initialRelatedProducts.length === 1
      ? 'grid-cols-1 max-w-md'
      : initialRelatedProducts.length === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#E5A83B]/25 selection:text-[#081836]">
        {/* ═══════════════════════════════════════
           1. MIDNIGHT STUDIO PRODUCT HERO HEADER
           ═══════════════════════════════════════ */}
        <section className="relative pt-24 sm:pt-28 pb-8 sm:pb-12 bg-[#07162C] text-white overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#0047AB]/25 blur-[120px]"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Compact Responsive Breadcrumb Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-6 pb-3.5 border-b border-white/10">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center space-x-1.5 sm:space-x-2 text-[11px] font-semibold text-slate-300 uppercase tracking-wider min-w-0"
              >
                <Link href="/" className="hover:text-[#E5A83B] transition-colors shrink-0">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <Link href={backUrl} className="hover:text-[#E5A83B] transition-colors shrink-0">
                  Shop
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="text-[#E5A83B] font-bold truncate max-w-[160px] sm:max-w-md">
                  {product.name}
                </span>
              </nav>

              <Link
                href={backUrl}
                className="inline-flex items-center text-xs font-bold text-slate-300 hover:text-white transition-colors group shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5 mr-1 group-hover:-translate-x-1 transition-transform" />
                <span>All Products</span>
              </Link>
            </div>

            {/* Hero Split: Product Identity & 4 Tailored Spec Highlights */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="lg:col-span-7 space-y-4 sm:space-y-5"
              >
                <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-[11px] font-mono font-bold text-[#E5A83B] uppercase tracking-wider">
                  <CategoryIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{product.category || 'Digital Asset'}</span>
                  <span className="text-white/30">•</span>
                  <span className="text-emerald-300">{formatLabel}</span>
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-black text-white tracking-tight leading-[1.12]">
                  {product.name}
                </h1>

                <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  {product.short_description || product.description}
                </p>

                {/* Responsive CTA Actions (Full-width stacked cleanly on mobile, inline on sm+) */}
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <a
                    href="#checkout-section"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#E5A83B] hover:bg-[#D4972A] text-[#081836] font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-[#E5A83B]/20 transition-all hover:scale-[1.02]"
                  >
                    <CreditCard className="w-4 h-4 shrink-0" />
                    <span>Buy Instant Access • KSh {formattedPrice}</span>
                  </a>

                  <a
                    href="#deliverables"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/15 font-bold text-xs sm:text-sm uppercase tracking-wider transition-all"
                  >
                    <span>What&apos;s Included</span>
                    <ArrowRight className="w-4 h-4 text-[#E5A83B]" />
                  </a>
                </div>
              </motion.div>

              {/* Right 5 Cols: 2x2 Category-Tailored Glass Cards */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-3.5">
                {highlights.map((tile) => (
                  <div
                    key={tile.label}
                    className="rounded-2xl bg-white/[0.05] border border-white/10 p-3.5 sm:p-5 flex flex-col justify-between min-h-[115px] sm:min-h-[125px]"
                  >
                    <div className="text-xl sm:text-3xl font-black text-[#E5A83B] tracking-tight">
                      {tile.value}
                    </div>
                    <div>
                      <div className="text-[10px] sm:text-[11px] font-bold text-white uppercase tracking-wider">
                        {tile.label}
                      </div>
                      <p className="text-[11px] text-slate-300 mt-1 leading-snug">
                        {tile.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           2. MAIN COMMERCE & TECHNICAL SPECIFICATION WORKSPACE
           Grid reordering:
           - Mobile (<lg): Gallery (order-1) -> Checkout Sidebar (order-2) -> Detailed Specs & FAQs (order-3)
           - Desktop (lg+): Gallery (cols 1-8, row 1) + Specs (cols 1-8, row 2) | Sticky Checkout Sidebar (cols 9-12, rows 1-2)
           ═══════════════════════════════════════ */}
        <main className="bg-gradient-to-b from-[#F8FAFC] to-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-6 sm:gap-8 lg:gap-10 items-start">
              {/* SLOT 1: Multi-Image Interactive Gallery Stage */}
              <div className="lg:col-span-8 lg:col-start-1 lg:row-start-1 order-1 min-w-0">
                <div className="bg-white rounded-3xl border border-slate-200 p-3 sm:p-4 shadow-sm space-y-3">
                  {/* Unobstructed Preview Image Stage (Touch Swipe + Lightbox + Carousel Controls) */}
                  <div
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    className="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-900 relative border border-slate-200/80 group"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Open full screen preview"
                      className="block w-full h-full cursor-zoom-in focus:outline-none"
                    >
                      <img
                        src={activeImage}
                        alt={`${product.name} preview ${safeIndex + 1} of ${galleryImages.length}`}
                        loading="eager"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                      />
                    </button>

                    {/* Subtle Zoom Button (Top Right, non-obstructive) */}
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Zoom image"
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#07162C]/80 hover:bg-[#07162C] text-white border border-white/20 flex items-center justify-center backdrop-blur-md shadow-md transition-colors cursor-pointer"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>

                    {/* Prev / Next Carousel Buttons (Shown cleanly when product has 2–6 images) */}
                    {hasMultipleImages && (
                      <>
                        <button
                          type="button"
                          onClick={showPrevImage}
                          aria-label="Previous product image"
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#07162C]/80 hover:bg-[#07162C] text-white border border-white/20 flex items-center justify-center backdrop-blur-md shadow-md transition-all cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={showNextImage}
                          aria-label="Next product image"
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#07162C]/80 hover:bg-[#07162C] text-white border border-white/20 flex items-center justify-center backdrop-blur-md shadow-md transition-all cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Clean Metadata Bar BELOW Image (never covers screenshot typography!) */}
                  <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#081836] bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg">
                        <CategoryIcon className="w-3.5 h-3.5 text-[#0047AB]" />
                        {formatLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                        <CheckCircle2 className="w-3 h-3" />
                        Commercial License Included
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-slate-500">
                      <Images className="w-3.5 h-3.5 text-[#0047AB]" />
                      <span>
                        {safeIndex + 1} / {galleryImages.length} Preview
                        {galleryImages.length === 1 ? '' : 's'}
                      </span>
                    </span>
                  </div>

                  {/* Responsive Multi-Image Thumbnail Strip */}
                  {hasMultipleImages && (
                    <div
                      className="grid grid-cols-4 sm:grid-cols-6 gap-2.5 pt-1"
                      role="tablist"
                      aria-label="Product gallery thumbnails"
                    >
                      {galleryImages.map((imgUrl, idx) => {
                        const isSelected = safeIndex === idx;
                        return (
                          <button
                            key={imgUrl + idx}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => setActiveImageIndex(idx)}
                            aria-label={`View image ${idx + 1} of ${galleryImages.length}`}
                            className={`aspect-video w-full rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                              isSelected
                                ? 'border-[#0047AB] ring-2 ring-blue-500/20'
                                : 'border-slate-200 opacity-75 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={imgUrl}
                              alt={`${product.name} thumbnail ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* SLOT 2: Checkout Card & Support Sidebar
                  - On mobile (<lg): Appears immediately below Product Gallery (order-2)
                  - On desktop (lg+): Sticks seamlessly beside Gallery + Specifications */}
              <aside
                id="checkout-section"
                className="lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-24 order-2 space-y-5 scroll-mt-24 min-w-0"
              >
                <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-lg space-y-5 relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#0047AB] via-[#00C896] to-[#E5A83B]" />

                  <div className="space-y-1 pt-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                      One-Time Investment
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-black text-[#081836] tracking-tight">
                        KSh {formattedPrice}
                      </span>
                      <span className="text-xs font-mono font-semibold text-slate-400">KES</span>
                    </div>
                    <div className="pt-2 flex flex-wrap items-center gap-2">
                      <span className="inline-block px-2.5 py-1 bg-blue-50 border border-blue-200 text-[#0047AB] text-[10px] font-bold uppercase tracking-wider rounded-md">
                        Instant Download
                      </span>
                      <span className="inline-block px-2.5 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold uppercase tracking-wider rounded-md">
                        Commercial License
                      </span>
                    </div>
                  </div>

                  <div className="h-px bg-slate-100" />

                  <dl className="space-y-2.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-slate-500 shrink-0">Format</dt>
                      <dd className="font-bold text-[#081836] bg-slate-100 px-2.5 py-0.5 rounded-md text-[11px] text-right">
                        {formatLabel}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-slate-500 shrink-0">Delivery</dt>
                      <dd className="font-bold text-emerald-700 flex items-center gap-1.5 text-[11px]">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                        Automated Email Dispatch
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-slate-500 shrink-0">Usage Rights</dt>
                      <dd className="font-bold text-[#081836] text-[11px]">Unlimited Projects</dd>
                    </div>
                  </dl>

                  {error && (
                    <div
                      role="alert"
                      className="text-xs text-red-700 bg-red-50 border border-red-200 p-3 rounded-xl font-medium leading-relaxed"
                    >
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-email"
                        className="text-[11px] font-bold text-[#081836] uppercase tracking-wider block"
                      >
                        Delivery Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="checkout-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.co.ke"
                          required
                          className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-3.5 py-3 text-sm text-[#081836] placeholder-slate-400 focus:outline-none focus:border-[#0047AB] focus:ring-2 focus:ring-[#0047AB]/20 transition-all"
                        />
                      </div>
                      <span className="text-[10px] text-slate-500 block leading-normal">
                        Receipt and instant download link are dispatched here immediately after payment.
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={checkoutLoading}
                      className="w-full py-3.5 bg-[#E5A83B] hover:bg-[#D4972A] text-[#081836] font-extrabold text-xs sm:text-sm tracking-wider uppercase rounded-xl shadow-md shadow-[#E5A83B]/20 transition-all hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {checkoutLoading ? (
                        <>
                          <span className="w-4 h-4 rounded-full border-2 border-[#081836]/25 border-t-[#081836] animate-spin" />
                          <span>Connecting Paystack...</span>
                        </>
                      ) : (
                        <>
                          <CreditCard className="w-4 h-4" />
                          <span>Pay KSh {formattedPrice} Now</span>
                        </>
                      )}
                    </button>
                  </form>

                  <div className="text-center space-y-1.5 pt-3 border-t border-slate-100">
                    <p className="text-[11px] font-medium text-slate-600 flex items-center justify-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>M-Pesa STK Push, Visa &amp; Mastercard via Paystack</span>
                    </p>
                    <p className="text-[10px] text-slate-400 flex items-center justify-center gap-1.5">
                      <Lock className="w-3 h-3 text-[#0047AB] shrink-0" />
                      <span>256-Bit TLS Encrypted Transaction</span>
                    </p>
                  </div>
                </div>

                <div className="relative bg-[#07162C] border border-white/10 rounded-3xl p-5 sm:p-6 text-white overflow-hidden shadow-md space-y-2.5">
                  <div className="flex items-center gap-2 text-[#E5A83B]">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider">
                      Included With Order
                    </span>
                  </div>
                  <h3 className="text-sm font-black text-white">{supportCopy.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{supportCopy.body}</p>
                </div>
              </aside>

              {/* SLOT 3: Responsive 2x2 / Inline Section Jump Bar + All Indexable Spec Content */}
              <div className="lg:col-span-8 lg:col-start-1 lg:row-start-2 order-3 space-y-8 min-w-0">
                {/* 2x2 Grid on narrow phones so all 4 links show without horizontal scroll clipping */}
                <nav
                  aria-label="Product specification sections"
                  className="bg-white rounded-2xl border border-slate-200 p-2 shadow-xs grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5"
                >
                  {[
                    { href: '#overview', label: 'Overview & Scope', icon: FileCode },
                    { href: '#deliverables', label: "What's Included", icon: Package },
                    { href: '#architecture', label: 'Architecture & Specs', icon: Terminal },
                    { href: '#faqs', label: 'Delivery & FAQs', icon: HelpCircle },
                  ].map((item) => {
                    const NavIcon = item.icon;
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2.5 rounded-xl text-[11px] sm:text-xs font-bold text-slate-700 bg-slate-50/70 sm:bg-transparent hover:bg-[#081836] hover:text-white transition-colors"
                      >
                        <NavIcon className="w-3.5 h-3.5 text-[#0047AB] shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </a>
                    );
                  })}
                </nav>

                {/* SECTION A: Overview & Commercial Value */}
                <section
                  id="overview"
                  className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-xs space-y-5 scroll-mt-24"
                >
                  <div className="pb-4 border-b border-slate-100">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0047AB]">
                      Product Overview
                    </span>
                    <h2 className="text-lg sm:text-2xl font-black text-[#081836] mt-0.5">
                      About {product.name}
                    </h2>
                  </div>

                  <div className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line break-words">
                    {product.description || product.short_description}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-xs font-bold text-[#081836]">Unrestricted Commercial Rights</h3>
                        <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                          Deploy across unlimited personal, client, or commercial projects with one payment.
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 flex items-start gap-3">
                      <Zap className="w-5 h-5 text-[#E5A83B] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-xs font-bold text-[#081836]">Production-Verified Package</h3>
                        <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                          Built and audited by BitWorks engineers for reliability in Kenyan &amp; global workflows.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* SECTION B: Package Deliverables */}
                <section
                  id="deliverables"
                  className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-xs space-y-5 scroll-mt-24"
                >
                  <div className="pb-4 border-b border-slate-100">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0047AB]">
                      Included Assets
                    </span>
                    <h2 className="text-lg sm:text-2xl font-black text-[#081836] mt-0.5">
                      What&apos;s Included Inside Your Package
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {deliverables.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-[#F8FAFC] border border-slate-200/90 rounded-2xl flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm font-bold text-[#081836] leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/70 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#0047AB] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-xs font-bold text-[#081836]">Automated Tokenized Fulfillment</h3>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        Immediately upon Paystack confirmation, our order verification pipeline unlocks direct download access and dispatches a backup copy to your delivery email.
                      </p>
                    </div>
                  </div>
                </section>

                {/* SECTION C: Architecture & Technical Specifications */}
                <section
                  id="architecture"
                  className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-xs space-y-5 scroll-mt-24"
                >
                  <div className="pb-4 border-b border-slate-100">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0047AB]">
                      {anatomy.eyebrow}
                    </span>
                    <h2 className="text-lg sm:text-2xl font-black text-[#081836] mt-0.5">
                      {anatomy.heading}
                    </h2>
                  </div>

                  <div className="bg-[#07162C] rounded-2xl p-4 sm:p-5 font-mono text-[10.5px] sm:text-xs text-slate-200 overflow-x-auto whitespace-pre border border-slate-800 shadow-inner leading-relaxed hide-scrollbar">
                    <div className="text-[#E5A83B] font-bold mb-2">
                      {anatomy.treeComment}
                    </div>
                    {anatomy.fileStructure}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {anatomy.specs.map((spec) => (
                      <div
                        key={spec.key}
                        className="bg-[#F8FAFC] border border-slate-200 p-4 rounded-2xl"
                      >
                        <span className="text-[10px] text-slate-500 block font-mono uppercase tracking-wider">
                          {spec.key}
                        </span>
                        <span className="font-bold text-[#081836] text-xs sm:text-sm mt-1 block break-words">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* SECTION D: Product-Specific & General FAQs */}
                <section
                  id="faqs"
                  className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-xs space-y-6 scroll-mt-24"
                >
                  <div className="pb-4 border-b border-slate-100">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0047AB]">
                      Common Questions
                    </span>
                    <h2 className="text-lg sm:text-2xl font-black text-[#081836] mt-0.5">
                      Frequently Asked Questions
                    </h2>
                  </div>

                  <div className="space-y-6">
                    {faqGroups.map((group) => (
                      <div key={group.id} className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-xs sm:text-sm font-black text-[#081836] tracking-tight">
                            {group.title}
                          </h3>
                          <span
                            className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                              group.id === 'specific'
                                ? 'bg-blue-50 text-[#0047AB] border-blue-200'
                                : 'bg-slate-100 text-slate-600 border-slate-200'
                            }`}
                          >
                            {group.badge}
                          </span>
                        </div>

                        <div className="space-y-3">
                          {group.items.map((faq, idx) => {
                            const key = `${group.id}-${idx}`;
                            const isOpen = openFaq === key;
                            const panelId = `product-faq-panel-${key}`;
                            return (
                              <div
                                key={`${group.id}-${faq.q}`}
                                className="border border-slate-200 rounded-2xl overflow-hidden bg-[#F8FAFC]"
                              >
                                <button
                                  type="button"
                                  aria-expanded={isOpen}
                                  aria-controls={panelId}
                                  onClick={() => setOpenFaq(isOpen ? null : key)}
                                  className="w-full px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-slate-100/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0047AB]"
                                >
                                  <h4 className="text-xs sm:text-sm font-bold text-[#081836]">{faq.q}</h4>
                                  <ChevronDown
                                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                                      isOpen ? 'rotate-180 text-[#0047AB]' : ''
                                    }`}
                                  />
                                </button>
                                <div
                                  id={panelId}
                                  hidden={!isOpen}
                                  className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/80 pt-3.5 bg-white"
                                >
                                  {faq.a}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </main>

        {/* ═══════════════════════════════════════
           3. SSR RELATED DIGITAL ASSETS
           ═══════════════════════════════════════ */}
        {initialRelatedProducts.length > 0 && (
          <section className="py-12 sm:py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono font-bold text-[#0047AB] uppercase tracking-widest">
                    Resource Catalog
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-[#081836] tracking-tight uppercase mt-1">
                    More Production Kits &amp; Blueprints
                  </h2>
                </div>
                <Link
                  href="/shop"
                  className="text-xs font-bold text-[#0047AB] hover:underline flex items-center gap-1 uppercase tracking-wider"
                >
                  <span>Browse Full Shop</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className={`grid gap-6 ${relatedGridClass}`}>
                {initialRelatedProducts.map((p) => {
                  const pImages = parseProductImages(p.images || p.image_url);
                  const pCover = pImages[0] || DEFAULT_PRODUCT_COVER;
                  const PIcon = getCategoryIcon(p.category);

                  return (
                    <Link
                      key={p.slug || p.id}
                      href={`/shop/${p.slug}`}
                      className="bg-white rounded-2xl border border-slate-200 hover:border-[#0047AB] overflow-hidden flex flex-col shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                    >
                      <div className="h-44 w-full overflow-hidden bg-slate-100 relative">
                        <img
                          src={pCover}
                          alt={p.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur text-[10px] font-bold uppercase tracking-wider text-[#0047AB] border border-slate-200">
                          <PIcon className="w-3 h-3 text-[#0047AB]" />
                          {p.category}
                        </span>
                      </div>

                      <div className="p-5 flex flex-col justify-between flex-1">
                        <div className="space-y-1.5">
                          <h3 className="text-sm font-black text-[#081836] group-hover:text-[#0047AB] transition-colors line-clamp-1">
                            {p.name}
                          </h3>
                          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                            {p.short_description || p.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-slate-100 pt-3.5 mt-4">
                          <span className="text-sm font-black text-[#081836]">
                            KSh {Number(p.price || 0).toLocaleString()}
                          </span>
                          <span className="text-xs font-bold text-[#0047AB] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                            <span>View Specs</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Fullscreen Multi-Image Gallery Lightbox Modal */}
        {isHydrated &&
          lightboxOpen &&
          createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${product.name} image gallery`}
              onClick={() => setLightboxOpen(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="fixed inset-0 z-[9999] bg-[#07162C]/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-6"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl space-y-4"
              >
                <div className="flex items-center justify-between text-white">
                  <div className="text-xs sm:text-sm font-bold truncate pr-4">
                    {product.name}{' '}
                    <span className="text-slate-400 font-mono ml-2">
                      ({safeIndex + 1} / {galleryImages.length})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close image preview"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="relative rounded-2xl overflow-hidden bg-black border border-white/15 aspect-video flex items-center justify-center">
                  <img
                    src={activeImage}
                    alt={`${product.name} enlarged view ${safeIndex + 1}`}
                    className="max-h-[75vh] w-full h-full object-contain"
                  />

                  {hasMultipleImages && (
                    <>
                      <button
                        type="button"
                        onClick={showPrevImage}
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white border border-white/25 flex items-center justify-center cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={showNextImage}
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white border border-white/25 flex items-center justify-center cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                {hasMultipleImages && (
                  <div className="flex items-center justify-center gap-2 overflow-x-auto pb-1">
                    {galleryImages.map((imgUrl, idx) => (
                      <button
                        key={imgUrl + idx}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        aria-label={`Select image ${idx + 1}`}
                        className={`w-20 aspect-video rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer ${
                          safeIndex === idx ? 'border-[#E5A83B]' : 'border-white/20 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>,
            document.body
          )}
      </div>
    </MotionConfig>
  );
}
