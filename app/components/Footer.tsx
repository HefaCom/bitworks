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
  Users,
  Search
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { trackEvent, captureAttributionParams } from '../../lib/analytics';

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
      const data = await res.json().catch(() => null);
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
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const services = [
    { name: 'Custom Software', icon: <Globe className="w-4 h-4" />, href: '/services/custom-software-development' },
    { name: 'Mobile Apps', icon: <Smartphone className="w-4 h-4" />, href: '/services/mobile-app-development' },
    { name: 'Data Analytics & AI', icon: <BarChart3 className="w-4 h-4" />, href: '/services/data-analytics-ai' },
    { name: 'Influencer Systems', icon: <Users className="w-4 h-4" />, href: '/services/influencer-campaign-systems' },
    { name: 'Automation', icon: <Search className="w-4 h-4" />, href: '/services/automation-integration' },
    { name: 'SEO & Marketing', icon: <Search className="w-4 h-4" />, href: '/services/seo-optimization' },
  ];

  const quickLinks = [
    { name: 'NGO & M&E Software', href: '/ngo' },
    { name: 'Fixed-Price Sprints', href: '/offers' },
    { name: 'Solutions Directory', href: '/solutions' },
    { name: 'Free 48-Hr Audit', href: '/free-technical-audit' },
    { name: 'Outcomes & Reviews', href: '/reviews' },
    { name: 'Kenya Locations', href: '/locations' },
    { name: 'Websites by Industry', href: '/website-design' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Blog & Guides', href: '/blog' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: <Linkedin className="w-5 h-5" />, href: 'https://www.linkedin.com/company/bitworkske/?viewAsMember=true' },
    { name: 'Instagram', icon: <Instagram className="w-5 h-5" />, href: 'https://www.instagram.com/bitworkske/' },
    { name: 'Twitter', icon: <Twitter className="w-5 h-5" />, href: 'https://x.com/bitworkske' },
    { name: 'WhatsApp', icon: <MessageCircle className="w-5 h-5" />, href: 'https://wa.me/254707615535' }
  ];

  return (
    <footer className="bg-[#1C1C1C] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {/* Company Info */}
          <motion.div variants={fadeInUp} className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative w-48 h-10">
                <Image
                  src="/images/branding/logo-navbar.png"
                  alt="BitWorks"
                  fill
                  className="object-contain object-left brightness-0 invert"
                />
              </div>
            </div>

            <p className="text-gray-300 mb-6 leading-relaxed">
              Turning ideas into digital reality. We help businesses, startups, and creators digitize, scale, and grow through smart technology and data-driven innovation.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="w-4 h-4 text-[#00C896]" />
                <span>
                  <a
                    href="tel:+254707615535"
                    aria-label="Call BitWorks at +254 707 615 535"
                    onClick={() => trackEvent('tel_click', { location: 'footer', source_page: pathname || '/' })}
                  >
                    +254 707 615 535
                  </a>
                </span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="w-4 h-4 text-[#00C896]" />
                <span><a href="mailto:hello@bitworkske.com" aria-label="Email BitWorks at hello@bitworkske.com">hello@bitworkske.com</a></span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="w-4 h-4 text-[#00C896]" />
                <span>Nairobi, Kenya</span>
              </div>
            </div>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-lg font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link href={service.href} className={`flex items-center space-x-2 transition-colors ${isActive(service.href) ? 'text-[#00C896]' : 'text-gray-300 hover:text-[#00C896]'}`} aria-current={isActive(service.href) ? 'page' : undefined}>
                    {service.icon}
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className={`transition-colors ${isActive(link.href) ? 'text-[#00C896]' : 'text-gray-300 hover:text-[#00C896]'}`} aria-current={isActive(link.href) ? 'page' : undefined}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter & Social */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-lg font-bold mb-6">Stay Connected</h3>

            {/* Newsletter Signup */}
            <div className="mb-6">
              <p className="text-gray-300 text-sm mb-4">
                Get the latest insights on digital transformation and technology.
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
                  {/* Honeypot field for spam protection */}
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
                    <ArrowRight className="w-4 h-4" />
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
              <p className="text-gray-300 text-sm mb-4">Follow us</p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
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
          </motion.div>
        </motion.div>
      </div>

      {/* Popular Business Websites Links Bar */}
      <div className="border-t border-gray-800 bg-[#161616]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-gray-400">
            <span className="font-bold text-[#E5A83B] uppercase tracking-wider">Websites by Business:</span>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-gray-300">
              <Link href="/website-design/plumbers" className="py-1.5 inline-block hover:text-white transition-colors">Plumbers</Link>
              <span aria-hidden="true">•</span>
              <Link href="/website-design/electricians" className="py-1.5 inline-block hover:text-white transition-colors">Electricians</Link>
              <span aria-hidden="true">•</span>
              <Link href="/website-design/cleaning-companies" className="py-1.5 inline-block hover:text-white transition-colors">Cleaning</Link>
              <span aria-hidden="true">•</span>
              <Link href="/website-design/pest-control" className="py-1.5 inline-block hover:text-white transition-colors">Pest Control</Link>
              <span aria-hidden="true">•</span>
              <Link href="/website-design/solar-companies" className="py-1.5 inline-block hover:text-white transition-colors">Solar</Link>
              <span aria-hidden="true">•</span>
              <Link href="/website-design/hvac-companies" className="py-1.5 inline-block hover:text-white transition-colors">HVAC</Link>
              <span aria-hidden="true">•</span>
              <Link href="/website-design/roofing-contractors" className="py-1.5 inline-block hover:text-white transition-colors">Roofing</Link>
              <span aria-hidden="true">•</span>
              <Link href="/website-design/borehole-drilling" className="py-1.5 inline-block hover:text-white transition-colors">Borehole</Link>
              <span aria-hidden="true">•</span>
              <Link href="/website-design/cctv-security" className="py-1.5 inline-block hover:text-white transition-colors">CCTV & Security</Link>
              <span aria-hidden="true">•</span>
              <Link href="/website-design/moving-companies" className="py-1.5 inline-block hover:text-white transition-colors">Movers</Link>
              <span aria-hidden="true">•</span>
              <Link href="/website-design/real-estate" className="py-1.5 inline-block hover:text-white transition-colors">Real Estate</Link>
              <span aria-hidden="true">•</span>
              <Link href="/website-design/dental-clinics" className="py-1.5 inline-block hover:text-white transition-colors">Dental</Link>
              <span aria-hidden="true">•</span>
              <Link href="/website-design/private-schools" className="py-1.5 inline-block hover:text-white transition-colors">Schools</Link>
              <span aria-hidden="true">•</span>
              <Link href="/website-design/hotels" className="py-1.5 inline-block hover:text-white transition-colors">Hotels</Link>
              <span aria-hidden="true">•</span>
              <Link href="/website-design/restaurants" className="py-1.5 inline-block hover:text-white transition-colors">Restaurants</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2021 - {" "}{new Date().getFullYear()}{" "}
              BitWorks. All rights reserved.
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
        href="https://wa.me/254707615535"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with BitWorks on WhatsApp"
        onClick={() => trackEvent('whatsapp_click', { location: 'floating_button', source_page: pathname || '/' })}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 z-50 focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
      >
        <MessageCircle className="w-6 h-6 text-white" aria-hidden="true" />
      </motion.a>
    </footer>
  );
}

