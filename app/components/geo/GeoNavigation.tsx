'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  Globe,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Code,
  Smartphone,
  Bot,
  TrendingUp,
  Building2,
  Heart,
  ShoppingCart,
  Film,
  Phone,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

interface GeoNavigationProps {
  region: 'us' | 'uk';
}

export default function GeoNavigation({ region }: GeoNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesHovered, setIsServicesHovered] = useState(false);
  const [isIndustriesHovered, setIsIndustriesHovered] = useState(false);
  const [expandedMobileSection, setExpandedMobileSection] = useState<'services' | 'industries' | null>(null);
  const [expandedMobileCategory, setExpandedMobileCategory] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const base = `/${region}`;

  const megaMenuCategories = [
    {
      id: 'custom-software-development',
      title: 'Custom Software',
      description: 'Enterprise web apps, APIs & cloud architectures',
      icon: <Code className="w-4 h-4" />,
      color: 'from-blue-600 to-indigo-600',
      subItems: [
        { id: 'custom-software-development', title: 'Full-Stack Web Apps' },
        { id: 'custom-software-development', title: 'API & Microservices' },
        { id: 'custom-software-development', title: 'SaaS MVP Development' },
        { id: 'custom-software-development', title: 'Cloud Modernization' },
      ],
    },
    {
      id: 'web-design',
      title: 'Web Design & Dev',
      description: 'Conversion-driven, ADA & WCAG compliant sites',
      icon: <Globe className="w-4 h-4" />,
      color: 'from-sky-500 to-blue-600',
      subItems: [
        { id: 'web-design', title: 'Custom Corporate Websites' },
        { id: 'web-design', title: 'Headless E-Commerce' },
        { id: 'web-design', title: 'ADA / WCAG Compliance' },
        { id: 'web-design', title: 'Core Web Vitals Optimization' },
      ],
    },
    {
      id: 'mobile-apps',
      title: 'Mobile App Dev',
      description: 'iOS & Android native & cross-platform apps',
      icon: <Smartphone className="w-4 h-4" />,
      color: 'from-purple-500 to-violet-600',
      subItems: [
        { id: 'mobile-apps', title: 'iOS Native Apps' },
        { id: 'mobile-apps', title: 'Android Applications' },
        { id: 'mobile-apps', title: 'React Native & Flutter' },
        { id: 'mobile-apps', title: 'App Store Optimization' },
      ],
    },
    {
      id: 'ai-automation',
      title: 'AI & Automation',
      description: 'Workflow automation, CRM sync & AI assistants',
      icon: <Bot className="w-4 h-4" />,
      color: 'from-emerald-500 to-teal-600',
      subItems: [
        { id: 'ai-automation', title: 'CRM & ERP Integrations' },
        { id: 'ai-automation', title: 'Custom n8n & API Pipelines' },
        { id: 'ai-automation', title: 'AI Support Chatbots' },
        { id: 'ai-automation', title: 'Lead Routing Automation' },
      ],
    },
    {
      id: 'seo-marketing',
      title: 'SEO & Growth',
      description: 'Data-driven SEO, content marketing & ads',
      icon: <TrendingUp className="w-4 h-4" />,
      color: 'from-amber-500 to-orange-600',
      subItems: [
        { id: 'seo-marketing', title: 'Technical SEO Audits' },
        { id: 'seo-marketing', title: 'Local & National SEO' },
        { id: 'seo-marketing', title: 'Content & Authority Strategy' },
        { id: 'seo-marketing', title: 'PPC & Search Ads' },
      ],
    },
  ];

  const industryItems = [
    { id: 'media-entertainment', title: 'Media & Entertainment', icon: <Film className="w-4 h-4" /> },
    { id: 'fintech-payments', title: 'FinTech & Payments', icon: <Building2 className="w-4 h-4" /> },
    { id: 'healthtech-telehealth', title: 'HealthTech & Telehealth', icon: <Heart className="w-4 h-4" /> },
    { id: 'ecommerce-retail', title: 'E-Commerce & Retail', icon: <ShoppingCart className="w-4 h-4" /> },
  ];

  const navItems = [
    { name: 'Home', href: base },
    { name: 'Services', href: `${base}/services`, hasDropdown: true },
    { name: 'Industries', href: `${base}/industries`, hasIndustriesDropdown: true },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
    setExpandedMobileSection(null);
    setExpandedMobileCategory(null);
  }, [pathname]);

  const handleMouseEnterServices = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsIndustriesHovered(false);
    setIsServicesHovered(true);
  };

  const handleMouseLeaveServices = () => {
    timeoutRef.current = setTimeout(() => setIsServicesHovered(false), 200);
  };

  const handleMouseEnterIndustries = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsServicesHovered(false);
    setIsIndustriesHovered(true);
  };

  const handleMouseLeaveIndustries = () => {
    timeoutRef.current = setTimeout(() => setIsIndustriesHovered(false), 200);
  };

  const isActive = (href: string) => {
    if (!pathname) return false;
    if (href === base) return pathname === base;
    return pathname.startsWith(href);
  };

  const toggleMobileCategory = (id: string) => {
    setExpandedMobileCategory(expandedMobileCategory === id ? null : id);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isServicesHovered || isIndustriesHovered
          ? 'bg-white shadow-md border-b border-gray-100'
          : 'bg-white/95 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18">
          {/* Logo — Bold, High Visibility (Cropped & Scaled Correctly) */}
          <Link href={base} className="flex items-center">
            <div className="relative w-44 sm:w-52 h-10 flex items-center">
              <Image
                src="/images/branding/logo-navbar.png"
                alt="BitWorks"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-7">
            {navItems.map((item) => (
              <div key={item.name} className="relative">
                {item.hasDropdown ? (
                  <div
                    className={`transition-colors duration-200 font-medium cursor-pointer flex items-center space-x-1 py-4 ${
                      isActive(item.href) || isServicesHovered
                        ? 'text-[#0047AB]'
                        : 'text-[#1C1C1C] hover:text-[#0047AB]'
                    }`}
                    onMouseEnter={handleMouseEnterServices}
                    onMouseLeave={handleMouseLeaveServices}
                  >
                    <Link href={item.href}>{item.name}</Link>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isServicesHovered ? 'rotate-180' : ''
                      }`}
                    />
                    {(isActive(item.href) || isServicesHovered) && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0047AB] rounded-full" />
                    )}
                  </div>
                ) : item.hasIndustriesDropdown ? (
                  <div
                    className={`transition-colors duration-200 font-medium cursor-pointer flex items-center space-x-1 py-4 ${
                      isActive(item.href) || isIndustriesHovered
                        ? 'text-[#0047AB]'
                        : 'text-[#1C1C1C] hover:text-[#0047AB]'
                    }`}
                    onMouseEnter={handleMouseEnterIndustries}
                    onMouseLeave={handleMouseLeaveIndustries}
                  >
                    <Link href={item.href}>{item.name}</Link>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isIndustriesHovered ? 'rotate-180' : ''
                      }`}
                    />
                    {(isActive(item.href) || isIndustriesHovered) && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0047AB] rounded-full" />
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={`transition-colors duration-200 font-medium py-4 ${
                      isActive(item.href) ? 'text-[#0047AB]' : 'text-[#1C1C1C] hover:text-[#0047AB]'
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

          {/* Right Action: Clean Contact CTA (Manual Geo Switchers Removed - Handled via IP) */}
          <div className="hidden md:flex items-center space-x-3">
            <Link
              href="/book-a-call"
              className="border border-[#0047AB] text-[#0047AB] hover:bg-blue-50 px-4 py-2 rounded-xl text-xs font-bold transition-all"
            >
              Book a Call
            </Link>
            <Link
              href="/get-a-quote?segment=us_uk"
              className="bg-[#0047AB] hover:bg-[#003A8A] text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-sm hover:shadow-md"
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
           Services Mega Menu — Desktop Dropdown
           ═══════════════════════════════════════ */}
        <div
          className={`absolute top-full left-0 right-0 bg-white rounded-b-2xl shadow-2xl border-t border-gray-100 overflow-hidden transition-all duration-300 origin-top z-40 transform ${
            isServicesHovered
              ? 'opacity-100 translate-y-0 visible pointer-events-auto'
              : 'opacity-0 -translate-y-2 invisible pointer-events-none'
          }`}
          onMouseEnter={handleMouseEnterServices}
          onMouseLeave={handleMouseLeaveServices}
        >
          <div className="max-w-7xl mx-auto">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-8 pt-6 pb-4 border-b border-gray-100">
              <div>
                <h3 className="text-lg font-bold text-[#1C1C1C]">Engineering Services</h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  High-velocity custom software, cloud architecture & AI systems
                </p>
              </div>
              <Link
                href={`${base}/services`}
                className="text-sm font-semibold text-[#0047AB] hover:text-[#003A8A] flex items-center space-x-1 group"
              >
                <span>All Services Overview</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Categories Grid */}
            <div className="grid grid-cols-5 divide-x divide-gray-100">
              {megaMenuCategories.map((category) => (
                <div key={category.id} className="p-6 hover:bg-gray-50/60 transition-colors">
                  <Link href={`${base}/${category.id}`} className="group block mb-3">
                    <div className="flex items-center space-x-2.5 mb-1">
                      <div
                        className={`w-8 h-8 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center text-white flex-shrink-0`}
                      >
                        {category.icon}
                      </div>
                      <h4 className="font-bold text-sm text-[#1C1C1C] group-hover:text-[#0047AB] transition-colors leading-tight">
                        {category.title}
                      </h4>
                    </div>
                    <p className="text-xs text-gray-500 leading-snug pl-10.5">
                      {category.description}
                    </p>
                  </Link>

                  <div className="space-y-1 pl-10.5">
                    {category.subItems.map((sub, sIdx) => (
                      <Link
                        key={sIdx}
                        href={`${base}/${sub.id}`}
                        className="flex items-center text-xs text-gray-600 hover:text-[#0047AB] transition-colors py-1 group/sub"
                      >
                        <ChevronRight className="w-3 h-3 mr-1 text-gray-300 group-hover/sub:text-[#0047AB] transition-colors" />
                        <span>{sub.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom SLA & Trust Bar */}
            <div className="bg-gray-50 px-8 py-3.5 flex items-center justify-between border-t border-gray-100 text-xs text-gray-600">
              <div className="flex items-center space-x-6">
                <span className="flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <strong>100% Client IP Ownership</strong>
                </span>
                <span className="flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  <strong>EST &amp; GMT Overlap Windows</strong>
                </span>
                <span className="flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <strong>Mutual NDA &amp; Security Controls</strong>
                </span>
              </div>
              <Link
                href="/book-a-call"
                className="font-bold text-[#0047AB] hover:underline flex items-center space-x-1"
              >
                <span>Schedule a 15-Min Discovery Call</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════
           Industries Dropdown — Desktop
           ═══════════════════════════════════════ */}
        <div
          className={`absolute top-full left-0 right-0 bg-white rounded-b-2xl shadow-2xl border-t border-gray-100 overflow-hidden transition-all duration-300 origin-top z-40 transform ${
            isIndustriesHovered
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
                  Mission-critical domain architectures tailored for regulatory compliance & high concurrency
                </p>
              </div>
              <Link
                href={`${base}/industries`}
                className="text-sm font-semibold text-[#0047AB] hover:text-[#003A8A] flex items-center space-x-1"
              >
                <span>All 32 Industries</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {industryItems.map((ind) => (
                <Link
                  key={ind.id}
                  href={`${base}/industries/${ind.id}`}
                  className="p-4 rounded-xl border border-gray-100 hover:border-[#0047AB] hover:bg-blue-50/30 transition-all flex items-center space-x-3 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-100 text-[#0047AB] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    {ind.icon}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#1C1C1C] group-hover:text-[#0047AB] transition-colors">
                      {ind.title}
                    </div>
                    <div className="text-[11px] text-gray-400">Architecture Specs →</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════
           Mobile Navigation & Mega Menu Accordion
           ═══════════════════════════════════════ */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 max-h-[85vh] overflow-y-auto pb-8 shadow-2xl">
            <div className="p-4 space-y-1">
              {/* Home Link */}
              <Link
                href={base}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 text-sm font-bold rounded-xl transition-colors ${
                  pathname === base ? 'text-[#0047AB] bg-[#0047AB]/10' : 'text-[#1C1C1C] hover:bg-gray-50'
                }`}
              >
                Home
              </Link>

              {/* Services Mega Menu Mobile Accordion */}
              <div>
                <div className="flex items-center justify-between">
                  <Link
                    href={`${base}/services`}
                    onClick={() => setIsOpen(false)}
                    className={`flex-1 px-4 py-3 text-sm font-bold rounded-xl transition-colors ${
                      pathname.startsWith(`${base}/services`) || pathname.startsWith(`${base}/custom-software`)
                        ? 'text-[#0047AB] bg-[#0047AB]/10'
                        : 'text-[#1C1C1C] hover:bg-gray-50'
                    }`}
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
                    aria-label="Toggle mobile services menu"
                  >
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${
                        expandedMobileSection === 'services' ? 'rotate-180 text-[#0047AB]' : ''
                      }`}
                    />
                  </button>
                </div>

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
                              className={`w-6 h-6 rounded-md bg-gradient-to-r ${category.color} flex items-center justify-center text-white flex-shrink-0`}
                            >
                              {category.icon}
                            </div>
                            <span>{category.title}</span>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 text-gray-400 transition-transform ${
                              expandedMobileCategory === category.id ? 'rotate-180 text-[#0047AB]' : ''
                            }`}
                          />
                        </button>

                        {expandedMobileCategory === category.id && (
                          <div className="ml-8 mt-2 space-y-1.5 border-t border-gray-200/60 pt-2">
                            <Link
                              href={`${base}/${category.id}`}
                              onClick={() => setIsOpen(false)}
                              className="block text-xs font-bold text-[#0047AB] py-1"
                            >
                              View Overview →
                            </Link>
                            {category.subItems.map((sub, sIdx) => (
                              <Link
                                key={sIdx}
                                href={`${base}/${sub.id}`}
                                onClick={() => setIsOpen(false)}
                                className="block text-xs text-gray-600 hover:text-[#0047AB] py-1"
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
                    href={`${base}/industries`}
                    onClick={() => setIsOpen(false)}
                    className={`flex-1 px-4 py-3 text-sm font-bold rounded-xl transition-colors ${
                      pathname.startsWith(`${base}/industries`)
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
                    aria-label="Toggle mobile industries menu"
                  >
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${
                        expandedMobileSection === 'industries' ? 'rotate-180 text-[#0047AB]' : ''
                      }`}
                    />
                  </button>
                </div>

                {expandedMobileSection === 'industries' && (
                  <div className="ml-2 mt-1 space-y-1 border-l-2 border-blue-100 pl-3 py-1">
                    {industryItems.map((ind) => (
                      <Link
                        key={ind.id}
                        href={`${base}/industries/${ind.id}`}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center space-x-2 px-3 py-2 text-xs font-semibold text-gray-700 hover:text-[#0047AB] rounded-lg hover:bg-gray-50"
                      >
                        <span className="text-[#0047AB]">{ind.icon}</span>
                        <span>{ind.title}</span>
                      </Link>
                    ))}
                    <Link
                      href={`${base}/industries`}
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-2 text-xs font-bold text-[#0047AB]"
                    >
                      Browse All 32 Industries →
                    </Link>
                  </div>
                )}
              </div>

              {/* Portfolio Link */}
              <Link
                href="/portfolio"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-sm font-bold text-[#1C1C1C] hover:bg-gray-50 rounded-xl"
              >
                Portfolio
              </Link>

              {/* About Link */}
              <Link
                href="/about"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-sm font-bold text-[#1C1C1C] hover:bg-gray-50 rounded-xl"
              >
                About
              </Link>

              {/* Contact Link */}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-sm font-bold text-[#1C1C1C] hover:bg-gray-50 rounded-xl"
              >
                Contact
              </Link>

              {/* Mobile CTA Button */}
              <div className="pt-4 mt-2 border-t border-gray-100 space-y-2">
                <Link
                  href="/book-a-call"
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-3 border border-[#0047AB] text-[#0047AB] text-center rounded-xl font-bold text-sm"
                >
                  Book a Call
                </Link>
                <Link
                  href="/get-a-quote?segment=us_uk"
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-3.5 bg-[#0047AB] hover:bg-[#003A8A] text-white text-center rounded-xl font-bold text-sm shadow-md"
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
