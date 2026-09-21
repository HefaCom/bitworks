'use client';

import { motion } from 'framer-motion';
import { Globe, Search, Zap, BarChart3, CheckCircle, ArrowRight, Code } from 'lucide-react';
import Link from 'next/link';

interface GeoServicesProps {
  region: 'us' | 'uk';
}

const services = [
  {
    id: 'custom-software-development',
    title: 'Custom Software Development',
    icon: <Code className="w-7 h-7" />,
    color: 'from-blue-600 to-indigo-600',
    bgLight: 'bg-blue-50',
    borderHover: 'hover:border-blue-200',
    us: {
      description: 'Bespoke web applications, robust microservice APIs, and enterprise cloud architectures engineered by senior developers aligned with US business hours.',
      benefits: [
        '100% intellectual property & source code ownership',
        'Scalable Next.js, React, Node & Python backends',
        'Stripe, CRM & enterprise database integrations',
        'Bi-weekly agile sprint demos & continuous CI/CD',
        'SOC2, HIPAA & ADA compliance readiness',
      ],
    },
    uk: {
      description: 'Bespoke web applications, robust microservice APIs, and enterprise cloud architectures engineered by senior developers aligned with UK business hours.',
      benefits: [
        '100% intellectual property & source code ownership',
        'Scalable Next.js, React, Node & Python backends',
        'Stripe, Open Banking & CRM integrations',
        'Bi-weekly agile sprint demos & continuous CI/CD',
        'UK GDPR & Cyber Essentials compliance readiness',
      ],
    },
  },
  {
    id: 'web-design',
    title: 'Web Design & Development',
    icon: <Globe className="w-7 h-7" />,
    color: 'from-blue-500 to-blue-600',
    bgLight: 'bg-blue-50',
    borderHover: 'hover:border-blue-200',
    us: {
      description: 'Get a stunning, mobile-first website that turns visitors into paying customers. Built for American businesses that want to dominate their local market.',
      benefits: [
        'ADA / WCAG accessibility compliant',
        'Google Core Web Vitals optimized',
        'Stripe & major payment integrations',
        'Booking & CRM system integration',
        'Unlimited content updates',
      ],
    },
    uk: {
      description: 'A beautifully crafted, mobile-first website built to convert UK visitors into loyal customers — fully compliant with UK regulations.',
      benefits: [
        'WCAG 2.1 accessibility compliant',
        'Google Core Web Vitals optimized',
        'Stripe, Klarna & PayPal integrations',
        'Booking & CRM system integration',
        'Unlimited content updates',
      ],
    },
  },
  {
    id: 'seo-marketing',
    title: 'SEO & Digital Marketing',
    icon: <Search className="w-7 h-7" />,
    color: 'from-red-500 to-rose-600',
    bgLight: 'bg-red-50',
    borderHover: 'hover:border-red-200',
    us: {
      description: 'Outrank your competitors on Google and attract high-intent local customers. Our proven SEO strategies are built for the competitive US market.',
      benefits: [
        '1–2 SEO blog posts per month',
        'Google Business Profile optimization',
        'On-page & technical SEO',
        'Local citation building',
        'Monthly performance reports',
      ],
    },
    uk: {
      description: 'Climb to the top of Google UK results and capture high-intent local customers before your competitors do.',
      benefits: [
        '1–2 SEO blog posts per month',
        'Google Business Profile optimization',
        'On-page & technical SEO',
        'Local citation & directory building',
        'Monthly performance reports',
      ],
    },
  },
  {
    id: 'mobile-apps',
    title: 'Mobile App Development',
    icon: <Zap className="w-7 h-7" />,
    color: 'from-purple-500 to-purple-600',
    bgLight: 'bg-purple-50',
    borderHover: 'hover:border-purple-200',
    us: {
      description: 'Launch polished iOS and Android apps that users actually download and keep. From MVP to enterprise — built for the US market.',
      benefits: [
        'iOS & Android from one codebase',
        'App Store & Google Play deployment',
        'Push notifications & offline mode',
        'Stripe & Apple Pay integrations',
        'User analytics dashboard',
      ],
    },
    uk: {
      description: 'Launch polished iOS and Android apps built for UK consumers — from fintech MVPs to enterprise-grade platforms.',
      benefits: [
        'iOS & Android from one codebase',
        'App Store & Google Play deployment',
        'Push notifications & offline mode',
        'Stripe & Open Banking integrations',
        'User analytics dashboard',
      ],
    },
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    icon: <BarChart3 className="w-7 h-7" />,
    color: 'from-emerald-500 to-emerald-600',
    bgLight: 'bg-emerald-50',
    borderHover: 'hover:border-emerald-200',
    us: {
      description: 'Automate repetitive tasks and deploy AI chatbots that handle customer inquiries 24/7 — so your team focuses on high-value work.',
      benefits: [
        'AI chatbot & automation setup',
        'CRM & workflow integrations',
        'Lead capture automation',
        'Advanced Google Analytics dashboard',
        'Custom AI tools built to order',
      ],
    },
    uk: {
      description: 'Automate your business operations and deploy AI-powered tools that work around the clock — GDPR-compliant by design.',
      benefits: [
        'AI chatbot & automation setup',
        'CRM & workflow integrations',
        'GDPR-compliant lead capture',
        'Advanced Google Analytics dashboard',
        'Custom AI tools built to order',
      ],
    },
  },
];

export default function GeoServices({ region }: GeoServicesProps) {
  return (
    <section id="services" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0047AB]/10 border border-[#0047AB]/20 mb-6"
          >
            <span className="text-sm font-bold text-[#0047AB] tracking-wide">
              {region === 'us' ? '🇺🇸 Services for US Businesses' : '🇬🇧 Services for UK Businesses'}
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-[#1C1C1C] mb-6 tracking-tight"
          >
            Everything Your Business Needs to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0047AB] to-[#00C896]">
              Dominate Online
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            One team. Every digital channel. Measurable results.
          </motion.p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const regionContent = service[region];
            return (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white rounded-3xl p-8 shadow-sm border border-gray-100 ${service.borderHover} hover:shadow-xl transition-all duration-500 group`}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  {service.icon}
                </div>

                <h3 className="text-2xl font-bold text-[#1C1C1C] mb-3 group-hover:text-[#0047AB] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {regionContent.description}
                </p>

                {/* Benefits */}
                <ul className="space-y-3 mb-8">
                  {regionContent.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-[#00C896] mt-0.5 shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/${region}/${service.id}`}
                  className="inline-flex items-center gap-2 text-[#0047AB] font-bold text-sm group-hover:translate-x-1 transition-transform duration-300"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#0047AB] text-white rounded-2xl font-bold text-lg hover:bg-[#003A8A] transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            Start a Free Consultation <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-sm text-gray-500 mt-4">No contracts. Cancel anytime.</p>
        </motion.div>
      </div>
    </section>
  );
}
