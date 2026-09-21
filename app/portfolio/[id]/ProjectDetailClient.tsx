'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { projects } from '../../data/projects';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
    ArrowLeft,
    ExternalLink,
    Github,
    CheckCircle,
    Clock,
    DollarSign,
    Users,
    Target,
    Sparkles,
    ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProjectDetailClient() {
    const params = useParams();
    const id = params?.id as string | undefined;
    const project = projects.find((p) => p.id === id);
    const [backUrl, setBackUrl] = useState('/portfolio');

    // Referrer tracking for breadcrumbs back url
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const referrer = document.referrer;
            if (referrer) {
                try {
                    const refUrl = new URL(referrer);
                    if (refUrl.origin === window.location.origin && refUrl.pathname !== window.location.pathname && refUrl.pathname.startsWith('/portfolio')) {
                        sessionStorage.setItem('portfolio_project_referrer', refUrl.pathname + refUrl.search);
                        setBackUrl(refUrl.pathname + refUrl.search);
                        return;
                    }
                } catch (e) {}
            }
            
            const savedReferrer = sessionStorage.getItem('portfolio_project_referrer');
            if (savedReferrer) {
                setBackUrl(savedReferrer);
            }
        }
    }, []);

    if (!project) {
        return notFound();
    }

    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    const stagger = {
        animate: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <Navigation />

            <main className="flex-grow">
                {/* Immersive Hero Section */}
                <section className={`relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden`}>
                    {/* Dynamic Background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-90`}></div>
                    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <Link
                            href={backUrl}
                            className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors group"
                        >
                            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                            Back to Portfolio
                        </Link>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-white/10 backdrop-blur-md text-white border border-white/20 mb-6 shadow-sm">
                                    <span className="w-2 h-2 rounded-full bg-[#FFD700] mr-2 animate-pulse"></span>
                                    {project.category}
                                </div>
                                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
                                    {project.title}
                                </h1>
                                <p className="text-xl text-white/90 leading-relaxed max-w-xl mb-8 font-light">
                                    {project.longDescription}
                                </p>

                                <div className="flex flex-wrap gap-4">
                                    {project.liveUrl && (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#1C1C1C] rounded-full font-bold hover:bg-[#f0f0f0] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform duration-200"
                                        >
                                            Visit Live Site <ExternalLink className="w-4 h-4 ml-2" />
                                        </a>
                                    )}
                                    {project.githubUrl && (
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white/30 text-white rounded-full font-bold hover:bg-white/10 transition-colors backdrop-blur-sm"
                                        >
                                            View Code <Github className="w-4 h-4 ml-2" />
                                        </a>
                                    )}
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="relative"
                            >
                                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 transform rotate-1 hover:rotate-0 transition-transform duration-500 bg-gray-900 group">
                                    <div className="aspect-[4/3] relative">
                                        <Image
                                            src={project.images[0]}
                                            alt={project.title}
                                            fill
                                            priority
                                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                                            sizes="(min-width: 1024px) 50vw, 100vw"
                                        />
                                        {/* Overlay Gradient */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>
                                    </div>
                                </div>

                                {/* Decorative floaters */}
                                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#FFD700] rounded-full blur-2xl opacity-40 animate-pulse"></div>
                                <div className="absolute -top-6 -left-6 w-20 h-20 bg-white rounded-full blur-2xl opacity-30"></div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Quick Stats Bar */}
                <div className="border-b border-gray-200 bg-white relative z-20 -mt-8 mx-4 md:mx-auto max-w-7xl rounded-xl shadow-lg lg:mt-0 lg:rounded-none lg:shadow-none lg:bg-white/50 lg:backdrop-blur-sm lg:border-b-0">
                    <div className="max-w-7xl mx-auto px-6 py-6 lg:py-8 lg:px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-12 divide-x divide-gray-100">
                            <div className="text-center px-4">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Client</p>
                                <p className="font-bold text-gray-900 truncate">{project.client}</p>
                            </div>
                            <div className="text-center px-4">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Duration</p>
                                <p className="font-bold text-gray-900">{project.duration}</p>
                            </div>
                            <div className="text-center px-4">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Budget</p>
                                <p className="font-bold text-gray-900">{project.budget}</p>
                            </div>
                            <div className="text-center px-4">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Impact</p>
                                <p className="font-bold text-[#00C896]">+ROI</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

                        {/* Main Content */}
                        <div className="lg:col-span-8 space-y-16">

                            {/* Challenge & Solution */}
                            <motion.section variants={fadeIn} initial="initial" whileInView="animate" viewport={{ once: true }}>
                                <h2 className="text-3xl font-bold text-[#1C1C1C] mb-6 flex items-center">
                                    <Target className="w-8 h-8 text-[#0047AB] mr-3" />
                                    The Challenge & Solution
                                </h2>
                                <div className="prose prose-lg text-gray-600 max-w-none">
                                    <p>
                                        {project.description}
                                    </p>
                                    <p>
                                        To address the client's needs, we implemented a robust solution leveraging modern technologies. Our focus was on creating a scalable, user-friendly, and high-performance system that not only meets current demands but is also future-proof.
                                    </p>
                                </div>
                            </motion.section>

                            {/* Key Features Grid */}
                            <motion.section variants={stagger} initial="initial" whileInView="animate" viewport={{ once: true }}>
                                <h2 className="text-3xl font-bold text-[#1C1C1C] mb-8 flex items-center">
                                    <Sparkles className="w-8 h-8 text-[#FFD700] mr-3" />
                                    Key Features
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {project.features.map((feature, i) => (
                                        <motion.div
                                            key={i}
                                            variants={fadeIn}
                                            className="flex items-start p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                                        >
                                            <div className="bg-gray-50 p-2 rounded-lg mr-4 overflow-hidden shrink-0">
                                                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.color}`}></div>
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-900 mb-1">Feature {i + 1}</h4>
                                                <p className="text-gray-600 text-sm leading-relaxed">{feature}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.section>

                            {/* Tech Stack */}
                            <motion.section variants={fadeIn} initial="initial" whileInView="animate" viewport={{ once: true }}>
                                <h2 className="text-2xl font-bold text-[#1C1C1C] mb-6">Technologies Used</h2>
                                <div className="flex flex-wrap gap-3">
                                    {project.technologies.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="px-5 py-2.5 bg-white border border-gray-200 rounded-full text-gray-700 font-medium shadow-sm hover:border-[#0047AB] hover:text-[#0047AB] transition-colors cursor-default select-none group"
                                        >
                                            <span className="w-2 h-2 inline-block rounded-full bg-gray-300 mr-2 group-hover:bg-[#0047AB] transition-colors"></span>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </motion.section>

                            {/* Image Gallery */}
                            {project.images.length > 1 && (
                                <motion.section variants={stagger} initial="initial" whileInView="animate" viewport={{ once: true }}>
                                    <h2 className="text-3xl font-bold text-[#1C1C1C] mb-8 flex items-center">
                                        Project Gallery
                                    </h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        {project.images.slice(1).map((img, i) => (
                                            <motion.div key={i} variants={fadeIn} className="relative rounded-2xl overflow-hidden shadow-md aspect-video group bg-gray-100">
                                                <Image
                                                    src={img}
                                                    alt={`${project.title} gallery image ${i + 1}`}
                                                    fill
                                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                    sizes="(min-width: 1024px) 50vw, 100vw"
                                                />
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.section>
                            )}

                            {/* Impact/Results */}
                            <motion.section variants={fadeIn} initial="initial" whileInView="animate" viewport={{ once: true }} className="bg-[#1C1C1C] rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
                                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
                                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${project.color} opacity-20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2`}></div>

                                <h2 className="text-3xl font-bold mb-10 relative z-10">Real World Impact</h2>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
                                    {project.results.map((result, i) => (
                                        <div key={i} className="text-center group">
                                            <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300`}>
                                                {result.value}
                                            </div>
                                            <div className="h-1 w-12 bg-gray-700 mx-auto mb-3 rounded-full"></div>
                                            <p className="text-sm text-gray-400 font-medium leading-tight">{result.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.section>

                        </div>

                        {/* Sidebar (Sticky) */}
                        <div className="lg:col-span-4 space-y-8">
                            <div className="sticky top-32">
                                <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
                                    <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${project.color}`}></div>

                                    <h3 className="text-xl font-bold text-[#1C1C1C] mb-6">Let's Build Something Similar</h3>
                                    <p className="text-gray-600 mb-8 text-sm leading-relaxed">
                                        Inspired by this project? We can help you build a similar solution tailored to your specific business needs.
                                    </p>

                                    <div className="space-y-4">
                                        <Link href="/contact">
                                            <button className="w-full bg-[#1C1C1C] text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-lg flex items-center justify-center group">
                                                Start a Project
                                                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                            </button>
                                        </Link>
                                        <button className="w-full bg-white text-[#1C1C1C] border border-gray-200 py-4 rounded-xl font-bold hover:bg-gray-50 transition-colors flex items-center justify-center">
                                            Schedule a Call
                                        </button>
                                    </div>

                                    <div className="mt-8 pt-6 border-t border-gray-100">
                                        <div className="flex -space-x-3 justify-center mb-3">
                                            {[
                                                'https://randomuser.me/api/portraits/women/44.jpg',
                                                'https://randomuser.me/api/portraits/men/32.jpg',
                                                'https://randomuser.me/api/portraits/women/68.jpg'
                                            ].map((url, i) => (
                                                <div key={i} className="relative w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                                                    <Image
                                                        src={url}
                                                        alt="Satisfied Client"
                                                        fill
                                                        className="object-cover"
                                                        sizes="32px"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-center text-xs text-gray-500">Join 50+ satisfied clients</p>
                                    </div>
                                </div>

                                <div className="mt-8 bg-[#0047AB]/5 p-6 rounded-2xl border border-[#0047AB]/10">
                                    <h4 className="font-bold text-[#0047AB] mb-2 text-sm flex items-center">
                                        <CheckCircle className="w-4 h-4 mr-2" />
                                        100% Satisfaction Guarantee
                                    </h4>
                                    <p className="text-xs text-[#0047AB]/80">
                                        We prioritize code quality, performance, and communication.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
