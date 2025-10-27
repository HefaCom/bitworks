'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from 'framer-motion';
import { ArrowRight, Rocket, Target, Sparkles, BarChart3, Shield } from 'lucide-react';

type Feature = {
  id: string;
  title: string;
  subtitle: string;
  bullets: string[];
  colorFrom: string; // tailwind color hex
  colorTo: string;   // tailwind color hex
  Icon: React.ComponentType<{ className?: string }>; // Lucide icon
  proof: {
    metrics: { label: string; value: string }[];
    note: string;
  };
};

const FEATURES: Feature[] = [
  {
    id: 'speed-to-market',
    title: 'Launch Faster',
    subtitle: 'From idea to impact in days, not months',
    bullets: [
      'Rapid prototypes with production quality',
      'Battle-tested templates & components',
      'Parallelized delivery pipelines',
    ],
    colorFrom: '#0047AB',
    colorTo: '#00C896',
    Icon: Rocket,
    proof: {
      metrics: [
        { label: 'Time-to-First-Draft', value: '48h' },
        { label: 'Avg. Sprint Velocity', value: '+34%' },
        { label: 'Release Frequency', value: 'Weekly' },
      ],
      note: 'Accelerated delivery without sacrificing code quality or UX polish.',
    },
  },
  {
    id: 'performance-seo',
    title: 'Perform & Rank',
    subtitle: 'Blazing speed meets technical SEO best practices',
    bullets: [
      'Core Web Vitals green by design',
      'Schema, sitemaps, canonicalization',
      'Edge rendering and smart caching',
    ],
    colorFrom: '#6D28D9',
    colorTo: '#22D3EE',
    Icon: BarChart3,
    proof: {
      metrics: [
        { label: 'CWV Pass Rate', value: '95%' },
        { label: 'LCP', value: '1.9s' },
        { label: 'Indexed Pages', value: '+120%' },
      ],
      note: 'Sites ship fast and stay fast—Google-friendly by default.',
    },
  },
  {
    id: 'conversion-design',
    title: 'Convert More',
    subtitle: 'UX engineered for action and clarity',
    bullets: [
      'Narrative-led, trust-building sections',
      'Micro-animations that guide attention',
      'A/B ready components & analytics',
    ],
    colorFrom: '#F59E0B',
    colorTo: '#EF4444',
    Icon: Target,
    proof: {
      metrics: [
        { label: 'CR Uplift', value: '+28%' },
        { label: 'Bounce Rate', value: '-22%' },
        { label: 'Time on Page', value: '+31%' },
      ],
      note: 'Design decisions backed by data and behavioral patterns.',
    },
  },
  {
    id: 'ai-automation',
    title: 'Automate with AI',
    subtitle: 'Intelligent workflows that scale your team',
    bullets: [
      'Lead scoring & enrichment',
      'Content ops & campaign tooling',
      'Chat, search, and insights layers',
    ],
    colorFrom: '#0EA5E9',
    colorTo: '#10B981',
    Icon: Sparkles,
    proof: {
      metrics: [
        { label: 'Ops Time Saved', value: '3.5x' },
        { label: 'Lead Response', value: '<<1m' },
        { label: 'Cost/Task', value: '-47%' },
      ],
      note: 'Automations that actually stick—measurable savings, happier teams.',
    },
  },
  {
    id: 'secure-reliable',
    title: 'Secure & Reliable',
    subtitle: 'Hardened foundations from day one',
    bullets: [
      'Auth, roles, and audit trails',
      'OWASP-aligned patterns',
      'Monitoring and error budgets',
    ],
    colorFrom: '#111827',
    colorTo: '#374151',
    Icon: Shield,
    proof: {
      metrics: [
        { label: 'Uptime', value: '99.95%' },
        { label: 'Mean TTR', value: '12m' },
        { label: 'Incidents/Q', value: '0–1' },
      ],
      note: 'Reliability isn’t a phase—built-in from the first commit.',
    },
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });

  // Smooth out the progress for nicer transitions
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  // Determine which feature is active based on progress across the whole section
  const [activeIdx, setActiveIdx] = useState(0);
  useMotionValueEvent(smoothProgress, 'change', (v) => {
    const total = FEATURES.length;
    const stepped = Math.floor(v * total); // stable steps per feature
    const idx = Math.min(total - 1, Math.max(0, stepped));
    setActiveIdx(idx);
  });

  // Background gradient animation tied to the active feature
  const activeFrom = FEATURES[activeIdx].colorFrom;
  const activeTo = FEATURES[activeIdx].colorTo;
  const ActiveIcon = FEATURES[activeIdx].Icon;

  const indicatorX = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  return (
    <section ref={sectionRef} className="bg-gray-50 relative w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        {/* Header */}
        <div className="mb-10 lg:mb-14 text-center">
          <span className="inline-flex items-center text-xs font-semibold tracking-widest uppercase text-[#0047AB]/80 bg-[#0047AB]/10 px-3 py-1 rounded-full">
            Why BitWorks Kenya
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1C1C1C]">
            Engineered for Growth, Built to Convert
          </h2>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            Five high-impact advantages that turn digital presence into measurable outcomes.
          </p>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Sticky Visual / Narrative */}
          <div className="relative">
            <motion.div
              key={FEATURES[activeIdx].id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="hidden lg:block sticky top-28"
            >
              <motion.div
                className="rounded-2xl p-8 lg:p-10 shadow-xl border border-gray-100 overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${activeFrom} 0%, ${activeTo} 100%)`,
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center">
                    <ActiveIcon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white text-2xl lg:text-3xl font-extrabold">
                      {FEATURES[activeIdx].title}
                    </h3>
                    <p className="text-white/90 mt-1 lg:text-lg">
                      {FEATURES[activeIdx].subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {FEATURES[activeIdx].bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-white/95">
                      <span className="mt-1 inline-block w-2.5 h-2.5 rounded-full bg-white/90" />
                      <span className="text-sm lg:text-base leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <button className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1220] bg-white hover:bg-white/90 px-4 py-2 rounded-lg transition-colors">
                    Get this advantage
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>

              {/* Progress indicator */}
              <div className="mt-6">
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[#0047AB]"
                    style={{ width: indicatorX }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                  {FEATURES.map((f, i) => (
                    <div key={f.id} className={`transition-colors ${i === activeIdx ? 'text-[#0047AB] font-semibold' : ''}`}>
                      {i + 1}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Tabs (lg+) and stacked cards (mobile/tablet) */}
          <div className="relative">
            {/* Mobile/Tablet stacked cards */}
            <div className="lg:hidden space-y-6">
              {FEATURES.map((feature) => (
                <div key={feature.id} className="rounded-2xl border border-gray-100 p-6 bg-white/70 backdrop-blur">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-black/5 to-black/0 flex items-center justify-center">
                      <feature.Icon className="w-5 h-5 text-[#0047AB]" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[#1C1C1C]">{feature.title}</h4>
                      <p className="text-gray-600 mt-1 text-sm">{feature.subtitle}</p>
                    </div>
                  </div>
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {feature.bullets.map((b) => (
                      <li key={b} className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0047AB] inline-block" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Large screens: vertical tabs controlling a single detail card */}
            <div className="hidden lg:grid grid-cols-5 gap-6 items-start">
              <div className="col-span-2">
                <div className="rounded-xl border border-gray-100 divide-y">
                  {FEATURES.map((f, i) => (
                    <button
                      key={f.id}
                      onClick={() => setActiveIdx(i)}
                      className={`w-full text-left p-4 flex items-start gap-3 transition-colors ${
                        i === activeIdx ? 'bg-[#0047AB]/5 text-[#0047AB]' : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${i === activeIdx ? 'bg-[#0047AB]/10' : 'bg-gray-100'}`}>
                        <f.Icon className={`w-5 h-5 ${i === activeIdx ? 'text-[#0047AB]' : 'text-gray-600'}`} />
                      </div>
                      <div>
                        <div className="font-semibold">{f.title}</div>
                        <div className="text-xs text-gray-600">{f.subtitle}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="col-span-3">
                <div className="rounded-2xl border border-gray-100 p-8 bg-white/70 backdrop-blur">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-black/5 to-black/0 flex items-center justify-center">
                      <ActiveIcon className="w-5 h-5 text-[#0047AB]" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-[#1C1C1C]">{FEATURES[activeIdx].title}</h4>
                      <p className="text-gray-600 mt-1">{FEATURES[activeIdx].subtitle}</p>
                    </div>
                  </div>
                  {/* Proof: metrics and note to complement the left card */}
                  <div className="mt-6 grid grid-cols-3 gap-4">
                    {FEATURES[activeIdx].proof.metrics.map((m) => (
                      <div key={m.label} className="rounded-lg p-4 bg-gray-50 border border-gray-100 text-center">
                        <div className="text-2xl font-extrabold text-[#0047AB]">{m.value}</div>
                        <div className="text-[11px] uppercase tracking-wide text-gray-600 mt-1">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 text-sm text-gray-600">{FEATURES[activeIdx].proof.note}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


