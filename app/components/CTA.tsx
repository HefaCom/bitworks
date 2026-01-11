'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Sparkles } from 'lucide-react';
import { useHydration } from '../hooks/useHydration';

export default function CTA() {
    const isHydrated = useHydration();

    return (
        <section className="relative py-24 overflow-hidden bg-[#0A0F1C]">
            {/* Background Elements */}
            <div className="absolute inset-0">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#0047AB]/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#00C896]/10 rounded-full blur-[100px]"></div>
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5"></div>
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                >
                    {/* Eyebrow / Objection Handling */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                        <Sparkles className="w-4 h-4 text-[#FFD700]" />
                        <span className="text-[#00C896] text-sm font-bold tracking-wide uppercase">Limited Availability for New Clients</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                        Ready to Turn Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#FFA500] to-[#FFD700] animate-gradient-x">
                            Digital Potential into Profit?
                        </span>
                    </h2>

                    <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        Stop guessing. Start growing. Get a custom roadmap for your digital transformation—no strings attached.
                    </p>

                    {/* Social Proof / Risk Reversal List */}
                    <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm text-gray-300">
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-[#00C896]" />
                            <span>Free Initial Consultation</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-[#00C896]" />
                            <span>Custom Strategy Roadmap</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-[#00C896]" />
                            <span>100% Satisfaction Guarantee</span>
                        </div>
                    </div>

                    {/* Magnetic Main CTA */}
                    <div className="pt-8">
                        <Link
                            href="/contact"
                            className="group relative inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-[#0A0F1C] bg-[#FFD700] rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,215,0,0.5)]"
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                Claim Your Free Strategy Session
                                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                            </span>

                            {/* Shine Effect */}
                            <div className="absolute inset-0 -translate-x-[100%] group-hover:translate-x-[100%] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 ease-in-out skew-x-12"></div>
                        </Link>
                        <p className="mt-4 text-sm text-white/40">
                            No credit card required. No obligation.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
