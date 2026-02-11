'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';
import { useHydration } from '../../hooks/useHydration';

interface PainPoint {
    problem: string;
    solution: string;
}

interface PainPointsProps {
    painPoints: PainPoint[];
    serviceTitle: string;
}

export default function PainPoints({ painPoints, serviceTitle }: PainPointsProps) {
    const isHydrated = useHydration();

    return (
        <section className="py-20 bg-white relative overflow-hidden">
            {/* Subtle background accent */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#0047AB]/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-100 mb-6">
                        <AlertTriangle className="w-4 h-4 text-red-500" />
                        <span className="text-sm font-bold text-red-600 tracking-wide">Common Challenges</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">
                        Are You Struggling With These {serviceTitle} Problems?
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        You&apos;re not alone. These are the exact challenges we solve for businesses across Kenya every day.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {painPoints.map((point, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-xl hover:border-[#0047AB]/20 transition-all duration-300"
                        >
                            {/* Problem */}
                            <div className="flex items-start gap-4 mb-5">
                                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                                    <AlertTriangle className="w-5 h-5 text-red-500" />
                                </div>
                                <p className="text-gray-800 font-semibold text-lg leading-snug pt-1">
                                    {point.problem}
                                </p>
                            </div>

                            {/* Divider */}
                            <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent my-4" />

                            {/* Solution */}
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                                    <CheckCircle className="w-5 h-5 text-[#00C896]" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <Lightbulb className="w-4 h-4 text-[#FFD700]" />
                                        <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider">Our Solution</span>
                                    </div>
                                    <p className="text-gray-600 leading-relaxed">
                                        {point.solution}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
