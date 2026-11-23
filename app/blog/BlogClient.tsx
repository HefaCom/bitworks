'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Clock,
  ArrowRight,
  ChevronRight,
  BookOpen,
  Calendar,
  Eye,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { CertificationsMarquee } from '../components/ui/CompanyMarquee';
import HireModal, { HireModalContext } from '../components/programmatic/HireModal';
import { BlogPost, blogPosts } from './data';
import { useHydration } from '../hooks/useHydration';
import { getTechHireHref } from '../utils/techHireLinks';

interface BlogClientProps {
  initialPosts?: BlogPost[];
}

export default function BlogClient({ initialPosts = blogPosts }: BlogClientProps) {
  const isHydrated = useHydration();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // HireModal state
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<HireModalContext>({
    title: 'Consult with BitWorks Architects',
    defaultService: 'Custom Software Development',
    suggestedScope: 'We would like to discuss our software engineering requirements with your team...',
  });

  const openHireModal = (scope?: string) => {
    setModalContext({
      title: 'Consult with BitWorks Architects',
      defaultService: 'Custom Software Development',
      suggestedScope: scope || 'Tell us about your project requirements or architectural challenges...',
    });
    setIsHireModalOpen(true);
  };

  // Extract unique categories with counts
  const categories = useMemo(() => {
    const counts: Record<string, number> = { All: initialPosts.length };
    initialPosts.forEach((post) => {
      counts[post.category] = (counts[post.category] || 0) + 1;
    });

    const list = Object.keys(counts).map((cat) => ({
      name: cat,
      count: counts[cat],
    }));
    return list;
  }, [initialPosts]);

  // Filter posts based on category and search query
  const filteredPosts = useMemo(() => {
    return initialPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        post.category.toLowerCase() === selectedCategory.toLowerCase();

      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      const inTitle = post.title.toLowerCase().includes(q);
      const inExcerpt = post.excerpt.toLowerCase().includes(q);
      const inTags = post.tags.some((t) => t.toLowerCase().includes(q));
      const inAuthor = post.author.name.toLowerCase().includes(q);

      return inTitle || inExcerpt || inTags || inAuthor;
    });
  }, [initialPosts, selectedCategory, searchQuery]);

  // Featured post (first featured, or first overall)
  const featuredPost = useMemo(() => {
    return initialPosts.find((p) => p.featured) || initialPosts[0];
  }, [initialPosts]);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#E5A83B] selection:text-white">
      <Navigation />

      <main className="pt-20 sm:pt-24">
        {/* ═══════════════════════════════════════
           1. HERO SECTION (Clean White Background with Modern Layout)
           ═══════════════════════════════════════ */}
        <section className="relative pt-8 pb-14 sm:pb-20 bg-white border-b border-slate-100 overflow-hidden">
          {/* Subtle architectural background wave */}
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <svg
              className="w-full h-full text-slate-200"
              viewBox="0 0 1000 600"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M-50 200 C 150 100, 350 300, 600 180 S 900 120, 1100 220"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <path
                d="M-50 260 C 200 150, 450 360, 750 220 S 1000 180, 1150 280"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-6">
              <Link href="/" className="hover:text-[#0047AB] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[#0047AB] font-bold">Business Technology &amp; Growth Guides</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-8 space-y-6">
                <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-[#0047AB] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#E5A83B] animate-pulse" />
                  <span>BitWorks Technology &amp; Growth Publications</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-black text-[#0B1B3D] tracking-tight leading-[1.1] uppercase">
                  Business Technology, Digital Growth &amp; Software Engineering
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-2xl">
                  Actionable technology guides, transparent software pricing breakdowns, M-Pesa payment integrations, AI automation, and search visibility insights—built to help businesses and founders make informed buying and engineering decisions.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    onClick={() => openHireModal('We would like to consult with your technology architects on an upcoming project.')}
                    className="inline-flex items-center space-x-2 bg-[#E5A83B] hover:bg-[#D4972A] text-white font-bold px-7 py-3.5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 text-sm uppercase tracking-wider cursor-pointer"
                  >
                    <span>✉ CONSULT WITH OUR EXPERTS</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>

                  <a
                    href="#articles-feed"
                    className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-6 py-3.5 rounded-lg transition-colors text-sm uppercase tracking-wider"
                  >
                    <span>BROWSE ALL GUIDES</span>
                  </a>
                </div>
              </div>

              {/* 2x2 Dark Navy Stats / Proof Cards */}
              <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                <div className="relative bg-[#091836] border border-[#162D58] rounded-xl p-6 text-white overflow-hidden shadow-md">
                  <div className="text-3xl sm:text-4xl font-black text-[#E5A83B] mb-1">
                    100%
                  </div>
                  <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Practitioner-Led Knowledge
                  </div>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Zero generic filler. Transparent cost breakdowns, production architectures, and real-world implementation checklists.
                  </p>
                </div>

                <div className="relative bg-[#091836] border border-[#162D58] rounded-xl p-6 text-white overflow-hidden shadow-md">
                  <div className="text-3xl sm:text-4xl font-black text-[#E5A83B] mb-1">
                    24-48 Hr
                  </div>
                  <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Scoping &amp; Estimate Turnaround
                  </div>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Connect directly with principal software architects for requirements scoping, system audits, and itemized quotations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           2. PARTNER / CERTIFICATIONS CONTINUOUS MARQUEE
           ═══════════════════════════════════════ */}
        <section className="bg-white py-6 border-b border-slate-100 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <CertificationsMarquee speed="normal" />
          </div>
        </section>

        {/* ═══════════════════════════════════════
           3. FEATURED ARTICLE SPOTLIGHT
           ═══════════════════════════════════════ */}
        {featuredPost && (
          <section className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-6 flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#0047AB] uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-md border border-blue-100">
                  ★ FEATURED ARCHITECTURAL ESSAY
                </span>
                <span className="text-xs text-slate-600 font-medium">
                  {featuredPost.readTime}
                </span>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 text-xs text-slate-600 font-semibold uppercase tracking-wider">
                      <span className="px-2.5 py-0.5 rounded bg-blue-50 text-[#0047AB] border border-blue-100">
                        {featuredPost.category}
                      </span>
                      <span>•</span>
                      <span>{featuredPost.date}</span>
                    </div>

                    <Link href={`/blog/${featuredPost.slug}`}>
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0B1B3D] tracking-tight uppercase hover:text-[#0047AB] transition-colors leading-tight">
                        {featuredPost.title}
                      </h2>
                    </Link>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden border border-slate-200 bg-slate-100">
                        <Image
                          src={featuredPost.author.avatar}
                          alt={featuredPost.author.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-900 block leading-tight">
                          {featuredPost.author.name}
                        </span>
                        <span className="text-[11px] text-slate-600 block">
                          {featuredPost.author.role}
                        </span>
                      </div>
                    </div>

                    <Link
                      href={`/blog/${featuredPost.slug}`}
                      className="inline-flex items-center space-x-2 bg-[#07162c] hover:bg-[#0047AB] text-white font-bold px-6 py-3 rounded-lg text-xs uppercase tracking-wider transition-colors shadow-sm"
                    >
                      <span>Read Full Deep-Dive</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 relative bg-slate-900 min-h-[260px] lg:min-h-full overflow-hidden">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    className="object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07162c] via-transparent to-transparent opacity-80" />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ═══════════════════════════════════════
           4. TOOLBAR & ARTICLE FEED
           ═══════════════════════════════════════ */}
        <section id="articles-feed" className="py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Filter Bar & Search Input */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-slate-200">
              {/* Category Pills */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat.name;
                  return (
                    <button
                      key={cat.name}
                      onClick={() => setSelectedCategory(cat.name)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap flex items-center space-x-2 border cursor-pointer ${
                        isActive
                          ? 'bg-[#07162c] text-white border-[#07162c] shadow-xs'
                          : 'bg-[#F8FAFC] hover:bg-slate-100 text-slate-700 border-slate-200/80'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                          isActive ? 'bg-[#E5A83B] text-slate-950' : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search Box */}
              <div className="relative w-full lg:w-72 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search articles or topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0047AB] focus:bg-white transition-all font-medium"
                />
              </div>
            </div>

            {/* Articles Grid */}
            {filteredPosts.length === 0 ? (
              <div className="text-center py-24 rounded-2xl bg-[#F8FAFC] border border-slate-200">
                <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-slate-800">No Articles Found</h3>
                <p className="text-xs text-slate-600 mt-1 max-w-sm mx-auto">
                  We could not find any articles matching your search query. Try searching for &ldquo;M-Pesa&rdquo;, &ldquo;Website&rdquo;, or &ldquo;Google&rdquo;.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-4 py-2 bg-[#07162c] text-white text-xs font-bold rounded-lg uppercase tracking-wider"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#0047AB]/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                  >
                    <div>
                      {/* Image Header */}
                      <Link href={`/blog/${post.slug}`} className="block relative h-52 w-full bg-slate-900 overflow-hidden">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#07162c]/80 via-transparent to-transparent" />
                        <div className="absolute top-3 left-3 z-10">
                          <span className="px-2.5 py-1 bg-[#07162c]/90 backdrop-blur-xs rounded text-[10px] font-black uppercase tracking-wider text-white border border-white/10">
                            {post.category}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3 z-10 flex items-center space-x-2 text-[11px] font-bold text-slate-300">
                          <Clock className="w-3.5 h-3.5 text-[#E5A83B]" />
                          <span>{post.readTime}</span>
                          <span>•</span>
                          <span>{post.views.toLocaleString()} views</span>
                        </div>
                      </Link>

                      {/* Content Area */}
                      <div className="p-6 space-y-3">
                        <div className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                          {post.date}
                        </div>

                        <Link href={`/blog/${post.slug}`} className="block">
                          <h3 className="text-lg font-black uppercase text-[#0B1B3D] tracking-tight group-hover:text-[#0047AB] transition-colors leading-snug line-clamp-2">
                            {post.title}
                          </h3>
                        </Link>

                        <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed font-normal">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    {/* Footer Row */}
                    <div className="p-6 pt-0 space-y-4">
                      {/* Tags linking to hire pages */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                        {post.tags.slice(0, 3).map((tag, tIdx) => {
                          const hireHref = getTechHireHref(tag);
                          return (
                            <Link
                              key={tIdx}
                              href={hireHref}
                              title={`Hire ${tag} Developers`}
                              className="px-2 py-0.5 rounded bg-slate-100 hover:bg-blue-50 text-[10px] font-bold text-slate-700 hover:text-[#0047AB] border border-slate-200/80 transition-colors"
                            >
                              #{tag}
                            </Link>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center space-x-2.5">
                          <div className="relative w-7 h-7 rounded-full overflow-hidden border border-slate-200 bg-slate-100">
                            <Image
                              src={post.author.avatar}
                              alt={post.author.name}
                              fill
                              className="object-cover"
                              unoptimized
                            />
                          </div>
                          <span className="text-xs font-bold text-slate-900 truncate max-w-[120px]">
                            {post.author.name}
                          </span>
                        </div>

                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-center text-xs font-bold text-[#0047AB] hover:underline uppercase tracking-wider"
                        >
                          <span>Read</span>
                          <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ═══════════════════════════════════════
           5. BOTTOM ENGINEERING CONSULTATION SECTION (Dark Navy Form Box)
           ═══════════════════════════════════════ */}
        <section className="py-16 sm:py-24 bg-[#F8FAFC] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-8 sm:p-12 lg:p-16 rounded-3xl bg-[#07162c] text-white border border-[#162D58] relative overflow-hidden shadow-2xl">
              {/* Concentric Circle Wave Pattern */}
              <svg
                className="absolute -top-12 -right-12 w-96 h-96 opacity-15 text-blue-400 pointer-events-none"
                fill="none"
                viewBox="0 0 100 100"
              >
                <circle cx="100" cy="0" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
                <circle cx="100" cy="0" r="52" stroke="currentColor" strokeWidth="2" />
                <circle cx="100" cy="0" r="75" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                <circle cx="100" cy="0" r="98" stroke="currentColor" strokeWidth="1.5" />
              </svg>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
                <div className="lg:col-span-8 space-y-4">
                  <span className="text-xs font-bold text-[#E5A83B] uppercase tracking-widest block">
                    Strategic Engineering Advisory
                  </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white">
                    Need Architectural Review or Technical Scoping?
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                    Whether you are planning a high-concurrency payment gateway, custom digital banking solution, or web platform overhaul, consult directly with our principal architects.
                  </p>

                  <div className="pt-2 flex flex-wrap gap-4 text-xs text-slate-300">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1.5 text-[#E5A83B]" />
                      &lt; 2 Hr SLA Response Guarantee
                    </span>
                    <span className="flex items-center">
                      <ShieldCheck className="w-4 h-4 mr-1.5 text-emerald-400" />
                      100% Mutual NDA Protection
                    </span>
                    <span className="flex items-center">
                      <CheckCircle2 className="w-4 h-4 mr-1.5 text-blue-400" />
                      Detailed Milestone Estimates
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4">
                  <button
                    onClick={() => openHireModal('We would like to book a 30-min discovery call to discuss our system architecture.')}
                    className="w-full bg-[#E5A83B] hover:bg-[#D4972A] text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 text-center text-sm uppercase tracking-wider"
                  >
                    BOOK 30-MIN DISCOVERY CALL
                  </button>

                  <Link
                    href="/contact"
                    className="w-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 text-center text-sm uppercase tracking-wider flex items-center justify-center"
                  >
                    <span>TALK TO AN ENGINEER</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Global Interactive Hire / Consultation Modal */}
      <HireModal
        isOpen={isHireModalOpen}
        onClose={() => setIsHireModalOpen(false)}
        context={modalContext}
      />

      <Footer />
    </div>
  );
}
