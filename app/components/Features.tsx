'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Rocket, Target, Sparkles, BarChart3, Shield, CheckCircle2 } from 'lucide-react';
import { useHydration } from '../hooks/useHydration';
import Link from 'next/link';
import ScrollytellingSection from './ScrollytellingSection';

type Feature = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  gradient: string;
  Icon: React.ComponentType<{ className?: string }>;
  proof: {
    metrics: { label: string; value: string; trend?: string }[];
    note: string;
  };
};

const FEATURES: Feature[] = [
  {
    id: 'speed-to-market',
    title: 'Launch Faster',
    subtitle: 'From idea to impact in days, not months',
    description: "Don't let perfect be the enemy of done. We ship MVPs fast using pre-built, battle-tested architectures.",
    bullets: [
      'Rapid prototypes with production quality',
      'Battle-tested templates & components',
      'Parallelized delivery pipelines',
    ],
    gradient: 'from-[#0047AB] to-[#00C896]',
    Icon: Rocket,
    proof: {
      metrics: [
        { label: 'Time-to-market', value: '48h', trend: 'Initial Draft' },
        { label: 'Avg. Velocity', value: '+34%', trend: 'Sprint Speed' },
        { label: 'Releases', value: 'Weekly', trend: 'Deployment' },
      ],
      note: 'Accelerated delivery without sacrificing code quality or UX polish.',
    },
  },
  {
    id: 'performance-seo',
    title: 'Perform & Rank',
    subtitle: 'Blazing speed meets technical SEO best practices',
    description: "Google loves fast sites. We engineer for Core Web Vitals to ensure you rank higher and convert better.",
    bullets: [
      'Core Web Vitals green by design',
      'Advanced Schema & Semantic HTML',
      'Edge rendering and smart caching',
    ],
    gradient: 'from-[#6D28D9] to-[#22D3EE]',
    Icon: BarChart3,
    proof: {
      metrics: [
        { label: 'CWV Score', value: '98+', trend: 'Performance' },
        { label: 'LCP Time', value: '1.2s', trend: 'Load Speed' },
        { label: 'Traffic', value: '+120%', trend: 'Organic Growth' },
      ],
      note: 'Sites ship fast and stay fast—Google-friendly by default.',
    },
  },
  {
    id: 'conversion-design',
    title: 'Convert More',
    subtitle: 'UX engineered for action and clarity',
    description: "Traffic means nothing without action. Our designs are psychologically triggered to guide users to say 'Yes'.",
    bullets: [
      'Narrative-led, trust-building layouts',
      'Micro-animations that guide attention',
      'A/B optimized CTAs & logic',
    ],
    gradient: 'from-[#F59E0B] to-[#EF4444]',
    Icon: Target,
    proof: {
      metrics: [
        { label: 'Conversion', value: '+28%', trend: 'Uplift' },
        { label: 'Bounce Rate', value: '-22%', trend: 'Improvement' },
        { label: 'Engagement', value: '+31%', trend: 'Time on Page' },
      ],
      note: 'Design decisions backed by data and behavioral patterns.',
    },
  },
  {
    id: 'ai-automation',
    title: 'Automate with AI',
    subtitle: 'Intelligent workflows that scale your team',
    description: "Stop doing busy work. We integrate AI to handle support, lead qualification, and data processing.",
    bullets: [
      'Lead scoring & enrichment agents',
      'Automated content ops & scheduling',
      'Custom AI chatbots & assistants',
    ],
    gradient: 'from-[#0EA5E9] to-[#10B981]',
    Icon: Sparkles,
    proof: {
      metrics: [
        { label: 'Efficiency', value: '3.5x', trend: 'Ops Speed' },
        { label: 'Response', value: '<1m', trend: 'Auto-Reply' },
        { label: 'Savings', value: '-47%', trend: 'Cost/Task' },
      ],
      note: 'Automations that actually stick—measurable savings, happier teams.',
    },
  },
  {
    id: 'secure-reliable',
    title: 'Secure & Reliable',
    subtitle: 'Hardened foundations from day one',
    description: "Sleep easy knowing your platform is secure. We use enterprise-grade security practices for every client.",
    bullets: [
      'Review-ready Auth & Role systems',
      'OWASP-aligned security patterns',
      '24/7 Uptime monitoring & backups',
    ],
    gradient: 'from-[#111827] to-[#374151]',
    Icon: Shield,
    proof: {
      metrics: [
        { label: 'Uptime', value: '99.9%', trend: 'Guarantee' },
        { label: 'Resolution', value: '15m', trend: 'Mean TTR' },
        { label: 'Incidents', value: '0', trend: 'Last Quarter' },
      ],
      note: 'Reliability isn’t a phase—built-in from the first commit.',
    },
  },
];

export default function Features() {
  const [activeIdx, setActiveIdx] = useState(0);
  const isHydrated = useHydration();

  const activeFeature = FEATURES[activeIdx];

  return (
    <section className="relative">
      <ScrollytellingSection
        slides={[
          {
            title: <>Engineered for <span className="text-[#00C896]">Growth</span></>,
            subtitle: "We don't just build websites; we build digital assets that work as hard as you do."
          },
          {
            title: <>Built to <span className="text-[#FFD700]">Convert</span></>,
            subtitle: "",
            details: FEATURES.map(f => ({
              title: f.title,
              desc: f.subtitle,
              color: "#00C896" // You could map specific colors if needed
            }))
          },
          {
            title: <>Get the <span className="text-white">Advantage</span></>,
            subtitle: "Accelerated delivery without sacrificing code quality or UX polish.",
            cta: { text: "Start Your Project", href: "/contact" }
          }
        ]}
      />
    </section>
  );
}
