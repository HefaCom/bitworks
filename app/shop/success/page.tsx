// app/shop/success/page.tsx
'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import { 
  CheckCircle, 
  ArrowRight, 
  Download, 
  Mail, 
  ArrowLeft,
  Calendar,
  BookOpen,
  Code
} from 'lucide-react';
import Link from 'next/link';

function SuccessPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const productId = searchParams.get('product_id') || '';

  const getProductDetails = () => {
    switch (productId) {
      case 'mpesa-boilerplate':
        return {
          name: 'M-Pesa API Integration Boilerplate',
          downloadUrl: '#', // In reality, we trigger direct secure download or send them to GitHub
          instructions: 'We have initiated a GitHub repository invitation to your email. Check your inbox to accept and access the codebase.',
          icon: Code
        };
      case 'sme-notion-os':
        return {
          name: 'Kenyan SME Growth OS (Notion Template)',
          downloadUrl: 'https://notion.so/templates/sme-growth-os', // Duplication link
          instructions: 'Click the download button to duplicate the workspace. Make sure to choose "Duplicate" in the top-right of the Notion page.',
          icon: Calendar
        };
      case 'local-seo-blueprint':
        return {
          name: 'Local SEO & Google Business Profile Blueprint',
          downloadUrl: '#',
          instructions: 'Your PDF copy is ready. Click below to download directly, or check your email for the persistent link.',
          icon: BookOpen
        };
      default:
        return {
          name: 'Digital Assets Package',
          downloadUrl: '#',
          instructions: 'Your purchase was settled successfully. Please check your email for download details and license keys.',
          icon: CheckCircle
        };
    }
  };

  const product = getProductDetails();
  const Icon = product.icon;

  return (
    <main className="max-w-xl mx-auto px-4 pt-16 pb-24 text-center space-y-8 animate-fade-in mt-20">
      
      {/* Visual Indicator */}
      <div className="relative w-20 h-20 mx-auto">
        <div className="absolute inset-0 bg-emerald-500/10 rounded-full animate-ping pointer-events-none"></div>
        <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center border border-emerald-100 shadow-sm relative">
          <CheckCircle className="w-10 h-10" />
        </div>
      </div>

      {/* Heading */}
      <div className="space-y-3">
        <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
          Payment Settled
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 pt-1">
          Thank You for Your Order!
        </h1>
        <p className="text-xs text-gray-500 max-w-sm mx-auto">
          Your transaction reference was successfully reconciled by Paystack.
        </p>
      </div>

      {/* Product Detail Box */}
      <div className="p-6 border border-gray-100 rounded-3xl bg-white space-y-4 shadow-sm text-left">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Purchased Resource</span>
            <h3 className="text-sm font-bold text-gray-900 leading-tight">{product.name}</h3>
          </div>
        </div>
        
        <p className="text-xs text-gray-500 leading-relaxed bg-gray-50 p-4 rounded-2xl border border-gray-100">
          {product.instructions}
        </p>

        {/* Action Button */}
        {product.downloadUrl !== '#' ? (
          <a
            href={product.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#0047AB] hover:bg-blue-600 text-white font-bold text-xs tracking-wider transition-all shadow-md shadow-blue-500/10 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Access Product Template
          </a>
        ) : (
          <div className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600/10 border border-emerald-500/20 text-emerald-600 font-bold text-xs tracking-wider">
            <Mail className="w-4 h-4" />
            Delivery Dispatched via Email
          </div>
        )}
      </div>

      {/* Return Links */}
      <div className="pt-4 flex items-center justify-center gap-6">
        <Link 
          href="/shop"
          className="text-xs font-bold text-gray-400 hover:text-gray-900 flex items-center gap-1 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          Return to Shop
        </Link>
        <span className="text-gray-300">|</span>
        <Link 
          href="/"
          className="text-xs font-bold text-blue-600 hover:text-blue-500 flex items-center gap-1 group"
        >
          Back to Homepage
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

    </main>
  );
}

export default function ShopSuccessPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 mt-20">
      <Navigation />
      <Suspense fallback={
        <div className="h-64 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-blue-500/20 border-t-2 border-t-blue-500 animate-spin"></div>
        </div>
      }>
        <SuccessPageContent />
      </Suspense>
      <Footer />
    </div>
  );
}
