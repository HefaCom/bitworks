'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import { getServiceTemplate, inferContext, PageContext } from './seoTemplates';

function titleForContext(ctx: PageContext, serviceName?: string): string {
  switch (ctx) {
    case 'home':
      return 'Digital Growth Strategy: Execution & Outcomes';
    case 'services':
      return 'Service Selection Framework: ROI & Alignment';
    case 'service':
      return serviceName ? `${serviceName}: Technical Implementation Standard` : 'Implementation Standard';
    case 'blog':
      return 'Research Library: Patterns & Market Analysis';
    case 'blogPost':
      return 'Technical Context & Implementation Details';
    case 'about':
      return 'Operating Principles & Engineering Standards';
    case 'contact':
      return 'Engagement Model: Scoping & Delivery';
    case 'portfolio':
      return 'Project Archives: Problem/Solution analysis';
    default:
      return 'Digital Strategy & Execution';
  }
}

function sectionsForContext(ctx: PageContext, service?: any) {
  const serviceName = service?.name || 'Digital Solutions';

  // Specific objective paragraphs based on context
  const contentMap: Record<string, string[]> = {
    'home': [
      `We prioritize measurable business outcomes over vanity metrics. Every project begins with a baseline analysis of traffic, conversion rates, and system latency to establish clear KPIs.`,
      `Our engineering approach favors stability and maintainability. We utilize type-safe architectures and automated testing pipelines to reduce regression risks during rapid iteration cycles.`,
      `Performance is a feature, not an afterthought. We implement Core Web Vitals optimization, edge caching, and bundle analysis by default to ensure sub-second load times for Kenyan users.`
    ],
    'services': [
      `Selection of technology stacks is driven by requirements, not trends. We evaluate trade-offs between speed-to-market, scalability, and total cost of ownership for every client.`,
      `We separate concerns between monolithic and microservice architectures based on team size and traffic volume, avoiding premature optimization while preventing technical debt.`,
      `All services include compliance checks for local regulations (e.g., Kenyan Data Protection Act) and international standards (GDPR) where applicable.`
    ],
    'service': [
      `For ${serviceName}, we adhere to strict industry protocols. This includes documented APIs, secure authentication flows (OAuth2/OIDC), and encrypted data-at-rest.`,
      `Deployment pipelines are fully automated (CI/CD). Code changes pass through linting, unit testing, and integration testing gates before reaching production environments.`,
      `Post-launch, we implement observability loops. Error tracking, performance monitoring, and user session replay tools allow us to proactively identify issues before users report them.`
    ],
    'default': [
      `Our methodology combines agile delivery with rigorous engineering standards. We ship in small, verifiable increments to validate assumptions and reduce project risk.`,
      `Security best practices are applied at every layer. From network firewalls to input validation, we adopt a defense-in-depth strategy to protect business and user data.`,
      `We practice transparent reporting. Clients have direct access to velocity charts, burndown reports, and system uptime metrics.`
    ]
  };

  const paragraphs = contentMap[ctx] || (ctx === 'service' ? contentMap['service'] : contentMap['default']);

  return (
    <div className="space-y-6">
      {paragraphs.map((p, i) => (
        <p key={i} className="text-gray-700 leading-relaxed text-sm">
          {p}
        </p>
      ))}
    </div>
  );
}

function benefitsForContext(ctx: PageContext) {
  switch (ctx) {
    case 'service':
      return [
        'Documented technical standards',
        'Automated quality assurance pipelines',
        'Compliance and security audits',
      ];
    case 'services':
      return [
        'Architecture trade-off analysis',
        'cost-benefit evaluation',
        'Vendor-neutral technology selection',
      ];
    case 'portfolio':
      return [
        'Performance benchmarks',
        'Architecture decisions',
        'Impact analysis',
      ];
    default:
      return [
        'Measurable KPIs',
        'Production-grade infrastructure',
        'Transparent delivery metrics',
      ];
  }
}

export default function SEODeepDive() {
  const pathname = usePathname();
  const path = pathname || '';
  const ctx = useMemo(() => inferContext(path), [path]);
  const service = useMemo(() => getServiceTemplate(path), [path]);

  return (
    <section className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Left Column: Context & Intent */}
          <div className="lg:col-span-1 border-r border-gray-100 lg:pr-8">
            <h2 className="text-xl font-bold text-[#1C1C1C] mb-4">
              Context: {titleForContext(ctx, service?.name)}
            </h2>
            <div className="mb-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Key Technical Standards</h3>
              <ul className="space-y-2">
                {benefitsForContext(ctx).map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-1 h-1 rounded-full bg-[#0047AB]" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Related</h3>
              <div className="flex flex-wrap gap-2">
                <Link href="/services" className="text-xs text-[#0047AB] bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition-colors">Services</Link>
                <Link href="/portfolio" className="text-xs text-[#0047AB] bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition-colors">Case Studies</Link>
                <Link href="/blog" className="text-xs text-[#0047AB] bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition-colors">Engineering Blog</Link>
              </div>
            </div>
          </div>

          {/* Right Column: Objective Content */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00C896]"></span>
              Objective
            </h3>
            {sectionsForContext(ctx, service)}
          </div>

        </div>
      </div>
    </section>
  );
}
