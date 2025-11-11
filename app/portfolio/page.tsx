'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Image from 'next/image';
import { useHydration } from '../hooks/useHydration';
import { 
  ExternalLink, 
  Github, 
  ArrowRight, 
  X,
  Globe,
  Smartphone,
  BarChart3,
  Users,
  CheckCircle,
  Clock,
  DollarSign,
  Star,
  
} from 'lucide-react';
import Link from 'next/link';
interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  features: string[];
  results: {
    metric: string;
    value: string;
    description: string;
  }[];
  client: string;
  duration: string;
  budget: string;
  liveUrl?: string;
  githubUrl?: string;
  icon: React.ReactNode;
  color: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'MediConsult',
    category: 'Healthcare',
    description: 'Online medical booking system with M-Pesa integration and SMS alerts',
    longDescription: 'A comprehensive healthcare platform that digitized appointment scheduling for a growing medical practice in Nairobi. The system includes patient management, automated reminders, and seamless payment processing.',
    image: '/portfolio/mediconsult.png',
    technologies: ['React', 'Node.js', 'MongoDB', 'M-Pesa API', 'Twilio SMS', 'Firebase'],
    features: [
      'Online appointment booking',
      'M-Pesa payment integration',
      'SMS appointment reminders',
      'Patient management system',
      'Doctor availability calendar',
      'Prescription management',
      'Medical records storage',
      'Real-time notifications'
    ],
    results: [
      { metric: '60%', value: '60%', description: 'Reduction in missed appointments' },
      { metric: '40%', value: '40%', description: 'Faster patient processing' },
      { metric: '85%', value: '85%', description: 'Patient satisfaction rate' },
      { metric: '200%', value: '200%', description: 'Increase in online bookings' }
    ],
    client: 'HealthTech Startup, Nairobi',
    duration: '3 months',
    budget: '$15,000',
    liveUrl: 'https://www.mediconsulteg.com/',
    icon: <Globe className="w-8 h-8" />,
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 2,
    title: 'AgriTech Analytics Dashboard',
    category: 'Agriculture',
    description: 'Real-time supply chain analytics and demand prediction system',
    longDescription: 'An advanced analytics platform that helps agricultural businesses optimize their supply chain operations through data-driven insights and predictive modeling.',
    image: '/portfolio/agritech.png',
    technologies: ['Python', 'TensorFlow', 'React', 'PostgreSQL', 'Docker', 'AWS'],
    features: [
      'Real-time supply chain monitoring',
      'Demand prediction algorithms',
      'Inventory optimization',
      'Weather data integration',
      'Market trend analysis',
      'Automated reporting',
      'Mobile-responsive dashboard',
      'API integrations'
    ],
    results: [
      { metric: '35%', value: '35%', description: 'Revenue increase' },
      { metric: '50%', value: '50%', description: 'Reduction in waste' },
      { metric: '90%', value: '90%', description: 'Prediction accuracy' },
      { metric: '25%', value: '25%', description: 'Cost savings' }
    ],
    client: 'AgriTech Analytics',
    duration: '4 months',
    budget: '$5,000',
    liveUrl: 'https://agritech.co.ke/',
    icon: <BarChart3 className="w-8 h-8" />,
    color: 'from-emerald-500 to-emerald-600'
  },
  {
    id: 3,
    title: 'Influencer Campaign Manager',
    category: 'Marketing',
    description: 'End-to-end influencer campaign management and payment platform',
    longDescription: 'A comprehensive platform that streamlines influencer marketing campaigns from discovery to payment, helping brands manage relationships and track performance effectively.',
    image: '/portfolio/fashionfwd.png',
    technologies: ['React', 'Node.js', 'Stripe', 'Social APIs', 'MongoDB', 'AWS'],
    features: [
      'Influencer discovery and matching',
      'Campaign proposal system',
      'Automated payment processing',
      'Content approval workflows',
      'Performance tracking',
      'Social media integration',
      'Analytics and reporting',
      'Contract management'
    ],
    results: [
      { metric: '90%', value: '90%', description: 'Efficiency improvement' },
      { metric: '200+', value: '200+', description: 'Campaigns managed' },
      { metric: '75%', value: '75%', description: 'Time savings' },
      { metric: '95%', value: '95%', description: 'Client satisfaction' }
    ],
    client: 'Fashion Forward ',
    duration: '5 months',
    budget: '$30,000',
    liveUrl: 'https://www.fashionfwd.org/',
    icon: <Users className="w-8 h-8" />,
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 4,
    title: 'Mobile Banking App',
    category: 'FinTech',
    description: 'Secure mobile banking application with biometric authentication',
    longDescription: 'A robust mobile banking solution that enables secure financial transactions with advanced security features and seamless user experience.',
    image: '/portfolio/fintech.png',
    technologies: ['React Native', 'Node.js', 'PostgreSQL', 'Biometric Auth', 'Encryption', 'AWS'],
    features: [
      'Biometric authentication',
      'Account management',
      'Money transfers',
      'Bill payments',
      'Transaction history',
      'Security alerts',
      'Offline capabilities',
      'Multi-language support'
    ],
    results: [
      { metric: '1M+', value: '1M+', description: 'Transactions processed' },
      { metric: '99.9%', value: '99.9%', description: 'Uptime achieved' },
      { metric: '4.8/5', value: '4.8/5', description: 'App store rating' },
      { metric: '50K+', value: '50K+', description: 'Active users' }
    ],
    client: 'FinTech Startup',
    duration: '6 months',
    budget: '$10,000',
    icon: <Smartphone className="w-8 h-8" />,
    color: 'from-orange-500 to-orange-600'
  }
  ,
  {
    id: 5,
    title: 'ChamaConnect SACCO Suite',
    category: 'SACCO',
    description: 'Savings, loans, and dividend management with M-Pesa and audit trails',
    longDescription: 'End-to-end SACCO platform enabling member onboarding, savings accounts, loan workflows, dividends, and statements. Integrated with M-Pesa STK, reconciliations, and role-based approvals.',
    image: '/portfolio/mediconsult.png',
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'M-Pesa', 'Redis', 'AWS'],
    features: [
      'Member onboarding and KYC',
      'Savings and loans management',
      'Dividends and statements',
      'M-Pesa integration and reconciliations',
      'Approvals and audit logs',
      'Role-based access control'
    ],
    results: [
      { metric: '70%', value: '70%', description: 'Operational time saved' },
      { metric: '0.5%', value: '0.5%', description: 'Reconciliation variance' },
      { metric: '3x', value: '3x', description: 'Faster loan processing' },
      { metric: '99.9%', value: '99.9%', description: 'Uptime' }
    ],
    client: 'Urban SACCO',
    duration: '4 months',
    budget: '$12,000',
    icon: <Users className="w-8 h-8" />,
    color: 'from-sky-500 to-sky-600'
  },
  {
    id: 6,
    title: 'QuickCart E-commerce',
    category: 'E-commerce',
    description: 'High-performance storefront with payments and fulfillment tracking',
    longDescription: 'A modern e-commerce stack with fast product discovery, seamless checkout, and fulfillment visibility. Built for Core Web Vitals and SEO.',
    image: '/portfolio/agritech.png',
    technologies: ['Next.js', 'Stripe', 'Algolia', 'PostgreSQL', 'Vercel'],
    features: [
      'Faceted search and recommendations',
      'One-click checkout',
      'Order tracking and notifications',
      'Inventory and catalog management',
      'SEO and Core Web Vitals optimization'
    ],
    results: [
      { metric: '22%', value: '22%', description: 'Conversion lift' },
      { metric: '1.2s', value: '1.2s', description: 'Largest Contentful Paint' },
      { metric: '18%', value: '18%', description: 'Bounce rate reduction' },
      { metric: '40%', value: '40%', description: 'Organic traffic growth' }
    ],
    client: 'QuickCart Retail',
    duration: '3 months',
    budget: '$14,000',
    icon: <Globe className="w-8 h-8" />,
    color: 'from-rose-500 to-rose-600'
  },
  {
    id: 7,
    title: 'EduPath LMS',
    category: 'Education',
    description: 'Learning management with quizzes, cohorts, and certificates',
    longDescription: 'Delivered a scalable LMS supporting course authoring, cohorts, progress tracking, quizzes, and certificate issuance with anti-cheat controls.',
    image: '/portfolio/fashionfwd.png',
    technologies: ['React', 'Node.js', 'MongoDB', 'Firebase Auth', 'Cloud Run'],
    features: [
      'Course authoring and SCORM-like structure',
      'Cohorts and instructor dashboards',
      'Quizzes, grading, and feedback',
      'PDF certificates and sharing',
      'Email/SMS notifications'
    ],
    results: [
      { metric: '5x', value: '5x', description: 'Course completion increase' },
      { metric: '30%', value: '30%', description: 'Support tickets reduced' },
      { metric: '98%', value: '98%', description: 'Instructor satisfaction' },
      { metric: '2x', value: '2x', description: 'Revenue growth' }
    ],
    client: 'EduPath Kenya',
    duration: '6 months',
    budget: '$20,000',
    icon: <Users className="w-8 h-8" />,
    color: 'from-indigo-500 to-indigo-600'
  },
  {
    id: 8,
    title: 'FleetFlow Logistics',
    category: 'Logistics',
    description: 'Fleet tracking, routing, and proof-of-delivery system',
    longDescription: 'Built a logistics platform with live fleet tracking, route optimization, and mobile proof-of-delivery with driver and dispatcher apps.',
    image: '/portfolio/fintech.png',
    technologies: ['React Native', 'NestJS', 'PostgreSQL', 'Mapbox', 'Redis'],
    features: [
      'Live tracking and geofencing',
      'Route optimization',
      'Driver app with POD capture',
      'Dispatcher console',
      'Alerts and analytics'
    ],
    results: [
      { metric: '25%', value: '25%', description: 'Fuel cost reduction' },
      { metric: '40%', value: '40%', description: 'On-time deliveries increase' },
      { metric: '35%', value: '35%', description: 'Idle time reduction' },
      { metric: '2x', value: '2x', description: 'Dispatcher throughput' }
    ],
    client: 'FleetFlow Ltd.',
    duration: '5 months',
    budget: '$22,000',
    icon: <Smartphone className="w-8 h-8" />,
    color: 'from-lime-500 to-lime-600'
  },
  {
    id: 9,
    title: 'StayNow Hospitality',
    category: 'Hospitality',
    description: 'Booking engine with channel manager integrations',
    longDescription: 'Custom booking engine integrated with major OTAs, dynamic pricing, housekeeping, and guest messaging.',
    image: '/portfolio/agritech.png',
    technologies: ['Next.js', 'Node.js', 'MySQL', 'Stripe', 'Twilio'],
    features: [
      'OTA channel manager',
      'Dynamic pricing',
      'Housekeeping workflows',
      'Guest messaging and reviews',
      'Revenue dashboard'
    ],
    results: [
      { metric: '18%', value: '18%', description: 'ADR increase' },
      { metric: '12%', value: '12%', description: 'Occupancy lift' },
      { metric: '40%', value: '40%', description: 'Direct bookings increase' },
      { metric: '30%', value: '30%', description: 'Housekeeping efficiency' }
    ],
    client: 'StayNow Group',
    duration: '4 months',
    budget: '$16,000',
    icon: <Globe className="w-8 h-8" />,
    color: 'from-yellow-500 to-yellow-600'
  },
  {
    id: 10,
    title: 'PropFlow Real Estate CRM',
    category: 'Real Estate',
    description: 'Lead routing, listings, and site builder for agents',
    longDescription: 'A CRM and site builder for real estate teams—manage listings, capture leads, route to agents, and build branded mini-sites.',
    image: '/portfolio/fashionfwd.png',
    technologies: ['Next.js', 'Node.js', 'Elasticsearch', 'PostgreSQL', 'AWS'],
    features: [
      'Listings and site builder',
      'Lead capture and routing',
      'Integrations (CRMs, portals)',
      'Agent performance dashboards',
      'Email/SMS campaigns'
    ],
    results: [
      { metric: '2.4x', value: '2.4x', description: 'Lead-to-close improvement' },
      { metric: '55%', value: '55%', description: 'Organic traffic growth' },
      { metric: '35%', value: '35%', description: 'Response time reduction' },
      { metric: '20%', value: '20%', description: 'Marketing cost reduction' }
    ],
    client: 'PropFlow Agency',
    duration: '5 months',
    budget: '$18,000',
    icon: <Users className="w-8 h-8" />,
    color: 'from-cyan-500 to-cyan-600'
  },
  {
    id: 11,
    title: 'Pulse Media CMS',
    category: 'Media',
    description: 'Headless CMS with live publishing and A/B testing',
    longDescription: 'Headless content platform with editorial workflows, live publishing, experiments, and analytics.',
    image: '/portfolio/mediconsult.png',
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Kafka'],
    features: [
      'Editorial workflows',
      'A/B testing and experiments',
      'Live publishing and preview',
      'Content permissions',
      'Analytics and search'
    ],
    results: [
      { metric: '28%', value: '28%', description: 'Engagement increase' },
      { metric: '35%', value: '35%', description: 'Homepage CTR increase' },
      { metric: '0.9s', value: '0.9s', description: 'LCP on top stories' },
      { metric: '50%', value: '50%', description: 'Authoring time saved' }
    ],
    client: 'Pulse Media',
    duration: '6 months',
    budget: '$28,000',
    icon: <Globe className="w-8 h-8" />,
    color: 'from-fuchsia-500 to-fuchsia-600'
  },
  {
    id: 12,
    title: 'AidTrack Nonprofit Platform',
    category: 'Nonprofit',
    description: 'Donor portals, program tracking, and transparency reports',
    longDescription: 'Transparency-first platform for nonprofits with donor portals, program KPIs, and automated reporting.',
    image: '/portfolio/fintech.png',
    technologies: ['Next.js', 'Hasura', 'PostgreSQL', 'Cloud Functions'],
    features: [
      'Donor portal and receipts',
      'Program KPIs and dashboards',
      'Impact reporting',
      'Grant workflows',
      'Role-based access'
    ],
    results: [
      { metric: '3x', value: '3x', description: 'Donor engagement increase' },
      { metric: '60%', value: '60%', description: 'Reporting time saved' },
      { metric: '25%', value: '25%', description: 'Admin overhead reduction' },
      { metric: '2x', value: '2x', description: 'Grant throughput' }
    ],
    client: 'AidTrack Org',
    duration: '4 months',
    budget: '$13,000',
    icon: <Users className="w-8 h-8" />,
    color: 'from-emerald-500 to-emerald-600'
  },
  {
    id: 13,
    title: 'CivicFlow Services Portal',
    category: 'Government',
    description: 'Citizen services with payments, queues, and notifications',
    longDescription: 'A citizen portal for service applications, queue management, and digital notifications, with accessibility and audit logs.',
    image: '/portfolio/agritech.png',
    technologies: ['Next.js', 'Node.js', 'Keycloak', 'PostgreSQL', 'Kubernetes'],
    features: [
      'Service applications and status',
      'Digital payments and receipts',
      'Queues and appointments',
      'Accessibility and localization',
      'Audit logs and analytics'
    ],
    results: [
      { metric: '45%', value: '45%', description: 'Queue times reduced' },
      { metric: '70%', value: '70%', description: 'Online adoption' },
      { metric: '99.9%', value: '99.9%', description: 'Availability' },
      { metric: '50%', value: '50%', description: 'Printing cost reduced' }
    ],
    client: 'County e-Services',
    duration: '7 months',
    budget: '$32,000',
    icon: <Globe className="w-8 h-8" />,
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 14,
    title: 'GridSense Energy Monitor',
    category: 'Energy',
    description: 'IoT-based energy monitoring and anomaly detection',
    longDescription: 'Monitoring platform for industrial energy use with sensors, anomaly detection, and cost optimization recommendations.',
    image: '/portfolio/fashionfwd.png',
    technologies: ['React', 'Go', 'TimescaleDB', 'MQTT', 'Grafana'],
    features: [
      'Sensor ingestion and storage',
      'Anomaly detection',
      'Alerts and dashboards',
      'Cost optimization insights',
      'Reporting and exports'
    ],
    results: [
      { metric: '18%', value: '18%', description: 'Energy cost reduction' },
      { metric: '95%', value: '95%', description: 'Anomaly detection accuracy' },
      { metric: '24h', value: '24h', description: 'Deployment time to sites' },
      { metric: '3x', value: '3x', description: 'ROI in one year' }
    ],
    client: 'GridSense Ltd.',
    duration: '5 months',
    budget: '$21,000',
    icon: <BarChart3 className="w-8 h-8" />,
    color: 'from-amber-500 to-amber-600'
  }
];

export default function PortfolioPage() {
  const isHydrated = useHydration();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );

  useEffect(() => {
    if (!categories.includes(selectedCategory)) {
      setSelectedCategory('All');
    }
  }, [categories, selectedCategory]);

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 60 },
    transition: { duration: 0.3 }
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
                          Our <span className="text-[#FFD700]">Portfolio</span>
                        </h1>
                        <p className="text-lg sm:text-xl md:text-2xl text-white/90 leading-relaxed px-4 sm:px-0 max-w-2xl mx-auto lg:mx-0">
                          Real projects, real results. See how we've helped Kenyan and international businesses transform their digital presence.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start px-4 sm:px-0">
                          <button className="bg-[#FFD700] text-[#1C1C1C] px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-[#E6C200] transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto">
                            <span>View Projects</span>
                            <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                          </button>
                          <button className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-white hover:text-[#0047AB] transition-colors text-center w-full sm:w-auto">
                            Start Your Project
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

                          {/* Project Categories Grid */}
                          <div className="relative z-10 grid grid-cols-2 gap-4 p-8">
                            <motion.div
                              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-2">
                                <span className="text-[#1C1C1C] font-bold text-sm">W</span>
                              </div>
                              <p className="text-white text-sm font-medium">Web Apps</p>
                            </motion.div>
                            <motion.div
                              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="w-8 h-8 bg-[#00C896] rounded-full flex items-center justify-center mx-auto mb-2">
                                <span className="text-white font-bold text-sm">M</span>
                              </div>
                              <p className="text-white text-sm font-medium">Mobile Apps</p>
                            </motion.div>
                            <motion.div
                              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="w-8 h-8 bg-[#FF6B6B] rounded-full flex items-center justify-center mx-auto mb-2">
                                <span className="text-white font-bold text-sm">D</span>
                              </div>
                              <p className="text-white text-sm font-medium">Data Analytics</p>
                            </motion.div>
                            <motion.div
                              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-2">
                                <span className="text-[#1C1C1C] font-bold text-sm">A</span>
                              </div>
                              <p className="text-white text-sm font-medium">Automation</p>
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
                            <Star className="w-8 h-8 text-[#1C1C1C]" />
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
                            <div className="w-32 h-32 bg-gradient-to-br from-[#FFD700]/20 to-[#00C896]/20 rounded-full flex items-center justify-center">
                              <Star className="w-16 h-16 text-white/80" />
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
                            <Star className="w-6 h-6 text-[#1C1C1C]" />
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

                          {/* Mobile Project Indicators */}
                          <motion.div
                            className="absolute top-4 -left-4 bg-white/95 rounded-xl p-3 shadow-lg max-w-[200px] backdrop-blur-sm"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 1 }}
                          >
                            <div className="flex items-center space-x-1 mb-1">
                              <div className="w-1.5 h-1.5 bg-[#FFD700] rounded-full"></div>
                              <div className="w-1.5 h-1.5 bg-[#00C896] rounded-full"></div>
                              <div className="w-1.5 h-1.5 bg-[#FF6B6B] rounded-full"></div>
                            </div>
                            <p className="text-xs text-gray-700 font-medium">Our Projects</p>
                          </motion.div>

                          <motion.div
                            className="absolute bottom-4 -right-4 bg-[#FFD700] rounded-xl p-3 shadow-lg max-w-[180px]"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 1.5 }}
                          >
                            <div className="flex items-center space-x-1">
                              <Star className="w-3 h-3 text-[#1C1C1C]" />
                              <span className="text-xs font-bold text-[#1C1C1C]">Success</span>
                            </div>
                            <p className="text-xs text-[#1C1C1C] mt-0.5">Real Results</p>
                          </motion.div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </section>

        {/* Filter Tabs */}
        <section className="py-8 bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-[#0047AB] text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence initial={false} mode="sync">
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    variants={fadeInUp}
                    layout
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="relative">
                      <div className="h-48 relative bg-gray-100">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                          className="object-cover"
                          priority={project.id === 1}
                        />
                      </div>
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/90 rounded-full text-sm font-medium text-gray-700">
                          {project.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-[#1C1C1C] mb-2">
                        {project.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 3).map((tech, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                            +{project.technologies.length - 3} more
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{project.duration}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <DollarSign className="w-4 h-4" />
                            <span>{project.budget}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center text-[#0047AB] font-medium group">
                          <span>View Details</span>
                          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-[#0047AB] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Start Your Project?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Let's create something amazing together. Get in touch to discuss your project requirements.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-[#FFD700] text-[#1C1C1C] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#E6C200] transition-colors">
                  Start Your Project
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#0047AB] transition-colors">
                  View All Projects
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${selectedProject.color} flex items-center justify-center text-white`}>
                      {selectedProject.icon}
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-[#1C1C1C]">
                        {selectedProject.title}
                      </h3>
                      <p className="text-gray-600 text-lg">
                        {selectedProject.client}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Project Image */}
                <div className="h-64 relative rounded-xl mb-8 overflow-hidden">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    sizes="(min-width: 1024px) 800px, 100vw"
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Description */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-[#1C1C1C] mb-4">Project Overview</h4>
                  <p className="text-gray-700 leading-relaxed">
                    {selectedProject.longDescription}
                  </p>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-[#1C1C1C] mb-4">Key Features</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedProject.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-[#00C896] flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Results */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-[#1C1C1C] mb-4">Results Achieved</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {selectedProject.results.map((result, index) => (
                      <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
                        <div className="text-2xl font-bold text-[#0047AB] mb-1">
                          {result.value}
                        </div>
                        <div className="text-sm text-gray-600">
                          {result.description}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-[#1C1C1C] mb-4">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-[#0047AB] text-white rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center p-4 bg-gray-50 rounded-xl">
                    <Clock className="w-8 h-8 text-[#0047AB] mx-auto mb-2" />
                    <div className="font-bold text-[#1C1C1C]">Duration</div>
                    <div className="text-gray-600">{selectedProject.duration}</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-xl">
                    <DollarSign className="w-8 h-8 text-[#0047AB] mx-auto mb-2" />
                    <div className="font-bold text-[#1C1C1C]">Budget</div>
                    <div className="text-gray-600">{selectedProject.budget}</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-xl">
                    <div className="w-8 h-8 bg-[#0047AB] rounded-full mx-auto mb-2 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">B</span>
                    </div>
                    <div className="font-bold text-[#1C1C1C]">Client</div>
                    <div className="text-gray-600">{selectedProject.client}</div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-[#0047AB] text-white px-6 py-3 rounded-full font-medium hover:bg-[#003A8A] transition-colors flex items-center justify-center space-x-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>View Live Site</span>
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 border-2 border-[#0047AB] text-[#0047AB] px-6 py-3 rounded-full font-medium hover:bg-[#0047AB] hover:text-white transition-colors flex items-center justify-center space-x-2"
                    >
                      <Github className="w-4 h-4" />
                      <span>View Code</span>
                    </a>
                  )}
                  <Link
                  href={"/contact"}>
                  <button className="flex-1 bg-[#FFD700] text-[#1C1C1C] px-6 py-3 rounded-full font-medium hover:bg-[#E6C200] transition-colors">
                    Start Similar Project
                  </button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
