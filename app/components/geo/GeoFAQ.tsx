'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useState } from 'react';

interface GeoFAQProps {
  region: 'us' | 'uk';
}

const faqData = {
  us: [
    {
      question: 'How long does it take to get my website live?',
      answer: 'Most websites are live within 14 business days of onboarding. We have a streamlined design and launch process so you can start getting found on Google fast.',
    },
    {
      question: 'Do I need to sign a long-term contract?',
      answer: 'No contracts, no commitments. All our plans are month-to-month. You can cancel anytime — though most clients stay because of the measurable results they see.',
    },
    {
      question: 'What\'s included in the monthly plan — is there a setup fee?',
      answer: 'Your monthly plan covers everything: design, hosting, SSL, content updates, and support. There is a one-time onboarding fee for initial design and setup, which we\'ll discuss transparently before you commit.',
    },
    {
      question: 'Do you serve businesses outside major US cities?',
      answer: 'Absolutely. We work with businesses across the entire United States — from major metro areas like New York, Los Angeles, and Chicago to smaller markets where local SEO is even more powerful.',
    },
    {
      question: 'Can you help with Google Business Profile and local SEO?',
      answer: 'Yes. Our Professional and Business plans include full Google Business Profile management and optimization — one of the highest-ROI activities for local businesses in the US.',
    },
    {
      question: 'Is my website ADA compliant?',
      answer: 'Yes. All websites we build meet WCAG 2.1 / ADA accessibility standards, helping you avoid legal risk and reach a broader audience.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, ACH bank transfers, and invoicing for Business plan clients. All payments are processed securely via Stripe.',
    },
  ],
  uk: [
    {
      question: 'How long does it take to get my website live?',
      answer: 'Most websites are live within 14 business days of onboarding. We have a streamlined design and launch process so you can start ranking on Google fast.',
    },
    {
      question: 'Do I need to sign a long-term contract?',
      answer: 'No contracts, no commitments. All our plans are month-to-month. You can cancel anytime — though most clients stay because of the measurable results they see.',
    },
    {
      question: 'What\'s included in the monthly plan — is there a setup fee?',
      answer: 'Your monthly plan covers everything: design, hosting, SSL, content updates, and support. There is a one-time onboarding fee for initial design and setup, which we\'ll discuss transparently before you commit.',
    },
    {
      question: 'Are you GDPR compliant?',
      answer: 'Yes. All websites and data practices we implement are fully GDPR compliant. We include privacy policy setup, cookie consent banners, and data processing documentation as standard.',
    },
    {
      question: 'Can you help with Google Business Profile and local SEO in the UK?',
      answer: 'Absolutely. Our Professional and Business plans include full Google Business Profile management optimised for UK local search — one of the highest-ROI activities for UK businesses.',
    },
    {
      question: 'Is my website WCAG accessible?',
      answer: 'Yes. All websites we build meet WCAG 2.1 AA accessibility standards, helping you serve all users and meet UK equality legislation requirements.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit and debit cards, BACS bank transfers, and invoicing for Business plan clients. All payments processed securely via Stripe.',
    },
  ],
};

export default function GeoFAQ({ region }: GeoFAQProps) {
  const faqs = faqData[region];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:14px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0047AB]/10 border border-[#0047AB]/20 mb-6"
          >
            <HelpCircle className="w-4 h-4 text-[#0047AB]" />
            <span className="text-sm font-bold text-[#0047AB] tracking-wide">Frequently Asked Questions</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-[#1C1C1C] mb-4 tracking-tight"
          >
            Got Questions?{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0047AB] to-[#00C896]">
              We Have Answers.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600"
          >
            {region === 'us'
              ? 'Everything you need to know about working with BitWorks in the United States.'
              : 'Everything you need to know about working with BitWorks in the United Kingdom.'}
          </motion.p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen
                  ? 'border-[#0047AB]/20 bg-white shadow-md'
                  : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
                  }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left gap-4"
                >
                  <span className={`font-bold text-base leading-snug ${isOpen ? 'text-[#0047AB]' : 'text-[#1C1C1C]'}`}>
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#0047AB]' : 'text-gray-400'
                      }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-14 p-8 bg-white rounded-3xl border border-gray-100 shadow-sm"
        >
          <h3 className="text-xl font-bold text-[#1C1C1C] mb-2">Still have questions?</h3>
          <p className="text-gray-500 mb-6">
            {region === 'us'
              ? 'Chat with a real person — no sales pressure, just honest answers.'
              : 'Speak with a real person — no pressure, just honest advice.'}
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0047AB] text-white rounded-xl font-semibold hover:bg-[#003A8A] transition-colors shadow-lg"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
