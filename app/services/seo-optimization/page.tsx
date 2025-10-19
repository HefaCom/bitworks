import { motion } from 'framer-motion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import ServicePageClient from './ServicePageClient';
import { 
  Search, 
  CheckCircle,
  ArrowRight,
  Clock,
  DollarSign,
  Star,
  Phone,
  Mail,
  Calendar,
  Code,
  Database,
  Cloud,
  Shield,
  Target,
  TrendingUp,
  Globe,
  BarChart3,
  Users,
  Zap
} from 'lucide-react';

const service = {
  id: 'seo-optimization',
  title: 'SEO & Digital Marketing',
  description: 'Boost your online visibility and drive qualified traffic with our comprehensive SEO and digital marketing strategies designed for the Kenyan market.',
  longDescription: 'Dominate search results in Kenya with our comprehensive SEO and digital marketing services. We help local businesses increase their online visibility, attract more qualified leads, and grow their revenue through strategic search engine optimization, content marketing, and digital advertising campaigns tailored specifically for the Kenyan market.',
  icon: <Search className="w-12 h-12" />,
  features: [
    'Keyword research and analysis',
    'On-page SEO optimization',
    'Technical SEO audits',
    'Local SEO for Kenyan market',
    'Content marketing strategy',
    'Link building campaigns',
    'Google Analytics setup',
    'Social media optimization',
    'Local business listings',
    'Schema markup implementation',
    'Mobile SEO optimization',
    'Performance monitoring'
  ],
  technologies: ['Google Analytics', 'Search Console', 'SEMrush', 'Ahrefs', 'Moz', 'Schema Markup', 'Google My Business', 'Facebook Ads', 'Google Ads'],
  color: 'from-red-500 to-red-600',
  bgColor: 'bg-red-50',
  pricing: {
    basic: {
      name: 'SEO Starter',
      price: 'KSh 25,000',
      features: [
        '5 keyword research',
        'Basic on-page optimization',
        'Google Analytics setup',
        'Monthly performance report',
        'Email support'
      ]
    },
    professional: {
      name: 'SEO Professional',
      price: 'KSh 45,000',
      features: [
        '15 keyword research',
        'Complete on-page optimization',
        'Technical SEO audit',
        'Content marketing strategy',
        'Link building (5 links/month)',
        'Bi-weekly performance reports',
        'Priority support'
      ],
      popular: true
    },
    enterprise: {
      name: 'SEO Enterprise',
      price: 'KSh 75,000',
      features: [
        'Unlimited keyword research',
        'Full technical optimization',
        'Advanced content strategy',
        'Comprehensive link building',
        'Local SEO optimization',
        'Weekly performance reports',
        'Dedicated account manager',
        'Phone support'
      ]
    }
  },
  process: [
    {
      step: '01',
      title: 'SEO Audit & Analysis',
      description: 'Comprehensive analysis of your current SEO performance, technical issues, and keyword opportunities.',
      icon: <Search className="w-8 h-8" />
    },
    {
      step: '02',
      title: 'Keyword Research',
      description: 'Identify high-value keywords and search terms that your target audience in Kenya is searching for.',
      icon: <Target className="w-8 h-8" />
    },
    {
      step: '03',
      title: 'On-Page Optimization',
      description: 'Optimize your website content, meta tags, headings, and structure for better search engine visibility.',
      icon: <Globe className="w-8 h-8" />
    },
    {
      step: '04',
      title: 'Content Strategy',
      description: 'Develop and execute a content marketing strategy that attracts and engages your target audience.',
      icon: <Users className="w-8 h-8" />
    },
    {
      step: '05',
      title: 'Link Building',
      description: 'Build high-quality backlinks from reputable websites to improve your domain authority.',
      icon: <TrendingUp className="w-8 h-8" />
    },
    {
      step: '06',
      title: 'Monitoring & Reporting',
      description: 'Track your SEO performance with detailed reports and continuous optimization.',
      icon: <BarChart3 className="w-8 h-8" />
    }
  ],
  faqs: [
    {
      question: 'How long does it take to see SEO results?',
      answer: 'Typically, you\'ll see initial improvements in 2-3 months, with significant results in 6-12 months. SEO is a long-term strategy that builds sustainable organic traffic.'
    },
    {
      question: 'Do you work with local Kenyan businesses?',
      answer: 'Yes, we specialize in local SEO for Kenyan businesses and understand the unique search behavior and preferences of Kenyan customers.'
    },
    {
      question: 'What\'s included in your SEO reports?',
      answer: 'Our reports include keyword rankings, organic traffic growth, backlink analysis, technical SEO issues, and actionable recommendations for improvement.'
    },
    {
      question: 'Can you help with Google My Business optimization?',
      answer: 'Absolutely! We optimize your Google My Business profile, manage reviews, and ensure your business appears prominently in local search results.'
    }
  ],
  seo: {
    title: 'SEO & Digital Marketing Services Kenya | Search Engine Optimization | BitWorks Kenya',
    description: 'Professional SEO and digital marketing services in Kenya. Boost your online visibility, drive qualified traffic, and grow your business with our proven SEO strategies.',
    keywords: ['SEO services Kenya', 'digital marketing Kenya', 'search engine optimization', 'local SEO Kenya', 'content marketing Kenya', 'Google Analytics Kenya']
  }
};

export default function SEOOptimizationPage() {
  return (
    <div className="min-h-screen mt-20">
      <Navigation />
      <ServicePageClient service={service} />
      <Footer />
    </div>
  );
}

// Generate metadata for SEO
export async function generateMetadata() {
  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords.join(', '),
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      type: 'website',
      locale: 'en_KE',
      siteName: 'BitWorks Kenya',
    },
    twitter: {
      card: 'summary_large_image',
      title: service.seo.title,
      description: service.seo.description,
    },
    alternates: {
      canonical: 'https://bitworkske.com/services/seo-optimization',
    },
  };
}
