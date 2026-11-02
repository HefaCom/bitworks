'use client';

import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { useHydration } from '../hooks/useHydration';
import { useState } from 'react';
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
import React from 'react';
import { usePathname } from 'next/navigation';
import SEODeepDive from '../components/SEODeepDive';
import CTA from '../components/CTA';
import ServicePricingModal from '../components/services/ServicePricingModal';
import { formatPriceForPath } from '../utils/currency';

const services = [
    {
        id: 'web-development',
        title: 'Web Development',
        description: 'Build modern, high-performance websites with seamless M-Pesa, PayPal, and card integrations. We design for conversion and scalability.',
        icon: <Globe className="w-12 h-12" />,
        features: [
            'Responsive design for all devices',
            'M-Pesa and payment integrations',
            'SEO optimized for local search',
            'Fast loading and performance',
            'Scalable architecture',
            'Progressive Web Apps (PWA)',
            'Custom web applications',
            'E-commerce solutions'
        ],
        technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
        color: 'from-blue-500 to-blue-600',
        bgColor: 'bg-blue-50',
        mvpPackage: {
            name: 'The Market Dominator MVP',
            hook: 'Your competitors are already online. Don\'t get left behind.',
            price: 'Starting at KSh 45,000',
            includes: ['High-Converting Design', 'M-Pesa STK Integration', '3 Months Free Support']
        }
    },
    {
        id: 'mobile-development',
        title: 'Mobile App Development',
        description: 'Launch native-quality iOS and Android apps. We build scalable, high-performance mobile experiences that users love.',
        icon: <Smartphone className="w-12 h-12" />,
        features: [
            'iOS and Android development',
            'Cross-platform solutions',
            'M-Pesa and mobile payments',
            'Push notifications',
            'Offline functionality',
            'App Store deployment',
            'Real-time features',
            'User-centric design'
        ],
        technologies: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'Firebase', 'GraphQL'],
        color: 'from-cyan-500 to-cyan-600',
        bgColor: 'bg-cyan-50',
        mvpPackage: {
            name: 'The "Uber-for-X" Starter',
            hook: 'Turn your idea into a downloadable reality in weeks, not months.',
            price: 'Starting at KSh 95,000',
            includes: ['iOS & Android Apps', 'User Authentication', 'Push Notifications']
        }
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
        bgColor: 'bg-emerald-50',
        mvpPackage: {
            name: 'The Profit Seeker Dashboard',
            hook: 'Stop guessing. Start knowing exactly where your money is.',
            price: 'Starting at KSh 50,000',
            includes: ['Real-time Sales Tracker', '3 Data Sources', 'Automated Reports']
        }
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
        bgColor: 'bg-purple-50',
        mvpPackage: {
            name: 'The Viral Command Center',
            hook: 'Manage 100s of influencers without hiring a single manager.',
            price: 'Starting at KSh 65,000',
            includes: ['Campaign Tracking', 'Automated M-Pesa Payouts', 'Performance Heatmap']
        }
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
            'Inventory management',
            'Data synchronization',
            'Custom webhooks',
            'Zapier alternatives',
            'Business process automation',
            'Custom automation solutions',
            'AI-powered automation & n8n',
        ],
        technologies: ['Python', 'Zapier', 'Webhooks', 'REST APIs', 'GraphQL', 'Docker', 'AWS Lambda', 'Node.js', 'PostgreSQL', 'n8n', 'AI', 'Aws Lambda', 'LLMs', 'LangChain', 'LangGraph'],
        color: 'from-orange-500 to-orange-600',
        bgColor: 'bg-orange-50',
        mvpPackage: {
            name: 'The "Zero-Work" Workflow',
            hook: 'Save 20+ hours a week. Let robots do the boring stuff.',
            price: 'Starting at KSh 38,000',
            includes: ['Lead Capture Automation', 'CRM & M-Pesa Sync', 'Email Sequences']
        }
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
        bgColor: 'bg-red-50',
        mvpPackage: {
            name: 'The Google First-Page Blueprint',
            hook: 'The best place to hide a dead body is page 2. We put you on Page 1.',
            price: 'Starting at KSh 20,000/mo',
            includes: ['Technical Audit', 'Google Business Optimization', 'Content & Backlinks']
        }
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

export default function ServicesClient() {
    const isHydrated = useHydration();
    const pathname = usePathname();
    const [activeService, setActiveService] = useState(services[0].id);
    const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
    const [pricingModalServiceId, setPricingModalServiceId] = useState<string>('custom-software-development');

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
                <section className="relative pt-24 pb-32 bg-gradient-to-br from-[#0047AB] to-[#00C896] overflow-hidden">
                    {/* Background Curve */}
                    <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-0">
                        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] sm:h-[100px] lg:h-[150px] fill-gray-50">
                            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25"></path>
                            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5"></path>
                            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
                        </svg>
                    </div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                            {/* Left Side - Content */}
                            <motion.div
                                initial={{ opacity: 0, x: -60 }}
                                animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                className="space-y-6 sm:space-y-8 text-center lg:text-left"
                            >
                                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight px-4 sm:px-0 text-white">
                                    Helping You Discover, Your <br />
                                    <span className="text-white">Next Big Thing!</span>
                                </h1>

                                <div className="space-y-4 max-w-xl mx-auto lg:mx-0 text-white/90 text-lg sm:text-xl leading-relaxed font-light">
                                    <p>
                                        At Bitworks, we bring your ideas to life—transforming your vision into powerful digital solutions from the ground up. From strategic business analysis to fully developed digital products, we craft each project with precision and creativity.
                                    </p>
                                    <p className="hidden md:block">
                                        Whether it's cutting-edge web development, sleek design, or data-driven marketing, our team builds engaging, user-friendly platforms. Partner with us to stand out in a competitive digital world.
                                    </p>
                                </div>

                                <div className="pt-2 flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start px-4 sm:px-0">
                                    <Link
                                        href="/contact"
                                        className="bg-[#FFD700] hover:bg-[#E6C200] text-[#1C1C1C] px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 min-w-[180px]"
                                    >
                                        <span>Contact Us</span>
                                        <div className="bg-white/20 rounded-full p-1 ml-2">
                                            <ArrowRight className="w-4 h-4" />
                                        </div>
                                    </Link>
                                </div>

                                {/* Business Excellence Badge for Desktop */}
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                    className="hidden lg:flex mt-12 bg-white rounded-xl shadow-2xl p-4 max-w-md items-center gap-4 relative transform hover:scale-105 transition-transform duration-300"
                                >
                                    <div className="relative w-16 h-16 flex-shrink-0">
                                        {/* Gold Seal Effect */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700] to-[#B8860B] rounded-full flex items-center justify-center shadow-lg border-2 border-[#FAFAD2] z-10">
                                            <div className="text-center">
                                                <span className="block text-[12px] font-bold text-[#8B4513] leading-none">100%</span>
                                                <span className="block text-[10px] font-bold text-[#8B4513] leading-tight">BEST</span>
                                            </div>
                                        </div>
                                        {/* Ribbon tails */}
                                        <div className="absolute bottom-[-6px] left-[10px] w-4 h-6 bg-[#DAA520] transform rotate-12 z-0 clip-ribbon"></div>
                                        <div className="absolute bottom-[-6px] right-[10px] w-4 h-6 bg-[#B8860B] transform -rotate-12 z-0 clip-ribbon"></div>
                                    </div>
                                    <div className="text-left">
                                        <p className="text-gray-800 font-bold text-lg">100% Best, Choice Of Clients</p>
                                        <p className="text-[#0047AB] font-bold text-base">Business Excellence</p>
                                    </div>
                                </motion.div>
                            </motion.div>

                            {/* Right Side - Visual - Desktop Only */}
                            <motion.div
                                initial={{ opacity: 0, x: 60 }}
                                animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="relative hidden lg:block"
                            >
                                <div className="relative transform scale-90">
                                    {/* Background Circle */}
                                    <motion.div
                                        className="absolute inset-0 w-full h-full"
                                        animate={isHydrated ? { rotate: 360 } : { rotate: 0 }}
                                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    >
                                        <div className="w-full h-full border-4 border-white/20 rounded-full"></div>
                                    </motion.div>

                                    {/* Service Icons Grid - Adapted colors for blue bg */}
                                    <div className="relative z-10 grid grid-cols-2 gap-4 p-6">
                                        <motion.div
                                            className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <Globe className="w-10 h-10 text-[#FFD700] mx-auto mb-3" />
                                            <h3 className="text-white font-bold text-sm">Web Development</h3>
                                        </motion.div>
                                        <motion.div
                                            className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <Smartphone className="w-10 h-10 text-[#00C896] mx-auto mb-3" />
                                            <h3 className="text-white font-bold text-sm">Mobile Apps</h3>
                                        </motion.div>
                                        <motion.div
                                            className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <BarChart3 className="w-10 h-10 text-[#FF6B6B] mx-auto mb-3" />
                                            <h3 className="text-white font-bold text-sm">Data Analytics</h3>
                                        </motion.div>
                                        <motion.div
                                            className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <Users className="w-10 h-10 text-[#FFD700] mx-auto mb-3" />
                                            <h3 className="text-white font-bold text-sm">Influencer Systems</h3>
                                        </motion.div>
                                        <motion.div
                                            className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <Zap className="w-10 h-10 text-[#00C896] mx-auto mb-3" />
                                            <h3 className="text-white font-bold text-sm">Automation</h3>
                                        </motion.div>
                                        <motion.div
                                            className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <Search className="w-10 h-10 text-[#FF6B6B] mx-auto mb-3" />
                                            <h3 className="text-white font-bold text-sm">SEO & Digital Marketing</h3>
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
                                        <CheckCircle className="w-8 h-8 text-[#1C1C1C]" />
                                    </motion.div>

                                    <motion.div
                                        className="absolute -bottom-4 -left-4 w-12 h-12 bg-[#00C896] rounded-full flex items-center justify-center shadow-lg"
                                        animate={isHydrated ? {
                                            y: [0, 10, 0],
                                            scale: [1, 1.1, 1]
                                        } : { y: 0, scale: 1 }}
                                        transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                                    >
                                        <Star className="w-6 h-6 text-white" />
                                    </motion.div>
                                </div>
                            </motion.div>

                            {/* Mobile Visual - Simple floating elements */}
                            <motion.div
                                className="relative lg:hidden flex flex-col justify-center items-center py-8"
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
                                    <div className="relative z-10 w-48 h-48 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10">
                                        <div className="w-32 h-32 bg-gradient-to-br from-[#FFD700]/20 to-[#00C896]/20 rounded-full flex items-center justify-center">
                                            <Globe className="w-16 h-16 text-white/80" />
                                        </div>
                                    </div>

                                    {/* Floating elements retained for mobile */}
                                </div>

                                {/* Business Excellence Badge for Mobile */}
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                    className="mt-8 bg-white rounded-xl shadow-xl p-3 flex items-center gap-3 relative max-w-xs"
                                >
                                    <div className="relative w-12 h-12 flex-shrink-0">
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700] to-[#B8860B] rounded-full flex items-center justify-center shadow-lg border border-[#FAFAD2]">
                                            <div className="text-center">
                                                <span className="block text-[9px] font-bold text-[#8B4513] leading-none">100%</span>
                                                <span className="block text-[8px] font-bold text-[#8B4513] leading-tight">BEST</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-gray-800 font-bold text-sm">100% Best Choice</p>
                                        <p className="text-[#5D8CA6] font-bold text-xs">Business Excellence</p>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Services Grid (Redesigned Tabs) */}
                <section className="py-20 bg-gray-50 min-h-[800px]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Header */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="mb-16"
                        >
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#1C1C1C] mb-6 leading-tight">
                                We are <span className="text-[#0047AB] relative">
                                    shaping your dreams
                                    {/* Underline decoration */}
                                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-[#00C896] opacity-30" viewBox="0 0 200 9" xmlns="http://www.w3.org/2000/svg">
                                        <path fill="currentColor" d="M2.1 2.5a363.3 363.3 0 0 1 195.3-1.6c-24-1.5-47.8-2.6-71.6-3.4C80 2.2 34 3.3 2.1 2.5Z" />
                                    </svg>
                                </span>
                                <br />
                                into a digital reality
                            </h2>
                            <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
                                At Bitworks, we deliver digital solutions that power progress. Our diverse service portfolio is designed to support businesses at every stage of their digital journey—whether you're launching a startup or scaling an enterprise.
                            </p>
                        </motion.div>

                        {/* Tabbed Interface */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                            {/* Left Column: Vertical Tabs (Desktop) / Horizontal Scroll (Mobile) */}
                            <div className="lg:col-span-4 flex overflow-x-auto lg:overflow-visible lg:flex-col gap-3 pb-4 lg:pb-0 snap-x hide-scrollbar">
                                {services.map((service) => (
                                    <button
                                        key={service.id}
                                        onClick={() => setActiveService(service.id)}
                                        className={`min-w-[200px] lg:min-w-0 lg:w-full text-left px-4 py-3 lg:px-6 lg:py-4 rounded-xl transition-all duration-300 flex items-center space-x-3 lg:space-x-4 group snap-center border ${activeService === service.id
                                            ? 'bg-gradient-to-r from-[#0047AB] to-[#003A8A] text-white shadow-lg transform scale-[1.02] border-transparent'
                                            : 'bg-white border-gray-200 text-gray-600 hover:border-[#0047AB] hover:text-[#0047AB]'
                                            }`}
                                    >
                                        <div className={`p-1.5 lg:p-2 rounded-lg flex-shrink-0 ${activeService === service.id ? 'bg-white/20' : 'bg-gray-100 group-hover:bg-[#0047AB]/10'
                                            }`}>
                                            {/* Cloning icon to force size */}
                                            {React.cloneElement(service.icon, { className: `w-5 h-5 lg:w-6 lg:h-6 ${activeService === service.id ? 'text-white' : 'text-[#0047AB]'}` })}
                                        </div>
                                        <span className="font-semibold text-sm lg:text-lg whitespace-nowrap lg:whitespace-normal">{service.title}</span>
                                        {activeService === service.id && (
                                            <motion.div layoutId="activeTabIndicator" className="ml-auto hidden lg:block">
                                                <ArrowRight className="w-5 h-5" />
                                            </motion.div>
                                        )}
                                    </button>
                                ))}
                            </div>

                            {/* Right Column: Content Area */}
                            <div className="lg:col-span-8">
                                <AnimatePresence mode="wait">
                                    {services.map((service) => (
                                        activeService === service.id && (
                                            <motion.div
                                                key={service.id}
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                transition={{ duration: 0.4 }}
                                                className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 min-h-[500px]"
                                            >
                                                <div className="flex items-center space-x-3 mb-6">
                                                    <h3 className="text-3xl font-bold text-[#1C1C1C]">
                                                        {service.title.split(' ')[0]} <span className="text-[#0047AB]">{service.title.split(' ').slice(1).join(' ')}</span>
                                                    </h3>
                                                </div>

                                                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                                    {service.description}
                                                </p>

                                                {/* Features List */}
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-10">
                                                    {service.features.map((feature, idx) => (
                                                        <motion.div
                                                            key={idx}
                                                            initial={{ opacity: 0, y: 10 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            transition={{ delay: idx * 0.05 }}
                                                            className="flex items-start space-x-3"
                                                        >
                                                            <div className="mt-1 bg-[#00C896]/10 p-1 rounded-full">
                                                                <CheckCircle className="w-4 h-4 text-[#00C896]" />
                                                            </div>
                                                            <span className="text-gray-700">{feature}</span>
                                                        </motion.div>
                                                    ))}
                                                </div>

                                                {/* Technologies Pill List */}

                                                {/* MVP Offer Card */}
                                                {service.mvpPackage && (
                                                    <motion.div
                                                        initial={{ opacity: 0, scale: 0.95 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        transition={{ delay: 0.2 }}
                                                        className="bg-gradient-to-br from-[#1C1C1C] to-[#2C2C2C] rounded-2xl p-6 sm:p-8 mb-10 text-white relative overflow-hidden group shadow-2xl"
                                                    >
                                                        {/* Gold Glow Effect */}
                                                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFD700] opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 group-hover:opacity-20 transition-opacity duration-500"></div>

                                                        <div className="relative z-10">
                                                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                                                                <div>
                                                                    <span className="inline-block py-1 px-3 rounded-full bg-[#FFD700] text-[#1C1C1C] text-xs font-bold uppercase tracking-wider mb-2">
                                                                        Most Popular Package
                                                                    </span>
                                                                    <h4 className="text-2xl font-bold text-white">{service.mvpPackage.name}</h4>
                                                                </div>
                                                                <div className="text-right">
                                                                    <p className="text-sm text-gray-400">Investment</p>
                                                                    <p className="text-[#FFD700] font-bold text-xl">{formatPriceForPath(service.mvpPackage.price, pathname)}</p>
                                                                </div>
                                                            </div>

                                                            <p className="text-gray-300 italic mb-6 text-lg">"{service.mvpPackage.hook}"</p>

                                                            <div className="space-y-3 mb-8">
                                                                {service.mvpPackage.includes.map((item, idx) => (
                                                                    <div key={idx} className="flex items-center space-x-3">
                                                                        <div className="bg-[#FFD700] rounded-full p-1">
                                                                            <CheckCircle className="w-3 h-3 text-[#1C1C1C]" />
                                                                        </div>
                                                                        <span className="text-gray-200 font-medium">{item}</span>
                                                                    </div>
                                                                ))}
                                                            </div>

                                                            <Link
                                                                href="/contact"
                                                                className="w-full block text-center bg-white text-[#1C1C1C] py-3 rounded-xl font-bold hover:bg-[#FFD700] transition-colors duration-300"
                                                            >
                                                                Get This Package
                                                            </Link>
                                                        </div>
                                                    </motion.div>
                                                )}

                                                <div className="mb-10">
                                                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Powered By</h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {service.technologies.map((tech, idx) => (
                                                            <span key={idx} className="px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm font-medium text-gray-600">
                                                                {tech}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Actions */}
                                                <div className="flex flex-wrap gap-4 items-center">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setPricingModalServiceId(service.id);
                                                            setIsPricingModalOpen(true);
                                                        }}
                                                        className="inline-flex items-center space-x-2 bg-[#0047AB] text-white px-7 py-3.5 rounded-full font-bold text-base hover:bg-[#003A8A] transition-all shadow-md hover:shadow-lg cursor-pointer"
                                                    >
                                                        <span>View Pricing & Scope Tiers</span>
                                                        <ArrowRight className="w-4 h-4" />
                                                    </button>
                                                    <Link
                                                        href={`/services/${service.id}`}
                                                        className="inline-flex items-center space-x-2 bg-gray-100 text-[#1C1C1C] px-7 py-3.5 rounded-full font-bold text-base hover:bg-gray-200 transition-all border border-gray-200"
                                                    >
                                                        <span>Deep Dive Service Page</span>
                                                        <ArrowRight className="w-4 h-4" />
                                                    </Link>
                                                </div>

                                            </motion.div>
                                        )
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>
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
                <section className="pt-20 text-white">
                    <div className=" ">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <CTA />
                        </motion.div>
                    </div>
                </section>



            </main>

            {/* Global Reusable Service Pricing Modal */}
            <ServicePricingModal
                isOpen={isPricingModalOpen}
                onClose={() => setIsPricingModalOpen(false)}
                initialServiceId={pricingModalServiceId}
            />

            <Footer />
        </div>
    );
}
