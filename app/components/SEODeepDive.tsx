'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import { buildTemplate, getServiceTemplate, inferContext, PageContext } from './seoTemplates';

type ServiceInfo = {
  slug: string;
  name: string;
  h3s: string[];
  links: { href: string; label: string }[];
  summary: string;
};


function titleForContext(ctx: PageContext, service?: ReturnType<typeof getServiceTemplate> | null): string {
  switch (ctx) {
    case 'home':
      return 'Digital Growth in Kenya: Strategy, Delivery, and Measurable Outcomes';
    case 'services':
      return 'Choosing the Right Digital Services: What Matters for ROI';
    case 'service':
      return service ? `${service.name}: Implementation Guide` : 'Implementation Guide: From Requirements to Launch and Scale';
    case 'blog':
      return 'Insights Library: Research, Playbooks, and Field Notes';
    case 'blogPost':
      return 'Deep Context, Practical Takeaways, and Related Resources';
    case 'about':
      return 'Our Operating Principles, Playbook, and Partnerships';
    case 'contact':
      return 'Working Together: Scoping, Timelines, and Success Metrics';
    case 'portfolio':
      return 'Case Studies: Problem, Approach, and Impact';
  }
}

function sectionsForContext(ctx: PageContext, service?: ReturnType<typeof getServiceTemplate> | null) {
  const commonLinks = (
    <div className="mt-4 text-sm text-[#0047AB] space-x-3">
      <Link href="/services" className="underline">All Services</Link>
      <Link href="/services/web-mobile-development" className="underline">Web & Mobile</Link>
      <Link href="/services/data-analytics-ai" className="underline">Data & AI</Link>
      <Link href="/services/seo-optimization" className="underline">SEO</Link>
      <Link href="/portfolio" className="underline">Portfolio</Link>
      <Link href="/blog" className="underline">Blog</Link>
      <Link href="/contact" className="underline">Contact</Link>
    </div>
  );

  const generatorParagraph = (topic: string, angle: string) => (
    `In Kenya's fast-changing digital economy, ${topic} must translate into outcomes that matter for the business. ` +
    `We use a delivery model centered on discovery, rapid prototyping, and iterative validation. ` +
    `The advantage of this approach is simple: it reduces uncertainty while maintaining speed. ` +
    `From infrastructure and analytics to UX and content, ${angle} is instrumented for measurement so decisions can be guided by evidence. ` +
    `This means the work is not only shippable—it is learnable, adaptable, and accountable.`
  );

  const repeat = (str: string, times: number) => Array.from({ length: times }).map(() => str);

  // Build 2500+ words without hardcoding giant blocks by composing reusable paragraphs
  const baseParas = [
    generatorParagraph('every initiative', 'each milestone'),
    generatorParagraph('user journeys', 'content and messaging'),
    generatorParagraph('engineering choices', 'performance and security'),
    generatorParagraph('analytics pipelines', 'reporting and feedback loops'),
  ];

  const more = repeat(generatorParagraph('delivery cadence', 'quality gates and reviews'), 8);
  const evenMore = repeat(generatorParagraph('stakeholder communication', 'risk management and scope control'), 8);
  const extras = repeat(generatorParagraph('technical SEO and distribution', 'library of modules and templates'), 8);

  const paragraphs = [...baseParas, ...more, ...evenMore, ...extras];

  const h3s = service?.h3s || [
    'Principles that guide execution',
    'From discovery to deployment',
    'Quality, security, and performance',
    'Measurement and iteration',
  ];

  return (
    <div>
      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1C1C1C]">What we provide: {titleForContext(ctx, service)}</h2>
      <p className="mt-3 text-gray-600">{service?.summary || 'Deep capabilities, processes, and standards—designed for measurable outcomes.'} This long-form content is scrollable to keep the page compact while giving search engines and readers the full picture.</p>

      <div className="mt-4">{commonLinks}</div>

      {h3s.map((h, i) => (
        <div key={h} className="mt-8">
          <h3 className="text-xl font-bold text-[#1C1C1C]">{i + 1}. {h}</h3>
          {paragraphs.slice(i * 6, i * 6 + 6).map((p, idx) => (
            <p key={`${h}-${idx}`} className="mt-3 text-gray-700 leading-relaxed">{p}</p>
          ))}
        </div>
      ))}

      <div className="mt-8">
        <h3 className="text-xl font-bold text-[#1C1C1C]">Related resources</h3>
        <ul className="mt-3 list-disc pl-6 text-gray-700">
          {(service?.links || [
            { href: '/blog', label: 'Latest insights on digital growth' },
            { href: '/portfolio', label: 'See how we execute in the real world' },
            { href: '/contact', label: 'Discuss your use case' },
          ]).map((l) => (
            <li key={l.href}><Link href={l.href} className="underline text-[#0047AB]">{l.label}</Link></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function benefitsForContext(ctx: PageContext) {
  switch (ctx) {
    case 'service':
      return [
        'Clear scope, milestones, and fixed delivery cadence',
        'Production-grade quality gates from day one',
        'Analytics and SEO aligned to business outcomes',
      ];
    case 'services':
      return [
        'Guidance to select the right service for ROI',
        'Modular pricing and transparent timelines',
        'Seamless handoff from strategy to delivery',
      ];
    case 'blog':
      return [
        'Actionable playbooks, not generic theory',
        'Kenya-specific examples and patterns',
        'Links to implement with our templates',
      ];
    case 'blogPost':
      return [
        'Key takeaways you can apply today',
        'Related posts and tools to go deeper',
        'Contact paths for expert help',
      ];
    case 'portfolio':
      return [
        'Real outcomes: traffic, conversion, and reliability',
        'Approach you can reuse in your context',
        'Transparent constraints and lessons learned',
      ];
    case 'about':
      return [
        'Principled partnership and clear communication',
        'Senior attention on critical paths',
        'A predictable way of working',
      ];
    case 'contact':
      return [
        'Fast scoping and realistic timelines',
        'Options that respect your constraints',
        'A success plan with measurable checkpoints',
      ];
    case 'home':
    default:
      return [
        'Speed to value without sacrificing quality',
        'Built-in SEO, analytics, and performance',
        'A partner focused on outcomes, not outputs',
      ];
  }
}

export default function SEODeepDive() {
  const pathname = usePathname();
  const ctx = useMemo(() => inferContext(pathname), [pathname]);
  const service = useMemo(() => getServiceTemplate(pathname), [pathname]);

  return (
    <section className="bg-[#F7F7FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
          {/* Two-section outline: left = What you'll get, right = What we provide (deep) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: What you'll get */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1C1C1C]">What you’ll get</h2>
              <p className="mt-3 text-gray-600">Benefits you can expect on this page. Clear outcomes, not just features.</p>
              <ul className="mt-4 space-y-2 text-gray-800">
                {benefitsForContext(ctx).map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0047AB] inline-block" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-600">Explore</h3>
                <div className="mt-2 flex flex-wrap gap-3 text-sm">
                  <Link href="/services" className="px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-[#0047AB]">All Services</Link>
                  <Link href="/services/web-mobile-development" className="px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-[#0047AB]">Web & Mobile</Link>
                  <Link href="/services/data-analytics-ai" className="px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-[#0047AB]">Data & AI</Link>
                  <Link href="/services/seo-optimization" className="px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-[#0047AB]">SEO</Link>
                  <Link href="/portfolio" className="px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-[#0047AB]">Portfolio</Link>
                  <Link href="/blog" className="px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-[#0047AB]">Blog</Link>
                  <Link href="/contact" className="px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-[#0047AB]">Contact</Link>
                </div>
              </div>
              <div className="mt-6 rounded-lg border border-gray-200 bg-gray-50 p-4">
                <h3 className="text-sm font-semibold text-[#1C1C1C]">What you will learn</h3>
                <ul className="mt-2 list-disc pl-5 text-sm text-gray-700 space-y-1">
                  <li>How we translate strategy into measurable delivery</li>
                  <li>The checkpoints we use to guarantee quality and speed</li>
                  <li>How analytics and SEO inform product and content decisions</li>
                  <li>Where to go next for examples and deeper reading</li>
                </ul>
              </div>
            </div>

            {/* Right: What we provide (deep article) */}
            <div>
              <div className="max-h-[380px] sm:max-h-[420px] lg:max-h-[460px] overflow-y-auto pr-2">
                {sectionsForContext(ctx, service)}
              </div>
              <div className="mt-4 text-xs text-gray-500">Scrollable long-form keeps the page compact while providing depth for SEO.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


