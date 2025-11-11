'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { useHydration } from '../hooks/useHydration';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Send,
  CheckCircle,
  MessageCircle,
  Calendar,
  ArrowRight
} from 'lucide-react';

const contactInfo = [
  {
    icon: <Phone className="w-6 h-6" />,
    title: 'Phone',
    details: '+254 707 615 535',
    description: 'Call us for immediate assistance',
    action: 'tel:+254707615535'
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: 'Email',
    details: 'hello@bitworkske.com',
    description: 'Send us an email anytime',
    action: 'mailto:hello@bitworkske.com'
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: 'Office',
    details: 'Nairobi, Kenya',
    description: 'Visit our office in Nairobi',
    action: '#'
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: 'Hours',
    details: 'Mon - Fri: 8AM - 6PM',
    description: 'EAT (East Africa Time)',
    action: '#'
  }
];

const services = [
  'Web Development',
  'Mobile App Development',
  'Data Analytics & AI',
  'Influencer Systems',
  'Automation & Integration',
  'Consulting',
  'Other'
];

export default function ContactPage() {
  const isHydrated = useHydration();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    message: '',
    timeline: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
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
        timeline: ''
      });
    }, 3000);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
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

  return (
    <div className="min-h-screen mt-20">
      <Navigation />
      
      <main>
                {/* Hero Section */}
                <section className="pt-20 pb-16 bg-gradient-to-br from-[#0047AB] to-[#00C896] text-white">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                      {/* Left Side - Content */}
                      <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-6 sm:space-y-8 text-center lg:text-left"
                      >
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight px-4 sm:px-0">
                          Get In <span className="text-[#FFD700]">Touch</span>
                        </h1>
                        <p className="text-lg sm:text-xl md:text-2xl text-white/90 leading-relaxed px-4 sm:px-0 max-w-2xl mx-auto lg:mx-0">
                          Ready to transform your business? Let's discuss your project and create something amazing together.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start px-4 sm:px-0">
                          <button className="bg-[#FFD700] text-[#1C1C1C] px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-[#E6C200] transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto">
                            <span>Start Project</span>
                            <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                          </button>
                          <button className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-white hover:text-[#0047AB] transition-colors text-center w-full sm:w-auto">
                            Call Us Now
                          </button>
                        </div>
                      </motion.div>

                      {/* Right Side - Visual - Desktop Only */}
                      <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden lg:block"
                      >
                        <div className="relative">
                          {/* Background Circle */}
                          <motion.div
                            className="absolute inset-0 w-full h-full"
                            animate={isHydrated ? { rotate: 360 } : { rotate: 0 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                          >
                            <div className="w-full h-full border-4 border-white/20 rounded-full"></div>
                          </motion.div>

                          {/* Contact Methods Grid */}
                          <div className="relative z-10 grid grid-cols-2 gap-4 p-8">
                            <motion.div
                              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.3 }}
                            >
                              <Phone className="w-8 h-8 text-[#FFD700] mx-auto mb-2" />
                              <p className="text-white text-sm font-medium">Call Us</p>
                            </motion.div>
                            <motion.div
                              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.3 }}
                            >
                              <Mail className="w-8 h-8 text-[#00C896] mx-auto mb-2" />
                              <p className="text-white text-sm font-medium">Email Us</p>
                            </motion.div>
                            <motion.div
                              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.3 }}
                            >
                              <Calendar className="w-8 h-8 text-[#FF6B6B] mx-auto mb-2" />
                              <p className="text-white text-sm font-medium">Schedule</p>
                            </motion.div>
                            <motion.div
                              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.3 }}
                            >
                              <MessageCircle className="w-8 h-8 text-[#FFD700] mx-auto mb-2" />
                              <p className="text-white text-sm font-medium">Chat</p>
                            </motion.div>
                          </div>

                          {/* Floating Elements */}
                          <motion.div
                            className="absolute -top-4 -right-4 w-16 h-16 bg-[#FFD700] rounded-full flex items-center justify-center shadow-lg"
                            animate={isHydrated ? {
                              y: [0, -10, 0],
                              scale: [1, 1.1, 1]
                            } : { y: 0, scale: 1 }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <Phone className="w-8 h-8 text-[#1C1C1C]" />
                          </motion.div>

                          <motion.div
                            className="absolute -bottom-4 -left-4 w-12 h-12 bg-[#00C896] rounded-full flex items-center justify-center shadow-lg"
                            animate={isHydrated ? {
                              y: [0, 10, 0],
                              scale: [1, 1.1, 1]
                            } : { y: 0, scale: 1 }}
                            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                          >
                            <Mail className="w-6 h-6 text-white" />
                          </motion.div>
                        </div>
                      </motion.div>

                      {/* Mobile Visual - Simple floating elements */}
                      <motion.div
                        className="relative lg:hidden flex justify-center items-center py-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                      >
                        <div className="relative w-64 h-64 flex items-center justify-center">
                          {/* Mobile Background Circle */}
                          <motion.div
                            className="absolute inset-0 w-full h-full"
                            animate={isHydrated ? { rotate: 360 } : { rotate: 0 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                          >
                            <div className="w-full h-full border-2 border-white/20 rounded-full"></div>
                          </motion.div>

                          {/* Mobile Central Visual */}
                          <div className="relative z-10 w-48 h-48 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <div className="w-32 h-32 bg-gradient-to-br from-[#FFD700]/20 to-[#00C896]/20 rounded-full flex items-center justify-center">
                              <Phone className="w-16 h-16 text-white/80" />
                            </div>
                          </div>

                          {/* Mobile Floating Elements */}
                          <motion.div
                            className="absolute -top-2 -right-2 w-12 h-12 bg-[#FFD700] rounded-full flex items-center justify-center shadow-lg"
                            animate={isHydrated ? { 
                              y: [0, -8, 0],
                              scale: [1, 1.1, 1]
                            } : { y: 0, scale: 1 }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <Phone className="w-6 h-6 text-[#1C1C1C]" />
                          </motion.div>

                          <motion.div
                            className="absolute -bottom-2 -left-2 w-10 h-10 bg-[#00C896] rounded-full flex items-center justify-center shadow-lg"
                            animate={isHydrated ? { 
                              y: [0, 8, 0],
                              scale: [1, 1.1, 1]
                            } : { y: 0, scale: 1 }}
                            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                          >
                            <Mail className="w-5 h-5 text-white" />
                          </motion.div>

                          {/* Mobile Contact Indicators */}
                          <motion.div
                            className="absolute top-4 -left-4 bg-white/95 rounded-xl p-3 shadow-lg max-w-[200px] backdrop-blur-sm"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 1 }}
                          >
                            <div className="flex items-center space-x-1 mb-1">
                              <Phone className="w-3 h-3 text-[#FFD700]" />
                              <Mail className="w-3 h-3 text-[#00C896]" />
                              <Calendar className="w-3 h-3 text-[#FF6B6B]" />
                            </div>
                            <p className="text-xs text-gray-700 font-medium">Contact Us</p>
                          </motion.div>

                          <motion.div
                            className="absolute bottom-4 -right-4 bg-[#FFD700] rounded-xl p-3 shadow-lg max-w-[180px]"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 1.5 }}
                          >
                            <div className="flex items-center space-x-1">
                              <MessageCircle className="w-3 h-3 text-[#1C1C1C]" />
                              <span className="text-xs font-bold text-[#1C1C1C]">Chat</span>
                            </div>
                            <p className="text-xs text-[#1C1C1C] mt-0.5">24/7 Support</p>
                          </motion.div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </section>

        {/* Contact Info */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center group"
                >
                  <a
                    href={info.action}
                    className="block p-6 bg-gray-50 rounded-2xl hover:bg-[#0047AB] hover:text-white transition-all duration-300 transform hover:-translate-y-2"
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-[#0047AB] to-[#00C896] rounded-full flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      {info.icon}
                    </div>
                    
                    <h3 className="text-lg font-bold text-[#1C1C1C] group-hover:text-white mb-2">
                      {info.title}
                    </h3>
                    
                    <div className="text-[#0047AB] group-hover:text-white font-medium mb-2">
                      {info.details}
                    </div>
                    
                    <p className="text-gray-600 group-hover:text-white/80 text-sm">
                      {info.description}
                    </p>
                  </a>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-6">
                Start Your Project
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Fill out the form below and we'll get back to you within 24 hours to discuss your project requirements.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-[#00C896] mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-[#1C1C1C] mb-2">
                      Thank You!
                    </h3>
                    <p className="text-gray-600 mb-6">
                      We've received your message and will get back to you within 24 hours.
                    </p>
                    <div className="w-8 h-8 border-4 border-[#0047AB] border-t-transparent rounded-full animate-spin mx-auto"></div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0047AB] focus:border-transparent"
                          placeholder="Your full name"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0047AB] focus:border-transparent"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0047AB] focus:border-transparent"
                          placeholder="+254 700 000 000"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                          Company
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0047AB] focus:border-transparent"
                          placeholder="Your company name"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                          Service Needed *
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0047AB] focus:border-transparent"
                        >
                          <option value="">Select a service</option>
                          {services.map((service, index) => (
                            <option key={index} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                          Budget Range
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0047AB] focus:border-transparent"
                        >
                          <option value="">Select budget range</option>
                          <option value="under-10k">Under $10,000</option>
                          <option value="10k-25k">$10,000 - $25,000</option>
                          <option value="25k-50k">$25,000 - $50,000</option>
                          <option value="50k-100k">$50,000 - $100,000</option>
                          <option value="over-100k">Over $100,000</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-2">
                        Project Timeline
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0047AB] focus:border-transparent"
                      >
                        <option value="">Select timeline</option>
                        <option value="asap">ASAP</option>
                        <option value="1-month">Within 1 month</option>
                        <option value="2-3-months">2-3 months</option>
                        <option value="3-6-months">3-6 months</option>
                        <option value="6-months-plus">6+ months</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Project Details *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0047AB] focus:border-transparent"
                        placeholder="Tell us about your project, goals, and any specific requirements..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#0047AB] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#003A8A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </motion.div>

              {/* Map & Additional Info */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                {/* Map */}
                <div className="rounded-2xl overflow-hidden h-64">
                  <iframe
                    title="Nairobi Office Map"
                    src="https://www.google.com/maps?q=Westlands,+Nairobi,+Kenya&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-[#1C1C1C] mb-4">
                    Quick Actions
                  </h3>
                  
                  <div className="space-y-4">
                    <a
                      href="https://wa.me/254707615535"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 p-4 bg-[#25D366] text-white rounded-lg hover:bg-[#20BA5A] transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <div>
                        <div className="font-medium">WhatsApp Chat</div>
                        <div className="text-sm opacity-90">Get instant support</div>
                      </div>
                      <ArrowRight className="w-4 h-4 ml-auto" />
                    </a>

                    <a
                      href="#"
                      className="flex items-center space-x-3 p-4 bg-[#0047AB] text-white rounded-lg hover:bg-[#003A8A] transition-colors"
                    >
                      <Calendar className="w-5 h-5" />
                      <div>
                        <div className="font-medium">Schedule a Call</div>
                        <div className="text-sm opacity-90">Book a consultation</div>
                      </div>
                      <ArrowRight className="w-4 h-4 ml-auto" />
                    </a>

                    <a
                      href="mailto:hello@bitworkske.com"
                      className="flex items-center space-x-3 p-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                      <div>
                        <div className="font-medium">Email Us</div>
                        <div className="text-sm opacity-70">hello@bitworkske.com</div>
                      </div>
                      <ArrowRight className="w-4 h-4 ml-auto" />
                    </a>
                  </div>
                </div>

                {/* Response Time */}
                <div className="bg-gradient-to-r from-[#0047AB] to-[#00C896] rounded-2xl p-6 text-white">
                  <h3 className="text-xl font-bold mb-4">
                    Response Time
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5" />
                      <div>
                        <div className="font-medium">Email Response</div>
                        <div className="text-sm opacity-90">Within 24 hours</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MessageCircle className="w-5 h-5" />
                      <div>
                        <div className="font-medium">WhatsApp</div>
                        <div className="text-sm opacity-90">Within 2 hours</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5" />
                      <div>
                        <div className="font-medium">Phone Calls</div>
                        <div className="text-sm opacity-90">Business hours only</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
