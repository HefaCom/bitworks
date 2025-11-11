'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, 
  Smartphone, 
  BarChart3, 
  Users, 
  Zap, 
  ArrowRight,
  X,
  CheckCircle,
  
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
}

const services: Service[] = [
  {
    id: 'web-mobile',
    title: 'Web & Mobile Development',
    description: 'Build modern, high-performance websites and mobile apps with seamless M-Pesa, PayPal, and card integrations. We design for conversion and scalability.',
    icon: <Globe className="w-8 h-8" />,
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
      'Progressive Web Apps (PWA)',
      'Custom web applications'
    ],
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics & AI',
    description: 'Turn raw business data into actionable insights. We offer dashboards, predictive analytics, and churn models that help you grow smarter.',
    icon: <BarChart3 className="w-8 h-8" />,
    benefits: [
      'Real-time business dashboards',
      'Predictive analytics models',
      'Customer behavior insights',
      'Automated reporting',
      'AI-powered recommendations'
    ],
    examples: [
      'Sales performance dashboards',
      'Customer churn prediction',
      'Market trend analysis',
      'Inventory optimization',
      'Marketing ROI tracking'
    ],
    color: 'from-emerald-500 to-emerald-600'
  },
  {
    id: 'influencer-systems',
    title: 'Influencer Campaign Systems',
    description: 'Simplify influencer campaign management. From proposal to payment, track everything in one platform.',
    icon: <Users className="w-8 h-8" />,
    benefits: [
      'Campaign management platform',
      'Influencer discovery and matching',
      'Automated payment processing',
      'Performance tracking',
      'Content approval workflows'
    ],
    examples: [
      'Influencer marketplace',
      'Campaign tracking tools',
      'Payment automation systems',
      'Content management platforms',
      'Analytics and reporting'
    ],
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 'automation',
    title: 'Automation & Integration',
    description: 'Connect your tools, automate your workflows, and focus on what matters most — growth.',
    icon: <Zap className="w-8 h-8" />,
    benefits: [
      'Workflow automation',
      'Third-party integrations',
      'API development',
      'Process optimization',
      'Custom automation solutions'
    ],
    examples: [
      'CRM integrations',
      'Email marketing automation',
      'Social media scheduling',
      'Inventory management',
      'Customer support automation'
    ],
    color: 'from-orange-500 to-orange-600'
  }
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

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
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive digital solutions designed to accelerate your business growth in Kenya's competitive market.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              variants={fadeInUp}
              className="group cursor-pointer"
              onClick={() => setSelectedService(service)}
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 h-full">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                
                <h3 className="text-xl font-bold text-[#1C1C1C] mb-4 group-hover:text-[#0047AB] transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="flex items-center text-[#0047AB] font-medium group-hover:translate-x-2 transition-transform duration-300">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Service Modal */}
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${selectedService.color} flex items-center justify-center text-white`}>
                      {selectedService.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#1C1C1C]">
                        {selectedService.title}
                      </h3>
                      <p className="text-gray-600">
                        {selectedService.description}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Benefits */}
                <div className="mb-8">
                  <h4 className="text-lg font-bold text-[#1C1C1C] mb-4">What You Get</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedService.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-[#00C896] flex-shrink-0" />
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Examples */}
                <div className="mb-8">
                  <h4 className="text-lg font-bold text-[#1C1C1C] mb-4">Example Projects</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedService.examples.map((example, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        {example}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-row sm:flex-row gap-4">
                  <Link
                  href={"/contact"}>
                  <button className="flex-1 bg-[#0047AB] text-white px-6 py-3 rounded-full font-medium hover:bg-[#003A8A] transition-colors">
                    Get a Quote
                  </button>
                  </Link>
                  <Link href={"/portfolio"}>
                  <button className="flex-1 border-2 border-[#0047AB] text-[#0047AB] px-6 py-3 rounded-full font-medium hover:bg-[#0047AB] hover:text-white transition-colors">
                    View Portfolio
                  </button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}





