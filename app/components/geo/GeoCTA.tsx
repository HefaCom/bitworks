'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Phone, Star, Clock } from 'lucide-react';
import Link from 'next/link';

interface GeoCTAProps {
  region: 'us' | 'uk';
}

const ctaData = {
  us: {
    headline: 'Ready to Grow Your US Business?',
    subline: 'Join 1,000+ American businesses already growing with BitWorks. Get a free strategy session — no pressure, no commitment.',
    primary: 'Start My Free Strategy Session',
    secondary: 'View Pricing Plans',
    urgency: 'Limited onboarding spots available this month',
    phone: '+1 (800) BITWORKS',
    flag: '🇺🇸',
  },
  uk: {
    headline: 'Ready to Grow Your UK Business?',
    subline: 'Join 1,000+ UK businesses already growing with BitWorks. Get a free strategy session — no pressure, no commitment.',
    primary: 'Start My Free Strategy Session',
    secondary: 'View Pricing Plans',
    urgency: 'Limited onboarding spots available this month',
    phone: '+44 800 BITWORKS',
    flag: '🇬🇧',
  },
};

export default function GeoCTA({ region }: GeoCTAProps) {
  const data = ctaData[region];

  return (
    <section className="py-24 bg-[#0A0F1C] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#0047AB]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#00C896]/10 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Flag badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8"
        >
          <span>{data.flag}</span>
          <span className="text-sm font-semibold text-white/80">Serving businesses across the {region === 'us' ? 'United States' : 'United Kingdom'}</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight"
        >
          {data.headline}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          {data.subline}
        </motion.p>

        {/* Stars */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-2 mb-10"
        >
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-6 h-6 fill-[#FFD700] text-[#FFD700]" />
          ))}
          <span className="text-white/70 text-sm ml-2">4.9/5 from 500+ reviews</span>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#0047AB] to-[#00C896] text-white rounded-2xl font-bold text-lg shadow-2xl hover:shadow-[#0047AB]/40 hover:-translate-y-1 transition-all duration-300"
          >
            {data.primary} <ArrowRight className="w-5 h-5" />
          </Link>
          <a
            href={`/${region}#pricing`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white border border-white/20 rounded-2xl font-bold text-lg backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
          >
            {data.secondary}
          </a>
        </motion.div>

        {/* Urgency + trust */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex flex-col items-center gap-3"
        >
          <div className="flex items-center gap-2 text-[#FFD700] text-sm font-semibold">
            <Clock className="w-4 h-4" />
            {data.urgency}
          </div>
          <p className="text-gray-500 text-sm">No contracts · No setup fees · Cancel anytime</p>
        </motion.div>
      </div>
    </section>
  );
}
