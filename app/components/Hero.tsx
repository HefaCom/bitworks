'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play, CheckCircle, Star, Users, Zap, Phone, MessageCircle, TrendingUp, Award } from 'lucide-react';
import Link from 'next/link';
import { useHydration } from '../hooks/useHydration';

export default function Hero() {
  const isHydrated = useHydration();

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
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0047AB] via-[#003A8A] to-[#00C896] mt-20">
      {/* Enhanced Background Elements - Responsive */}
      <div className="absolute inset-0">
        <div className="absolute top-10 sm:top-20 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-4 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-[#FFD700]/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] lg:w-[800px] h-[400px] sm:h-[600px] lg:h-[800px] bg-white/5 rounded-full blur-3xl"></div>
        
        {/* Additional floating elements - Hidden on mobile */}
        <motion.div
          className="hidden sm:block absolute top-32 right-32 w-4 h-4 bg-white/30 rounded-full"
          animate={isHydrated ? floatAnimation as any : { y: 0 }}
        />
        <motion.div
          className="hidden sm:block absolute bottom-40 left-20 w-6 h-6 bg-[#FFD700]/40 rounded-full"
          animate={isHydrated ? { ...floatAnimation as any, transition: { ...floatAnimation.transition, delay: 1 } } : { y: 0 }}
        />
        <motion.div
          className="hidden sm:block absolute top-60 left-1/3 w-3 h-3 bg-[#00C896]/50 rounded-full"
          animate={isHydrated ? { ...floatAnimation as any, transition: { ...floatAnimation.transition, delay: 2 } } : { y: 0 }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Content */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={isHydrated ? "animate" : "initial"}
            className="space-y-6 sm:space-y-8 text-center lg:text-left"
          >
            {/* Main Heading - Mobile Optimized */}
            <motion.h1
              variants={slideInLeft}
              className="mt-10 text-5xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight px-4 sm:px-0"
            >
              We help  businesses and startups{' '}
              <motion.span
                className="relative inline-block text-[#FFD700] "
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                turn ideas and code them into growth
                <motion.div
                  className="absolute bottom-0 left-0 h-1 bg-[#FFD700]"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, delay: 1.5 }}
                />
              </motion.span>
            </motion.h1>

            {/* Subheading - Mobile Optimized */}
            <motion.p
              variants={slideInLeft}
              className="text-lg sm:text-xl md:text-2xl text-white/90 leading-relaxed px-4 sm:px-0 max-w-2xl mx-auto lg:mx-0"
            >
              From web development to data analytics, we build digital solutions that drive real business results. 
              Let's transform your vision into reality.
            </motion.p>

            {/* CTA Buttons - Mobile Optimized */}
            <motion.div
              variants={slideInLeft}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center lg:justify-start px-4 sm:px-0"
            >
              <Link
                href="/contact"
                className="group bg-[#FFD700] text-[#1C1C1C] px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-[#E6C200] transition-all duration-300 flex items-center space-x-3 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto justify-center"
              >
                <span>Let's Talk</span>
                <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <button className="group flex items-center space-x-3 text-white/90 hover:text-white transition-colors w-full sm:w-auto justify-center">
                <div className="w-10 sm:w-12 h-10 sm:h-12 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <Play className="w-4 sm:w-5 h-4 sm:h-5 ml-1" />
                </div>
                <span className="text-base sm:text-lg font-medium">Watch Our Work</span>
              </button>
            </motion.div>

            {/* Enhanced Stats - Mobile Optimized */}
            <motion.div
              variants={slideInLeft}
              className="grid grid-cols-3 gap-4 sm:gap-6 lg:gap-8 pt-6 sm:pt-8 px-4 sm:px-0"
            >
              <div className="text-center group">
                <motion.div 
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  50+
                </motion.div>
                <div className="text-white/80 text-xs sm:text-sm">Projects Delivered</div>
              </div>
              <div className="text-center group">
                <motion.div 
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  98%
                </motion.div>
                <div className="text-white/80 text-xs sm:text-sm">Client Satisfaction</div>
              </div>
              <div className="text-center group">
                <motion.div 
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  24/7
                </motion.div>
                <div className="text-white/80 text-xs sm:text-sm">Support Available</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Enhanced Visual - Desktop Only */}
          <motion.div
            variants={slideInRight}
            initial="initial"
            animate={isHydrated ? "animate" : "initial"}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main Visual Container */}
              <div className="relative w-full h-96 lg:h-[500px]">
                {/* Background Circle */}
                <motion.div
                  className="absolute inset-0 w-full h-full"
                  animate={isHydrated ? { rotate: 360 } : { rotate: 0 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <div className="w-full h-full border-4 border-white/20 rounded-full"></div>
                </motion.div>

                {/* Central Professional Team Visual */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <div className="w-48 h-48 bg-gradient-to-br from-[#FFD700]/20 to-[#00C896]/20 rounded-full flex items-center justify-center">
                      <Users className="w-24 h-24 text-white/80" />
                    </div>
                  </div>
                </div>

                {/* Enhanced Floating Elements */}
                <motion.div
                  className="absolute -top-4 -right-4 w-16 h-16 bg-[#FFD700] rounded-full flex items-center justify-center shadow-lg"
                  animate={isHydrated ? { 
                    y: [0, -10, 0],
                    scale: [1, 1.1, 1]
                  } : { y: 0, scale: 1 }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Star className="w-8 h-8 text-[#1C1C1C]" />
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 w-12 h-12 bg-[#00C896] rounded-full flex items-center justify-center shadow-lg"
                  animate={isHydrated ? { 
                    y: [0, 10, 0],
                    scale: [1, 1.1, 1]
                  } : { y: 0, scale: 1 }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                >
                  <Award className="w-6 h-6 text-white" />
                </motion.div>

                {/* Enhanced Chat Bubbles */}
                <motion.div
                  className="absolute top-8 -left-8 bg-white/95 rounded-2xl p-4 shadow-lg max-w-xs backdrop-blur-sm"
                  initial={{ opacity: 0, scale: 0, x: -20 }}
                  animate={isHydrated ? { opacity: 1, scale: 1, x: 0 } : { opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-2 h-2 bg-[#00C896] rounded-full"></div>
                    <div className="w-2 h-2 bg-[#00C896] rounded-full"></div>
                    <div className="w-2 h-2 bg-[#00C896] rounded-full"></div>
                    <span className="text-xs text-gray-500 ml-2">Professional team working on digital solutions</span>
                  </div>
                  <p className="text-sm text-gray-700 font-medium">Great work on the project!</p>
                </motion.div>

                <motion.div
                  className="absolute bottom-8 -right-8 bg-[#FFD700] rounded-2xl p-4 shadow-lg max-w-xs"
                  initial={{ opacity: 0, scale: 0, x: 20 }}
                  animate={isHydrated ? { opacity: 1, scale: 1, x: 0 } : { opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 1.5 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-[#1C1C1C]" />
                    <span className="text-sm font-bold text-[#1C1C1C]">Project Complete</span>
                  </div>
                  <p className="text-sm text-[#1C1C1C] mt-1 font-medium">Ready for launch!</p>
                </motion.div>

                {/* Additional floating elements */}
                <motion.div
                  className="absolute top-1/4 -left-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"
                  animate={isHydrated ? { 
                    y: [0, -15, 0],
                    rotate: [0, 180, 360]
                  } : { y: 0, rotate: 0 }}
                  transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                >
                  <TrendingUp className="w-4 h-4 text-white" />
                </motion.div>

                <motion.div
                  className="absolute bottom-1/4 -right-2 w-6 h-6 bg-[#00C896]/30 rounded-full flex items-center justify-center"
                  animate={isHydrated ? { 
                    y: [0, 15, 0],
                    scale: [1, 1.2, 1]
                  } : { y: 0, scale: 1 }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                >
                  <CheckCircle className="w-3 h-3 text-white" />
                </motion.div>

                {/* Phone call indicator */}
                <motion.div
                  className="absolute top-1/2 -right-6 bg-white/90 rounded-full p-3 shadow-lg"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 2 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <Phone className="w-5 h-5 text-[#0047AB]" />
                </motion.div>

                {/* Message indicator */}
                <motion.div
                  className="absolute bottom-1/3 -left-6 bg-[#00C896] rounded-full p-3 shadow-lg"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 2.5 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <MessageCircle className="w-5 h-5 text-white" />
                </motion.div>
              </div>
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
                className="absolute top-4 -left-4 bg-white/95 rounded-xl p-3 shadow-lg max-w-[200px] backdrop-blur-sm"
                initial={{ opacity: 0, scale: 0 }}
                animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                <div className="flex items-center space-x-1 mb-1">
                  <div className="w-1.5 h-1.5 bg-[#00C896] rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-[#00C896] rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-[#00C896] rounded-full"></div>
                </div>
                <p className="text-xs text-gray-700 font-medium">Great work!</p>
              </motion.div>

              <motion.div
                className="absolute bottom-4 -right-4 bg-[#FFD700] rounded-xl p-3 shadow-lg max-w-[180px]"
                initial={{ opacity: 0, scale: 0 }}
                animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.5 }}
              >
                <div className="flex items-center space-x-1">
                  <Zap className="w-3 h-3 text-[#1C1C1C]" />
                  <span className="text-xs font-bold text-[#1C1C1C]">Project Complete</span>
                </div>
                <p className="text-xs text-[#1C1C1C] mt-0.5">Ready!</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator - Mobile Responsive */}
      <motion.div
        className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2"
        animate={isHydrated ? { y: [0, 10, 0] } : { y: 0 }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/50 rounded-full flex justify-center group cursor-pointer">
          <motion.div
            className="w-1 h-2 sm:h-3 bg-white rounded-full mt-2 group-hover:bg-[#FFD700] transition-colors"
            animate={isHydrated ? { y: [0, 8, 0] } : { y: 0 }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}