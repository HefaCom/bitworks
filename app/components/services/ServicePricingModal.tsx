'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import {
  X,
  CheckCircle,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Lock,
  Clock,
  Send,
  Loader2,
  ChevronDown,
  MessageSquare,
  Building2,
  Globe,
  Sparkles,
  Phone,
  Layers,
  Code,
  Smartphone,
  BarChart3,
  Users,
  Search,
  Cloud,
  Server,
  TrendingUp,
} from 'lucide-react';
import { services, getServiceById, Service } from '../../data/services';
import { formatPriceForPath, getCurrencyFromPath } from '../../utils/currency';

export interface ServicePricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
  initialPlan?: string;
}

export default function ServicePricingModal({
  isOpen,
  onClose,
  initialServiceId,
  initialPlan,
}: ServicePricingModalProps) {
  const pathname = usePathname();
  // Available services list for quick navigation
  const serviceOptions = useMemo(() => {
    return services.map((s) => ({
      id: s.id,
      title: s.title,
      color: s.color,
    }));
  }, []);

  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId || services[0]?.id || 'custom-software-development'
  );
  const [selectedPlanName, setSelectedPlanName] = useState<string>(initialPlan || '');
  const [showInquiryForm, setShowInquiryForm] = useState(false);

  // Form state for instant quote inquiry
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    timeline: 'Within 2–4 Weeks',
    scopeNotes: '',
    honeypot: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Sync initial service & plan when modal opens or props change
  useEffect(() => {
    if (initialServiceId) {
      const resolved = getServiceById(initialServiceId);
      if (resolved) {
        setSelectedServiceId(resolved.id);
      }
    }
    if (initialPlan) {
      setSelectedPlanName(initialPlan);
    }
  }, [initialServiceId, initialPlan, isOpen]);

  // Current active service object
  const currentService: Service = useMemo(() => {
    return getServiceById(selectedServiceId) || services[0];
  }, [selectedServiceId]);

  // Handle ESC key and scroll locking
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

  const handleSelectPlan = (planName: string) => {
    setSelectedPlanName(planName);
    setShowInquiryForm(true);
  };

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return; // bot detection

    setLoading(true);
    setErrorMessage('');

    try {
      const activeCurrency = getCurrencyFromPath(pathname);
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        service: currentService.title,
        plan: selectedPlanName || 'Custom Scope',
        currency: activeCurrency,
        timeline: formData.timeline,
        message: `[Pricing Modal Inquiry] Service: ${currentService.title} | Plan: ${
          selectedPlanName || 'General'
        } (${activeCurrency}) | Timeline: ${formData.timeline} | Scope: ${formData.scopeNotes}`,
      };

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error('Failed to submit consultation request. Please try again.');
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMessage(err.message || 'Something went wrong. Please reach us directly.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-5xl bg-white rounded-2xl md:rounded-3xl shadow-2xl border border-gray-100 overflow-hidden z-10 flex flex-col max-h-[92vh]"
        >
          {/* Top Bar Header */}
          <div className="bg-gradient-to-r from-[#1C1C1C] via-[#242424] to-[#1C1C1C] text-white px-6 py-5 md:px-8 md:py-6 flex items-center justify-between border-b border-gray-800 flex-shrink-0">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#00C896] animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-300">
                  Transparent Investment Plans
                </span>
              </div>
              <h2 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
                <span>{currentService.title}</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white/10 text-white/90">
                  Pricing & Scope
                </span>
              </h2>
            </div>

            <div className="flex items-center space-x-3">
              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Sub-Header Service Switcher Bar */}
          <div className="bg-gray-50 border-b border-gray-200 px-4 md:px-8 py-3 flex items-center justify-between gap-3 overflow-x-auto hide-scrollbar flex-shrink-0">
            <div className="flex items-center space-x-2 flex-shrink-0">
              <label htmlFor="service-select" className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                Select Service:
              </label>
              <div className="relative">
                <select
                  id="service-select"
                  value={selectedServiceId}
                  onChange={(e) => {
                    setSelectedServiceId(e.target.value);
                    setShowInquiryForm(false);
                    setSelectedPlanName('');
                  }}
                  className="appearance-none bg-white border border-gray-300 text-gray-800 text-xs md:text-sm font-semibold rounded-lg pl-3 pr-8 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#0047AB] shadow-sm cursor-pointer"
                >
                  {serviceOptions.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div className="flex items-center space-x-4 text-xs text-gray-600">
              <span className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-emerald-600" /> Milestone Terms
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0047AB]" /> Guaranteed SLA
              </span>
              <span className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-purple-600" /> 100% Code Ownership
              </span>
            </div>
          </div>

          {/* Modal Scrollable Content */}
          <div className="p-4 sm:p-6 md:p-8 overflow-y-auto flex-grow space-y-6">
            {!showInquiryForm ? (
              <>
                {/* 3-Tier Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {Object.entries(currentService.pricing).map(([key, plan]) => {
                    const isPopular = 'popular' in plan && plan.popular;
                    const priceFormatted = formatPriceForPath(plan.price, pathname);

                    return (
                      <div
                        key={key}
                        className={`relative rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 border ${
                          isPopular
                            ? 'bg-gradient-to-b from-[#0047AB] to-[#003A8A] text-white border-[#0047AB] shadow-xl md:-translate-y-1'
                            : 'bg-white border-gray-200 text-gray-800 shadow-sm hover:shadow-md hover:border-gray-300'
                        }`}
                      >
                        {isPopular && (
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FFD700] text-[#1C1C1C] px-3.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider shadow-sm">
                            Most Popular
                          </div>
                        )}

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <h3 className={`text-lg font-bold ${isPopular ? 'text-white' : 'text-[#1C1C1C]'}`}>
                              {plan.name}
                            </h3>
                          </div>

                          <div className="mb-4">
                            <div
                              className={`text-2xl lg:text-3xl font-black ${
                                isPopular ? 'text-[#FFD700]' : 'text-[#0047AB]'
                              }`}
                            >
                              {priceFormatted}
                            </div>
                            <p className={`text-[11px] mt-1 ${isPopular ? 'text-white/70' : 'text-gray-400'}`}>
                              {plan.price.toLowerCase().includes('/mo')
                                ? 'Monthly retainer • No lock-in'
                                : plan.price.toLowerCase().includes('custom')
                                ? 'Full custom scope & architecture'
                                : '50% kick-off / 50% on live launch'}
                            </p>
                          </div>

                          <div className={`h-px w-full my-4 ${isPopular ? 'bg-white/15' : 'bg-gray-100'}`} />

                          <ul className="space-y-2.5 mb-6">
                            {plan.features.map((feat: string, fIdx: number) => (
                              <li key={fIdx} className="flex items-start space-x-2 text-xs">
                                <CheckCircle
                                  className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${
                                    isPopular ? 'text-[#FFD700]' : 'text-[#00C896]'
                                  }`}
                                />
                                <span className={isPopular ? 'text-white/90' : 'text-gray-600'}>
                                  {feat}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSelectPlan(plan.name)}
                          className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all shadow-sm ${
                            isPopular
                              ? 'bg-[#FFD700] text-[#1C1C1C] hover:bg-[#E6C200]'
                              : 'bg-[#1C1C1C] text-white hover:bg-[#0047AB]'
                          }`}
                        >
                          <span>Select {plan.name}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Custom Quote Banner */}
                <div className="bg-blue-50/70 border border-blue-200/80 rounded-2xl p-5 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center space-x-3.5">
                    <div className="p-3 bg-[#0047AB] text-white rounded-xl flex-shrink-0 shadow-sm">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#1C1C1C]">
                        Need a custom scope, architecture, or phased delivery?
                      </h4>
                      <p className="text-xs text-gray-600 mt-0.5">
                        We provide tailored technical roadmaps, feasibility audits, and dedicated squad pricing.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectPlan('Custom Scope')}
                    className="w-full md:w-auto px-5 py-2.5 bg-[#0047AB] text-white rounded-xl text-xs font-bold hover:bg-[#003A8A] transition-colors whitespace-nowrap shadow-sm flex items-center justify-center space-x-1.5"
                  >
                    <span>Request Custom Scope</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            ) : (
              /* Instant Scope & Consultation Request Form */
              <div className="max-w-2xl mx-auto bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <div>
                    <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider">
                      Selected: {currentService.title}
                    </span>
                    <h3 className="text-xl font-bold text-[#1C1C1C] mt-0.5">
                      Request Scope & Proposal for <span className="text-[#0047AB]">{selectedPlanName}</span>
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowInquiryForm(false)}
                    className="text-xs text-gray-500 hover:text-gray-900 underline font-medium"
                  >
                    ← Change Tier
                  </button>
                </div>

                {submitted ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-bold text-[#1C1C1C]">
                      Consultation Request Received!
                    </h4>
                    <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                      Thank you! Our lead software architect will review your {currentService.title} scope ({selectedPlanName}) and reach out via Email/WhatsApp within 2–4 business hours.
                    </p>
                    <div className="pt-4 flex items-center justify-center space-x-3">
                      <button
                        type="button"
                        onClick={onClose}
                        className="px-6 py-2.5 bg-[#1C1C1C] text-white text-xs font-bold rounded-xl hover:bg-gray-800 transition-colors"
                      >
                        Close Window
                      </button>
                      <a
                        href={`https://wa.me/254700000000?text=${encodeURIComponent(
                          `Hi BitWorks, I just requested a proposal for ${currentService.title} (${selectedPlanName}).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-2.5 bg-[#25D366] text-white text-xs font-bold rounded-xl hover:bg-[#20b858] transition-colors flex items-center space-x-1.5 shadow-sm"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitInquiry} className="space-y-4">
                    {/* Honeypot */}
                    <input
                      type="text"
                      name="website_url"
                      value={formData.honeypot}
                      onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    {errorMessage && (
                      <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          Your Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Kelvin Otieno"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          Work Email <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="kelvin@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          Phone / WhatsApp <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+254 700 000 000"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          Company / Business Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Apex Logistics Ltd"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Expected Delivery Timeline
                      </label>
                      <select
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB] bg-white"
                      >
                        <option value="Urgent (1–2 Weeks)">Urgent (1–2 Weeks)</option>
                        <option value="Standard (2–4 Weeks)">Standard (2–4 Weeks)</option>
                        <option value="Comprehensive (1–3 Months)">Comprehensive (1–3 Months)</option>
                        <option value="Exploring Feasibility">Exploring Feasibility</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Brief Project Description & Requirements
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Tell us what you are looking to build, any key features, or legacy systems to integrate..."
                        value={formData.scopeNotes}
                        onChange={(e) => setFormData({ ...formData, scopeNotes: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                      />
                    </div>

                    <div className="pt-2 flex items-center space-x-3">
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 py-3 px-6 bg-[#0047AB] hover:bg-[#003A8A] text-white text-sm font-bold rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-70 cursor-pointer"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Sending Proposal Request...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Request Proposal & Milestone Schedule</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-[11px] text-center text-gray-500 pt-1">
                      🔒 Your details are protected under NDA. No spam, guaranteed response within 2–4 hours.
                    </p>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Modal Footer Trust Bar */}
          <div className="bg-gray-100 px-6 py-3.5 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600 flex-shrink-0">
            <div className="flex items-center space-x-4">
              <span className="font-bold text-gray-800">Why BitWorks:</span>
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-[#00C896]" /> Zero hidden costs
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-[#00C896]" /> M-Pesa STK Push / Till ready
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-[#00C896]" /> Git code handover
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-gray-400">Need immediate help?</span>
              <a
                href="tel:+254700000000"
                className="font-bold text-[#0047AB] hover:underline flex items-center gap-1"
              >
                <Phone className="w-3 h-3" /> +254 (0) 700 000 000
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
