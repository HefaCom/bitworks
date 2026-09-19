'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { useHydration } from '../hooks/useHydration';
import { initAnalytics } from '../../lib/firebase';
import { BUSINESS_INFO } from '../../lib/business-info';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  MessageCircle,
  Calendar,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

const contactInfoCards = [
  {
    icon: <Phone className="w-6 h-6" />,
    title: 'Phone / WhatsApp',
    details: BUSINESS_INFO.telephoneFormatted,
    description: 'Call or WhatsApp for direct assistance',
    action: `tel:${BUSINESS_INFO.telephoneRaw}`,
    isLink: true,
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: 'Email',
    details: BUSINESS_INFO.email,
    description: 'Send us an inquiry anytime',
    action: `mailto:${BUSINESS_INFO.email}`,
    isLink: true,
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: 'Nairobi Office',
    details: BUSINESS_INFO.address.displayAddress,
    description: 'Visit our office in Westlands',
    action: 'https://maps.google.com/?q=Westlands,+Nairobi,+Kenya',
    isLink: true,
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: 'Business Hours',
    details: 'Mon – Fri: 8:30 AM – 5:30 PM',
    description: 'Saturday: 9:00 AM – 1:00 PM (EAT)',
    action: '',
    isLink: false,
  },
];

const servicesList = [
  'Web & Mobile Development',
  'Data Analytics & AI',
  'Influencer Campaign Systems',
  'Automation & Integration',
  'SEO & Digital Marketing',
  'Custom Enterprise Engineering',
];

const budgetRanges = [
  'Under KSh 50,000',
  'KSh 50,000 – 150,000',
  'KSh 150,000 – 500,000',
  'KSh 500,000+',
  'Not sure yet',
];

export default function ContactClient() {
  const isHydrated = useHydration();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    message: '',
    timeline: '',
    website_url: '', // Honeypot
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    initAnalytics();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const resData = await response.json();

      if (!response.ok || !resData.success) {
        throw new Error(resData.error || 'Failed to submit inquiry.');
      }

      setIsSubmitted(true);

      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          service: '',
          budget: '',
          message: '',
          timeline: '',
          website_url: '',
        });
      }, 5000);
    } catch (error: any) {
      console.error('Failed to submit inquiry:', error);
      setSubmitError(error.message || 'Something went wrong. Please reach out to us directly on WhatsApp (+254 707 615 535).');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const staggerContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="min-h-screen mt-20">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 bg-gradient-to-br from-[#0047AB] to-[#00C896] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-white mb-6">
                Let&apos;s Build Something <span className="text-[#FFD700]">Exceptional</span>
              </h1>
              <p className="text-lg sm:text-xl text-white/90 leading-relaxed font-light mb-8">
                Ready to transform your business with cutting-edge digital solutions? Get a detailed consultation and proposal from our Nairobi engineering team.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-white/80">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD700]" />
                  <span>Free Initial Strategy Session</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD700]" />
                  <span>Response in Under 2 Hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD700]" />
                  <span>No Upfront Obligation</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {contactInfoCards.map((info, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center group"
                >
                  {info.isLink ? (
                    <a
                      href={info.action}
                      target={info.action.startsWith('http') ? '_blank' : undefined}
                      rel={info.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="block p-6 bg-gray-50 rounded-2xl hover:bg-[#0047AB] hover:text-white transition-all duration-300 transform hover:-translate-y-1 h-full shadow-sm hover:shadow-md"
                    >
                      <div className="w-14 h-14 bg-gradient-to-r from-[#0047AB] to-[#00C896] rounded-full flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        {info.icon}
                      </div>
                      <h3 className="text-lg font-bold text-[#1C1C1C] group-hover:text-white mb-1">
                        {info.title}
                      </h3>
                      <div className="text-[#0047AB] group-hover:text-[#FFD700] font-semibold mb-2 text-sm">
                        {info.details}
                      </div>
                      <p className="text-gray-600 group-hover:text-white/80 text-xs">
                        {info.description}
                      </p>
                    </a>
                  ) : (
                    <div className="block p-6 bg-gray-50 rounded-2xl h-full shadow-sm">
                      <div className="w-14 h-14 bg-gradient-to-r from-[#0047AB] to-[#00C896] rounded-full flex items-center justify-center text-white mx-auto mb-4">
                        {info.icon}
                      </div>
                      <h3 className="text-lg font-bold text-[#1C1C1C] mb-1">
                        {info.title}
                      </h3>
                      <div className="text-[#0047AB] font-semibold mb-2 text-sm">
                        {info.details}
                      </div>
                      <p className="text-gray-600 text-xs">
                        {info.description}
                      </p>
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Contact Form & Side Panels */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Form Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-gray-100"
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1C1C1C] mb-2">
                  Request a Free Consultation
                </h2>
                <p className="text-gray-600 mb-8 text-sm">
                  Tell us about your project goals. We will analyze your requirements and get back to you with a clear roadmap and quotation.
                </p>

                {isSubmitted ? (
                  <div className="text-center py-12 bg-green-50 rounded-2xl border border-green-100 p-8">
                    <CheckCircle className="w-16 h-16 text-[#00C896] mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-[#1C1C1C] mb-2">
                      Inquiry Received!
                    </h3>
                    <p className="text-gray-700 mb-4">
                      Thank you for reaching out. We have logged your request and our engineering team will respond within 2 hours during business hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Honeypot Field (invisible to normal users, traps spam bots) */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website_url">Leave this field blank</label>
                      <input
                        type="text"
                        id="website_url"
                        name="website_url"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.website_url}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0047AB] focus:border-transparent text-gray-900"
                          placeholder="e.g. Hezron Mwangi"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0047AB] focus:border-transparent text-gray-900"
                          placeholder="name@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0047AB] focus:border-transparent text-gray-900"
                          placeholder="+254 700 000 000"
                        />
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                          Company / Organization (Optional)
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0047AB] focus:border-transparent text-gray-900"
                          placeholder="Your business name"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                          Primary Service Needed (Optional)
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0047AB] focus:border-transparent text-gray-900 bg-white"
                        >
                          <option value="">Select a service category</option>
                          {servicesList.map((service, index) => (
                            <option key={index} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="budget" className="block text-sm font-semibold text-gray-700 mb-2">
                          Estimated Budget (Optional)
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0047AB] focus:border-transparent text-gray-900 bg-white"
                        >
                          <option value="">Select a budget range</option>
                          {budgetRanges.map((range, index) => (
                            <option key={index} value={range}>
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                        What do you need? (Project Details) *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0047AB] focus:border-transparent text-gray-900"
                        placeholder="Tell us what you want to build, current challenges, timelines, or specific feature requirements..."
                      />
                    </div>

                    {submitError && (
                      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                        {submitError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#0047AB] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#003A8A] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Submit Inquiry</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </motion.div>

              {/* Side Panels: Direct Actions & Verified Location */}
              <div className="space-y-8">
                {/* Instant Actions */}
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                  <h3 className="text-xl font-bold text-[#1C1C1C] mb-4">
                    Fastest Ways to Reach Us
                  </h3>

                  <div className="space-y-4">
                    <a
                      href={`https://wa.me/254707615535?text=Hello%20BitWorks%2C%20I%20would%20like%20to%20discuss%20a%20project`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 p-4 bg-[#25D366] text-white rounded-2xl hover:bg-[#20BA5A] transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      <MessageCircle className="w-6 h-6 flex-shrink-0" />
                      <div>
                        <div className="font-bold">WhatsApp Direct Chat</div>
                        <div className="text-xs opacity-90">Instant response from our team</div>
                      </div>
                      <ArrowRight className="w-5 h-5 ml-auto flex-shrink-0" />
                    </a>

                    <a
                      href="https://cal.com/bitworkske"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 p-4 bg-[#0047AB] text-white rounded-2xl hover:bg-[#003A8A] transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      <Calendar className="w-6 h-6 flex-shrink-0" />
                      <div>
                        <div className="font-bold">Schedule a Video Strategy Session</div>
                        <div className="text-xs opacity-90">Book a 30-min discovery call</div>
                      </div>
                      <ArrowRight className="w-5 h-5 ml-auto flex-shrink-0" />
                    </a>

                    <a
                      href={`tel:${BUSINESS_INFO.telephoneRaw}`}
                      className="flex items-center space-x-3 p-4 bg-gray-100 text-gray-800 rounded-2xl hover:bg-gray-200 transition-all duration-300"
                    >
                      <Phone className="w-6 h-6 flex-shrink-0 text-[#0047AB]" />
                      <div>
                        <div className="font-bold">Direct Phone Call</div>
                        <div className="text-xs text-gray-600">{BUSINESS_INFO.telephoneFormatted}</div>
                      </div>
                      <ArrowRight className="w-5 h-5 ml-auto flex-shrink-0 text-gray-400" />
                    </a>
                  </div>
                </div>

                {/* Map & Office Address */}
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 overflow-hidden">
                  <h3 className="text-xl font-bold text-[#1C1C1C] mb-2 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#0047AB]" />
                    <span>Our Nairobi Office</span>
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {BUSINESS_INFO.address.displayAddress}
                  </p>
                  <div className="rounded-2xl overflow-hidden h-56 border border-gray-200 mb-4">
                    <iframe
                      title="BitWorks Nairobi Office Map"
                      src="https://www.google.com/maps?q=Westlands,+Nairobi,+Kenya&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <a
                    href="https://maps.google.com/?q=Westlands,+Nairobi,+Kenya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0047AB] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
