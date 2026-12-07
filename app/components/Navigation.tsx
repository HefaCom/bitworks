'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  Phone,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Film,
  Building2,
  Heart,
  ShoppingCart,
} from 'lucide-react';
import Link from 'next/link';
import { trackEvent } from '../../lib/analytics';
import { usePathname } from 'next/navigation';
import { useHydration } from '../hooks/useHydration';
import Image from 'next/image';
import { megaMenuCategories } from '../../app/data/services';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesHovered, setIsServicesHovered] = useState(false);
  const [isIndustriesHovered, setIsIndustriesHovered] = useState(false);
  const [expandedMobileSection, setExpandedMobileSection] = useState<'services' | 'industries' | null>(null);
  const [expandedMobileCategory, setExpandedMobileCategory] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isHydrated = useHydration();
  const pathname = usePathname();

  const isUs = pathname?.startsWith('/us');
  const isUk = pathname?.startsWith('/uk');
  const geoPrefix = isUs ? '/us' : isUk ? '/uk' : '';

  const getGeoHref = (href: string) => {
    if (!geoPrefix) return href;
    if (href === '/') return geoPrefix;
    if (href.startsWith('/us') || href.startsWith('/uk')) return href;
    if (href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')) return href;
    return `${geoPrefix}${href.startsWith('/') ? href : `/${href}`}`;
  };

  const isActive = (href: string) => {
    if (!pathname) return false;
    const geoHref = getGeoHref(href);
    if (geoHref === '/' || geoHref === '/us' || geoHref === '/uk') {
      return pathname === geoHref;
    }
    return pathname.startsWith(geoHref) || pathname.startsWith(href);
  };

  const handleMouseEnterServices = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsIndustriesHovered(false);
    setIsServicesHovered(true);
  };

  const handleMouseLeaveServices = () => {
    timeoutRef.current = setTimeout(() => {
      setIsServicesHovered(false);
    }, 200);
  };

  const handleMouseEnterIndustries = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsServicesHovered(false);
    setIsIndustriesHovered(true);
  };

  const handleMouseLeaveIndustries = () => {
    timeoutRef.current = setTimeout(() => {
      setIsIndustriesHovered(false);
    }, 200);
  };

  useEffect(() => {
    if (!isHydrated) return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHydrated]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setExpandedMobileSection(null);
    setExpandedMobileCategory(null);
  }, [pathname]);

  const industryItems = [
    { id: 'media-entertainment', title: 'Media & Entertainment', icon: <Film className="w-4 h-4" /> },
    { id: 'fintech-payments', title: 'FinTech & Payments', icon: <Building2 className="w-4 h-4" /> },
    { id: 'healthtech-telehealth', title: 'HealthTech & Telehealth', icon: <Heart className="w-4 h-4" /> },
    { id: 'e-commerce-retail', title: 'E-Commerce & Retail', icon: <ShoppingCart className="w-4 h-4" /> },
  ];

  const navItems = [
    // { name: 'Home', href: getGeoHref('/') },
    { name: 'Services', href: getGeoHref('/services'), hasDropdown: true },
    { name: 'Industries', href: getGeoHref('/industries'), hasIndustriesDropdown: true },
    { name: 'NGOs & M&E', href: '/ngo' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Tools', href: '/tools' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'About', href: '/about' },
  ];

  const toggleMobileCategory = (categoryId: string) => {
    setExpandedMobileCategory(expandedMobileCategory === categoryId ? null : categoryId);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        (isHydrated && isScrolled) || isServicesHovered || isIndustriesHovered
          ? 'bg-white shadow-sm border-slate-200'
          : 'bg-white/95 backdrop-blur-md border-slate-200/60'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-16 sm:h-18">
          {/* Logo — Bold, High Visibility (Cropped & Proportioned Correctly) */}
          <Link href={getGeoHref('/')} className="flex items-center">
            <div className="relative w-44 sm:w-52 h-10 flex items-center">
              <Image
                src="/images/branding/logo-navbar.png"
                alt="BitWorks"
                fill
                sizes="(min-width: 640px) 208px, 176px"
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-5 lg:space-x-6">
            {navItems.map((item) => (
              <div key={item.name} className="relative">
                {item.hasDropdown ? (
                  <div
                    className={`transition-colors duration-200 font-medium relative cursor-pointer flex items-center space-x-1 py-4 ${isActive(item.href) || isServicesHovered
                      ? 'text-[#0047AB]'
                      : 'text-[#1C1C1C] hover:text-[#0047AB]'
                      }`}
                    onMouseEnter={handleMouseEnterServices}
                    onMouseLeave={handleMouseLeaveServices}
                  >
                    <Link href={item.href}>{item.name}</Link>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${isServicesHovered ? 'rotate-180' : ''
                        }`}
                    />
                    {(isActive(item.href) || isServicesHovered) && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0047AB] rounded-full" />
                    )}
                  </div>
                ) : item.hasIndustriesDropdown ? (
                  <div
                    className={`transition-colors duration-200 font-medium relative cursor-pointer flex items-center space-x-1 py-4 ${isActive(item.href) || isIndustriesHovered
                      ? 'text-[#0047AB]'
                      : 'text-[#1C1C1C] hover:text-[#0047AB]'
                      }`}
                    onMouseEnter={handleMouseEnterIndustries}
                    onMouseLeave={handleMouseLeaveIndustries}
                  >
                    <Link href={item.href}>{item.name}</Link>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${isIndustriesHovered ? 'rotate-180' : ''
                        }`}
                    />
                    {(isActive(item.href) || isIndustriesHovered) && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0047AB] rounded-full" />
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={`transition-colors duration-200 font-medium py-4 ${isActive(item.href)
                      ? 'text-[#0047AB]'
                      : 'text-[#1C1C1C] hover:text-[#0047AB]'
                      }`}
                  >
                    {item.name}
                    {isActive(item.href) && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0047AB] rounded-full" />
                    )}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Desktop Right CTA Buttons */}
          <div className="hidden md:flex items-center space-x-2.5 shrink-0">
            <Link
              href="/book-a-call"
              onClick={() => trackEvent('book_call_click', { location: 'navbar_desktop' })}
              className="border border-slate-300 text-[#071124] hover:border-[#0047AB] hover:text-[#0047AB] px-4 py-2 rounded-full transition-all font-semibold text-xs whitespace-nowrap"
            >
              Book a Call
            </Link>
            <Link
              href="/get-a-quote"
              className="bg-[#071124] text-white px-5 py-2.5 rounded-full hover:bg-[#0047AB] transition-all font-semibold text-xs shadow-sm whitespace-nowrap"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={isOpen}
            className="md:hidden p-2 rounded-lg text-[#1C1C1C] hover:bg-gray-100 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* ═══════════════════════════════════════
           Services Mega Menu — Desktop
           ═══════════════════════════════════════ */}
        <div
          className={`absolute top-full left-0 right-0 bg-white rounded-b-2xl shadow-2xl border-t border-gray-100 overflow-hidden transition-all duration-300 origin-top z-40 transform ${isServicesHovered
            ? 'opacity-100 translate-y-0 visible pointer-events-auto'
            : 'opacity-0 -translate-y-2 invisible pointer-events-none'
            }`}
          onMouseEnter={handleMouseEnterServices}
          onMouseLeave={handleMouseLeaveServices}
        >
          <div className="max-w-7xl mx-auto">
            {/* Top bar */}
            <div className="flex items-center justify-between px-8 pt-6 pb-4 border-b border-gray-100">
              <div>
                <h3 className="text-lg font-bold text-[#1C1C1C]">Our Services</h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  End-to-end digital engineering & AI solutions
                </p>
              </div>
              <Link
                href={getGeoHref('/services')}
                className="text-sm font-semibold text-[#0047AB] hover:text-[#003A8A] flex items-center space-x-1 group"
              >
                <span>View All Services</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Service Categories Grid */}
            <div className="grid grid-cols-5 gap-0 divide-x divide-gray-100">
              {megaMenuCategories.map((category) => (
                <div key={category.id} className="p-6 hover:bg-gray-50/50 transition-colors">
                  {/* Category Header */}
                  <Link href={getGeoHref(`/services/${category.id}`)} className="group block mb-4">
                    <div className="flex items-center space-x-2 mb-1.5">
                      <div
                        className={`w-8 h-8 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center text-white flex-shrink-0`}
                      >
                        {category.icon}
                      </div>
                      <h4 className="font-semibold text-sm text-[#1C1C1C] group-hover:text-[#0047AB] transition-colors leading-tight">
                        {category.title}
                      </h4>
                    </div>
                    <p className="text-xs text-gray-400 leading-snug pl-10">
                      {category.description}
                    </p>
                  </Link>

                  {/* Sub-service Links */}
                  <div className="space-y-1 pl-10">
                    {category.subItems.map((sub) => (
                      <Link
                        key={sub.id}
                        href={getGeoHref(`/services/${sub.id}`)}
                        className="flex items-center text-xs text-gray-600 hover:text-[#0047AB] transition-colors py-1.5 group/sub"
                      >
                        <ChevronRight className="w-3 h-3 mr-1 text-gray-300 group-hover/sub:text-[#0047AB] transition-colors" />
                        <span>{sub.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA Bar */}
            <div className="bg-gray-50 px-8 py-4 flex items-center justify-between border-t border-gray-100">
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <div className="w-2 h-2 bg-[#00C896] rounded-full"></div>
                  <span>50+ businesses served</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <div className="w-2 h-2 bg-[#0047AB] rounded-full"></div>
                  <span>80+ projects delivered</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <div className="w-2 h-2 bg-[#FFD700] rounded-full"></div>
                  <span>4+ years experience</span>
                </div>
              </div>
              <Link
                href="/contact"
                className="bg-[#1C1C1C] text-white px-5 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors flex items-center space-x-2 text-sm"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════
           Industries Mega Menu — Desktop
           ═══════════════════════════════════════ */}
        <div
          className={`absolute top-full left-0 right-0 bg-white rounded-b-2xl shadow-2xl border-t border-gray-100 overflow-hidden transition-all duration-300 origin-top z-40 transform ${isIndustriesHovered
            ? 'opacity-100 translate-y-0 visible pointer-events-auto'
            : 'opacity-0 -translate-y-2 invisible pointer-events-none'
            }`}
          onMouseEnter={handleMouseEnterIndustries}
          onMouseLeave={handleMouseLeaveIndustries}
        >
          <div className="max-w-7xl mx-auto p-8">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
              <div>
                <h3 className="text-lg font-bold text-[#1C1C1C]">Industries We Specialize In</h3>
                <p className="text-xs sm:text-sm text-gray-500">
                  Tailored enterprise architectures engineered for sector compliance and scale
                </p>
              </div>
              <Link
                href={getGeoHref('/industries')}
                className="text-sm font-semibold text-[#0047AB] hover:text-[#003A8A] flex items-center space-x-1"
              >
                <span>View All Industries</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {industryItems.map((ind) => (
                <Link
                  key={ind.id}
                  href={getGeoHref(`/industries/${ind.id}`)}
                  className="p-4 rounded-xl border border-gray-100 hover:border-[#0047AB] hover:bg-blue-50/30 transition-all flex items-center space-x-3 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-100 text-[#0047AB] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    {ind.icon}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#1C1C1C] group-hover:text-[#0047AB] transition-colors">
                      {ind.title}
                    </div>
                    <div className="text-[11px] text-gray-400">View Solutions →</div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Dedicated Business Websites & NGO Callout */}
            <div className="mt-6 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl">
              <div>
                <span className="text-xs font-bold text-[#E5A83B] uppercase tracking-wider block">Solutions &amp; Sector Hubs</span>
                <span className="text-sm font-bold text-[#081836]">NGOs &amp; M&amp;E Programs, Fixed-Price Sprints &amp; 15+ Local Business Sites</span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/ngo"
                  className="px-4 py-2 rounded-lg bg-[#071124] text-white font-bold text-xs hover:bg-[#0047AB] transition-colors flex items-center space-x-1"
                >
                  <span>NGOs &amp; M&amp;E Hub</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/offers"
                  className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-[#071124] font-bold text-xs hover:border-[#0047AB] transition-colors flex items-center space-x-1"
                >
                  <span>Fixed Sprints</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href={getGeoHref('/website-design')}
                  className="px-4 py-2 rounded-lg bg-[#0047AB] text-white font-bold text-xs hover:bg-[#003A8A] transition-colors flex items-center space-x-1"
                >
                  <span>Business Websites</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════
           Mobile Navigation & Mega Menu Accordion
           ═══════════════════════════════════════ */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 max-h-[85vh] overflow-y-auto pb-8 shadow-2xl">
            <div className="px-3 pt-3 pb-4 space-y-1">
              {/* Home
              <Link
                href={getGeoHref('/')}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 text-sm font-bold rounded-xl transition-colors ${pathname === '/' || pathname === '/us' || pathname === '/uk'
                    ? 'text-[#0047AB] bg-[#0047AB]/10'
                    : 'text-[#1C1C1C] hover:bg-gray-50'
                  }`}
              >
                Home
              </Link>
 */}
              {/* Services Mega Menu Mobile Accordion */}
              <div>
                <div className="flex items-center justify-between">
                  <Link
                    href={getGeoHref('/services')}
                    className={`flex-1 px-4 py-3 text-sm font-bold rounded-xl transition-colors ${pathname.includes('/services')
                      ? 'text-[#0047AB] bg-[#0047AB]/10'
                      : 'text-[#1C1C1C] hover:bg-gray-50'
                      }`}
                    onClick={() => setIsOpen(false)}
                  >
                    Services
                  </Link>
                  <button
                    onClick={() =>
                      setExpandedMobileSection(
                        expandedMobileSection === 'services' ? null : 'services'
                      )
                    }
                    className="p-3 text-gray-500 hover:text-[#0047AB]"
                    aria-label="Toggle mobile services submenu"
                  >
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${expandedMobileSection === 'services' ? 'rotate-180 text-[#0047AB]' : ''
                        }`}
                    />
                  </button>
                </div>

                {/* Mobile Service Categories Accordion */}
                {expandedMobileSection === 'services' && (
                  <div className="ml-2 mt-1 space-y-2 border-l-2 border-blue-100 pl-3 py-1">
                    {megaMenuCategories.map((category) => (
                      <div key={category.id} className="rounded-lg bg-gray-50/70 p-2.5">
                        <button
                          onClick={() => toggleMobileCategory(category.id)}
                          className="flex items-center justify-between w-full text-xs font-bold text-[#1C1C1C] hover:text-[#0047AB]"
                        >
                          <div className="flex items-center space-x-2">
                            <div
                              className={`w-6 h-6 rounded bg-gradient-to-r ${category.color} flex items-center justify-center text-white flex-shrink-0`}
                            >
                              {category.icon}
                            </div>
                            <span>{category.title}</span>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 text-gray-400 transition-transform ${expandedMobileCategory === category.id ? 'rotate-180 text-[#0047AB]' : ''
                              }`}
                          />
                        </button>

                        {/* Sub-services */}
                        {expandedMobileCategory === category.id && (
                          <div className="ml-8 mt-2 space-y-1.5 border-t border-gray-200/60 pt-2">
                            <Link
                              href={getGeoHref(`/services/${category.id}`)}
                              className="block text-xs font-bold text-[#0047AB] py-1"
                              onClick={() => setIsOpen(false)}
                            >
                              View Overview →
                            </Link>
                            {category.subItems.map((sub) => (
                              <Link
                                key={sub.id}
                                href={getGeoHref(`/services/${sub.id}`)}
                                className="block text-xs text-gray-600 hover:text-[#0047AB] py-1"
                                onClick={() => setIsOpen(false)}
                              >
                                • {sub.title}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Industries Mobile Accordion */}
              <div>
                <div className="flex items-center justify-between">
                  <Link
                    href={getGeoHref('/industries')}
                    onClick={() => setIsOpen(false)}
                    className={`flex-1 px-4 py-3 text-sm font-bold rounded-xl transition-colors ${pathname.includes('/industries')
                      ? 'text-[#0047AB] bg-[#0047AB]/10'
                      : 'text-[#1C1C1C] hover:bg-gray-50'
                      }`}
                  >
                    Industries
                  </Link>
                  <button
                    onClick={() =>
                      setExpandedMobileSection(
                        expandedMobileSection === 'industries' ? null : 'industries'
                      )
                    }
                    className="p-3 text-gray-500 hover:text-[#0047AB]"
                    aria-label="Toggle mobile industries submenu"
                  >
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${expandedMobileSection === 'industries' ? 'rotate-180 text-[#0047AB]' : ''
                        }`}
                    />
                  </button>
                </div>

                {expandedMobileSection === 'industries' && (
                  <div className="ml-2 mt-1 space-y-1 border-l-2 border-blue-100 pl-3 py-1">
                    {industryItems.map((ind) => (
                      <Link
                        key={ind.id}
                        href={getGeoHref(`/industries/${ind.id}`)}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center space-x-2 px-3 py-2 text-xs font-semibold text-gray-700 hover:text-[#0047AB] rounded-lg hover:bg-gray-50"
                      >
                        <span className="text-[#0047AB]">{ind.icon}</span>
                        <span>{ind.title}</span>
                      </Link>
                    ))}
                    <Link
                      href={getGeoHref('/industries')}
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-2 text-xs font-bold text-[#0047AB]"
                    >
                      Browse All Enterprise Industries →
                    </Link>
                    <Link
                      href={getGeoHref('/website-design')}
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-2 text-xs font-bold text-[#E5A83B]"
                    >
                      Websites by Business (Plumbers, Dentists, Hotels...) →
                    </Link>
                  </div>
                )}
              </div>

              {/* NGOs & M&E */}
              <Link
                href="/ngo"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-sm font-bold text-[#0047AB] bg-blue-50/60 hover:bg-blue-50 rounded-xl"
              >
                NGOs &amp; M&amp;E Solutions
              </Link>
              <Link
                href="/offers"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-sm font-bold text-[#1C1C1C] hover:bg-gray-50 rounded-xl"
              >
                Fixed-Price Sprints &amp; Offers
              </Link>

              {/* Portfolio */}
              <Link
                href="/portfolio"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-sm font-bold text-[#1C1C1C] hover:bg-gray-50 rounded-xl"
              >
                Portfolio
              </Link>

              {/* About */}
              <Link
                href="/about"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-sm font-bold text-[#1C1C1C] hover:bg-gray-50 rounded-xl"
              >
                About
              </Link>

              {/* Contact */}
              <Link
                href="/tools"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-sm font-bold text-[#1C1C1C] hover:bg-gray-50 rounded-xl"
              >
                Free Tools &amp; Calculators
              </Link>
              <Link
                href="/pricing"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-sm font-bold text-[#1C1C1C] hover:bg-gray-50 rounded-xl"
              >
                Pricing
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-sm font-bold text-[#1C1C1C] hover:bg-gray-50 rounded-xl"
              >
                Contact
              </Link>

              {/* Direct Phone & Quote Buttons */}
              <div className="pt-4 mt-2 border-t border-gray-200 space-y-2">
                <a
                  href="tel:+254707615535"
                  onClick={() => trackEvent('tel_click', { location: 'navbar_mobile' })}
                  className="flex items-center justify-center space-x-2 px-4 py-3 text-sm font-bold text-[#0047AB] bg-blue-50 rounded-xl"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call +254 707 615 535</span>
                </a>
                <Link
                  href="/book-a-call"
                  onClick={() => {
                    trackEvent('book_call_click', { location: 'navbar_mobile' });
                    setIsOpen(false);
                  }}
                  className="block w-full border border-[#0047AB] text-[#0047AB] py-3 rounded-xl text-center font-bold text-sm"
                >
                  Book Discovery Call
                </Link>
                <Link
                  href="/get-a-quote"
                  className="block w-full bg-[#0047AB] hover:bg-[#003A8A] text-white py-3.5 rounded-xl text-center font-bold text-sm shadow-md"
                  onClick={() => setIsOpen(false)}
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
