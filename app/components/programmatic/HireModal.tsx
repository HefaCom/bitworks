'use client';

import React, { useState, useEffect } from 'react';
import { X, Send, MessageSquare, Phone, CheckCircle2, ShieldCheck, Clock, ArrowRight, Loader2 } from 'lucide-react';

export interface HireModalContext {
  title: string;
  category?: string;
  entityName?: string;
  defaultService?: string;
  suggestedScope?: string;
}

interface HireModalProps {
  isOpen: boolean;
  onClose: () => void;
  context?: HireModalContext;
}

export default function HireModal({ isOpen, onClose, context }: HireModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: context?.defaultService || context?.category || 'Custom Engineering & Integration',
    timeline: 'Within 2 Weeks',
    budget: 'KES 100,000 - 300,000',
    message: context?.suggestedScope
      ? `We need engineering assistance for: ${context.title}.\n\nScope details: ${context.suggestedScope}`
      : `We need engineering assistance regarding: ${context?.title || 'Custom Development'}.`,
    website_url: '', // honeypot
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Update form message whenever context changes
  useEffect(() => {
    if (context) {
      setFormData((prev) => ({
        ...prev,
        service: context.defaultService || context.category || prev.service,
        message: context.suggestedScope
          ? `We need engineering assistance for: ${context.title}.\n\nScope details: ${context.suggestedScope}`
          : `We need engineering assistance regarding: ${context.title}.`,
      }));
    }
  }, [context]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappMessage = encodeURIComponent(
    `Hi BitWorks! I'm reviewing "${context?.title || 'your engineering services'}" on bitworkske.com and would like to hire your team for implementation.`
  );
  const whatsappUrl = `https://wa.me/254707615535?text=${whatsappMessage}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to send inquiry.');
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMessage(err.message || 'An unexpected error occurred. Please message us on WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-gray-900/75 backdrop-blur-sm transition-all duration-300">
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0047AB] to-blue-900 px-6 py-5 text-white flex items-center justify-between flex-shrink-0">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-bold uppercase tracking-wider">
                Direct Engineering Lead
              </span>
              <span className="flex items-center space-x-1 text-emerald-300 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Available Today</span>
              </span>
            </div>
            <h3 className="text-xl font-extrabold tracking-tight">
              Hire BitWorks Engineers
            </h3>
            <p className="text-xs text-blue-100 line-clamp-1 mt-0.5">
              {context?.title ? `Subject: ${context.title}` : 'Direct Senior Engineer Consultation & Fixed-Price Delivery'}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-extrabold text-gray-900">Inquiry Received!</h4>
              <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                A senior solutions architect from BitWorks has been notified and will review your technical specifications. We typically respond in under 2 hours during business hours.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold text-sm flex items-center justify-center space-x-2 transition-all shadow-md"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp Now</span>
                </a>
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full font-bold text-sm transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Quick Actions Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2 border-b border-gray-100">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 px-4 py-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-2xl text-xs font-bold transition-all shadow-sm group"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                  <span>Instant WhatsApp Chat</span>
                </a>

                <a
                  href="tel:+254707615535"
                  className="flex items-center justify-center space-x-2 px-4 py-3 bg-blue-50 hover:bg-blue-100 text-[#0047AB] border border-blue-200 rounded-2xl text-xs font-bold transition-all shadow-sm group"
                >
                  <Phone className="w-4 h-4 text-[#0047AB] group-hover:scale-110 transition-transform" />
                  <span>Call +254 707 615 535</span>
                </a>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMessage && (
                  <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs leading-relaxed">
                    {errorMessage}
                  </div>
                )}

                {/* Honeypot */}
                <input
                  type="text"
                  name="website_url"
                  value={formData.website_url}
                  onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. David Mwangi"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0047AB] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. david@company.co.ke"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0047AB] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +254 712 345 678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0047AB] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Safi Pay Ltd"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0047AB] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Estimated Timeline
                    </label>
                    <select
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0047AB] transition-all"
                    >
                      <option value="Immediate (This Week)">Immediate (This Week)</option>
                      <option value="Within 2 Weeks">Within 2 Weeks</option>
                      <option value="1 Month">1 Month</option>
                      <option value="Planning / Exploring">Planning / Exploring</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Target Budget Range
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0047AB] transition-all"
                    >
                      <option value="Under KES 100,000">Under KES 100,000 ($800)</option>
                      <option value="KES 100,000 - 300,000">KES 100,000 - 300,000 ($1k - $2.5k)</option>
                      <option value="KES 300,000 - 750,000">KES 300,000 - 750,000 ($2.5k - $6k)</option>
                      <option value="KES 750,000 - 2,000,000+">KES 750,000 - 2,000,000+ ($6k - $15k+)</option>
                      <option value="Enterprise Scope">Enterprise Custom Contract</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Project Scope / Specific Requirements *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0047AB] transition-all font-mono text-xs leading-relaxed"
                  />
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-2 pt-2 text-[11px] text-gray-500 text-center border-t border-gray-100">
                  <div className="flex items-center justify-center space-x-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0047AB]" />
                    <span>Strict NDA Protected</span>
                  </div>
                  <div className="flex items-center justify-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>2-Hour Response SLA</span>
                  </div>
                  <div className="flex items-center justify-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                    <span>Fixed-Price Milestone</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 bg-[#0047AB] hover:bg-blue-800 disabled:opacity-50 text-white rounded-full font-extrabold text-sm tracking-wide shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2 mt-4 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Technical Dossier...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Inquiry & Request Proposal</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
