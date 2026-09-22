'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Check,
  CheckCircle2,
  Target,
  Sparkles,
  ShieldCheck,
  Layers,
  Calendar,
  Building2,
  Clock,
  Star,
  Award,
  ChevronRight,
  Phone,
  Mail,
  Zap,
  Lock,
  Smartphone,
  Globe,
  Database,
  Server,
  Code2,
} from 'lucide-react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import { CertificationsMarquee } from '../../components/ui/CompanyMarquee';
import HireModal, { HireModalContext } from '../../components/programmatic/HireModal';
import { projects, Project } from '../../data/projects';
import { useHydration } from '../../hooks/useHydration';
import { BUSINESS_INFO } from '../../../lib/business-info';
import { getTechHireHref } from '../../utils/techHireLinks';

interface ProjectDetailClientProps {
  initialId?: string;
  initialProject?: Project | null;
}

export default function ProjectDetailClient({ initialId, initialProject }: ProjectDetailClientProps) {
  const params = useParams();
  const id = initialId || (params?.id as string | undefined);
  const isHydrated = useHydration();

  const project: Project | undefined = useMemo(() => {
    if (initialProject && (initialProject.id === id || !id)) return initialProject;
    return projects.find((p) => p.id === id) || initialProject || undefined;
  }, [id, initialProject]);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [backUrl, setBackUrl] = useState('/portfolio');

  // HireModal state
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<HireModalContext>({
    title: 'Hire BitWorks Engineering Team',
    category: project?.category || 'Custom Software Development',
    defaultService: 'Custom Software Development',
    suggestedScope: project
      ? `We would like to hire your team to build a high-performance system similar to ${project.title}.`
      : 'Tell us about your project requirements...',
  });

  const openHireModal = (customScope?: string) => {
    if (project) {
      setModalContext({
        title: `Hire Us for ${project.category} Engineering`,
        category: project.category,
        entityName: project.title,
        defaultService: 'Custom Software Development',
        suggestedScope:
          customScope ||
          `We are looking to develop a secure, scalable solution similar to the ${project.title} (${project.category}). Please provide architectural options and milestone estimates.`,
      });
    }
    setIsHireModalOpen(true);
  };

  // Referrer tracking for breadcrumbs
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const referrer = document.referrer;
      if (referrer) {
        try {
          const refUrl = new URL(referrer);
          if (
            refUrl.origin === window.location.origin &&
            refUrl.pathname !== window.location.pathname &&
            refUrl.pathname.startsWith('/portfolio')
          ) {
            sessionStorage.setItem('portfolio_referrer', refUrl.pathname + refUrl.search);
            setBackUrl(refUrl.pathname + refUrl.search);
            return;
          }
        } catch (e) {}
      }

      const saved = sessionStorage.getItem('portfolio_referrer');
      if (saved) {
        setBackUrl(saved);
      }
    }
  }, []);

  if (!project) {
    return notFound();
  }

  // Related projects (excluding current one, pick 3)
  const relatedProjects = projects
    .filter((p) => p.id !== project.id)
    .slice(0, 3);

  // Group technologies into logical architectural tiers
  const categorizedTech = useMemo(() => {
    const mobileOrFront: string[] = [];
    const backendOrCloud: string[] = [];
    const dataOrState: string[] = [];
    const securityOrOps: string[] = [];

    project.technologies.forEach((tech) => {
      const lower = tech.toLowerCase();
      if (
        lower.includes('react') ||
        lower.includes('expo') ||
        lower.includes('nativewind') ||
        lower.includes('tailwind') ||
        lower.includes('vue') ||
        lower.includes('next') ||
        lower.includes('css')
      ) {
        mobileOrFront.push(tech);
      } else if (
        lower.includes('node') ||
        lower.includes('firebase') ||
        lower.includes('aws') ||
        lower.includes('python') ||
        lower.includes('cloud') ||
        lower.includes('docker')
      ) {
        backendOrCloud.push(tech);
      } else if (
        lower.includes('zustand') ||
        lower.includes('redux') ||
        lower.includes('mongo') ||
        lower.includes('postgres') ||
        lower.includes('sql') ||
        lower.includes('redis')
      ) {
        dataOrState.push(tech);
      } else {
        securityOrOps.push(tech);
      }
    });

    return {
      mobileOrFront,
      backendOrCloud,
      dataOrState,
      securityOrOps,
    };
  }, [project.technologies]);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#E5A83B] selection:text-white">
      <Navigation />

      <main className="pt-20 sm:pt-24">
        {/* ═══════════════════════════════════════
           1. HERO SECTION (Clean White Background with 2x2 Dark Navy Stats Grid)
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
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <Link href="/" className="hover:text-[#0047AB] transition-colors">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <Link href={backUrl} className="hover:text-[#0047AB] transition-colors">
                  Portfolio
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-[#0047AB] font-bold truncate max-w-[200px] sm:max-w-md">
                  {project.title}
                </span>
              </nav>

              <Link
                href={backUrl}
                className="inline-flex items-center text-xs font-bold text-slate-600 hover:text-[#0047AB] transition-colors group"
              >
                <ArrowLeft className="w-3.5 h-3.5 mr-1.5 group-hover:-translate-x-1 transition-transform" />
                Back to All Case Studies
              </Link>
            </div>

            {/* Main Hero Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Title, Elevator Pitch, Action Buttons (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-[#0047AB] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#E5A83B] animate-pulse" />
                  <span>Case Study • {project.category} Engineering</span>
                </div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#0B1B3D] tracking-tight leading-[1.1] uppercase"
                >
                  {project.title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal"
                >
                  {project.longDescription}
                </motion.p>

                {/* Primary CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex flex-wrap items-center gap-4 pt-2"
                >
                  <button
                    onClick={() => openHireModal()}
                    className="inline-flex items-center space-x-2 bg-[#E5A83B] hover:bg-[#D4972A] text-white font-bold px-7 py-3.5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 text-sm uppercase tracking-wider"
                  >
                    <span>✉ HIRE US FOR SIMILAR SYSTEM</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {project.liveUrl && project.liveUrl !== '#' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-6 py-3.5 rounded-lg transition-colors text-sm uppercase tracking-wider"
                    >
                      <span>VISIT LIVE PLATFORM</span>
                      <ExternalLink className="w-4 h-4 ml-1" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 border border-slate-300 hover:border-slate-400 bg-white text-slate-700 font-bold px-5 py-3.5 rounded-lg transition-colors text-sm uppercase tracking-wider"
                    >
                      <Github className="w-4 h-4 mr-1.5" />
                      <span>CODE REPOSITORY</span>
                    </a>
                  )}
                </motion.div>
              </div>

              {/* Right Column: 2x2 Dark Navy Cards with Concentric Texture & Gold Stats (5 cols) */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.results.slice(0, 4).map((res, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.08 * idx }}
                    className="relative bg-[#091836] border border-[#162D58] rounded-xl p-5 sm:p-6 text-white overflow-hidden group hover:border-[#E5A83B]/60 transition-all duration-300 shadow-md min-h-[140px] flex flex-col justify-between"
                  >
                    {/* Concentric Wave Texture */}
                    <svg
                      className="absolute -top-6 -right-6 w-36 h-36 opacity-25 text-blue-400 pointer-events-none group-hover:opacity-40 transition-opacity"
                      fill="none"
                      viewBox="0 0 100 100"
                    >
                      <circle cx="100" cy="0" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
                      <circle cx="100" cy="0" r="52" stroke="currentColor" strokeWidth="2" />
                      <circle cx="100" cy="0" r="75" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                      <circle cx="100" cy="0" r="98" stroke="currentColor" strokeWidth="1.5" />
                    </svg>

                    <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#E5A83B] mb-2 tracking-tight">
                      {res.value}
                    </div>
                    <div className="text-xs text-slate-300 leading-snug font-normal relative z-10">
                      {res.description}
                    </div>
                  </motion.div>
                ))}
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
           3. PROJECT ENGAGEMENT SNAPSHOT (4-Column Info Bar)
           ═══════════════════════════════════════ */}
        <section className="bg-[#F8FAFC] py-8 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-start space-x-3.5 p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                <div className="p-2.5 rounded-lg bg-blue-50 text-[#0047AB] shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">Client</span>
                  <span className="text-sm font-bold text-slate-900 leading-tight block mt-0.5">
                    {project.client}
                  </span>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                <div className="p-2.5 rounded-lg bg-amber-50 text-[#E5A83B] shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">Sector</span>
                  <span className="text-sm font-bold text-slate-900 leading-tight block mt-0.5">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">Duration</span>
                  <span className="text-sm font-bold text-slate-900 leading-tight block mt-0.5">
                    {project.duration}
                  </span>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                <div className="p-2.5 rounded-lg bg-purple-50 text-purple-600 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">Delivery Model</span>
                  <span className="text-sm font-bold text-slate-900 leading-tight block mt-0.5">
                    Dedicated Engineering Squad
                  </span>
                </div>
              </div>
            </div>

            {/* Core Stack Quick Links with hire- hrefs */}
            <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Core Architecture Deployed:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {project.technologies.map((tech, idx) => (
                  <Link
                    key={idx}
                    href={getTechHireHref(tech)}
                    title={`Hire ${tech} Developers - BitWorks`}
                    className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-md bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-xs font-bold text-slate-700 hover:text-[#0047AB] transition-colors shadow-2xs"
                  >
                    <span>{tech}</span>
                    <span className="text-[10px] text-slate-400">↗</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           4. THE BUSINESS CHALLENGE VS. THE BITWORKS SOLUTION
           ═══════════════════════════════════════ */}
        <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider block mb-2">
                Executive Problem &amp; Architectural Breakthrough
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0B1B3D] uppercase tracking-tight">
                The Operational Challenge vs. The Engineered Solution
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* The Challenge Card */}
              <div className="p-8 sm:p-10 rounded-2xl bg-[#FFF8F8] border border-red-200/80 relative overflow-hidden">
                <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center mb-6">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-4 uppercase tracking-tight">
                  The Legacy Challenge &amp; Operational Friction
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                  Prior to the BitWorks intervention, administrative operations relied heavily on fragmented processes,
                  paper records, and manual verification that hindered organizational scalability:
                </p>
                <ul className="space-y-3.5 text-sm sm:text-base text-slate-700">
                  <li className="flex items-start">
                    <span className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 shrink-0">
                      ✕
                    </span>
                    <span>Manual, paper-heavy member onboarding susceptible to human error and data loss.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 shrink-0">
                      ✕
                    </span>
                    <span>Multi-day turnaround for loan approval, KYC compliance, and manual balance reconciliations.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 shrink-0">
                      ✕
                    </span>
                    <span>Lack of real-time member mobile self-service, requiring physical branch visits.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 shrink-0">
                      ✕
                    </span>
                    <span>Absence of automated audit trails and role-based permissions across administrative tiers.</span>
                  </li>
                </ul>
              </div>

              {/* The Engineered Solution Card */}
              <div className="p-8 sm:p-10 rounded-2xl bg-[#F0FDF4] border border-emerald-200/80 relative overflow-hidden">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-6">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-4 uppercase tracking-tight">
                  The BitWorks Architectural Solution
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                  BitWorks engineered a high-velocity, bank-grade digital platform designed for zero downtime,
                  seamless automation, and instantaneous ledger synchronization:
                </p>
                <ul className="space-y-3.5 text-sm sm:text-base text-slate-700">
                  <li className="flex items-start">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 shrink-0">
                      ✓
                    </span>
                    <span>Digital KYC verification with real-time encrypted document storage and biometric security.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 shrink-0">
                      ✓
                    </span>
                    <span>Automated loan approval algorithms reducing underwriting turnaround by 90%.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 shrink-0">
                      ✓
                    </span>
                    <span>24/7 cross-platform mobile self-service app with instant push notifications and transaction logs.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 shrink-0">
                      ✓
                    </span>
                    <span>4-tier Role-Based Access Control (RBAC) with immutable event logging for ISO compliance.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           5. PRIMARY VISUAL SHOWCASE (Interactive Frame & Preview)
           ═══════════════════════════════════════ */}
        <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider block mb-2">
                Delivered Engineering Artifacts
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0B1B3D] uppercase tracking-tight">
                Visual Product &amp; System Interface
              </h2>
            </div>

            {/* Frame Box */}
            <div className="max-w-4xl mx-auto rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden">
              {/* Window Header */}
              <div className="px-6 py-4 bg-slate-100/80 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="ml-3 text-xs font-mono font-medium text-slate-500">
                    {project.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.app
                  </span>
                </div>

                <div className="flex items-center space-x-2 text-xs font-bold text-slate-500">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Production Verified</span>
                </div>
              </div>

              {/* Main Media Preview */}
              <div className="p-6 sm:p-10 bg-slate-900/5 flex items-center justify-center">
                <div className="relative w-full max-w-2xl aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-white border border-slate-200">
                  <Image
                    src={project.images[activeImageIndex] || project.images[0]}
                    alt={`${project.title} Interface`}
                    fill
                    priority
                    className="object-contain p-4"
                    sizes="(min-width: 1024px) 700px, 100vw"
                  />
                </div>
              </div>

              {/* Image Selector Strip if multiple images exist */}
              {project.images.length > 1 && (
                <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-center gap-3 overflow-x-auto">
                  {project.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                        activeImageIndex === idx
                          ? 'border-[#0047AB] shadow-md scale-105'
                          : 'border-slate-200 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <Image src={img} alt={`Thumbnail ${idx + 1}`} fill className="object-cover" sizes="80px" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           6. SYSTEM ARCHITECTURE & KEY CAPABILITIES (Feature Grid)
           ═══════════════════════════════════════ */}
        <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
              <div>
                <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider block mb-2">
                  System Architecture
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-[#0B1B3D] uppercase tracking-tight">
                  Engineered Capabilities &amp; Features
                </h2>
              </div>
              <p className="text-slate-600 max-w-md text-sm mt-3 md:mt-0">
                Engineered with enterprise security standards, microservice modularity, and high-concurrency data integrity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {project.features.map((feature, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-[#0047AB]/40 hover:bg-white hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono font-bold text-[#0047AB] bg-blue-50 px-2.5 py-1 rounded-md">
                        FEATURE 0{i + 1}
                      </span>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-base leading-snug mb-2">
                      {feature}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-slate-600 mt-4 block">
                    Verified Production Release
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           7. TECHNOLOGY STACK & CLOUD INFRASTRUCTURE
           ═══════════════════════════════════════ */}
        <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider block mb-2">
                Engineering Stack
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0B1B3D] uppercase tracking-tight">
                Technologies &amp; Cloud Infrastructure
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3">
                Selected for high developer velocity, cross-platform performance, zero native memory leaks, and enterprise auditability. Click any technology to explore our dedicated engineering talent and hire vetted developers.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-4xl mx-auto">
              {project.technologies.map((tech, i) => {
                const hireHref = getTechHireHref(tech);
                return (
                  <Link
                    key={i}
                    href={hireHref}
                    title={`Hire Vetted ${tech} Developers - BitWorks`}
                    className="group flex items-center space-x-2.5 px-5 py-3 rounded-xl bg-white border border-slate-200/90 shadow-xs hover:border-[#0047AB] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E5A83B] group-hover:scale-125 transition-transform" />
                    <span className="font-bold text-slate-800 group-hover:text-[#0047AB] text-sm sm:text-base transition-colors">
                      {tech}
                    </span>
                    <span className="text-[11px] font-bold text-slate-400 group-hover:text-[#0047AB] transition-colors ml-0.5">
                      →
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="mt-10 text-center">
              <button
                onClick={() =>
                  openHireModal(
                    `We want to hire dedicated developers skilled in ${project.technologies.slice(0, 3).join(', ')} for our project.`
                  )
                }
                className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold text-[#0047AB] hover:text-[#081836] transition-colors bg-blue-50/80 hover:bg-blue-100/80 border border-blue-200/70 px-5 py-2.5 rounded-lg"
              >
                <span>Hire Developers Skilled in This Architecture</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </button>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           8. QUANTIFIABLE BUSINESS IMPACT & ROI (Dark Navy Section `#07162c`)
           ═══════════════════════════════════════ */}
        <section className="py-20 sm:py-28 bg-[#07162c] text-white relative overflow-hidden border-y border-[#0d2242]">
          {/* Subtle line background */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <svg viewBox="0 0 1000 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <path
                d="M-100 250 C 200 150, 400 350, 700 200 S 1000 150, 1200 250"
                stroke="#00C896"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
              <path
                d="M-100 300 C 250 180, 500 400, 800 250 S 1050 200, 1200 300"
                stroke="#0047AB"
                strokeWidth="2"
              />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold text-[#E5A83B] uppercase tracking-widest block mb-2">
                Delivered ROI &amp; Performance Benchmarks
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
                Measurable Business Impact
              </h2>
              <p className="text-slate-300 text-sm sm:text-base mt-3">
                Proven operational gains and verified performance metrics delivered to {project.client}.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {project.results.map((res, i) => (
                <div
                  key={i}
                  className="p-8 rounded-2xl bg-[#0b2140] border border-white/10 hover:border-[#E5A83B]/50 transition-all duration-300 text-center flex flex-col justify-between"
                >
                  <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#E5A83B] mb-3">
                    {res.value}
                  </div>
                  <div className="h-0.5 w-12 bg-white/20 mx-auto mb-3" />
                  <p className="text-sm sm:text-base text-slate-200 font-medium">
                    {res.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Stakeholder Endorsement Box */}
            <div className="mt-14 max-w-3xl mx-auto p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center">
              <div className="flex justify-center text-amber-400 mb-3 space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-slate-200 text-base sm:text-lg italic leading-relaxed mb-4">
                &ldquo;BitWorks engineered our entire platform from scratch with incredible precision, on-time delivery,
                and zero technical debt. Our operations transformed overnight.&rdquo;
              </p>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Verified Enterprise Stakeholder • {project.client}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           9. EXPLORE MORE CASE STUDIES (Portfolio Cross-linking)
           ═══════════════════════════════════════ */}
        <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
              <div>
                <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider block mb-2">
                  Proven Track Record
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-[#0B1B3D] uppercase tracking-tight">
                  Explore More Engineering Case Studies
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="mt-4 sm:mt-0 inline-flex items-center text-sm font-bold text-[#0047AB] hover:underline"
              >
                View Full Portfolio ({projects.length} Systems)
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProjects.map((rel) => (
                <div
                  key={rel.id}
                  className="rounded-2xl bg-[#F8FAFC] border border-slate-200 overflow-hidden hover:border-[#0047AB]/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                    <Image
                      src={rel.images[0]}
                      alt={rel.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(min-width: 768px) 33vw, 100vw"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#07162c]/80 backdrop-blur-xs text-white text-[11px] font-bold uppercase tracking-wider">
                      {rel.category}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg mb-2">
                        {rel.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {rel.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-[#0047AB]">
                        {rel.duration}
                      </span>
                      <Link
                        href={`/portfolio/${rel.id}`}
                        className="inline-flex items-center text-xs font-bold text-slate-900 hover:text-[#0047AB] transition-colors"
                      >
                        Read Case Study
                        <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           10. BOTTOM CONSULTATION & KICKOFF SECTION (Dark Navy Form Box)
           ═══════════════════════════════════════ */}
        <section className="py-16 sm:py-24 bg-[#F8FAFC]">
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
                    Fast-Track Your Product Architecture
                  </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white">
                    Ready to Engineer a System Like {project.title}?
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                    Schedule a confidential 30-minute discovery call with our software architects. Direct engineer access,
                    guaranteed mutual NDA, and detailed milestone estimates within 48 hours.
                  </p>

                  <div className="pt-2 flex flex-wrap gap-4 text-xs text-slate-300">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1.5 text-[#E5A83B]" />
                      &lt; 2 Hr Average Response Time
                    </span>
                    <span className="flex items-center">
                      <Lock className="w-4 h-4 mr-1.5 text-emerald-400" />
                      100% Mutual NDA Protection
                    </span>
                    <span className="flex items-center">
                      <ShieldCheck className="w-4 h-4 mr-1.5 text-blue-400" />
                      Full IP &amp; Code Ownership
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4">
                  <button
                    onClick={() => openHireModal()}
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
