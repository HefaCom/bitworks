'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import ScrollytellingSection from './ScrollytellingSection';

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
    avatar: 'SW',
    project: 'Medical Booking System'
  },
  {
    id: 2,
    name: 'James Mwangi',
    company: 'AgriTech Solutions',
    role: 'Operations Director',
    content: 'The data analytics dashboard they built gives us real-time insights into our supply chain. We can now predict demand patterns and optimize our inventory. Revenue increased by 35% in just 6 months.',
    rating: 5,
    avatar: 'JM',
    project: 'Supply Chain Analytics'
  },
  {
    id: 3,
    name: 'Grace Akinyi',
    company: 'Fashion Forward Kenya',
    role: 'Marketing Manager',
    content: 'Their influencer campaign management system streamlined our entire process. From discovery to payment, everything is automated. We\'ve managed 200+ campaigns with 90% efficiency improvement.',
    rating: 5,
    avatar: 'GA',
    project: 'Influencer Management Platform'
  },
  {
    id: 4,
    name: 'David Kimani',
    company: 'FinTech Startup',
    role: 'CTO',
    content: 'The mobile app they developed for our fintech solution is robust and scalable. The security features and user experience are top-notch. We\'ve processed over 1M transactions without issues.',
    rating: 5,
    avatar: 'DK',
    project: 'Mobile Banking App'
  },
  {
    id: 5,
    name: 'Mary Njeri',
    company: 'E-commerce Kenya',
    role: 'Business Owner',
    content: 'BitWorks helped us automate our entire e-commerce workflow. From inventory management to customer support, everything runs smoothly. Our sales increased by 150% in the first year.',
    rating: 5,
    avatar: 'MN',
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
    <section className="relative">
      <ScrollytellingSection
        slides={[
          {
            title: <>What Our <span className="text-[#FFD700]">Clients Say</span></>,
            subtitle: "Don't just take our word for it. Here's what Kenyan business leaders say about working with us."
          },
          {
            title: <>Success <span className="text-[#00C896]">Stories</span></>,
            subtitle: "",
            details: testimonials.map(t => ({
              title: t.name,
              desc: `"${t.content.substring(0, 100)}..." - ${t.company}`,
              color: "#FFD700"
            }))
          },
          {
            title: <>Join the <span className="text-white">Movement</span></>,
            subtitle: "Ready to join our success stories?",
            cta: { text: "Start Your Success Story", href: "/contact" }
          }
        ]}
      />
    </section>
  );
}






