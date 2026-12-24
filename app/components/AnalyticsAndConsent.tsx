'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import Link from 'next/link';

const GA4_ID = (process.env.NEXT_PUBLIC_GA4_ID || '').trim();
const CONSENT_STORAGE_KEY = 'bw_consent_v2';

/**
 * Installs GA4 (when NEXT_PUBLIC_GA4_ID is configured) with Google Consent Mode v2.
 * Returning users who previously accepted analytics have consent restored synchronously
 * inside the inline bootstrap snippet before `gtag('config', ...)` runs (no race condition).
 */
export default function AnalyticsAndConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        setShowBanner(true);
      } else if (saved === 'granted' && typeof window.gtag === 'function') {
        window.gtag('consent', 'update', {
          analytics_storage: 'granted',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
        });
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  const updateConsent = (granted: boolean) => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, granted ? 'granted' : 'denied');
      if (typeof window.gtag === 'function') {
        window.gtag('consent', 'update', {
          analytics_storage: granted ? 'granted' : 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
        });
      }
    } catch {
      // Ignore storage errors
    }
    setShowBanner(false);
  };

  return (
    <>
      {GA4_ID && (
        <>
          <Script id="ga-consent-default" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              var savedConsent = null;
              try { savedConsent = window.localStorage.getItem('${CONSENT_STORAGE_KEY}'); } catch (e) {}
              gtag('consent', 'default', {
                'analytics_storage': savedConsent === 'granted' ? 'granted' : 'denied',
                'ad_storage': 'denied',
                'ad_user_data': 'denied',
                'ad_personalization': 'denied',
                'wait_for_update': 500
              });
              gtag('js', new Date());
              gtag('config', '${GA4_ID}', { anonymize_ip: true });
            `}
          </Script>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
            strategy="afterInteractive"
          />
        </>
      )}

      {showBanner && (
        <div
          role="dialog"
          aria-label="Cookie and analytics preferences"
          className="fixed bottom-4 left-4 right-20 sm:right-auto sm:max-w-md z-[60] bg-[#081836] text-white border border-white/15 rounded-2xl p-4 shadow-2xl text-xs"
        >
          <p className="text-slate-200 leading-relaxed mb-3">
            We use essential storage and optional privacy-friendly analytics to measure page performance. See our{' '}
            <Link href="/cookies" className="text-[#E5A83B] underline">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="flex items-center gap-2 justify-end">
            <button
              type="button"
              onClick={() => updateConsent(false)}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 font-semibold cursor-pointer"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={() => updateConsent(true)}
              className="px-3 py-1.5 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold cursor-pointer"
            >
              Accept Analytics
            </button>
          </div>
        </div>
      )}
    </>
  );
}
