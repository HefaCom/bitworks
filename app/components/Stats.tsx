'use client';

import { motion } from 'framer-motion';
import { Users, Award, TrendingUp } from 'lucide-react';
import { useHydration } from '../hooks/useHydration';
import ScrollytellingSection from './ScrollytellingSection';

const stats = [
  {
    id: 1,
    label: 'Clients',
    value: '120+',
    icon: Users,
    description: 'Happy businesses transformed',
    color: 'text-[#0047AB]',
    bg: 'bg-[#0047AB]/10',
  },
  {
    id: 2,
    label: 'Client Retention',
    value: '85%',
    icon: Award,
    description: 'Long-term partnerships',
    color: 'text-[#00C896]',
    bg: 'bg-[#00C896]/10',
  },
  {
    id: 3,
    label: 'Startups Scaled',
    value: '30+',
    icon: TrendingUp,
    description: 'From MVP to market leaders',
    color: 'text-[#FFD700]',
    bg: 'bg-[#FFD700]/10',
  },
];

export default function Stats() {
  const isHydrated = useHydration();

  return (
    <section className="relative">
      <ScrollytellingSection
        slides={[
          {
            title: <>Impact by the <span className="text-[#0047AB]">Numbers</span></>,
            subtitle: "We deliver measurable results that help our clients grow and succeed in the digital landscape."
          },
          {
            title: <>Proven <span className="text-[#00C896]">Results</span></>,
            subtitle: "",
            details: stats.map(s => ({
              title: s.value,
              desc: `${s.label} - ${s.description}`,
              color: "#00C896"
            }))
          },
          {
            title: <>Join the <span className="text-white">Success</span></>,
            subtitle: "Become our next success story.",
            cta: { text: "Work With Us", href: "/contact" }
          }
        ]}
      />
    </section>
  );
}
