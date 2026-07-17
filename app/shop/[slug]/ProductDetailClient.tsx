// app/shop/[slug]/ProductDetailClient.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ShoppingBag, 
  Code, 
  BookOpen, 
  CheckCircle2, 
  CreditCard,
  Cpu,
  ArrowRight,
  Sparkles,
  ChevronLeft,
  Info,
  Layers,
  HelpCircle,
  Package,
  ShieldCheck,
  Zap,
  Lock
} from 'lucide-react';
import { initializePayment } from '../../actions/paystack';
import Link from 'next/link';
import { fetchFromApi } from '@/lib/api-client';
import { motion } from 'framer-motion';

interface ProductDetailClientProps {
  product: any;
}

const parseProductImages = (imagesStr: string): string[] => {
  if (!imagesStr) return [];
  try {
    const parsed = JSON.parse(imagesStr);
    if (Array.isArray(parsed)) return parsed.filter(Boolean);
  } catch (e) {}
  return imagesStr.split(',').map(s => s.trim()).filter(Boolean);
};

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const router = useRouter();
  const [backUrl, setBackUrl] = useState('/shop');

  // Referrer tracking for breadcrumbs back url
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const referrer = document.referrer;
      if (referrer) {
        try {
          const refUrl = new URL(referrer);
          if (refUrl.origin === window.location.origin && refUrl.pathname !== window.location.pathname && refUrl.pathname.startsWith('/shop')) {
            sessionStorage.setItem('shop_product_referrer', refUrl.pathname + refUrl.search);
            setBackUrl(refUrl.pathname + refUrl.search);
            return;
          }
        } catch (e) {}
      }
      
      const savedReferrer = sessionStorage.getItem('shop_product_referrer');
      if (savedReferrer) {
        setBackUrl(savedReferrer);
      }
    }
  }, []);
  
  if (!product) {
    return (
      <div className="text-center py-20 space-y-4 max-w-md mx-auto">
        <h2 className="text-2xl font-bold text-gray-900">Product Node Not Found</h2>
        <p className="text-gray-500">The product you are looking for does not exist or has been archived.</p>
        <Link href={backUrl} className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-500 font-bold text-sm">
          <ChevronLeft className="w-4 h-4" /> Back to Shop
        </Link>
      </div>
    );
  }

  // Parse images list and fallback to standard placeholders
  const imagesList = parseProductImages(product.images || product.image_url);
  const defaultImages = imagesList.length > 0 ? imagesList : ['https://images.unsplash.com/photo-1563013544-824ae1d704d3?w=800&auto=format&fit=crop&q=80'];
  
  const [activeImage, setActiveImage] = useState(defaultImages[0]);
  const [email, setEmail] = useState('');
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Details tabs
  const [activeTab, setActiveTab] = useState<'overview' | 'deliverables' | 'delivery'>('overview');
  
  // FAQ accordion open status
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  
  // Related products
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);

  useEffect(() => {
    fetchFromApi<any[]>('/api/products')
      .then(res => {
        if (res.success && res.data) {
          const filtered = res.data
            .filter(p => p.slug !== product.slug && p.status !== 'draft')
            .slice(0, 3);
          setRelatedProducts(filtered);
        }
      })
      .catch(err => console.error('Failed to load related products:', err));
  }, [product.slug]);

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setCheckoutLoading(true);
    setError('');

    try {
      const res = await initializePayment({
        email,
        amountKsh: product.price,
        productId: product.slug
      });

      if (!res.success) {
        setError(res.error || 'Payment initialization failed.');
        setCheckoutLoading(false);
        return;
      }

      // Redirect user to Paystack checkout hosted gateway
      window.location.href = res.authorizationUrl!;
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Decryption channel error: Paystack handshake failed.');
      setCheckoutLoading(false);
    }
  };

  // Map category icons
  const getCategoryIcon = (cat: string) => {
    if (cat === 'Developer Kits') return Code;
    if (cat === 'E-Books') return BookOpen;
    return Layers;
  };
  const Icon = getCategoryIcon(product.category);

  // Digital format helper
  const getFormat = (url: string) => {
    if (!url) return 'Source Repository';
    const ext = url.split('.').pop()?.toLowerCase();
    if (ext === 'zip') return 'Compressed ZIP File';
    if (ext === 'pdf') return 'PDF Document E-Book';
    if (ext === 'json') return 'JSON Database Dump';
    return 'Digital Asset Package';
  };

  const faqs = [
    {
      q: 'How do I receive my purchase?',
      a: 'Immediately after checkout completes on Paystack, an automated delivery protocol triggers. You will receive an invoice and direct download links to the delivery payload (ZIP, PDF, or repo link) in the email address you specified at checkout.'
    },
    {
      q: 'Can I get invoices for corporate billing?',
      a: 'Yes. An automated PDF invoice detailing the transaction price, timestamp, and product reference is attached to the delivery confirmation email dispatched to your inbox.'
    },
    {
      q: 'Do you offer installation or customization support?',
      a: 'Absolutely. All kits are documented, but you can reach out directly via our contact page or at info@bitworkske.com to hire our leads for custom setups, billing overrides, and consulting.'
    }
  ];

  return (
    <div className="bg-slate-50 font-sans text-gray-900 pb-24">
      {/* Immersive Mesh Hero Header */}
      <section className="relative pt-16 pb-16 overflow-hidden bg-white border-b border-slate-100">
        {/* Dynamic Abstract Shapes & mesh gradients */}
        <div className="absolute top-0 right-1/4 w-[350px] h-[350px] bg-gradient-to-br from-blue-500/10 to-teal-500/5 rounded-full blur-3xl pointer-events-none z-0"></div>
        <div className="absolute -bottom-10 left-1/3 w-[250px] h-[250px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none z-0"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(99,102,241,0.08),rgba(255,255,255,0))]"></div>
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] bg-center"></div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          {/* Back button */}
          <Link href={backUrl} className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-600 font-black uppercase tracking-widest transition-colors mb-8 group cursor-pointer">
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Resource Hub
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4 max-w-4xl"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[9px] font-black uppercase tracking-widest text-blue-600 border border-blue-100 shadow-sm">
              <Icon className="w-3 h-3 text-blue-500" />
              {product.category || 'Digital Asset'}
            </span>
            
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 leading-[1.12]">
              {product.name}
            </h1>
            
            {product.short_description && (
              <p className="text-base sm:text-lg text-slate-500 font-light leading-relaxed max-w-3xl">
                {product.short_description}
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Main Content Grid */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative">
          
          {/* Left Column (8 Columns) - Product Details & Gallery */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Gallery Showcase */}
            <div className="space-y-6">
              <div className="aspect-video w-full rounded-[2.5rem] overflow-hidden border border-slate-100 bg-white relative shadow-[0_20px_50px_rgba(8,112,184,0.04)] hover:shadow-[0_20px_50px_rgba(8,112,184,0.08)] transition-all duration-700 group">
                <img 
                  src={activeImage} 
                  alt={`${product.name} Main View`} 
                  className="w-full h-full object-cover group-hover:scale-[1.005] transition-transform duration-700" 
                />
                <div className="absolute top-5 left-5 bg-slate-950/85 backdrop-blur-md text-[9px] font-black text-white px-3 py-1.5 rounded-full uppercase tracking-widest shadow-md">
                  Full Showcase View
                </div>
              </div>

              {/* Thumbnail Selector (up to 6 images) */}
              {defaultImages.length > 1 && (
                <div className="flex items-center gap-4 overflow-x-auto py-2 hide-scrollbar">
                  {defaultImages.map((imgUrl, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(imgUrl)}
                      className={`aspect-video w-28 rounded-2xl overflow-hidden border-2 relative flex-shrink-0 transition-all focus:outline-none bg-black/5 cursor-pointer
                        ${activeImage === imgUrl 
                          ? 'border-blue-600 ring-4 ring-blue-500/10 scale-[0.96] opacity-100 shadow-md' 
                          : 'border-white/50 opacity-60 hover:opacity-100 hover:scale-[1.02]'}`}
                    >
                      <img src={imgUrl} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Spec Details Bento Card */}
            <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] border border-slate-100 p-8 sm:p-10 space-y-8 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.02)]">
              {/* Tab navigation pills */}
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-5">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`rounded-full px-5 py-2.5 text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer border
                    ${activeTab === 'overview' 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10' 
                      : 'bg-slate-50 text-slate-405 hover:text-slate-650 border-slate-100'}`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('deliverables')}
                  className={`rounded-full px-5 py-2.5 text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer border
                    ${activeTab === 'deliverables' 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10' 
                      : 'bg-slate-50 text-slate-405 hover:text-slate-650 border-slate-100'}`}
                >
                  What's Inside
                </button>
                <button
                  onClick={() => setActiveTab('delivery')}
                  className={`rounded-full px-5 py-2.5 text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer border
                    ${activeTab === 'delivery' 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10' 
                      : 'bg-slate-50 text-slate-405 hover:text-slate-650 border-slate-100'}`}
                >
                  Delivery & Terms
                </button>
              </div>

              {/* Tab Contents */}
              <div className="min-h-48">
                {/* Tab 1: Overview */}
                {activeTab === 'overview' && (
                  <div className="space-y-6 animate-fade-in">
                    <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-line space-y-4 font-light">
                      {product.description || 'No detailed specifications listed for this product yet.'}
                    </div>
                  </div>
                )}

                {/* Tab 2: What's Inside */}
                {activeTab === 'deliverables' && (
                  <div className="space-y-6 animate-fade-in">
                    <p className="text-xs text-slate-400 leading-relaxed font-light">
                      Purchasing this digital asset secures all of the following deliverables in your download vault:
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex items-start gap-4 p-5 bg-slate-50/50 border border-slate-100/50 rounded-2xl hover:scale-[1.01] transition-transform duration-300">
                        <Package className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-800">Source Delivery Bundle</h4>
                          <p className="text-[10px] text-slate-450 mt-1 leading-relaxed">Fully uncompressed ZIP containing core scripts, repo packages, or PDF blueprints.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4 p-5 bg-slate-50/50 border border-slate-100/50 rounded-2xl hover:scale-[1.01] transition-transform duration-300">
                        <ShieldCheck className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-800">Security Certificate</h4>
                          <p className="text-[10px] text-slate-450 mt-1 leading-relaxed">Vetted by BitWorks leads to be secure, clean, and free of malicious backdoors.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4 p-5 bg-slate-50/50 border border-slate-100/50 rounded-2xl hover:scale-[1.01] transition-transform duration-300">
                        <Zap className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-800">Instant Activation E-mail</h4>
                          <p className="text-[10px] text-slate-450 mt-1 leading-relaxed">Zero waiting times. Auto-billing callbacks dispatch download links in seconds.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4 p-5 bg-slate-50/50 border border-slate-100/50 rounded-2xl hover:scale-[1.01] transition-transform duration-300">
                        <Sparkles className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-800">Future Version Updates</h4>
                          <p className="text-[10px] text-slate-450 mt-1 leading-relaxed">Log in to redownload updated releases, documentation additions, and bugfixes.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 3: Delivery & Terms */}
                {activeTab === 'delivery' && (
                  <div className="space-y-8 animate-fade-in text-slate-600 text-sm font-light leading-relaxed">
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                        <Info className="w-4 h-4 text-blue-500" />
                        How Delivery Works
                      </h4>
                      <p className="text-xs leading-relaxed text-slate-450">
                        When your Paystack charge is validated, your browser is redirected to a secured download page, and an email containing a signed token link is immediately dispatched. This ensures access is preserved even if you close the payment tab.
                      </p>
                    </div>

                    <div className="space-y-3 pt-6 border-t border-slate-100">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-blue-500" />
                        Refunds Policy
                      </h4>
                      <p className="text-xs leading-relaxed text-slate-450">
                        Due to the open-source nature of digital assets, all sales are final once download URLs are sent. However, if you find code syntax issues or integration challenges, email support within 7 days, and our leads will review or replace the files.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Support Guarantee Checkmarks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-slate-100">
                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-850">Clean Integration Code</h4>
                    <p className="text-[10px] text-slate-400 leading-normal">Tested and optimized by BitWorks engineering guidelines.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-850">Immediate File Delivery</h4>
                    <p className="text-[10px] text-slate-400 leading-normal">Automated payload dispatch straight to your inbox.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Accordion FAQs */}
            <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] border border-slate-100 p-8 sm:p-10 space-y-6 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.02)]">
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-4 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-blue-600" />
                Frequently Asked Questions
              </h3>

              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm transition-all duration-300">
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full px-6 py-5 bg-slate-50/50 hover:bg-slate-50 flex items-center justify-between text-left transition-all cursor-pointer focus:outline-none"
                    >
                      <span className="text-xs font-bold text-slate-805">{faq.q}</span>
                      <span className="text-slate-550 font-black text-sm">{openFaq === idx ? '−' : '+'}</span>
                    </button>
                    {openFaq === idx && (
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-xs text-slate-500 leading-relaxed font-light animate-slide-down">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column (4 Columns) - Checkout Panel */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            
            {/* Purchase Card */}
            <div className="bg-white rounded-[2.5rem] border border-slate-150/60 p-8 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.055)] space-y-6 relative overflow-hidden">
              {/* Card gradient mesh glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl -mr-8 -mt-8 pointer-events-none"></div>
              
              <div className="space-y-1">
                <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Investment Value</div>
                <div className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight flex items-baseline gap-1 mt-1">
                  Ksh {product.price.toLocaleString()}
                  <span className="text-xs font-bold text-slate-450 tracking-normal font-sans">KES</span>
                </div>
                <span className="inline-block px-3 py-1 bg-blue-50/70 border border-blue-100 text-blue-600 text-[8px] font-black uppercase tracking-widest rounded-full mt-2">
                  One-time Purchase
                </span>
              </div>

              <div className="h-px bg-slate-100"></div>

              {/* Secure details */}
              <div className="space-y-3">
                <h4 className="text-[9px] font-black text-slate-850 uppercase tracking-widest block">Checkout secure details</h4>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Payload format</span>
                    <span className="font-bold text-slate-650 bg-slate-50 px-2.5 py-0.5 rounded border border-slate-100 text-[10px]">{getFormat(product.file_url)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Delivery status</span>
                    <span className="font-bold text-emerald-600 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                      Instant email dispatch
                    </span>
                  </div>
                </div>
              </div>

              {/* Error notifications */}
              {error && (
                <p className="text-xs text-red-500 bg-red-50 border border-red-100 p-4 rounded-2xl font-semibold leading-relaxed animate-fade-in">
                  {error}
                </p>
              )}

              {/* Form */}
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Your Delivery Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. name@company.co.ke"
                    required
                    className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-4 py-3.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50 transition-all font-semibold"
                  />
                  <span className="text-[9px] text-slate-400 block leading-normal mt-1 font-light">
                    Enter the address where we should dispatch your files and invoices.
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={checkoutLoading}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-[#0047AB] hover:from-blue-500 hover:to-blue-600 text-white font-black text-xs tracking-widest uppercase rounded-2xl transition-all shadow-[0_10px_20px_-10px_rgba(37,99,235,0.4)] hover:shadow-[0_15px_30px_-10px_rgba(37,99,235,0.6)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 duration-300"
                >
                  {checkoutLoading ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-2 border-t-white animate-spin"></div>
                      Securing Channel...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" />
                      Pay Ksh {product.price.toLocaleString()}
                    </>
                  )}
                </button>
              </form>

              <div className="text-center space-y-2.5 pt-2">
                <p className="text-[9px] text-slate-400 font-mono flex items-center justify-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-emerald-500" />
                  M-Pesa / Cards processed securely by Paystack.
                </p>
                <div className="flex items-center justify-center gap-1.5 text-[9px] text-slate-400 font-mono">
                  <Lock className="w-3.5 h-3.5 text-blue-500" />
                  <span>SSL Secured Checkout / 256-bit encryption</span>
                </div>
              </div>

            </div>

            {/* Assurance Guarantee Card */}
            <div className="bg-slate-900 text-white border border-slate-800 rounded-[2.5rem] p-8 text-center space-y-4 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-8 -mt-8 pointer-events-none"></div>
              <Sparkles className="w-7 h-7 text-amber-400 mx-auto animate-pulse" />
              <h4 className="text-xs font-black uppercase tracking-widest">BitWorks Assurance Guarantee</h4>
              <p className="text-[10px] text-slate-400 leading-relaxed font-light">
                All assets are checked for dependencies and security leaks. If you encounter setup queries, contact our engineers directly for support within 7 days.
              </p>
            </div>

          </div>

        </div>

        {/* Related Products Recommendation Grid */}
        {relatedProducts.length > 0 && (
          <div className="pt-20 mt-20 border-t border-slate-200 space-y-8">
            <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-blue-600" />
              Related Resources You Might Like
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((p) => {
                const pImages = parseProductImages(p.images || p.image_url);
                const pCover = pImages[0] || 'https://images.unsplash.com/photo-1563013544-824ae1d704d3?w=800&auto=format&fit=crop&q=80';
                const PIcon = getCategoryIcon(p.category);

                return (
                  <Link key={p.id} href={`/shop/${p.slug}`}>
                    <div className="bg-white rounded-[2.5rem] border border-slate-100 hover:border-slate-200 overflow-hidden flex flex-col h-[360px] shadow-sm hover:shadow-md transition-all duration-500 group cursor-pointer">
                      <div className="h-40 w-full overflow-hidden bg-slate-100 relative">
                        <img src={pCover} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/95 backdrop-blur text-[8px] font-black uppercase tracking-widest text-blue-600 shadow-sm border border-slate-100">
                          <PIcon className="w-3 h-3 text-blue-500" />
                          {p.category}
                        </span>
                      </div>
                      
                      <div className="p-6 flex flex-col justify-between flex-1 bg-white">
                        <div className="space-y-2">
                          <h4 className="text-sm font-black text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">{p.name}</h4>
                          <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed font-light">{p.short_description || p.description}</p>
                        </div>
                        
                        <div className="flex items-center justify-between border-t border-slate-50 pt-4 mt-4">
                          <span className="text-xs font-black text-slate-900">Ksh {p.price.toLocaleString()}</span>
                          <span className="text-[9px] font-black uppercase tracking-widest text-blue-600 flex items-center gap-1 group-hover:translate-x-1.5 transition-transform duration-300">
                            View Details <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
