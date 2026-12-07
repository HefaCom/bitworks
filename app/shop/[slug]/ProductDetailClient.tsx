// app/shop/[slug]/ProductDetailClient.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { motion, MotionConfig, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Code,
  BookOpen,
  CheckCircle2,
  CreditCard,
  Cpu,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Layers,
  ShieldCheck,
  Zap,
  Lock,
  Terminal,
  Mail,
  ZoomIn,
  X,
  Copy,
  Check,
  Eye,
  FolderTree,
  Play,
} from 'lucide-react';
import {
  DEFAULT_PRODUCT_COVER,
  getGeneralProductFaqs,
  parseDeliverablesList,
  resolveProductAnatomy,
  resolveProductFormatLabel,
  resolveProductGalleryImages,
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
      title: 'Implementation Verification Support',
      body: 'Need assistance applying the Google Business Profile video checklist or JSON-LD snippets? Email hello@bitworkske.com with your order reference.',
    };
  }
  if (category === 'Business Templates') {
    return {
      title: 'Workspace Onboarding Included',
      body: 'Need help tailoring KRA Turnover Tax formulas, M-Pesa ledgers, or Notion workspace permissions? Reach our team at hello@bitworkske.com.',
    };
  }
  return {
    title: '7-Day Engineering Warranty',
    body: 'Includes 7 days of setup troubleshooting for Daraja OAuth credentials, callback HTTPS headers, and production webhook deployment via hello@bitworkske.com.',
  };
}

interface InteractiveSampleModule {
  id: string;
  label: string;
  title: string;
  summary: string;
  rows: { colA: string; colB: string; badge: string }[];
  codeBlock?: string;
}

function getInteractivePreviewModules(category?: string): InteractiveSampleModule[] {
  if (category === 'Business Templates') {
    return [
      {
        id: 'ledger',
        label: 'Sales & M-Pesa Ledger',
        title: 'Automated KES Sales & Till Reconciliation View',
        summary: 'Tracks gross sales, M-Pesa receipt references, customer balances, and automatic net settlement.',
        rows: [
          { colA: 'INV-2026-084 · Westlands Clinic', colB: 'KES 48,500', badge: 'MPESA • UJK91X' },
          { colA: 'INV-2026-085 · Kilimani Logistics', colB: 'KES 125,000', badge: 'PAYBILL • MATCHED' },
          { colA: 'INV-2026-086 · Rift Agri Co-op', colB: 'KES 32,000', badge: 'PENDING • 3 DAYS' },
        ],
      },
      {
        id: 'tax',
        label: 'KRA VAT & Tax',
        title: 'Monthly KRA Turnover Tax & 16% VAT Estimator',
        summary: 'Formula-driven rollups separating VAT-able inflows, allowable expenses, and statutory provisioning.',
        rows: [
          { colA: 'Gross Taxable Revenue (Nov)', colB: 'KES 640,000', badge: 'VERIFIED' },
          { colA: 'Input VAT Claimable (eTIMS)', colB: 'KES 34,200', badge: 'CALCULATED' },
          { colA: 'Estimated Net Statutory Provision', colB: 'KES 68,200', badge: 'AUTO-ROLLUP' },
        ],
      },
      {
        id: 'crm',
        label: 'Client CRM',
        title: 'B2B Lead Pipeline & Follow-Up Tracker',
        summary: 'Manage discovery calls, quotes dispatched, follow-up reminders, and conversion velocity.',
        rows: [
          { colA: 'Nairobi Freight Dispatch Portal', colB: 'KES 380,000', badge: 'PROPOSAL SENT' },
          { colA: 'Eldoret Dairy SACCO App', colB: 'KES 520,000', badge: 'WON • ACTIVE' },
          { colA: 'Mombasa Boutique Booking Site', colB: 'KES 95,000', badge: 'FOLLOW-UP DUE' },
        ],
      },
    ];
  }

  if (category === 'E-Books') {
    return [
      {
        id: 'verification',
        label: '90s Verification',
        title: 'Google Business Video Verification Playbook',
        summary: 'Exact shot list that prevents Kenyan listing suspensions during live video verification.',
        rows: [
          { colA: '01 · Continuous Street Signage & Entrance Shot', colB: '0:00 – 0:25', badge: 'REQUIRED' },
          { colA: '02 · Key Unlock / Branded Workspace Interior', colB: '0:25 – 0:55', badge: 'REQUIRED' },
          { colA: '03 · Official Permit / KRA / Lease Match', colB: '0:55 – 1:25', badge: 'PASSED' },
        ],
      },
      {
        id: 'schema',
        label: 'Local SEO Schema',
        title: 'Nairobi LocalBusiness JSON-LD & Citations Pack',
        summary: 'Copy-ready geo coordinates, opening hours schema, and high-authority Kenyan directories.',
        rows: [
          { colA: 'LocalBusiness + GeoCoordinates Schema', colB: 'JSON-LD', badge: 'COPY READY' },
          { colA: 'Kenya Verified Business Directories List', colB: '45 Sites', badge: 'CSV SHEET' },
          { colA: 'WhatsApp 5-Star Customer Review Script', colB: '3 Templates', badge: 'INCLUDED' },
        ],
      },
    ];
  }

  return [
    {
      id: 'stk',
      label: 'STK Push Route',
      title: 'Type-Safe Daraja 3.0 OAuth + STK Push Trigger',
      summary: 'Handles UTC+3 Africa/Nairobi timestamps, passkey hashing, and 5xx resilience cleanly.',
      rows: [],
      codeBlock: `// app/api/mpesa/stk-push/route.ts
const token = await getCachedDarajaToken();
const response = await darajaClient.stkPush({
  shortCode: process.env.MPESA_SHORTCODE!,
  transactionType: 'CustomerPayBillOnline',
  amount: Math.round(order.totalKes),
  phoneNumber: normalizeKenyanMsisdn(phone), // 2547XXXXXXXX
  accountReference: order.invoiceNumber,
  callbackUrl: \`\${process.env.APP_URL}/api/mpesa/webhook\`,
});`,
    },
    {
      id: 'webhook',
      label: 'Idempotent Webhook',
      title: 'Atomic MpesaReceiptNumber Deduplication Receiver',
      summary: 'Acknowledges Safaricom within < 300ms while blocking duplicate order fulfillment on retries.',
      rows: [],
      codeBlock: `// app/api/mpesa/webhook/route.ts
const { CheckoutRequestID, ResultCode, CallbackMetadata } = body.Body.stkCallback;
await db.transaction(async (tx) => {
  const existing = await tx.findPayment(CheckoutRequestID);
  if (existing?.status === 'PAID') return; // Idempotency guard
  await tx.markOrderPaid(CheckoutRequestID, extractReceipt(CallbackMetadata));
});
return NextResponse.json({ ResultCode: 0, ResultDesc: 'Accepted' });`,
    },
  ];
}

export default function ProductDetailClient({
  product,
  initialRelatedProducts = [],
}: ProductDetailClientProps) {
  const [backUrl, setBackUrl] = useState('/shop');
  const galleryImages = resolveProductGalleryImages(product);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [stageTab, setStageTab] = useState<'media' | 'interactive' | 'tree'>('media');
  const [activePreviewModuleIdx, setActivePreviewModuleIdx] = useState(0);
  const [copiedTree, setCopiedTree] = useState(false);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const [email, setEmail] = useState('');
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [error, setError] = useState('');

  const productFaqs = resolveProductSpecificFaqs(product || {});
  const generalFaqs = getGeneralProductFaqs(product?.category);
  const [faqTab, setFaqTab] = useState<'all' | 'specific' | 'general'>(
    productFaqs.length > 0 ? 'specific' : 'general'
  );
  const [openFaqKey, setOpenFaqKey] = useState<string | null>('faq-0');

  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setIsHydrated(true);
    const onScroll = () => {
      setShowStickyBar(window.scrollY > 560);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveImageIndex(0);
    setLightboxOpen(false);
    setStageTab('media');
    setActivePreviewModuleIdx(0);
    setFaqTab(resolveProductSpecificFaqs(product || {}).length > 0 ? 'specific' : 'general');
    setOpenFaqKey('faq-0');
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
      } catch { }
    }
    const saved = sessionStorage.getItem('shop_product_referrer');
    if (saved) setBackUrl(saved);
  }, []);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 pt-32 pb-24 space-y-4 max-w-md mx-auto">
        <div className="w-14 h-14 rounded-2xl bg-[#050C1B] text-[#E5A83B] flex items-center justify-center">
          <ShoppingBag className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-extrabold text-[#071124] tracking-tight">Product Not Found</h1>
        <p className="text-xs text-slate-500 leading-relaxed">
          The requested digital asset does not exist or has been archived from the catalog.
        </p>
        <Link
          href={backUrl}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white font-bold text-xs transition-colors"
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
  const supportCopy = getSupportCopy(product.category);
  const previewModules = getInteractivePreviewModules(product.category);
  const currentPreviewModule = previewModules[activePreviewModuleIdx] || previewModules[0];
  const formattedPrice = Number(product.price || 0).toLocaleString();

  const displayedFaqs =
    faqTab === 'specific'
      ? productFaqs
      : faqTab === 'general'
        ? generalFaqs
        : [...productFaqs, ...generalFaqs];

  const handleCopyTree = async () => {
    try {
      await navigator.clipboard.writeText(anatomy.fileStructure);
      setCopiedTree(true);
      setTimeout(() => setCopiedTree(false), 1800);
    } catch { }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFBFD] text-[#071124] font-sans selection:bg-[#E5A83B]/25 selection:text-[#071124]">
        {/* ═══════════════════════════════════════
           1. FLAGSHIP OBSIDIAN DIGITAL PRODUCT STAGE (ABOVE-THE-FOLD)
           ═══════════════════════════════════════ */}
        <section className="relative pt-24 sm:pt-28 pb-14 sm:pb-20 bg-[#040914] text-white overflow-hidden border-b border-white/[0.08]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff07_1px,transparent_1px),linear-gradient(to_bottom,#ffffff07_1px,transparent_1px)] bg-[size:56px_56px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-24 w-[520px] h-[520px] rounded-full bg-[#0047AB]/25 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full bg-[#00C896]/10 blur-[120px]"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
            {/* Clean Breadcrumb Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400">
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                <Link href={backUrl} className="hover:text-white transition-colors">
                  Shop
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                <span className="text-[#E5A83B] font-semibold truncate max-w-[200px] sm:max-w-md">
                  {product.name}
                </span>
              </nav>

              <Link
                href={backUrl}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Digital Assets</span>
              </Link>
            </div>

            {/* Balanced 12-Col Product Hero + Integrated Instant Checkout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left 7 Cols: Title + Interactive Studio Stage */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-4">
                  <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs font-mono text-slate-200">
                    <CategoryIcon className="w-3.5 h-3.5 text-[#E5A83B]" />
                    <span>{product.category || 'Digital Asset'}</span>
                    <span className="text-white/25">·</span>
                    <span className="text-[#00C896]">{formatLabel}</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-[-0.03em] leading-[1.1]">
                    {product.name}
                  </h1>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                    {product.short_description || product.description}
                  </p>

                  {/* Mobile-First Instant Price & Jump-to-Checkout Bar */}
                  <div className="lg:hidden pt-1 flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/[0.06] border border-white/[0.12]">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                        One-Time License
                      </span>
                      <span className="text-xl font-extrabold font-mono text-white tabular-nums">
                        KSh {formattedPrice}
                      </span>
                    </div>
                    <a
                      href="#checkout-section"
                      className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#050B18] text-xs font-extrabold shrink-0"
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>Instant Checkout</span>
                    </a>
                  </div>
                </div>

                {/* Bespoke #050C1B Interactive Product Workbench */}
                <div className="rounded-3xl bg-[#050C1B] border border-white/[0.12] shadow-[0_30px_75px_-20px_rgba(0,0,0,0.65)] overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="h-px w-full bg-gradient-to-r from-transparent via-[#00C896]/70 to-transparent"
                  />

                  {/* Stage Toolbar */}
                  <div className="px-4 sm:px-5 py-3 border-b border-white/[0.08] bg-white/[0.02] flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center p-1 rounded-xl bg-[#040914] border border-white/[0.08]" role="tablist">
                      {[
                        { id: 'media' as const, label: 'Preview', icon: Eye },
                        { id: 'interactive' as const, label: 'Live', icon: Play },
                        { id: 'tree' as const, label: 'Package ', icon: FolderTree },
                      ].map((tab) => {
                        const active = stageTab === tab.id;
                        const TabIcon = tab.icon;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setStageTab(tab.id)}
                            className={`relative min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${active ? 'text-[#050B18] font-bold' : 'text-slate-300 hover:text-white'
                              }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="product-stage-tab"
                                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                                className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#E5A83B] to-[#F3C969]"
                              />
                            )}
                            <span className="relative z-10 inline-flex items-center gap-1.5">
                              <TabIcon className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{tab.label}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {stageTab === 'media' && (
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-300 hover:text-white cursor-pointer"
                      >
                        <ZoomIn className="w-3.5 h-3.5 text-[#00C896]" />
                        <span>Expand ({safeIndex + 1}/{galleryImages.length})</span>
                      </button>
                    )}

                    {stageTab === 'tree' && (
                      <button
                        type="button"
                        onClick={handleCopyTree}
                        className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-300 hover:text-white cursor-pointer"
                      >
                        {copiedTree ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#00C896]" />
                            <span className="text-[#00C896]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#E5A83B]" />
                            <span>Copy Manifest</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {/* Stage Canvas */}
                  <div className="p-4 sm:p-5">
                    <AnimatePresence mode="wait">
                      {stageTab === 'media' && (
                        <motion.div
                          key="media"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="space-y-3"
                        >
                          <div
                            onTouchStart={handleTouchStart}
                            onTouchEnd={handleTouchEnd}
                            className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#040914] border border-white/[0.08] relative group"
                          >
                            <button
                              type="button"
                              onClick={() => setLightboxOpen(true)}
                              aria-label="Open full screen preview"
                              className="block w-full h-full cursor-zoom-in focus:outline-none"
                            >
                              <img
                                src={activeImage}
                                alt={`${product.name} preview ${safeIndex + 1}`}
                                loading="eager"
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                              />
                            </button>

                            {hasMultipleImages && (
                              <>
                                <button
                                  type="button"
                                  onClick={showPrevImage}
                                  aria-label="Previous preview"
                                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#040914]/80 hover:bg-[#040914] text-white border border-white/20 flex items-center justify-center backdrop-blur-sm cursor-pointer"
                                >
                                  <ChevronLeft className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={showNextImage}
                                  aria-label="Next preview"
                                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#040914]/80 hover:bg-[#040914] text-white border border-white/20 flex items-center justify-center backdrop-blur-sm cursor-pointer"
                                >
                                  <ChevronRight className="w-4 h-4" />
                                </button>
                              </>
                            )}
                          </div>

                          {hasMultipleImages && (
                            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
                              {galleryImages.map((imgUrl, idx) => (
                                <button
                                  key={imgUrl + idx}
                                  type="button"
                                  onClick={() => setActiveImageIndex(idx)}
                                  className={`aspect-video rounded-xl overflow-hidden border transition-all cursor-pointer ${safeIndex === idx
                                    ? 'border-[#E5A83B] ring-2 ring-[#E5A83B]/30'
                                    : 'border-white/10 opacity-60 hover:opacity-100'
                                    }`}
                                >
                                  <img
                                    src={imgUrl}
                                    alt={`${product.name} thumbnail ${idx + 1}`}
                                    className="w-full h-full object-cover"
                                  />
                                </button>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      )}

                      {stageTab === 'interactive' && currentPreviewModule && (
                        <motion.div
                          key="interactive"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="space-y-4 min-h-[290px]"
                        >
                          <div className="flex flex-wrap gap-2">
                            {previewModules.map((mod, idx) => (
                              <button
                                key={mod.id}
                                type="button"
                                onClick={() => setActivePreviewModuleIdx(idx)}
                                className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold border transition-colors cursor-pointer ${activePreviewModuleIdx === idx
                                  ? 'bg-[#0047AB] text-white border-[#0047AB]'
                                  : 'bg-white/[0.04] text-slate-300 border-white/[0.1] hover:border-white/30'
                                  }`}
                              >
                                {mod.label}
                              </button>
                            ))}
                          </div>

                          <div className="p-4 sm:p-5 rounded-2xl bg-[#040914] border border-white/[0.08] space-y-4">
                            <div>
                              <h2 className="text-sm sm:text-base font-bold text-white">
                                {currentPreviewModule.title}
                              </h2>
                              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                                {currentPreviewModule.summary}
                              </p>
                            </div>

                            {currentPreviewModule.codeBlock ? (
                              <pre className="p-4 rounded-xl bg-[#050C1B] border border-white/[0.08] font-mono text-[11px] text-sky-200 overflow-x-auto leading-relaxed">
                                <code>{currentPreviewModule.codeBlock}</code>
                              </pre>
                            ) : (
                              <div className="rounded-xl border border-white/[0.08] divide-y divide-white/[0.08] overflow-hidden">
                                {currentPreviewModule.rows.map((row) => (
                                  <div
                                    key={row.colA}
                                    className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                                  >
                                    <span className="font-medium text-slate-200">{row.colA}</span>
                                    <div className="flex items-center gap-3">
                                      <span className="font-mono font-bold text-white">{row.colB}</span>
                                      <span className="px-2 py-0.5 rounded bg-[#00C896]/15 text-[#00C896] border border-[#00C896]/25 font-mono text-[10px]">
                                        {row.badge}
                                      </span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}

                      {stageTab === 'tree' && (
                        <motion.div
                          key="tree"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="rounded-2xl bg-[#040914] border border-white/[0.08] p-5 min-h-[290px]"
                        >
                          <div className="text-[11px] font-mono font-bold text-[#E5A83B] mb-3">
                            {anatomy.treeComment}
                          </div>
                          <pre className="font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed">
                            <code>{anatomy.fileStructure}</code>
                          </pre>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Right 5 Cols: Primary Instant Purchase Stage Above the Fold */}
              <aside id="checkout-section" className="lg:col-span-5 space-y-4 scroll-mt-24">
                <div className="rounded-3xl bg-white text-[#071124] p-6 sm:p-8 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] space-y-5">
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100">
                    <div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 block">
                        One-Time License
                      </span>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#071124] tabular-nums">
                          KSh {formattedPrice}
                        </span>
                        <span className="text-xs font-mono text-slate-400">KES</span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00C896]" />
                      Instant Access
                    </span>
                  </div>

                  <dl className="divide-y divide-slate-100 text-xs">
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <dt className="text-slate-500">Package Format</dt>
                      <dd className="font-bold text-[#071124]">{formatLabel}</dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <dt className="text-slate-500">Fulfillment</dt>
                      <dd className="font-semibold text-emerald-700">Automated Email Dispatch</dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <dt className="text-slate-500">Usage Rights</dt>
                      <dd className="font-semibold text-[#071124]">Unlimited Client &amp; Business Use</dd>
                    </div>
                  </dl>

                  {error && (
                    <div
                      role="alert"
                      className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium"
                    >
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-email"
                        className="text-[11px] font-mono font-bold text-[#071124] uppercase tracking-wider block"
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
                          className="w-full min-h-[46px] bg-[#FAFBFD] border border-slate-300 rounded-xl pl-10 pr-3.5 py-3 text-base sm:text-sm text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB]"
                        />
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Access link and official Paystack receipt are delivered immediately after payment.
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={checkoutLoading}
                      className="w-full min-h-[48px] py-3.5 px-6 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#050B18] font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {checkoutLoading ? (
                        <>
                          <span className="w-4 h-4 rounded-full border-2 border-[#050B18]/25 border-t-[#050B18] animate-spin" />
                          <span>Initializing Checkout…</span>
                        </>
                      ) : (
                        <>
                          <CreditCard className="w-4 h-4" />
                          <span>Pay KSh {formattedPrice} · Instant Access</span>
                        </>
                      )}
                    </button>
                  </form>

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-[#00C896]" />
                      M-Pesa STK, Visa &amp; Mastercard
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Lock className="w-3 h-3 text-[#0047AB]" />
                      256-Bit TLS
                    </span>
                  </div>
                </div>

                {/* Compact Onboarding Guarantee Bar */}
                <div className="rounded-2xl bg-white/[0.05] border border-white/[0.1] p-4 sm:p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#E5A83B]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{supportCopy.title}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{supportCopy.body}</p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           2. OVERVIEW & DELIVERABLES MATRIX (FULL-WIDTH 12-COL SPLIT)
           ═══════════════════════════════════════ */}
        <section id="overview" className="py-16 sm:py-20 border-b border-slate-200/80 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left 5 Cols: Overview Prose & Commercial Guarantee */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
                    01 // Product Overview
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.03em] mt-1.5">
                    Built for Immediate Production Deployment
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                  {product.description || product.short_description}
                </p>

                <div className="border-t border-slate-200 pt-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-xs font-bold text-[#071124]">Unrestricted Commercial License</h3>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                        Deploy across unlimited internal, client, and commercial projects under one purchase.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Zap className="w-4 h-4 text-[#E5A83B] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-xs font-bold text-[#071124]">Kenyan Compliance &amp; Localization</h3>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                        Audited by BitWorks engineers for KES ledgers, Daraja payment callbacks, and East African businesses.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 7 Cols: Unified Architectural Deliverables Matrix */}
              <div id="deliverables" className="lg:col-span-7 space-y-5 scroll-mt-20">
                <div className="flex items-end justify-between border-b border-slate-200 pb-3">
                  <div>
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
                      02 // Package Contents
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124] tracking-[-0.02em] mt-0.5">
                      What&apos;s Included Inside Your Download
                    </h2>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">
                    {deliverables.length} MODULES
                  </span>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0">
                  {deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className={`p-5 flex items-start gap-3.5 border-slate-100 ${idx % 2 === 0 ? 'sm:border-r' : ''
                        } ${idx < deliverables.length - 2 ? 'sm:border-b' : ''}`}
                    >
                      <span className="text-[11px] font-mono font-bold text-[#0047AB] pt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#071124] leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#0047AB] shrink-0 mt-0.5" />
                  <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
                    <p>
                      <strong className="text-[#071124]">Automated Tokenized Fulfillment:</strong> Paystack confirmation automatically unlocks your direct download URL on the confirmation screen and delivers a backup link to your email inbox.
                    </p>
                    <p className="text-[11px]">
                      Need help customizing or deploying this setup? Explore our{' '}
                      <Link href="/offers/mpesa-stk-push-14-days" className="font-bold text-[#0047AB] hover:underline">
                        14-day M-Pesa sprint
                      </Link>
                      , inspect payloads in the{' '}
                      <Link href="/tools/daraja-error-decoder" className="font-bold text-[#0047AB] hover:underline">
                        Daraja Error Decoder
                      </Link>
                      , or browse{' '}
                      <Link href="/shop" className="font-bold text-[#0047AB] hover:underline">
                        all digital kits
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           3. TECHNICAL SPECIFICATIONS & FULFILLMENT FLOW (#050C1B BAND)
           ═══════════════════════════════════════ */}
        <section id="architecture" className="py-16 sm:py-20 bg-[#050C1B] text-white scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left 6 Cols: Specifications Table */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#00C896]">
                    03 // {anatomy.eyebrow}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-[-0.03em] mt-1.5">
                    {anatomy.heading}
                  </h2>
                </div>

                <div className="rounded-2xl bg-[#040914] border border-white/[0.1] divide-y divide-white/[0.08]">
                  {anatomy.specs.map((spec) => (
                    <div key={spec.key} className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 shrink-0">
                        {spec.key}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-white sm:text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 6 Cols: 3-Step Instant Fulfillment Flow */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#E5A83B]">
                    04 // Automated Delivery
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-[-0.03em] mt-1.5">
                    From Checkout to Workspace in Seconds
                  </h2>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      step: '01',
                      title: 'M-Pesa STK Push or Card Payment',
                      desc: 'Enter your delivery email above and authorize KSh payment cleanly via Paystack.',
                    },
                    {
                      step: '02',
                      title: 'Instant Signature Verification',
                      desc: 'BitWorks verifies the Paystack transaction cryptographically and provisions access.',
                    },
                    {
                      step: '03',
                      title: 'Direct Download or 1-Click Clone',
                      desc: 'Receive an immediate access button on screen plus a permanent copy sent to your inbox.',
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="p-4 sm:p-5 rounded-2xl bg-[#040914] border border-white/[0.08] flex items-start gap-4"
                    >
                      <span className="w-7 h-7 rounded-full bg-white/[0.06] border border-white/[0.12] text-[#E5A83B] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                        {item.step}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-white">{item.title}</h3>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           4. STUDIO FAQ ACCORDION (CLEAN SPLIT)
           ═══════════════════════════════════════ */}
        <section id="faqs" className="py-16 sm:py-20 bg-white border-b border-slate-200/80 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-5">
                <div>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
                    05 // Common Questions
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.03em] mt-1.5">
                    Licensing &amp; Setup Answers
                  </h2>
                </div>

                {productFaqs.length > 0 && (
                  <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#FAFBFD] border border-slate-200">
                    {[
                      { id: 'specific' as const, label: 'This Product' },
                      { id: 'general' as const, label: 'Delivery & License' },
                      { id: 'all' as const, label: 'All' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setFaqTab(tab.id);
                          setOpenFaqKey('faq-0');
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${faqTab === tab.id
                          ? 'bg-[#071124] text-white'
                          : 'text-slate-600 hover:text-[#071124]'
                          }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                )}

                <a
                  href="#checkout-section"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#0047AB] hover:underline"
                >
                  <span>Ready to purchase? Jump to instant checkout</span>
                  <ArrowUp className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="lg:col-span-8">
                <div className="border-y border-slate-200/80 divide-y divide-slate-200/80">
                  {displayedFaqs.map((faq, idx) => {
                    const key = `faq-${idx}`;
                    const isOpen = openFaqKey === key;
                    return (
                      <div key={`${faqTab}-${faq.q}`}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqKey(isOpen ? null : key)}
                          className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                        >
                          <h3 className="text-sm sm:text-base font-bold text-[#071124] group-hover:text-[#0047AB] transition-colors">
                            {faq.q}
                          </h3>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#0047AB]' : ''
                              }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           5. RELATED DIGITAL ASSETS
           ═══════════════════════════════════════ */}
        {initialRelatedProducts.length > 0 && (
          <section className="py-16 sm:py-20 bg-[#FAFBFD]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
                    Resource Catalog
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#071124] tracking-[-0.03em] mt-1">
                    More Production Kits &amp; Blueprints
                  </h2>
                </div>
                <Link
                  href="/shop"
                  className="text-xs font-bold text-[#0047AB] hover:underline inline-flex items-center gap-1"
                >
                  <span>Browse Full Shop</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {initialRelatedProducts.map((p) => {
                  const pImages = resolveProductGalleryImages(p);
                  const pCover = pImages[0] || DEFAULT_PRODUCT_COVER;
                  const PIcon = getCategoryIcon(p.category);

                  return (
                    <Link
                      key={p.slug || p.id}
                      href={`/shop/${p.slug}`}
                      className="rounded-3xl bg-white border border-slate-200/90 hover:border-[#0047AB]/50 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-[0_20px_50px_-20px_rgba(7,17,36,0.18)] transition-all group"
                    >
                      <div>
                        <div className="h-48 w-full overflow-hidden bg-[#050C1B] relative">
                          <img
                            src={pCover}
                            alt={p.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#050C1B]/85 backdrop-blur-sm text-[10px] font-mono text-white border border-white/[0.12]">
                            <PIcon className="w-3 h-3 text-[#E5A83B]" />
                            {p.category}
                          </span>
                        </div>

                        <div className="p-6 space-y-2">
                          <h3 className="text-base font-extrabold text-[#071124] group-hover:text-[#0047AB] transition-colors line-clamp-1">
                            {p.name}
                          </h3>
                          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                            {p.short_description || p.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-sm font-extrabold font-mono text-[#071124]">
                          KSh {Number(p.price || 0).toLocaleString()}
                        </span>
                        <span className="text-xs font-bold text-[#0047AB] inline-flex items-center gap-1">
                          <span>Inspect Kit</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Compact Scroll-Aware Conversion Pill (offset from bottom-right WhatsApp button) */}
        {isHydrated && showStickyBar && (
          <div className="fixed bottom-5 left-4 right-20 sm:left-auto sm:right-24 z-40">
            <a
              href="#checkout-section"
              className="flex items-center justify-between sm:justify-start gap-3 px-4 py-2 rounded-full bg-[#050C1B] text-white border border-white/[0.15] shadow-2xl hover:bg-[#071124] transition-all"
            >
              <span className="text-xs font-bold truncate max-w-[160px] sm:max-w-[200px]">
                {product.name}
              </span>
              <span className="min-h-[34px] inline-flex items-center px-3.5 py-1 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#050B18] text-xs font-extrabold shrink-0">
                Buy · KSh {formattedPrice}
              </span>
            </a>
          </div>
        )}

        {/* Fullscreen Lightbox Modal */}
        {isHydrated &&
          lightboxOpen &&
          createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${product.name} preview gallery`}
              onClick={() => setLightboxOpen(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="fixed inset-0 z-[9999] bg-[#040914]/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-6"
            >
              <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-5xl space-y-4">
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
                    aria-label="Close gallery"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="relative rounded-2xl overflow-hidden bg-black border border-white/15 aspect-video flex items-center justify-center">
                  <img
                    src={activeImage}
                    alt={`${product.name} enlarged view`}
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
              </div>
            </div>,
            document.body
          )}
      </div>
    </MotionConfig>
  );
}
