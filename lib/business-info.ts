/**
 * Single source of truth for BitWorks business information, NAP (Name, Address, Phone),
 * legal identity, booking calendars, and local SEO configuration.
 *
 * Every footer, contact page, and JSON-LD schema must import from this module to
 * maintain byte-identical consistency.
 */

export const BUSINESS_INFO = {
  name: 'BitWorks',
  legalName: 'BitWorks Tech',
  googleBusinessProfileId: '6463541695884771647',
  tagline: 'Software Engineering, Web & Mobile Systems Built in Nairobi',
  telephone: '+254 707 615 535',
  telephoneFormatted: '+254 707 615 535',
  telephoneRaw: '+254707615535',
  email: 'hello@bitworkske.com',
  website: 'https://www.bitworkske.com',
  logoUrl: 'https://www.bitworkske.com/images/branding/logo-full-transparent.png',
  address: {
    // Only populate streetAddress via env if a verified public street/building address is displayed on GBP
    streetAddress: process.env.NEXT_PUBLIC_OFFICE_STREET || '',
    operatingBase: 'Westlands, Nairobi',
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
  openingHoursDisplay: 'Mon – Fri: 8:30 AM – 5:30 PM (EAT) · Sat: 9:00 AM – 1:00 PM (EAT)',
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
  priceRange: 'KES 15,000 - KES 6,500,000+',
  currenciesAccepted: 'KES, USD, GBP',
  paymentAccepted: 'Bank Transfer, M-Pesa, Paystack, Card, LPO (Verified Institutions)',
  areaServed: [
    { '@type': 'City', name: 'Nairobi' },
    { '@type': 'City', name: 'Mombasa' },
    { '@type': 'City', name: 'Kisumu' },
    { '@type': 'City', name: 'Kampala' },
    { '@type': 'Country', name: 'Kenya' },
    { '@type': 'Country', name: 'Uganda' },
  ],
  socialProfiles: {
    linkedin: 'https://www.linkedin.com/company/bitworkske/',
    instagram: 'https://www.instagram.com/bitworkske/',
    twitter: 'https://x.com/bitworkske',
    whatsapp: 'https://wa.me/254707615535',
    googleBusinessProfile: process.env.NEXT_PUBLIC_GBP_URL || '',
    bookingUrl: process.env.NEXT_PUBLIC_CAL_LINK || 'https://cal.com/bitworkske/30min',
    bookingUrl15Min: 'https://cal.com/bitworkske/15min',
    bookingUrl30Min: 'https://cal.com/bitworkske/30min',
  },
} as const;
