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
import ScrollytellingSection from '../components/ScrollytellingSection';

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
        {/* Scrollytelling Section */}
        {/* Scrollytelling Section */}
        <ScrollytellingSection
          slides={[
            {
              title: <>Beyond the <span className="text-[#00C896]">Surface</span></>,
              subtitle: "We track progress through every layer of development. Scroll to see how we break down complex problems."
            },
            {
              title: <>Full Stack <span className="text-[#FFD700]">Precision</span></>,
              subtitle: "",
              details: [
                { title: "Architecture", desc: "Scalable cloud infrastructure designed for millions of users.", color: "#00C896" },
                { title: "Frontend", desc: "Pixel-perfect, high-performance interfaces interacting with complex data.", color: "#FFD700" },
                { title: "Security", desc: "Enterprise-grade protection woven into every line of code.", color: "#FF6B6B" }
              ]
            },
            {
              title: <>Ready to <span className="text-white">Build?</span></>,
              subtitle: "The components are ready. The strategy is set. Let's assemble your vision.",
              cta: { text: "Start Your Project", href: "/contact" }
            }
          ]}
        />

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
