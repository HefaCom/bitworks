'use client';

import { motion } from 'framer-motion';
import { useHydration } from '../../hooks/useHydration';
import { useState } from 'react';
import { 
  Search, 
  ArrowRight, 
  CheckCircle, 
  DollarSign, 
  TrendingUp,
  Target,
  Globe,
  BarChart3,
  Users,
  Zap,
  Star,
  Award,
  Phone,
  MessageCircle,
  Clock,
  Shield,
  Eye,
  MousePointer,
  Filter,
  Activity,
  HelpCircle
} from 'lucide-react';

interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: React.ReactNode;
  features: string[];
  technologies: string[];
  color: string;
  bgColor: string;
  pricing: {
    basic: {
      name: string;
      price: string;
      features: string[];
    };
    professional: {
      name: string;
      price: string;
      features: string[];
      popular: boolean;
    };
    enterprise: {
      name: string;
      price: string;
      features: string[];
    };
  };
  process: {
    step: string;
    title: string;
    description: string;
    icon: React.ReactNode;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

interface ServicePageClientProps {
  service: Service;
}

export default function ServicePageClient({ service }: ServicePageClientProps) {
  const isHydrated = useHydration();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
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
    <main>
      {/* Hero Section */}
      <section className={`pt-20 pb-16 bg-gradient-to-br ${service.color} text-white`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Side - Content */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6 sm:space-y-8 text-center lg:text-left"
            >
              <div className={`w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-white/20 flex items-center justify-center text-white mx-auto lg:mx-0`}>
                {service.icon}
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight px-4 sm:px-0">
                {service.title}
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-white/90 leading-relaxed px-4 sm:px-0 max-w-2xl mx-auto lg:mx-0">
                {service.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start px-4 sm:px-0">
                <a
                  href="/contact"
                  className="bg-[#FFD700] text-[#1C1C1C] px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-[#E6C200] transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto"
                >
                  <span>Get Quote</span>
                  <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                </a>
                <a
                  href="/portfolio"
                  className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-white hover:text-[#0047AB] transition-colors text-center w-full sm:w-auto"
                >
                  View Portfolio
                </a>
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

                {/* SEO Features Grid */}
                <div className="relative z-10 grid grid-cols-2 gap-4 p-8">
                  {service.features.slice(0, 4).map((feature, index) => (
                    <motion.div
                      key={index}
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <CheckCircle className="w-8 h-8 text-[#FFD700] mx-auto mb-2" />
                      <p className="text-white text-sm font-medium">{feature}</p>
                    </motion.div>
                  ))}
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
                  <TrendingUp className="w-8 h-8 text-[#1C1C1C]" />
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 w-12 h-12 bg-[#00C896] rounded-full flex items-center justify-center shadow-lg"
                  animate={isHydrated ? { 
                    y: [0, 10, 0],
                    scale: [1, 1.1, 1]
                  } : { y: 0, scale: 1 }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                >
                  <CheckCircle className="w-6 h-6 text-white" />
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
                  <div className="w-32 h-32 bg-gradient-to-br from-[#FFD700]/20 to-white/20 rounded-full flex items-center justify-center">
                    {service.icon}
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
                  <TrendingUp className="w-6 h-6 text-[#1C1C1C]" />
                </motion.div>

                <motion.div
                  className="absolute -bottom-2 -left-2 w-10 h-10 bg-[#00C896] rounded-full flex items-center justify-center shadow-lg"
                  animate={isHydrated ? { 
                    y: [0, 8, 0],
                    scale: [1, 1.1, 1]
                  } : { y: 0, scale: 1 }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                >
                  <CheckCircle className="w-5 h-5 text-white" />
                </motion.div>

                {/* Mobile Service Indicators */}
                <motion.div
                  className="absolute top-4 -left-4 bg-white/95 rounded-xl p-3 shadow-lg max-w-[200px] backdrop-blur-sm"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 1 }}
                >
                  <div className="flex items-center space-x-1 mb-1">
                    <Search className="w-3 h-3 text-[#FFD700]" />
                    <Target className="w-3 h-3 text-[#00C896]" />
                    <TrendingUp className="w-3 h-3 text-[#FF6B6B]" />
                  </div>
                  <p className="text-xs text-gray-700 font-medium">SEO Services</p>
                </motion.div>

                <motion.div
                  className="absolute bottom-4 -right-4 bg-[#FFD700] rounded-xl p-3 shadow-lg max-w-[180px]"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 1.5 }}
                >
                  <div className="flex items-center space-x-1">
                    <ArrowRight className="w-3 h-3 text-[#1C1C1C]" />
                    <span className="text-xs font-bold text-[#1C1C1C]">Get Started</span>
                  </div>
                  <p className="text-xs text-[#1C1C1C] mt-0.5">Professional SEO</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detailed Description */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-6">
              Why Choose Our SEO Services?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {service.longDescription}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-[#1C1C1C] mb-6">Key Features</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-[#00C896] flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-[#1C1C1C] mb-6">Technologies We Use</h3>
                <div className="flex flex-wrap gap-3">
                  {service.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SEO Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-6">
              Our SEO Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a proven 6-step process to deliver exceptional SEO results for your business.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView={isHydrated ? "animate" : "initial"}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {service.process.map((step, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center group"
              >
                <div className="relative mb-6">
                  <div className={`w-20 h-20 bg-gradient-to-r ${service.color} rounded-full flex items-center justify-center text-white mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center text-[#1C1C1C] font-bold text-sm">
                    {step.step}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-[#1C1C1C] mb-4">
                  {step.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-6">
              SEO Pricing Plans
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect SEO package for your business needs and budget.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView={isHydrated ? "animate" : "initial"}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[service.pricing.basic, service.pricing.professional, service.pricing.enterprise].map((plan, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 ${
                  (plan as any).popular ? 'ring-2 ring-[#0047AB] scale-105' : ''
                }`}
              >
                {(plan as any).popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#0047AB] text-white px-6 py-2 rounded-full text-sm font-bold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-[#1C1C1C] mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline justify-center mb-2">
                    <span className="text-4xl font-bold text-[#0047AB]">{plan.price}</span>
                    <span className="text-gray-600 ml-1">{(plan as any).period}</span>
                  </div>
                  <p className="text-gray-600">{(plan as any).description}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-[#00C896] flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-full font-bold text-lg transition-all duration-300 ${
                  (plan as any).popular
                    ? 'bg-[#0047AB] text-white hover:bg-[#003A8A]'
                    : 'bg-gray-100 text-[#1C1C1C] hover:bg-gray-200'
                }`}>
                  Get Started
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Find answers to common questions about our {service.title} service.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {service.faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-sm"
              >
                <button
                  className="flex justify-between items-center w-full p-5 text-left font-semibold text-[#1C1C1C]"
                  onClick={() => toggleFaq(index)}
                >
                  <span>{faq.question}</span>
                  <HelpCircle className={`w-5 h-5 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-5 pb-5 text-gray-700 leading-relaxed"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0047AB] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Dominate Search Results?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let's discuss your SEO goals and create a custom strategy that drives more qualified traffic to your business.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-[#FFD700] text-[#1C1C1C] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#E6C200] transition-colors flex items-center justify-center space-x-2"
              >
                <Search className="w-5 h-5" />
                <span>Get Free SEO Audit</span>
              </a>
              <a
                href="/portfolio"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#0047AB] transition-colors"
              >
                View SEO Case Studies
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
