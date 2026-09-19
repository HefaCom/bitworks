/**
 * Single source of truth for BitWorks business information, NAP (Name, Address, Phone),
 * and local SEO configuration.
 *
 * Every footer, contact page, and JSON-LD schema must import from this module to
 * maintain byte-identical consistency.
 */

export const BUSINESS_INFO = {
  name: 'BitWorks',
  legalName: 'BitWorks Digital Agency',
  tagline: 'Turning Ideas into Digital Reality',
  telephone: '+254 707 615 535',
  telephoneFormatted: '+254 707 615 535',
  telephoneRaw: '+254707615535',
  email: 'hello@bitworkske.com',
  website: 'https://www.bitworkske.com',
  address: {
    streetAddress: '{{TODO: HEZRON — full Westlands street address, e.g. Ring Road Parklands, Westlands}}',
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
  priceRange: 'KSh 25,000 - KSh 1,000,000+',
  currenciesAccepted: 'KES, USD',
  paymentAccepted: 'Cash, Credit Card, M-Pesa, Bank Transfer, PayPal',
  areaServed: [
    { '@type': 'City', name: 'Nairobi' },
    { '@type': 'City', name: 'Mombasa' },
    { '@type': 'City', name: 'Kisumu' },
    { '@type': 'City', name: 'Kampala' },
    { '@type': 'Country', name: 'Kenya' },
    { '@type': 'Country', name: 'Uganda' },
  ],
  socialProfiles: {
    linkedin: 'https://www.linkedin.com/company/bitworkske/?viewAsMember=true',
    instagram: 'https://www.instagram.com/bitworkske/',
    twitter: 'https://x.com/bitworkske',
    whatsapp: 'https://wa.me/254707615535',
    googleBusinessProfile: '{{TODO: HEZRON — Google Business Profile link once claimed and verified}}',
    bookingUrl: '{{TODO: HEZRON — Cal.com or Google Calendar appointment booking link}}',
  },
} as const;
