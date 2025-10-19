'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useHydration } from './hooks/useHydration';
import { Home, ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  const isHydrated = useHydration();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0047AB] to-[#00C896] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center text-white max-w-2xl mx-auto"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={isHydrated ? { scale: 1 } : { scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <div className="text-9xl font-bold text-[#FFD700] mb-4">404</div>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto rounded-full"></div>
        </motion.div>

        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Page Not Found
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
          Sorry, we couldn't find the page you're looking for. It might have been moved, deleted, or doesn't exist.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/"
            className="bg-[#FFD700] text-[#1C1C1C] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#E6C200] transition-colors flex items-center justify-center space-x-2"
          >
            <Home className="w-5 h-5" />
            <span>Go Home</span>
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#0047AB] transition-colors flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Go Back</span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isHydrated ? { opacity: 1 } : { opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12"
        >
          <p className="text-white/80 mb-4">Looking for something specific?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/services"
              className="text-white/80 hover:text-white transition-colors underline"
            >
              Our Services
            </Link>
            <Link
              href="/blog"
              className="text-white/80 hover:text-white transition-colors underline"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="text-white/80 hover:text-white transition-colors underline"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
