'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, ArrowRight, Globe } from 'lucide-react';
import { usePathname, useSearchParams } from 'next/navigation';

const STORAGE_KEY = 'bitworks_geo_banner_dismissed';

interface RegionInfo {
  code: 'us' | 'uk';
  name: string;
  currency: string;
  flag: string;
  href: string;
  label: string;
}

const REGIONS: Record<'us' | 'uk', RegionInfo> = {
  us: {
    code: 'us',
    name: 'United States',
    currency: 'USD ($)',
    flag: '🇺🇸',
    href: '/us',
    label: 'Explore US Plans & Retainers (USD $)',
  },
  uk: {
    code: 'uk',
    name: 'United Kingdom',
    currency: 'GBP (£)',
    flag: '🇬🇧',
    href: '/uk',
    label: 'Explore UK Plans & Retainers (GBP £)',
  },
};

export default function GeoBanner() {
  const [detectedRegion, setDetectedRegion] = useState<RegionInfo | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Only show on root/Kenya pages, not on /us or /uk
    if (!pathname || pathname.startsWith('/us') || pathname.startsWith('/uk')) {
      setIsVisible(false);
      return;
    }

    // Check for manual URL override for testing (e.g. ?geo=us or ?geo=uk)
    const geoQuery = searchParams?.get('geo')?.toLowerCase();
    if (geoQuery === 'us' || geoQuery === 'uk') {
      setDetectedRegion(REGIONS[geoQuery]);
      setIsVisible(true);
      return;
    }

    // Check if user previously dismissed banner
    try {
      if (localStorage.getItem(STORAGE_KEY) === 'true') {
        return;
      }
    } catch {
      // Ignore
    }

    // Client-side detection: Timezone and locale
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const isUSTimezone = timeZone.startsWith('America/') || timeZone.includes('US/');
    const isUKTimezone = timeZone === 'Europe/London' || timeZone === 'Europe/Belfast' || timeZone === 'GB';

    if (isUSTimezone) {
      setDetectedRegion(REGIONS.us);
      setIsVisible(true);
      return;
    }

    if (isUKTimezone) {
      setDetectedRegion(REGIONS.uk);
      setIsVisible(true);
      return;
    }

    // Async check from edge headers
    fetch('/api/geo')
      .then((res) => res.json())
      .then((data) => {
        if (data.country === 'US') {
          setDetectedRegion(REGIONS.us);
          setIsVisible(true);
        } else if (data.country === 'GB' || data.country === 'UK') {
          setDetectedRegion(REGIONS.uk);
          setIsVisible(true);
        }
      })
      .catch(() => {
        // Ignore network errors
      });
  }, [pathname, searchParams]);

  const handleDismiss = () => {
    setIsVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // Ignore
    }
  };

  if (!isVisible || !detectedRegion) return null;

  return (
    <aside
      aria-label="Regional site notice"
      className="bg-gradient-to-r from-[#0047AB] via-[#003A8A] to-[#0A0F1C] text-white py-2.5 px-4 text-sm font-medium relative z-50 shadow-md border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-1 justify-center sm:justify-start flex-wrap">
          <Globe className="w-4 h-4 text-[#FFD700] flex-shrink-0" />
          <span>
            Visiting from {detectedRegion.flag} {detectedRegion.name}? We offer dedicated packages in {detectedRegion.currency}.
          </span>
          <Link
            href={detectedRegion.href}
            className="inline-flex items-center gap-1 font-bold text-[#FFD700] hover:underline underline-offset-4 ml-1"
          >
            <span>{detectedRegion.label}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <button
          onClick={handleDismiss}
          aria-label="Dismiss regional notice"
          className="p-1 rounded-md text-white/70 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
