'use client';

import { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone, Mail, Globe, BarChart3, Users, Zap, Search, ArrowRight, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useHydration } from '../hooks/useHydration';
import Image from 'next/image';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesHovered, setIsServicesHovered] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isHydrated = useHydration();
  const pathname = usePathname();

  // Helper function to check if a nav item is active
  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsServicesHovered(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsServicesHovered(false);
    }, 150);
  };

  // Services data for mega menu
  const services = [
    {
      id: 'web-mobile-development',
      title: 'Web & Mobile Development',
      description: 'Build modern, high-performance websites and mobile apps',
      icon: <Globe className="w-6 h-6" />,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'data-analytics-ai',
      title: 'Data Analytics & AI',
      description: 'Turn raw business data into actionable insights',
      icon: <BarChart3 className="w-6 h-6" />,
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      id: 'influencer-campaign-systems',
      title: 'Influencer Campaign Systems',
      description: 'Simplify influencer campaign management',
      icon: <Users className="w-6 h-6" />,
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'automation-integration',
      title: 'Automation & Integration',
      description: 'Connect your tools, automate your workflows',
      icon: <Zap className="w-6 h-6" />,
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 'seo-optimization',
      title: 'SEO & Digital Marketing',
      description: 'Boost your online visibility and drive traffic',
      icon: <Search className="w-6 h-6" />,
      color: 'from-red-500 to-red-600'
    }
  ];

  useEffect(() => {
    if (!isHydrated) return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHydrated]);


  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'About', href: '/about' },
    // { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isHydrated && isScrolled
      ? 'bg-white/95 backdrop-blur-md shadow-lg'
      : 'bg-gray-50'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative w-80 h-60 flex items-center">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-16 h-16 bg-[#00C896]/30 rounded-full animate-ping"></div>
              <Image
                src="/images/branding/logo-full-transparent.png"
                alt="BitWorks"
                fill
                className="object-contain object-left animate-pulse"
                priority

              />
              {/* <span className="text-xl font-bold text-[#1C1C1C]">BitWorks</span> */}
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.name} className="relative">
                {item.name === 'Services' ? (
                  <div
                    className={`transition-colors duration-200 font-medium relative cursor-pointer ${isActive(item.href) || isServicesHovered
                      ? 'text-[#0047AB]'
                      : 'text-[#1C1C1C] hover:text-[#0047AB]'
                      }`}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link href={item.href} className="py-4">
                      {item.name}
                    </Link>
                    {(isActive(item.href) || isServicesHovered) && (
                      <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#0047AB] rounded-full"></div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={`transition-colors duration-200 font-medium relative ${isActive(item.href)
                      ? 'text-[#0047AB]'
                      : 'text-[#1C1C1C] hover:text-[#0047AB]'
                      }`}
                  >
                    {item.name}
                    {isActive(item.href) && (
                      <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#0047AB] rounded-full"></div>
                    )}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="tel:+254707615535"
              className="flex items-center space-x-1 text-[#1C1C1C] hover:text-[#0047AB] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">+254 707 615 535</span>
            </a>
            <Link
              href="/contact"
              className="bg-[#0047AB] text-white px-6 py-2 rounded-full hover:bg-[#003A8A] transition-colors font-medium"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={isOpen}
            className="md:hidden p-2 rounded-md text-[#1C1C1C] hover:bg-gray-100"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mega Menu - Decoupled and Full Width */}
        <div
          className={`absolute top-16 left-4 right-4 bg-white rounded-b-xl shadow-xl border-t border-gray-100 overflow-hidden transition-all duration-300 origin-top z-40 transform ${isServicesHovered
            ? 'opacity-100 translate-y-0 visible'
            : 'opacity-0 -translate-y-2 invisible'
            }`}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex">
            {/* Left Side - Image */}
            <div className="w-1/4 relative bg-gray-50">
              <div className="h-full bg-gradient-to-br from-[#0047AB] to-[#00C896] p-8 flex flex-col justify-center">
                <div className="text-center text-white">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                    <Globe className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Digital Solutions</h3>
                  <p className="text-white/90 leading-relaxed">
                    Transform your business with our comprehensive suite of digital services. From code to strategy.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side - Services */}
            <div className="w-3/4 p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-[#1C1C1C]">Our Services</h3>
                  <p className="text-sm text-gray-500 mt-1">Select a category to learn more</p>
                </div>
                <Link
                  href="/services"
                  className="text-sm font-semibold text-[#0047AB] hover:text-[#003A8A] flex items-center space-x-1 group"
                >
                  <span>View All Services</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service) => (
                  <Link
                    key={service.id}
                    href={`/services/${service.id}`}
                    className="flex items-start space-x-3 p-3 -mx-3 rounded-xl hover:bg-gray-50 transition-colors group"
                  >
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${service.color} flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform shadow-sm`}>
                      {service.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-[#1C1C1C] group-hover:text-[#0047AB] transition-colors">
                        {service.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {service.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  Need a custom solution?
                </div>
                <Link
                  href="/contact"
                  className="bg-[#1C1C1C] text-white px-6 py-2.5 rounded-lg font-medium hover:bg-gray-800 transition-colors flex items-center space-x-2 text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transform duration-200"
                >
                  <span>Get Free Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
              {navItems.map((item) => (
                <div key={item.name}>
                  {item.name === 'Services' ? (
                    <div>
                      <div className={`px-3 py-2 transition-colors font-medium rounded-md ${isActive(item.href)
                        ? 'text-[#0047AB] bg-[#0047AB]/10'
                        : 'text-[#1C1C1C] hover:text-[#0047AB] hover:bg-gray-50'
                        }`}>
                        <Link href={item.href} onClick={() => setIsOpen(false)}>
                          {item.name}
                        </Link>
                      </div>

                      {/* Mobile Services Submenu */}
                      <div className="ml-4 mt-2 space-y-2">
                        {services.map((service) => (
                          <Link
                            key={service.id}
                            href={`/services/${service.id}`}
                            className="flex items-center space-x-3 px-3 py-2 text-sm text-gray-600 hover:text-[#0047AB] hover:bg-gray-50 rounded-md transition-colors"
                            onClick={() => setIsOpen(false)}
                          >
                            <div className={`w-6 h-6 rounded bg-gradient-to-r ${service.color} flex items-center justify-center text-white flex-shrink-0`}>
                              {service.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-[#1C1C1C]">{service.title}</div>
                              <div className="text-xs text-gray-500 truncate">{service.description}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className={`block px-3 py-2 transition-colors font-medium rounded-md ${isActive(item.href)
                        ? 'text-[#0047AB] bg-[#0047AB]/10'
                        : 'text-[#1C1C1C] hover:text-[#0047AB] hover:bg-gray-50'
                        }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-4 border-t border-gray-200">
                <a
                  href="tel:+254707615535"
                  className="flex items-center space-x-2 px-3 py-2 text-[#1C1C1C] hover:text-[#0047AB] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>+254 707 615 535</span>
                </a>
                <Link
                  href="/contact"
                  className="block mt-2 mx-3 bg-[#0047AB] text-white px-4 py-2 rounded-full text-center hover:bg-[#003A8A] transition-colors font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Get Quote
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav >
  );
}
