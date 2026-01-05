'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import ExplodingCanvas from './ExplodingCanvas';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface SlideData {
    title: React.ReactNode;
    subtitle: string;
    details?: { title: string; desc: string; color: string }[]; // Optional details for middle section
    cta?: { text: string; href: string }; // Optional CTA for last section
}

interface ScrollytellingSectionProps {
    slides: [SlideData, SlideData, SlideData]; // Enforce exactly 3 slides for now to match the animation logic
}

export default function ScrollytellingSection({ slides }: ScrollytellingSectionProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    // Track scroll progress within this specific container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Smooth out the progress for the canvas animation
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // --- Text Opacity Transforms ---
    // Section 1: Introduction (0.0 - 0.3)
    const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

    // Section 2: Middle / "Under the Hood" (0.3 - 0.6)
    const opacity2 = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.3, 0.7], [50, -50]);

    // Section 3: Call to Action / Conclusion (0.7 - 1.0)
    const opacity3 = useTransform(scrollYProgress, [0.7, 0.8, 1], [0, 1, 1]);
    const y3 = useTransform(scrollYProgress, [0.7, 1], [50, 0]);

    const [progressValue, setProgressValue] = useState(0);

    useEffect(() => {
        return smoothProgress.on("change", (latest) => {
            setProgressValue(latest);
        });
    }, [smoothProgress]);

    return (
        <div ref={containerRef} className="relative h-[400vh] bg-neutral-950">

            {/* Sticky Container */}
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

                {/* Canvas Background */}
                <div className="absolute inset-0 z-0">
                    <ExplodingCanvas progress={progressValue} />
                </div>

                {/* --- Content Overlays --- */}
                <div className="relative z-10 max-w-7xl mx-auto px-4 w-full h-full pointer-events-none">

                    {/* Section 1 */}
                    <motion.div
                        style={{ opacity: opacity1, y: y1 }}
                        className="absolute inset-0 flex flex-col justify-center items-center text-center"
                    >
                        <div className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                            {slides[0].title}
                        </div>
                        <p className="text-xl text-neutral-300 max-w-2xl mx-auto">
                            {slides[0].subtitle}
                        </p>
                        <div className="mt-12 animate-bounce">
                            <span className="text-neutral-500 text-sm uppercase tracking-widest">Scroll Down</span>
                        </div>
                    </motion.div>

                    {/* Section 2 */}
                    <motion.div
                        style={{ opacity: opacity2, y: y2 }}
                        className="absolute inset-0 flex flex-col justify-center items-center text-center"
                    >
                        <div className="text-4xl md:text-6xl font-bold text-white mb-6">
                            {slides[1].title}
                        </div>

                        {slides[1].details && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-4xl w-full px-4 mt-8">
                                {slides[1].details.map((item, idx) => (
                                    <div key={idx} className="p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
                                        <h3 className={`font-bold text-xl mb-2`} style={{ color: item.color }}>{item.title}</h3>
                                        <p className="text-neutral-400">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                        {!slides[1].details && (
                            <p className="text-xl text-neutral-300 max-w-2xl mx-auto">{slides[1].subtitle}</p>
                        )}
                    </motion.div>

                    {/* Section 3 */}
                    <motion.div
                        style={{ opacity: opacity3, y: y3 }}
                        className="absolute inset-0 flex flex-col justify-center items-center text-center pointer-events-auto"
                    >
                        <div className="text-5xl md:text-7xl font-bold text-white mb-8">
                            {slides[2].title}
                        </div>
                        <p className="text-xl text-neutral-300 max-w-2xl mx-auto mb-10">
                            {slides[2].subtitle}
                        </p>

                        {slides[2].cta ? (
                            <Link href={slides[2].cta.href} className="group relative inline-flex items-center justify-center px-8 py-4 bg-[#FFD700] text-[#1C1C1C] text-lg font-bold rounded-full overflow-hidden transition-transform hover:scale-105">
                                <span className="relative z-10 flex items-center gap-2">
                                    {slides[2].cta.text}
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </span>
                                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
                            </Link>
                        ) : (
                            <Link href="/contact" className="group relative inline-flex items-center justify-center px-8 py-4 bg-[#FFD700] text-[#1C1C1C] text-lg font-bold rounded-full overflow-hidden transition-transform hover:scale-105">
                                <span className="relative z-10 flex items-center gap-2">
                                    Get Started
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </span>
                                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
                            </Link>
                        )}
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
