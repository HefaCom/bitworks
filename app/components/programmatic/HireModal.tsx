'use client';

import React, { useState, useEffect } from 'react';
import { X, Send, MessageSquare, Phone, CheckCircle2, ShieldCheck, Clock, ArrowRight, Loader2, Lock } from 'lucide-react';

export interface HireModalContext {
  title: string;
  category?: string;
  entityName?: string;
  defaultService?: string;
  defaultBudget?: string;
  suggestedScope?: string;
}

interface HireModalProps {
  isOpen: boolean;
  onClose: () => void;
  context?: HireModalContext;
  region?: 'us' | 'uk';
}

export default function HireModal({ isOpen, onClose, context, region }: HireModalProps) {
  const defaultBudget =
    region === 'us'
      ? '$2,000 - $5,000'
      : region === 'uk'
      ? '£1,500 - £4,000'
      : 'KSh 50,000 – 150,000';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: context?.defaultService || context?.category || 'Custom Software Development',
    timeline: 'Within 2 Weeks',
    budget: defaultBudget,
    message: '',
    website_url: '', // honeypot
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Update service context cleanly when modal opens
  useEffect(() => {
    if (context) {
      setFormData((prev) => ({
        ...prev,
        service: context.defaultService || context.category || prev.service,
        budget: context.defaultBudget || prev.budget,
        message: context.suggestedScope ? context.suggestedScope : prev.message,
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

  const phoneDisplay = '+254 707 615 535';
  const phoneTel = '+254707615535';

  const regionTag = region ? region.toUpperCase() : 'GLOBAL';
  const cleanTechTitle = context?.title || 'Dedicated Software Engineering';
  const whatsappMessage = encodeURIComponent(
    `Hello BitWorks! [${regionTag}] I would like to hire your engineers to help with our project: ${cleanTechTitle}.`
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
        body: JSON.stringify({
          ...formData,
          message: `[${regionTag} Lead - Modal: ${cleanTechTitle}]\nCompany: ${formData.company}\nTimeline: ${formData.timeline}\nBudget: ${formData.budget}\nDetails: ${formData.message || 'No additional details provided'}`,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit inquiry.');
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMessage(err.message || 'An unexpected error occurred. Please message us on WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/70 backdrop-blur-sm transition-all duration-200"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hire-modal-title"
        className="relative w-full sm:max-w-xl bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[90vh] animate-in slide-in-from-bottom sm:zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Clean, Human, Agency Caliber */}
        <div className="px-5 py-4 sm:px-7 sm:py-5 border-b border-slate-100 flex items-start justify-between bg-white shrink-0">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF9900] mb-0.5">
              Free Technical Consultation
            </div>
            <h3 id="hire-modal-title" className="text-lg sm:text-xl font-black uppercase text-[#061838] tracking-tight">
              {cleanTechTitle}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Tell us about your project. A senior solutions architect will respond within 2 hours.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal dialog"
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors shrink-0 ml-3"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-4">
          {submitted ? (
            <div className="text-center py-8 sm:py-10 space-y-4">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-1">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-black uppercase text-[#061838]">Request Received!</h4>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you! Our engineering team has received your inquiry. We typically review requirements and respond in under 2 hours during active business hours.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp Now</span>
                </a>
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-bold text-xs uppercase tracking-wider transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Direct Reach Alternative (Clean & Non-Intrusive) */}
              <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#f0f5ff] border border-blue-100 rounded-lg text-xs text-slate-700">
                <span className="font-medium text-[11px] sm:text-xs">Need immediate support?</span>
                <div className="flex items-center space-x-3 text-[11px] sm:text-xs">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 hover:text-emerald-800 font-bold flex items-center space-x-1"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <span className="text-blue-200">|</span>
                  <a
                    href={`tel:${phoneTel}`}
                    className="text-blue-700 hover:text-blue-900 font-bold flex items-center space-x-1"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Us</span>
                  </a>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-3.5">
                {errorMessage && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs leading-relaxed">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="modal-name" className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      required
                      placeholder="e.g. David Miller"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF9900] focus:ring-1 focus:ring-[#FF9900] transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="modal-email" className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Work Email *
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      required
                      placeholder="e.g. david@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF9900] focus:ring-1 focus:ring-[#FF9900] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="modal-phone" className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      required
                      placeholder={
                        region === 'us'
                          ? 'e.g. +1 415 555 0192'
                          : region === 'uk'
                          ? 'e.g. +44 7700 900123'
                          : 'e.g. +254 7XX XXX XXX'
                      }
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF9900] focus:ring-1 focus:ring-[#FF9900] transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="modal-company" className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Company Name (Optional)
                    </label>
                    <input
                      id="modal-company"
                      type="text"
                      placeholder="e.g. Acme Tech Inc"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF9900] focus:ring-1 focus:ring-[#FF9900] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="modal-timeline" className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Estimated Timeline
                    </label>
                    <select
                      id="modal-timeline"
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#FF9900] focus:ring-1 focus:ring-[#FF9900] transition-all"
                    >
                      <option value="Immediate (This Week)">Immediate (This Week)</option>
                      <option value="Within 2 Weeks">Within 2 Weeks</option>
                      <option value="1 Month">1 Month</option>
                      <option value="Exploring Options">Exploring Options</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="modal-budget" className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Target Budget Range
                    </label>
                    <select
                      id="modal-budget"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#FF9900] focus:ring-1 focus:ring-[#FF9900] transition-all"
                    >
                      {context?.defaultBudget && (
                        <option value={context.defaultBudget}>{context.defaultBudget} (Selected Plan)</option>
                      )}
                      {region === 'us' ? (
                        <>
                          <option value="$2,000 - $5,000">$2,000 - $5,000 (Starter)</option>
                          <option value="$5,000 - $15,000">$5,000 - $15,000 (Growth)</option>
                          <option value="$15,000 - $35,000">$15,000 - $35,000 (Scale)</option>
                          <option value="$35,000+">$35,000+ (Enterprise Contract)</option>
                        </>
                      ) : region === 'uk' ? (
                        <>
                          <option value="£1,500 - £4,000">£1,500 - £4,000 (Starter)</option>
                          <option value="£4,000 - £12,000">£4,000 - £12,000 (Growth)</option>
                          <option value="£12,000 - £25,000">£12,000 - £25,000 (Scale)</option>
                          <option value="£25,000+">£25,000+ (Enterprise Contract)</option>
                        </>
                      ) : (
                        <>
                          <option value="Under KSh 50,000">Under KSh 50,000</option>
                          <option value="KSh 50,000 – 150,000">KSh 50,000 – 150,000 (Starter)</option>
                          <option value="KSh 150,000 – 500,000">KSh 150,000 – 500,000 (Professional)</option>
                          <option value="KSh 500,000+">KSh 500,000+ (Enterprise Scope)</option>
                          <option value="Not sure yet">Not sure yet (Exploring Options)</option>
                        </>
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="modal-message" className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Project Scope & Technical Objectives (Optional)
                  </label>
                  <textarea
                    id="modal-message"
                    rows={3}
                    placeholder="Tell us about the features, technical stacks, or deadlines you're targeting..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF9900] focus:ring-1 focus:ring-[#FF9900] transition-all resize-none"
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 bg-[#FF9900] hover:bg-[#ea8800] disabled:opacity-50 text-white rounded-lg font-black uppercase tracking-wider text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 mt-2 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Your Request...</span>
                    </>
                  ) : (
                    <>
                      <span>Request Free Consultation</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {/* Trust Footer */}
                <div className="pt-2 text-center text-[11px] text-slate-500 flex items-center justify-center space-x-2">
                  <Lock className="w-3 h-3 text-slate-400" />
                  <span>Strict NDA Protected • 14-Day Risk-Free Trial • 2-Hour Response SLA</span>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
