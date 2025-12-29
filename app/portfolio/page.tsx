'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Image from 'next/image';
import { useHydration } from '../hooks/useHydration';
import {
  ArrowRight,
  Globe,
  Smartphone,
  BarChart3,
  Users,
  CheckCircle,
  Clock,
  DollarSign,
  Star,
  Zap,
  Search
} from 'lucide-react';
import Link from 'next/link';
import { projects } from '../data/projects';

export default function PortfolioPage() {
  const isHydrated = useHydration();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );

  // Removed redundant useEffect that was checking category existence
  // to prevent potential reference/loop issues.

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
    transition: { duration: 0.3 }
  };

  const staggerContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen mt-20">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-br from-[#0047AB] to-[#00C896] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Left Side - Content */}
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6 sm:space-y-8 text-center lg:text-left"
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight px-4 sm:px-0">
                  Our <span className="text-[#FFD700]">Portfolio</span>
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl text-white/90 leading-relaxed px-4 sm:px-0 max-w-2xl mx-auto lg:mx-0">
                  Real projects, real results. See how we've helped Kenyan and international businesses transform their digital presence.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start px-4 sm:px-0">
                  <a href="#projects-grid" className="bg-[#FFD700] text-[#1C1C1C] px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-[#E6C200] transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto">
                    <span>View Projects</span>
                    <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                  </a>
                  <Link href="/contact" className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-white hover:text-[#0047AB] transition-colors text-center w-full sm:w-auto">
                    Start Your Project
                  </Link>
                </div>
              </motion.div>

              {/* Right Side - Visual - Desktop Only */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="relative">
                  {/* Background Circle */}
                  <motion.div
                    className="absolute inset-0 w-full h-full"
                    animate={isHydrated ? { rotate: 360 } : { rotate: 0 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="w-full h-full border-4 border-white/20 rounded-full"></div>
                  </motion.div>

                  {/* Project Categories Grid */}
                  <div className="relative z-10 grid grid-cols-2 gap-4 p-8">
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-[#1C1C1C] font-bold text-sm">W</span>
                      </div>
                      <p className="text-white text-sm font-medium">Web Apps</p>
                    </motion.div>
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-[#00C896] rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-white font-bold text-sm">M</span>
                      </div>
                      <p className="text-white text-sm font-medium">Mobile Apps</p>
                    </motion.div>
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-[#FF6B6B] rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-white font-bold text-sm">D</span>
                      </div>
                      <p className="text-white text-sm font-medium">Data Analytics</p>
                    </motion.div>
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-[#1C1C1C] font-bold text-sm">A</span>
                      </div>
                      <p className="text-white text-sm font-medium">Automation</p>
                    </motion.div>
                  </div>

                  {/* Floating Elements */}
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
                    <CheckCircle className="w-6 h-6 text-white" />
                  </motion.div>
                </div>
              </motion.div>

              {/* Mobile Visual */}
              <motion.div
                className="relative lg:hidden flex justify-center items-center py-8"
                initial={{ opacity: 0, y: 20 }}
                animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                {/* Simplified Mobile Visuals intentionally omitted for brevity but can be matched to desktop style */}
                <div className="relative w-64 h-64 flex items-center justify-center">
                  <div className="absolute inset-0 w-full h-full border-2 border-white/20 rounded-full animate-spin-slow"></div>
                  <div className="w-32 h-32 bg-gradient-to-br from-[#FFD700]/20 to-[#00C896]/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Star className="w-12 h-12 text-white/80" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="py-8 bg-white border-b sticky top-[80px] z-30 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto">
            <div className="flex flex-nowrap md:flex-wrap justify-start md:justify-center gap-4 pb-2 md:pb-0">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 whitespace-nowrap ${selectedCategory === category
                    ? 'bg-[#0047AB] text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section id="projects-grid" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence initial={false} mode="wait">
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    variants={fadeInUp}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    layout="position"
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full"
                  >
                    <Link href={`/portfolio/${project.id}`} className="flex flex-col h-full">
                      <div className="relative h-56 bg-gray-200 overflow-hidden group">
                        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} mix-blend-overlay opacity-60 group-hover:opacity-0 transition-all duration-500 z-10`}></div>

                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        />

                        <div className="absolute top-4 left-4 z-20">
                          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-gray-800 shadow-sm">
                            {project.category}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="text-xl font-bold text-[#1C1C1C] mb-3 group-hover:text-[#0047AB] transition-colors">
                          {project.title}
                        </h3>

                        <p className="text-gray-600 mb-6 leading-relaxed text-sm line-clamp-3">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                          {project.technologies.slice(0, 3).map((tech, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-gray-50 border border-gray-100 text-gray-600 rounded text-xs font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 3 && (
                            <span className="px-2 py-1 bg-gray-50 border border-gray-100 text-gray-500 rounded text-xs">
                              +{project.technologies.length - 3}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                          <div className="flex items-center space-x-1 text-[#0047AB] font-bold text-sm">
                            <span>View Case Study</span>
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-[#0047AB] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Start Your Project?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Let's discuss how we can bring your vision to life with our expert team.
              </p>
              <Link href="/contact">
                <button className="bg-[#FFD700] text-[#1C1C1C] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#E6C200] transition-colors shadow-lg hover:shadow-xl transform hover:scale-105">
                  Get a Free Consultation
                </button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
