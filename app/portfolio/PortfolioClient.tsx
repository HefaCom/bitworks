'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Image from 'next/image';
import { useHydration } from '../hooks/useHydration';
import {
  ArrowRight,
  Check,
  Search,
  Sparkles,
  ExternalLink,
  Phone,
  MessageSquare,
  ShieldCheck,
  Zap,
  Clock,
  Award,
} from 'lucide-react';
import Link from 'next/link';
import { projects, Project } from '../data/projects';
import HireModal, { HireModalContext } from '../components/programmatic/HireModal';
import { getTechHireHref } from '../utils/techHireLinks';

// Group categories logically into primary sectors
const SECTOR_GROUPS: Record<string, string[]> = {
  'FinTech & SACCO': ['FinTech', 'SACCO'],
  'Real Estate': ['Real Estate'],
  'Healthcare': ['Healthcare'],
  'E-Commerce & Retail': ['E-commerce', 'Marketing'],
  'Logistics & Agriculture': ['Logistics', 'Agriculture'],
  'Enterprise & Cloud': ['Education', 'Hospitality', 'Media', 'Nonprofit', 'Government', 'Energy'],
};

interface PortfolioClientProps {
  initialProjects?: Project[];
}

export default function PortfolioClient({ initialProjects }: PortfolioClientProps = {}) {
  const isHydrated = useHydration();
  const activeProjects = initialProjects && initialProjects.length > 0 ? initialProjects : projects;

  const [selectedGroup, setSelectedGroup] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<HireModalContext>({
    title: 'Hire BitWorks Engineers',
    defaultService: 'Custom Software Development',
    suggestedScope: 'We would like to hire your team to build a project similar to your portfolio work...',
  });

  const triggerModal = (title: string, scope?: string) => {
    setModalContext({
      title,
      defaultService: 'Custom Software Development',
      suggestedScope: scope || 'Tell us about your project requirements...',
    });
    setModalOpen(true);
  };

  // Compute category counts
  const categoryTabs = useMemo(() => {
    const tabs = [
      { name: 'All', count: activeProjects.length },
      ...Object.entries(SECTOR_GROUPS).map(([groupName, categories]) => {
        const count = activeProjects.filter((p) => categories.includes(p.category)).length;
        return { name: groupName, count };
      }),
    ];
    return tabs.filter((t) => t.count > 0);
  }, [activeProjects]);

  // Filter projects by group and search query
  const filteredProjects = useMemo(() => {
    return activeProjects.filter((project) => {
      // Group match
      let matchesGroup = true;
      if (selectedGroup !== 'All') {
        const categoriesInGroup = SECTOR_GROUPS[selectedGroup] || [selectedGroup];
        matchesGroup = categoriesInGroup.includes(project.category);
      }

      // Search query match (title, description, category, technologies)
      let matchesSearch = true;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const inTitle = project.title.toLowerCase().includes(q);
        const inDesc = project.description.toLowerCase().includes(q);
        const inCat = project.category.toLowerCase().includes(q);
        const inTech = project.technologies.some((t) => t.toLowerCase().includes(q));
        matchesSearch = inTitle || inDesc || inCat || inTech;
      }

      return matchesGroup && matchesSearch;
    });
  }, [selectedGroup, searchQuery]);

  const fadeInUp = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 10 },
    transition: { duration: 0.25 },
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#FF9900] selection:text-white">
      <Navigation />

      <main className="pt-16 sm:pt-20">
        {/* ═══════════════════════════════════════
           1. HERO SECTION (Dark Navy with Gold Accents)
           ═══════════════════════════════════════ */}
        <section className="relative pt-24 pb-16 md:pt-28 md:pb-20 bg-[#07162c] text-white overflow-hidden border-b border-[#0d2242]">
          {/* Subtle decorative background wave */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <svg viewBox="0 0 1000 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <path d="M-100 250 C 200 150, 400 350, 700 200 S 1000 150, 1200 250" stroke="#00C896" strokeWidth="1.5" strokeDasharray="6 6" />
              <path d="M-100 300 C 250 180, 500 400, 800 250 S 1050 200, 1200 300" stroke="#0047AB" strokeWidth="2" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb */}
            <nav className="flex items-center space-x-2 text-xs font-semibold text-blue-400 mb-6 uppercase tracking-wider">
              <Link href="/" className="hover:underline">Home</Link>
              <span>&gt;</span>
              <span className="text-slate-300">Portfolio & Case Studies</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/50 text-[#FFB800] text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Proven Track Record & Engineering Deliveries</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-tight">
                  OUR PORTFOLIO & <span className="text-[#FFB800]">CASES</span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
                  Explore how BitWorks architects, builds, and delivers enterprise-grade software, FinTech payment engines, and mobile applications that scale millions of daily transactions.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <button
                    onClick={() => triggerModal('Start a Project with BitWorks', 'Let us discuss building your software project...')}
                    className="px-8 py-4 bg-[#FF9900] hover:bg-[#ea8800] text-white font-extrabold uppercase text-xs sm:text-sm tracking-wider rounded-md shadow-md hover:shadow-lg transition-all cursor-pointer text-center"
                  >
                    START YOUR PROJECT
                  </button>

                  <a
                    href="#projects-catalog"
                    className="px-7 py-4 bg-[#0b1e38] hover:bg-blue-900/80 text-white font-bold uppercase text-xs sm:text-sm tracking-wider rounded-md transition-all cursor-pointer text-center border border-blue-800/60"
                  >
                    EXPLORE CASE STUDIES
                  </a>
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-slate-400 font-medium">
                  <span className="flex items-center space-x-1.5">
                    <Check className="w-4 h-4 text-emerald-400 font-bold" />
                    <span>100% Code & IP Ownership</span>
                  </span>
                  <span className="flex items-center space-x-1.5">
                    <Check className="w-4 h-4 text-emerald-400 font-bold" />
                    <span>48h Sprint Kickoff</span>
                  </span>
                  <span className="flex items-center space-x-1.5">
                    <Check className="w-4 h-4 text-emerald-400 font-bold" />
                    <span>Strict NDA & Security Standards</span>
                  </span>
                </div>
              </div>

              {/* Right Column: 2x2 Stat Cards */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="bg-[#0b1e38] border border-blue-900/50 rounded-xl p-6 flex flex-col justify-center min-h-[140px] shadow-sm">
                  <div className="text-3xl sm:text-4xl font-black text-[#FFB800] tracking-tight">
                    16+
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-300 mt-2 leading-snug">
                    Delivered Client Platforms
                  </div>
                </div>

                <div className="bg-[#0b1e38] border border-blue-900/50 rounded-xl p-6 flex flex-col justify-center min-h-[140px] shadow-sm">
                  <div className="text-3xl sm:text-4xl font-black text-[#00C896] tracking-tight">
                    100%
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-300 mt-2 leading-snug">
                    On-Time Sprint Milestones
                  </div>
                </div>

                <div className="bg-[#0b1e38] border border-blue-900/50 rounded-xl p-6 flex flex-col justify-center min-h-[140px] shadow-sm">
                  <div className="text-3xl sm:text-4xl font-black text-blue-400 tracking-tight">
                    $45M+
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-300 mt-2 leading-snug">
                    Transaction Volume Scaled
                  </div>
                </div>

                <div className="bg-[#0b1e38] border border-blue-900/50 rounded-xl p-6 flex flex-col justify-center min-h-[140px] shadow-sm">
                  <div className="text-3xl sm:text-4xl font-black text-[#FFB800] tracking-tight">
                    4.9 / 5
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-300 mt-2 leading-snug">
                    Client Satisfaction Rating
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           2. FILTER TABS & SEARCH TOOLBAR (Sticky)
           ═══════════════════════════════════════ */}
        <section id="projects-catalog" className="py-6 bg-white border-b border-slate-200 sticky top-16 sm:top-18 z-30 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Category Pills */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
                {categoryTabs.map((tab) => {
                  const isActive = selectedGroup === tab.name;
                  return (
                    <button
                      key={tab.name}
                      onClick={() => setSelectedGroup(tab.name)}
                      className={`px-4 py-2.5 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center space-x-1.5 border ${
                        isActive
                          ? 'bg-[#07162c] text-white border-[#07162c] shadow-sm'
                          : 'bg-[#f0f5ff] hover:bg-[#e4edfd] text-[#061838] border-transparent'
                      }`}
                    >
                      <span>{tab.name}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                          isActive ? 'bg-[#FF9900] text-white' : 'bg-slate-200/80 text-slate-700'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search Bar */}
              <div className="relative w-full lg:w-72 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search by tech or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0047AB] focus:bg-white transition-all font-medium"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700 font-bold"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           3. PROJECTS GRID SECTION
           ═══════════════════════════════════════ */}
        <section className="py-16 bg-[#f8faff] min-h-[500px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Result Count */}
            <div className="flex items-center justify-between mb-8">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Showing <span className="text-[#061838] font-black">{filteredProjects.length}</span> Delivered Projects
              </div>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-blue-600 font-bold hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>

            {filteredProjects.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm p-8 max-w-xl mx-auto">
                <div className="w-16 h-16 bg-blue-50 text-[#0047AB] rounded-full flex items-center justify-center mx-auto mb-4 font-black">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-black uppercase text-[#061838] mb-2">No Matching Projects Found</h3>
                <p className="text-xs sm:text-sm text-slate-600 mb-6">
                  We have delivered 80+ custom solutions across multiple domains. Try clearing your filters or contact us directly to see relevant industry case studies.
                </p>
                <button
                  onClick={() => {
                    setSelectedGroup('All');
                    setSearchQuery('');
                  }}
                  className="px-6 py-3 bg-[#07162c] text-white font-bold text-xs uppercase tracking-wider rounded-md hover:bg-blue-900 transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence>
                  {filteredProjects.map((project) => {
                    const displayImage =
                      project.images && project.images.length > 0
                        ? project.images[0]
                        : '/images/marketing-ui-spotlight.png';

                    return (
                      <motion.div
                        key={project.id}
                        variants={fadeInUp}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        layout="position"
                        className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                      >
                        <div className="flex flex-col flex-1">
                          {/* Card Media Header */}
                          <Link href={`/portfolio/${project.id}`} className="block relative h-56 w-full bg-slate-900 overflow-hidden">
                            <Image
                              src={displayImage}
                              alt={project.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-700"
                              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#07162c]/85 via-transparent to-transparent" />

                            {/* Badges Over Image */}
                            <div className="absolute top-3 left-3 z-10 flex items-center space-x-2">
                              <span className="px-2.5 py-1 bg-[#07162c]/90 backdrop-blur-sm rounded text-[10px] font-black uppercase tracking-wider text-white border border-white/10">
                                {project.category}
                              </span>
                            </div>

                            {project.client && (
                              <div className="absolute bottom-3 left-3 right-3 z-10 text-[11px] font-bold text-slate-300 line-clamp-1">
                                {project.client}
                              </div>
                            )}
                          </Link>

                          {/* Card Content */}
                          <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                            <div>
                              <Link href={`/portfolio/${project.id}`} className="block">
                                <h3 className="text-base font-black uppercase text-[#061838] tracking-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                                  {project.title}
                                </h3>
                              </Link>
                              <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mt-2 font-normal">
                                {project.description}
                              </p>
                            </div>

                            {/* Verified Impact / Metrics */}
                            {project.results && project.results.length > 0 && (
                              <div className="space-y-1.5 pt-3 border-t border-slate-100">
                                <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                                  Key Verified Impact:
                                </div>
                                {project.results.slice(0, 2).map((r, rIdx) => (
                                  <div
                                    key={rIdx}
                                    className="text-[11px] font-bold text-emerald-700 flex items-center space-x-1.5"
                                  >
                                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                    <span className="truncate">{r.metric}: {r.description}</span>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Tech Stack Pills with hire- links */}
                            <div className="flex flex-wrap gap-1.5 pt-2">
                              {project.technologies.slice(0, 4).map((tech, tIdx) => {
                                const hireHref = getTechHireHref(tech);
                                return (
                                  <Link
                                    key={tIdx}
                                    href={hireHref}
                                    title={`Hire ${tech} Developers - BitWorks`}
                                    className="px-2 py-0.5 bg-[#f0f5ff] hover:bg-blue-100 text-slate-700 hover:text-[#0047AB] rounded text-[10px] font-bold border border-blue-100 hover:border-blue-300 transition-colors"
                                  >
                                    {tech}
                                  </Link>
                                );
                              })}
                              {project.technologies.length > 4 && (
                                <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-bold">
                                  +{project.technologies.length - 4}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Card Bottom Link */}
                        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
                          <Link
                            href={`/portfolio/${project.id}`}
                            className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center space-x-1 uppercase tracking-wider group/link"
                          >
                            <span>Read Full Case Study</span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                          </Link>

                          {project.liveUrl && project.liveUrl !== '#' && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="View Live Project"
                              className="text-slate-400 hover:text-slate-700 transition-colors p-1"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>

        {/* ═══════════════════════════════════════
           4. ENGINEERING RIGOR & SLA STANDARDS
           ═══════════════════════════════════════ */}
        <section className="py-20 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#061838] tracking-tight">
                HOW WE ENSURE PRODUCTION EXCELLENCE
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-2">
                Every project we ship is backed by battle-tested architecture, continuous integration, and transparent sprint reporting.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-[#f0f5ff] border border-blue-100 rounded-xl p-8 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-lg flex items-center justify-center font-black mb-6">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold uppercase text-[#061838] mb-3">
                    Bank-Grade Security & Compliance
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    We engineer with OWASP Top 10 compliance, automated vulnerability scanning, strict role-based access controls, and audited payment tokenization vaults.
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-blue-200/50 text-[11px] font-bold text-blue-700 uppercase tracking-wider">
                  SOC-2 & GDPR Aligned
                </div>
              </div>

              <div className="bg-[#f0f5ff] border border-blue-100 rounded-xl p-8 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-[#00C896] text-white rounded-lg flex items-center justify-center font-black mb-6">
                    <Zap className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold uppercase text-[#061838] mb-3">
                    Sub-Second Performance & Concurrency
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    Optimized caching architectures using Redis, database index tuning, and asynchronous background queues built to sustain high-velocity spikes with 99.99% uptime.
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-blue-200/50 text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                  Sub-100ms Latency
                </div>
              </div>

              <div className="bg-[#f0f5ff] border border-blue-100 rounded-xl p-8 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-[#FF9900] text-white rounded-lg flex items-center justify-center font-black mb-6">
                    <Award className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold uppercase text-[#061838] mb-3">
                    Full Code Ownership & Documentation
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    100% intellectual property ownership transfer. You receive clean repositories, comprehensive API schemas, deployment runbooks, and zero vendor lock-in.
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-blue-200/50 text-[11px] font-bold text-amber-700 uppercase tracking-wider">
                  Complete IP Assignment
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           5. BOTTOM CONVERSION CTA (Dark Navy #07162c)
           ═══════════════════════════════════════ */}
        <section className="py-20 bg-[#07162c] text-white relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6">
              HAVE A PROJECT IN MIND?
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-10 font-normal leading-relaxed">
              Hire BitWorks' senior engineering squads to architect, develop, and ship your software product on time and within budget.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => triggerModal('Start a Project with BitWorks', 'We want to hire your team to build our project...')}
                className="w-full sm:w-auto px-9 py-4 bg-[#FF9900] hover:bg-[#ea8800] text-white font-black uppercase text-xs sm:text-sm tracking-wider rounded-md shadow-lg transition-all cursor-pointer"
              >
                SCHEDULE A DISCOVERY CALL
              </button>

              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-[#0b1e38] hover:bg-blue-900 text-white font-bold uppercase text-xs sm:text-sm tracking-wider rounded-md transition-all border border-blue-800/60"
              >
                REQUEST PROJECT ESTIMATE
              </Link>
            </div>

            <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
              <span className="flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-blue-400" />
                <span>2-Hour Initial Response</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Mutual NDA Guaranteed</span>
              </span>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* LEAD CAPTURE MODAL */}
      <HireModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        context={modalContext}
      />
    </div>
  );
}
