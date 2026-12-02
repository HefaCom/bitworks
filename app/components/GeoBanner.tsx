'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, X } from 'lucide-react';

type SuggestedRegion = 'us' | 'uk' | null;

/**
 * Non-blocking regional switcher banner (replaces forced IP/timezone 307/JS redirects).
 * Crawlers and human visitors receive HTTP 200 on /, /us, and /uk and may switch voluntarily.
 */
export default function GeoBanner() {
  const pathname = usePathname();
  const [suggested, setSuggested] = useState<SuggestedRegion>(null);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    if (!pathname) return;

    // Only suggest regional pages from root homepage or global service directories
    if (
      pathname.startsWith('/us') ||
      pathname.startsWith('/uk') ||
      pathname.startsWith('/admin') ||
      pathname.startsWith('/api') ||
      pathname.startsWith('/shop') ||
      pathname.startsWith('/ngo') ||
      pathname.startsWith('/tools')
    ) {
      setSuggested(null);
      return;
    }

    try {
      if (window.localStorage.getItem('bw_geo_banner_dismissed') === '1') {
        setDismissed(true);
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const geoParam = params.get('geo')?.toUpperCase();
      if (geoParam === 'US' || geoParam === 'USA') {
        setSuggested('us');
        setDismissed(false);
        return;
      }
      if (geoParam === 'GB' || geoParam === 'UK') {
        setSuggested('uk');
        setDismissed(false);
        return;
      }

      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (
        tz.startsWith('America/') ||
        tz.startsWith('US/') ||
        tz === 'EST5EDT' ||
        tz === 'CST6CDT' ||
        tz === 'PST8PDT'
      ) {
        setSuggested('us');
        setDismissed(false);
      } else if (tz === 'Europe/London' || tz === 'Europe/Belfast' || tz === 'GB') {
        setSuggested('uk');
        setDismissed(false);
      }
    } catch {
      // Non-critical client environment fallback
    }
  }, [pathname]);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem('bw_geo_banner_dismissed', '1');
    } catch {
      // Ignore storage errors
    }
  };

  if (dismissed || !suggested) return null;

  const isUS = suggested === 'us';
  const targetHref = isUS ? '/us' : '/uk';
  const label = isUS
    ? 'Visiting from North America? View dedicated US-timezone squads in USD.'
    : 'Visiting from the UK? View GMT/BST-overlap engineering teams in GBP.';

  return (
    <div
      role="region"
      aria-label="Regional edition notice"
      className="bg-[#081836] text-white border-b border-white/10 text-xs px-4 py-2 relative z-[60]"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Globe className="w-3.5 h-3.5 text-[#E5A83B] shrink-0" />
          <span className="truncate text-slate-200">{label}</span>
          <Link
            href={targetHref}
            className="font-bold text-[#E5A83B] hover:underline whitespace-nowrap shrink-0"
          >
            {isUS ? 'Switch to BitWorks US →' : 'Switch to BitWorks UK →'}
          </Link>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss regional banner"
          className="p-1 text-slate-300 hover:text-white rounded transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
