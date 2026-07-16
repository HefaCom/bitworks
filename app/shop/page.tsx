// app/shop/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { fetchFromApi } from '@/lib/api-client';
import { initializePayment } from '../actions/paystack';
import { 
  ShoppingBag, 
  Code, 
  BookOpen, 
  Calendar, 
  Check, 
  CreditCard,
  X,
  Cpu,
  ArrowRight
} from 'lucide-react';

const categoryIcons: Record<string, any> = {
  'Developer Kits': Code,
  'Business Templates': Calendar,
  'E-Books': BookOpen
};

export default function ShopPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  
  // Checkout Form
  const [email, setEmail] = useState('');
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [error, setError] = useState('');

  // Fallback products if DB is empty/loading fails
  const fallbackProducts = [
    {
      id: 1,
      name: 'M-Pesa API Integration Boilerplate',
      slug: 'mpesa-boilerplate',
      price: 6400,
      description: 'Clean, production-ready Next.js & React Native code to trigger STK Push payments, verify signatures, and receive webhooks.',
      category: 'Developer Kits'
    },
    {
      id: 2,
      name: 'Kenyan SME Growth OS (Notion Template)',
      slug: 'sme-notion-os',
      price: 2500,
      description: 'All-in-one Notion workspace tailored for local businesses, featuring Sales Ledger, KRA Tax Estimator, Invoicing, and Cashflow planner.',
      category: 'Business Templates'
    },
    {
      id: 3,
      name: 'Local SEO & Google Business Profile Blueprint',
      slug: 'local-seo-blueprint',
      price: 1200,
      description: 'Step-by-step PDF playbook showing how to optimize your Nairobi/Kenyan local business for Google Map packs and ranking.',
      category: 'E-Books'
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

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setCheckoutLoading(true);
    setError('');

    try {
      const { authorizationUrl } = await initializePayment({
        email,
        amountKsh: selectedProduct.price,
        productId: selectedProduct.slug
      });

      // Redirect user to Paystack checkout hosted gateway
      window.location.href = authorizationUrl;
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Decryption channel error: Paystack handshake failed.');
      setCheckoutLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 mt-20">
      <Navigation />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
        
        {/* Header Hook */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[10px] font-bold uppercase tracking-wider text-blue-600 border border-blue-100">
            <ShoppingBag className="w-3 h-3" />
            Digital Resource Hub
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900">
            High-Value Digital Assets Built for Growth
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed font-light">
            Skip weeks of coding and planning. Download ready-made boilerplates, systems, and guidelines vetted by BitWorks engineers to scale your operations.
          </p>
        </div>

        {/* Store Grid */}
        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-blue-500/20 border-t-2 border-t-blue-500 animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => {
              const Icon = categoryIcons[product.category] || Code;
              return (
                <div 
                  key={product.id}
                  className="bg-white rounded-3xl border border-gray-100 hover:border-gray-200 p-8 flex flex-col justify-between h-[360px] shadow-sm hover:shadow-md transition-all duration-300 group"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        {product.category}
                      </span>
                    </div>

                    {/* Title & Desc */}
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                      {product.description}
                    </p>
                  </div>

                  {/* Pricing Footer */}
                  <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Investment</span>
                      <span className="text-xl font-black text-gray-900">
                        Ksh {product.price.toLocaleString()}
                      </span>
                    </div>
                    
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#0047AB] hover:bg-blue-600 text-white font-bold text-xs tracking-wider transition-all cursor-pointer shadow-lg shadow-blue-500/10 hover:translate-x-0.5"
                    >
                      Instant Purchase
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </main>

      {/* Checkout Dialog Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedProduct(null)}></div>
          
          <div className="bg-white rounded-3xl border border-gray-100 p-8 w-full max-w-md relative z-10 shadow-2xl animate-fade-in space-y-6">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-md">
                Secure Checkout
              </span>
              <h3 className="text-xl font-bold text-gray-900 pt-1">{selectedProduct.name}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{selectedProduct.description}</p>
            </div>

            {/* Price review */}
            <div className="p-4 bg-gray-50 rounded-2xl flex justify-between items-center">
              <span className="text-xs font-bold text-gray-500">Price (Paystack checkout)</span>
              <span className="text-md font-black text-gray-900">Ksh {selectedProduct.price.toLocaleString()}</span>
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-xs text-red-500 bg-red-50 border border-red-100 p-3 rounded-xl font-medium">
                {error}
              </p>
            )}

            {/* Form */}
            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Your Delivery Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.co.ke"
                  required
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs text-gray-900 focus:outline-none focus:border-[#0047AB] focus:ring-1 focus:ring-[#0047AB] transition-all"
                />
                <span className="text-[9px] text-gray-400 block leading-tight">Your download link and invoices will be sent to this email.</span>
              </div>

              <button
                type="submit"
                disabled={checkoutLoading}
                className="w-full py-3.5 bg-[#0047AB] hover:bg-blue-600 text-white font-bold text-xs tracking-wider rounded-xl transition-all shadow-lg shadow-blue-500/10 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {checkoutLoading ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-2 border-t-white animate-spin"></div>
                    Connecting Paystack...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    Pay Ksh {selectedProduct.price.toLocaleString()}
                  </>
                )}
              </button>
            </form>

            <div className="text-center">
              <p className="text-[9px] text-gray-400 font-mono flex items-center justify-center gap-1">
                <Cpu className="w-3 h-3 text-emerald-500" />
                M-Pesa and Card payments processed securely by Paystack.
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
