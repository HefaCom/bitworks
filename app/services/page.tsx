'use client';

import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { useHydration } from '../hooks/useHydration';
import Link from 'next/link';
import {
  Globe,
  Smartphone,
  BarChart3,
  Users,
  Zap,
  CheckCircle,
  ArrowRight,
  Code,
  Database,
  Cloud,
  Shield,
  Clock,
  Star,
  Search,
  TrendingUp,
  Target
} from 'lucide-react';
import SEODeepDive from '../components/SEODeepDive';
import ScrollytellingSection from '../components/ScrollytellingSection';

const services = [
  {
    id: 'web-mobile-development',
    title: 'Web & Mobile Development',
    description: 'Build modern, high-performance websites and mobile apps with seamless M-Pesa, PayPal, and card integrations. We design for conversion and scalability.',
    icon: <Globe className="w-12 h-12" />,
    features: [
      'Responsive design for all devices',
      'M-Pesa and payment integrations',
      'SEO optimized for local search',
      'Fast loading and performance',
      'Scalable architecture',
      'Progressive Web Apps (PWA)',
      'iOS and Android development',
      'Custom web applications'
    ],
    technologies: ['React', 'Next.js', 'React Native', 'Node.js', 'TypeScript', 'Tailwind CSS'],
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50'
  },
  {
    id: 'data-analytics-ai',
    title: 'Data Analytics & AI',
    description: 'Turn raw business data into actionable insights. We offer dashboards, predictive analytics, and churn models that help you grow smarter.',
    icon: <BarChart3 className="w-12 h-12" />,
    features: [
      'Real-time business dashboards',
      'Predictive analytics models',
      'Customer behavior insights',
      'Automated reporting',
      'AI-powered recommendations',
      'Machine learning solutions',
      'Data visualization',
      'Business intelligence'
    ],
    technologies: ['Python', 'TensorFlow', 'Pandas', 'Tableau', 'Power BI', 'SQL'],
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-50'
  },
  {
    id: 'influencer-campaign-systems',
    title: 'Influencer Campaign Systems',
    description: 'Simplify influencer campaign management. From proposal to payment, track everything in one platform.',
    icon: <Users className="w-12 h-12" />,
    features: [
      'Campaign management platform',
      'Influencer discovery and matching',
      'Automated payment processing',
      'Performance tracking',
      'Content approval workflows',
      'Social media integration',
      'Analytics and reporting',
      'Contract management'
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Social APIs', 'AWS'],
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50'
  },
  {
    id: 'automation-integration',
    title: 'Automation & Integration',
    description: 'Connect your tools, automate your workflows, and focus on what matters most — growth.',
    icon: <Zap className="w-12 h-12" />,
    features: [
      'Workflow automation',
      'Third-party integrations',
      'API development',
      'Process optimization',
      'Custom automation solutions',
      'CRM integrations',
      'Email marketing automation',
      'Inventory management'
    ],
    technologies: ['Python', 'Zapier', 'Webhooks', 'REST APIs', 'GraphQL', 'Docker'],
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-orange-50'
  },
  {
    id: 'seo-optimization',
    title: 'SEO & Digital Marketing',
    description: 'Boost your online visibility and drive qualified traffic with our comprehensive SEO and digital marketing strategies.',
    icon: <Search className="w-12 h-12" />,
    features: [
      'Keyword research and analysis',
      'On-page SEO optimization',
      'Technical SEO audits',
      'Local SEO for Kenyan market',
      'Content marketing strategy',
      'Link building campaigns',
      'Google Analytics setup',
      'Social media optimization'
    ],
    technologies: ['Google Analytics', 'Search Console', 'SEMrush', 'Ahrefs', 'Moz', 'Schema Markup'],
    color: 'from-red-500 to-red-600',
    bgColor: 'bg-red-50'
  }
];

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Planning',
    description: 'We start by understanding your business goals, target audience, and technical requirements.',
    icon: <Code className="w-8 h-8" />
  },
  {
    step: '02',
    title: 'Design & Prototyping',
    description: 'Create wireframes, mockups, and interactive prototypes to visualize your solution.',
    icon: <Database className="w-8 h-8" />
  },
  {
    step: '03',
    title: 'Development & Testing',
    description: 'Build your solution using modern technologies with rigorous testing at every step.',
    icon: <Cloud className="w-8 h-8" />
  },
  {
    step: '04',
    title: 'Deployment & Support',
    description: 'Launch your solution and provide ongoing support to ensure optimal performance.',
    icon: <Shield className="w-8 h-8" />
  }
];

export default function ServicesPage() {
  const isHydrated = useHydration();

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
        <ScrollytellingSection
          slides={[
            {
              title: <>Our <span className="text-[#00C896]">Services</span></>,
              subtitle: "Comprehensive digital solutions designed to accelerate your business growth in Kenya's competitive market."
            },
            {
              title: <>Engineered <span className="text-[#FFD700]">Solutions</span></>,
              subtitle: "",
              details: [
                { title: "Web/Mobile", desc: "Performance-first applications.", color: "#00C896" },
                { title: "Data & AI", desc: "Insights that drive decisions.", color: "#FFD700" },
                { title: "Automation", desc: "Streamlining your operations.", color: "#FF6B6B" }
              ]
            },
            {
              title: <>Let's <span className="text-white">Build</span></>,
              subtitle: "Turn your ideas into deployed reality with our expert team.",
              cta: { text: "Get Started", href: "/contact" }
            }
          ]}
        />

        {/* Services Grid */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView={isHydrated ? "animate" : "initial"}
              viewport={{ once: true }}
              className="grid grid-cols-1 gap-8"
            >
              {services.map((service, index) => (
                <motion.div
                  key={service.id}
                  variants={fadeInUp}
                  className={`${service.bgColor} rounded-2xl p-8 hover:shadow-xl transition-all duration-300`}
                >
                  <div className="flex items-start space-x-6">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center text-white flex-shrink-0`}>
                      {service.icon}
                    </div>

                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-[#1C1C1C] mb-4">
                        {service.title}
                      </h3>

                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {service.description}
                      </p>

                      <div className="mb-6">
                        <h4 className="font-bold text-[#1C1C1C] mb-3">Key Features:</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {service.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-[#00C896] flex-shrink-0" />
                              <span className="text-sm text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mb-6">
                        <h4 className="font-bold text-[#1C1C1C] mb-3">Technologies:</h4>
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="px-3 py-1 bg-white rounded-full text-sm font-medium text-gray-700"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                          href={`/services/${service.id}`}
                          className="bg-[#0047AB] text-white px-6 py-3 rounded-full font-medium hover:bg-[#003A8A] transition-colors flex items-center justify-center space-x-2"
                        >
                          <span>Learn More</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                          href="/contact"
                          className="border-2 border-[#0047AB] text-[#0047AB] px-6 py-3 rounded-full font-medium hover:bg-[#0047AB] hover:text-white transition-colors text-center"
                        >
                          Get Quote
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Process Section */}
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
                Our Process
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We follow a proven methodology to deliver exceptional results for every project.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView={isHydrated ? "animate" : "initial"}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center group"
                >
                  <div className="relative mb-6">
                    <div className="w-20 h-20 bg-gradient-to-r from-[#0047AB] to-[#00C896] rounded-full flex items-center justify-center text-white mx-auto group-hover:scale-110 transition-transform duration-300">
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
        {/* <SEODeepDive /> */}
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
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Let's discuss your project and create a custom solution that drives real results for your business.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-[#FFD700] text-[#1C1C1C] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#E6C200] transition-colors flex items-center justify-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>Book Free Consultation</span>
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#0047AB] transition-colors">
                  View Our Portfolio
                </button>
              </div>
            </motion.div>
          </div>
        </section>


      </main>

      <Footer />
    </div>
  );
}
