'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Star, ArrowRight, Info } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import type { GeoServicePricing } from '../../data/geoServices';

interface GeoPricingProps {
  region: 'us' | 'uk';
  /** Pass service.pricing to override the default web-design plans on individual service pages */
  customPlans?: GeoServicePricing;
}

type PlanKey = 'starter' | 'professional' | 'business';

/* ── Default web-design plans (shown on landing pages) ── */
const defaultPlans = {
  us: {
    symbol: '$',
    tagline: 'Transparent, predictable pricing. Plans start at less than $8 a day — less than your morning coffee.',
    starter: {
      name: 'Starter', subtitle: 'Get online fast and start getting found',
      price: 249, suffix: '/mo', popular: false, cta: 'Get Started →',
      features: [
        'Custom responsive website', 'Domain, hosting, SSL & security',
        '1 Google Workspace Email', 'ADA/accessibility compliant',
        '10 content updates per month', 'Speed & Core Web Vitals optimized',
        'Basic SEO setup', 'Basic Google Analytics',
        'Monthly uptime monitoring', 'Basic e-commerce (up to 20 products)',
      ],
      tooltips: { '1 Google Workspace Email': 'Professional @yourdomain.com email address included' },
    },
    professional: {
      name: 'Professional', subtitle: 'The complete online presence — built to rank and convert',
      price: 449, suffix: '/mo', popular: true, cta: 'Get Started →',
      features: [
        'Everything in Starter', 'Premium custom design (full brand alignment)',
        '3 Google Workspace Emails', 'Google Business Profile setup & management',
        'On-page SEO optimization', '1–2 SEO blog posts per month',
        'Unlimited content updates', 'Booking system & CRM integration',
        'Google Analytics 4 & monthly performance report',
        'Full e-commerce (unlimited products)', 'Priority email & chat support',
      ],
      tooltips: {
        '3 Google Workspace Emails': 'Three professional @yourdomain.com email addresses',
        'Google Business Profile setup & management': 'We fully manage your GBP — posts, photos, reviews, Q&A',
      },
    },
    business: {
      name: 'Business', subtitle: 'Your full digital team — dedicated, on demand',
      price: 749, suffix: '+/mo', popular: false, cta: 'Get Started →',
      features: [
        'Everything in Professional', 'Custom web application development',
        '5 Google Workspace Emails', 'Dedicated account manager',
        'Advanced SEO strategy & execution', 'AI chatbot or lead capture automation',
        'Advanced Analytics dashboard (custom KPIs)', 'Same-day support SLA',
        'Monthly strategy call', 'AI-powered content editor',
      ],
      tooltips: { 'Custom web application development': 'Portals, booking systems, client dashboards, and bespoke web apps' },
    },
  },
  uk: {
    symbol: '£',
    tagline: 'Trusted by 1,000+ businesses. Plans start at less than £6 a day — less than your morning coffee.',
    starter: {
      name: 'Starter', subtitle: 'Get online fast and start getting found on Google',
      price: 199, suffix: '/mo', popular: false, cta: 'Get Started →',
      features: [
        'Custom responsive website', 'Domain, hosting, SSL & security',
        '1 Google Workspace Email', 'WCAG 2.1 accessibility compliant',
        '10 content updates per month', 'Speed & Core Web Vitals optimised',
        'Basic SEO setup', 'Basic Google Analytics',
        'Monthly uptime monitoring', 'Basic e-commerce (up to 20 products)',
      ],
      tooltips: { '1 Google Workspace Email': 'Professional @yourdomain.com email address included' },
    },
    professional: {
      name: 'Professional', subtitle: 'The complete online presence — built to rank and convert',
      price: 349, suffix: '/mo', popular: true, cta: 'Get Started →',
      features: [
        'Everything in Starter', 'Premium custom design (full brand alignment)',
        '3 Google Workspace Emails', 'Google Business Profile setup & management',
        'On-page SEO optimisation', '1–2 SEO blog posts per month',
        'Unlimited content updates', 'Booking system & CRM integration',
        'Google Analytics 4 & monthly performance report',
        'Full e-commerce (unlimited products)', 'GDPR-compliant cookie consent & privacy setup',
        'Priority email & chat support',
      ],
      tooltips: {
        '3 Google Workspace Emails': 'Three professional @yourdomain.com email addresses',
        'GDPR-compliant cookie consent & privacy setup': 'Cookie banner, privacy policy, and data processing docs included',
      },
    },
    business: {
      name: 'Business', subtitle: 'Your full digital team — dedicated, on demand',
      price: 599, suffix: '+/mo', popular: false, cta: 'Get Started →',
      features: [
        'Everything in Professional', 'Custom web application development',
        '5 Google Workspace Emails', 'Dedicated account manager',
        'Advanced SEO strategy & execution', 'AI chatbot or lead capture automation',
        'Advanced Analytics dashboard (custom KPIs)', 'Same-day support SLA',
        'Monthly strategy call', 'AI-powered content editor',
      ],
      tooltips: { 'Custom web application development': 'Portals, booking systems, client dashboards, and bespoke web apps' },
    },
  },
};

function TooltipIcon({ text }: { text: string }) {
  const [show, setShow] = useState(false);
  return (
    <span className="relative inline-flex ml-1">
      <button
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        className="text-gray-400 hover:text-gray-600 transition-colors"
        aria-label="More info"
      >
        <Info className="w-3.5 h-3.5" />
      </button>
      {show && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 text-xs bg-gray-900 text-white rounded-lg p-2.5 shadow-xl z-50 leading-relaxed">
          {text}
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
        </span>
      )}
    </span>
  );
}

export default function GeoPricing({ region, customPlans }: GeoPricingProps) {
  const planOrder: PlanKey[] = ['starter', 'professional', 'business'];
  const symbol = region === 'us' ? '$' : '£';

  /* Resolve which plan set to use */
  const tagline = customPlans?.tagline ?? defaultPlans[region].tagline;
  const plans = customPlans
    ? { starter: customPlans.starter, professional: customPlans.professional, business: customPlans.business }
    : { starter: defaultPlans[region].starter, professional: defaultPlans[region].professional, business: defaultPlans[region].business };

  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#0047AB08,transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 mb-6"
          >
            <Star className="w-4 h-4 text-[#FFD700]" />
            <span className="text-sm font-bold text-[#1C1C1C] tracking-wide">Simple, Transparent Pricing</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-[#1C1C1C] mb-4 tracking-tight"
          >
            Plans That Scale With Your Business
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600"
          >
            {tagline}
          </motion.p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mt-12">
          {planOrder.map((planKey, index) => {
            const plan = plans[planKey];
            const isPro = plan.popular;
            const priceIsCustom = plan.price === 'Custom';

            return (
              <motion.div
                key={planKey}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-3xl flex flex-col transition-all duration-300 ${
                  isPro
                    ? 'bg-[#0D1F4E] text-white shadow-2xl shadow-[#0047AB]/30 scale-105 border-0 z-10'
                    : 'bg-white text-[#1C1C1C] border border-gray-200 shadow-sm hover:shadow-lg'
                }`}
              >
                {/* Most Popular badge */}
                {isPro && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center">
                    <span className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full bg-[#0047AB] text-white text-xs font-black uppercase tracking-wider shadow-lg border border-[#00C896]/30">
                      <Star className="w-3 h-3 fill-[#FFD700] text-[#FFD700]" />
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="p-8 flex flex-col h-full">
                  {/* Plan name */}
                  <div className="mb-6">
                    <p className={`text-xs font-black uppercase tracking-widest mb-2 ${isPro ? 'text-[#00C896]' : 'text-[#0047AB]'}`}>
                      {plan.name}
                    </p>
                    <p className={`text-sm leading-relaxed ${isPro ? 'text-gray-300' : 'text-gray-500'}`}>
                      {plan.subtitle}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="mb-8">
                    {priceIsCustom ? (
                      <div className={`text-4xl font-black ${isPro ? 'text-white' : 'text-[#1C1C1C]'}`}>
                        Custom
                      </div>
                    ) : (
                      <div className="flex items-end gap-1">
                        <span className={`text-5xl font-black ${isPro ? 'text-white' : 'text-[#1C1C1C]'}`}>
                          <span className="text-2xl align-top mt-2 inline-block">{symbol}</span>
                          {plan.price.toLocaleString()}
                        </span>
                        <span className={`text-base font-medium mb-1 ${isPro ? 'text-gray-400' : 'text-gray-400'}`}>
                          {plan.suffix}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-10 flex-1">
                    {plan.features.map((feature, i) => {
                      const tooltip = (plan.tooltips as Record<string, string>)?.[feature];
                      return (
                        <li key={i} className={`flex items-start gap-3 text-sm ${isPro ? 'text-gray-200' : 'text-gray-600'}`}>
                          <CheckCircle className={`w-4 h-4 mt-0.5 shrink-0 ${isPro ? 'text-[#00C896]' : 'text-[#0047AB]'}`} />
                          <span className={i === 0 && feature.startsWith('Everything') ? 'font-semibold' : ''}>
                            {feature}
                          </span>
                          {tooltip && <TooltipIcon text={tooltip} />}
                        </li>
                      );
                    })}
                  </ul>

                  {/* CTA */}
                  <Link
                    href={priceIsCustom ? '/contact' : '/contact'}
                    className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm transition-all duration-300 ${
                      isPro
                        ? 'bg-gradient-to-r from-[#0047AB] to-[#00C896] text-white hover:shadow-lg hover:-translate-y-0.5'
                        : 'bg-transparent text-[#1C1C1C] border-2 border-gray-200 hover:border-[#0047AB] hover:text-[#0047AB]'
                    }`}
                  >
                    {plan.cta} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0047AB] inline-block" />
            <strong>No contracts. No lock-in.</strong>
            <span>Cancel anytime — you stay because results speak for themselves.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
