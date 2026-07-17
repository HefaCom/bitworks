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
      <div className="text-center py-20 space-y-4">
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
    <div className="space-y-12 max-w-7xl mx-auto relative">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-10 left-1/3 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none z-0"></div>

      {/* Back button */}
      <Link href={backUrl} className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-blue-600 font-black uppercase tracking-wider transition-colors relative z-10">
        <ChevronLeft className="w-3.5 h-3.5" />
        Back to Resource Hub
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Left Column (8 Columns) - Product details and Gallery */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Main Title & Tagline */}
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[9px] font-black uppercase tracking-wider text-blue-600 border border-blue-100 shadow-sm">
              <Icon className="w-3 h-3" />
              {product.category || 'Digital Asset'}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
              {product.name}
            </h1>
          </div>

          {/* Premium Multi-Image Slider/Gallery */}
          <div className="space-y-4">
            <div className="aspect-video w-full rounded-[2.5rem] overflow-hidden border border-slate-100 bg-white relative shadow-sm group">
              <img 
                src={activeImage} 
                alt={`${product.name} Main View`} 
                className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-500" 
              />
              <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-[9px] font-black text-white px-3 py-1.5 rounded-full uppercase tracking-wider shadow">
                Full Showcase View
              </div>
            </div>

            {/* Thumbnail selector gallery (up to 6 images) */}
            {defaultImages.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto py-1 hide-scrollbar">
                {defaultImages.map((imgUrl, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`aspect-video w-24 rounded-2xl overflow-hidden border relative flex-shrink-0 transition-all focus:outline-none bg-black/5 cursor-pointer
                      ${activeImage === imgUrl 
                        ? 'border-blue-600 ring-2 ring-blue-500/20 scale-[0.96] opacity-100 shadow-sm' 
                        : 'border-slate-100 opacity-60 hover:opacity-100'}`}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Interactive Specifications Tabs Card */}
          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 sm:p-10 space-y-8 shadow-sm">
            
            {/* Tabs Header */}
            <div className="flex items-center gap-1 border-b border-slate-100 pb-px">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer
                  ${activeTab === 'overview' ? 'border-blue-600 text-slate-900 font-black' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('deliverables')}
                className={`px-4 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer
                  ${activeTab === 'deliverables' ? 'border-blue-600 text-slate-900 font-black' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
              >
                What's Inside
              </button>
              <button
                onClick={() => setActiveTab('delivery')}
                className={`px-4 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer
                  ${activeTab === 'delivery' ? 'border-blue-600 text-slate-900 font-black' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
              >
                Delivery & Terms
              </button>
            </div>

            {/* Tab Contents */}
            <div className="min-h-48">
              
              {/* Tab 1: Overview */}
              {activeTab === 'overview' && (
                <div className="space-y-6 animate-fade-in">
                  {product.short_description && (
                    <div className="p-6 bg-slate-50 border-l-4 border-blue-600 rounded-r-3xl">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5 font-mono">Quick Pitch</p>
                      <p className="text-sm font-semibold text-slate-600 italic leading-relaxed">
                        "{product.short_description}"
                      </p>
                    </div>
                  )}
                  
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
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl">
                      <Package className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-slate-800">Source Delivery Bundle</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">Fully uncompressed ZIP containing core scripts or PDF playbooks.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl">
                      <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-slate-800">Security Certificate</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">Vetted by BitWorks leads to be free of backdoors or malware.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl">
                      <Zap className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-slate-800">Instant Activation E-mail</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">Zero waiting times. Auto-billing callbacks deliver in seconds.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl">
                      <Sparkles className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-slate-800">Future Version Updates</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">Log in to redownload updated releases and documentation sheets.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Delivery & Terms */}
              {activeTab === 'delivery' && (
                <div className="space-y-6 animate-fade-in text-slate-600 text-sm font-light leading-relaxed">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">How Delivery Works</h4>
                    <p className="text-xs leading-relaxed text-slate-400">
                      When your Paystack charge is validated, your browser is redirected to a secured download page, and an email containing a signed token link is immediately dispatched. This ensures access is preserved even if you close the payment tab.
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Refunds Policy</h4>
                    <p className="text-xs leading-relaxed text-slate-400">
                      Due to the open-source nature of digital assets, all sales are final once download URLs are sent. However, if you find code syntax issues or integration challenges, email support within 7 days, and our leads will review or replace the files.
                    </p>
                  </div>
                </div>
              )}

            </div>

            {/* Support guarantee checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-100">
              <div className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-slate-850">Clean Integration Code</h4>
                  <p className="text-[10px] text-slate-400">Tested and optimized by BitWorks engineering guidelines.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-slate-850">Immediate File Delivery</h4>
                  <p className="text-[10px] text-slate-400">Automated payload dispatch straight to your inbox.</p>
                </div>
              </div>
            </div>

          </div>

          {/* Premium FAQ Accordion */}
          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 sm:p-10 space-y-6 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
              <HelpCircle className="w-4.5 h-4.5 text-blue-600" />
              Frequently Asked Questions
            </h3>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border border-slate-100 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full px-5 py-4 bg-slate-50/50 hover:bg-slate-50 flex items-center justify-between text-left transition-all cursor-pointer focus:outline-none"
                  >
                    <span className="text-xs font-bold text-slate-800">{faq.q}</span>
                    <span className="text-slate-400 font-bold text-xs">{openFaq === idx ? '−' : '+'}</span>
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 py-4 bg-white border-t border-slate-100 text-xs text-slate-500 leading-relaxed font-light animate-slide-down">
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
          
          {/* Main Purchase Card */}
          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-md space-y-6">
            
            <div className="space-y-1">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Investment Value</span>
              <h2 className="text-3xl font-black text-slate-900">
                Ksh {product.price.toLocaleString()}
              </h2>
              <span className="text-[9px] text-emerald-500 font-bold bg-emerald-500/5 border border-emerald-500/10 px-2 py-0.5 rounded inline-block uppercase">
                One-time Purchase
              </span>
            </div>

            <div className="h-px bg-slate-100"></div>

            {/* Secure Payment details */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-black text-slate-850 uppercase tracking-widest block">Checkout secure details</h4>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Payload format</span>
                  <span className="font-bold text-slate-700">{getFormat(product.file_url)}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Delivery status</span>
                  <span className="font-bold text-emerald-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    Instant email dispatch
                  </span>
                </div>
              </div>
            </div>

            {/* Error notifications */}
            {error && (
              <p className="text-xs text-red-500 bg-red-50 border border-red-100 p-3 rounded-xl font-medium leading-relaxed">
                {error}
              </p>
            )}

            {/* Form */}
            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Your Delivery Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. name@company.co.ke"
                  required
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all font-semibold"
                />
                <span className="text-[9px] text-slate-400 block leading-tight">
                  Enter the address where we should dispatch your files and invoices.
                </span>
              </div>

              <button
                type="submit"
                disabled={checkoutLoading}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs tracking-widest uppercase rounded-2xl transition-all shadow-lg shadow-blue-500/10 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:translate-x-0.5"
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

            <div className="text-center space-y-2">
              <p className="text-[9px] text-slate-400 font-mono flex items-center justify-center gap-1.5">
                <Cpu className="w-3 h-3 text-emerald-500" />
                M-Pesa / Cards processed securely by Paystack.
              </p>
              <div className="flex items-center justify-center gap-1.5 text-[9px] text-slate-400 font-mono">
                <Lock className="w-3 h-3 text-blue-500" />
                <span>SSL Secured Checkout / 256-bit encryption</span>
              </div>
            </div>

          </div>

          {/* Secure Guarantee Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-[2rem] p-6 text-center space-y-3">
            <Sparkles className="w-6 h-6 text-amber-500 mx-auto animate-pulse" />
            <h4 className="text-xs font-bold text-slate-900">BitWorks Assurance Guarantee</h4>
            <p className="text-[10px] text-slate-500 leading-relaxed font-light">
              All assets are checked for dependencies and security leaks. If you encounter setup queries, contact our engineers directly for support within 7 days.
            </p>
          </div>

        </div>

      </div>

      {/* Related Products Recommendation Grid */}
      {relatedProducts.length > 0 && (
        <div className="pt-12 border-t border-slate-200 space-y-6">
          <h3 className="text-lg font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-blue-600" />
            Related Resources You Might Like
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((p) => {
              const pImages = parseProductImages(p.images || p.image_url);
              const pCover = pImages[0] || 'https://images.unsplash.com/photo-1563013544-824ae1d704d3?w=800&auto=format&fit=crop&q=80';
              const PIcon = getCategoryIcon(p.category);

              return (
                <div key={p.id} className="bg-white rounded-[2rem] border border-slate-100 hover:border-slate-200 overflow-hidden flex flex-col h-[340px] shadow-sm hover:shadow-md transition-all duration-300 group">
                  <div className="h-32 w-full overflow-hidden bg-slate-100 relative">
                    <img src={pCover} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-white/90 backdrop-blur text-[8px] font-black uppercase tracking-widest text-blue-600 shadow-sm">
                      <PIcon className="w-2.5 h-2.5" />
                      {p.category}
                    </span>
                  </div>
                  
                  <div className="p-6 flex flex-col justify-between flex-1 bg-white">
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">{p.name}</h4>
                      <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed font-light">{p.short_description || p.description}</p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-2">
                      <span className="text-sm font-black text-slate-900">Ksh {p.price.toLocaleString()}</span>
                      <Link 
                        href={`/shop/${p.slug}`}
                        className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 hover:text-blue-500 uppercase tracking-wider"
                      >
                        View Details
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
