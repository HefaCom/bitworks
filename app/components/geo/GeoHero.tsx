'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Zap } from 'lucide-react';
import Link from 'next/link';
import { COMPANY_STATS } from '../../../lib/company-stats';

interface GeoHeroProps {
  region: 'us' | 'uk';
}

const regionData = {
  us: {
    flag: '🇺🇸',
    country: 'United States',
    headline: 'Grow Your American Business with',
    gradient: 'text-transparent bg-clip-text bg-gradient-to-r from-[#0047AB] via-[#00C896] to-[#FFD700]',
    typewriterWords: ['Restaurants', 'Law Firms', 'Retail Stores', 'Healthcare Clinics', 'Real Estate'],
    tagline: `Modern web development and digital solutions. Plans start at less than $8 a day — less than your morning coffee.`,
    stats: [
      { label: 'Businesses Transformed', value: COMPANY_STATS.businessesServed },
      { label: 'Projects Delivered', value: COMPANY_STATS.projectsDelivered },
      { label: 'Experience', value: COMPANY_STATS.yearsOfExperience },
      { label: 'Response Time', value: COMPANY_STATS.responseTime },
    ],
    trustedBy: 'Trusted by businesses across the US',
    cta1: 'Get My Free Strategy Session',
    cta2: 'See Our Work',
    trustBadge: 'No long-term contracts. Transparent pricing. Cancel anytime.',
    checks: [
      'Custom responsive website included',
      'Domain, hosting & SSL — always free',
      'Dedicated account manager',
      'Priority same-day support',
    ],
  },
  uk: {
    flag: '🇬🇧',
    country: 'United Kingdom',
    headline: 'Grow Your UK Business with',
    gradient: 'text-transparent bg-clip-text bg-gradient-to-r from-[#0047AB] via-[#00C896] to-[#CF122D]',
    typewriterWords: ['Restaurants', 'Law Firms', 'Retail Shops', 'Healthcare Clinics', 'Estate Agents'],
    tagline: `Modern web development and digital solutions. Plans start at less than £6 a day — less than your morning coffee.`,
    stats: [
      { label: 'Businesses Transformed', value: COMPANY_STATS.businessesServed },
      { label: 'Projects Delivered', value: COMPANY_STATS.projectsDelivered },
      { label: 'Experience', value: COMPANY_STATS.yearsOfExperience },
      { label: 'Response Time', value: COMPANY_STATS.responseTime },
    ],
    trustedBy: 'Trusted by businesses across the UK',
    cta1: 'Get My Free Strategy Session',
    cta2: 'See Our Work',
    trustBadge: 'No long-term contracts. Transparent pricing. Cancel anytime.',
    checks: [
      'Custom responsive website included',
      'Domain, hosting & SSL — always free',
      'Dedicated account manager',
      'Priority same-day support',
    ],
  },
};

export default function GeoHero({ region }: GeoHeroProps) {
  const data = regionData[region];

  return (
    <section className="relative min-h-[90vh] flex items-center bg-[#0A0F1C] overflow-hidden pt-24 pb-16">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0047AB]/20 rounded-full blur-[128px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00C896]/15 rounded-full blur-[128px] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Flag / region pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
              <span className="text-base">{data.flag}</span>
              <span className="text-sm font-semibold text-white/90">
                Dedicated Plans for {data.country} Businesses
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
              {data.headline}{' '}
              <span className={data.gradient}>World-Class Digital Tech</span>
            </h1>

            {/* Tagline */}
            <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">
              {data.tagline}
            </p>

            {/* Check list */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {data.checks.map((check, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3 text-gray-200"
                >
                  <CheckCircle className="w-5 h-5 text-[#00C896] shrink-0" />
                  <span className="font-medium">{check}</span>
                </motion.li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#0047AB] to-[#00C896] text-white rounded-2xl font-bold text-lg shadow-2xl hover:shadow-[#0047AB]/30 transition-all duration-300"
                >
                  {data.cta1}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white border border-white/20 rounded-2xl font-bold text-lg backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
                >
                  {data.cta2}
                </Link>
              </motion.div>
            </div>

            {/* Trust footnote */}
            <p className="text-sm text-gray-500 flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#FFD700]" />
              {data.trustBadge}
            </p>
          </motion.div>

          {/* Right: Stats card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0047AB]/30 to-[#00C896]/20 rounded-3xl blur-xl" />

              {/* Main stats card */}
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-6 mb-8">
                  {data.stats.map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="text-center p-4 bg-white/5 rounded-2xl border border-white/10"
                    >
                      <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                      <div className="text-xs text-gray-400 font-medium">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Trust indicator */}
                <div className="flex items-center gap-3 p-4 bg-[#0047AB]/10 border border-[#0047AB]/20 rounded-2xl">
                  <CheckCircle className="w-5 h-5 text-[#00C896] shrink-0" />
                  <div>
                    <div className="text-sm font-bold text-white">Full-Stack Digital Engineering</div>
                    <div className="text-xs text-gray-400">Reliable delivery · Direct communication</div>
                  </div>
                </div>

                {/* Badges placeholder */}
                {/* {{TODO: HEZRON — confirm Google Partner / Top Rated Agency certification is held; if not, this block stays deleted}} */}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
