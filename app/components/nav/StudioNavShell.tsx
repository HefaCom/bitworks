'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Phone,
  Code,
  BarChart3,
  Zap,
  Search,
  Users,
  Smartphone,
  Globe,
  Building2,
  Heart,
  ShoppingCart,
  Film,
  ShieldCheck,
  FileCheck2,
  Layers,
  Calculator,
  Terminal,
  Receipt,
  ClipboardCheck,
  BookOpen,
  MapPin,
  GitBranch,
  FolderGit2,
  Scale,
} from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { useHydration } from '@/app/hooks/useHydration';
import {
  buildNavClusters,
  type ClusterId,
  type NavLinkEntry,
} from './navConfig';

function NavIcon({ name, className }: { name: NavLinkEntry['iconKey']; className?: string }) {
  const cls = className || 'w-4 h-4';
  switch (name) {
    case 'code':
      return <Code className={cls} aria-hidden="true" />;
    case 'barChart':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'search':
      return <Search className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'building':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'heart':
      return <Heart className={cls} aria-hidden="true" />;
    case 'shopping':
      return <ShoppingCart className={cls} aria-hidden="true" />;
    case 'film':
      return <Film className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'fileCheck':
      return <FileCheck2 className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'calculator':
      return <Calculator className={cls} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'receipt':
      return <Receipt className={cls} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardCheck className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'mapPin':
      return <MapPin className={cls} aria-hidden="true" />;
    case 'gitBranch':
      return <GitBranch className={cls} aria-hidden="true" />;
    case 'folder':
      return <FolderGit2 className={cls} aria-hidden="true" />;
    case 'scale':
      return <Scale className={cls} aria-hidden="true" />;
    default:
      return <Code className={cls} aria-hidden="true" />;
  }
}

export default function StudioNavShell({ region }: { region?: 'us' | 'uk' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeCluster, setActiveCluster] = useState<ClusterId | null>(null);
  const [expandedMobileCluster, setExpandedMobileCluster] = useState<ClusterId | 'pricing' | null>('capabilities');
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRootRef = useRef<HTMLElement | null>(null);
  const isHydrated = useHydration();
  const pathname = usePathname() || '/';

  const clusters = buildNavClusters(region);
  const homeHref = region ? `/${region}` : '/';
  const pricingHref = region ? '/pricing/hire-developers-usd' : '/pricing';
  const quoteHref = region ? `/get-a-quote?segment=us_uk&region=${region}` : '/get-a-quote';

  const openCluster = (id: ClusterId) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveCluster(id);
  };

  const scheduleCloseCluster = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => setActiveCluster(null), 160);
  };

  useEffect(() => {
    if (!isHydrated) return;
    const handleScroll = () => setIsScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHydrated]);

  useEffect(() => {
    setIsOpen(false);
    setActiveCluster(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCluster(null);
        setIsOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRootRef.current && !navRootRef.current.contains(e.target as Node)) {
        setActiveCluster(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const isClusterRouteActive = (cluster: (typeof clusters)[number]) =>
    cluster.matchPrefixes.some((p) => pathname.startsWith(p));

  const currentMega = clusters.find((c) => c.id === activeCluster) || null;
  const pricingActive = pathname.startsWith('/pricing');

  return (
    <nav
      ref={navRootRef}
      aria-label="Primary Navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b ${
        (isHydrated && isScrolled) || activeCluster || isOpen
          ? 'bg-white shadow-[0_8px_30px_-12px_rgba(4,9,20,0.12)] border-slate-200'
          : 'bg-white/95 backdrop-blur-md border-slate-200/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-16 sm:h-[68px] gap-4">
          {/* Logo Brand Mark */}
          <Link href={homeHref} className="flex items-center shrink-0" onClick={() => setIsOpen(false)}>
            <div className="relative w-40 sm:w-48 h-9 sm:h-10 flex items-center">
              <Image
                src="/images/branding/logo-navbar.png"
                alt="BitWorks"
                fill
                sizes="(min-width: 640px) 192px, 160px"
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop Clustered Navigation (>= 1024px) */}
          <div className="hidden lg:flex items-center space-x-1">
            {clusters.slice(0, 4).map((cluster) => {
              const isOpenMenu = activeCluster === cluster.id;
              const isRouteMatch = isClusterRouteActive(cluster);
              return (
                <div
                  key={cluster.id}
                  className="relative flex items-center"
                  onMouseEnter={() => openCluster(cluster.id)}
                  onMouseLeave={scheduleCloseCluster}
                >
                  <Link
                    href={cluster.href}
                    onClick={() => setActiveCluster(null)}
                    className={`relative pl-3.5 pr-1 py-5 text-[13px] font-semibold inline-flex items-center transition-colors ${
                      isOpenMenu || isRouteMatch ? 'text-[#0047AB]' : 'text-[#071124] hover:text-[#0047AB]'
                    }`}
                  >
                    <span>{cluster.label}</span>
                  </Link>
                  <button
                    type="button"
                    aria-label={`Toggle ${cluster.label} menu`}
                    aria-expanded={isOpenMenu}
                    onClick={() => (isOpenMenu ? setActiveCluster(null) : openCluster(cluster.id))}
                    className="pr-2.5 pl-0.5 py-5 inline-flex items-center cursor-pointer text-slate-400 hover:text-[#0047AB]"
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpenMenu ? 'rotate-180 text-[#0047AB]' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {(isOpenMenu || isRouteMatch) && (
                    <motion.span
                      layoutId="nav-active-rail"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-gradient-to-r from-[#0047AB] to-[#00C896]"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}

            {/* Direct Pricing Anchor */}
            <Link
              href={pricingHref}
              onMouseEnter={() => setActiveCluster(null)}
              className={`relative px-3.5 py-5 text-[13px] font-semibold inline-flex items-center transition-colors ${
                pricingActive ? 'text-[#0047AB]' : 'text-[#071124] hover:text-[#0047AB]'
              }`}
            >
              <span>Pricing</span>
              {pricingActive && (
                <span className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-gradient-to-r from-[#0047AB] to-[#00C896]" />
              )}
            </Link>

            {/* Studio / Company Cluster */}
            {clusters.slice(4).map((cluster) => {
              const isOpenMenu = activeCluster === cluster.id;
              const isRouteMatch = isClusterRouteActive(cluster);
              return (
                <div
                  key={cluster.id}
                  className="relative flex items-center"
                  onMouseEnter={() => openCluster(cluster.id)}
                  onMouseLeave={scheduleCloseCluster}
                >
                  <Link
                    href={cluster.href}
                    onClick={() => setActiveCluster(null)}
                    className={`relative pl-3.5 pr-1 py-5 text-[13px] font-semibold inline-flex items-center transition-colors ${
                      isOpenMenu || isRouteMatch ? 'text-[#0047AB]' : 'text-[#071124] hover:text-[#0047AB]'
                    }`}
                  >
                    <span>{cluster.label}</span>
                  </Link>
                  <button
                    type="button"
                    aria-label={`Toggle ${cluster.label} menu`}
                    aria-expanded={isOpenMenu}
                    onClick={() => (isOpenMenu ? setActiveCluster(null) : openCluster(cluster.id))}
                    className="pr-2.5 pl-0.5 py-5 inline-flex items-center cursor-pointer text-slate-400 hover:text-[#0047AB]"
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpenMenu ? 'rotate-180 text-[#0047AB]' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {(isOpenMenu || isRouteMatch) && (
                    <motion.span
                      layoutId="nav-active-rail"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-gradient-to-r from-[#0047AB] to-[#00C896]"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Action Cluster + Mobile Drawer Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden lg:flex items-center gap-2.5">
              <Link
                href="/book-a-call"
                onClick={() => trackEvent('book_call_click', { location: 'navbar_desktop' })}
                className="px-4 py-2 rounded-full border border-slate-300 text-[#071124] hover:border-[#071124] hover:bg-slate-50 transition-colors font-semibold text-xs whitespace-nowrap"
              >
                Book a Call
              </Link>
              <Link
                href={quoteHref}
                className="group px-5 py-2.5 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white transition-colors font-bold text-xs inline-flex items-center gap-1.5 shadow-sm whitespace-nowrap"
              >
                <span>Get a Quote</span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-[#E5A83B] group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Compact Phone / Hamburger on < 1024px */}
            <a
              href="tel:+254707615535"
              onClick={() => trackEvent('tel_click', { location: 'navbar_mobile_icon' })}
              aria-label="Call BitWorks Nairobi Studio"
              className="lg:hidden w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-[#071124] hover:text-[#0047AB] hover:border-[#0047AB] transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              className="lg:hidden w-10 h-10 rounded-full bg-[#071124] text-white flex items-center justify-center hover:bg-[#0047AB] transition-colors cursor-pointer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════
          Desktop Two-Pane Studio Mega Menu (>= 1024px)
          Rendered in SSR DOM (CSS-toggled) so crawlers discover every primary route cleanly.
          ═══════════════════════════════════════════════════ */}
      {currentMega && (
        <div
          onClick={() => setActiveCluster(null)}
          aria-hidden="true"
          className="hidden lg:block fixed inset-0 top-16 sm:top-[68px] bg-[#040914]/30 backdrop-blur-[2px] z-30"
        />
      )}
      {clusters.map((mega) => {
        const isActiveMega = activeCluster === mega.id;
        return (
          <div
            key={mega.id}
            onMouseEnter={() => openCluster(mega.id)}
            onMouseLeave={scheduleCloseCluster}
            aria-hidden={!isActiveMega}
            className={`${
              isActiveMega ? 'hidden lg:block' : 'hidden'
            } absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-[0_32px_70px_-18px_rgba(4,9,20,0.22)] z-40`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
              {/* Top Title Bar */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200/80">
                <div>
                  <div className="text-base font-extrabold text-[#071124] tracking-tight">
                    {mega.headerTitle}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{mega.headerSubtitle}</p>
                </div>
                <Link
                  href={mega.viewAllHref}
                  onClick={() => setActiveCluster(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0047AB] hover:text-[#071124] transition-colors group"
                >
                  <span>{mega.viewAllLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Link>
              </div>

              {/* 12-Col Clustered Content + Contextual Obsidian Spotlight */}
              <div className="grid grid-cols-12 gap-7 items-stretch">
                {/* Left 8 Cols: 2 Clustered Link Columns */}
                <div className="col-span-8 grid grid-cols-2 gap-6 divide-x divide-slate-200/80">
                  {mega.groups.map((grp, grpIdx) => (
                    <div key={grp.label} className={grpIdx > 0 ? 'pl-6' : ''}>
                      <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB] mb-3.5">
                        {grp.label}
                      </div>
                      <div className="space-y-1">
                        {grp.items.map((item) => (
                          <Link
                            key={`${item.href}-${item.title}`}
                            href={item.href}
                            onClick={() => setActiveCluster(null)}
                            className="group flex items-start gap-3 p-2.5 -mx-2.5 rounded-xl hover:bg-[#FAFBFD] transition-colors"
                          >
                            <div className="w-8 h-8 rounded-lg bg-slate-100 text-[#071124] group-hover:bg-[#071124] group-hover:text-[#00C896] flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                              <NavIcon name={item.iconKey} className="w-4 h-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-[#071124] group-hover:text-[#0047AB] transition-colors truncate">
                                  {item.title}
                                </span>
                                {item.badge && (
                                  <span className="px-2 py-0.5 rounded-full bg-[#E5A83B]/15 text-[#9a670e] font-mono text-[10px] font-bold shrink-0">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-slate-500 leading-snug mt-0.5 truncate">
                                {item.subtitle}
                              </p>
                            </div>
                            <ChevronRight
                              className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#0047AB] shrink-0 mt-1 transition-colors"
                              aria-hidden="true"
                            />
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right 4 Cols: Contextual #050C1B Obsidian Studio Panel */}
                <div className="col-span-4 relative rounded-2xl bg-[#050C1B] text-white p-6 border border-white/[0.1] overflow-hidden flex flex-col justify-between">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#0047AB]/35 blur-[65px]"
                  />
                  <div className="relative z-10 space-y-3">
                    <div className="inline-flex items-center gap-2">
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00C896] opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00C896]" />
                      </span>
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[#00C896]">
                        {mega.spotlight.eyebrow}
                      </span>
                    </div>

                    <div className="text-base font-extrabold text-white tracking-tight leading-snug">
                      {mega.spotlight.title}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {mega.spotlight.description}
                    </p>

                    {mega.spotlight.stats && (
                      <div className="grid grid-cols-2 gap-2.5 pt-2">
                        {mega.spotlight.stats.map((st) => (
                          <div
                            key={st.label}
                            className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08]"
                          >
                            <span className="text-[9px] font-mono uppercase text-slate-400 block">
                              {st.label}
                            </span>
                            <span className="text-xs font-mono font-bold text-[#E5A83B]">
                              {st.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="relative z-10 pt-4 space-y-2">
                    <Link
                      href={mega.spotlight.primaryCta.href}
                      onClick={() => setActiveCluster(null)}
                      className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-all"
                    >
                      <span>{mega.spotlight.primaryCta.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    {mega.spotlight.secondaryLink && (
                      <Link
                        href={mega.spotlight.secondaryLink.href}
                        onClick={() => setActiveCluster(null)}
                        className="block text-center text-[11px] font-semibold text-slate-300 hover:text-[#00C896] transition-colors pt-0.5"
                      >
                        {mega.spotlight.secondaryLink.label}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* ═══════════════════════════════════════════════════
          Mobile & Tablet Studio Drawer (< 1024px)
          ═══════════════════════════════════════════════════ */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden fixed inset-x-0 top-16 sm:top-[68px] bottom-0 bg-[#FAFBFD] border-t border-slate-200 z-40 flex flex-col justify-between overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-4">
              {/* Quick Access Priority Shortcuts */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <Link
                  href={pricingHref}
                  onClick={() => setIsOpen(false)}
                  className="p-3 rounded-2xl bg-white border border-slate-200 hover:border-[#0047AB] text-xs font-bold text-[#071124] flex flex-col justify-between"
                >
                  <span className="text-[10px] font-mono text-[#0047AB] uppercase">From KSh 15k</span>
                  <span className="mt-1">2026 Pricing →</span>
                </Link>
                <Link
                  href="/ngo"
                  onClick={() => setIsOpen(false)}
                  className="p-3 rounded-2xl bg-white border border-slate-200 hover:border-[#0047AB] text-xs font-bold text-[#071124] flex flex-col justify-between"
                >
                  <span className="text-[10px] font-mono text-emerald-700 uppercase">Grant Systems</span>
                  <span className="mt-1">NGOs &amp; M&amp;E →</span>
                </Link>
                <Link
                  href="/offers"
                  onClick={() => setIsOpen(false)}
                  className="p-3 rounded-2xl bg-white border border-slate-200 hover:border-[#0047AB] text-xs font-bold text-[#071124] flex flex-col justify-between"
                >
                  <span className="text-[10px] font-mono text-[#9a670e] uppercase">14-Day Launches</span>
                  <span className="mt-1">Fixed Sprints →</span>
                </Link>
                <Link
                  href="/free-technical-audit"
                  onClick={() => setIsOpen(false)}
                  className="p-3 rounded-2xl bg-white border border-slate-200 hover:border-[#0047AB] text-xs font-bold text-[#071124] flex flex-col justify-between"
                >
                  <span className="text-[10px] font-mono text-[#0047AB] uppercase">KES 0 Review</span>
                  <span className="mt-1">Free 48h Audit →</span>
                </Link>
              </div>

              {/* Clustered Mobile Accordions */}
              <div className="space-y-2.5">
                {clusters.map((cluster, idx) => {
                  const expanded = expandedMobileCluster === cluster.id;
                  return (
                    <div
                      key={cluster.id}
                      className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMobileCluster(expanded ? null : cluster.id)
                        }
                        aria-expanded={expanded}
                        className="w-full px-4 py-3.5 flex items-center justify-between text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] font-mono font-bold text-[#0047AB]">
                            0{idx + 1}
                          </span>
                          <span className="text-sm font-extrabold text-[#071124]">
                            {cluster.label}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 transition-transform ${
                            expanded ? 'rotate-180 text-[#0047AB]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {expanded && (
                        <div className="px-4 pb-4 pt-2 border-t border-slate-100 space-y-4">
                          {cluster.groups.map((grp) => (
                            <div key={grp.label} className="space-y-1.5">
                              <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                                {grp.label}
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                {grp.items.map((item) => (
                                  <Link
                                    key={`${item.href}-${item.title}`}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#FAFBFD] hover:bg-slate-100 transition-colors"
                                  >
                                    <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-[#0047AB] flex items-center justify-center shrink-0">
                                      <NavIcon name={item.iconKey} className="w-3.5 h-3.5" />
                                    </div>
                                    <div className="min-w-0">
                                      <div className="text-xs font-bold text-[#071124] truncate">
                                        {item.title}
                                      </div>
                                      <div className="text-[11px] text-slate-500 truncate">
                                        {item.subtitle}
                                      </div>
                                    </div>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                          <Link
                            href={cluster.viewAllHref}
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#0047AB] pt-1"
                          >
                            <span>{cluster.viewAllLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Pinned Obsidian Mobile Conversion Dock */}
            <div className="p-4 sm:px-6 bg-[#040914] text-white border-t border-white/[0.1] shrink-0">
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/book-a-call"
                  onClick={() => {
                    trackEvent('book_call_click', { location: 'navbar_mobile' });
                    setIsOpen(false);
                  }}
                  className="py-3 px-4 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] text-white font-semibold text-xs text-center"
                >
                  Book a Call
                </Link>
                <Link
                  href={quoteHref}
                  onClick={() => setIsOpen(false)}
                  className="py-3 px-4 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#040914] font-bold text-xs text-center inline-flex items-center justify-center gap-1.5"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
