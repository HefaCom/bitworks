'use client';

import { useState, useEffect, useRef } from 'react';
import { Menu, X, Globe, BarChart3, Users, Zap, Search, ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

interface GeoNavigationProps {
  region: 'us' | 'uk';
}

export default function GeoNavigation({ region }: GeoNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const base = `/${region}`;

  const currency = region === 'us' ? 'USD' : 'GBP';
  const flag = region === 'us' ? '🇺🇸' : '🇬🇧';
  const countryLabel = region === 'us' ? 'United States' : 'United Kingdom';

  const services = [
    { id: 'web-design', title: 'Web Design & Development', description: 'Stunning, conversion-focused websites', icon: <Globe className="w-5 h-5" />, color: 'from-blue-500 to-blue-600' },
    { id: 'seo-marketing', title: 'SEO & Digital Marketing', description: 'Rank higher and drive qualified traffic', icon: <Search className="w-5 h-5" />, color: 'from-red-500 to-red-600' },
    { id: 'mobile-apps', title: 'Mobile App Development', description: 'iOS & Android apps users love', icon: <Zap className="w-5 h-5" />, color: 'from-purple-500 to-purple-600' },
    { id: 'ai-automation', title: 'AI & Automation', description: 'Intelligent workflows that scale', icon: <BarChart3 className="w-5 h-5" />, color: 'from-emerald-500 to-emerald-600' },
  ];

  const navItems = [
    { name: 'Home', href: base },
    { name: 'Services', href: `${base}/services`, hasDropdown: true },
    { name: 'Pricing', href: `${base}#pricing` },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsServicesOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setIsServicesOpen(false), 150);
  };

  const isActive = (href: string) => {
    if (href === base) return pathname === base;
    return pathname.startsWith(href);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href={base} className="flex items-center space-x-2">
            <div className="relative w-80 h-60 flex items-center">
              <Image
                src="/images/branding/logo-full-transparent.png"
                alt="BitWorks"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.name} className="relative">
                {item.hasDropdown ? (
                  <div
                    className={`flex items-center gap-1 transition-colors duration-200 font-medium cursor-pointer ${isActive(item.href) || isServicesOpen ? 'text-[#0047AB]' : 'text-[#1C1C1C] hover:text-[#0047AB]'}`}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link href={item.href} className="py-4">{item.name}</Link>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
                    {(isActive(item.href) || isServicesOpen) && (
                      <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#0047AB] rounded-full" />
                    )}

                    {/* Dropdown */}
                    {isServicesOpen && (
                      <div
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 p-3 z-50"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        {services.map((s) => (
                          <Link
                            key={s.id}
                            href={`${base}/${s.id}`}
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                          >
                            <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform`}>
                              {s.icon}
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-[#1C1C1C]">{s.title}</div>
                              <div className="text-xs text-gray-500">{s.description}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={`transition-colors duration-200 font-medium ${isActive(item.href) ? 'text-[#0047AB]' : 'text-[#1C1C1C] hover:text-[#0047AB]'}`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Right side: region badge + CTA */}
          <div className="hidden md:flex items-center gap-4">
            {/* Region indicator */}
            {/* <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full text-xs font-medium text-gray-600">
              <span>{flag}</span>
              <span>{countryLabel}</span>
              <span className="text-gray-400">·</span>
              <span>{currency}</span>
            </div> */}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0047AB] text-white rounded-xl font-semibold text-sm hover:bg-[#003A8A] transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-[#1C1C1C] hover:bg-gray-100 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md shadow-xl border-t border-gray-100 z-50">
            <div className="px-4 py-6 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-xl font-medium transition-colors ${isActive(item.href) ? 'bg-[#0047AB]/10 text-[#0047AB]' : 'text-[#1C1C1C] hover:bg-gray-50'}`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-gray-100">
                {/* <div className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-gray-500 mb-2">
                  <span>{flag}</span>
                  <span>{countryLabel} · {currency} pricing</span>
                </div> */}
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-[#0047AB] text-white rounded-xl font-semibold hover:bg-[#003A8A] transition-colors"
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
