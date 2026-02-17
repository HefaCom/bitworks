'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    CheckCircle,
    ArrowRight,
    AlertTriangle,
    ShieldCheck,
    Clock,
    Shield,
    Phone,
    MessageCircle,
    Star,
    ChevronDown,
    ChevronUp,
    Sparkles,
    HelpCircle,
    TrendingUp,
    Award,
    Zap,
    Target,
    Users,
} from 'lucide-react';
import { useState } from 'react';
import { useHydration } from '../../hooks/useHydration';
import Breadcrumbs from './Breadcrumbs';
import SocialProofBar from './SocialProofBar';
import type { SEOLandingPageData } from './seoLandingTypes';

interface SEOLandingPageClientProps {
    data: SEOLandingPageData;
}

export default function SEOLandingPageClient({ data }: SEOLandingPageClientProps) {
    const isHydrated = useHydration();
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <main>
            {/* Breadcrumbs */}
            <Breadcrumbs items={data.breadcrumbs} />

            {/* ── Hero Section (Above the fold — emotional hook) ── */}
            <section className={`relative pt-24 pb-20 overflow-hidden bg-gradient-to-br ${data.heroGradient}`}>
                {/* Animated background elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-[80px] animate-pulse" />
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/5 rounded-full blur-[100px]" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[120px]" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="text-center max-w-4xl mx-auto text-white"
                    >
                        {/* Eyebrow badge */}
                        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
                            <Sparkles className="w-4 h-4 text-[#FFD700]" />
                            <span className="text-sm font-semibold tracking-wide">{data.eyebrow}</span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                            {data.h1}
                        </h1>

                        <p className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed max-w-3xl mx-auto">
                            {data.heroSubheadline}
                        </p>

                        {/* Dual CTAs */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/contact"
                                className="group relative inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-white text-[#1C1C1C] font-bold text-lg hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center">
                                    {data.primaryCTA}
                                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                </span>
                                <div className="absolute inset-0 -translate-x-[100%] group-hover:translate-x-[100%] bg-gradient-to-r from-transparent via-[#0047AB]/10 to-transparent transition-transform duration-1000 ease-in-out skew-x-12" />
                            </Link>
                            <a
                                href={`https://wa.me/254707615535?text=${encodeURIComponent(data.whatsappMessage)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-sm text-white font-bold text-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
                            >
                                <MessageCircle className="w-5 h-5 mr-2" />
                                {data.secondaryCTA}
                            </a>
                        </div>

                        {/* Trust Badges */}
                        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-10 text-sm text-white/80">
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-[#00C896]" />
                                <span>Free Consultation</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Shield className="w-4 h-4 text-[#00C896]" />
                                <span>No Obligation</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-[#00C896]" />
                                <span>Response Within 2 Hours</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Award className="w-4 h-4 text-[#FFD700]" />
                                <span>87+ Projects Delivered</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── Social Proof Bar ── */}
            <SocialProofBar serviceTitle={data.serviceTitle} />

            {/* ── Pain Points Section (Loss Aversion Psychology) ── */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-14"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-100 mb-6">
                            <AlertTriangle className="w-4 h-4 text-red-500" />
                            <span className="text-sm font-bold text-red-600 tracking-wide">Don&apos;t Make These Mistakes</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">
                            {data.painPointsHeading}
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Imagine watching your competitors steal your customers while you wait…
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                        {data.painPoints.map((point, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="group relative p-6 rounded-2xl border-2 border-red-100 bg-red-50/30 hover:border-red-200 hover:shadow-lg transition-all duration-300"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0">
                                        <AlertTriangle className="w-5 h-5 text-red-500" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-[#1C1C1C] mb-1">{point.problem}</p>
                                        <p className="text-sm text-gray-500">{point.consequence}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Why Bitworks Section (Authority + Hope) ── */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-14"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0047AB]/5 border border-[#0047AB]/10 mb-6">
                            <ShieldCheck className="w-4 h-4 text-[#0047AB]" />
                            <span className="text-sm font-bold text-[#0047AB] tracking-wide">Why Smart Businesses Choose Us</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">
                            {data.whyBitworksHeading}
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {data.whyBitworks.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                viewport={{ once: true }}
                                className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#0047AB]/20 transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0047AB] to-[#003A8A] text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <CheckCircle className="w-6 h-6" />
                                </div>
                                <h3 className="font-bold text-[#1C1C1C] mb-2 text-lg">{item.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Proof stat */}
                    {data.proofStat && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mt-12 text-center"
                        >
                            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#00C896]/10 border border-[#00C896]/20">
                                <Star className="w-5 h-5 text-[#FFD700]" />
                                <span className="text-sm font-bold text-[#1C1C1C]">{data.proofStat}</span>
                            </div>
                        </motion.div>
                    )}
                </div>
            </section>

            {/* ── Pricing Section ── */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 mb-6">
                            <TrendingUp className="w-4 h-4 text-[#FFD700]" />
                            <span className="text-sm font-bold text-[#1C1C1C] tracking-wide">Transparent Pricing</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">Invest in Growth, Not Guesswork</h2>
                        <p className="text-lg text-gray-600">Every plan includes a free strategy session. Most businesses choose Professional.</p>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[data.pricing.basic, data.pricing.professional, data.pricing.enterprise].map((plan, index) => {
                            const isProfessional = index === 1 && data.pricing.professional.popular;
                            const anchoredValues = ['KSh 350,000', 'KSh 600,000', ''];
                            const savings = ['Save KSh 50,000+', 'Save KSh 150,000+', ''];
                            const showAnchor = plan.price !== 'Custom' && anchoredValues[index];
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className={`relative rounded-3xl p-8 transition-all duration-300 ${isProfessional
                                        ? 'bg-gradient-to-br from-[#0047AB] to-[#003A8A] text-white shadow-2xl scale-105 border-0'
                                        : 'bg-white border border-gray-100 shadow-sm hover:shadow-lg'
                                        }`}
                                >
                                    {isProfessional && (
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                            <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#FFD700] text-[#1C1C1C] text-xs font-bold uppercase tracking-wider shadow-lg">
                                                <Star className="w-3 h-3" /> Most Businesses Choose This
                                            </span>
                                        </div>
                                    )}
                                    <h3 className={`text-xl font-bold mb-2 ${isProfessional ? 'text-white' : 'text-[#1C1C1C]'}`}>
                                        {plan.name}
                                    </h3>
                                    <div className="mb-6">
                                        {showAnchor && (
                                            <span className={`text-lg line-through ${isProfessional ? 'text-white/50' : 'text-gray-400'} mr-2`}>
                                                {anchoredValues[index]}
                                            </span>
                                        )}
                                        <span className={`text-3xl font-bold ${isProfessional ? 'text-white' : 'text-[#0047AB]'}`}>
                                            {plan.price}
                                        </span>
                                        {plan.price !== 'Custom' && <span className={`text-sm font-normal ${isProfessional ? 'text-white/70' : 'text-gray-400'}`}>/project</span>}
                                        {showAnchor && (
                                            <div className="mt-1">
                                                <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${isProfessional ? 'bg-[#FFD700]/20 text-[#FFD700]' : 'bg-green-50 text-green-600'}`}>
                                                    <TrendingUp className="w-3 h-3" /> {savings[index]}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                    <ul className="space-y-3 mb-8">
                                        {plan.features.map((feature, fIndex) => (
                                            <li key={fIndex} className="flex items-start gap-2">
                                                <CheckCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${isProfessional ? 'text-[#FFD700]' : 'text-[#00C896]'}`} />
                                                <span className={isProfessional ? 'text-white/90' : 'text-gray-600'}>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Link
                                        href="/contact"
                                        className={`block w-full text-center py-3.5 rounded-xl font-bold transition-all duration-300 ${isProfessional
                                            ? 'bg-white text-[#0047AB] hover:bg-white/90 hover:shadow-lg'
                                            : 'bg-[#0047AB] text-white hover:bg-[#003A8A]'
                                            }`}
                                    >
                                        {isProfessional ? 'Start Your Project Today' : 'Get Started'}
                                    </Link>
                                    {isProfessional && (
                                        <p className="text-center text-xs text-white/50 mt-3">No upfront payment required</p>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mt-10"
                    >
                        <div className="inline-flex items-center gap-2 text-sm text-gray-500">
                            <ShieldCheck className="w-5 h-5 text-[#00C896]" />
                            <span>100% Satisfaction Guarantee — if you&apos;re not happy, we&apos;ll make it right</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── Long-Tail Keyword Sections (Topical Authority) ── */}
            {data.longTailSections.map((section, index) => (
                <section
                    key={index}
                    className={`py-20 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                >
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-6">
                                {section.heading}
                            </h2>
                            <div className="prose prose-lg max-w-none">
                                {section.paragraphs.map((para, pIndex) => (
                                    <p key={pIndex} className="text-gray-600 leading-relaxed mb-4">
                                        {para}
                                    </p>
                                ))}
                            </div>
                            {section.bullets && (
                                <ul className="mt-6 space-y-3">
                                    {section.bullets.map((bullet, bIndex) => (
                                        <li key={bIndex} className="flex items-start gap-3">
                                            <CheckCircle className="w-5 h-5 text-[#00C896] mt-0.5 flex-shrink-0" />
                                            <span className="text-gray-700">{bullet}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </motion.div>
                    </div>
                </section>
            ))}

            {/* ── Social Proof / Testimonials ── */}
            <section className="py-20 bg-gradient-to-br from-[#0047AB] to-[#003A8A] text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-14"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Trusted by Businesses Across {data.region}
                        </h2>
                        <p className="text-xl text-white/80">Real results from real clients</p>
                    </motion.div>

                    {/* Stats row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                        {data.stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10"
                            >
                                <div className="text-3xl md:text-4xl font-bold text-[#FFD700] mb-2">{stat.value}</div>
                                <div className="text-sm text-white/70">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Testimonials */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {data.testimonials.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10"
                            >
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 text-[#FFD700] fill-[#FFD700]" />
                                    ))}
                                </div>
                                <p className="text-white/90 mb-4 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                                <div>
                                    <p className="font-bold text-white">{testimonial.name}</p>
                                    <p className="text-sm text-white/60">{testimonial.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FAQs (Schema markup — rich snippet gold) ── */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 border border-purple-100 mb-6">
                            <HelpCircle className="w-4 h-4 text-purple-500" />
                            <span className="text-sm font-bold text-purple-600 tracking-wide">FAQ</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C]">
                            Frequently Asked Questions
                        </h2>
                    </motion.div>

                    <div className="space-y-4">
                        {data.faqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    className="flex items-center justify-between w-full p-6 text-left cursor-pointer"
                                >
                                    <h3 className="text-lg font-semibold text-[#1C1C1C] pr-4">{faq.question}</h3>
                                    {openFaq === index ? (
                                        <ChevronUp className="w-5 h-5 text-[#0047AB] flex-shrink-0" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                                    )}
                                </button>
                                {openFaq === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        transition={{ duration: 0.3 }}
                                        className="px-6 pb-6"
                                    >
                                        <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Internal Linking Section ── */}
            <section className="py-16 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-10"
                    >
                        <h2 className="text-2xl font-bold text-[#1C1C1C] mb-2">Explore More Services</h2>
                        <p className="text-gray-600">Discover how we can help your business grow</p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
                        {data.internalLinks.map((link, index) => (
                            <Link
                                key={index}
                                href={link.href}
                                className="group flex items-center gap-3 p-4 rounded-xl border border-gray-100 hover:border-[#0047AB]/30 hover:shadow-md bg-white transition-all duration-300"
                            >
                                <div className="w-10 h-10 rounded-lg bg-[#0047AB]/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#0047AB]/10 transition-colors">
                                    <ArrowRight className="w-4 h-4 text-[#0047AB]" />
                                </div>
                                <span className="text-sm font-medium text-gray-700 group-hover:text-[#0047AB] transition-colors">
                                    {link.label}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Final CTA Section (Urgency + Scarcity + Risk Reversal) ── */}
            <section className="relative py-24 overflow-hidden bg-[#0A0F1C]">
                {/* Background glow */}
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#0047AB]/20 rounded-full blur-[120px] animate-pulse" />
                    <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#00C896]/10 rounded-full blur-[100px]" />
                </div>

                <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        {/* Urgency badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                            </span>
                            <span className="text-red-300 text-sm font-bold tracking-wide uppercase">
                                Only 3 Project Slots Left This Month
                            </span>
                        </div>

                        {/* Main CTA headline */}
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                            {data.ctaHeading}
                        </h2>

                        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            {data.ctaSubheading}
                        </p>

                        {/* Risk Reversal badges */}
                        <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm text-gray-300">
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-[#00C896]" />
                                <span>Free Strategy Session</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-[#00C896]" />
                                <span>100% Satisfaction Guarantee</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-5 h-5 text-[#00C896]" />
                                <span>Response in Under 2 Hours</span>
                            </div>
                        </div>

                        {/* Dual CTAs */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                            <Link
                                href="/contact"
                                className="group relative inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-[#0A0F1C] bg-[#FFD700] rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,215,0,0.5)]"
                            >
                                <span className="relative z-10 flex items-center gap-3">
                                    <Phone className="w-5 h-5" />
                                    Book Your Free Audit Now
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </span>
                                <div className="absolute inset-0 -translate-x-[100%] group-hover:translate-x-[100%] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 ease-in-out skew-x-12" />
                            </Link>
                            <a
                                href={`https://wa.me/254707615535?text=${encodeURIComponent(data.whatsappMessage)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-8 py-5 text-lg font-bold text-white bg-[#25D366] rounded-full hover:bg-[#20BA5C] transition-all duration-300 hover:scale-105"
                            >
                                <MessageCircle className="w-5 h-5 mr-2" />
                                WhatsApp Us Now
                            </a>
                        </div>

                        <p className="mt-4 text-sm text-white/40">
                            No credit card required. No obligation. No pushy sales calls.
                        </p>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
