// app/shop/success/page.tsx
'use client';

import React, { useEffect, useState, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import {
  CheckCircle2,
  ArrowRight,
  Download,
  Mail,
  ArrowLeft,
  Calendar,
  BookOpen,
  Code,
  Package,
  Copy,
  Check,
  RefreshCw,
  AlertTriangle,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  MessageSquare,
} from 'lucide-react';
import Link from 'next/link';
import { BUSINESS_INFO } from '@/lib/business-info';

interface VerifiedOrderPayload {
  order: {
    reference: string;
    email: string;
    customerName?: string;
    amount: number;
    currency: string;
    channel: string;
    paidAt: string;
    status: string;
    productId: string;
  };
  product: {
    name: string;
    slug: string;
    category: string;
    shortDescription: string;
    fileUrl: string;
    hasValidFileUrl: boolean;
    deliverables: string[];
    instructions: string;
    actionLabel: string;
  };
  delivery: {
    emailSent: boolean;
    emailError?: string;
    recipientEmail: string;
    resent?: boolean;
  };
}

function getCategoryIcon(category?: string) {
  if (category === 'Developer Kits') return Code;
  if (category === 'Business Templates') return Calendar;
  if (category === 'E-Books') return BookOpen;
  return Package;
}

function formatPaymentChannel(channel?: string): string {
  const c = (channel || '').toLowerCase().trim();
  if (c === 'mobile_money' || c === 'mpesa') return 'M-Pesa / Mobile Money';
  if (c === 'card') return 'Card (Visa / Mastercard)';
  if (c === 'bank' || c === 'bank_transfer') return 'Bank Transfer';
  return 'Paystack';
}

function SuccessPageContent() {
  const searchParams = useSearchParams();
  const productId = searchParams?.get('product_id') || '';
  const reference = searchParams?.get('reference') || searchParams?.get('trxref') || '';

  const [verifying, setVerifying] = useState<boolean>(Boolean(reference));
  const [verificationError, setVerificationError] = useState('');
  const [verifiedData, setVerifiedData] = useState<VerifiedOrderPayload | null>(null);

  const [resending, setResending] = useState(false);
  const [resendFeedback, setResendFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const verifyOrder = useCallback(
    async (resend = false) => {
      if (!reference) {
        setVerifying(false);
        return;
      }

      if (resend) {
        setResending(true);
        setResendFeedback(null);
      } else {
        setVerifying(true);
        setVerificationError('');
      }

      try {
        const res = await fetch('/api/order-verify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ reference, productId, resend }),
        });

        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Failed to verify transaction.');
        }

        setVerifiedData({
          order: data.order,
          product: data.product,
          delivery: data.delivery,
        });

        if (resend) {
          if (data.delivery?.emailSent) {
            setResendFeedback({
              type: 'success',
              message: `Delivery email dispatched to ${data.delivery.recipientEmail}. Please check your inbox and spam folder.`,
            });
          } else {
            setResendFeedback({
              type: 'error',
              message:
                data.delivery?.emailError ||
                'Email dispatch could not be completed. Use the direct download button below or contact support.',
            });
          }
        }
      } catch (err: any) {
        console.error('Order verification failed:', err);
        if (resend) {
          setResendFeedback({
            type: 'error',
            message: err?.message || 'Could not resend delivery email.',
          });
        } else {
          setVerificationError(err?.message || 'Error occurred during transaction validation.');
        }
      } finally {
        setVerifying(false);
        setResending(false);
      }
    },
    [reference, productId]
  );

  useEffect(() => {
    verifyOrder(false);
  }, [verifyOrder]);

  const copyToClipboard = async (value: string, type: 'ref' | 'url') => {
    try {
      await navigator.clipboard.writeText(value);
      if (type === 'ref') {
        setCopiedRef(true);
        setTimeout(() => setCopiedRef(false), 2000);
      } else {
        setCopiedUrl(true);
        setTimeout(() => setCopiedUrl(false), 2000);
      }
    } catch {
      // Clipboard API unavailable
    }
  };

  if (!reference) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 text-center space-y-5 shadow-sm">
          <div className="w-14 h-14 bg-amber-50 text-amber-600 border border-amber-200 rounded-2xl flex items-center justify-center mx-auto">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-black text-[#0B1B3D] tracking-tight">
              No Transaction Reference Found
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md mx-auto">
              This confirmation page requires a valid Paystack transaction reference. If you recently completed a purchase, check your email inbox for your official receipt and download link.
            </p>
          </div>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0047AB] hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Browse Digital Store
            </Link>
            <a
              href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent('Digital Order Delivery Support')}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              Contact Support
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (verifying) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20">
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-6 shadow-sm">
          <div className="w-14 h-14 border-4 border-slate-200 border-t-[#0047AB] rounded-full animate-spin mx-auto" />
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0047AB] bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
              Verifying Payment
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-[#0B1B3D] pt-2">
              Reconciling Your Transaction
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
              Please wait while we confirm your payment with Paystack and dispatch your digital resource to your email...
            </p>
          </div>
          <div className="text-[11px] font-mono text-slate-400 bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 inline-block">
            Reference: {reference}
          </div>
        </div>
      </div>
    );
  }

  if (verificationError || !verifiedData) {
    const whatsappSupportUrl = `${BUSINESS_INFO.socialProfiles.whatsapp}?text=${encodeURIComponent(
      `Hello BitWorks, I completed a Paystack payment (Ref: ${reference}${productId ? `, Product: ${productId}` : ''}) and need verification assistance.`
    )}`;

    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 text-center space-y-6 shadow-sm">
          <div className="w-14 h-14 bg-red-50 text-red-600 border border-red-200 rounded-2xl flex items-center justify-center mx-auto">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-red-600 bg-red-50 border border-red-200 px-3 py-1 rounded-full">
              Verification Issue
            </span>
            <h1 className="text-2xl font-black text-[#0B1B3D] pt-2">
              Unable to Verify Transaction
            </h1>
            <p className="text-xs sm:text-sm text-red-600 bg-red-50/70 border border-red-100 rounded-xl p-3 max-w-md mx-auto">
              {verificationError || 'Could not reconcile this transaction.'}
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed pt-1">
              If your M-Pesa or Card account was debited, retry verification below or share reference <span className="font-mono font-bold text-slate-700">{reference}</span> with our team for immediate fulfillment.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => verifyOrder(false)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0047AB] hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retry Verification
            </button>
            <a
              href={whatsappSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              WhatsApp Support
            </a>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Return to Shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { order, product, delivery } = verifiedData;
  const Icon = getCategoryIcon(product.category);
  const formattedDate = new Date(order.paidAt || Date.now()).toLocaleString('en-KE', {
    timeZone: 'Africa/Nairobi',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  const whatsappSupportUrl = `${BUSINESS_INFO.socialProfiles.whatsapp}?text=${encodeURIComponent(
    `Hello BitWorks, I just purchased "${product.name}" (Order Ref: ${order.reference}).`
  )}`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Hero Confirmation */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold uppercase tracking-widest text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Payment Settled &amp; Verified
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] tracking-tight">
                Thank You for Your Order!
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed">
                Your Paystack payment for <strong className="text-[#0B1B3D]">{product.name}</strong> has been reconciled. Access your digital asset below or check your inbox.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end gap-2 shrink-0 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Amount Paid
            </span>
            <span className="text-2xl font-black text-[#0B1B3D]">
              KES {Number(order.amount).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Email Delivery Status Bar */}
        <div
          className={`mt-6 rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            delivery.emailSent
              ? 'bg-emerald-50/60 border-emerald-200'
              : 'bg-amber-50/70 border-amber-200'
          }`}
        >
          <div className="flex items-start sm:items-center gap-3">
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                delivery.emailSent ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}
            >
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">
                {delivery.emailSent
                  ? `Resource & official receipt emailed to ${delivery.recipientEmail}`
                  : `Immediate access ready below — email delivery to ${delivery.recipientEmail} is pending`}
              </p>
              <p className="text-[11px] text-slate-600 mt-0.5">
                {delivery.emailSent
                  ? "Can't find the email? Check your Promotions/Spam folder or resend a fresh copy."
                  : delivery.emailError || 'Click Resend Email to retry delivery or contact support.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => verifyOrder(true)}
            disabled={resending}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-xs transition-colors shrink-0 cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${resending ? 'animate-spin' : ''}`} />
            {resending ? 'Sending...' : delivery.emailSent ? 'Resend Email' : 'Retry Email'}
          </button>
        </div>

        {resendFeedback && (
          <div
            className={`mt-3 rounded-lg px-4 py-2.5 text-xs font-medium border ${
              resendFeedback.type === 'success'
                ? 'bg-blue-50 border-blue-200 text-[#0047AB]'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {resendFeedback.message}
          </div>
        )}
      </div>

      {/* Main 2-Column Delivery & Receipt Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (7 cols): Resource Access & Deliverables */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-6 shadow-sm">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200 text-[#0047AB] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#0047AB] uppercase tracking-wider block">
                    {product.category}
                  </span>
                  <h2 className="text-lg font-black text-[#0B1B3D] leading-snug">
                    {product.name}
                  </h2>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-700 shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Commercial License
              </span>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Access &amp; Setup Instructions
              </span>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {product.instructions}
              </p>
            </div>

            {product.hasValidFileUrl ? (
              <div className="space-y-3">
                <a
                  href={product.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#0047AB] hover:bg-blue-700 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-sm hover:shadow"
                >
                  <Download className="w-4 h-4" />
                  <span>{product.actionLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                <div className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
                  <span className="text-[11px] font-mono text-slate-600 truncate">
                    {product.fileUrl}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(product.fileUrl, 'url')}
                    className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#0047AB] hover:text-blue-800 shrink-0 cursor-pointer"
                  >
                    {copiedUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedUrl ? 'Copied' : 'Copy Link'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4" />
                  Priority Engineering Dispatch
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Your payment is settled and confirmed. Our Nairobi engineering team has been alerted to send your package for reference <span className="font-mono font-bold">{order.reference}</span>. For instant priority handoff, message us on WhatsApp or email.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={whatsappSupportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Message on WhatsApp
                  </a>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(`Order Fulfillment: ${order.reference}`)}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-bold"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Email Support
                  </a>
                </div>
              </div>
            )}

            {product.deliverables.length > 0 && (
              <div className="pt-2 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1B3D]">
                  Included Deliverables
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-xs font-medium text-slate-700 leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (5 cols): Official Receipt & 7-Day Support */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-black uppercase tracking-wider text-[#0B1B3D]">
                Official Order Receipt
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                Paid
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Order Reference</span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(order.reference, 'ref')}
                  className="inline-flex items-center gap-1.5 font-mono font-bold text-[#0B1B3D] hover:text-[#0047AB] cursor-pointer"
                  title="Copy transaction reference"
                >
                  <span>{order.reference}</span>
                  {copiedRef ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Buyer Email</span>
                <span className="font-semibold text-slate-800 truncate max-w-[200px]">
                  {order.email}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Payment Method</span>
                <span className="font-semibold text-slate-800">
                  {formatPaymentChannel(order.channel)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Date &amp; Time</span>
                <span className="font-semibold text-slate-800">{formattedDate} EAT</span>
              </div>

              <div className="border-t border-dashed border-slate-200 pt-3 flex items-center justify-between">
                <span className="font-bold text-slate-900">Total Settled</span>
                <span className="text-lg font-black text-emerald-700">
                  {order.currency} {Number(order.amount).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-[#091836] border border-[#162D58] rounded-2xl p-6 text-white space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-[#E5A83B]">
              <Sparkles className="w-4 h-4" />
              <span className="text-[11px] font-bold uppercase tracking-widest">
                7-Day Implementation Support
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Need help configuring environment secrets, deploying to production, or customizing your package? Our Nairobi engineering team is available to assist.
            </p>
            <div className="pt-1 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(`Setup Support: ${product.name} (${order.reference})`)}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E5A83B] hover:bg-[#D4972A] text-white font-bold text-[11px] uppercase tracking-wider transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                Email Engineers
              </a>
              <a
                href={whatsappSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-[11px] uppercase tracking-wider transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Navigation Links */}
      <div className="pt-2 flex items-center justify-center gap-6">
        <Link
          href="/shop"
          className="text-xs font-bold text-slate-500 hover:text-[#0B1B3D] flex items-center gap-1.5 group transition-colors"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          Return to Shop
        </Link>
        <span className="text-slate-300">|</span>
        <Link
          href="/"
          className="text-xs font-bold text-[#0047AB] hover:text-blue-800 flex items-center gap-1.5 group transition-colors"
        >
          Back to Homepage
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}

export default function ShopSuccessPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navigation />
      <main className="pt-28 sm:pt-32 pb-20">
        <Suspense
          fallback={
            <div className="h-64 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-[#0047AB] animate-spin" />
            </div>
          }
        >
          <SuccessPageContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
