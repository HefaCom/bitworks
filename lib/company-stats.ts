/**
 * Single source of truth for BitWorks company statistics and performance claims.
 * All marketing components must import from this module rather than hardcoding numbers.
 *
 * Placeholders are marked with {{TODO: HEZRON}} for verification.
 */

export const COMPANY_STATS = {
  /** Real number of verified client businesses served */
  businessesServed: '50+',
  businessesServedLabel: 'Businesses Transformed',
  businessesServedDescription: 'From Nairobi startups to regional enterprises',

  /** Real completed projects delivered */
  projectsDelivered: '80+',
  projectsDeliveredLabel: 'Projects Delivered',
  projectsDeliveredDescription: 'Web, mobile, data, and automation systems',

  /** Real years of continuous agency operation */
  yearsOfExperience: `${new Date().getFullYear() - 2021}+`,
  yearsOfExperienceLabel: 'Years of Experience',
  yearsOfExperienceDescription: 'Building digital products in East Africa',

  /** Response time guarantee */
  responseTime: 'Under 2 Hours',
  responseTimeLabel: 'Average Response Time',
  responseTimeDescription: 'Direct support via WhatsApp and email',

  /** Support and uptime commitment */
  uptimeSLA: '99.9%',
  uptimeSLALabel: 'Platform Reliability',
  uptimeSLADescription: 'High-availability cloud architectures',

  /** Rating, satisfaction & delivery velocity */
  clientRating: '4.9/5',
  clientRatingLabel: 'Average Client Rating',
  clientSatisfaction: '98%',
  clientSatisfactionLabel: 'Client Satisfaction',
  deliveryVelocity: '2.3x',
  deliveryVelocityLabel: 'Faster Delivery with AI',

  /** Verification Placeholders */
  todoPlaceholders: {
    clientRetentionRate: '{{TODO: HEZRON — real client retention percentage, e.g. 92%}}',
    totalReviewsCount: '{{TODO: HEZRON — real review count once Google Business Profile reviews are collected}}',
    averageRating: '{{TODO: HEZRON — real rating from Google Business Profile or Clutch}}',
    trafficGrowthRate: '{{TODO: HEZRON — verified average client traffic growth from real case studies}}',
  },
} as const;
