'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
  Calendar,
  ArrowRight,
  ShieldCheck,
  Lock,
  Sparkles,
  ChevronDown,
  Building2,
  Globe,
  Code2,
  Cpu,
  Layers,
  HelpCircle,
  Users,
} from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { useHydration } from '../hooks/useHydration';
import { BUSINESS_INFO } from '../../lib/business-info';
import { COMPANY_STATS } from '../../lib/company-stats';
import { submitContactInquiry } from '../../lib/contact-client';
import { trackEvent, captureAttributionParams, type SegmentType } from '../../lib/analytics';
import {
  DarajaStackLogo,
  KoboOdkStackLogo,
  SecurityTlsBadge,
  ClientIpBadge,
  OdpcAwareBadge,
  MutualNdaBadge,
} from '../components/icons/PartnerLogos';
import { CertificationsMarquee } from '../components/ui/CompanyMarquee';
import HireModal, { HireModalContext } from '../components/programmatic/HireModal';

export default function ContactClient() {
  const isHydrated = useHydration();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // HireModal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<HireModalContext>({
    title: 'Schedule a 30-Min Technical Discovery',
    category: 'General Technical Inquiry',
    defaultService: 'Custom Software Development',
  });

  const triggerModal = (title: string, serviceName?: string) => {
    setModalContext({
      title,
      defaultService: serviceName || 'Custom Software Development',
      category: 'Contact Discovery Call',
    });
    setModalOpen(true);
  };

  type ContactSegment = 'ke_sme' | 'ngo_me' | 'us_uk';

  const segmentBudgets: Record<ContactSegment, { label: string; currency: 'KES' | 'USD' | 'GBP'; ranges: string[] }> = {
    ke_sme: {
      label: 'Kenya / EA Business',
      currency: 'KES',
      ranges: [
        'Under KSh 50,000',
        'KSh 50,000 – 150,000 (Starter)',
        'KSh 150,000 – 500,000 (Professional)',
        'KSh 500,000+ (Enterprise Scope)',
        'Not sure yet (Exploring Options)',
      ],
    },
    ngo_me: {
      label: 'NGO / Donor M&E',
      currency: 'USD',
      ranges: [
        '$2,500 – $5,000 (30-Day M&E Core)',
        '$5,000 – $15,000 (Multi-Program Pipeline)',
        '$15,000+ (Enterprise / Donor Portal)',
        'KSh 250,000 – 750,000',
        'Not sure yet (RFP / Grant Sizing)',
      ],
    },
    us_uk: {
      label: 'US / UK Squad',
      currency: 'USD',
      ranges: [
        '$3,500 – $7,500 / mo (Dedicated Developer)',
        '$7,500 – $15,000 / mo (2-Engineer Pod)',
        '$15,000+ / mo (Managed Delivery Squad)',
        '£3,000 – £12,000+ (UK Contract)',
        'Not sure yet (Exploring Retainer)',
      ],
    },
  };

  const [segment, setSegment] = useState<ContactSegment>('ke_sme');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'Custom Software Development',
    budget: segmentBudgets.ke_sme.ranges[1],
    timeline: 'Within 2-4 Weeks',
    message: '',
    nda: false,
    website_url: '', // Honeypot
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const seg = (params.get('segment') || params.get('region') || '').toLowerCase();
      if (seg === 'us' || seg === 'uk' || seg === 'us_uk') {
        setSegment('us_uk');
        setFormData((prev) => ({
          ...prev,
          service: 'Dedicated Engineering Squad / Staff Augmentation',
          budget: segmentBudgets.us_uk.ranges[0],
        }));
      } else if (seg === 'ngo' || seg === 'ngo_me') {
        setSegment('ngo_me');
        setFormData((prev) => ({ ...prev, budget: segmentBudgets.ngo_me.ranges[0] }));
      }
    } catch {
      // Ignore query parse failures
    }
  }, []);

  const handleSegmentChange = (nextSeg: ContactSegment) => {
    setSegment(nextSeg);
    setFormData((prev) => ({
      ...prev,
      budget: segmentBudgets[nextSeg].ranges[1] || segmentBudgets[nextSeg].ranges[0],
    }));
  };

  const budgetRanges = segmentBudgets[segment].ranges;

  const servicesList = [
    'Custom Software Development',
    'Full-Stack Web Application (Next.js / React)',
    'Mobile App Development (iOS & Android)',
    'AI, LLMs & Machine Learning Solutions',
    'Dedicated Engineering Squad / Staff Augmentation',
    'API & Microservices Integration',
    'Cloud Architecture & DevOps (AWS / GCP)',
    'Enterprise Architecture & Security Audit',
  ];

  const timelineOptions = [
    'Immediate (Within 1-2 Weeks)',
    'Within 1 Month',
    '1 - 3 Months',
    'Exploring / Architectural Discovery',
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.website_url) return; // Silent discard for honeypot bot submissions

    setIsSubmitting(true);
    setSubmitError('');

    const activeCurrency =
      segment === 'us_uk' && formData.budget.includes('£')
        ? 'GBP'
        : segmentBudgets[segment].currency;

    const attribution = captureAttributionParams();
    const res = await submitContactInquiry({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      service: formData.service,
      budget: formData.budget,
      currency: activeCurrency,
      segment,
      timeline: formData.timeline,
      message: `[Contact Page Submission] (Company: ${formData.company || 'N/A'}) (Timeline: ${formData.timeline}) (Budget: ${formData.budget}) (Service: ${formData.service}) (NDA requested: ${formData.nda})\n\nMessage:\n${formData.message}`,
      website_url: formData.website_url,
      ...attribution,
    });

    setIsSubmitting(false);

    if (res.ok) {
      setIsSubmitted(true);
      trackEvent('generate_lead', {
        lead_source: 'contact_form',
        segment: segment as SegmentType,
        currency: activeCurrency,
        service: formData.service,
        source_page: '/contact',
      });
    } else {
      setSubmitError(res.error || 'Failed to send your request. Please try again or WhatsApp us directly.');
    }
  };

  // FAQs with rich internal SEO links
  const contactFaqs = [
    {
      question: 'How quickly will a technical director respond to our inquiry?',
      answer: (
        <>
          We review all submissions with a dedicated engineering lead and respond within <strong>1 business day (24 hours)</strong>. For urgent Kenyan business scoping during EAT working hours, reach us directly via{' '}
          <a
            href={`https://wa.me/254707615535?text=${encodeURIComponent('Hello BitWorks, I would like to discuss a new software project.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0047AB] font-bold hover:underline"
          >
            direct WhatsApp chat
          </a>
          .
        </>
      ),
    },
    {
      question: 'Can we execute a Non-Disclosure Agreement (NDA) before sharing specifications?',
      answer: (
        <>
          Yes, absolutely. We operate under zero-trust enterprise security standards. Check the <strong>"Send me a mutual Non-Disclosure Agreement"</strong> checkbox in the form above, and our legal team will execute our standard mutual NDA before any proprietary project details or database schemas are shared.
        </>
      ),
    },
    {
      question: 'What information should we prepare for the initial discovery call?',
      answer: (
        <>
          Helpful context includes your desired commercial launch timeline, high-level user workflows or wireframes (if available), existing software stack (such as{' '}
          <Link href="/hire-next-js-developers" className="text-[#0047AB] font-bold hover:underline">
            Next.js
          </Link>
          ,{' '}
          <Link href="/hire-python-developers" className="text-[#0047AB] font-bold hover:underline">
            Python
          </Link>
          , or{' '}
          <Link href="/hire-cross-platform-mobile-app-developers" className="text-[#0047AB] font-bold hover:underline">
            Flutter
          </Link>
          ), and target integrations (like payment gateways or ERPs). If you do not have technical specifications yet, our architects will guide you through our structured technical scoping process.
        </>
      ),
    },
    {
      question: 'Do you offer fixed-price contracts or dedicated developer squads?',
      answer: (
        <>
          We provide both flexible models. For well-defined scopes and MVPs, we offer fixed-price milestone contracts with guaranteed deliverable dates. For growing engineering teams, we offer dedicated squads or staff augmentation where vetted senior engineers integrate directly into your internal Jira and GitHub sprints. Discover our{' '}
          <Link href="/services" className="text-[#0047AB] font-bold hover:underline">
            Full Services Catalog
          </Link>{' '}
          and review our transparent delivery options.
        </>
      ),
    },
    {
      question: 'Can we review past software platforms and references before signing?',
      answer: (
        <>
          Yes. Explore verified case studies in our{' '}
          <Link href="/portfolio" className="text-[#0047AB] font-bold hover:underline">
            Portfolio & Case Studies Directory
          </Link>
          , including real estate platforms like{' '}
          <Link href="/portfolio/haoswipe-real-estate" className="text-[#0047AB] font-bold hover:underline">
            HaoSwipe
          </Link>{' '}
          and multi-currency SACCO banking engines. We can also provide client references relevant to your industry upon request.
        </>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#E5A83B]/20 selection:text-[#081836]">
      <Navigation />

      {/* ═══════════════════════════════════════
         1. Breadcrumbs (Clean Digis Style)
         ═══════════════════════════════════════ */}
      <div className="bg-white pt-24 pb-3 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs text-slate-400 font-medium" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-slate-700 transition-colors">
              BitWorks
            </Link>
            <span>/</span>
            <span className="text-slate-800 font-semibold">Contact & Technical Discovery</span>
          </nav>
        </div>
      </div>

      {/* ═══════════════════════════════════════
         2. Hero Section (White Canvas, Bold Uppercase Title, 2x2 Navy Stat Cards)
         ═══════════════════════════════════════ */}
      <section className="bg-white pt-8 pb-14 lg:pb-20 border-b border-slate-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Headline + Intro + Dual Action Buttons (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#E5A83B]" />
                <span>Technical Architecture & Estimation</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black text-[#081836] tracking-tight leading-[1.08] uppercase">
                Connect With Our Engineering Leadership
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                Ready to accelerate your product roadmap? Schedule a confidential technical discovery call with our software architects. Direct engineer access, guaranteed mutual NDA, and detailed milestone estimates within 48 hours.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => triggerModal('Technical Discovery Call')}
                  className="inline-flex items-center space-x-2 bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold px-8 py-4 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 text-xs uppercase tracking-wider cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>BOOK 30-MIN DISCOVERY CALL</span>
                </button>
                <a
                  href="#contact-form-box"
                  className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-6 py-4 rounded-lg transition-colors text-xs uppercase tracking-wider"
                >
                  <span>SEND PROJECT SPECIFICATIONS</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right: 2x2 Dark Navy Cards with Concentric Wave Texture & Gold Stats (5 cols) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { value: 'Within 24h', label: 'Initial Architect Response SLA' },
                { value: '100%', label: 'Mutual NDA Protection Available' },
                { value: '24–48 Hrs', label: 'Scoped Written Proposal Turnaround' },
                { value: 'KES 0 / Free', label: 'Initial Technical Scoping Session' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="relative bg-[#091836] border border-[#162D58] rounded-xl p-5 sm:p-6 text-white overflow-hidden group hover:border-[#E5A83B]/60 transition-all duration-300 shadow-md min-h-[140px] flex flex-col justify-between"
                >
                  {/* Concentric Wave Arcs in Top Right */}
                  <svg
                    className="absolute -top-6 -right-6 w-36 h-36 opacity-25 text-blue-400 pointer-events-none group-hover:opacity-40 transition-opacity"
                    fill="none"
                    viewBox="0 0 100 100"
                  >
                    <circle cx="100" cy="0" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
                    <circle cx="100" cy="0" r="52" stroke="currentColor" strokeWidth="2" />
                    <circle cx="100" cy="0" r="75" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                    <circle cx="100" cy="0" r="98" stroke="currentColor" strokeWidth="1.5" />
                  </svg>

                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#E5A83B] mb-2 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-300 leading-snug font-normal relative z-10">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         3. Partner & Certifications Continuous Marquee
         ═══════════════════════════════════════ */}
      <section className="bg-white py-6 border-b border-slate-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CertificationsMarquee speed="normal" />
        </div>
      </section>

      {/* ═══════════════════════════════════════
         4. Main Contact Grid (Direct Contact Channels + Dark Navy Form Box)
         ═══════════════════════════════════════ */}
      <section id="contact-form-box" className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Contact Details, Regional Hubs, Process Steps (5 cols) */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider block mb-2">
                  Direct Engineer Access
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#081836] uppercase tracking-tight mb-3">
                  Direct Communication Channels
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed font-normal">
                  Whether you need an immediate technical consultation, a formal RFP response, or a mutual NDA execution, our team is ready to connect.
                </p>
              </div>

              {/* Direct Channels Cards */}
              <div className="space-y-4">
                <a
                  href={`tel:${BUSINESS_INFO.telephoneRaw}`}
                  onClick={() => trackEvent('tel_click', { location: 'contact_card', source_page: '/contact' })}
                  className="p-5 bg-white rounded-xl border border-slate-200 hover:border-[#0047AB] shadow-2xs hover:shadow-md transition-all flex items-start space-x-4 group block"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0047AB] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0047AB] group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400">Headquarters Phone</div>
                    <div className="text-base font-bold text-[#081836] group-hover:text-[#0047AB] transition-colors">
                      {BUSINESS_INFO.telephoneFormatted}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{BUSINESS_INFO.openingHoursDisplay}</div>
                  </div>
                </a>

                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  onClick={() => trackEvent('email_click', { location: 'contact_card', source_page: '/contact' })}
                  className="p-5 bg-white rounded-xl border border-slate-200 hover:border-[#0047AB] shadow-2xs hover:shadow-md transition-all flex items-start space-x-4 group block"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0047AB] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0047AB] group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400">Engineering Inquiries</div>
                    <div className="text-base font-bold text-[#081836] group-hover:text-[#0047AB] transition-colors">
                      {BUSINESS_INFO.email}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">Response within 1 business day (24h)</div>
                  </div>
                </a>

                <a
                  href={`https://wa.me/254707615535?text=${encodeURIComponent('Hello BitWorks, I would like to discuss a project.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'contact_card', source_page: '/contact' })}
                  className="p-5 bg-white rounded-xl border border-slate-200 hover:border-emerald-500 shadow-2xs hover:shadow-md transition-all flex items-start space-x-4 group block"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400">Instant Messaging</div>
                    <div className="text-base font-bold text-[#081836] group-hover:text-emerald-600 transition-colors">
                      WhatsApp Quick Chat
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">Direct chat with our technical intake team</div>
                  </div>
                </a>

                <a
                  href="https://maps.google.com/?q=Westlands,+Nairobi,+Kenya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 bg-white rounded-xl border border-slate-200 hover:border-[#0047AB] shadow-2xs hover:shadow-md transition-all flex items-start space-x-4 group block"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0047AB] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0047AB] group-hover:text-white transition-colors">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400">Nairobi Tech Hub</div>
                    <div className="text-base font-bold text-[#081836]">
                      {BUSINESS_INFO.address.displayAddress}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">Silicon Savannah Innovation Corridor</div>
                  </div>
                </a>
              </div>

              {/* Direct Consultation & NDA Focus */}
              <div className="p-5 bg-slate-100 rounded-xl border border-slate-200 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#081836] flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-[#0047AB]" />
                  <span>Regional Hours (EAT · GMT · EST)</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Direct line: <a href={`tel:${BUSINESS_INFO.telephoneRaw}`} className="hover:underline text-[#0047AB] font-semibold">{BUSINESS_INFO.telephoneFormatted}</a> · Prefer self-serve scheduling?{' '}
                  <Link href="/book-a-call" className="text-[#0047AB] font-semibold hover:underline">
                    Book a 15- or 30-min call →
                  </Link>
                </p>
              </div>
            </div>

            {/* Right: Signature Digiscorp Dark Navy Form Box (7 cols) */}
            <div className="lg:col-span-7 bg-[#07162c] rounded-2xl p-6 sm:p-10 text-white shadow-xl border border-blue-950">
              <div className="mb-6">
                <span className="text-xs font-bold text-[#E5A83B] uppercase tracking-wider block mb-1">
                  Step 1 of 2
                </span>
                <h3 className="text-2xl font-black uppercase text-white tracking-tight">
                  Tell Us About Your Project Needs
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 font-normal">
                  All inquiries are protected by strict mutual confidentiality. Receive a technical proposal within 48 hours.
                </p>
              </div>

              {isSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black uppercase text-white">Project Inquiry Received</h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, {formData.name}. Our engineering lead has received your specifications and will respond within 1 business day (24 hours).
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-2.5 bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Honeypot */}
                  <input
                    type="text"
                    name="website_url"
                    value={formData.website_url}
                    onChange={handleInputChange}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                  />

                  {/* Region / Segment Selector */}
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Project Region &amp; Pricing Currency
                    </span>
                    <div className="grid grid-cols-3 gap-2" role="group" aria-label="Select region and currency">
                      {(['ke_sme', 'ngo_me', 'us_uk'] as ContactSegment[]).map((key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleSegmentChange(key)}
                          aria-pressed={segment === key}
                          className={`px-2.5 py-2 rounded-lg text-[11px] font-bold border transition-colors ${
                            segment === key
                              ? 'bg-[#E5A83B] text-[#081836] border-[#E5A83B]'
                              : 'bg-[#0b1e38] text-slate-300 border-blue-900/60 hover:border-[#E5A83B]'
                          }`}
                        >
                          {segmentBudgets[key].label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. David Miller"
                        className="w-full px-4 py-3 rounded-lg bg-[#0b1e38] border border-blue-900/60 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#E5A83B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="david@company.com"
                        className="w-full px-4 py-3 rounded-lg bg-[#0b1e38] border border-blue-900/60 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#E5A83B]"
                      />
                    </div>
                  </div>

                  {/* Phone & Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+254 700 000 000"
                        className="w-full px-4 py-3 rounded-lg bg-[#0b1e38] border border-blue-900/60 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#E5A83B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="e.g. Meridian Financial"
                        className="w-full px-4 py-3 rounded-lg bg-[#0b1e38] border border-blue-900/60 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#E5A83B]"
                      />
                    </div>
                  </div>

                  {/* Service & Budget Dropdowns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Primary Service
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg bg-[#0b1e38] border border-blue-900/60 text-white text-xs focus:outline-none focus:border-[#E5A83B] cursor-pointer"
                      >
                        {servicesList.map((svc, sIdx) => (
                          <option key={sIdx} value={svc} className="bg-[#081836] text-white">
                            {svc}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Estimated Budget Range
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg bg-[#0b1e38] border border-blue-900/60 text-white text-xs focus:outline-none focus:border-[#E5A83B] cursor-pointer"
                      >
                        {budgetRanges.map((bgt, bIdx) => (
                          <option key={bIdx} value={bgt} className="bg-[#081836] text-white">
                            {bgt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Project Details Message */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Project Brief & Technical Requirements *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Briefly describe your product goals, required technology stack, integrations, or challenges you need to solve..."
                      className="w-full px-4 py-3 rounded-lg bg-[#0b1e38] border border-blue-900/60 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#E5A83B]"
                    />
                  </div>

                  {/* Mutual NDA Checkbox */}
                  <div className="flex items-center space-x-2 pt-1">
                    <input
                      type="checkbox"
                      id="nda"
                      name="nda"
                      checked={formData.nda}
                      onChange={handleInputChange}
                      className="rounded text-[#E5A83B] focus:ring-0 bg-[#0b1e38] border-blue-900 cursor-pointer"
                    />
                    <label htmlFor="nda" className="text-xs text-slate-300 cursor-pointer select-none">
                      Execute a mutual Non-Disclosure Agreement (NDA) before our discovery call.
                    </label>
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-semibold">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold text-xs uppercase tracking-wider rounded-lg shadow-md transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center space-x-2"
                  >
                    <span>{isSubmitting ? 'TRANSMITTING SPECIFICATIONS...' : 'SUBMIT INQUIRY & REQUEST TECHNICAL REVIEW'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[11px] text-slate-400 text-center pt-1">
                    Protected under our{' '}
                    <Link href="/privacy" className="text-[#E5A83B] hover:underline">
                      Privacy Policy
                    </Link>
                    {' '}· Mutual NDA available before sharing specifications.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         5. Engagement Models (3 White Value Cards)
         ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider block mb-1">
              Engagement Flexibility
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#081836] uppercase tracking-tight mb-2">
              Structured for Predictable Delivery
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Choose the right engagement model tailored to your release cycle, budget structure, and internal team capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 sm:p-8 bg-[#F8FAFC] rounded-2xl border border-slate-200 shadow-2xs hover:border-[#0047AB] hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0047AB] flex items-center justify-center mb-4">
                  <Code2 className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#081836] text-lg uppercase tracking-tight mb-2">
                  Fixed-Scope Project Delivery
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-4">
                  Ideal for MVPs, major platform refactors, and modular feature builds with established specifications and defined milestones.
                </p>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Guaranteed deliverable dates</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Transparent milestone pricing</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>30-day post-launch warranty</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6 border-t border-slate-200 mt-6">
                <Link
                  href="/services/custom-software-development"
                  className="text-xs font-bold text-[#0047AB] hover:text-[#003A8A] flex items-center space-x-1"
                >
                  <span>Explore Custom Software →</span>
                </Link>
              </div>
            </div>

            <div className="p-6 sm:p-8 bg-[#F8FAFC] rounded-2xl border border-slate-200 shadow-2xs hover:border-[#0047AB] hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0047AB] flex items-center justify-center mb-4">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#081836] text-lg uppercase tracking-tight mb-2">
                  Dedicated Engineering Squads
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-4">
                  Cross-functional squads (Tech Lead, Senior Full-Stack, Mobile & QA) operating as a dedicated extension of your company.
                </p>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Embedded in your Jira & Slack</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Zero recruitment overhead</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Flexible monthly scaling</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6 border-t border-slate-200 mt-6">
                <Link
                  href="/hire-agile-developers"
                  className="text-xs font-bold text-[#0047AB] hover:text-[#003A8A] flex items-center space-x-1"
                >
                  <span>Hire Dedicated Squads →</span>
                </Link>
              </div>
            </div>

            <div className="p-6 sm:p-8 bg-[#F8FAFC] rounded-2xl border border-slate-200 shadow-2xs hover:border-[#0047AB] hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0047AB] flex items-center justify-center mb-4">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#081836] text-lg uppercase tracking-tight mb-2">
                  Staff Augmentation
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-4">
                  Senior individual software specialists across React, Next.js, Python, Flutter, Go, and AWS ready to onboard in 48 hours.
                </p>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Practitioner-evaluated engineers</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Full timezone co-working overlap</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Direct commit access from Day 1</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6 border-t border-slate-200 mt-6">
                <Link
                  href="/hire-react-developers"
                  className="text-xs font-bold text-[#0047AB] hover:text-[#003A8A] flex items-center space-x-1"
                >
                  <span>Explore Developer Listings →</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         6. Frequently Asked Questions (Rich Contextual Internal SEO Hrefs)
         ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0047AB] block mb-2">
              Common Inquiries
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#081836] uppercase tracking-tight mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Everything you need to know about working with our software engineering teams and scheduling discovery.
            </p>
          </div>

          <div className="space-y-4">
            {contactFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/60 transition-colors"
                  >
                    <span className="font-bold text-[#081836] text-sm sm:text-base leading-snug">
                      {faq.question}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-transform ${isOpen ? 'bg-[#081836] text-white rotate-180' : 'bg-slate-100 text-slate-600'
                        }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-6 pb-6 pt-2 text-slate-600 text-sm leading-relaxed border-t border-slate-100 font-normal">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         7. Bottom Discovery Callout (Navy #07162c)
         ═══════════════════════════════════════ */}
      <section className="py-16 bg-[#07162c] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-white tracking-tight">
            Prefer a Direct Technical Call?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-normal">
            Skip the intake form and select a time directly on our senior engineering calendar for a 30-minute architectural walkthrough.
          </p>
          <div className="pt-2">
            <button
              onClick={() => triggerModal('Direct Technical Discovery Call')}
              className="inline-flex items-center space-x-2 bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold px-8 py-4 rounded-lg text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer hover:shadow-xl"
            >
              <Calendar className="w-4 h-4" />
              <span>SCHEDULE DISCOVERY ON CALENDAR</span>
            </button>
          </div>
        </div>
      </section>

      <Footer />

      {/* Interactive Consultation Modal */}
      <HireModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        context={modalContext}
      />
    </div>
  );
}
