import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import QuoteEstimatorClient from './QuoteEstimatorClient';

export const metadata: Metadata = buildPageMetadata({
  path: '/get-a-quote',
  title: 'Get a Software Development Quote in 24 Hours | BitWorks',
  description:
    'Scope your M-Pesa integration, custom app, NGO M&E build, or dedicated team in 2 minutes. Receive an instant budget range and a 24-hour proposal.',
});

const QUOTE_FAQS = [
  {
    q: 'How accurate is the instant quote range shown in the estimator?',
    a: 'The instant estimate reflects actual historical sprint sizing from our Nairobi engineering team based on your selected scope, integrations, and timeline. Within 24 hours of submission, an architect sends a fixed-scope milestone breakdown or monthly retainer schedule.',
  },
  {
    q: 'Can NGOs attach a Terms of Reference (TOR) or RFP document link with their inquiry?',
    a: 'Yes. Step 4 includes a dedicated TOR / RFP Brief Link field (Google Drive, SharePoint, Dropbox, or donor portal link). We also support standard NGO procurement documents and multi-stage bid reviews.',
  },
  {
    q: 'How soon will an engineer reply after I submit the quote request?',
    a: 'Every inquiry is reviewed directly by a Principal Engineer or Delivery Lead—never an automated template bot—and receives a detailed response within 24 business hours.',
  },
  {
    q: 'Do you accept LPOs, milestone invoicing, or phased grant-cycle payments?',
    a: 'Yes. For verified Kenyan institutions, NGOs, and enterprise teams, we support signed LPOs, milestone-tied invoicing in KES, USD, or GBP, and phased donor grant schedules.',
  },
  {
    q: 'Is my project idea covered under confidentiality/NDA upon request?',
    a: 'Yes. Toggle "Send Mutual NDA First" in Step 4 and we will execute a mutual NDA before any deeper technical discovery, credential review, or RFP specification exchange.',
  },
];

export default function GetAQuotePage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
      { '@type': 'ListItem', position: 2, name: 'Get a Quote', item: 'https://www.bitworkske.com/get-a-quote' },
    ],
  };

  const contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Get a Software Development Quote in 24 Hours | BitWorks',
    url: 'https://www.bitworkske.com/get-a-quote',
    description:
      'Interactive 4-step software estimator for Kenya/EA SMEs, NGO M&E systems, and US/UK remote engineering squads.',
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
    mainEntity: QUOTE_FAQS.map((item) => ({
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
      <QuoteEstimatorClient faqs={QUOTE_FAQS} />
    </>
  );
}
