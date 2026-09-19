'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import Link from 'next/link';

interface Testimonial {
  id: number;
  name: string;
  company: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
  project: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Wanjiku',
    company: 'MediConsult Kenya',
    role: 'Founder & CEO',
    content: 'BitWorks transformed our manual appointment system into a seamless digital platform. Our patient processing time improved by 40% and missed appointments dropped by 60%. The M-Pesa integration was flawless.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200',
    project: 'Medical Booking System'
  },
  {
    id: 2,
    name: 'James Mwangi',
    company: 'AgriTech Solutions',
    role: 'Operations Director',
    content: 'The data analytics dashboard they built gives us real-time insights into our supply chain. We can now predict demand patterns and optimize our inventory. Revenue increased by 35% in just 6 months.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200',
    project: 'Supply Chain Analytics'
  },
  {
    id: 3,
    name: 'Grace Akinyi',
    company: 'Fashion Forward Kenya',
    role: 'Marketing Manager',
    content: 'Their influencer campaign management system streamlined our entire process. From discovery to payment, everything is automated. We\'ve managed 200+ campaigns with 90% efficiency improvement.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200',
    project: 'Influencer Management Platform'
  },
  {
    id: 4,
    name: 'David Kimani',
    company: 'FinTech Startup',
    role: 'CTO',
    content: 'The mobile app they developed for our fintech solution is robust and scalable. The security features and user experience are top-notch. We\'ve processed over 1M transactions without issues.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200',
    project: 'Mobile Banking App'
  },
  {
    id: 5,
    name: 'Mary Njeri',
    company: 'E-commerce Kenya',
    role: 'Business Owner',
    content: 'BitWorks helped us automate our entire e-commerce workflow. From inventory management to customer support, everything runs smoothly. Our sales increased by 150% in the first year.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e16fd3c?auto=format&fit=crop&q=80&w=200&h=200',
    project: 'E-commerce Automation'
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -60 },
    transition: { duration: 0.5 }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what Kenyan business leaders say about working with us.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div
            className="relative overflow-hidden rounded-2xl"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                variants={fadeInUp}
                initial="initial"
                animate="animate"
                exit="exit"
                className="bg-white p-8 md:p-12 shadow-xl"
              >
                <div className="text-center">
                  {/* Quote Icon */}
                  <div className="w-16 h-16 bg-[#0047AB] rounded-full flex items-center justify-center mx-auto mb-6">
                    <Quote className="w-8 h-8 text-white" />
                  </div>

                  {/* Rating */}
                  <div className="flex justify-center mb-6">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-[#FFD700] fill-current" />
                    ))}
                  </div>

                  {/* Content */}
                  <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 italic">
                    "{testimonials[currentIndex].content}"
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center justify-center space-x-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden border-2 border-[#0047AB]/20">
                      <img
                        src={testimonials[currentIndex].avatar}
                        alt={testimonials[currentIndex].name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-[#1C1C1C] text-lg">
                        {testimonials[currentIndex].name}
                      </div>
                      <div className="text-gray-600">
                        {testimonials[currentIndex].role}
                      </div>
                      <div className="text-[#0047AB] font-medium">
                        {testimonials[currentIndex].company}
                      </div>
                      <div className="text-sm text-gray-500">
                        Project: {testimonials[currentIndex].project}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0047AB]"
            >
              <ChevronLeft className="w-6 h-6 text-[#0047AB]" />
            </button>

            <button
              onClick={nextTestimonial}
              aria-label="Next testimonial"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0047AB]"
            >
              <ChevronRight className="w-6 h-6 text-[#0047AB]" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`w-3 h-3 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0047AB] ${index === currentIndex
                  ? 'bg-[#0047AB] scale-125'
                  : 'bg-gray-300 hover:bg-gray-400'
                  }`}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 text-lg mb-6">
            Ready to join our success stories?
          </p>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#0047AB] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#003A8A] transition-colors shadow-lg"
            >
              Start Your Success Story
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}






