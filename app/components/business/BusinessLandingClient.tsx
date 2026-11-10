'use client';

import React, { useState, useEffect, Fragment } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Award,
  Zap,
  ShieldCheck,
  Globe,
  Layers,
  Star,
  Mail,
  Send,
  Sparkles,
  ChevronRight,
  ChevronDown,
  Phone,
  MessageCircle,
  Search,
  Eye,
  Smartphone,
  Palette,
  BarChart3,
  Users,
  Settings,
  Lock,
  Monitor,
  Layout,
  PenTool,
  TrendingUp,
  Target,
  Headphones,
  Calendar,
  MapPin,
  CreditCard,
  FileText,
  Share2,
  Rocket,
  Heart,
  Building2,
  Briefcase,
  ShoppingCart,
  Camera,
  Wifi,
  Database,
  Code2,
  type LucideIcon,
} from 'lucide-react';
import Navigation from '../Navigation';
import GeoNavigation from '../geo/GeoNavigation';
import Footer from '../Footer';
import { submitContactInquiry, DEFAULT_CONTACT_ERROR } from '@/lib/contact-client';
import type {
  BusinessLanding,
  RegionalContent,
  BusinessRegion,
} from '../../data/businessLandings/types';
import { resolveTemplate } from '../../data/businessLandings/types';

// ─── Props ───────────────────────────────────────────────────
interface BusinessLandingClientProps {
  business: BusinessLanding;
  region?: 'us' | 'uk'; // undefined = Kenya (default)
}

// ─── Icon Map ────────────────────────────────────────────────
const iconMap: Record<string, React.ReactNode> = {
  Clock: <Clock className="w-6 h-6 text-[#0047AB]" />,
  Award: <Award className="w-6 h-6 text-[#E5A83B]" />,
  Zap: <Zap className="w-6 h-6 text-[#0047AB]" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
  Globe: <Globe className="w-6 h-6 text-[#0047AB]" />,
  CheckCircle2: <CheckCircle2 className="w-6 h-6 text-emerald-600" />,
  Search: <Search className="w-6 h-6 text-[#0047AB]" />,
  Eye: <Eye className="w-6 h-6 text-[#0047AB]" />,
  Smartphone: <Smartphone className="w-6 h-6 text-[#0047AB]" />,
  Palette: <Palette className="w-6 h-6 text-[#E5A83B]" />,
  BarChart3: <BarChart3 className="w-6 h-6 text-[#0047AB]" />,
  Users: <Users className="w-6 h-6 text-[#0047AB]" />,
  Settings: <Settings className="w-6 h-6 text-[#0047AB]" />,
  Lock: <Lock className="w-6 h-6 text-emerald-600" />,
  Monitor: <Monitor className="w-6 h-6 text-[#0047AB]" />,
  Layout: <Layout className="w-6 h-6 text-[#0047AB]" />,
  PenTool: <PenTool className="w-6 h-6 text-[#E5A83B]" />,
  TrendingUp: <TrendingUp className="w-6 h-6 text-emerald-600" />,
  Target: <Target className="w-6 h-6 text-[#0047AB]" />,
  Headphones: <Headphones className="w-6 h-6 text-[#0047AB]" />,
  Calendar: <Calendar className="w-6 h-6 text-[#0047AB]" />,
  MapPin: <MapPin className="w-6 h-6 text-[#E5A83B]" />,
  CreditCard: <CreditCard className="w-6 h-6 text-[#0047AB]" />,
  FileText: <FileText className="w-6 h-6 text-[#0047AB]" />,
  Share2: <Share2 className="w-6 h-6 text-[#0047AB]" />,
  Rocket: <Rocket className="w-6 h-6 text-[#E5A83B]" />,
  Heart: <Heart className="w-6 h-6 text-rose-500" />,
  Building2: <Building2 className="w-6 h-6 text-[#0047AB]" />,
  Briefcase: <Briefcase className="w-6 h-6 text-[#0047AB]" />,
  ShoppingCart: <ShoppingCart className="w-6 h-6 text-[#0047AB]" />,
  Camera: <Camera className="w-6 h-6 text-[#0047AB]" />,
  Wifi: <Wifi className="w-6 h-6 text-[#0047AB]" />,
  Database: <Database className="w-6 h-6 text-[#0047AB]" />,
  Code2: <Code2 className="w-6 h-6 text-[#0047AB]" />,
  Layers: <Layers className="w-6 h-6 text-[#0047AB]" />,
  Mail: <Mail className="w-6 h-6 text-[#0047AB]" />,
  Send: <Send className="w-6 h-6 text-[#0047AB]" />,
  Star: <Star className="w-6 h-6 text-[#E5A83B]" />,
  Phone: <Phone className="w-6 h-6 text-[#0047AB]" />,
};

// Dark variant for navy-bg sections
const darkIconMap: Record<string, React.ReactNode> = {
  Clock: <Clock className="w-6 h-6 text-[#E5A83B]" />,
  Award: <Award className="w-6 h-6 text-[#E5A83B]" />,
  Zap: <Zap className="w-6 h-6 text-[#E5A83B]" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
  Globe: <Globe className="w-6 h-6 text-blue-300" />,
  CheckCircle2: <CheckCircle2 className="w-6 h-6 text-emerald-400" />,
  Search: <Search className="w-6 h-6 text-blue-300" />,
  Eye: <Eye className="w-6 h-6 text-blue-300" />,
  Smartphone: <Smartphone className="w-6 h-6 text-blue-300" />,
  Palette: <Palette className="w-6 h-6 text-[#E5A83B]" />,
  BarChart3: <BarChart3 className="w-6 h-6 text-blue-300" />,
  Users: <Users className="w-6 h-6 text-blue-300" />,
  Settings: <Settings className="w-6 h-6 text-blue-300" />,
  Lock: <Lock className="w-6 h-6 text-emerald-400" />,
  Monitor: <Monitor className="w-6 h-6 text-blue-300" />,
  Layout: <Layout className="w-6 h-6 text-blue-300" />,
  PenTool: <PenTool className="w-6 h-6 text-[#E5A83B]" />,
  TrendingUp: <TrendingUp className="w-6 h-6 text-emerald-400" />,
  Target: <Target className="w-6 h-6 text-blue-300" />,
  Headphones: <Headphones className="w-6 h-6 text-blue-300" />,
  Calendar: <Calendar className="w-6 h-6 text-blue-300" />,
  MapPin: <MapPin className="w-6 h-6 text-[#E5A83B]" />,
  CreditCard: <CreditCard className="w-6 h-6 text-blue-300" />,
  FileText: <FileText className="w-6 h-6 text-blue-300" />,
  Share2: <Share2 className="w-6 h-6 text-blue-300" />,
  Rocket: <Rocket className="w-6 h-6 text-[#E5A83B]" />,
  Heart: <Heart className="w-6 h-6 text-rose-400" />,
  Building2: <Building2 className="w-6 h-6 text-blue-300" />,
  Briefcase: <Briefcase className="w-6 h-6 text-blue-300" />,
  ShoppingCart: <ShoppingCart className="w-6 h-6 text-blue-300" />,
  Camera: <Camera className="w-6 h-6 text-blue-300" />,
  Wifi: <Wifi className="w-6 h-6 text-blue-300" />,
  Database: <Database className="w-6 h-6 text-blue-300" />,
  Code2: <Code2 className="w-6 h-6 text-blue-300" />,
  Layers: <Layers className="w-6 h-6 text-blue-300" />,
  Mail: <Mail className="w-6 h-6 text-blue-300" />,
  Send: <Send className="w-6 h-6 text-blue-300" />,
  Star: <Star className="w-6 h-6 text-[#E5A83B]" />,
  Phone: <Phone className="w-6 h-6 text-blue-300" />,
};

// ─── FAQ Link Parser ─────────────────────────────────────────
/**
 * Parses markdown-style internal links in FAQ answers and renders
 * them as Next.js <Link> components with proper region prefixing.
 *
 * Input:  "Check our [web development](/services/web-mobile-development) page."
 * Output: React nodes with <Link> elements.
 */
function renderFAQAnswer(answer: string, regionPrefix: string): React.ReactNode {
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkPattern.exec(answer)) !== null) {
    // Push text before this match
    if (match.index > lastIndex) {
      parts.push(answer.slice(lastIndex, match.index));
    }

    const linkText = match[1];
    const href = match[2];

    // Prefix internal links (starting with /) with the region
    const resolvedHref = href.startsWith('/')
      ? `${regionPrefix}${href}`
      : href;

    parts.push(
      <Link
        key={match.index}
        href={resolvedHref}
        className="text-[#0047AB] hover:text-[#003080] font-semibold underline underline-offset-2 transition-colors"
      >
        {linkText}
      </Link>
    );

    lastIndex = match.index + match[0].length;
  }

  // Push remaining text
  if (lastIndex < answer.length) {
    parts.push(answer.slice(lastIndex));
  }

  return parts.length > 0 ? parts : answer;
}

// ─── Main Component ──────────────────────────────────────────
export default function BusinessLandingClient({ business, region }: BusinessLandingClientProps) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [heroImageError, setHeroImageError] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // ── Region resolution ────────────────────────────────────
  const regionKey: BusinessRegion = region === 'us' ? 'us' : region === 'uk' ? 'uk' : 'ke';
  const regional: RegionalContent = business.regional[regionKey];
  const regionPrefix = region ? `/${region}` : '';

  const resolvedH1 = resolveTemplate(business.h1Template, regional.primaryCity, regionKey);
  const resolvedTitle = resolveTemplate(business.titleTemplate, regional.primaryCity, regionKey);

  // ── Form submission ──────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setFormError('');
    const result = await submitContactInquiry({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      service: `${business.businessType} Website Design`,
      message: `[Website Design: ${business.businessType}] ${formData.message}`,
    });
    if (result.ok) {
      setFormStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } else {
      setFormError(result.error || DEFAULT_CONTACT_ERROR);
      setFormStatus('error');
    }
  };

  // ── FAQ toggle ───────────────────────────────────────────
  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#E5A83B]/20 selection:text-[#081836]">
      {/* ════════════════════════════════════════════════════════
          1. NAVIGATION
          ════════════════════════════════════════════════════════ */}
      {region ? (
        <GeoNavigation region={region} />
      ) : (
        <Navigation />
      )}

      {/* ════════════════════════════════════════════════════════
          2. BREADCRUMBS
          ════════════════════════════════════════════════════════ */}
      <div className="bg-[#081836] border-b border-white/10 pt-24 pb-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs text-slate-400 font-medium overflow-x-auto whitespace-nowrap">
            <Link href={regionPrefix || '/'} className="hover:text-[#E5A83B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href={`${regionPrefix}/website-design`} className="hover:text-[#E5A83B] transition-colors">
              Website Design
            </Link>
            <span>/</span>
            <span className="text-white font-semibold line-clamp-1">{business.businessType}</span>
          </nav>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════
          3. HERO SECTION (Background Image + Directional Blur & Contrast)
          ════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[580px] lg:min-h-[660px] flex items-center bg-[#081836] text-white overflow-hidden border-b border-slate-800">
        {/* Full-bleed Background Image with Progressive Blur & Contrast Gradients */}
        <div className="absolute inset-0 z-0">
          <Image
            src={`/images/business-landings/${business.slug}-hero.webp`}
            alt={business.ogImageAlt || `${business.businessType} Website Design`}
            fill
            className="object-cover object-center lg:object-right"
            priority
          />

          {/* Directional Progressive Blur: Heavy blur on the left for text, fading to crystal clear on the right */}
          <div
            className="absolute inset-0 backdrop-blur-md lg:backdrop-blur-xl"
            style={{
              maskImage:
                'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 35%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 35%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)',
            }}
          />

          {/* Contrast Gradient: Deep Rich Navy on left (100% opacity for perfect text readability), smoothly revealing image to the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#081836] via-[#081836]/95 via-45% to-[#081836]/40 lg:to-transparent" />

          {/* Subtle Top & Bottom Vignettes for border blending */}
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#081836]/90 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#081836] to-transparent pointer-events-none" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Heading, Subtitle & CTAs */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#E5A83B]/15 text-[#E5A83B] uppercase tracking-wider mb-6 border border-[#E5A83B]/30 backdrop-blur-sm shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#E5A83B]" />
                <span>{business.heroBadge || business.category}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight uppercase leading-[1.12] mb-6 drop-shadow-sm">
                {resolvedH1}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-8 max-w-2xl font-normal drop-shadow">
                {regional.heroSubheadline}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {regional.ctaType === 'whatsapp' ? (
                  <a
                    href={`https://wa.me/${regional.ctaValue.replace(/[^0-9]/g, '')}?text=Hi%20BitWorks,%20I'm%20interested%20in%20a%20website%20for%20my%20${encodeURIComponent(business.businessType)}%20business.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-8 py-4 rounded-lg bg-[#25D366] hover:bg-[#20ba59] text-white font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                ) : (
                  <a
                    href="#contact-form"
                    className="inline-flex items-center gap-2.5 px-8 py-4 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-[#E5A83B]/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{regional.ctaLabel || 'Get a Free Quote'}</span>
                  </a>
                )}

                <a
                  href="#solution"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-sm uppercase tracking-wider transition-colors border border-white/15 backdrop-blur-sm"
                >
                  <span>Explore Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Targeted Operating Cities Pill Bar */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                <span className="font-semibold text-white">Targeted service areas:</span>
                {regional.cities.map((city) => (
                  <span
                    key={city}
                    className="bg-white/10 text-slate-200 px-2.5 py-1 rounded-md border border-white/10 backdrop-blur-sm"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Floating Glassmorphic Stats Overlay (Complements sharp background image on the right) */}
            <div className="lg:col-span-5">
              <div className="bg-[#081836]/70 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl border border-white/15">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                  <span className="text-xs font-black uppercase tracking-wider text-[#E5A83B]">
                    Performance Blueprint
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3" /> Live Architecture
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {business.heroStats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#E5A83B]/40 transition-colors flex flex-col justify-center"
                    >
                      <div className="text-2xl sm:text-3xl font-black text-[#E5A83B] mb-1">
                        {stat.value}
                      </div>
                      <div className="text-xs text-slate-300 font-medium leading-snug">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          4. PAIN POINTS SECTION
          ════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight leading-tight mb-4">
              {business.painPointsTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {business.painPointsIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {business.painPoints.map((point, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all hover:border-[#0047AB]/30 flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                  {iconMap[point.iconName] || <Zap className="w-6 h-6 text-[#0047AB]" />}
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#081836] mb-2 leading-snug">
                    {point.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          5. OUR SOLUTION
          ════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight leading-tight mb-4">
              {business.solutionTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {business.solutionBody}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
            {business.solutionBullets.map((bullet, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 text-sm text-slate-700"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>{bullet}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          6. WEBSITE FEATURES (Navy background)
          ════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#081836] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white uppercase tracking-tight mb-4">
              {business.featuresTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              {business.featuresIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {business.features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="bg-white/[0.04] p-7 rounded-2xl border border-white/10 hover:border-[#E5A83B]/40 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-white/[0.06] flex items-center justify-center mb-5">
                  {darkIconMap[feature.iconName] || <Zap className="w-6 h-6 text-[#E5A83B]" />}
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-white mb-3 leading-snug">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          7. BENEFITS
          ════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight mb-4">
              {business.benefitsTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Why {business.businessType.toLowerCase()} choose BitWorks for their website design and digital presence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {business.benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="p-7 rounded-2xl border border-blue-100 bg-[#FAFBFD] hover:border-[#0047AB] transition-colors flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-sm sm:text-base font-black text-[#081836] uppercase tracking-wide mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          8. WHY YOUR BUSINESS NEEDS A PROFESSIONAL WEBSITE
          ════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight leading-tight mb-6">
            {business.whyDigitalPresenceTitle}
          </h2>
          <div className="prose prose-slate max-w-none">
            {business.whyDigitalPresenceBody.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          9. OUR PROCESS (4-Step Timeline)
          ════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight mb-4">
              {business.processTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {business.processIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {business.processSteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-[#0047AB]">{step.step}</span>
                    <span className="text-xs font-bold text-[#E5A83B] bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                      Step {idx + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#081836] mb-3">{step.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
                </div>

                {/* Connector arrow between steps (hidden on last) */}
                {idx < business.processSteps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                    <ChevronRight className="w-6 h-6 text-[#0047AB]" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          10. TESTIMONIALS
          ════════════════════════════════════════════════════════ */}
      {business.testimonials.length > 0 && (
        <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight mb-4">
                WHAT OUR CLIENTS SAY
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Real feedback from business owners who trust BitWorks with their online presence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {business.testimonials.map((test, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center space-x-1 mb-4">
                      {Array.from({ length: test.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-[#E5A83B] fill-current" />
                      ))}
                    </div>
                    <p className="text-slate-700 text-sm italic leading-relaxed mb-6">
                      &ldquo;{test.quote}&rdquo;
                    </p>
                  </div>

                  <div className="border-t border-slate-200 pt-4 flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-[#0047AB] text-white flex items-center justify-center font-bold text-sm">
                      {test.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#081836]">{test.name}</div>
                      <div className="text-xs text-slate-500">
                        {test.role}, {test.company}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════
          11. FAQs (Accordion)
          ════════════════════════════════════════════════════════ */}
      {business.faqs.length > 0 && (
        <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight mb-8 text-center">
              FREQUENTLY ASKED QUESTIONS
            </h2>

            <div className="space-y-3">
              {business.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full text-left p-6 flex items-center justify-between gap-4 hover:bg-slate-100 transition-colors"
                    >
                      <h3 className="font-bold text-[#081836] text-sm sm:text-base pr-2">
                        {faq.question}
                      </h3>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 -mt-1">
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {renderFAQAnswer(faq.answer, regionPrefix)}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════
          12. RELATED SERVICES (Navy background)
          ════════════════════════════════════════════════════════ */}
      {(business.relatedBusinessSlugs.length > 0 || business.relatedServices.length > 0) && (
        <section className="py-16 sm:py-24 bg-[#081836] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white uppercase tracking-tight mb-4">
                EXPLORE MORE SERVICES
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Browse related website design packages and digital services tailored for businesses like yours.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Related business landing pages */}
              {business.relatedBusinessSlugs.map((slug, idx) => (
                <Link
                  key={`biz-${idx}`}
                  href={`${regionPrefix}/website-design/${slug}`}
                  className="group bg-white/[0.04] p-6 rounded-2xl border border-white/10 hover:border-[#E5A83B]/40 transition-all hover:bg-white/[0.06]"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#E5A83B] mb-1 block">
                        Website Design
                      </span>
                      <h3 className="text-base font-bold text-white capitalize">
                        {slug.replace(/-/g, ' ')}
                      </h3>
                    </div>
                    <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-[#E5A83B] transition-colors group-hover:translate-x-1 transform" />
                  </div>
                </Link>
              ))}

              {/* Related service pages */}
              {business.relatedServices.map((service, idx) => (
                <Link
                  key={`svc-${idx}`}
                  href={`${regionPrefix}${service.href}`}
                  className="group bg-white/[0.04] p-6 rounded-2xl border border-white/10 hover:border-[#0047AB]/40 transition-all hover:bg-white/[0.06]"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-1 block">
                        Service
                      </span>
                      <h3 className="text-base font-bold text-white">
                        {service.title}
                      </h3>
                      {service.description && (
                        <p className="text-xs text-slate-400 mt-1">{service.description}</p>
                      )}
                    </div>
                    <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-300 transition-colors group-hover:translate-x-1 transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════
          13. CONTACT CTA (Gold gradient)
          ════════════════════════════════════════════════════════ */}
      <section id="contact-form" className="py-16 sm:py-24 bg-gradient-to-br from-[#E5A83B] via-[#d6982f] to-[#C48A25]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight mb-3">
              {business.ctaTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#081836]/80">
              {business.ctaDescription}
            </p>
          </div>

          {/* Quick CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            {regional.ctaType === 'whatsapp' && (
              <a
                href={`https://wa.me/${regional.ctaValue.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-lg bg-[#081836] hover:bg-[#0D2554] text-white font-extrabold text-sm uppercase tracking-wider shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{regional.ctaLabel}</span>
              </a>
            )}
            {regional.ctaType === 'phone' && (
              <a
                href={`tel:${regional.ctaValue}`}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-lg bg-[#081836] hover:bg-[#0D2554] text-white font-extrabold text-sm uppercase tracking-wider shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Phone className="w-5 h-5" />
                <span>{regional.ctaLabel}</span>
              </a>
            )}
            {regional.ctaType === 'email' && (
              <a
                href={`mailto:${regional.ctaValue}`}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-lg bg-[#081836] hover:bg-[#0D2554] text-white font-extrabold text-sm uppercase tracking-wider shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Mail className="w-5 h-5" />
                <span>{regional.ctaLabel}</span>
              </a>
            )}
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white/95 backdrop-blur-sm p-8 sm:p-12 rounded-3xl shadow-2xl space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Kamau"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-[#0047AB] focus:ring-1 focus:ring-[#0047AB]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="john@business.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-[#0047AB] focus:ring-1 focus:ring-[#0047AB]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Phone Number (Optional)
              </label>
              <input
                type="tel"
                placeholder={regionKey === 'ke' ? '+254 712 345 678' : regionKey === 'us' ? '+1 (555) 123-4567' : '+44 20 7946 0912'}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-[#0047AB] focus:ring-1 focus:ring-[#0047AB]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Tell Us About Your Project *
              </label>
              <textarea
                required
                rows={4}
                placeholder={`Describe your ${business.businessType.toLowerCase()} website needs — what features matter most to you?`}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-[#0047AB] focus:ring-1 focus:ring-[#0047AB]"
              />
            </div>

            {formStatus === 'success' && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold text-center">
                Thank you! We&apos;ve received your request. A team member will get back to you within 24 hours.
              </div>
            )}

            {formStatus === 'error' && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold text-center">
                {formError || DEFAULT_CONTACT_ERROR}
              </div>
            )}

            <button
              type="submit"
              disabled={formStatus === 'submitting'}
              className="w-full py-4 rounded-xl bg-[#081836] hover:bg-[#0D2554] text-white font-extrabold text-sm uppercase tracking-wider shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
            >
              {formStatus === 'submitting' ? 'Sending...' : business.ctaButtonText}
            </button>
          </form>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          14. FOOTER
          ════════════════════════════════════════════════════════ */}
      <Footer />
    </div>
  );
}
