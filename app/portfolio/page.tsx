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
        <section className="relative pt-24 pb-32 bg-gradient-to-br from-[#0047AB] to-[#00C896] overflow-hidden">
          {/* Background Curve */}
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-0">
            <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] sm:h-[100px] lg:h-[150px] fill-white">
              <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25"></path>
              <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5"></path>
              <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Left Side - Content */}
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6 sm:space-y-8 text-center lg:text-left"
              >
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight px-4 sm:px-0 text-white">
                  Our <span className="text-[#FFD700]">Portfolio</span>
                </h1>
                <p className="text-lg sm:text-xl text-white/90 leading-relaxed px-4 sm:px-0 max-w-xl mx-auto lg:mx-0 font-light">
                  Real projects, real results. See how we've helped Kenyan and international businesses transform their digital presence.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start px-4 sm:px-0">
                  <a href="#projects-grid" className="bg-[#FFD700] hover:bg-[#E6C200] text-[#1C1C1C] px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 min-w-[180px]">
                    <span>View Projects</span>
                    <div className="bg-white/20 rounded-full p-1 ml-2">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </a>
                  <Link href="/contact" className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#0047AB] transition-colors text-center min-w-[180px]">
                    Start Your Project
                  </Link>
                </div>

                {/* Business Excellence Badge for Desktop */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="hidden lg:flex mt-12 bg-white rounded-xl shadow-2xl p-4 max-w-md items-center gap-4 relative transform hover:scale-105 transition-transform duration-300"
                >
                  <div className="relative w-16 h-16 flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700] to-[#B8860B] rounded-full flex items-center justify-center shadow-lg border-2 border-[#FAFAD2] z-10">
                      <div className="text-center">
                        <span className="block text-[12px] font-bold text-[#8B4513] leading-none">100%</span>
                        <span className="block text-[10px] font-bold text-[#8B4513] leading-tight">BEST</span>
                      </div>
                    </div>
                    <div className="absolute bottom-[-6px] left-[10px] w-4 h-6 bg-[#DAA520] transform rotate-12 z-0 clip-ribbon"></div>
                    <div className="absolute bottom-[-6px] right-[10px] w-4 h-6 bg-[#B8860B] transform -rotate-12 z-0 clip-ribbon"></div>
                  </div>
                  <div className="text-left">
                    <p className="text-gray-800 font-bold text-lg">100% Best, Choice Of Clients</p>
                    <p className="text-[#0047AB] font-bold text-base">Business Excellence</p>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right Side - Visual - Desktop Only */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="relative transform scale-90">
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
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-[#1C1C1C] font-bold text-sm">W</span>
                      </div>
                      <p className="text-white text-sm font-medium">Web Apps</p>
                    </motion.div>
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-[#00C896] rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-white font-bold text-sm">M</span>
                      </div>
                      <p className="text-white text-sm font-medium">Mobile Apps</p>
                    </motion.div>
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-[#FF6B6B] rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-white font-bold text-sm">D</span>
                      </div>
                      <p className="text-white text-sm font-medium">Data Analytics</p>
                    </motion.div>
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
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
                className="relative lg:hidden flex flex-col justify-center items-center py-8"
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
                  <div className="relative z-10 w-48 h-48 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10">
                    <div className="w-32 h-32 bg-gradient-to-br from-[#FFD700]/20 to-[#00C896]/20 rounded-full flex items-center justify-center">
                      <Star className="w-16 h-16 text-white/80" />
                    </div>
                  </div>
                </div>

                {/* Business Excellence Badge for Mobile */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-8 bg-white rounded-xl shadow-xl p-3 flex items-center gap-3 relative max-w-xs"
                >
                  <div className="relative w-12 h-12 flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700] to-[#B8860B] rounded-full flex items-center justify-center shadow-lg border border-[#FAFAD2]">
                      <div className="text-center">
                        <span className="block text-[9px] font-bold text-[#8B4513] leading-none">100%</span>
                        <span className="block text-[8px] font-bold text-[#8B4513] leading-tight">BEST</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-800 font-bold text-sm">100% Best Choice</p>
                    <p className="text-[#5D8CA6] font-bold text-xs">Business Excellence</p>
                  </div>
                </motion.div>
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
                          src={project.images[0]}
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
