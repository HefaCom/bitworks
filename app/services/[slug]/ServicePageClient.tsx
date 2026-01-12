'use client';

import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Lightbulb, HelpCircle, DollarSign, Star, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import { useHydration } from '../../hooks/useHydration';
import { useState } from 'react';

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
  subServices?: {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
  }[];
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
      <section className={`pt-20 pb-16 bg-gradient-to-br ${service.color} text-white mt-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Side - Content */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                <Star className="w-4 h-4 text-[#FFD700]" strokeWidth={3} />
                <span className="text-sm font-bold tracking-wide text-white">#1 Rated Digital Service in Kenya</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
                {service.title}
                <span className="block text-[#FFD700] text-3xl sm:text-4xl mt-2 font-medium opacity-90">
                  Built for Growth & ROI
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-white/90 leading-relaxed max-w-xl">
                {service.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-center justify-start pt-4">
                <div className="w-full sm:w-auto">
                  <a
                    href="/contact"
                    className="w-full bg-[#FFD700] hover:bg-[#E6C200] text-[#1C1C1C] px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] transform hover:scale-105"
                  >
                    <span>Get Free Proposal</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>
                  <p className="text-xs text-white/70 text-center mt-2 font-medium">Limited Strategy Sessions Available</p>
                </div>
                <a
                  href="/portfolio"
                  className="w-full sm:w-auto border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors text-center"
                >
                  View Case Studies
                </a>
              </div>

              <div className="flex items-center space-x-6 pt-4 border-t border-white/10">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600 bg-cover bg-center" style={{ backgroundImage: `url('https://i.pravatar.cc/100?img=${i + 10}')` }}></div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-[#0047AB] flex items-center justify-center text-xs font-bold text-white">50+</div>
                </div>
                <div>
                  <div className="flex items-center text-[#FFD700] space-x-1">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-sm text-white/80 font-medium">Trusted by 50+ Businesses</p>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Visual */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative">
                {/* Visual Background Blob */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/5 rounded-full blur-3xl"></div>

                {/* Glassmorphism Card */}
                <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-2xl flex items-center justify-center shadow-lg border-4 border-white/10 rotate-12">
                    {service.icon}
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center space-x-4 border-b border-white/10 pb-4">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-[#FFD700]" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg">Growth Focused</h3>
                        <p className="text-white/70 text-sm">Designed to convert</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 border-b border-white/10 pb-4">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                        <ShieldCheck className="w-6 h-6 text-[#00C896]" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg">Enterprise Security</h3>
                        <p className="text-white/70 text-sm">Bank-grade protection</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-blue-300" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg">Dedicated Support</h3>
                        <p className="text-white/70 text-sm">24/7 expert assistance</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Badges */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -bottom-8 -left-8 bg-white text-[#0047AB] px-6 py-3 rounded-full font-bold shadow-xl flex items-center space-x-2"
                >
                  <CheckCircle className="w-5 h-5 text-[#00C896]" />
                  <span>100% Satisfaction</span>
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
                  <DollarSign className="w-6 h-6 text-[#1C1C1C]" />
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
                    <CheckCircle className="w-3 h-3 text-[#FFD700]" />
                    <CheckCircle className="w-3 h-3 text-[#00C896]" />
                    <CheckCircle className="w-3 h-3 text-[#FF6B6B]" />
                  </div>
                  <p className="text-xs text-gray-700 font-medium">Key Features</p>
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
                  <p className="text-xs text-[#1C1C1C] mt-0.5">Professional Service</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>



      {/* Sub Services Selection (If Available) */}
      {
        service.subServices && (
          <section className="py-20 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 bg-gray-50 skew-y-3 transform origin-top-left -z-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-6">
                  Choose Your Path
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Specialized digital engineering teams for focused impact.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {service.subServices.map((sub, idx) => (
                  <motion.a
                    key={sub.id}
                    href={`/services/${sub.id}`}
                    initial={{ opacity: 0, x: idx === 0 ? -40 : 40 }}
                    whileInView={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="group block bg-white rounded-3xl p-10 shadow-xl border border-gray-100 hover:border-[#0047AB]/20 transition-all duration-300 hover:shadow-2xl"
                  >
                    <div className="w-16 h-16 bg-[#0047AB]/10 text-[#0047AB] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      {sub.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-[#1C1C1C] mb-4 group-hover:text-[#0047AB] transition-colors">
                      {sub.title}
                    </h3>
                    <p className="text-gray-600 mb-8 leading-relaxed">
                      {sub.description}
                    </p>
                    <div className="flex items-center text-[#0047AB] font-bold group-hover:translate-x-2 transition-transform duration-300">
                      <span>Explore {sub.title}</span>
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </section>
        )
      }

      {/* Detailed Description */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-6">
              What We Offer
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              {service.longDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Features */}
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
              Key Features
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We build solutions that are robust, scalable, and tailored to your business needs.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView={isHydrated ? "animate" : "initial"}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {service.features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md"
              >
                <CheckCircle className="w-6 h-6 text-[#00C896] flex-shrink-0" />
                <p className="text-lg text-gray-700">{feature}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Technologies Used */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-6">
              Technologies We Use
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Leveraging the latest and most robust technologies to build your digital future.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView={isHydrated ? "animate" : "initial"}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            {service.technologies.map((tech, index) => (
              <motion.span
                key={index}
                variants={fadeInUp}
                className="px-6 py-3 bg-[#0047AB] text-white rounded-full text-lg font-medium shadow-md"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Plans */}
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
              Flexible Pricing Plans
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose a plan that best fits your project scope and budget.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(service.pricing).map(([key, plan], index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 40 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 ${'popular' in plan && plan.popular ? 'ring-2 ring-[#0047AB] transform scale-105' : ''
                  }`}
              >
                {'popular' in plan && plan.popular && (
                  <div className="bg-[#0047AB] text-white text-center py-2 px-4 rounded-full text-sm font-bold mb-6 -mt-8">
                    Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-bold text-[#1C1C1C] mb-4">
                  {plan.name}
                </h3>
                <div className="text-5xl font-bold text-[#0047AB] mb-6">
                  {plan.price}
                  <span className="text-lg text-gray-500">/project</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-[#00C896] flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 px-6 rounded-lg font-bold transition-colors ${'popular' in plan && plan.popular
                  ? 'bg-[#0047AB] text-white hover:bg-[#003A8A]'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}>
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-6">
              Our Proven Methodology
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We follow a proven methodology to deliver exceptional results.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView={isHydrated ? "animate" : "initial"}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {service.process.map((step, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center"
              >
                <div className="w-16 h-16 bg-[#0047AB] rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  {step.icon}
                </div>
                <div className="text-2xl font-bold text-[#0047AB] mb-2">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-[#1C1C1C] mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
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
      <section className={`py-20 bg-gradient-to-br ${service.color} text-white`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your {service.title} Project?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let's discuss your vision and turn it into a digital reality.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-[#FFD700] text-[#1C1C1C] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#E6C200] transition-colors flex items-center justify-center space-x-2"
              >
                <DollarSign className="w-5 h-5" />
                <span>Get a Free Quote</span>
              </a>
              <a
                href="/portfolio"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#0047AB] transition-colors"
              >
                View Our Portfolio
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main >
  );
}