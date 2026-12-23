'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    AlertCircle,
    ArrowRight,
    ArrowUpRight,
    Building2,
    Calendar,
    Check,
    CheckCircle2,
    Clock,
    Code2,
    Cpu,
    CreditCard,
    Globe2,
    Layers,
    Loader2,
    Lock,
    MapPin,
    MessageCircle,
    Minus,
    Phone,
    Plus,
    Send,
    ShieldCheck,
    Sparkles,
    Terminal,
    Zap,
} from 'lucide-react';
import type { Service } from '../../data/services';
import { getRelatedServices } from '../../data/services';
import { cities, getCityServiceContext, type City } from '../../data/cities';
import {
    isKenyanCountry,
    convertPriceToUSD,
    shouldShowProjectSuffix,
} from '../../utils/currency';
import { COMPANY_STATS } from '../../../lib/company-stats';
import { BUSINESS_INFO } from '../../../lib/business-info';
import { FLAGSHIP_CASE_STUDIES } from '../../../lib/case-studies-data';
import { submitContactInquiry, DEFAULT_CONTACT_ERROR } from '../../../lib/contact-client';
import { trackEvent, captureAttributionParams } from '../../../lib/analytics';
import DeviceStageFrame from '../../components/studio/DeviceStageFrame';
import SectionHeader from '../../components/studio/SectionHeader';
import InteractiveSequenceStepper from '../../components/studio/InteractiveSequenceStepper';
import HireModal, { type HireModalContext } from '../../components/programmatic/HireModal';

interface CityLandingClientProps {
    service: Service;
    city: City;
}

/** Splits a dense market intro into 2 balanced, easy-to-scan editorial paragraphs. */
function splitIntoParagraphs(text: string): string[] {
    const sentences = text.match(/[^.!?]+[.!?]+(?:\s|$)/g);
    if (!sentences || sentences.length < 4) return [text];
    const mid = Math.ceil(sentences.length / 2);
    return [
        sentences.slice(0, mid).join('').trim(),
        sentences.slice(mid).join('').trim(),
    ].filter(Boolean);
}

const PORTRAIT_CASE_SLUGS = new Set([
    'penta-o-sacco-core-banking',
    'haoswipe-real-estate-app',
]);

export default function CityLandingClient({ service, city }: CityLandingClientProps) {
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalContext, setModalContext] = useState<HireModalContext>({
        title: `${service.title} in ${city.name}`,
        category: `${city.name}, ${city.country}`,
        defaultService: service.title,
    });

    const isKenya = isKenyanCountry(city.country);
    const formatPrice = (price: string) => (isKenya ? price : convertPriceToUSD(price));

    // Inline Hero Quick-Quote Form State
    const [leadForm, setLeadForm] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        tier: `${service.pricing.professional.name} (${formatPrice(service.pricing.professional.price)})`,
        message: '',
        website_url: '', // honeypot
    });
    const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [formError, setFormError] = useState('');

    const cleanTitle = service.title
        .replace(/\s+in\s+Kenya$/i, '')
        .replace(/\s+Kenya$/i, '')
        .trim();

    const cityContext = getCityServiceContext(
        service.title,
        service.description,
        city,
        service.cityContent[city.slug]
    );

    const startingPrice = formatPrice(service.pricing.basic.price);
    const proPrice = formatPrice(service.pricing.professional.price);

    const relatedServices = getRelatedServices(service.id).slice(0, 3);
    const otherCities = cities.filter((c) => c.slug !== city.slug);
    const introParagraphs = splitIntoParagraphs(city.intro);

    const combinedFaqs = [
        ...city.faqs.map((f) => ({ q: f.question, a: f.answer })),
        ...service.faqs.map((f) => ({ q: f.question, a: f.answer })),
    ];

    const deliverySteps = (service.process || []).map((step, idx) => ({
        phase: `PHASE ${step.step || String(idx + 1).padStart(2, '0')}`,
        title: step.title,
        detail: step.description,
        deliverable:
            step.details && step.details.length > 0
                ? step.details.join(' · ')
                : `Milestone sign-off & staging release for ${city.name} stakeholders`,
    }));

    const buildWhatsAppUrl = (extraContext?: string) => {
        const text = encodeURIComponent(
            `Hello BitWorks! I'm reaching out from ${city.name}, ${city.country} regarding ${cleanTitle}${
                extraContext ? ` (${extraContext})` : ''
            }. I'd like to discuss scope, timeline, and pricing.`
        );
        return `${BUSINESS_INFO.socialProfiles.whatsapp}?text=${text}`;
    };

    const openScopedModal = (planName?: string, planPrice?: string) => {
        const label = planName ? `${planName} (${planPrice})` : `${cleanTitle} Proposal`;
        setModalContext({
            title: `${cleanTitle} in ${city.name}`,
            category: `${city.name}, ${city.country} · ${label}`,
            defaultService: service.title,
            defaultBudget: planPrice ? `${planName} — ${planPrice}` : undefined,
            suggestedScope: `City: ${city.name}, ${city.country}\nService: ${cleanTitle}\nSelected Package: ${label}\nGoal: `,
        });
        setModalOpen(true);
    };

    const handleQuickLeadSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (leadForm.website_url) return;
        setFormStatus('submitting');
        setFormError('');

        const attribution = captureAttributionParams();
        const result = await submitContactInquiry({
            name: leadForm.name,
            email: leadForm.email,
            phone: leadForm.phone,
            company: leadForm.company,
            service: service.title,
            budget: leadForm.tier,
            currency: city.currency,
            segment: 'ke_sme',
            source_page: `/${service.id}/${city.slug}`,
            message: `[City Landing Lead: ${cleanTitle} in ${city.name}, ${city.country}]\nPreferred Package: ${leadForm.tier}\nCompany: ${leadForm.company || 'Not specified'}\nProject Brief: ${leadForm.message || 'Requesting scoped proposal and timeline.'}`,
            website_url: leadForm.website_url,
            ...attribution,
        });

        if (result.ok) {
            setFormStatus('success');
            setLeadForm({
                name: '',
                email: '',
                phone: '',
                company: '',
                tier: `${service.pricing.professional.name} (${formatPrice(service.pricing.professional.price)})`,
                message: '',
                website_url: '',
            });
            trackEvent('generate_lead', {
                lead_source: 'city_landing_hero_form',
                segment: 'ke_sme',
                source_page: `/${service.id}/${city.slug}`,
            });
        } else {
            setFormError(result.error || DEFAULT_CONTACT_ERROR);
            setFormStatus('error');
        }
    };

    const plans = [
        { ...service.pricing.basic, popular: false, key: 'basic' },
        { ...service.pricing.professional, key: 'professional' },
        { ...service.pricing.enterprise, popular: false, key: 'enterprise' },
    ];

    return (
        <main>
            {/* ═══════════════════════════════════════════════════════════════
                1. OBSIDIAN STUDIO HERO + INLINE CONVERSION BRIEF
               ═══════════════════════════════════════════════════════════════ */}
            <section className="relative overflow-hidden bg-[#040914] text-white border-b border-white/[0.08] pt-28 sm:pt-32 pb-16 sm:pb-24">
                {/* Architectural Coordinate Hairline Grid & Ambient Cobalt/Emerald Glows */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_100%)]"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-28 right-0 w-[620px] h-[620px] rounded-full bg-[#0047AB]/28 blur-[140px]"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 -left-24 w-[440px] h-[440px] rounded-full bg-[#00C896]/14 blur-[140px]"
                />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    {/* Breadcrumb & Regional Pill Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-9 border-b border-white/[0.08] text-xs text-slate-400">
                        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-medium">
                            <Link href="/" className="hover:text-white transition-colors">
                                Home
                            </Link>
                            <span aria-hidden="true" className="text-slate-600">/</span>
                            <Link href="/services" className="hover:text-white transition-colors">
                                Services
                            </Link>
                            <span aria-hidden="true" className="text-slate-600">/</span>
                            <Link
                                href={`/services/${service.id}`}
                                className="hover:text-white transition-colors"
                            >
                                {service.title}
                            </Link>
                            <span aria-hidden="true" className="text-slate-600">/</span>
                            <span className="text-slate-100 font-semibold">
                                {city.name}, {city.country}
                            </span>
                        </nav>

                        <span className="text-[11px] font-heading font-bold uppercase tracking-[0.14em] px-3.5 py-1 rounded-full border bg-white/[0.05] border-white/[0.12] text-[#00C896]">
                            {city.name} · {city.currency}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                        {/* Left Editorial & Conversion Column */}
                        <div className="lg:col-span-7 space-y-6">
                            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs font-medium text-slate-200">
                                <span className="relative flex h-2 w-2" aria-hidden="true">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00C896] opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00C896]" />
                                </span>
                                <MapPin className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                                <span>
                                    {city.name}, {city.country} · {city.timezone} Engineering Studio
                                </span>
                            </div>

                            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
                                {cleanTitle} in{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E5A83B] via-[#F7D782] to-[#E5A83B]">
                                    {city.name}
                                </span>
                            </h1>

                            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                                {cityContext.intro}
                            </p>

                            {/* Verified Engineering Guarantees */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                                {[
                                    { icon: ShieldCheck, label: '100% IP Ownership' },
                                    { icon: Clock, label: '24h Scoped Quote' },
                                    { icon: Lock, label: 'Mutual NDA Ready' },
                                    { icon: Terminal, label: 'Weekly Live Demos' },
                                ].map(({ icon: Icon, label }) => (
                                    <div
                                        key={label}
                                        className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-slate-200 font-medium"
                                    >
                                        <Icon className="w-3.5 h-3.5 text-[#00C896] shrink-0" aria-hidden="true" />
                                        <span>{label}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Primary Action Row */}
                            <div className="flex flex-wrap items-center gap-3.5 pt-2">
                                <button
                                    type="button"
                                    onClick={() => openScopedModal()}
                                    className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-heading font-bold text-xs sm:text-sm tracking-tight bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] shadow-[0_12px_32px_-8px_rgba(229,168,59,0.45)] transition-all hover:-translate-y-0.5 cursor-pointer"
                                >
                                    <span>Get a Scoped Quote in {city.name}</span>
                                    <ArrowRight
                                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                                        aria-hidden="true"
                                    />
                                </button>

                                <a
                                    href={buildWhatsAppUrl()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() =>
                                        trackEvent('whatsapp_click', {
                                            source_page: `/${service.id}/${city.slug}`,
                                            city: city.slug,
                                        })
                                    }
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-heading font-semibold text-xs sm:text-sm bg-[#00C896]/15 hover:bg-[#00C896]/25 border border-[#00C896]/40 text-white transition-all"
                                >
                                    <MessageCircle className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                                    <span>WhatsApp an Engineer</span>
                                </a>

                                <Link
                                    href="/book-a-call"
                                    onClick={() =>
                                        trackEvent('book_call_click', {
                                            source_page: `/${service.id}/${city.slug}`,
                                        })
                                    }
                                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-heading font-semibold text-xs sm:text-sm bg-white/[0.05] hover:bg-white/[0.11] border border-white/[0.14] text-slate-200 transition-all"
                                >
                                    <Calendar className="w-4 h-4 text-[#E5A83B]" aria-hidden="true" />
                                    <span>Book 15-Min Call</span>
                                </Link>
                            </div>

                            {/* Direct Phone Line */}
                            <p className="text-xs text-slate-400 pt-1">
                                Prefer to speak directly? Call{' '}
                                <a
                                    href={`tel:${BUSINESS_INFO.telephoneRaw}`}
                                    onClick={() =>
                                        trackEvent('tel_click', {
                                            source_page: `/${service.id}/${city.slug}`,
                                        })
                                    }
                                    className="text-white font-semibold hover:text-[#E5A83B] transition-colors"
                                >
                                    {BUSINESS_INFO.telephoneFormatted}
                                </a>{' '}
                                · Mon–Fri 08:30–17:30 EAT · {city.presenceNote.split('—')[0].trim()}
                            </p>
                        </div>

                        {/* Right Column: High-Converting DeviceStageFrame Quick Brief Form */}
                        <div id="quick-quote" className="lg:col-span-5 w-full">
                            <DeviceStageFrame
                                pathLabel={`quote.${city.slug} / ${service.id}`}
                                badge={`From ${startingPrice}`}
                            >
                                {formStatus === 'success' ? (
                                    <div className="py-6 text-center space-y-4">
                                        <div className="w-12 h-12 rounded-2xl bg-[#00C896]/15 border border-[#00C896]/30 text-[#00C896] flex items-center justify-center mx-auto">
                                            <CheckCircle2 className="w-6 h-6" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <h2 className="font-heading text-lg font-extrabold text-white">
                                                Brief Received — Scoping Underway
                                            </h2>
                                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                                                A senior BitWorks engineer will send your {city.name} {cleanTitle.toLowerCase()} scope, timeline, and {city.currency} breakdown within 24 hours.
                                            </p>
                                        </div>
                                        <div className="pt-2 flex flex-col gap-2.5">
                                            <a
                                                href={buildWhatsAppUrl('Fast-Track Brief')}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-full py-3 px-5 rounded-full bg-[#00C896] hover:bg-[#00b386] text-[#040914] font-heading font-bold text-xs inline-flex items-center justify-center gap-2 transition-colors"
                                            >
                                                <MessageCircle className="w-4 h-4" />
                                                <span>Fast-Track on WhatsApp Now</span>
                                            </a>
                                            <button
                                                type="button"
                                                onClick={() => setFormStatus('idle')}
                                                className="text-xs text-slate-400 hover:text-white underline underline-offset-4 cursor-pointer"
                                            >
                                                Submit another request
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <form onSubmit={handleQuickLeadSubmit} className="space-y-3.5">
                                        <div className="pb-3.5 border-b border-white/[0.08]">
                                            <p className="text-[11px] font-heading font-bold uppercase tracking-[0.16em] text-[#00C896]">
                                                Direct Technical Scoping
                                            </p>
                                            <h2 className="font-heading text-lg font-extrabold text-white mt-1">
                                                Request Your {city.name} Proposal
                                            </h2>
                                            <p className="text-xs text-slate-400 mt-1">
                                                Receive fixed-milestone {city.currency} pricing &amp; launch timeline within 24h.
                                            </p>
                                        </div>

                                        {/* Honeypot */}
                                        <input
                                            type="text"
                                            name="website_url"
                                            value={leadForm.website_url}
                                            onChange={(e) =>
                                                setLeadForm((prev) => ({ ...prev, website_url: e.target.value }))
                                            }
                                            tabIndex={-1}
                                            autoComplete="off"
                                            aria-hidden="true"
                                            className="hidden"
                                        />

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            <div>
                                                <label
                                                    htmlFor="city-lead-name"
                                                    className="block text-[11px] font-semibold text-slate-300 mb-1"
                                                >
                                                    Full Name *
                                                </label>
                                                <input
                                                    id="city-lead-name"
                                                    type="text"
                                                    required
                                                    placeholder="e.g. Amina Hassan"
                                                    value={leadForm.name}
                                                    onChange={(e) =>
                                                        setLeadForm((prev) => ({ ...prev, name: e.target.value }))
                                                    }
                                                    className="w-full rounded-xl bg-white/[0.06] border border-white/[0.12] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00C896]"
                                                />
                                            </div>
                                            <div>
                                                <label
                                                    htmlFor="city-lead-phone"
                                                    className="block text-[11px] font-semibold text-slate-300 mb-1"
                                                >
                                                    Phone / WhatsApp *
                                                </label>
                                                <input
                                                    id="city-lead-phone"
                                                    type="tel"
                                                    required
                                                    placeholder={isKenya ? '+254 7XX XXX XXX' : '+256 7XX XXX XXX'}
                                                    value={leadForm.phone}
                                                    onChange={(e) =>
                                                        setLeadForm((prev) => ({ ...prev, phone: e.target.value }))
                                                    }
                                                    className="w-full rounded-xl bg-white/[0.06] border border-white/[0.12] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00C896]"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            <div>
                                                <label
                                                    htmlFor="city-lead-email"
                                                    className="block text-[11px] font-semibold text-slate-300 mb-1"
                                                >
                                                    Work Email *
                                                </label>
                                                <input
                                                    id="city-lead-email"
                                                    type="email"
                                                    required
                                                    placeholder={isKenya ? 'you@company.co.ke' : 'you@company.co.ug'}
                                                    value={leadForm.email}
                                                    onChange={(e) =>
                                                        setLeadForm((prev) => ({ ...prev, email: e.target.value }))
                                                    }
                                                    className="w-full rounded-xl bg-white/[0.06] border border-white/[0.12] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00C896]"
                                                />
                                            </div>
                                            <div>
                                                <label
                                                    htmlFor="city-lead-company"
                                                    className="block text-[11px] font-semibold text-slate-300 mb-1"
                                                >
                                                    Company / Brand
                                                </label>
                                                <input
                                                    id="city-lead-company"
                                                    type="text"
                                                    placeholder="Optional"
                                                    value={leadForm.company}
                                                    onChange={(e) =>
                                                        setLeadForm((prev) => ({ ...prev, company: e.target.value }))
                                                    }
                                                    className="w-full rounded-xl bg-white/[0.06] border border-white/[0.12] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00C896]"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="city-lead-tier"
                                                className="block text-[11px] font-semibold text-slate-300 mb-1"
                                            >
                                                Target Scope &amp; Budget ({city.currency})
                                            </label>
                                            <select
                                                id="city-lead-tier"
                                                value={leadForm.tier}
                                                onChange={(e) =>
                                                    setLeadForm((prev) => ({ ...prev, tier: e.target.value }))
                                                }
                                                className="w-full rounded-xl bg-[#0B162C] border border-white/[0.12] px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#00C896]"
                                            >
                                                {plans.map((p) => (
                                                    <option key={p.key} value={`${p.name} (${formatPrice(p.price)})`}>
                                                        {p.name} — {formatPrice(p.price)}
                                                    </option>
                                                ))}
                                                <option value="Not sure yet — Need Architecture Advice">
                                                    Not sure yet — Help me scope
                                                </option>
                                            </select>
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="city-lead-brief"
                                                className="block text-[11px] font-semibold text-slate-300 mb-1"
                                            >
                                                What are you building or fixing?
                                            </label>
                                            <textarea
                                                id="city-lead-brief"
                                                rows={2}
                                                placeholder={`Briefly describe your ${cleanTitle.toLowerCase()} goals in ${city.name}...`}
                                                value={leadForm.message}
                                                onChange={(e) =>
                                                    setLeadForm((prev) => ({ ...prev, message: e.target.value }))
                                                }
                                                className="w-full rounded-xl bg-white/[0.06] border border-white/[0.12] px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00C896] resize-none"
                                            />
                                        </div>

                                        {formStatus === 'error' && formError && (
                                            <div className="flex items-start gap-2 rounded-xl bg-red-500/15 border border-red-400/30 px-3 py-2 text-xs text-red-200">
                                                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                                                <span>{formError}</span>
                                            </div>
                                        )}

                                        <button
                                            type="submit"
                                            disabled={formStatus === 'submitting'}
                                            className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 disabled:opacity-60 text-[#040914] font-heading font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_-8px_rgba(229,168,59,0.4)] transition-all cursor-pointer"
                                        >
                                            {formStatus === 'submitting' ? (
                                                <>
                                                    <Loader2 className="w-4 h-4 animate-spin" />
                                                    <span>Sending Project Brief...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Send className="w-4 h-4" />
                                                    <span>Get Free {city.name} Quote</span>
                                                </>
                                            )}
                                        </button>

                                        <p className="text-[11px] text-center text-slate-400">
                                            No obligation · Direct engineer reply {COMPANY_STATS.responseTime.toLowerCase()} · 100% confidential
                                        </p>
                                    </form>
                                )}
                            </DeviceStageFrame>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════
                2. VERIFIED DELIVERY & TRUST STRIP (Crisp Geometric Montserrat)
               ═══════════════════════════════════════════════════════════════ */}
            <section className="bg-white border-b border-slate-200/80 py-9">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                        {[
                            {
                                icon: ShieldCheck,
                                value: COMPANY_STATS.projectsDelivered,
                                label: COMPANY_STATS.projectsDeliveredLabel,
                                detail: 'Clean Git repo handed directly to your org',
                            },
                            {
                                icon: Clock,
                                value: COMPANY_STATS.responseTime,
                                label: COMPANY_STATS.responseTimeLabel,
                                detail: 'Direct technical review & milestone quote',
                            },
                            {
                                icon: Zap,
                                value: `${COMPANY_STATS.yearsOfExperience} Years`,
                                label: COMPANY_STATS.yearsOfExperienceLabel,
                                detail: 'Westlands, Nairobi studio since 2021',
                            },
                            {
                                icon: Globe2,
                                value: city.timezone,
                                label: `${city.name} Alignment`,
                                detail: `${city.currency} milestone billing & weekly UAT`,
                            },
                        ].map(({ icon: Icon, value, label, detail }) => (
                            <div
                                key={label}
                                className="flex items-start gap-3.5"
                            >
                                <div className="w-10 h-10 rounded-xl bg-[#0047AB]/[0.07] border border-[#0047AB]/15 text-[#0047AB] flex items-center justify-center shrink-0 mt-0.5">
                                    <Icon className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <div className="min-w-0">
                                    <div className="font-heading text-xl sm:text-2xl font-extrabold text-[#071124] tracking-tight tabular-nums leading-none">
                                        {value}
                                    </div>
                                    <div className="font-heading text-[11px] font-bold text-[#0047AB] uppercase tracking-[0.12em] mt-1.5">
                                        {label}
                                    </div>
                                    <div className="text-xs text-slate-500 mt-0.5 leading-snug">{detail}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════
                3. EXECUTIVE OVERVIEW & LOCAL DELIVERY SPECIFICATION (AEO / GEO)
               ═══════════════════════════════════════════════════════════════ */}
            <section className="py-16 sm:py-24 bg-[#FAFBFD] border-b border-slate-200/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                    <SectionHeader
                        eyebrow="Executive Overview"
                        title={`What ${cleanTitle} in ${city.name} Delivers`}
                        subtitle={`Scope, local investment benchmarks, supported payment rails, and governance standards for ${city.name}, ${city.country} teams.`}
                        rightSlot={
                            <Link
                                href={`/get-a-quote?city=${city.slug}&service=${service.id}`}
                                className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#0047AB] hover:underline"
                            >
                                <span>Open Interactive Cost Estimator</span>
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                        }
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                        {/* Editorial Executive Summary Card (Preserves .aeo-direct-answer hook) */}
                        <div className="lg:col-span-6 relative bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm flex flex-col justify-between">
                            <div
                                aria-hidden="true"
                                className="h-1 w-full bg-gradient-to-r from-[#0047AB] via-[#00C896] to-[#E5A83B]"
                            />
                            <div className="p-6 sm:p-8 space-y-5 flex-1">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0047AB]/[0.06] border border-[#0047AB]/15 text-[11px] font-heading font-bold uppercase tracking-[0.14em] text-[#0047AB]">
                                    <Sparkles className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                                    <span>At a Glance · {city.name}</span>
                                </div>

                                <p className="aeo-direct-answer text-[15px] sm:text-base text-[#071124] leading-[1.75] font-medium">
                                    BitWorks engineers bespoke <strong className="font-bold text-[#071124]">{cleanTitle.toLowerCase()}</strong> for businesses and institutions in{' '}
                                    <strong className="font-bold text-[#071124]">{city.name}, {city.country}</strong>, with transparent packages starting at{' '}
                                    <strong className="font-bold text-[#0047AB]">{startingPrice}</strong> (and growth tiers around <strong className="font-bold text-[#0047AB]">{proPrice}</strong>).{' '}
                                    {service.description}
                                </p>

                                <p className="text-sm text-slate-600 leading-[1.75]">
                                    {service.longDescription}
                                </p>
                            </div>

                            {/* Key Commercial Highlights Footer */}
                            <div className="px-6 sm:px-8 py-4 bg-[#FAFBFD] border-t border-slate-200/80 flex flex-wrap gap-2">
                                {[
                                    `${city.paymentRails[0].split('(')[0].trim()} Ready`,
                                    'Weekly Live Staging',
                                    '100% Source Ownership',
                                ].map((pill) => (
                                    <span
                                        key={pill}
                                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#071124]"
                                    >
                                        <Check className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                                        <span>{pill}</span>
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Executive Specification Panel (Crisp Montserrat headers, no raw Courier) */}
                        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm aeo-summary-facts flex flex-col">
                            <div className="px-6 py-4 bg-[#071124] text-white flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-2 h-2 rounded-full bg-[#00C896]" aria-hidden="true" />
                                    <span className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-white">
                                        {city.name} Delivery Specification
                                    </span>
                                </div>
                                <span className="text-[11px] font-heading font-semibold uppercase tracking-[0.12em] text-[#00C896] bg-[#00C896]/10 border border-[#00C896]/25 px-2.5 py-0.5 rounded-full">
                                    Verified 2026
                                </span>
                            </div>
                            <dl className="divide-y divide-slate-200/80 text-xs sm:text-sm flex-1">
                                {[
                                    {
                                        term: 'Service Scope',
                                        detail: `${cleanTitle} (${service.features.length} core deliverables)`,
                                    },
                                    {
                                        term: 'Target Market',
                                        detail: `${city.name}, ${city.country} (${city.region} · ${city.population} metro)`,
                                    },
                                    {
                                        term: `Investment (${city.currency})`,
                                        detail: `${startingPrice} (Starter) · ${proPrice} (Most Chosen)`,
                                    },
                                    {
                                        term: 'Payment Rails',
                                        detail: city.paymentRails.join(' · '),
                                    },
                                    {
                                        term: 'Compliance & Security',
                                        detail: city.complianceContext,
                                    },
                                    {
                                        term: 'Delivery Model',
                                        detail: city.presenceNote,
                                    },
                                ].map((row, idx) => (
                                    <div
                                        key={row.term}
                                        className={`grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-6 py-3.5 ${
                                            idx % 2 === 1 ? 'bg-slate-50/60' : 'bg-white'
                                        }`}
                                    >
                                        <dt className="sm:col-span-4 font-heading font-bold text-[#071124] text-xs sm:text-[13px]">
                                            {row.term}
                                        </dt>
                                        <dd className="sm:col-span-8 text-slate-600 leading-relaxed">
                                            {row.detail}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════
                4. LOCAL MARKET INTELLIGENCE + OBSIDIAN REGIONAL HUB CARD
               ═══════════════════════════════════════════════════════════════ */}
            <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                    <SectionHeader
                        eyebrow={`Local Market Intelligence · ${city.name}`}
                        title={`Why ${city.name} Businesses Choose BitWorks`}
                        subtitle={`Engineered specifically around ${city.name}’s commercial sectors, connectivity realities, and local payment infrastructure.`}
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        {/* Left Editorial Narrative (Cleanly Split Paragraphs + Highlight Callout) */}
                        <div className="lg:col-span-7 space-y-5">
                            {introParagraphs.map((para, idx) => (
                                <p
                                    key={idx}
                                    className={`text-sm sm:text-base leading-[1.8] ${
                                        idx === 0 ? 'text-[#071124] font-medium' : 'text-slate-600'
                                    }`}
                                >
                                    {para}
                                </p>
                            ))}

                            {/* Service-Specific Local Application Callout */}
                            <div className="rounded-2xl bg-gradient-to-br from-[#0047AB]/[0.05] via-[#FAFBFD] to-[#00C896]/[0.05] border border-[#0047AB]/15 p-6 sm:p-7 space-y-3 mt-2">
                                <div className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#0047AB]">
                                    <Building2 className="w-4 h-4" aria-hidden="true" />
                                    <span>How We Apply {cleanTitle} in {city.name}</span>
                                </div>
                                <p className="text-sm sm:text-[15px] text-[#071124] font-semibold leading-relaxed">
                                    {cityContext.localExample}
                                </p>
                                {city.localProof && (
                                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-3 border-t border-slate-200/80">
                                        {city.localProof}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Right Column: Rich Obsidian Regional Hub Card for Visual Contrast */}
                        <div className="lg:col-span-5">
                            <div className="relative rounded-3xl bg-[#050C1B] text-white border border-white/[0.1] shadow-[0_28px_70px_-20px_rgba(5,12,27,0.45)] overflow-hidden p-6 sm:p-7 space-y-6">
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:36px_36px]"
                                />
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#0047AB]/35 blur-[80px]"
                                />

                                <div className="relative z-10 space-y-5">
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-2.5">
                                            <div className="w-9 h-9 rounded-xl bg-[#0047AB]/25 border border-[#0047AB]/40 flex items-center justify-center text-[#00C896]">
                                                <MapPin className="w-4 h-4" aria-hidden="true" />
                                            </div>
                                            <div>
                                                <h3 className="font-heading font-extrabold text-white text-base leading-tight">
                                                    {city.name}, {city.country}
                                                </h3>
                                                <span className="text-[11px] text-slate-400">
                                                    Active Regional Engineering Market
                                                </span>
                                            </div>
                                        </div>
                                        <span className="text-[11px] font-heading font-bold text-[#00C896] bg-[#00C896]/10 border border-[#00C896]/30 px-2.5 py-1 rounded-full">
                                            {city.timezone}
                                        </span>
                                    </div>

                                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                                        {city.description}
                                    </p>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-4">
                                            <span className="font-heading text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 block">
                                                Metro Reach
                                            </span>
                                            <span className="font-heading text-2xl font-extrabold text-[#E5A83B] mt-1 block tabular-nums">
                                                {city.population}
                                            </span>
                                        </div>
                                        <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-4">
                                            <span className="font-heading text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 block">
                                                Region
                                            </span>
                                            <span className="font-heading text-lg font-extrabold text-white mt-1.5 block leading-tight">
                                                {city.region}
                                            </span>
                                        </div>
                                    </div>

                                    <div>
                                        <span className="font-heading text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 block mb-2.5">
                                            Priority Sectors Served
                                        </span>
                                        <div className="flex flex-wrap gap-2">
                                            {city.economicFocus.map((focus) => (
                                                <span
                                                    key={focus}
                                                    className="px-3 py-1 bg-white/[0.06] rounded-full text-xs font-medium text-slate-100 border border-white/[0.1]"
                                                >
                                                    {focus}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <span className="font-heading text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 block mb-2.5">
                                            Integrated Payment Rails
                                        </span>
                                        <div className="space-y-2">
                                            {city.paymentRails.slice(0, 3).map((rail) => (
                                                <div
                                                    key={rail}
                                                    className="flex items-center gap-2 text-xs text-slate-200"
                                                >
                                                    <CreditCard className="w-3.5 h-3.5 text-[#00C896] shrink-0" aria-hidden="true" />
                                                    <span>{rail}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-white/[0.08]">
                                        <Link
                                            href={`/locations/${city.slug}`}
                                            className="w-full py-3 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] font-heading font-bold text-xs text-white flex items-center justify-between transition-colors"
                                        >
                                            <span>Explore {city.name} Engineering Hub</span>
                                            <ArrowRight className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════
                5. CHALLENGES WE SOLVE (Problem -> Engineered Solution Split)
               ═══════════════════════════════════════════════════════════════ */}
            {service.painPoints && service.painPoints.length > 0 && (
                <section className="py-16 sm:py-24 bg-[#FAFBFD] border-b border-slate-200/80">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                        <SectionHeader
                            eyebrow="Operational Bottlenecks Solved"
                            title={`Common ${cleanTitle} Challenges in ${city.name}`}
                            subtitle={`The exact commercial and technical roadblocks we eliminate for growing teams across ${city.name} and ${city.country}.`}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {service.painPoints.map((point, index) => (
                                <div
                                    key={index}
                                    className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-md hover:border-[#0047AB]/40 transition-all flex flex-col justify-between"
                                >
                                    <div className="p-6 sm:p-7 space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="inline-flex items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-amber-800 bg-amber-50 border border-amber-200/80 px-3 py-1 rounded-full">
                                                Challenge {String(index + 1).padStart(2, '0')}
                                            </span>
                                            <span className="font-mono text-xs text-slate-300 font-semibold">
                                                /{String(index + 1).padStart(2, '0')}
                                            </span>
                                        </div>
                                        <h3 className="font-heading text-base sm:text-lg font-extrabold text-[#071124] leading-snug">
                                            {point.problem}
                                        </h3>
                                    </div>

                                    <div className="px-6 sm:px-7 py-5 bg-gradient-to-r from-[#00C896]/[0.06] to-[#0047AB]/[0.04] border-t border-slate-200/70 flex items-start gap-3.5">
                                        <span className="w-7 h-7 rounded-lg bg-[#00C896]/15 border border-[#00C896]/30 text-[#008f6b] flex items-center justify-center shrink-0 mt-0.5">
                                            <Check className="w-4 h-4" aria-hidden="true" />
                                        </span>
                                        <div>
                                            <span className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#0047AB] block mb-1">
                                                BitWorks Engineering Solution
                                            </span>
                                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                                {point.solution}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ═══════════════════════════════════════════════════════════════
                6. DELIVERABLES & PRODUCTION ARCHITECTURE SHOWCASE
               ═══════════════════════════════════════════════════════════════ */}
            <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    <SectionHeader
                        eyebrow="Scope & Architecture"
                        title={`What We Build for ${city.name} Clients`}
                        subtitle={`Production-ready ${cleanTitle.toLowerCase()} engineered for reliability, security, and measurable commercial ROI.`}
                        rightSlot={
                            <Link
                                href={`/services/${service.id}`}
                                className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#0047AB] hover:underline"
                            >
                                <span>Full {service.title} Specification</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                        }
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {service.features.map((feature, index) => (
                            <div
                                key={index}
                                className="group flex items-start gap-3.5 p-4.5 sm:p-5 rounded-2xl bg-[#FAFBFD] border border-slate-200/80 hover:bg-white hover:border-[#0047AB]/40 hover:shadow-sm transition-all"
                            >
                                <span className="w-6 h-6 rounded-full bg-[#00C896]/15 text-[#008f6b] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#0047AB] group-hover:text-white transition-colors">
                                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                </span>
                                <span className="text-xs sm:text-sm font-semibold text-[#071124] leading-snug">
                                    {feature}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Studio Obsidian Architecture Band */}
                    <div className="relative rounded-3xl bg-[#040914] text-white p-7 sm:p-9 border border-white/[0.1] overflow-hidden shadow-[0_24px_60px_-20px_rgba(4,9,20,0.45)]">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:40px_40px]"
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-24 right-0 w-72 h-72 rounded-full bg-[#00C896]/15 blur-[90px]"
                        />

                        <div className="relative z-10">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/[0.08]">
                                <div className="flex items-start gap-3.5">
                                    <div className="w-10 h-10 rounded-xl bg-[#0047AB]/25 border border-[#0047AB]/40 flex items-center justify-center text-[#00C896] shrink-0">
                                        <Cpu className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <span className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#00C896]">
                                            Production Tech Stack
                                        </span>
                                        <h3 className="font-heading text-lg sm:text-xl font-extrabold text-white mt-0.5">
                                            Modern, Maintainable Engineering Foundation
                                        </h3>
                                    </div>
                                </div>
                                <span className="text-xs text-slate-300 bg-white/[0.05] border border-white/[0.1] px-3.5 py-1.5 rounded-full self-start md:self-auto">
                                    Zero vendor lock-in · Clean CI/CD · TLS 1.3
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-2.5">
                                {service.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-medium text-slate-100 transition-colors"
                                    >
                                        <Code2 className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                                        <span>{tech}</span>
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════
                7. TRANSPARENT LOCAL PRICING (Crisp Geometric Montserrat)
               ═══════════════════════════════════════════════════════════════ */}
            <section id="pricing" className="py-16 sm:py-24 bg-[#FAFBFD] border-b border-slate-200/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                    <SectionHeader
                        eyebrow={`Transparent ${city.currency} Investment`}
                        title={`${cleanTitle} Pricing in ${city.name}`}
                        subtitle={`Clear milestone packages for ${city.name}, ${city.country} businesses. Every package includes dedicated engineering, staging demos, and full source-code ownership.`}
                        rightSlot={
                            <Link
                                href="/pricing"
                                className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#0047AB] hover:underline"
                            >
                                <span>Compare All BitWorks Packages</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                        }
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                        {plans.map((plan) => {
                            const formattedPrice = formatPrice(plan.price);
                            const showSuffix = shouldShowProjectSuffix(formattedPrice);
                            const isFeatured = Boolean(plan.popular);

                            return (
                                <div
                                    key={plan.key}
                                    className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all overflow-hidden ${
                                        isFeatured
                                            ? 'bg-[#050C1B] text-white border-2 border-[#E5A83B]/75 shadow-[0_28px_70px_-20px_rgba(5,12,27,0.55)]'
                                            : 'bg-white text-[#071124] border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#0047AB]/40'
                                    }`}
                                >
                                    {isFeatured && (
                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute -top-24 -right-24 w-60 h-60 rounded-full bg-[#0047AB]/35 blur-[80px]"
                                        />
                                    )}

                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between gap-2 mb-4">
                                            <h3
                                                className={`font-heading text-lg font-extrabold tracking-tight ${
                                                    isFeatured ? 'text-white' : 'text-[#071124]'
                                                }`}
                                            >
                                                {plan.name}
                                            </h3>
                                            {isFeatured && (
                                                <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#040914] whitespace-nowrap shrink-0">
                                                    Most Chosen
                                                </span>
                                            )}
                                        </div>

                                        <div className="pb-6 mb-6 border-b border-current/10">
                                            <div
                                                className={`font-heading text-3xl sm:text-[34px] font-extrabold tracking-[-0.025em] tabular-nums leading-none ${
                                                    isFeatured ? 'text-[#E5A83B]' : 'text-[#0047AB]'
                                                }`}
                                            >
                                                {formattedPrice}
                                            </div>
                                            <p
                                                className={`text-xs mt-2 ${
                                                    isFeatured ? 'text-slate-400' : 'text-slate-500'
                                                }`}
                                            >
                                                {showSuffix
                                                    ? `Fixed-milestone project estimate (${city.currency})`
                                                    : formattedPrice.toLowerCase().includes('/mo')
                                                        ? `Monthly engineering & growth retainer (${city.currency})`
                                                        : 'Tailored to multi-team or enterprise scope'}
                                            </p>
                                        </div>

                                        <ul className="space-y-3 mb-8">
                                            {plan.features.map((feat, fIdx) => (
                                                <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                                                    <Check
                                                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                                                            isFeatured ? 'text-[#00C896]' : 'text-[#0047AB]'
                                                        }`}
                                                        aria-hidden="true"
                                                    />
                                                    <span className={isFeatured ? 'text-slate-200' : 'text-slate-600'}>
                                                        {feat}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="relative z-10 space-y-2.5">
                                        <button
                                            type="button"
                                            onClick={() => openScopedModal(plan.name, formattedPrice)}
                                            className={`w-full py-3.5 px-5 rounded-full font-heading font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                                                isFeatured
                                                    ? 'bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] shadow-[0_10px_28px_-8px_rgba(229,168,59,0.45)]'
                                                    : 'bg-[#071124] hover:bg-[#0047AB] text-white'
                                            }`}
                                        >
                                            <span>
                                                {isFeatured ? `Start ${plan.name}` : `Request ${plan.name} Scope`}
                                            </span>
                                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                        </button>

                                        <a
                                            href={buildWhatsAppUrl(`${plan.name} — ${formattedPrice}`)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`w-full py-2.5 px-4 rounded-full font-semibold text-xs inline-flex items-center justify-center gap-1.5 border transition-colors ${
                                                isFeatured
                                                    ? 'border-white/[0.15] text-slate-300 hover:bg-white/[0.06] hover:text-white'
                                                    : 'border-slate-200 text-slate-600 hover:border-[#0047AB] hover:text-[#0047AB]'
                                            }`}
                                        >
                                            <MessageCircle className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                                            <span>Ask about this tier on WhatsApp</span>
                                        </a>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Procurement & Risk Reversal Strip */}
                    <div className="rounded-2xl bg-white border border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600 shadow-sm">
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                            <span className="inline-flex items-center gap-1.5 font-heading font-bold text-[#071124]">
                                <ShieldCheck className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                                Milestone-gated payments
                            </span>
                            <span>Accepted: {BUSINESS_INFO.paymentAccepted}</span>
                        </div>
                        <Link
                            href="/free-technical-audit"
                            className="font-heading font-bold text-[#0047AB] hover:underline inline-flex items-center gap-1"
                        >
                            <span>Need a technical audit first?</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════
                8. INTERACTIVE DELIVERY PROCESS + VISUAL CASE STUDIES
               ═══════════════════════════════════════════════════════════════ */}
            <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
                    {/* Interactive Sprint Stepper */}
                    {deliverySteps.length > 0 && (
                        <InteractiveSequenceStepper
                            eyebrow="Sprint Governance"
                            heading={`How We Deliver ${cleanTitle} in ${city.name}`}
                            steps={deliverySteps}
                        />
                    )}

                    {/* Verified Shipped Platforms with Real Product Screenshots */}
                    <div className="space-y-10">
                        <SectionHeader
                            eyebrow="Verified Engineering Proof"
                            title="Production Platforms Shipped by BitWorks"
                            subtitle="Inspect real systems our engineers have architected and launched across fintech, real estate, healthcare, and agriculture."
                            rightSlot={
                                <Link
                                    href="/case-studies"
                                    className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#0047AB] hover:underline"
                                >
                                    <span>View All Case Studies</span>
                                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </Link>
                            }
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {FLAGSHIP_CASE_STUDIES.map((cs) => {
                                const thumb =
                                    cs.slug === 'agritech-yield-forecasting' && cs.screenshots[1]
                                        ? cs.screenshots[1]
                                        : cs.screenshots[0];
                                const isPortrait = PORTRAIT_CASE_SLUGS.has(cs.slug);

                                return (
                                    <Link
                                        key={cs.slug}
                                        href={`/case-studies/${cs.slug}`}
                                        className="group rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:border-[#0047AB] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                                    >
                                        <div>
                                            {/* Visual Product Showcase Stage */}
                                            <div className="relative h-44 bg-[#050C1B] overflow-hidden border-b border-slate-200/80">
                                                {thumb && isPortrait ? (
                                                    <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_50%_20%,rgba(0,71,171,0.42),rgba(5,12,27,1)_75%)] pt-4">
                                                        <div className="relative w-[108px] h-[156px] rounded-t-2xl overflow-hidden border-x-2 border-t-2 border-white/20 shadow-2xl group-hover:scale-105 transition-transform duration-300">
                                                            <Image
                                                                src={thumb.src}
                                                                alt={thumb.alt}
                                                                fill
                                                                className="object-cover object-top"
                                                                sizes="140px"
                                                            />
                                                        </div>
                                                    </div>
                                                ) : thumb ? (
                                                    <>
                                                        <Image
                                                            src={thumb.src}
                                                            alt={thumb.alt}
                                                            fill
                                                            className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                                                            sizes="(min-width: 1024px) 280px, 100vw"
                                                        />
                                                        <div className="absolute inset-0 bg-gradient-to-t from-[#050C1B]/75 via-[#050C1B]/10 to-transparent" />
                                                    </>
                                                ) : null}

                                                <span className="absolute top-3 left-3 font-heading text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-[#050C1B]/85 backdrop-blur-sm border border-white/15 text-[#00C896]">
                                                    {cs.sector.split('/')[0].trim()}
                                                </span>
                                            </div>

                                            <div className="p-5 space-y-2">
                                                <h3 className="font-heading text-base font-extrabold text-[#071124] group-hover:text-[#0047AB] transition-colors leading-snug">
                                                    {cs.client}
                                                </h3>
                                                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                                                    {cs.subtitle}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="px-5 py-3.5 bg-[#FAFBFD] border-t border-slate-200/80 flex items-center justify-between font-heading text-xs font-bold text-[#0047AB]">
                                            <span>Read Case Study</span>
                                            <ArrowUpRight
                                                className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                aria-hidden="true"
                                            />
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════
                9. AEO-OPTIMIZED FAQ ACCORDION (Matches FAQPage JSON-LD 100%)
               ═══════════════════════════════════════════════════════════════ */}
            <section className="py-16 sm:py-24 bg-[#FAFBFD] border-b border-slate-200/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
                            <span className="inline-flex items-center gap-2 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#0047AB]">
                                <span className="w-5 h-0.5 rounded-full bg-[#0047AB]" aria-hidden="true" />
                                <span>Common Questions · {city.name}</span>
                            </span>
                            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.03em] leading-tight">
                                {cleanTitle} in {city.name} — Frequently Asked Questions
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                Clear, written answers on pricing, mobile performance, payment integrations, and project handover in {city.name}, {city.country}.
                            </p>
                            <div className="flex flex-col gap-2.5 pt-2">
                                <Link
                                    href="/book-a-call"
                                    className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#0047AB] hover:underline"
                                >
                                    <span>Ask a Solutions Architect</span>
                                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </Link>
                                <a
                                    href={buildWhatsAppUrl('FAQ Question')}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#008f6b] hover:underline"
                                >
                                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Ask directly on WhatsApp</span>
                                </a>
                            </div>
                        </div>

                        <div className="lg:col-span-8 divide-y divide-slate-200/80 bg-white rounded-2xl px-5 sm:px-7 border border-slate-200/90 shadow-sm">
                            {combinedFaqs.map((item, idx) => {
                                const isOpen = openFaq === idx;
                                const num = String(idx + 1).padStart(2, '0');
                                return (
                                    <div key={item.q} className="group">
                                        <button
                                            type="button"
                                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                                            aria-expanded={isOpen}
                                            className="w-full py-5 sm:py-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                                        >
                                            <div className="flex items-start gap-4">
                                                <span
                                                    className={`font-mono text-xs pt-1 shrink-0 transition-colors ${
                                                        isOpen ? 'text-[#0047AB] font-bold' : 'text-slate-400'
                                                    }`}
                                                >
                                                    {num}
                                                </span>
                                                <span className="font-heading font-bold text-sm sm:text-base text-[#071124] group-hover:text-[#0047AB] transition-colors leading-snug">
                                                    {item.q}
                                                </span>
                                            </div>
                                            <span
                                                className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                                    isOpen
                                                        ? 'bg-[#071124] border-[#071124] text-[#00C896]'
                                                        : 'border-slate-200 text-slate-500 group-hover:border-[#0047AB] group-hover:text-[#0047AB]'
                                                }`}
                                                aria-hidden="true"
                                            >
                                                {isOpen ? (
                                                    <Minus className="w-3.5 h-3.5" />
                                                ) : (
                                                    <Plus className="w-3.5 h-3.5" />
                                                )}
                                            </span>
                                        </button>
                                        {isOpen && (
                                            <div className="pb-6 pl-8 sm:pl-9 pr-4 sm:pr-10">
                                                <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════
                10. INTERNAL LINKING MESH (Related City Services + Regional Hubs)
               ═══════════════════════════════════════════════════════════════ */}
            <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    {relatedServices.length > 0 && (
                        <div className="space-y-8">
                            <SectionHeader
                                eyebrow={`Complementary Capabilities · ${city.name}`}
                                title={`Related Services in ${city.name}`}
                                subtitle={`High-impact engineering capabilities that pair cleanly with ${cleanTitle.toLowerCase()} to accelerate revenue and operations.`}
                                rightSlot={
                                    <Link
                                        href="/services"
                                        className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#0047AB] hover:underline"
                                    >
                                        <span>Browse All Services</span>
                                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </Link>
                                }
                            />

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {relatedServices.map((rel) => {
                                    const relCleanTitle = rel.title
                                        .replace(/\s+in\s+Kenya$/i, '')
                                        .replace(/\s+Kenya$/i, '')
                                        .trim();
                                    return (
                                        <Link
                                            key={rel.id}
                                            href={`/${rel.id}/${city.slug}`}
                                            className="group relative rounded-2xl bg-[#FAFBFD] border border-slate-200/90 p-6 sm:p-7 hover:bg-white hover:border-[#0047AB] hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-5 overflow-hidden"
                                        >
                                            <div className="space-y-3">
                                                <div className="w-11 h-11 rounded-xl bg-[#071124] text-[#00C896] flex items-center justify-center group-hover:bg-[#0047AB] group-hover:text-white transition-colors shadow-sm">
                                                    <Layers className="w-5 h-5" aria-hidden="true" />
                                                </div>
                                                <h3 className="font-heading text-base sm:text-lg font-extrabold text-[#071124] group-hover:text-[#0047AB] transition-colors">
                                                    {relCleanTitle} in {city.name}
                                                </h3>
                                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                                                    {rel.description}
                                                </p>
                                            </div>
                                            <div className="flex items-center justify-between pt-3.5 border-t border-slate-200/80 font-heading text-xs font-bold text-[#0047AB]">
                                                <span>Explore in {city.name}</span>
                                                <ArrowRight
                                                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                                                    aria-hidden="true"
                                                />
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Cross-City Coverage Strip */}
                    <div className="rounded-3xl bg-gradient-to-r from-[#FAFBFD] via-white to-[#0047AB]/[0.04] border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="space-y-1.5">
                            <span className="inline-flex items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#0047AB]">
                                <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>East Africa Service Coverage</span>
                            </span>
                            <h3 className="font-heading text-lg font-extrabold text-[#071124]">
                                Also Delivering {cleanTitle} Across Core Cities
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-600">
                                Operating across multiple hubs? View local pricing, payment rails, and delivery notes for other regional markets.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                            {otherCities.map((other) => (
                                <Link
                                    key={other.slug}
                                    href={`/${service.id}/${other.slug}`}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-slate-200 hover:border-[#0047AB] hover:text-[#0047AB] font-heading text-xs font-bold text-[#071124] shadow-sm transition-all hover:-translate-y-0.5"
                                >
                                    <MapPin className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                                    <span>
                                        {cleanTitle} in {other.name}
                                    </span>
                                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════
                11. FINAL OBSIDIAN SALES CONVERSION SECTION
               ═══════════════════════════════════════════════════════════════ */}
            <section className="relative py-20 sm:py-24 overflow-hidden bg-[#040914] text-white">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_100%)]"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 left-1/4 w-[480px] h-[480px] rounded-full bg-[#0047AB]/25 blur-[140px]"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[#00C896]/14 blur-[120px]"
                />

                <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#00C896]">
                        Ready to Scope · {city.name}, {city.country}
                    </span>

                    <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-white">
                        Launch Your {cleanTitle} Project in{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E5A83B] via-[#F7D782] to-[#E5A83B]">
                            {city.name}
                        </span>
                    </h2>

                    <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
                        Send your project brief today and receive a direct engineer-reviewed architecture plan, fixed {city.currency} milestones, and launch schedule within 24 hours.
                    </p>

                    <div className="flex flex-wrap justify-center gap-3.5 pt-2">
                        <button
                            type="button"
                            onClick={() => openScopedModal()}
                            className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-heading font-bold text-sm bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] shadow-[0_14px_36px_-8px_rgba(229,168,59,0.5)] transition-all hover:-translate-y-0.5 cursor-pointer"
                        >
                            <span>Request Scoped {city.name} Proposal</span>
                            <ArrowRight
                                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                                aria-hidden="true"
                            />
                        </button>

                        <a
                            href={buildWhatsAppUrl('Ready to Start')}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                                trackEvent('whatsapp_click', {
                                    source_page: `/${service.id}/${city.slug}`,
                                    city: city.slug,
                                })
                            }
                            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-heading font-semibold text-sm bg-[#00C896]/15 hover:bg-[#00C896]/25 border border-[#00C896]/40 text-white transition-all"
                        >
                            <MessageCircle className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                            <span>Chat on WhatsApp</span>
                        </a>

                        <Link
                            href="/book-a-call"
                            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-heading font-semibold text-sm bg-white/[0.05] hover:bg-white/[0.11] border border-white/[0.14] text-white transition-all"
                        >
                            <Phone className="w-4 h-4 text-[#E5A83B]" aria-hidden="true" />
                            <span>Book 15-Min Call</span>
                        </Link>
                    </div>

                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 pt-4 text-xs text-slate-400">
                        <Link
                            href={`/services/${service.id}`}
                            className="hover:text-white underline underline-offset-4 transition-colors"
                        >
                            Full {service.title} Details
                        </Link>
                        <Link
                            href={`/locations/${city.slug}`}
                            className="hover:text-white underline underline-offset-4 transition-colors"
                        >
                            {city.name} Regional Hub
                        </Link>
                        <Link
                            href="/case-studies"
                            className="hover:text-white underline underline-offset-4 transition-colors"
                        >
                            Verified Case Studies
                        </Link>
                        <Link
                            href={`/get-a-quote?city=${city.slug}&service=${service.id}`}
                            className="hover:text-white underline underline-offset-4 transition-colors"
                        >
                            Interactive Cost Estimator
                        </Link>
                    </div>
                </div>
            </section>

            {/* Scoped Project Inquiry Modal */}
            <HireModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                context={modalContext}
            />
        </main>
    );
}
