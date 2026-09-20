'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ClientGeoRouter() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;

    // If already on /us or /uk or exempt routes, don't redirect
    if (
      pathname.startsWith('/us') ||
      pathname.startsWith('/uk') ||
      pathname.startsWith('/admin') ||
      pathname.startsWith('/api') ||
      pathname.startsWith('/shop') ||
      pathname.startsWith('/blog') ||
      pathname.startsWith('/contact') ||
      pathname.startsWith('/portfolio') ||
      pathname.startsWith('/about')
    ) {
      return;
    }

    let isMounted = true;

    const performRedirect = (countryCode: string) => {
      if (!isMounted) return;
      const c = countryCode.toUpperCase();
      const isUS = c === 'US' || c === 'USA';
      const isUK = c === 'GB' || c === 'UK';

      if (!isUS && !isUK) return;

      document.cookie = `bitworks_country=${isUS ? 'US' : 'GB'}; path=/; max-age=31536000; SameSite=Lax`;

      const targetRegion = isUS ? 'us' : 'uk';

      if (pathname === '/') {
        window.location.replace(`/${targetRegion}`);
      } else if (
        pathname === '/services' ||
        pathname === '/services/influencer-campaign-systems' ||
        pathname === '/influencer-campaign-systems'
      ) {
        window.location.replace(`/${targetRegion}/services`);
      } else if (
        pathname === '/services/web-mobile-development' ||
        pathname === '/services/web-development' ||
        pathname === '/web-mobile-development' ||
        pathname === '/web-development'
      ) {
        window.location.replace(`/${targetRegion}/web-design`);
      } else if (pathname === '/services/seo-optimization' || pathname === '/seo-optimization') {
        window.location.replace(`/${targetRegion}/seo-marketing`);
      } else if (
        pathname === '/services/automation-integration' ||
        pathname === '/services/data-analytics-ai' ||
        pathname === '/automation-integration' ||
        pathname === '/data-analytics-ai'
      ) {
        window.location.replace(`/${targetRegion}/ai-automation`);
      }
    };

    // 1. Check existing cookie first
    const cookieMatch = document.cookie.match(/(?:^|;\s*)bitworks_country=([^;]+)/);
    if (cookieMatch && cookieMatch[1]) {
      performRedirect(cookieMatch[1]);
      return;
    }

    // 2. Check query param (e.g. ?geo=us)
    const urlParams = new URLSearchParams(window.location.search);
    const geoParam = urlParams.get('geo');
    if (geoParam) {
      performRedirect(geoParam);
      return;
    }

    // 3. Check timezone hint (instant)
    try {
      const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (
        timeZone.startsWith('America/') ||
        timeZone.includes('US/') ||
        timeZone === 'CST6CDT' ||
        timeZone === 'EST5EDT' ||
        timeZone === 'PST8PDT'
      ) {
        performRedirect('US');
        return;
      }
      if (timeZone === 'Europe/London' || timeZone === 'Europe/Belfast' || timeZone === 'GB') {
        performRedirect('GB');
        return;
      }
    } catch {
      // Ignore
    }

    // 4. Fetch actual public IP country
    const detectCountryFromIP = async () => {
      try {
        // Fast direct IP check from client
        const res = await fetch('https://api.country.is', {
          headers: { 'User-Agent': 'BitWorks-ClientGeoRouter/1.0' },
        });
        if (res.ok) {
          const data = (await res.json()) as { country?: string };
          if (data.country) {
            performRedirect(data.country);
            return;
          }
        }
      } catch {
        // Fallback to internal /api/geo
        try {
          const localRes = await fetch('/api/geo');
          if (localRes.ok) {
            const localData = (await localRes.json()) as { country?: string };
            if (localData.country) {
              performRedirect(localData.country);
            }
          }
        } catch {
          // Ignore
        }
      }
    };

    detectCountryFromIP();

    return () => {
      isMounted = false;
    };
  }, [pathname]);

  return null;
}

