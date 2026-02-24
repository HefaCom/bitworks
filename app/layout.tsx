import type { Metadata } from 'next';
import { Open_Sans, Montserrat } from 'next/font/google';
import './globals.css';

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans',
  display: 'swap',
});

const montserrat = Montserrat({
  weight: ['400', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.bitworkske.com'),
  title: "BitWorks - Turning Ideas into Digital Reality",
  description: "Web, mobile app, and data science agency helping Kenyan businesses, startups, and influencers digitize, scale, and grow through smart technology and data-driven innovation.",
  keywords: "web developers Kenya, M-Pesa website integration, app developers Nairobi, data analytics Kenya, AI automation Kenya, startup MVP Kenya",
  authors: [{ name: "BitWorks" }],
  openGraph: {
    title: "BitWorks - Digital Solutions for Kenyan Businesses",
    description: "Professional web development, mobile apps, and data analytics services in Kenya",
    type: "website",
    locale: "en_KE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Remove browser extension attributes that cause hydration mismatches
              (function() {
                if (typeof window !== 'undefined') {
                  // Remove Grammarly attributes
                  const removeExtensionAttributes = () => {
                    const html = document.documentElement;
                    const body = document.body;
                    
                    // Remove common extension attributes
                    const attributesToRemove = [
                      'webcrx',
                      'data-new-gr-c-s-check-loaded',
                      'data-gr-ext-installed',
                      'data-gramm',
                      'data-gramm_editor',
                      'data-grammarly-shadow-root'
                    ];
                    
                    attributesToRemove.forEach(attr => {
                      if (html) html.removeAttribute(attr);
                      if (body) body.removeAttribute(attr);
                    });
                  };
                  
                  // Run immediately and after DOM is ready
                  removeExtensionAttributes();
                  if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', removeExtensionAttributes);
                  }
                }
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${montserrat.variable} ${openSans.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
