'use client';

import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Linkedin,
  Instagram,
  Twitter,
  MessageCircle,
  ArrowRight,
  Globe,
  Smartphone,
  BarChart3,
  Zap,
  Code,
  Search,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { trackEvent, captureAttributionParams } from '../../lib/analytics';
import { BUSINESS_INFO } from '../../lib/business-info';

export default function Footer() {
  const pathname = usePathname();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterHp, setNewsletterHp] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [newsletterFeedback, setNewsletterFeedback] = useState('');

  const handleNewsletterSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed) {
      setNewsletterStatus('error');
      setNewsletterFeedback('Please enter a valid email address.');
      return;
    }

    setNewsletterStatus('submitting');
    setNewsletterFeedback('');

    try {
      const attribution = captureAttributionParams();
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: trimmed,
          source_page: attribution.source_page || pathname || '/',
          magnet_type: 'footer_newsletter',
          website_url: newsletterHp,
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { success?: boolean; message?: string; error?: string }
        | null;
      if (res.ok && data?.success) {
        setNewsletterStatus('success');
        setNewsletterFeedback(data.message || 'Subscribed! Check your inbox soon.');
        setNewsletterEmail('');
        trackEvent('lead_magnet_submit', {
          magnet_type: 'footer_newsletter',
          source_page: pathname || '/',
        });
      } else {
        setNewsletterStatus('error');
        setNewsletterFeedback(data?.error || 'Could not subscribe right now. Please try again.');
      }
    } catch {
      setNewsletterStatus('error');
      setNewsletterFeedback('Network error. Please try again shortly.');
    }
  };

  const isActive = (href: string) => {
    if (!pathname) return false;
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  const services = [
    { name: 'Website Development Kenya', icon: <Globe className="w-4 h-4" aria-hidden="true" />, href: '/services/website-development-kenya' },
    { name: 'Custom Software Development', icon: <Code className="w-4 h-4" aria-hidden="true" />, href: '/services/custom-software-development' },
    { name: 'Mobile Apps (iOS & Android)', icon: <Smartphone className="w-4 h-4" aria-hidden="true" />, href: '/services/mobile-app-development-kenya' },
    { name: 'M-Pesa Daraja Integration', icon: <Zap className="w-4 h-4" aria-hidden="true" />, href: '/services/mpesa-integration-kenya' },
    { name: 'Data Analytics & AI', icon: <BarChart3 className="w-4 h-4" aria-hidden="true" />, href: '/services/data-analytics-ai' },
    { name: 'Automation & Integration', icon: <Zap className="w-4 h-4" aria-hidden="true" />, href: '/services/automation-integration' },
    { name: 'SEO & Digital Marketing', icon: <Search className="w-4 h-4" aria-hidden="true" />, href: '/services/seo-optimization' },
  ];

  const quickLinks = [
    { name: 'Nairobi Software Studio', href: '/locations/nairobi' },
    { name: 'Case Studies', href: '/case-studies' },
    { name: '2026 Pricing (KES / USD)', href: '/pricing' },
    { name: 'NGO & M&E Software', href: '/ngo' },
    { name: 'Fixed-Price Sprints', href: '/offers' },
    { name: 'Free 48-Hr Site Audit', href: '/free-technical-audit' },
    { name: 'Engineering Tools', href: '/tools' },
    { name: 'Blog & Guides', href: '/blog' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: <Linkedin className="w-5 h-5" aria-hidden="true" />, href: BUSINESS_INFO.socialProfiles.linkedin },
    { name: 'Instagram', icon: <Instagram className="w-5 h-5" aria-hidden="true" />, href: BUSINESS_INFO.socialProfiles.instagram },
    { name: 'X (Twitter)', icon: <Twitter className="w-5 h-5" aria-hidden="true" />, href: BUSINESS_INFO.socialProfiles.twitter },
    { name: 'WhatsApp', icon: <MessageCircle className="w-5 h-5" aria-hidden="true" />, href: BUSINESS_INFO.socialProfiles.whatsapp },
  ];

  const kenyaSolutionLinks = [
    { label: 'Websites by Industry', href: '/website-design' },
    { label: 'SACCO Software Kenya', href: '/solutions/sacco-software-kenya' },
    { label: 'E-Commerce Platforms', href: '/services/ecommerce-platforms' },
    { label: 'Multi-Vendor Marketplaces Nairobi', href: '/multi-vendor-ecommerce-platform-developer-nairobi' },
    { label: 'FinTech Engineering', href: '/hire-fintech-developers' },
    { label: 'Power BI Dashboards', href: '/power-bi-development-company' },
    { label: 'Website Cost Kenya', href: '/pricing/website' },
    { label: 'All East Africa Locations', href: '/locations' },
  ];

  return (
    <footer className="bg-[#1C1C1C] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative w-48 h-10">
                <Image
                  src="/images/branding/logo-navbar.png"
                  alt="BitWorks Tech — Nairobi Software Development Company"
                  fill
                  sizes="192px"
                  className="object-contain object-left brightness-0 invert"
                />
              </div>
            </div>

            <p className="text-gray-300 mb-6 leading-relaxed text-sm">
              Nairobi software development company building fast business websites, custom software, mobile apps, M-Pesa Daraja &amp; KRA eTIMS integrations, and NGO M&amp;E systems with 100% client source-code ownership.
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="w-4 h-4 text-[#00C896] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${BUSINESS_INFO.telephoneRaw}`}
                  aria-label={`Call BitWorks at ${BUSINESS_INFO.telephoneFormatted}`}
                  onClick={() => trackEvent('tel_click', { location: 'footer', source_page: pathname || '/' })}
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS_INFO.telephoneFormatted}
                </a>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="w-4 h-4 text-[#00C896] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  aria-label={`Email BitWorks at ${BUSINESS_INFO.email}`}
                  onClick={() => trackEvent('email_click', { location: 'footer', source_page: pathname || '/' })}
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="w-4 h-4 text-[#00C896] shrink-0" aria-hidden="true" />
                <Link href="/locations/nairobi" className="hover:text-white transition-colors">
                  {BUSINESS_INFO.address.displayAddress}
                </Link>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Our Services</h3>
            <ul className="space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className={`flex items-center space-x-2 py-0.5 transition-colors ${
                      isActive(service.href) ? 'text-[#00C896]' : 'text-gray-300 hover:text-[#00C896]'
                    }`}
                    aria-current={isActive(service.href) ? 'page' : undefined}
                  >
                    {service.icon}
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`inline-block py-0.5 transition-colors ${
                      isActive(link.href) ? 'text-[#00C896]' : 'text-gray-300 hover:text-[#00C896]'
                    }`}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h3 className="text-lg font-bold mb-6">Stay Connected</h3>

            {/* Newsletter Signup */}
            <div className="mb-6">
              <p className="text-gray-300 text-sm mb-4">
                Practical Kenya software engineering notes, M-Pesa/eTIMS updates, and technical guides.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="space-y-2" aria-label="Newsletter Subscription">
                <div className="flex">
                  <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address for newsletter"
                    className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[#00C896]"
                  />
                  <input
                    type="text"
                    name="website_url"
                    value={newsletterHp}
                    onChange={(e) => setNewsletterHp(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />
                  <button
                    type="submit"
                    disabled={newsletterStatus === 'submitting'}
                    aria-label="Subscribe to newsletter"
                    className="bg-[#0047AB] px-4 py-2 rounded-r-lg hover:bg-[#003A8A] disabled:opacity-60 transition-colors focus:outline-none focus:ring-2 focus:ring-[#00C896]"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                {newsletterFeedback && (
                  <p
                    role="status"
                    className={`text-xs ${newsletterStatus === 'success' ? 'text-[#00C896]' : 'text-red-400'}`}
                  >
                    {newsletterFeedback}
                  </p>
                )}
              </form>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-gray-300 text-sm mb-4">Follow {BUSINESS_INFO.legalName}</p>
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow BitWorks on ${social.name}`}
                    onClick={() => {
                      if (social.name === 'WhatsApp') {
                        trackEvent('whatsapp_click', { location: 'footer_social', source_page: pathname || '/' });
                      }
                    }}
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#0047AB] transition-colors focus:outline-none focus:ring-2 focus:ring-[#00C896]"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Focused Key Kenya Solutions Bar */}
      <div className="border-t border-gray-800 bg-[#161616]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-gray-400">
            <span className="font-bold text-[#E5A83B] uppercase tracking-wider shrink-0">Key Kenya Solutions:</span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-gray-300">
              {kenyaSolutionLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-1.5 inline-block hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2021 – 2026 {BUSINESS_INFO.legalName}. All rights reserved.
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-white transition-colors">
                Cookie Policy
              </Link>
              <a href="/sitemap-index.xml" className="text-gray-400 hover:text-white transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={BUSINESS_INFO.socialProfiles.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with BitWorks on WhatsApp"
        onClick={() => trackEvent('whatsapp_click', { location: 'floating_button', source_page: pathname || '/' })}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 z-50 focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
      >
        <MessageCircle className="w-6 h-6 text-white" aria-hidden="true" />
      </motion.a>
    </footer>
  );
}
