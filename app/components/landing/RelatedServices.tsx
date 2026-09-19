'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Layers } from 'lucide-react';
import Link from 'next/link';
import { useHydration } from '../../hooks/useHydration';
import { getRelatedServices } from '../../data/services';

interface RelatedServicesProps {
    currentServiceId: string;
}

export default function RelatedServices({ currentServiceId }: RelatedServicesProps) {
    const isHydrated = useHydration();
    const related = getRelatedServices(currentServiceId);

    if (related.length === 0) return null;

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 mb-6">
                        <Layers className="w-4 h-4 text-[#FFD700]" />
                        <span className="text-sm font-bold text-[#1C1C1C] tracking-wide">Explore More</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">
                        Related Services You Might Need
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        These services pair well together for maximum impact on your business growth.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {related.slice(0, 3).map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Link
                                href={`/services/${service.id}`}
                                className="group block bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#0047AB]/20 transition-all duration-300 h-full"
                            >
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    {service.icon}
                                </div>
                                <h3 className="text-xl font-bold text-[#1C1C1C] mb-3 group-hover:text-[#0047AB] transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
                                    {service.description}
                                </p>
                                <div className="flex items-center text-[#0047AB] font-bold text-sm group-hover:translate-x-2 transition-transform duration-300">
                                    <span>Explore {service.title}</span>
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Internal linking footer */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="text-center mt-10"
                >
                    <Link
                        href="/services"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#0047AB] text-[#0047AB] font-bold hover:bg-[#0047AB] hover:text-white transition-all duration-300"
                    >
                        View All Services
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
