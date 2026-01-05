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
import ScrollytellingSection from './ScrollytellingSection';

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  benefits: string[];
  examples: string[];
  color: string;
  gradient: string;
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
    gradient: 'from-[#0047AB] to-[#00C896]'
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
    gradient: 'from-[#059669] to-[#34D399]'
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
    gradient: 'from-[#7C3AED] to-[#C084FC]'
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
    gradient: 'from-[#EA580C] to-[#FB923C]'
  }
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section className="relative">
      <ScrollytellingSection
        slides={[
          {
            title: <>Modern Solutions for <span className="text-[#00C896]">Modern Business</span></>,
            subtitle: "Comprehensive tech services designed to accelerate your growth in Kenya's competitive market."
          },
          {
            title: <>Our <span className="text-[#FFD700]">Expertise</span></>,
            subtitle: "",
            details: services.map(s => ({
              title: s.title,
              desc: s.description,
              color: "#FFD700"
            }))
          },
          {
            title: <>Ready to <span className="text-white">Scale?</span></>,
            subtitle: "Let's discuss how we can transform your business today.",
            cta: { text: "View All Services", href: "/services" }
          }
        ]}
      />
    </section>
  );
}
