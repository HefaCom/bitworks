'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play, CheckCircle, Star, Users, Zap, Phone, MessageCircle, TrendingUp, Award } from 'lucide-react';
import Link from 'next/link';
import { useHydration } from '../hooks/useHydration';
import { useState, useEffect } from 'react';

export default function Hero() {
  const isHydrated = useHydration();

  // Typewriter Effect State
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const words = ["Businesses", "Startups", "Influencers", "Enterprises", "Nonprofits"];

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

  const staggerContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const slideInLeft = {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8 }
  };

  const slideInRight = {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8 }
  };

  const floatAnimation = {
    y: [0, -20, 0],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0047AB] via-[#003A8A] to-[#00C896] pt-16">
      {/* Enhanced Background Elements - Responsive */}
      <div className="absolute inset-0">
        <div className="absolute top-10 sm:top-20 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-4 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-[#FFD700]/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] lg:w-[800px] h-[400px] sm:h-[600px] lg:h-[800px] bg-white/5 rounded-full blur-3xl"></div>

        {/* Additional floating elements - Hidden on mobile */}
        <motion.div
          className="hidden sm:block absolute top-32 right-32 w-3 h-3 bg-white/20 rounded-full"
          animate={isHydrated ? floatAnimation as any : { y: 0 }}
        />
        <motion.div
          className="hidden sm:block absolute bottom-40 left-20 w-4 h-4 bg-[#FFD700]/30 rounded-full"
          animate={isHydrated ? { ...floatAnimation as any, transition: { ...floatAnimation.transition, delay: 1 } } : { y: 0 }}
        />
      </div>

      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Side - Content */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={isHydrated ? "animate" : "initial"}
            className="space-y-6 sm:space-y-8 text-center lg:text-left"
          >
            {/* Main Heading - Refined Typography */}
            <motion.h1
              variants={slideInLeft}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight min-h-[160px] sm:min-h-[auto]"
            >
              We help {" "}
              <span className="text-[#00C896] inline-block min-w-[280px]">
                {text}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="inline-block w-[3px] h-[0.8em] bg-[#00C896] ml-1 align-middle"
                />
              </span>{' '}
              <span className="block mt-2">
                <motion.span
                  className="relative inline-block text-[#FFD700]"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  turn data and code
                  <motion.div
                    className="absolute -bottom-1 left-0 h-1.5 bg-[#FFD700]/80 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.5, delay: 1.2, ease: "easeOut" }}
                  />
                </motion.span>
                <span className="block">into growth.</span>
              </span>
            </motion.h1>

            {/* Subheading - Refined */}
            <motion.p
              variants={slideInLeft}
              className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light"
            >
              Websites. Mobile Apps. Data Analytics. AI Solutions. <br className="hidden md:block" />
              Built for scale in Kenya and beyond.
            </motion.p>

            {/* CTA Buttons - Premium Styles */}
            <motion.div
              variants={slideInLeft}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center lg:justify-start pt-2"
            >
              <Link
                href="/contact"
                className="group relative px-8 py-4 rounded-full bg-[#FFD700] text-[#1C1C1C] font-bold text-lg overflow-hidden shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] transition-all duration-300 w-full sm:w-auto flex justify-center items-center"
              >
                <span className="relative z-10 flex items-center">
                  Let's Talk
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></div>
              </Link>

              <button className="group flex items-center space-x-4 text-white hover:text-[#FFD700] transition-colors w-full sm:w-auto justify-center px-6 py-4 rounded-full hover:bg-white/5 border border-transparent hover:border-white/10">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-[#FFD700] group-hover:text-[#1C1C1C] transition-all duration-300">
                  <Play className="w-5 h-5 ml-1 fill-current" />
                </div>
                <span className="text-lg font-medium">Watch Our Work</span>
              </button>
            </motion.div>

            {/* Glassmorphic Stats Row */}
            <motion.div
              variants={slideInLeft}
              className="hidden sm:grid grid-cols-3 gap-6 pt-8 mt-4 border-t border-white/10"
            >
              <div className="text-left">
                <div className="text-3xl font-bold text-white mb-1">50+</div>
                <div className="text-white/60 text-sm font-medium uppercase tracking-wider">Projects</div>
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-white mb-1">98%</div>
                <div className="text-white/60 text-sm font-medium uppercase tracking-wider">Satisfaction</div>
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-white mb-1">24/7</div>
                <div className="text-white/60 text-sm font-medium uppercase tracking-wider">Support</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Premium Visuals */}
          <motion.div
            variants={slideInRight}
            initial="initial"
            animate={isHydrated ? "animate" : "initial"}
            className="relative hidden lg:block h-[600px]"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Refined Orbit Rings */}
              <motion.div
                className="absolute w-[500px] h-[500px] border border-white/5 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute w-[350px] h-[350px] border border-white/10 rounded-full border-dashed"
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              />

              {/* Central Glass Sphere */}
              <div className="relative w-72 h-72 bg-gradient-to-br from-white/10 to-transparent rounded-full backdrop-blur-md border border-white/20 flex items-center justify-center shadow-[0_0_50px_rgba(0,0,0,0.1)]">
                <div className="w-48 h-48 bg-gradient-to-tr from-[#0047AB]/30 to-[#00C896]/30 rounded-full flex items-center justify-center backdrop-blur-lg border border-white/10">
                  <div className="relative z-10 bg-white/10 p-6 rounded-2xl backdrop-blur-xl border border-white/20 shadow-2xl">
                    <Users className="w-16 h-16 text-white" />
                  </div>
                </div>
              </div>

              {/* Sophisticated Floating Cards */}
              <motion.div
                className="absolute top-20 left-0 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-2xl flex items-center gap-4 max-w-[240px]"
                animate={isHydrated ? { y: [0, -15, 0] } : { y: 0 }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="w-10 h-10 rounded-full bg-[#00C896] flex items-center justify-center shadow-lg">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs text-white/60 font-medium uppercase tracking-wide">Status</p>
                  <p className="text-sm font-bold text-white">Project Complete</p>
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-32 -right-8 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-2xl max-w-[260px]"
                animate={isHydrated ? { y: [0, 15, 0] } : { y: 0 }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-blue-400 border-2 border-white/20"></div>
                    <div className="w-8 h-8 rounded-full bg-purple-400 border-2 border-white/20"></div>
                    <div className="w-8 h-8 rounded-full bg-emerald-400 border-2 border-white/20 text-[10px] flex items-center justify-center text-white font-bold">+5</div>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 text-[#FFD700] fill-current" />)}
                  </div>
                </div>
                <p className="text-sm text-white/90 font-medium italic">"Exceptional work on the platform!"</p>
              </motion.div>

              {/* Decorative Icons */}
              <motion.div
                className="absolute top-10 right-20 w-12 h-12 bg-white/5 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/10"
                animate={{ rotate: [0, 10, 0, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 8, repeat: Infinity }}
              >
                <Zap className="w-6 h-6 text-[#FFD700]" />
              </motion.div>

              <motion.div
                className="absolute bottom-20 left-10 w-14 h-14 bg-white/5 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/10"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                <TrendingUp className="w-7 h-7 text-[#00C896]" />
              </motion.div>
            </div>
          </motion.div>

          {/* Mobile Visual - Simple floating elements */}
          <motion.div
            className="relative lg:hidden flex justify-center items-center py-8"
            initial={{ opacity: 0, y: 20 }}
            animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative w-64 h-64 flex items-center justify-center">
              {/* Mobile Background Circle */}
              <motion.div
                className="absolute inset-0 w-full h-full"
                animate={isHydrated ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-full h-full border-2 border-white/20 rounded-full"></div>
              </motion.div>

              {/* Mobile Central Visual */}
              <div className="relative z-10 w-48 h-48 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                <div className="w-32 h-32 bg-gradient-to-br from-[#FFD700]/20 to-[#00C896]/20 rounded-full flex items-center justify-center">
                  <Users className="w-16 h-16 text-white/80" />
                </div>
              </div>

              {/* Mobile Floating Elements */}
              <motion.div
                className="absolute -top-2 -right-2 w-12 h-12 bg-[#FFD700] rounded-full flex items-center justify-center shadow-lg"
                animate={isHydrated ? {
                  y: [0, -8, 0],
                  scale: [1, 1.1, 1]
                } : { y: 0, scale: 1 }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Star className="w-6 h-6 text-[#1C1C1C]" />
              </motion.div>

              <motion.div
                className="absolute -bottom-2 -left-2 w-10 h-10 bg-[#00C896] rounded-full flex items-center justify-center shadow-lg"
                animate={isHydrated ? {
                  y: [0, 8, 0],
                  scale: [1, 1.1, 1]
                } : { y: 0, scale: 1 }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
              >
                <Award className="w-5 h-5 text-white" />
              </motion.div>

              {/* Mobile Chat Bubbles */}
              <motion.div
                className="absolute top-4 -left-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-3 shadow-lg max-w-[200px]"
                initial={{ opacity: 0, scale: 0 }}
                animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                <div className="flex items-center space-x-1 mb-1">
                  <div className="w-1.5 h-1.5 bg-[#00C896] rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-[#00C896] rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-[#00C896] rounded-full"></div>
                </div>
                <p className="text-xs text-white font-medium">Great work!</p>
              </motion.div>

              <motion.div
                className="absolute bottom-4 -right-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-3 shadow-lg max-w-[180px]"
                initial={{ opacity: 0, scale: 0 }}
                animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.5 }}
              >
                <div className="flex items-center space-x-1">
                  <Zap className="w-3 h-3 text-white" />
                  <span className="text-xs font-bold text-white">Project Complete</span>
                </div>
                <p className="text-xs text-white mt-0.5">Ready!</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center gap-2 cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-[1px] h-8 bg-gradient-to-b from-transparent via-white to-transparent"></div>
        <span className="text-white/60 text-xs tracking-[0.2em] uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}