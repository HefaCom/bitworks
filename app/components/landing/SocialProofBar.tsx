'use client';

import { motion } from 'framer-motion';
import { Users, CheckCircle, Star, TrendingUp, Zap } from 'lucide-react';

/**
 * Social proof bar – stats + response time.
 * Fake "limited slots" counter and fake "live activity" ticker removed.
 * Stats are placeholders — will be imported from lib/company-stats.ts in Phase 4.
 */

const stats = [
    { icon: <Users className="w-5 h-5" />, value: '{{TODO: HEZRON — real client count}}', label: 'Businesses Served', color: 'text-[#0047AB]' },
    { icon: <CheckCircle className="w-5 h-5" />, value: '{{TODO: HEZRON — real project count}}', label: 'Projects Delivered', color: 'text-[#00C896]' },
    { icon: <Star className="w-5 h-5" />, value: '{{TODO: HEZRON — real satisfaction %}}', label: 'Client Satisfaction', color: 'text-[#FFD700]' },
    { icon: <TrendingUp className="w-5 h-5" />, value: '{{TODO: HEZRON — real years}}', label: 'Years Experience', color: 'text-purple-500' },
];

interface SocialProofBarProps {
    serviceTitle?: string;
    cityName?: string;
}

export default function SocialProofBar({ serviceTitle, cityName }: SocialProofBarProps) {
    return (
        <section className="py-12 bg-white border-y border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="text-center"
                        >
                            <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gray-50 mb-3 ${stat.color}`}>
                                {stat.icon}
                            </div>
                            <div className="text-2xl md:text-3xl font-bold text-[#1C1C1C]">{stat.value}</div>
                            <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Response Time */}
                <div className="flex justify-center pt-6 border-t border-gray-100">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-2 px-5 py-3 rounded-full bg-blue-50 border border-blue-100"
                    >
                        <Zap className="w-4 h-4 text-[#0047AB]" />
                        <span className="text-sm font-semibold text-[#0047AB]">
                            Average response: <span className="font-extrabold">under 2 hours</span>
                        </span>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
