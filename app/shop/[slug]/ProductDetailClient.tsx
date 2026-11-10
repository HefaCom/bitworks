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
  ArrowLeft,
  Sparkles,
  ChevronRight,
  Info,
  Layers,
  HelpCircle,
  Package,
  ShieldCheck,
  Zap,
  Lock,
  Download,
  Terminal,
  FileCode,
  Check,
  Star,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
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
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-24 space-y-4 max-w-md mx-auto">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500">
          <ShoppingBag className="w-7 h-7 text-[#0047AB]" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Product Not Found</h2>
        <p className="text-xs text-slate-500 leading-relaxed font-normal">
          The requested product does not exist or has been archived from public catalog.
        </p>
        <Link 
          href={backUrl} 
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0047AB] hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Catalog
        </Link>
      </div>
    );
  }

  // Parse images list and fallback to standard placeholders
  const imagesList = parseProductImages(product.images || product.image_url);
  const defaultImages = imagesList.length > 0 
    ? imagesList 
    : ['https://images.unsplash.com/photo-1563013544-824ae1d704d3?w=800&auto=format&fit=crop&q=80'];
  
  const [activeImage, setActiveImage] = useState(defaultImages[0]);
  const [email, setEmail] = useState('');
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Details tabs
  const [activeTab, setActiveTab] = useState<'overview' | 'deliverables' | 'architecture' | 'faq'>('overview');
  
  // FAQ accordion open status
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  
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
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return;

    setCheckoutLoading(true);
    setError('');

    try {
      const response = await fetch('/api/paystack/initialize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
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

      // Redirect user to Paystack checkout hosted gateway
      window.location.href = res.authorizationUrl;
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Payment initialization failed. Please try again.');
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
    if (ext === 'zip') return 'Complete Source Archive (ZIP)';
    if (ext === 'pdf') return 'PDF Engineering Blueprint';
    if (ext === 'json') return 'JSON Schema & Data Export';
    return 'Digital Asset Package';
  };

  // Helper to parse database JSON or string fields
  const parseJsonField = (field: any, fallback: any) => {
    if (!field) return fallback;
    if (typeof field === 'object') return field;
    try {
      return JSON.parse(field);
    } catch {
      return fallback;
    }
  };

  const deliverables: string[] = (() => {
    const fromDb = parseJsonField(product.deliverables || product.features, null);
    if (Array.isArray(fromDb) && fromDb.length > 0) return fromDb;
    if (typeof product.deliverables === 'string' && product.deliverables.trim()) {
      return product.deliverables.split('\n').map((s: string) => s.trim()).filter(Boolean);
    }
    if (product.category === 'E-Books') {
      return [
        'Comprehensive Actionable Strategy Playbook (PDF)',
        'Local Kenyan Citations & High-Domain Authority Directory List',
        'Step-by-Step Video Verification Checklist & Script',
        'Automated Customer Review Generation Templates (WhatsApp/SMS)',
        'Copy-Paste Schema.org JSON-LD Structured Data Templates',
        'Quarterly Updates on Google Maps Algorithm Shifts'
      ];
    }
    if (product.category === 'Business Templates') {
      return [
        '1-Click Notion Workspace Complete System Duplicate Link',
        'Automated KRA Turnover Tax & VAT Estimator Database',
        'Sales Ledger, Invoicing & M-Pesa Receipt Reconciliation Matrix',
        'Client CRM & Lead Pipeline with Follow-Up Reminders',
        'Monthly Cash Flow & Expense Burn-Rate Visualizer',
        'Employee Task Management & Standard Operating Procedures (SOPs)'
      ];
    }
    return [
      'Next.js 15 App Router + React Native Production Codebase',
      'Idempotent Webhook Handler with DB Transactions',
      'Type-Safe Daraja 3.0 TypeScript SDK Client',
      'Environment Secrets Template with Vault Security Guide',
      'Dockerfile & Serverless Deployment Configs',
      'Automated Query Polling Hook with Exponential Backoff'
    ];
  })();

  const techStack: Record<string, string> = (() => {
    const fromDb = parseJsonField(product.tech_stack || product.technologies, null);
    if (typeof fromDb === 'object' && fromDb !== null && !Array.isArray(fromDb)) return fromDb;
    if (product.category === 'E-Books') {
      return {
        'Document Format': 'Searchable High-Resolution PDF + Notion Pack',
        'Target Market': 'Nairobi, Mombasa, Kisumu, Nakuru & East Africa',
        'Audience': 'Local Businesses, Agencies, SME Consultants',
        'Updates': 'Lifetime updates on Google ranking changes'
      };
    }
    if (product.category === 'Business Templates') {
      return {
        'Platform': 'Notion (Compatible with Free & Paid Plans)',
        'Currency': 'Kenyan Shillings (KES) formulas & tax rates',
        'Security': '100% private to your Notion account',
        'Access': 'Lifetime access with instant 1-click duplication'
      };
    }
    return {
      'Framework': 'Next.js 15 App Router / Node.js',
      'Language': 'TypeScript 5.x',
      'Styling': 'Tailwind CSS',
      'APIs': 'Safaricom Daraja 3.0 REST API'
    };
  })();

  const fileStructure: string = (() => {
    if (product.file_structure && typeof product.file_structure === 'string' && product.file_structure.trim()) {
      return product.file_structure;
    }
    if (product.category === 'E-Books') {
      return `├── 01_Playbook/\n│   └── Local_SEO_Kenyan_Business_Blueprint_2026.pdf\n├── 02_Checklists/\n│   ├── Video_Verification_90Sec_Script.pdf\n│   └── NAP_Consistency_Audit_Sheet.xlsx\n├── 03_Citation_Directories/\n│   └── 50_Kenya_High_Domain_Authority_Directories.csv\n└── 04_Code_Templates/\n    └── LocalBusiness_Schema_JSON-LD.json`;
    }
    if (product.category === 'Business Templates') {
      return `├── 🏢 BitWorks Kenyan SME Growth OS (Root)\n│   ├── 💰 Financials & KRA Tax Estimator\n│   │   ├── Sales Ledger & Invoices\n│   │   └── Monthly Cashflow Forecasting\n│   ├── 👥 Client CRM & Pipeline\n│   │   └── Deal Stages & Lead Capture\n│   ├── 📦 Inventory & Service Catalog\n│   └── 📋 Team Tasks & Operational SOPs`;
    }
    return `├── src/\n│   ├── app/api/mpesa/webhook/route.ts  # Idempotent webhook receiver\n│   ├── lib/daraja/client.ts            # Authenticated Safaricom SDK\n│   ├── hooks/useMpesaPayment.ts        # Client-side polling hook\n│   └── types/daraja.d.ts               # Strict TypeScript definitions\n├── .env.example                        # Production vault secrets\n└── README.md                           # Production deployment guide`;
  })();

  const faqs: { q: string; a: string }[] = (() => {
    const fromDb = parseJsonField(product.faqs, null);
    if (Array.isArray(fromDb) && fromDb.length > 0) return fromDb;
    if (product.category === 'E-Books') {
      return [
        {
          q: 'How is this local SEO guide delivered?',
          a: 'Immediately after Paystack payment authorization (via M-Pesa STK Push or Card), a secure tokenized download link is emailed to you granting instant lifetime access.'
        },
        {
          q: 'Does this cover Google Video Verification in Kenya?',
          a: 'Yes! It provides the exact 90-second continuous video recording method that ensures first-attempt approval with Google verification teams in Kenya.'
        },
        {
          q: 'Can digital agencies use this for client businesses?',
          a: 'Yes, an unrestricted commercial license is included. You can use these templates and checklists for unlimited client profiles.'
        },
        {
          q: 'Is technical coding required to use this?',
          a: 'No coding is required for the core business optimization strategies. For web developers, copy-paste Schema.org JSON-LD structured data is included.'
        }
      ];
    }
    if (product.category === 'Business Templates') {
      return [
        {
          q: 'Do I need a paid Notion subscription?',
          a: 'No! This operating system is 100% compatible with Notion\'s free tier as well as Plus/Business plans.'
        },
        {
          q: 'How do I duplicate this into my workspace?',
          a: 'Click the private duplication link dispatched to your email, and Notion clones the entire workspace in under 5 seconds.'
        },
        {
          q: 'Can I customize the formulas and currency?',
          a: 'Yes! All databases, formula properties, and relation views are fully unlocked for complete customization.'
        },
        {
          q: 'Can my entire team collaborate on this?',
          a: 'Yes, you can share the workspace with your team members, accountants, or department managers with role permissions.'
        }
      ];
    }
    return [
      {
        q: 'How does automated digital fulfillment work?',
        a: 'Immediately upon Paystack payment authorization (via M-Pesa STK push or Card), our Cloudflare backend verifies transaction signatures and dispatches signed tokenized download URLs directly to your delivery email.'
      },
      {
        q: 'What license is included with this purchase?',
        a: 'Every purchase grants an unencumbered commercial license. You may use this source code and these templates across unlimited personal, client, or startup production systems.'
      },
      {
        q: 'Are future framework updates included?',
        a: 'Yes. Whenever we update our boilerplates for newer versions of Next.js, React Native, or Safaricom Daraja API changes, you will receive lifetime notification and download access at no extra cost.'
      },
      {
        q: 'Do you provide direct engineering assistance?',
        a: 'Yes. BitWorks offers a 7-day implementation warranty. If you encounter environment setup issues, reach out directly to our Nairobi development team for guidance.'
      }
    ];
  })();

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#E5A83B] selection:text-white">
      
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
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <Link href="/" className="hover:text-[#0047AB] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <Link href={backUrl} className="hover:text-[#0047AB] transition-colors">
                Shop
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[#0047AB] font-bold truncate max-w-[200px] sm:max-w-md">
                {product.name}
              </span>
            </nav>

            <Link
              href={backUrl}
              className="inline-flex items-center text-xs font-bold text-slate-600 hover:text-[#0047AB] transition-colors group"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1.5 group-hover:-translate-x-1 transition-transform" />
              Back to All Products
            </Link>
          </div>

          {/* Main Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column (7 cols): Title & Description */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-[#0047AB] uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#E5A83B] animate-pulse" />
                <span>Verified Asset • {product.category || 'Digital Product'}</span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#0B1B3D] tracking-tight leading-[1.1] uppercase"
              >
                {product.name}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal"
              >
                {product.short_description || product.description}
              </motion.p>

              {/* Primary Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#checkout-section"
                  className="inline-flex items-center space-x-2 bg-[#E5A83B] hover:bg-[#D4972A] text-white font-bold px-7 py-3.5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 text-sm uppercase tracking-wider"
                >
                  <span>BUY NOW • KSH {Number(product.price).toLocaleString()}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#specifications-tabs"
                  className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-6 py-3.5 rounded-lg transition-colors text-sm uppercase tracking-wider"
                >
                  <span>VIEW SPECIFICATIONS</span>
                </a>
              </div>
            </div>

            {/* Right Column (5 cols): 2x2 Dark Navy Proof Cards with Concentric Textures */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative bg-[#091836] border border-[#162D58] rounded-xl p-5 sm:p-6 text-white overflow-hidden shadow-md flex flex-col justify-between min-h-[140px]">
                {/* Concentric Wave Texture */}
                <svg
                  className="absolute -top-6 -right-6 w-36 h-36 opacity-25 text-blue-400 pointer-events-none"
                  fill="none"
                  viewBox="0 0 100 100"
                >
                  <circle cx="100" cy="0" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
                  <circle cx="100" cy="0" r="52" stroke="currentColor" strokeWidth="2" />
                  <circle cx="100" cy="0" r="75" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                </svg>

                <div className="text-3xl sm:text-4xl font-black text-[#E5A83B] mb-2 tracking-tight">
                  100%
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                    Full Codebase
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                    Uncompressed production source code included.
                  </p>
                </div>
              </div>

              <div className="relative bg-[#091836] border border-[#162D58] rounded-xl p-5 sm:p-6 text-white overflow-hidden shadow-md flex flex-col justify-between min-h-[140px]">
                <svg
                  className="absolute -top-6 -right-6 w-36 h-36 opacity-25 text-blue-400 pointer-events-none"
                  fill="none"
                  viewBox="0 0 100 100"
                >
                  <circle cx="100" cy="0" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
                  <circle cx="100" cy="0" r="52" stroke="currentColor" strokeWidth="2" />
                  <circle cx="100" cy="0" r="75" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                </svg>

                <div className="text-3xl sm:text-4xl font-black text-[#E5A83B] mb-2 tracking-tight">
                  &lt; 5s
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                    Instant Delivery
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                    Automated token link dispatched to your inbox.
                  </p>
                </div>
              </div>

              <div className="relative bg-[#091836] border border-[#162D58] rounded-xl p-5 sm:p-6 text-white overflow-hidden shadow-md flex flex-col justify-between min-h-[140px]">
                <svg
                  className="absolute -top-6 -right-6 w-36 h-36 opacity-25 text-blue-400 pointer-events-none"
                  fill="none"
                  viewBox="0 0 100 100"
                >
                  <circle cx="100" cy="0" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
                  <circle cx="100" cy="0" r="52" stroke="currentColor" strokeWidth="2" />
                </svg>

                <div className="text-3xl sm:text-4xl font-black text-[#E5A83B] mb-2 tracking-tight">
                  M-Pesa
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                    Instant STK Push
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                    Prompt on phone &amp; card via Paystack.
                  </p>
                </div>
              </div>

              <div className="relative bg-[#091836] border border-[#162D58] rounded-xl p-5 sm:p-6 text-white overflow-hidden shadow-md flex flex-col justify-between min-h-[140px]">
                <svg
                  className="absolute -top-6 -right-6 w-36 h-36 opacity-25 text-blue-400 pointer-events-none"
                  fill="none"
                  viewBox="0 0 100 100"
                >
                  <circle cx="100" cy="0" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
                  <circle cx="100" cy="0" r="52" stroke="currentColor" strokeWidth="2" />
                </svg>

                <div className="text-3xl sm:text-4xl font-black text-[#E5A83B] mb-2 tracking-tight">
                  7-Day
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                    Engineer Support
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                    Setup consultation with BitWorks leads.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         2. MAIN CONTENT GRID (Gallery & Tabs + Checkout Sidebar)
         ═══════════════════════════════════════ */}
      <div id="specifications-tabs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column (8 cols): Showcase, Tabs, FAQs */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Gallery Preview Box */}
            <div className="space-y-4">
              <div className="aspect-video w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative shadow-sm">
                <img 
                  src={activeImage} 
                  alt={`${product.name} Preview`} 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-[10px] font-bold text-[#0047AB] border border-slate-200 px-3 py-1 rounded-md uppercase tracking-wider shadow-sm">
                  Product Preview
                </div>
              </div>

              {/* Thumbnails */}
              {defaultImages.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto py-1 scrollbar-none">
                  {defaultImages.map((imgUrl, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(imgUrl)}
                      className={`aspect-video w-24 rounded-xl overflow-hidden border-2 relative shrink-0 transition-all cursor-pointer
                        ${activeImage === imgUrl 
                          ? 'border-[#0047AB] ring-2 ring-blue-500/20 scale-[0.98]' 
                          : 'border-slate-200 opacity-70 hover:opacity-100 hover:scale-[1.02]'}`}
                    >
                      <img src={imgUrl} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Specifications Tabs Bento */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
              
              {/* Tabs Navigation */}
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-4">
                {[
                  { id: 'overview', label: 'Overview & Scope', icon: FileCode },
                  { id: 'deliverables', label: "What's Included", icon: Package },
                  { id: 'architecture', label: 'Architecture & Tech', icon: Terminal },
                  { id: 'faq', label: 'Delivery & FAQs', icon: HelpCircle },
                ].map((tab) => {
                  const TabIcon = tab.icon;
                  const isActive = activeTab === tab.id;

                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`rounded-xl px-4 py-2.5 text-xs font-bold transition-all cursor-pointer flex items-center gap-2
                        ${isActive 
                          ? 'bg-[#0047AB] text-white shadow-sm' 
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'}`}
                    >
                      <TabIcon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Contents */}
              <div className="min-h-48 pt-2">
                {/* Tab 1: Overview */}
                {activeTab === 'overview' && (
                  <div className="space-y-6 text-slate-600 text-sm leading-relaxed font-normal">
                    <div className="space-y-4 whitespace-pre-line">
                      {product.description || 'Full engineering specifications for this deliverable.'}
                    </div>

                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-900">Commercial Source License</h4>
                          <p className="text-[11px] text-slate-500 mt-0.5">Use across unlimited personal, startup, or client projects.</p>
                        </div>
                      </div>

                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-3">
                        <Zap className="w-4 h-4 text-[#E5A83B] shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-900">Tested in Production</h4>
                          <p className="text-[11px] text-slate-500 mt-0.5">Tested and verified in real production environments.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 2: What's Included */}
                {activeTab === 'deliverables' && (
                  <div className="space-y-6">
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">
                      Purchasing this digital asset secures all of the following verified deliverables in your package:
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {deliverables.map((item, idx) => (
                        <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5" />
                          <div>
                            <h4 className="text-xs font-bold text-slate-900">{item}</h4>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-[#0047AB] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">Instant Signed Token Dispatch</h4>
                        <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                          Your download tokens and receipt are generated directly by our Cloudflare D1/R2 backend and delivered to your inbox within seconds.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 3: Architecture & Tech */}
                {activeTab === 'architecture' && (
                  <div className="space-y-5 text-slate-700 text-xs leading-relaxed">
                    <p className="text-slate-500">
                      Technical specifications and file hierarchy for this deliverable:
                    </p>

                    <div className="bg-slate-900 rounded-xl p-4 font-mono text-[11px] text-slate-300 space-y-1.5 overflow-x-auto whitespace-pre">
                      <div className="text-blue-400 font-bold">// Package File Structure Overview</div>
                      {fileStructure}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
                      {Object.entries(techStack).map(([key, val], idx) => (
                        <div key={idx} className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-left">
                          <span className="text-[10px] text-slate-400 block font-mono uppercase tracking-wider">{key}</span>
                          <span className="font-bold text-slate-900 text-xs mt-0.5 block">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tab 4: Delivery & FAQs */}
                {activeTab === 'faq' && (
                  <div className="space-y-3">
                    {faqs.map((faq, idx) => (
                      <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50">
                        <button
                          onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                          className="w-full px-5 py-3.5 flex items-center justify-between text-left transition-colors cursor-pointer focus:outline-none"
                        >
                          <span className="text-xs font-bold text-slate-900">{faq.q}</span>
                          <span className="text-slate-500 font-bold text-sm">{openFaq === idx ? '−' : '+'}</span>
                        </button>
                        {openFaq === idx && (
                          <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed font-normal border-t border-slate-200/60 pt-3 bg-white">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Right Column (4 cols): Sticky Checkout & Purchasing Card */}
          <div id="checkout-section" className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            
            {/* Purchase Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-5 relative">
              
              {/* Pricing Display */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                  Investment Value
                </span>
                <div className="text-3xl sm:text-4xl font-black text-[#0B1B3D] tracking-tight">
                  Ksh {Number(product.price).toLocaleString()}
                </div>
                <div className="pt-2 flex items-center gap-2">
                  <span className="inline-block px-2.5 py-0.5 bg-blue-50 border border-blue-200 text-[#0047AB] text-[10px] font-bold uppercase tracking-wider rounded-md">
                    One-Time Purchase
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">Full Commercial Rights</span>
                </div>
              </div>

              <div className="h-px bg-slate-100"></div>

              {/* Package Specs */}
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Payload Type</span>
                  <span className="font-semibold text-slate-800 bg-slate-50 px-2 py-0.5 rounded border border-slate-200 text-[10px]">
                    {getFormat(product.file_url)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Delivery Status</span>
                  <span className="font-bold text-emerald-600 flex items-center gap-1.5 text-[11px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    Instant Email Dispatch
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">License</span>
                  <span className="font-semibold text-slate-800 text-[11px]">Unlimited Commercial Projects</span>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="text-xs text-red-600 bg-red-50 border border-red-200 p-3 rounded-lg font-medium leading-relaxed">
                  {error}
                </div>
              )}

              {/* Checkout Form */}
              <form onSubmit={handleCheckoutSubmit} className="space-y-4 pt-1">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                    Your Delivery Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. name@company.co.ke"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0047AB] focus:ring-1 focus:ring-[#0047AB] transition-all font-mono"
                  />
                  <span className="text-[10px] text-slate-500 block leading-normal mt-1">
                    Your download token and invoice will be dispatched here immediately.
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={checkoutLoading}
                  className="w-full py-3.5 bg-[#E5A83B] hover:bg-[#D4972A] text-white font-bold text-xs tracking-wider uppercase rounded-lg shadow-sm transition-all duration-300 hover:shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {checkoutLoading ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-2 border-t-white animate-spin"></div>
                      <span>Connecting Gateway...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" />
                      <span>Pay Ksh {Number(product.price).toLocaleString()}</span>
                    </>
                  )}
                </button>
              </form>

              {/* Security Badges */}
              <div className="text-center space-y-1.5 pt-2 border-t border-slate-100">
                <p className="text-[10px] text-slate-500 flex items-center justify-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Supports M-Pesa STK Push &amp; Cards via Paystack</span>
                </p>
                <p className="text-[10px] text-slate-400 flex items-center justify-center gap-1.5">
                  <Lock className="w-3 h-3 text-[#0047AB]" />
                  <span>256-Bit SSL Encrypted Checkout</span>
                </p>
              </div>
            </div>

            {/* Engineer Support Guarantee Card (Navy #091836 matching ProjectDetailClient) */}
            <div className="relative bg-[#091836] border border-[#162D58] rounded-xl p-5 text-white overflow-hidden shadow-md space-y-3">
              <Sparkles className="w-6 h-6 text-[#E5A83B] animate-pulse" />
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-100">
                BitWorks Implementation Guarantee
              </h4>
              <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
                Need help deploying this codebase or configuring Safaricom M-Pesa API credentials? Email us at hello@bitworkske.com for direct setup assistance.
              </p>
            </div>

          </div>

        </div>

        {/* ═══════════════════════════════════════
           3. RELATED PRODUCTS RECOMMENDATION GRID
           ═══════════════════════════════════════ */}
        {relatedProducts.length > 0 && (
          <div className="pt-16 mt-16 border-t border-slate-200 space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider">
                  Resource Catalog
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-[#0B1B3D] tracking-tight uppercase mt-1">
                  More Production Boilerplates &amp; Assets
                </h3>
              </div>
              <Link 
                href="/shop" 
                className="text-xs font-bold text-[#0047AB] hover:text-blue-800 flex items-center gap-1 uppercase tracking-wider transition-colors"
              >
                Browse All <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((p) => {
                const pImages = parseProductImages(p.images || p.image_url);
                const pCover = pImages[0] || 'https://images.unsplash.com/photo-1563013544-824ae1d704d3?w=800&auto=format&fit=crop&q=80';
                const PIcon = getCategoryIcon(p.category);

                return (
                  <Link key={p.id} href={`/shop/${p.slug}`}>
                    <div className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 overflow-hidden flex flex-col h-[340px] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                      <div className="h-40 w-full overflow-hidden bg-slate-100 relative">
                        <img 
                          src={pCover} 
                          alt={p.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur text-[9px] font-bold uppercase tracking-wider text-[#0047AB] border border-slate-200">
                          <PIcon className="w-3 h-3 text-[#0047AB]" />
                          {p.category}
                        </span>
                      </div>
                      
                      <div className="p-5 flex flex-col justify-between flex-1 bg-white">
                        <div className="space-y-1.5">
                          <h4 className="text-sm font-bold text-[#0B1B3D] group-hover:text-[#0047AB] transition-colors line-clamp-1">
                            {p.name}
                          </h4>
                          <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed font-normal">
                            {p.short_description || p.description}
                          </p>
                        </div>
                        
                        <div className="flex items-center justify-between border-t border-slate-100 pt-3 mt-3">
                          <span className="text-sm font-black text-[#0B1B3D]">
                            KSh {Number(p.price).toLocaleString()}
                          </span>
                          <span className="text-[10px] font-bold text-[#0047AB] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                            View Specs <ArrowRight className="w-3 h-3" />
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

      </div>
    </div>
  );
}
