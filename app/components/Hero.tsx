'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play, CheckCircle, Star, Users, Zap, Phone, MessageCircle, TrendingUp, Award } from 'lucide-react';
import Link from 'next/link';
import { useHydration } from '../hooks/useHydration';
import { useState, useEffect } from 'react';
import { COMPANY_STATS } from '../../lib/company-stats';

export default function Hero() {
  const isHydrated = useHydration();

  // Typewriter Effect State
  const [text, setText] = useState('Businesses');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const words = ["Businesses", "Startups", "Enterprises"];

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % words.length;
      const fullText = words[i];

      setText(isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500); // Pause at end of word
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const floatAnimation = {
    y: [0, -15, 0],
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" }
  };

  const pulseAnimation = {
    scale: [1, 1.05, 1],
    opacity: [0.6, 1, 0.6],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0A0F1C] pt-16">
      {/* Premium Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Deep mesh gradients */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#0047AB]/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[60%] bg-[#00C896]/10 rounded-full blur-[100px]"></div>
        <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-[#FFD700]/5 rounded-full blur-[80px]"></div>

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-8 sm:mt-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side - Content */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={isHydrated ? "animate" : "initial"}
            className="space-y-8 text-center lg:text-left pt-10 sm:pt-0"
          >
            {/* Trusted By Badge - Social Proof */}
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-1.5 mx-auto lg:mx-0"
            >
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100",
                  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100&h=100",
                  "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=100&h=100"
                ].map((src, i) => (
                  <div key={i} className="w-5 h-5 rounded-full border border-[#0A0F1C] bg-gray-600 overflow-hidden">
                    <img src={src} alt="User Avatar" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <span className="text-white/60 text-xs font-medium tracking-wide">Trusted by {COMPANY_STATS.businessesServed} Innovators</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={fadeInUp}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight"
            >
              Transforming <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C896] via-[#4ADE80] to-[#00C896] animate-gradient-x">
                {text}
              </span>
              <span className="inline-block w-[3px] h-[0.8em] bg-[#00C896] ml-2 align-middle animate-pulse"></span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light"
            >
              We engineer <span className="text-white font-medium">digital ecosystems</span> that turn complex ideas and data into growth. From AI-powered analytics to scalable web and mobile platforms.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-5 items-center justify-center lg:justify-start pt-4"
            >
              <Link
                href="/contact"
                className="group relative px-8 py-4 rounded-full bg-[#FFD700] text-[#0A0F1C] font-bold text-lg hover:shadow-[0_0_40px_rgba(255,215,0,0.4)] transition-all duration-300 w-full sm:w-auto overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/40 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
                <span className="relative flex items-center justify-center gap-2">
                  Let's Build Future
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link href="/portfolio" className="px-8 py-4 rounded-full text-white border border-white/10 hover:bg-white/5 transition-colors font-medium text-lg w-full sm:w-auto flex items-center justify-center gap-3 group">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-4 h-4 fill-white" />
                </div>
                View Case Studies
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Side - Digital Ecosystem Node Graph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 1 }}
            className="relative hidden lg:block h-[600px] w-full"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Central Core */}
              <div className="relative z-20">
                <div className="w-32 h-32 bg-gradient-to-br from-[#0047AB] to-[#00C896] rounded-2xl rotate-45 flex items-center justify-center shadow-[0_0_100px_rgba(0,200,150,0.3)] animate-pulse-slow">
                  <div className="w-24 h-24 bg-[#0A0F1C] rounded-xl flex items-center justify-center -rotate-45">
                    <Zap className="w-12 h-12 text-[#FFD700]" />
                  </div>
                </div>
              </div>

              {/* Orbital Nodes */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute border border-white/5 rounded-full"
                  style={{
                    width: `${400 + i * 150}px`,
                    height: `${400 + i * 150}px`,
                  }}
                  animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                  transition={{ duration: 40 + i * 10, repeat: Infinity, ease: "linear" }}
                >
                  <div className="absolute top-1/2 left-0 w-4 h-4 bg-[#00C896] rounded-full shadow-[0_0_20px_#00C896]"></div>
                  {i === 1 && <div className="absolute bottom-0 left-1/2 w-3 h-3 bg-[#0047AB] rounded-full shadow-[0_0_20px_#0047AB]"></div>}
                </motion.div>
              ))}

              {/* Floating Info Cards - Human Element */}
              <motion.div
                className="absolute top-20 right-10 bg-[#0A0F1C]/80 backdrop-blur-xl border border-white/10 p-4 rounded-xl shadow-2xl z-30 flex items-center gap-4"
                animate={isHydrated ? floatAnimation as any : {}}
              >
                <div className="relative">
                  <div className="w-12 h-12 bg-gray-800 rounded-full overflow-hidden border-2 border-white/10">
                    <img
                      src="https://static.vecteezy.com/system/resources/previews/069/098/452/non_2x/change-system-multi-color-concept-icon-active-transitional-stage-lewin-change-management-model-business-development-round-shape-line-illustration-abstract-idea-graphic-design-easy-to-use-vector.jpg?auto=format&fit=crop&q=80&w=100&h=100"
                      alt="Bitworks professional web & application development agency"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#00C896] rounded-full border-2 border-[#0A0F1C]"></div>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">System Active</p>
                  <p className="text-[#00C896] text-xs">Optimization 99.9%</p>
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-40 left-0 bg-[#0A0F1C]/80 backdrop-blur-xl border border-white/10 p-4 rounded-xl shadow-2xl z-30"
                animate={isHydrated ? { ...floatAnimation, transition: { ...floatAnimation.transition, delay: 2 } } as any : {}}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#FFD700]/20 flex items-center justify-center text-[#FFD700]">
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <span className="text-white font-bold">New Milestone</span>
                </div>
                <div className="h-1.5 w-32 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[85%] bg-gradient-to-r from-[#FFD700] to-[#FFA500]"></div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}