'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  Smartphone,
  BarChart3,
  Users,
  Zap,
  ArrowRight,
  X,
  CheckCircle,
  ExternalLink
} from 'lucide-react';
import Link from 'next/link';

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  benefits: string[];
  examples: string[];
  color: string;
  gradient: string;
  landingSlug: string;
}

const services: Service[] = [
  {
    id: 'web-mobile',
    title: 'Web & Mobile Apps',
    description: 'Modern, high-performance digital products built for scale. We integrate M-Pesa, card payments, and complex backends seamlessly.',
    icon: <Globe className="w-6 h-6" />,
    benefits: [
      'Responsive design for all devices',
      'M-Pesa and payment integrations',
      'SEO optimized for local search',
      'Fast loading and performance',
      'Scalable architecture'
    ],
    examples: [
      'E-commerce platforms',
      'Business websites',
      'Mobile apps (iOS & Android)',
      'Custom web applications'
    ],
    color: 'bg-blue-500',
    gradient: 'from-[#0047AB] to-[#00C896]',
    landingSlug: 'web-mobile-development'
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics & AI',
    description: 'Turn raw business data into actionable insights. Dashboards, predictive models, and AI tools that help you grow smarter.',
    icon: <BarChart3 className="w-6 h-6" />,
    benefits: [
      'Real-time business dashboards',
      'Predictive analytics models',
      'Customer behavior insights',
      'Automated reporting',
      'AI-powered recommendations'
    ],
    examples: [
      'Sales performance dashboards',
      'Churn prediction models',
      'Market trend analysis',
      'Inventory optimization'
    ],
    color: 'bg-emerald-500',
    gradient: 'from-[#059669] to-[#34D399]',
    landingSlug: 'data-analytics-ai'
  },
  {
    id: 'influencer-systems',
    title: 'Influencer Systems',
    description: 'Simplify campaign management. From proposal to payment, track everything in one unified, automated platform.',
    icon: <Users className="w-6 h-6" />,
    benefits: [
      'Campaign management platform',
      'Influencer discovery and matching',
      'Automated payment processing',
      'Performance tracking',
      'Content approval workflows'
    ],
    examples: [
      'Influencer marketplaces',
      'Campaign tracking tools',
      'Payment automation',
      'Content management'
    ],
    color: 'bg-purple-500',
    gradient: 'from-[#7C3AED] to-[#C084FC]',
    landingSlug: 'influencer-campaign-systems'
  },
  {
    id: 'automation',
    title: 'Automation & Integrations',
    description: 'Connect your tools and automate workflows. Remove manual tasks so you can focus on high-impact growth.',
    icon: <Zap className="w-6 h-6" />,
    benefits: [
      'Workflow automation',
      'Third-party integrations',
      'API development',
      'Process optimization',
      'Custom automation solutions'
    ],
    examples: [
      'CRM integrations',
      'Marketing automation',
      'Stock synchronization',
      'Customer support bots'
    ],
    color: 'bg-orange-500',
    gradient: 'from-[#EA580C] to-[#FB923C]',
    landingSlug: 'automation-integration'
  }
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Subtle Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-6 tracking-tight"
          >
            Digital Solutions for <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0047AB] to-[#00C896]">
              Modern Businesses
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Comprehensive tech services designed to accelerate your growth in the world's dynamic competitive market.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link href={`/services/${service.landingSlug}`} className="block h-full">
                <div className="bg-white rounded-3xl p-8 h-full shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-gray-200 relative overflow-hidden">

                  {/* Hover Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white mb-8 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                    {service.icon}
                  </div>

                  <h3 className="text-xl font-bold text-[#1C1C1C] mb-4 group-hover:text-[#0047AB] transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 mb-8 leading-relaxed text-sm">
                    {service.description}
                  </p>

                  <div className="flex items-center text-[#0047AB] font-bold text-sm mt-auto group-hover:translate-x-2 transition-transform duration-300">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedService && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
              onClick={() => setSelectedService(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-[2rem] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
              >
                {/* Modal Header Background */}
                <div className={`h-32 bg-gradient-to-r ${selectedService.gradient} relative`}>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="absolute top-6 right-6 p-2 bg-black/20 hover:bg-black/30 text-white rounded-full transition-colors backdrop-blur-md"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="px-8 pb-10 -mt-12 relative">
                  {/* Icon Badge */}
                  <div className="w-24 h-24 rounded-3xl bg-white p-2 shadow-xl mb-6">
                    <div className={`w-full h-full rounded-2xl bg-gradient-to-br ${selectedService.gradient} flex items-center justify-center text-white`}>
                      {selectedService.icon}
                    </div>
                  </div>

                  <h3 className="text-3xl font-bold text-[#1C1C1C] mb-2">
                    {selectedService.title}
                  </h3>
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed border-b border-gray-100 pb-8">
                    {selectedService.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                    <div>
                      <h4 className="font-bold text-[#1C1C1C] mb-4 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-[#00C896]" />
                        Key Benefits
                      </h4>
                      <ul className="space-y-3">
                        {selectedService.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-sm text-gray-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-2 shrink-0"></span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-bold text-[#1C1C1C] mb-4 flex items-center gap-2">
                        <ExternalLink className="w-5 h-5 text-[#0047AB]" />
                        Use Cases
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedService.examples.map((example, idx) => (
                          <span key={idx} className="px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg text-xs font-medium border border-gray-100">
                            {example}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Link href={`/services/${selectedService.landingSlug}`} className="flex-1">
                      <button className="w-full bg-[#0047AB] text-white py-4 rounded-xl font-bold hover:bg-[#003A8A] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform duration-200">
                        View Full Details
                      </button>
                    </Link>
                    <Link href="/contact" className="flex-1">
                      <button className="w-full bg-white text-[#1C1C1C] border border-gray-200 py-4 rounded-xl font-bold hover:bg-gray-50 transition-colors">
                        Get a Quote
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
