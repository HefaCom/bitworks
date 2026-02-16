'use client';

import { motion } from 'framer-motion';
import { MapPin, ArrowRight, Building2 } from 'lucide-react';
import Link from 'next/link';
import { useHydration } from '../../hooks/useHydration';
import { cities } from '../../data/cities';

interface LocalSEOProps {
    serviceSlug: string;
    serviceTitle: string;
    nearMeKeywords: string[];
}

export default function LocalSEO({ serviceSlug, serviceTitle, nearMeKeywords }: LocalSEOProps) {
    const isHydrated = useHydration();

    return (
        <section className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#00C896]/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0047AB]/5 border border-[#0047AB]/10 mb-6">
                        <MapPin className="w-4 h-4 text-[#0047AB]" />
                        <span className="text-sm font-bold text-[#0047AB] tracking-wide">Serving All of Kenya and abroad</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">
                        {serviceTitle} Near Me — Across Kenya and abroad
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Based in Nairobi, we serve businesses across Kenya and abroad with professional {serviceTitle.toLowerCase()} services — remotely and on-site.
                    </p>
                </motion.div>

                {/* City Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6 mb-16">
                    {cities.map((city, index) => (
                        <motion.div
                            key={city.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            viewport={{ once: true }}
                        >
                            <Link
                                href={`/${serviceSlug}/${city.slug}`}
                                className="group block bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#0047AB]/20 transition-all duration-300"
                            >
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-xl bg-[#0047AB]/10 flex items-center justify-center group-hover:bg-[#0047AB]/20 transition-colors">
                                        <MapPin className="w-5 h-5 text-[#0047AB]" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[#1C1C1C] group-hover:text-[#0047AB] transition-colors">
                                            {city.name}
                                        </h3>
                                        <span className="text-xs text-gray-500">{city.region} • {city.population}</span>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{city.description}</p>
                                <div className="flex flex-wrap gap-1 mb-3">
                                    {city.economicFocus.slice(0, 2).map(focus => (
                                        <span key={focus} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
                                            {focus}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex items-center text-[#0047AB] text-sm font-semibold group-hover:translate-x-1 transition-transform duration-300">
                                    <span>{serviceTitle} in {city.name}</span>
                                    <ArrowRight className="w-4 h-4 ml-1 flex-shrink-0" />
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Near Me FAQ */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-sm"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <Building2 className="w-6 h-6 text-[#0047AB]" />
                        <h3 className="text-xl font-bold text-[#1C1C1C]">
                            Looking for {serviceTitle.toLowerCase()} near you?
                        </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {cities.slice(0, 4).map(city => (
                            <div key={city.slug} className="bg-gray-50 rounded-xl p-4">
                                <p className="font-semibold text-[#1C1C1C] mb-1">
                                    Do you offer {serviceTitle.toLowerCase()} near me in {city.name}?
                                </p>
                                <p className="text-sm text-gray-600">
                                    Yes! We serve {city.name} clients with full {serviceTitle.toLowerCase()} services.
                                    Whether on-site or remote, we deliver the same quality.{' '}
                                    <Link
                                        href={`/${serviceSlug}/${city.slug}`}
                                        className="text-[#0047AB] font-semibold hover:underline"
                                    >
                                        Learn more about {serviceTitle.toLowerCase()} in {city.name} →
                                    </Link>
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Hidden semantic keywords for SEO */}
                    <div className="sr-only" aria-hidden="true">
                        {nearMeKeywords.map(kw => (
                            <span key={kw}>{kw}</span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
