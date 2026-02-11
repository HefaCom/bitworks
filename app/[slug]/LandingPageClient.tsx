'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    CheckCircle,
    ArrowRight,
    Lightbulb,
    HelpCircle,
    DollarSign,
    Star,
    ShieldCheck,
    TrendingUp,
    Users,
    ChevronDown,
    ChevronUp,
    Sparkles,
    Clock,
    Shield,
    AlertTriangle,
    Phone,
} from 'lucide-react';
import { useState } from 'react';
import { useHydration } from '../hooks/useHydration';
import type { Service } from '../data/services';
import Breadcrumbs from '../components/landing/Breadcrumbs';
import PainPoints from '../components/landing/PainPoints';
import LocalSEO from '../components/landing/LocalSEO';
import RelatedServices from '../components/landing/RelatedServices';
import SocialProofBar from '../components/landing/SocialProofBar';

interface LandingPageClientProps {
    service: Service;
}

export default function LandingPageClient({ service }: LandingPageClientProps) {
    const isHydrated = useHydration();
    const [activeSubService, setActiveSubService] = useState<string | null>(null);
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <main>
            {/* Breadcrumbs */}
            <Breadcrumbs
                items={[
                    { label: 'Services', href: '/services' },
                    { label: service.title },
                ]}
            />

            {/* ── Hero Section ── */}
            <section className={`pt-20 pb-16 bg-gradient-to-br ${service.color} text-white`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
                            <Sparkles className="w-4 h-4" />
                            <span className="text-sm font-semibold tracking-wide">Professional {service.title}</span>
                        </div>
                        <div className="mb-6">{service.icon}</div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                            {service.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
                            {service.description}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/contact"
                                className="group relative inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-white text-[#1C1C1C] font-bold text-lg hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center">
                                    Get a Free Quote
                                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                </span>
                                <div className="absolute inset-0 -translate-x-[100%] group-hover:translate-x-[100%] bg-gradient-to-r from-transparent via-[#0047AB]/10 to-transparent transition-transform duration-1000 ease-in-out skew-x-12" />
                            </Link>
                            <Link
                                href="/portfolio"
                                className="inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-sm text-white font-bold text-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
                            >
                                View Our Work
                            </Link>
                        </div>

                        {/* Trust Badges */}
                        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-8 text-sm text-white/80">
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
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── Social Proof Bar ── */}
            <SocialProofBar serviceTitle={service.title} />

            {/* ── Sub Services (if available) ── */}
            {service.subServices && service.subServices.length > 0 && (
                <section className="py-20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-[#0047AB]/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">
                                What We Offer
                            </h2>
                            <p className="text-lg text-gray-600">Choose the specialization that fits your needs</p>
                        </motion.div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {service.subServices.map((sub, index) => (
                                <motion.div
                                    key={sub.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <Link
                                        href={`/${sub.id}`}
                                        className={`group block p-8 rounded-2xl border-2 transition-all duration-300 ${activeSubService === sub.id
                                            ? 'border-[#0047AB] bg-[#0047AB]/5 shadow-lg'
                                            : 'border-gray-100 bg-white hover:border-[#0047AB]/30 hover:shadow-md'
                                            }`}
                                        onMouseEnter={() => setActiveSubService(sub.id)}
                                        onMouseLeave={() => setActiveSubService(null)}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} text-white flex items-center justify-center flex-shrink-0`}>
                                                {sub.icon}
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-[#1C1C1C] group-hover:text-[#0047AB] transition-colors mb-2">
                                                    {sub.title}
                                                </h3>
                                                <p className="text-gray-600">{sub.description}</p>
                                                <span className="inline-flex items-center text-[#0047AB] font-semibold text-sm mt-3 group-hover:translate-x-1 transition-transform">
                                                    Learn more <ArrowRight className="w-4 h-4 ml-1" />
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ── Pain Points Section ── */}
            <PainPoints
                painPoints={service.painPoints}
                serviceTitle={service.title}
            />

            {/* ── Long Description ── */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto text-center"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-8">
                            Why Choose BitWorks for {service.title}?
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed">{service.longDescription}</p>
                    </motion.div>
                </div>
            </section>

            {/* ── Key Features ── */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">What&apos;s Included</h2>
                        <p className="text-lg text-gray-600">Everything you need for professional {service.title.toLowerCase()}</p>
                    </motion.div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {service.features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                viewport={{ once: true }}
                                className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100 shadow-sm"
                            >
                                <CheckCircle className="w-5 h-5 text-[#00C896] mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700 font-medium">{feature}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Technologies ── */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0047AB]/5 border border-[#0047AB]/10 mb-6">
                            <Lightbulb className="w-4 h-4 text-[#0047AB]" />
                            <span className="text-sm font-bold text-[#0047AB] tracking-wide">Our Tech Stack</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C]">Technologies We Use</h2>
                    </motion.div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {service.technologies.map((tech, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                viewport={{ once: true }}
                                className="px-5 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-gray-700 font-medium text-sm hover:bg-[#0047AB] hover:text-white hover:border-[#0047AB] transition-all duration-300 cursor-default"
                            >
                                {tech}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Pricing ── */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 mb-6">
                            <DollarSign className="w-4 h-4 text-[#FFD700]" />
                            <span className="text-sm font-bold text-[#1C1C1C] tracking-wide">Transparent Pricing</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">Invest in Growth, Not Guesswork</h2>
                        <p className="text-lg text-gray-600">Every plan includes a free strategy session. Most businesses choose Professional.</p>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[service.pricing.basic, service.pricing.professional, service.pricing.enterprise].map((plan, index) => {
                            const isProfessional = index === 1 && service.pricing.professional.popular;
                            // Anchoring: show a "value" price that's ~1.5x the actual price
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
                    {/* Money-back guarantee */}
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

            {/* ── Process ── */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C896]/10 border border-[#00C896]/20 mb-6">
                            <TrendingUp className="w-4 h-4 text-[#00C896]" />
                            <span className="text-sm font-bold text-[#1C1C1C] tracking-wide">Our Process</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">How We Work</h2>
                        <p className="text-lg text-gray-600">A proven process that delivers results every time</p>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {service.process.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="relative text-center"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0047AB] to-[#003A8A] text-white flex items-center justify-center mx-auto mb-4 shadow-lg">
                                    {step.icon}
                                </div>
                                <div className="absolute top-8 right-0 w-10 text-3xl font-bold text-gray-100 hidden lg:block">
                                    {index < service.process.length - 1 && '→'}
                                </div>
                                <span className="inline-block px-3 py-1 rounded-full bg-[#0047AB]/10 text-[#0047AB] text-xs font-bold mb-3">
                                    Step {step.step}
                                </span>
                                <h3 className="text-lg font-bold text-[#1C1C1C] mb-2">{step.title}</h3>
                                <p className="text-gray-600 text-sm">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FAQs ── */}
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
                        <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C]">Frequently Asked Questions</h2>
                    </motion.div>
                    <div className="space-y-4">
                        {service.faqs.map((faq, index) => (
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

            {/* ── Local SEO Section ── */}
            <LocalSEO
                serviceSlug={service.id}
                serviceTitle={service.title}
                nearMeKeywords={service.nearMeKeywords}
            />

            {/* ── Related Services ── */}
            <RelatedServices currentServiceId={service.id} />

            {/* ── CTA Section — Urgency + Loss Aversion + Risk Reversal ── */}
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
                            <span className="text-red-300 text-sm font-bold tracking-wide uppercase">Limited Spots Available This Month</span>
                        </div>

                        {/* Loss Aversion headline */}
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                            Every Day Without Professional<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#FFA500] to-[#FFD700]">
                                {service.title} Costs You Customers
                            </span>
                        </h2>

                        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            Your competitors are already investing in {service.title.toLowerCase()}. Don&apos;t let them capture the leads that should be yours.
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

                        {/* Primary CTA */}
                        <div className="pt-4">
                            <Link
                                href="/contact"
                                className="group relative inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-[#0A0F1C] bg-[#FFD700] rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,215,0,0.5)]"
                            >
                                <span className="relative z-10 flex items-center gap-3">
                                    <Phone className="w-5 h-5" />
                                    Claim Your Free Strategy Session
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </span>
                                <div className="absolute inset-0 -translate-x-[100%] group-hover:translate-x-[100%] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 ease-in-out skew-x-12" />
                            </Link>
                            <p className="mt-4 text-sm text-white/40">
                                No credit card required. No obligation. No pushy sales calls.
                            </p>
                        </div>

                        {/* Secondary links */}
                        <div className="flex flex-wrap justify-center gap-6 pt-4">
                            <Link
                                href={`/services/${service.id}`}
                                className="text-white/60 hover:text-white transition-colors text-sm underline underline-offset-4"
                            >
                                View full service details →
                            </Link>
                            <Link
                                href="/services"
                                className="text-white/60 hover:text-white transition-colors text-sm underline underline-offset-4"
                            >
                                Browse all services →
                            </Link>
                            <Link
                                href="/portfolio"
                                className="text-white/60 hover:text-white transition-colors text-sm underline underline-offset-4"
                            >
                                See our portfolio →
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
