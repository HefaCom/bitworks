export type PageContext = 'home' | 'services' | 'service' | 'blog' | 'blogPost' | 'about' | 'contact' | 'portfolio';

export type ServiceTemplate = {
  slug: string;
  name: string;
  summary: string;
  benefits: string[];
  h3s: string[];
  links: { href: string; label: string }[];
};

export type TemplateResult = {
  title: string;
  benefits: string[];
  h3s: string[];
  links: { href: string; label: string }[];
  summary?: string;
  service?: ServiceTemplate | null;
};

export const serviceTemplates: Record<string, ServiceTemplate> = {
  'web-mobile-development': {
    slug: 'web-mobile-development',
    name: 'Web & Mobile Development',
    summary: 'Modern apps with Kenyan payments, performance-first foundations, and a reusable component system.',
    benefits: [
      'Clear scope, milestones, and fixed delivery cadence',
      'Production-grade quality gates from day one',
      'M-Pesa and card integrations done right',
    ],
    h3s: [
      'Architecture for speed, scalability, and security',
      'M-Pesa and payments integration playbook',
      'Component library and design system',
      'Deployment, monitoring, and error budgets',
    ],
    links: [
      { href: '/portfolio', label: 'Delivery examples' },
      { href: '/services/seo-optimization', label: 'Pair with SEO' },
      { href: '/contact', label: 'Scope your build' },
    ],
  },
  'data-analytics-ai': {
    slug: 'data-analytics-ai',
    name: 'Data Analytics & AI',
    summary: 'From clean data to revenue-impacting insights with privacy and controls built-in.',
    benefits: [
      'Decision-ready dashboards and alerts',
      'Governed pipelines and privacy controls',
      'ML-assisted workflows that stick',
    ],
    h3s: [
      'Data pipelines and governance',
      'Dashboards, alerts, and decision loops',
      'ML-assisted workflows that stick',
      'Privacy, compliance, and access controls',
    ],
    links: [
      { href: '/blog', label: 'Analytics guides' },
      { href: '/services/automation-integration', label: 'Automate your ops' },
      { href: '/contact', label: 'Discuss your data' },
    ],
  },
  'influencer-campaign-systems': {
    slug: 'influencer-campaign-systems',
    name: 'Influencer Campaign Systems',
    summary: 'Operational tooling for scalable, measurable creator campaigns in Kenya and beyond.',
    benefits: [
      'Creator onboarding and verification',
      'Approvals and deliverable tracking',
      'Attribution and performance analytics',
    ],
    h3s: [
      'Creator onboarding and verification',
      'Briefs, deliverables, and approvals',
      'Attribution and performance analytics',
      'Payments, taxes, and audit trails',
    ],
    links: [
      { href: '/portfolio', label: 'Campaign platforms' },
      { href: '/blog', label: 'Creator ops insights' },
      { href: '/contact', label: 'Build your system' },
    ],
  },
  'automation-integration': {
    slug: 'automation-integration',
    name: 'Automation & Integration',
    summary: 'Connect tools, remove toil, and add guardrails—reliably and safely.',
    benefits: [
      'Systems integrated, silos removed',
      'AI-powered workflow automation',
      'Observability and SLAs by default',
    ],
    h3s: [
      'Systems integration patterns',
      'Workflow automation with AI',
      'SLAs, retries, and observability',
      'Security and secrets management',
    ],
    links: [
      { href: '/services/data-analytics-ai', label: 'Data + AI' },
      { href: '/services/web-mobile-development', label: 'Frontends that fit' },
      { href: '/contact', label: 'Automate a process' },
    ],
  },
  'seo-optimization': {
    slug: 'seo-optimization',
    name: 'SEO & Digital Marketing',
    summary: 'Search visibility with real business outcomes—built on speed, structure, and content.',
    benefits: [
      'Technical SEO and Core Web Vitals',
      'Content strategy and distribution',
      'Structured data and internal linking',
    ],
    h3s: [
      'Technical SEO and site performance',
      'Content strategy and distribution',
      'Schema, sitemaps, and internal linking',
      'Measurement and iteration cadence',
    ],
    links: [
      { href: '/blog', label: 'SEO playbooks' },
      { href: '/services/web-mobile-development', label: 'Upgrade the site' },
      { href: '/contact', label: 'Get an SEO plan' },
    ],
  },
};

export function inferContext(pathname: string): PageContext {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/services/')) {
    const rest = pathname.replace('/services/', '').trim();
    return rest.length > 0 ? 'service' : 'services';
  }
  if (pathname.startsWith('/blog/')) {
    const rest = pathname.replace('/blog/', '').trim();
    return rest.length > 0 ? 'blogPost' : 'blog';
  }
  if (pathname.startsWith('/about')) return 'about';
  if (pathname.startsWith('/contact')) return 'contact';
  if (pathname.startsWith('/portfolio')) return 'portfolio';
  return 'home';
}

export function getServiceTemplate(pathname: string): ServiceTemplate | null {
  if (!pathname.startsWith('/services/')) return null;
  const slug = pathname.split('/')[2] || '';
  return serviceTemplates[slug] || null;
}

export function buildTemplate(pathname: string): TemplateResult {
  const ctx = inferContext(pathname);
  const service = getServiceTemplate(pathname);
  const baseLinks = [
    { href: '/services', label: 'All Services' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ];

  const perContext: Record<PageContext, TemplateResult> = {
    home: {
      title: 'Digital Growth in Kenya: Strategy, Delivery, and Measurable Outcomes',
      benefits: [
        'Speed to value without sacrificing quality',
        'Built-in SEO, analytics, and performance',
        'A partner focused on outcomes, not outputs',
      ],
      h3s: [
        'Principles that guide execution',
        'From discovery to deployment',
        'Quality, security, and performance',
        'Measurement and iteration',
      ],
      links: baseLinks,
    },
    services: {
      title: 'Choosing the Right Digital Services: What Matters for ROI',
      benefits: [
        'Guidance to select the right service for ROI',
        'Modular pricing and transparent timelines',
        'Seamless handoff from strategy to delivery',
      ],
      h3s: ['Service catalog', 'How we work', 'Pricing and timelines', 'Next steps'],
      links: baseLinks,
    },
    service: {
      title: service ? `${service.name}: Implementation Guide` : 'Implementation Guide',
      benefits: service?.benefits || ['Predictable delivery', 'Quality by default', 'Measurable outcomes'],
      h3s: service?.h3s || ['Scope', 'Build', 'Launch', 'Scale'],
      links: service?.links || baseLinks,
      summary: service?.summary,
      service,
    },
    blog: {
      title: 'Insights Library: Research, Playbooks, and Field Notes',
      benefits: ['Actionable playbooks', 'Local-market patterns', 'Templates and tools'],
      h3s: ['Strategy', 'Execution', 'Measurement', 'Playbooks'],
      links: baseLinks,
    },
    blogPost: {
      title: 'Deep Context, Practical Takeaways, and Related Resources',
      benefits: ['Key takeaways', 'Related posts and tools', 'Contact experts'],
      h3s: ['Problem context', 'Approach', 'Outcomes', 'Next steps'],
      links: baseLinks,
    },
    about: {
      title: 'Our Operating Principles, Playbook, and Partnerships',
      benefits: ['Principled partnership', 'Senior attention', 'Predictable working'],
      h3s: ['Principles', 'Playbook', 'Partnerships', 'Careers'],
      links: baseLinks,
    },
    contact: {
      title: 'Working Together: Scoping, Timelines, and Success Metrics',
      benefits: ['Fast scoping', 'Viable options', 'Success plan'],
      h3s: ['Scoping', 'Proposal', 'Delivery', 'Success'],
      links: baseLinks,
    },
    portfolio: {
      title: 'Case Studies: Problem, Approach, and Impact',
      benefits: ['Real outcomes', 'Reusable approaches', 'Transparent lessons'],
      h3s: ['Problem', 'Approach', 'Impact', 'Learnings'],
      links: baseLinks,
    },
  };

  return perContext[ctx];
}


