'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, CheckCircle, Star, Clock, TrendingUp, MapPin, Zap } from 'lucide-react';

const stats = [
    { icon: <Users className="w-5 h-5" />, value: '50+', label: 'Businesses Served', color: 'text-[#0047AB]' },
    { icon: <CheckCircle className="w-5 h-5" />, value: '200+', label: 'Projects Delivered', color: 'text-[#00C896]' },
    { icon: <Star className="w-5 h-5" />, value: '98%', label: 'Client Satisfaction', color: 'text-[#FFD700]' },
    { icon: <TrendingUp className="w-5 h-5" />, value: '5+', label: 'Years Experience', color: 'text-purple-500' },
];

const recentActivities = [
    { city: 'Nairobi', action: 'requested a quote', timeAgo: '3 min ago' },
    { city: 'Johannesburg', action: 'started a project', timeAgo: '7 min ago' },
    { city: 'Cairo', action: 'booked a consultation', timeAgo: '12 min ago' },
    { city: 'Kampala', action: 'requested a quote', timeAgo: '18 min ago' },
    { city: 'Riyadh', action: 'started a project', timeAgo: '24 min ago' },
    { city: 'Casablanca', action: 'booked a consultation', timeAgo: '31 min ago' },
    { city: 'Cape Town', action: 'requested a demo', timeAgo: '38 min ago' },
    { city: 'Mombasa', action: 'started a project', timeAgo: '45 min ago' },
    { city: 'Mogadishu', action: 'requested a quote', timeAgo: '52 min ago' },
    { city: 'Jeddah', action: 'booked a consultation', timeAgo: '1 hr ago' },
    { city: 'Marrakesh', action: 'started a project', timeAgo: '1 hr ago' },
    { city: 'Durban', action: 'requested a demo', timeAgo: '2 hrs ago' },
];

interface SocialProofBarProps {
    serviceTitle?: string;
    cityName?: string;
}

export default function SocialProofBar({ serviceTitle, cityName }: SocialProofBarProps) {
    const [currentActivity, setCurrentActivity] = useState(0);
    const [showActivity, setShowActivity] = useState(false);
    const [slotsLeft, setSlotsLeft] = useState(3); // deterministic initial for SSR

    // Randomize after hydration to avoid mismatch
    useEffect(() => {
        setSlotsLeft(Math.floor(Math.random() * 3) + 2); // 2-4
    }, []);

    // Cycle through recent activities
    useEffect(() => {
        const showTimer = setTimeout(() => setShowActivity(true), 3000);

        const cycleTimer = setInterval(() => {
            setShowActivity(false);
            setTimeout(() => {
                setCurrentActivity((prev) => (prev + 1) % recentActivities.length);
                setShowActivity(true);
            }, 500);
        }, 6000);

        return () => {
            clearTimeout(showTimer);
            clearInterval(cycleTimer);
        };
    }, []);

    const activity = recentActivities[currentActivity];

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

                {/* Urgency + Live Activity Row */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-100">
                    {/* Urgency — Limited Slots */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3 px-5 py-3 rounded-full bg-red-50 border border-red-100"
                    >
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                        </span>
                        <span className="text-sm font-semibold text-red-700">
                            Only <span className="font-extrabold">{slotsLeft} spots</span> left for {cityName || 'new clients'} this month
                        </span>
                    </motion.div>

                    {/* Live Activity Ticker */}
                    <AnimatePresence mode="wait">
                        {showActivity && (
                            <motion.div
                                key={currentActivity}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.4 }}
                                className="flex items-center gap-2 px-5 py-3 rounded-full bg-green-50 border border-green-100"
                            >
                                <MapPin className="w-4 h-4 text-green-600" />
                                <span className="text-sm text-green-700">
                                    Someone in <span className="font-bold">{activity.city}</span>{' '}
                                    {activity.action} for {serviceTitle?.toLowerCase() || 'a project'}{' '}
                                    <span className="text-green-500 font-medium">{activity.timeAgo}</span>
                                </span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Response Time */}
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
