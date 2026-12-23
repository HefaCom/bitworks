/**
 * Single source of truth for verifiable BitWorks operational facts and delivery standards.
 * Unverified marketing counters, fabricated ratings, and TODO placeholders have been removed.
 */

export const COMPANY_STATS = {
  /** Verified core segments served */
  businessesServed: 'KE · US · UK',
  businessesServedLabel: 'Markets Supported',
  businessesServedDescription: 'Kenyan SMEs, NGOs & Global Engineering Teams',

  /** Delivery commitment */
  projectsDelivered: '100% IP',
  projectsDeliveredLabel: 'Source Code Ownership',
  projectsDeliveredDescription: 'Clean Git repositories handed directly to client orgs',

  /** Years since 2021 founding (deterministic to avoid Cloudflare Workers epoch=1970 at module load) */
  yearsOfExperience: '5+',
  yearsOfExperienceLabel: 'Years Engineering',
  yearsOfExperienceDescription: 'Shipping software from Westlands, Nairobi since 2021',

  /** Response & quoting SLA */
  responseTime: 'Within 24h',
  responseTimeLabel: 'Scoping Turnaround',
  responseTimeDescription: 'Direct technical review via quote form or WhatsApp',

  /** Reliability commitment */
  uptimeSLA: 'CI + Monitoring',
  uptimeSLALabel: 'Production Reliability',
  uptimeSLADescription: 'Automated tests, TLS 1.3 & health monitoring',

  /** Transparent reference status */
  clientRating: '4 Core Cases',
  clientRatingLabel: 'Published Case Studies',
  clientSatisfaction: 'Weekly Demos',
  clientSatisfactionLabel: 'Staging Cadence',
  deliveryVelocity: 'Fixed Sprints',
  deliveryVelocityLabel: 'Milestone Delivery',
} as const;
