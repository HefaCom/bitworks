/**
 * Single source of truth for BitWorks business information, NAP (Name, Address, Phone),
 * and local SEO configuration.
 *
 * Every footer, contact page, and JSON-LD schema must import from this module to
 * maintain byte-identical consistency.
 */

export const BUSINESS_INFO = {
  name: 'BitWorks',
  // Unify legalName across root layout, blog, and contact schemas (confirm exact BRS name on CR12)
  legalName: 'BitWorks Digital Agency',
  tagline: 'Turning Ideas into Digital Reality',
  telephone: '+254 707 615 535',
  telephoneFormatted: '+254 707 615 535',
  telephoneRaw: '+254707615535',
  email: 'hello@bitworkske.com',
  website: 'https://www.bitworkske.com',
  address: {
    streetAddress: process.env.NEXT_PUBLIC_OFFICE_STREET || 'Westlands, Nairobi',
    addressLocality: 'Nairobi',
    addressRegion: 'Nairobi County',
    postalCode: '00100',
    addressCountry: 'KE',
    countryName: 'Kenya',
    displayAddress: 'Westlands, Nairobi, Kenya',
  },
  geo: {
    latitude: -1.2683,
    longitude: 36.8044,
  },
  openingHours: [
    'Mo-Fr 08:30-17:30',
    'Sa 09:00-13:00',
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:30',
      closes: '17:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '09:00',
      closes: '13:00',
    },
  ],
  priceRange: 'KSh 15,000 - KSh 7,800,000',
  currenciesAccepted: 'KES, USD, GBP',
  paymentAccepted: 'Bank Transfer, M-Pesa, Paystack, Card, LPO (Verified Institutions)',
  areaServed: [
    { '@type': 'City', name: 'Nairobi' },
    { '@type': 'City', name: 'Mombasa' },
    { '@type': 'City', name: 'Kisumu' },
    { '@type': 'City', name: 'Kampala' },
    { '@type': 'Country', name: 'Kenya' },
    { '@type': 'Country', name: 'Uganda' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'United States' },
  ],
  socialProfiles: {
    linkedin: 'https://www.linkedin.com/company/bitworkske/?viewAsMember=true',
    instagram: 'https://www.instagram.com/bitworkske/',
    twitter: 'https://x.com/bitworkske',
    whatsapp: 'https://wa.me/254707615535',
    googleBusinessProfile: process.env.NEXT_PUBLIC_GBP_URL || '',
    bookingUrl: process.env.NEXT_PUBLIC_CAL_LINK || '/book-a-call',
  },
} as const;
