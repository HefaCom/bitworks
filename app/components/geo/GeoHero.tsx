'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Star, Zap, Award, TrendingUp, Phone } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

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
    tagline: 'Trusted by 1,000+ businesses. Plans start at less than $8 a day — less than your morning coffee.',
    stats: [
      { label: 'Businesses Served', value: '1,000+' },
      { label: 'Client Retention', value: '97%' },
      { label: 'Average Traffic Growth', value: '320%' },
      { label: 'Days to Launch', value: '14' },
    ],
    trustedBy: 'Trusted by businesses across the US',
    cta1: 'Get My Free Strategy Session',
    cta2: 'See Our Work',
    phone: '+1 (800) BITWORKS',
    trustBadge: 'No contracts. No commitments. Cancel anytime.',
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
    tagline: 'Trusted by 1,000+ businesses. Plans start at less than £6 a day — less than your morning coffee.',
    stats: [
      { label: 'Businesses Served', value: '1,000+' },
      { label: 'Client Retention', value: '97%' },
      { label: 'Average Traffic Growth', value: '320%' },
      { label: 'Days to Launch', value: '14' },
    ],
    trustedBy: 'Trusted by businesses across the UK',
    cta1: 'Get My Free Strategy Session',
    cta2: 'See Our Work',
    phone: '+44 800 BITWORKS',
    trustBadge: 'No contracts. No commitments. Cancel anytime.',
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
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % data.typewriterWords.length;
      const fullText = data.typewriterWords[i];
      setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));
      setTypingSpeed(isDeleting ? 30 : 150);
      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };
    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, data.typewriterWords]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0A0F1C] pt-16">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#0047AB]/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[60%] bg-[#00C896]/10 rounded-full blur-[100px]" />
        <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-[#FFD700]/5 rounded-full blur-[80px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C896]/10 border border-[#00C896]/20 mb-8"
            >
              <span>{data.flag}</span>
              <span className="text-sm font-semibold text-[#00C896]">{data.trustedBy}</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-[#FFD700] text-[#FFD700]" />
                ))}
              </div>
            </motion.div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-4 leading-tight tracking-tight">
              {data.headline}
              <br />
              <span className={data.gradient}>
                {text}
                <span className="animate-pulse text-[#00C896]">|</span>
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8 max-w-xl">
              {data.tagline}
            </p>

            {/* Checklist */}
            <ul className="space-y-3 mb-10">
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

                {/* Live indicator */}
                <div className="flex items-center gap-3 p-4 bg-[#00C896]/10 border border-[#00C896]/20 rounded-2xl">
                  <div className="relative w-3 h-3">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#00C896] opacity-75 animate-ping" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00C896]" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">New client onboarded 2 hours ago</div>
                    <div className="text-xs text-gray-400">Site live in 14 days · 97% satisfaction rate</div>
                  </div>
                </div>

                {/* Awards */}
                <div className="mt-6 flex items-center justify-center gap-6">
                  <div className="flex items-center gap-2 text-gray-400 text-xs">
                    <Award className="w-4 h-4 text-[#FFD700]" />
                    <span>Top Rated Agency</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-xs">
                    <TrendingUp className="w-4 h-4 text-[#00C896]" />
                    <span>Google Partner</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
