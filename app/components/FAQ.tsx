'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import Link from 'next/link';

const faqs = [
    {
        question: "How much does web design cost in Kenya?",
        answer: (
            <>
                Our web design pricing is tailored to your specific needs, ranging from affordable packages for small businesses to custom enterprise solutions. For a detailed breakdown, check out our{" "}
                <Link href="/services/web-mobile-development" className="text-[#0047AB] font-semibold hover:underline">
                    Web & Mobile Development services
                </Link>
                {" "}or contact us for a free quote.
            </>
        )
    },
    {
        question: "Do you offer SEO services to improve Google rankings?",
        answer: (
            <>
                Yes, we specialize in data-driven SEO strategies to boost your visibility. Our{" "}
                <Link href="/services/seo-optimization" className="text-[#0047AB] font-semibold hover:underline">
                    SEO & Digital Marketing
                </Link>
                {" "}packages include keyword research, on-page optimization, and technical SEO to help you rank higher on Google.
            </>
        )
    },
    {
        question: "Can you build mobile apps for Android and iOS?",
        answer: (
            <>
                Absolutely. We develop high-performance native and cross-platform mobile applications. Learn more about our mobile solutions on our{" "}
                <Link href="/services/web-mobile-development" className="text-[#0047AB] font-semibold hover:underline">
                    App Development page
                </Link>.
            </>
        )
    },
    {
        question: "What is data analytics and how can it help my business?",
        answer: (
            <>
                Data analytics converts your raw business data into actionable insights for better decision-making. We help you unlock this value through our{" "}
                <Link href="/services/data-analytics-ai" className="text-[#0047AB] font-semibold hover:underline">
                    Data Analytics & AI solutions
                </Link>.
            </>
        )
    },
    {
        question: "How do I start a project with BitWorks?",
        answer: (
            <>
                Starting is easy! Simply visit our{" "}
                <Link href="/contact" className="text-[#0047AB] font-semibold hover:underline">
                    Contact page
                </Link>
                {" "}to schedule a free consultation. We'll discuss your goals and propose a custom strategy for your success.
            </>
        )
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-full mb-4">
                        <HelpCircle className="w-6 h-6 text-[#0047AB]" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Find answers to common questions about our services, pricing, and process.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
                        >
                            <button
                                id={`faq-btn-${index}`}
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0047AB] focus-visible:ring-offset-2 bg-white hover:bg-gray-50 transition-colors"
                                aria-expanded={openIndex === index}
                                aria-controls={`faq-panel-${index}`}
                            >
                                <span className="text-lg font-semibold text-[#1C1C1C] pr-8">
                                    {faq.question}
                                </span>
                                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 ${openIndex === index ? 'bg-[#0047AB] text-white' : 'bg-gray-100 text-gray-500'}`}>
                                    {openIndex === index ? (
                                        <Minus className="w-5 h-5" />
                                    ) : (
                                        <Plus className="w-5 h-5" />
                                    )}
                                </div>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        id={`faq-panel-${index}`}
                                        role="region"
                                        aria-labelledby={`faq-btn-${index}`}
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
