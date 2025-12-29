'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Rocket, Target, Sparkles, BarChart3, Shield, CheckCircle2 } from 'lucide-react';
import { useHydration } from '../hooks/useHydration';
import Link from 'next/link';

type Feature = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  gradient: string;
  Icon: React.ComponentType<{ className?: string }>;
  proof: {
    metrics: { label: string; value: string; trend?: string }[];
    note: string;
  };
};

const FEATURES: Feature[] = [
  {
    id: 'speed-to-market',
    title: 'Launch Faster',
    subtitle: 'From idea to impact in days, not months',
    description: "Don't let perfect be the enemy of done. We ship MVPs fast using pre-built, battle-tested architectures.",
    bullets: [
      'Rapid prototypes with production quality',
      'Battle-tested templates & components',
      'Parallelized delivery pipelines',
    ],
    gradient: 'from-[#0047AB] to-[#00C896]',
    Icon: Rocket,
    proof: {
      metrics: [
        { label: 'Time-to-market', value: '48h', trend: 'Initial Draft' },
        { label: 'Avg. Velocity', value: '+34%', trend: 'Sprint Speed' },
        { label: 'Releases', value: 'Weekly', trend: 'Deployment' },
      ],
      note: 'Accelerated delivery without sacrificing code quality or UX polish.',
    },
  },
  {
    id: 'performance-seo',
    title: 'Perform & Rank',
    subtitle: 'Blazing speed meets technical SEO best practices',
    description: "Google loves fast sites. We engineer for Core Web Vitals to ensure you rank higher and convert better.",
    bullets: [
      'Core Web Vitals green by design',
      'Advanced Schema & Semantic HTML',
      'Edge rendering and smart caching',
    ],
    gradient: 'from-[#6D28D9] to-[#22D3EE]',
    Icon: BarChart3,
    proof: {
      metrics: [
        { label: 'CWV Score', value: '98+', trend: 'Performance' },
        { label: 'LCP Time', value: '1.2s', trend: 'Load Speed' },
        { label: 'Traffic', value: '+120%', trend: 'Organic Growth' },
      ],
      note: 'Sites ship fast and stay fast—Google-friendly by default.',
    },
  },
  {
    id: 'conversion-design',
    title: 'Convert More',
    subtitle: 'UX engineered for action and clarity',
    description: "Traffic means nothing without action. Our designs are psychologically triggered to guide users to say 'Yes'.",
    bullets: [
      'Narrative-led, trust-building layouts',
      'Micro-animations that guide attention',
      'A/B optimized CTAs & logic',
    ],
    gradient: 'from-[#F59E0B] to-[#EF4444]',
    Icon: Target,
    proof: {
      metrics: [
        { label: 'Conversion', value: '+28%', trend: 'Uplift' },
        { label: 'Bounce Rate', value: '-22%', trend: 'Improvement' },
        { label: 'Engagement', value: '+31%', trend: 'Time on Page' },
      ],
      note: 'Design decisions backed by data and behavioral patterns.',
    },
  },
  {
    id: 'ai-automation',
    title: 'Automate with AI',
    subtitle: 'Intelligent workflows that scale your team',
    description: "Stop doing busy work. We integrate AI to handle support, lead qualification, and data processing.",
    bullets: [
      'Lead scoring & enrichment agents',
      'Automated content ops & scheduling',
      'Custom AI chatbots & assistants',
    ],
    gradient: 'from-[#0EA5E9] to-[#10B981]',
    Icon: Sparkles,
    proof: {
      metrics: [
        { label: 'Efficiency', value: '3.5x', trend: 'Ops Speed' },
        { label: 'Response', value: '<1m', trend: 'Auto-Reply' },
        { label: 'Savings', value: '-47%', trend: 'Cost/Task' },
      ],
      note: 'Automations that actually stick—measurable savings, happier teams.',
    },
  },
  {
    id: 'secure-reliable',
    title: 'Secure & Reliable',
    subtitle: 'Hardened foundations from day one',
    description: "Sleep easy knowing your platform is secure. We use enterprise-grade security practices for every client.",
    bullets: [
      'Review-ready Auth & Role systems',
      'OWASP-aligned security patterns',
      '24/7 Uptime monitoring & backups',
    ],
    gradient: 'from-[#111827] to-[#374151]',
    Icon: Shield,
    proof: {
      metrics: [
        { label: 'Uptime', value: '99.9%', trend: 'Guarantee' },
        { label: 'Resolution', value: '15m', trend: 'Mean TTR' },
        { label: 'Incidents', value: '0', trend: 'Last Quarter' },
      ],
      note: 'Reliability isn’t a phase—built-in from the first commit.',
    },
  },
];

export default function Features() {
  const [activeIdx, setActiveIdx] = useState(0);
  const isHydrated = useHydration();

  const activeFeature = FEATURES[activeIdx];

  return (
    <section className="py-20 lg:py-28 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0047AB]/5 text-[#0047AB] text-xs font-bold uppercase tracking-widest mb-6 border border-[#0047AB]/10">
              <span className="w-2 h-2 rounded-full bg-[#0047AB] animate-pulse"></span>
              Why BitWorks Kenya
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#1C1C1C] mb-6 leading-tight">
              Engineered for Growth, <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0047AB] to-[#00C896]">
                Built to Convert
              </span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We don't just build websites; we build digital assets that work as hard as you do.
              Five distinct advantages that allow you to scale faster.
            </p>
          </motion.div>
        </div>

        {/* Desktop Interface */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-stretch h-[600px]">

          {/* LEFT COLUMN - Navigation Tabs */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">

            {/* Tabs List */}
            <div className="flex-1 bg-white rounded-3xl p-2 shadow-xl border border-gray-100 flex flex-col gap-2 overflow-y-auto">
              {FEATURES.map((feature, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={feature.id}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full text-left p-4 rounded-2xl transition-all duration-300 flex items-center gap-4 group ${isActive
                      ? 'bg-gray-50 shadow-sm border border-gray-200 ring-1 ring-black/5'
                      : 'hover:bg-gray-50 border border-transparent'
                      }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${isActive ? 'bg-[#0047AB] text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-[#0047AB]/10 group-hover:text-[#0047AB]'
                      }`}>
                      <feature.Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className={`font-bold text-base ${isActive ? 'text-[#1C1C1C]' : 'text-gray-500 group-hover:text-[#1C1C1C]'}`}>
                        {feature.title}
                      </h4>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-xs text-[#0047AB] font-medium mt-0.5"
                        >
                          Show details
                        </motion.p>
                      )}
                    </div>
                    {isActive && (
                      <div className="ml-auto">
                        <ArrowRight className="w-4 h-4 text-[#0047AB]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Metrics Card - Updates with Selection */}
            <div className="h-48 bg-white rounded-3xl p-6 shadow-xl border border-gray-100 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFeature.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  <div className="flex justify-between items-end mb-4">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg bg-gradient-to-br ${activeFeature.gradient}`}>
                        <activeFeature.Icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-bold text-gray-700">{activeFeature.title} Metrics</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-4">
                    {activeFeature.proof.metrics.map((metric, i) => (
                      <div key={i} className="text-center">
                        <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">{metric.trend}</div>
                        <div className={`text-xl font-extrabold text-[#1C1C1C]`}>
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

          {/* RIGHT COLUMN - Feature Card Display */}
          <div className="col-span-12 lg:col-span-7 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature.id}
                initial={{ opacity: 0, x: 20, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20, scale: 0.98 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className={`relative h-full rounded-3xl overflow-hidden p-10 flex flex-col justify-between shadow-2xl bg-gradient-to-br ${activeFeature.gradient}`}
              >
                {/* Decorative Background Patterns */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-2xl -ml-10 -mb-10"></div>

                {/* Content */}
                <div className="relative z-10 text-white">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center mb-8 shadow-inner">
                    <activeFeature.Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-3xl font-bold mb-3">{activeFeature.title}</h3>
                  <p className="text-white/90 text-lg font-medium opacity-90 mb-6">{activeFeature.subtitle}</p>

                  <p className="text-white/80 leading-relaxed mb-8 max-w-lg">
                    {activeFeature.description}
                  </p>

                  <ul className="space-y-4 mb-8">
                    {activeFeature.bullets.map((bullet, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * idx }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                        <span className="text-white/90 font-light">{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10">
                  <Link href="/contact">
                    <button className="group inline-flex items-center gap-2 px-6 py-3 bg-white text-[#1C1C1C] rounded-full font-bold text-sm shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                      Get this advantage
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Mobile Interface - Stacked Cards */}
        <div className="lg:hidden space-y-8">
          {FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 overflow-hidden relative"
            >
              <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${feature.gradient}`}></div>

              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg text-white`}>
                  <feature.Icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">0{idx + 1}</span>
              </div>

              <h3 className="text-2xl font-bold text-[#1C1C1C] mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{feature.description}</p>

              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-semibold text-gray-700">{feature.proof.metrics[0].label}</span>
                  <span className="font-bold text-[#0047AB]">{feature.proof.metrics[0].value}</span>
                </div>
              </div>

              <ul className="space-y-2">
                {feature.bullets.slice(0, 2).map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-500">
                    <CheckCircle2 className="w-4 h-4 text-[#00C896] mt-0.5 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
