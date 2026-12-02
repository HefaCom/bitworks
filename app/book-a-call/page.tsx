import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import BookCallClient from './BookCallClient';

export const metadata: Metadata = buildPageMetadata({
  path: '/book-a-call',
  title: 'Book a Technical Discovery Call | BitWorks',
  description:
    'Schedule a 15 or 30-minute engineering call with BitWorks in EAT, GMT, or EST hours. Scope M-Pesa, NGO M&E systems, or dedicated developer squads.',
});

const BOOKING_FAQS = [
  {
    q: 'Will I speak with an actual engineer/architect or a non-technical salesperson?',
    a: 'Every BitWorks discovery call is led directly by our Principal Software Architect and Delivery Lead. You get direct engineering feedback on stack choices, Daraja/eTIMS compliance, or team structure without sales scripts.',
  },
  {
    q: 'Can BitWorks sign a mutual NDA before we share our product architecture or RFP TOR?',
    a: 'Yes. Check the "Send Mutual NDA First" toggle in the booking form and we will dispatch our standard mutual NDA for e-signature before any technical review or scoping session.',
  },
  {
    q: 'What hours are available for US East/West Coast and UK London buyers?',
    a: 'Our core engineering overlap spans 08:30–18:00 EAT (Nairobi), which covers the full UK workday (06:30–16:00 GMT/BST) and US East Coast mornings (08:30–12:30 EST/EDT).',
  },
  {
    q: 'What should I prepare before the 30-minute scoping session?',
    a: 'A brief bullet list of user workflows, target launch date, and any required integrations (such as M-Pesa, KRA eTIMS, KoboToolbox, DHIS2, or existing APIs) is plenty. Existing RFP/TOR links are welcome.',
  },
  {
    q: 'How fast do we receive a formal proposal or cost estimate after the call?',
    a: 'You receive a written architectural summary, milestone schedule, and scoped budget estimate in KES, USD, or GBP within 24 business hours of the call.',
  },
];

export default function BookACallPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
      { '@type': 'ListItem', position: 2, name: 'Book a Call', item: 'https://www.bitworkske.com/book-a-call' },
    ],
  };

  const contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Book a Technical Discovery Call | BitWorks',
    url: 'https://www.bitworkske.com/book-a-call',
    description:
      'Schedule a 15- or 30-minute software discovery call with BitWorks across EAT, GMT/BST, and EST/PST hours.',
    mainEntity: {
      '@type': 'Organization',
      name: 'BitWorks Digital Agency',
      url: 'https://www.bitworkske.com',
      telephone: '+254707615535',
      email: 'hello@bitworkske.com',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: BOOKING_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BookCallClient faqs={BOOKING_FAQS} />
    </>
  );
}
