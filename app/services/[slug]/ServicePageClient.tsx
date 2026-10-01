'use client';

import { motion } from 'framer-motion';
import {
  CheckCircle,
  CheckCircle2,
  ArrowRight,
  HelpCircle,
  Star,
  ChevronRight,
  Award,
  Building2,
  Rocket,
  Briefcase,
  Quote,
  ExternalLink,
  Clock,
  Shield,
  ShieldCheck,
  Zap,
  Layers,
  Sparkles,
  Lock,
  Cloud,
  Code2,
} from 'lucide-react';
import { useHydration } from '../../hooks/useHydration';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import type { Service } from '../../data/services';
import { COMPANY_STATS } from '../../../lib/company-stats';
import { projects } from '../../data/projects';
import { titleToIndustrySlugMap } from '@/app/data/industryDetails';
import { getTechHireHref } from '../../utils/techHireLinks';
import { formatPriceForPath } from '../../utils/currency';
import ServicePricingModal from '../../components/services/ServicePricingModal';

interface ServicePageClientProps {
  service: Service;
}

export default function ServicePageClient({ service }: ServicePageClientProps) {
  const isHydrated = useHydration();
  const pathname = usePathname();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeExpertise, setActiveExpertise] = useState(0);
  const [showSubNav, setShowSubNav] = useState(false);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
  const [selectedModalPlan, setSelectedModalPlan] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      // Show floating sub-navigation only when scrolled past the top hero/challenges section (650px)
      setShowSubNav(window.scrollY > 650);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Dynamic 4-stat cards derived from predefined service.heroStats or COMPANY_STATS
  const heroStatCards = [
    service.heroStats?.[0] || { value: COMPANY_STATS.projectsDelivered, label: COMPANY_STATS.projectsDeliveredLabel },
    service.heroStats?.[1] || { value: COMPANY_STATS.clientRating, label: 'average client satisfaction rating' },
    service.heroStats?.[2] || { value: `${COMPANY_STATS.yearsOfExperience} Years`, label: 'of custom software engineering expertise' },
    { value: COMPANY_STATS.uptimeSLA, label: 'platform reliability & guaranteed SLA' },
  ];

  return (
    <main>
      {/* ═══════════════════════════════════════
         1. Breadcrumb
         ═══════════════════════════════════════ */}
      {/* ═══════════════════════════════════════
         1. Breadcrumb (Digiscorp Reference Style - Clean on White)
         ═══════════════════════════════════════ */}
      <div className="bg-white pt-24 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs text-slate-400 font-medium" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-slate-700 transition-colors">
              BitWorks
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-slate-700 transition-colors">
              Services
            </Link>
            {service.breadcrumbParent && (
              <>
                <span>/</span>
                <Link
                  href={`/services/${service.breadcrumbParent}`}
                  className="hover:text-slate-700 transition-colors"
                >
                  {service.breadcrumbParent.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-slate-800 font-semibold">{service.title}</span>
          </nav>
        </div>
      </div>

      {/* ═══════════════════════════════════════
         2. Hero Section (Digiscorp Reference: White Background, Bold Uppercase Title, 2x2 Navy Cards with Wave Texture)
         ═══════════════════════════════════════ */}
      <section className="bg-white pb-14 lg:pb-18 pt-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Headline + Paragraph with Bold Highlights + Amber CTA (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-4xl sm:text-5xl lg:text-[54px] font-black text-[#0B1B3D] tracking-tight leading-[1.08] uppercase"
              >
                {service.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal"
              >
                We specialize in{' '}
                <strong className="font-bold text-[#0B1B3D]">
                  {service.title.toLowerCase()} services
                </strong>{' '}
                that are designed to create{' '}
                <strong className="font-bold text-[#0B1B3D]">
                  bespoke business solutions
                </strong>
                , transforming your unique challenges into innovative, efficient, and scalable software applications.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-wrap gap-4 pt-1"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center space-x-2 bg-[#E5A83B] hover:bg-[#D4972A] text-white font-bold px-8 py-3.5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 text-sm uppercase tracking-wider"
                >
                  <span>✉ CONTACT US</span>
                </Link>
                <a
                  href="#cases"
                  className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-6 py-3.5 rounded-lg transition-colors text-sm uppercase tracking-wider"
                >
                  <span>EXPLORE CASE STUDIES</span>
                </a>
              </motion.div>
            </div>

            {/* Right: 2x2 Dark Navy Cards with Wave Texture & Gold Stats (5 cols) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {heroStatCards.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 25 }}
                  animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.08 * index }}
                  className="relative bg-[#091836] border border-[#162D58] rounded-xl p-5 sm:p-6 text-white overflow-hidden group hover:border-[#E5A83B]/60 transition-all duration-300 shadow-md min-h-[140px] flex flex-col justify-between"
                >
                  {/* Subtle Concentric Wave Arcs in Top Right (Identical to Digiscorp) */}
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
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-300 leading-snug font-normal relative z-10">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         Client / Ecosystem Marquee Strip (Digiscorp Reference: White Background, Monochrome Logos)
         ═══════════════════════════════════════ */}
      <section className="bg-white py-8 border-y border-slate-100 relative overflow-hidden">
        {/* Left and right fade masks */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="overflow-hidden">
          <div className="animate-marquee flex gap-12 sm:gap-16 items-center">
            {[
              { name: 'SAFARICOM', sub: 'M-PESA DARAJA' },
              { name: 'PESAPAL', sub: 'PAYMENTS' },
              { name: 'FLUTTERWAVE', sub: 'PAN-AFRICA' },
              { name: 'PAYSTACK', sub: 'CHECKOUT' },
              { name: 'AWS CLOUD', sub: 'INFRASTRUCTURE' },
              { name: 'GOOGLE CLOUD', sub: 'AI & HOSTING' },
              { name: 'NEXT.JS', sub: 'FRAMEWORK' },
              { name: 'TWILIO', sub: 'SMS & OTP' },
              { name: 'POSTGRESQL', sub: 'ENCRYPTED DB' },
              { name: 'HUBSPOT', sub: 'GROWTH CRM' },
              // Duplicated for continuous loop
              { name: 'SAFARICOM', sub: 'M-PESA DARAJA' },
              { name: 'PESAPAL', sub: 'PAYMENTS' },
              { name: 'FLUTTERWAVE', sub: 'PAN-AFRICA' },
              { name: 'PAYSTACK', sub: 'CHECKOUT' },
              { name: 'AWS CLOUD', sub: 'INFRASTRUCTURE' },
              { name: 'GOOGLE CLOUD', sub: 'AI & HOSTING' },
              { name: 'NEXT.JS', sub: 'FRAMEWORK' },
              { name: 'TWILIO', sub: 'SMS & OTP' },
              { name: 'POSTGRESQL', sub: 'ENCRYPTED DB' },
              { name: 'HUBSPOT', sub: 'GROWTH CRM' },
            ].map((logo, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-2 text-slate-400 hover:text-slate-800 transition-colors shrink-0 cursor-default"
              >
                <span className="text-base sm:text-lg font-black tracking-wider uppercase">
                  {logo.name}
                </span>
                <span className="text-[9px] uppercase tracking-widest font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                  {logo.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         OUR AWARDS & WHOM WE SERVE (Digiscorp Reference: Continuous Dark Navy Flow)
         ═══════════════════════════════════════ */}
      <section className="bg-[#081836] py-14 lg:py-20 text-white relative overflow-hidden">
        {/* Background ambient lighting */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#0047AB]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16 lg:space-y-20">
          {/* 1. OUR AWARDS Container Box */}
          <div className="bg-[#0B1E43]/70 border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl text-center backdrop-blur-sm">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-wider uppercase mb-4">
              OUR AWARDS
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
              Recognized for our dedication to delivering{' '}
              <strong className="text-white font-bold">
                {service.title.toLowerCase()} services
              </strong>
              , BitWorks is a trusted leader in providing{' '}
              <strong className="text-white font-bold">bespoke software solutions</strong> to businesses worldwide.
            </p>

            {/* 8 Authentic Badge Seals Displayed in a Row (Matching Digiscorp Reference) */}
            <div className="flex items-center justify-center flex-wrap gap-5 sm:gap-8 lg:gap-10 pt-2">
              {[
                // 1. Red ribbon round medal
                {
                  name: 'Top B2B Leader',
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <path d="M22 46L16 76L32 68L28 46" fill="#C53030" />
                      <path d="M42 46L48 76L32 68L36 46" fill="#9B2C2C" />
                      <circle cx="32" cy="32" r="26" fill="#1A202C" stroke="#D69E2E" strokeWidth="3" />
                      <circle cx="32" cy="32" r="21" stroke="#D69E2E" strokeWidth="1" strokeDasharray="3 2" />
                      <path d="M32 18L35 25H42L36 29L38 36L32 32L26 36L28 29L22 25H29L32 18Z" fill="#D69E2E" />
                      <text x="32" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="bold">TOP B2B</text>
                    </svg>
                  ),
                },
                // 2. Blue & Gold Rosette (Clutch KE 5.0)
                {
                  name: 'Clutch KE 5.0',
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <path d="M20 46L14 76L32 68L26 46" fill="#2B6CB0" />
                      <path d="M44 46L50 76L32 68L38 46" fill="#1A365D" />
                      <circle cx="32" cy="32" r="26" fill="#0F294D" stroke="#ECC94B" strokeWidth="2.5" />
                      <circle cx="32" cy="32" r="20" fill="#1A365D" stroke="#ECC94B" strokeWidth="1" />
                      <text x="32" y="27" textAnchor="middle" fill="#ECC94B" fontSize="9">★★★★★</text>
                      <text x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="black">CLUTCH</text>
                      <text x="32" y="45" textAnchor="middle" fill="#ECC94B" fontSize="6" fontWeight="bold">5.0 RATED</text>
                    </svg>
                  ),
                },
                // 3. GoodFirms Certified Round Seal
                {
                  name: 'GoodFirms Certified',
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <circle cx="32" cy="32" r="26" fill="#FFFFFF" stroke="#D69E2E" strokeWidth="3" />
                      <circle cx="32" cy="32" r="22" stroke="#2B6CB0" strokeWidth="1.5" strokeDasharray="2 2" />
                      <circle cx="32" cy="32" r="17" fill="#F7FAFC" />
                      <text x="32" y="26" textAnchor="middle" fill="#2B6CB0" fontSize="6" fontWeight="bold">GOODFIRMS</text>
                      <path d="M26 33L30 37L38 29" stroke="#38A169" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      <text x="32" y="44" textAnchor="middle" fill="#2D3748" fontSize="5.5" fontWeight="bold">TOP FIRM</text>
                    </svg>
                  ),
                },
                // 4. Emerald Green Shield (Clutch 100)
                {
                  name: 'Clutch Top 100',
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <path d="M32 8L54 18V40C54 54 44 67 32 72C20 67 10 54 10 40V18L32 8Z" fill="#1C4532" stroke="#48BB78" strokeWidth="2.5" />
                      <path d="M32 14L48 22V39C48 50 40 61 32 65C24 61 16 50 16 39V22L32 14Z" stroke="#ECC94B" strokeWidth="1" strokeDasharray="2 2" />
                      <text x="32" y="32" textAnchor="middle" fill="#ECC94B" fontSize="6.5" fontWeight="bold">CLUTCH</text>
                      <text x="32" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="black">100</text>
                      <text x="32" y="54" textAnchor="middle" fill="#68D391" fontSize="5.5" fontWeight="bold">GLOBAL</text>
                    </svg>
                  ),
                },
                // 5. Silver Octagon Crest (Top Software Dev)
                {
                  name: 'Top Developer',
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <polygon points="20,8 44,8 56,20 56,44 44,56 20,56 8,44 8,20" fill="#1A202C" stroke="#A0AEC0" strokeWidth="2.5" />
                      <polygon points="22,12 42,12 52,22 52,42 42,52 22,52 12,42 12,22" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 2" />
                      <text x="32" y="27" textAnchor="middle" fill="#E2E8F0" fontSize="6" fontWeight="bold">DEVELOPER</text>
                      <text x="32" y="36" textAnchor="middle" fill="#ECC94B" fontSize="8">★★★★★</text>
                      <text x="32" y="46" textAnchor="middle" fill="#63B3ED" fontSize="6" fontWeight="bold">VERIFIED</text>
                    </svg>
                  ),
                },
                // 6. Gold & Royal Blue Rosette Medal (Daraja Gold Partner)
                {
                  name: 'Daraja Gold Partner',
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <path d="M22 46L16 76L32 68L28 46" fill="#ECC94B" />
                      <path d="M42 46L48 76L32 68L36 46" fill="#D69E2E" />
                      <circle cx="32" cy="32" r="26" fill="#2B6CB0" stroke="#ECC94B" strokeWidth="3" />
                      <circle cx="32" cy="32" r="20" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 2" />
                      <path d="M25 22H39V28C39 31.9 35.9 35 32 35C28.1 35 25 31.9 25 28V22Z" fill="#ECC94B" />
                      <path d="M30 35H34V39H30V35Z" fill="#ECC94B" />
                      <path d="M27 39H37V41H27V39Z" fill="#ECC94B" />
                      <text x="32" y="47" textAnchor="middle" fill="#FFFFFF" fontSize="5" fontWeight="bold">M-PESA API</text>
                    </svg>
                  ),
                },
                // 7. Blue Chevron Banner (Cloud Architecture)
                {
                  name: 'Cloud Architecture',
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <path d="M10 10H54V54L32 72L10 54V10Z" fill="#1A365D" stroke="#3182CE" strokeWidth="2.5" />
                      <path d="M16 16H48V50L32 63L16 50V16Z" stroke="#63B3ED" strokeWidth="1" strokeDasharray="2 2" />
                      <text x="32" y="28" textAnchor="middle" fill="#63B3ED" fontSize="6.5" fontWeight="bold">AWS & GCP</text>
                      <text x="32" y="38" textAnchor="middle" fill="#ECC94B" fontSize="7" fontWeight="black">DEVOPS</text>
                      <text x="32" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="6">CERTIFIED</text>
                    </svg>
                  ),
                },
                // 8. Dark Octagon Crest (100% IP & Code Ownership)
                {
                  name: '100% Ownership',
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <polygon points="20,8 44,8 56,20 56,44 44,56 20,56 8,44 8,20" fill="#1A202C" stroke="#ECC94B" strokeWidth="2.5" />
                      <circle cx="32" cy="32" r="16" stroke="#ECC94B" strokeWidth="1" />
                      <text x="32" y="27" textAnchor="middle" fill="#ECC94B" fontSize="6" fontWeight="bold">CLIENT</text>
                      <text x="32" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="black">100%</text>
                      <text x="32" y="45" textAnchor="middle" fill="#ECC94B" fontSize="5.5" fontWeight="bold">OWNERSHIP</text>
                    </svg>
                  ),
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center group cursor-pointer transition-transform duration-300 hover:scale-110"
                >
                  <div className="drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)]">
                    {item.badge}
                  </div>
                  <span className="text-[10px] text-slate-300 font-semibold mt-1 opacity-80 group-hover:opacity-100 group-hover:text-[#E5A83B] transition-colors text-center max-w-[80px] leading-tight">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 2. WHOM WE SERVE (Exact Digiscorp Reference Layout & Typography) */}
          <div className="pt-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-wider uppercase mb-10 text-left">
              WHOM WE SERVE
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {/* Card 1: SMES */}
              <div className="bg-[#0B1E43]/90 border border-[#182C54] hover:border-[#E5A83B]/50 rounded-xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#142C59] border border-blue-400/20 flex items-center justify-center text-blue-300 mb-6">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-white tracking-wider uppercase mb-3">
                    SMALL TO MEDIUM-SIZED ENTERPRISES (SMES)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    We deliver <strong className="text-white font-bold">{service.title.toLowerCase()} services</strong> specifically designed for SMEs, helping optimize processes, integrate new technologies, and support business growth with our <strong className="text-white font-bold">bespoke software solutions</strong>.
                  </p>
                </div>
              </div>

              {/* Card 2: ENTERPRISES */}
              <div className="bg-[#0B1E43]/90 border border-[#182C54] hover:border-[#E5A83B]/50 rounded-xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#142C59] border border-blue-400/20 flex items-center justify-center text-blue-300 mb-6">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-white tracking-wider uppercase mb-3">
                    ENTERPRISES
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    With extensive experience, we provide <strong className="text-white font-bold">custom application development services</strong> for large enterprises, streamlining operations, manual tasks and enhance accuracy across business processes.
                  </p>
                </div>
              </div>

              {/* Card 3: STARTUPS */}
              <div className="bg-[#0B1E43]/90 border border-[#182C54] hover:border-[#E5A83B]/50 rounded-xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#142C59] border border-blue-400/20 flex items-center justify-center text-blue-300 mb-6">
                    <Rocket className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-white tracking-wider uppercase mb-3">
                    STARTUPS
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    We specialize in offering comprehensive <strong className="text-white font-bold">custom software engineering services</strong> and consulting, helping startups establish efficient processes and scale their businesses effectively.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         ADDRESSING CORE BUSINESS CHALLENGES (Digiscorp Reference: Pure White Section, 2x3 Grid with Bold Keywords)
         ═══════════════════════════════════════ */}
      <section id="business-challenges" className="bg-white py-16 sm:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0B1B3D] uppercase tracking-tight mb-12 text-left">
            ADDRESSING CORE BUSINESS CHALLENGES
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {/* 1. Integration Challenges */}
            <div>
              <h3 className="text-sm sm:text-base font-black text-[#0B1B3D] uppercase tracking-wide mb-3">
                INTEGRATION CHALLENGES
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Resolve inefficiencies and eliminate data silos with our <strong className="text-[#0B1B3D] font-bold">{service.title.toLowerCase()} services</strong>. We offer <strong className="text-[#0B1B3D] font-bold">tailored integration solutions</strong> for seamless data management and workflow optimization.
              </p>
            </div>

            {/* 2. Inefficient Processes */}
            <div>
              <h3 className="text-sm sm:text-base font-black text-[#0B1B3D] uppercase tracking-wide mb-3">
                INEFFICIENT PROCESSES
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Improve operational efficiency through our <strong className="text-[#0B1B3D] font-bold">custom application development services</strong> that automate manual tasks and enhance accuracy across business processes.
              </p>
            </div>

            {/* 3. Unique Business Needs */}
            <div>
              <h3 className="text-sm sm:text-base font-black text-[#0B1B3D] uppercase tracking-wide mb-3">
                UNIQUE BUSINESS NEEDS
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Gain a competitive edge with <strong className="text-[#0B1B3D] font-bold">bespoke software development services</strong> crafted specifically for your unique business requirements and challenges.
              </p>
            </div>

            {/* 4. Data Management and Analytics */}
            <div>
              <h3 className="text-sm sm:text-base font-black text-[#0B1B3D] uppercase tracking-wide mb-3">
                DATA MANAGEMENT AND ANALYTICS
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Utilize our <strong className="text-[#0B1B3D] font-bold">custom software engineering services</strong> to streamline data organization, management, and analytics, enabling strategic decision-making with data-driven insights.
              </p>
            </div>

            {/* 5. Legacy System Modernization */}
            <div>
              <h3 className="text-sm sm:text-base font-black text-[#0B1B3D] uppercase tracking-wide mb-3">
                LEGACY SYSTEM MODERNIZATION
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Modernize legacy systems using our <strong className="text-[#0B1B3D] font-bold">custom software solutions</strong>, maintaining core functionalities while improving flexibility, scalability, and performance.
              </p>
            </div>

            {/* 6. Lack of Expertise */}
            <div>
              <h3 className="text-sm sm:text-base font-black text-[#0B1B3D] uppercase tracking-wide mb-3">
                LACK OF EXPERTISE
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Close technical gaps and achieve high-quality product design and development with our <strong className="text-[#0B1B3D] font-bold">custom programming services</strong>, tailored to meet market standards and customer expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         Floating In-Page Navigation (Hidden at top, slides down smoothly when scrolled)
         ═══════════════════════════════════════ */}
      <div
        className={`fixed top-16 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-md transition-all duration-300 ease-in-out ${
          showSubNav
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-8 overflow-x-auto scrollbar-hide py-3 text-sm">
            {['Why Choose Us', 'Our Expertise', 'Our Process', 'Industries', 'Testimonials', 'Cases', 'FAQ'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-gray-600 hover:text-[#0047AB] whitespace-nowrap font-semibold transition-colors"
              >
                {item}
              </a>
            ))}
            <a
              href="/contact"
              className="ml-auto text-[#0047AB] font-bold whitespace-nowrap flex items-center space-x-1.5 hover:text-[#003A8A] transition-colors"
            >
              <span>Get Free Quote</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
         7. Why Choose Us
         ═══════════════════════════════════════ */}
      <section id="why-choose-us" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-12"
          >
            WHY CHOOSE US
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Star className="w-6 h-6 text-[#FFD700]" />,
                stat: COMPANY_STATS.businessesServed,
                title: `Clients Trust Our ${service.title} Services`,
                description: `Our reputation for excellence has made us a trusted partner for ${service.title.toLowerCase()} across East Africa, as confirmed by client testimonials.`,
              },
              {
                icon: <Award className="w-6 h-6 text-[#0047AB]" />,
                stat: 'Top 5%',
                title: 'Specialist Team',
                description: `Our rigorous selection process means you work with top-tier professionals who bring deep expertise in ${service.title.toLowerCase()}.`,
              },
              {
                icon: <CheckCircle className="w-6 h-6 text-[#00C896]" />,
                stat: '6+',
                title: 'Industries Served',
                description: `We bring cross-industry experience to every project — from healthcare to fintech — giving you battle-tested solutions.`,
              },
              {
                icon: <Star className="w-6 h-6 text-[#FFD700]" />,
                stat: '98%',
                title: 'Client Satisfaction Rate',
                description: `Our clients consistently rate our work highly, with most returning for additional projects and referring us to their network.`,
              },
              {
                icon: <Award className="w-6 h-6 text-[#0047AB]" />,
                stat: 'East Africa & Beyond',
                title: 'Regional Coverage',
                description: `We serve clients across Kenya, Uganda, and the broader East African region, with the ability to work remotely with clients globally.`,
              },
              {
                icon: <CheckCircle className="w-6 h-6 text-[#00C896]" />,
                stat: 'In-House R&D',
                title: 'Continuous Innovation',
                description: `Our team stays on the cutting edge, regularly researching and adopting new technologies to deliver modern solutions.`,
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.06 * idx }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center space-x-3 mb-3">
                  {item.icon}
                  <span className="text-xl font-bold text-[#0047AB]">{item.stat}</span>
                </div>
                <h3 className="text-base font-bold text-[#1C1C1C] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Mini Review Cards (Clutch 5.0 Verified) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {[
              {
                source: 'Clutch 5.0 ★★★★★',
                quote: 'BitWorks engineered our platform with outstanding speed and exceptional code quality.',
                author: 'David Mwangi 🇰🇪',
                role: 'CTO, AgriFlow Kenya',
              },
              {
                source: 'Clutch 5.0 ★★★★★',
                quote: 'The direct M-Pesa integration and automated reconciliations saved us hundreds of manual hours.',
                author: 'Sarah Nalubega 🇺🇬',
                role: 'Operations Director, Kampala FinTech',
              },
              {
                source: 'Clutch 5.0 ★★★★★',
                quote: 'They are true specialists. Responsive, proactive, and committed to project milestones.',
                author: 'Colin B. 🇬🇧',
                role: 'Founder, Apex Logistics UK',
              },
              {
                source: 'Clutch 5.0 ★★★★★',
                quote: 'BitWorks has been our trusted engineering partner through 3 consecutive product releases.',
                author: 'Elena R. 🇺🇸',
                role: 'Product Lead, Global Health Tech',
              },
            ].map((review, idx) => (
              <div key={idx} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between hover:border-[#0047AB]/30 transition-colors">
                <div>
                  <div className="text-xs font-bold text-[#FF9900] mb-2">{review.source}</div>
                  <p className="text-xs text-gray-600 italic leading-relaxed mb-4">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="border-t border-gray-100 pt-2">
                  <div className="text-xs font-bold text-[#1C1C1C]">{review.author}</div>
                  <div className="text-[11px] text-gray-500">{review.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         8. Our Expertise — Tabbed Interface
         ═══════════════════════════════════════ */}
      <section id="our-expertise" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-10"
          >
            OUR EXPERTISE IN {service.title.toUpperCase()}
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-gray-200 rounded-xl overflow-hidden">
            {/* Left: Tab Labels */}
            <div className="lg:col-span-4 bg-gray-50 border-b lg:border-b-0 lg:border-r border-gray-200">
              {service.expertise.map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveExpertise(idx)}
                  className={`w-full text-left px-6 py-4 border-b border-gray-200 last:border-b-0 transition-colors font-medium text-sm ${activeExpertise === idx
                    ? 'bg-white text-[#0047AB] border-l-4 border-l-[#0047AB]'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-[#1C1C1C] border-l-4 border-l-transparent'
                    }`}
                >
                  {tab.title}
                </button>
              ))}
            </div>

            {/* Right: Tab Content */}
            <div className="lg:col-span-8 p-6 lg:p-8">
              {service.expertise[activeExpertise] && (
                <div>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {service.expertise[activeExpertise].description}
                  </p>
                  <ul className="space-y-3">
                    {service.expertise[activeExpertise].bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <div className="w-1.5 h-1.5 bg-[#0047AB] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-600 text-sm">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link
                      href="/contact"
                      className="inline-flex items-center space-x-2 bg-[#0047AB] text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-[#003A8A] transition-colors"
                    >
                      <span>Discuss Your Project</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         9. Our Process — 6 Steps Timeline
         ═══════════════════════════════════════ */}
      <section id="our-process" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-4"
          >
            BUILD YOUR {service.title.toUpperCase()} PROJECT IN {service.process.length} STEPS
          </motion.h2>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          {service.process.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 * index }}
              viewport={{ once: true }}
              className={`grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 py-8 ${index !== service.process.length - 1 ? 'border-b border-gray-200' : ''
                }`}
            >
              {/* Left: Step Name */}
              <div className="md:col-span-4 flex items-start space-x-4">
                <div className="w-10 h-10 bg-[#0047AB] rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-[#1C1C1C] pt-1.5">{step.title}</h3>
              </div>

              {/* Right: Description + Details */}
              <div className="md:col-span-8">
                <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                  {step.description}
                </p>
                {step.details && step.details.length > 0 && (
                  <ul className="space-y-2">
                    {step.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-start space-x-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-[#00C896] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-500">{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════
         10. CTA Banner with Stats
         ═══════════════════════════════════════ */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1C1C1C] leading-tight max-w-lg">
              READY TO START YOUR {service.title.toUpperCase()} PROJECT?
            </h2>

            <div className="flex items-center space-x-8 lg:space-x-12">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#0047AB]">{COMPANY_STATS.businessesServed}</div>
                <div className="text-xs text-gray-500 mt-1">businesses<br />transformed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#0047AB]">{COMPANY_STATS.projectsDelivered}</div>
                <div className="text-xs text-gray-500 mt-1">projects<br />delivered</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#0047AB]">{COMPANY_STATS.yearsOfExperience}</div>
                <div className="text-xs text-gray-500 mt-1">years<br />experience</div>
              </div>

              <Link
                href="/contact"
                className="bg-[#FFD700] hover:bg-[#E6C200] text-[#1C1C1C] px-6 py-3 rounded-lg font-bold text-sm transition-colors flex items-center space-x-2 whitespace-nowrap shadow-lg"
              >
                <span>Book a Call</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         11. Industries We Serve
         ═══════════════════════════════════════ */}
      <section id="industries" className="py-16 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-bold text-white"
            >
              INDUSTRIES WE SERVE
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.industries.map((industry, idx) => {
              const slug = titleToIndustrySlugMap[industry.title.toLowerCase().trim()] || 'fintech-payments';
              const href = `/industries/${slug}`;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.06 * idx }}
                  viewport={{ once: true }}
                  className="h-full"
                >
                  <Link
                    href={href}
                    className="block h-full bg-white/5 border border-white/10 rounded-xl p-6 hover:border-[#FFD700] hover:bg-white/[0.08] transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="text-[#FFD700] group-hover:scale-110 transition-transform">{industry.icon}</div>
                        <h3 className="text-lg font-bold text-white uppercase tracking-wide group-hover:text-[#FFD700] transition-colors">
                          {industry.title}
                        </h3>
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed mb-4">
                        {industry.description}
                      </p>
                    </div>
                    <div className="text-xs font-semibold text-[#FFD700] flex items-center gap-1.5 pt-3 border-t border-white/10 group-hover:underline">
                      <span>Explore {industry.title} Blueprint</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         12. Testimonials
         ═══════════════════════════════════════ */}
      <section id="testimonials" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-4"
          >
            TESTIMONIALS
          </motion.h2>
          <p className="text-gray-600 mb-10 max-w-2xl">
            Hear from businesses that have worked with us on {service.title.toLowerCase()} projects.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {service.testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 * idx }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-xl p-6 border border-gray-100"
              >
                {/* Stars */}
                <div className="flex items-center space-x-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#FFD700] fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <div className="relative mb-6">
                  <Quote className="w-8 h-8 text-gray-200 absolute -top-1 -left-1" />
                  <p className="text-gray-700 leading-relaxed text-sm pl-6 italic">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </div>

                {/* Author */}
                <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
                  <div className="w-10 h-10 bg-[#0047AB] rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold text-[#1C1C1C] text-sm">{testimonial.name}</div>
                    <div className="text-xs text-gray-500">{testimonial.role}, {testimonial.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         13. Technologies We Use
         ═══════════════════════════════════════ */}
      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-bold text-[#1C1C1C] mb-6">TECH STACK</h2>
          <div className="flex flex-wrap gap-3">
            {service.technologies.map((tech, index) => {
              const hireHref = getTechHireHref(tech);
              if (hireHref) {
                return (
                  <Link
                    key={index}
                    href={hireHref}
                    title={`Hire Dedicated ${tech} Developers`}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:border-[#0047AB] hover:text-[#0047AB] hover:shadow-sm transition-all"
                  >
                    {tech} →
                  </Link>
                );
              }
              return (
                <span
                  key={index}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:border-[#0047AB] hover:text-[#0047AB] transition-colors"
                >
                  {tech}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         14. Cases / Featured Case Studies
         ═══════════════════════════════════════ */}
      <section id="cases" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-3">
              CASES & SUCCESS STORIES
            </h2>
            <p className="text-gray-600 max-w-2xl">
              Discover how our {service.title.toLowerCase()} services have transformed ambitious ideas into reliable, high-performing digital products across East Africa.
            </p>
          </motion.div>

          {/* Hero Featured Case Study */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200 mb-8 hover:shadow-lg transition-shadow"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-96 w-full bg-gray-100">
                <Image
                  src="/images/marketing-ui-spotlight.png"
                  alt="HaoSwipe Elite Real Estate"
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="lg:col-span-5 p-6 sm:p-8">
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-[#0047AB]/10 text-[#0047AB] px-2.5 py-1 rounded">
                    PropTech • Kenya
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-[#00C896]/10 text-[#00C896] px-2.5 py-1 rounded">
                    M-Pesa STK Push
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1C1C1C] mb-3">
                  HaoSwipe: Elite Real Estate Discovery & Instant Payments
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  A high-performance mobile application engineered to solve luxury property hunting in Kenya. Replaces static listings with 60FPS bespoke motion tours, direct verified agent chat, and instant M-Pesa deposit verification.
                </p>
                <div className="flex items-center space-x-4">
                  <Link
                    href="/portfolio/haoswipe-real-estate"
                    className="inline-flex items-center space-x-2 text-[#0047AB] font-bold text-sm hover:text-[#003A8A] group"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 4 Case Studies Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              {
                id: 'pentao-sacco',
                title: 'Penta-O SACCO Financial Core',
                category: 'FinTech & Banking',
                country: 'Kenya',
                image: '/images/dashboard.png',
                desc: 'Automated contributions, loan underwriting, and instant Safaricom M-Pesa disbursement.',
              },
              {
                id: 'quickcart-ecommerce',
                title: 'QuickCart Multi-Vendor Store',
                category: 'E-Commerce & Retail',
                country: 'East Africa',
                image: '/images/marketing-showcase.png',
                desc: 'High-speed headless commerce with localized currency and multi-gateway checkout.',
              },
              {
                id: 'agritech-analytics',
                title: 'AgriTech Yield & Weather Analytics',
                category: 'Data & AI Dashboard',
                country: 'Kenya',
                image: '/images/savingsdetails.png',
                desc: 'Predictive farm data modeling, field telemetry aggregation, and farmer advisory.',
              },
              {
                id: 'influencer-campaign-manager',
                title: 'Influencer Campaign Automation',
                category: 'Marketing Systems',
                country: 'Regional',
                image: '/images/haoswipe2.png',
                desc: 'Creator discovery, milestone contract tracking, and automated payout disbursement.',
              },
            ].map((caseItem, idx) => (
              <motion.div
                key={caseItem.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 * idx }}
                viewport={{ once: true }}
                className="group bg-gray-50 rounded-xl overflow-hidden border border-gray-200 hover:border-[#0047AB]/30 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 w-full bg-gray-200 overflow-hidden">
                    <Image
                      src={caseItem.image}
                      alt={caseItem.title}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-[11px] font-bold text-[#0047AB] uppercase tracking-wide mb-1.5">
                      {caseItem.category} • {caseItem.country}
                    </div>
                    <h4 className="font-bold text-base text-[#1C1C1C] mb-2 group-hover:text-[#0047AB] transition-colors leading-snug">
                      {caseItem.title}
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed mb-4">
                      {caseItem.desc}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-0">
                  <Link
                    href={`/portfolio/${caseItem.id}`}
                    className="inline-flex items-center text-xs font-bold text-[#0047AB] group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>View More</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* All Cases CTA Button */}
          <div className="text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center space-x-2 bg-[#FFD700] hover:bg-[#E6C200] text-[#1C1C1C] px-8 py-3 rounded-lg font-bold text-sm shadow-md transition-colors"
            >
              <span>ALL CASES</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         15. Pricing
         ═══════════════════════════════════════ */}
      <section id="pricing" className="py-20 bg-gradient-to-b from-white to-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200/60 rounded-full px-4 py-1.5 mb-4 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#0047AB] animate-pulse"></span>
              <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider">
                Transparent Investment • Milestone Delivery
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1C1C1C] mb-4">
              Flexible, High-ROI Investment Tiers
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-base">
              Transparent scoping and milestone-based deliverables with full intellectual property ownership and zero hidden fees.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
            {Object.entries(service.pricing).map(([key, plan], index) => {
              const isPopular = 'popular' in plan && plan.popular;
              const displayPrice = formatPriceForPath(plan.price, pathname);

              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 ${
                    isPopular
                      ? 'bg-[#0047AB] text-white ring-2 ring-[#0047AB] shadow-2xl md:-translate-y-2'
                      : 'bg-white border border-gray-200/90 shadow-md hover:shadow-xl hover:border-gray-300'
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FFD700] text-[#1C1C1C] px-4 py-1 rounded-full text-xs font-black tracking-wide shadow-md uppercase">
                      Most Popular
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className={`text-xl font-bold ${isPopular ? 'text-white' : 'text-[#1C1C1C]'}`}>
                        {plan.name}
                      </h3>
                    </div>

                    <div className="mb-6">
                      <div className={`text-3xl lg:text-4xl font-black tracking-tight ${isPopular ? 'text-[#FFD700]' : 'text-[#0047AB]'}`}>
                        {displayPrice}
                      </div>
                      <p className={`text-xs mt-1.5 ${isPopular ? 'text-white/80' : 'text-gray-500'}`}>
                        {plan.price.toLowerCase().includes('/mo')
                          ? 'Monthly retainership • Cancel anytime'
                          : plan.price.toLowerCase().includes('custom')
                          ? 'Tailored enterprise scope & dedicated squad'
                          : 'Milestone-based (50% kickoff / 50% upon sign-off)'}
                      </p>
                    </div>

                    <div className={`h-px w-full mb-6 ${isPopular ? 'bg-white/15' : 'bg-gray-100'}`} />

                    <ul className="space-y-3.5 mb-8">
                      {plan.features.map((feature: string, featureIndex: number) => (
                        <li key={featureIndex} className="flex items-start space-x-2.5">
                          <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isPopular ? 'text-[#FFD700]' : 'text-[#00C896]'}`} />
                          <span className={`text-sm leading-snug ${isPopular ? 'text-white/90 font-medium' : 'text-gray-700'}`}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/contact?service=${service.id}&plan=${encodeURIComponent(plan.name)}`}
                      className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm text-center flex items-center justify-center space-x-2 transition-all duration-200 shadow-sm ${
                        isPopular
                          ? 'bg-[#FFD700] text-[#1C1C1C] hover:bg-[#E6C200] hover:shadow-lg'
                          : 'bg-[#1C1C1C] text-white hover:bg-[#0047AB]'
                      }`}
                    >
                      <span>Get Started with {plan.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Local Market Trust & Payment Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-14 max-w-5xl mx-auto bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-start space-x-3">
                <div className="p-2.5 bg-emerald-50 rounded-lg text-emerald-600 flex-shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1C1C1C] mb-1">Local Payment Rails</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Lipa na M-Pesa (Buy Goods/STK Push), Airtel Money, Bank Wire (KES/USD), & Cards.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2.5 bg-blue-50 rounded-lg text-[#0047AB] flex-shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1C1C1C] mb-1">50/50 Milestone Terms</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    50% kick-off deposit, 50% only after staging testing, client sign-off, & live rollout.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2.5 bg-purple-50 rounded-lg text-purple-600 flex-shrink-0">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1C1C1C] mb-1">100% IP & Code Rights</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Full intellectual property ownership and Git repository handover to your business.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2.5 bg-amber-50 rounded-lg text-amber-600 flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1C1C1C] mb-1">Free Warranty & Support</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    60 to 180 days complimentary post-launch bug fixing, onboarding & staff training.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         15. FAQ
         ═══════════════════════════════════════ */}
      <section id="faq" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-3">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p className="text-gray-600">
              Common questions about our {service.title.toLowerCase()} services.
            </p>
          </motion.div>

          <div className="max-w-3xl space-y-3">
            {service.faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-sm border border-gray-100"
              >
                <button
                  id={`service-faq-btn-${index}`}
                  className="flex justify-between items-center w-full p-5 text-left font-semibold text-[#1C1C1C] text-sm"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={openFaq === index}
                  aria-controls={`service-faq-answer-${index}`}
                >
                  <span>{faq.question}</span>
                  <HelpCircle className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ml-4 ${openFaq === index ? 'rotate-180 text-[#0047AB]' : ''}`} />
                </button>
                {openFaq === index && (
                  <div
                    id={`service-faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`service-faq-btn-${index}`}
                    className="px-5 pb-5 text-gray-600 leading-relaxed text-sm border-t border-gray-50 pt-3"
                  >
                    {faq.answer}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         16. Final CTA
         ═══════════════════════════════════════ */}
      <section className="py-16 bg-[#0A1628]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              BITWORKS — YOUR TRUSTED PARTNER FOR {service.title.toUpperCase()}
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss your project requirements and build a solution that drives real business results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                type="button"
                onClick={() => {
                  setSelectedModalPlan('');
                  setIsPricingModalOpen(true);
                }}
                className="bg-[#FFD700] text-[#1C1C1C] px-8 py-3.5 rounded-lg font-bold text-sm hover:bg-[#E6C200] transition-colors flex items-center justify-center space-x-2 shadow-lg cursor-pointer"
              >
                <span>Interactive Pricing & Scope Estimator</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/contact"
                className="bg-white/10 text-white px-8 py-3.5 rounded-lg font-bold text-sm hover:bg-white/20 transition-colors flex items-center justify-center space-x-2"
              >
                <span>Get a Free Quote</span>
              </Link>
              <Link
                href="/portfolio"
                className="border border-white/20 text-white px-8 py-3.5 rounded-lg font-bold text-sm hover:bg-white/10 transition-colors flex items-center justify-center"
              >
                View Our Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Global Reusable Service Pricing Modal */}
      <ServicePricingModal
        isOpen={isPricingModalOpen}
        onClose={() => setIsPricingModalOpen(false)}
        initialServiceId={service.id}
        initialPlan={selectedModalPlan}
      />
    </main>
  );
}