import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Removed city slugs returning 410 Gone.
 */
const REMOVED_CITY_SLUGS = new Set([
  'nakuru',
  'eldoret',
  'thika',
  'ruiru',
  'entebbe',
  'mogadishu',
  'hargeisa',
  'johannesburg',
  'cape-town',
  'durban',
  'cairo',
  'alexandria',
  'casablanca',
  'marrakesh',
  'riyadh',
  'jeddah',
  'dammam',
]);

const SERVICE_SLUGS = new Set([
  'web-mobile-development',
  'web-development',
  'mobile-app-development',
  'data-analytics-ai',
  'influencer-campaign-systems',
  'automation-integration',
  'seo-optimization',
]);

/**
 * Legacy internal 404 aliases redirected cleanly to canonical routes (BW-005).
 */
const LEGACY_301_MAP: Record<string, string> = {
  '/mobile-development': '/services/mobile-app-development',
  '/seo-digital-marketing': '/services/seo-optimization',
  '/influencer-campaigns': '/services/influencer-campaign-systems',
  '/us/contact': '/contact',
  '/uk/contact': '/contact',
  '/us/portfolio': '/portfolio',
  '/uk/portfolio': '/portfolio',
  '/portfolio/haoswipe-real-estate-mobile-app': '/case-studies/haoswipe-real-estate-app',
  '/portfolio/mediconsult-telehealth': '/case-studies/mediconsult-clinic-booking',
  '/compliance/kra-etims-onboarding-kenya': '/offers/etims-integration-sprint',
};

const BUSINESS_KEYWORD_MAP: Array<{ match: RegExp; target: string }> = [
  { match: /plumb/i, target: 'plumbers' },
  { match: /electric/i, target: 'electricians' },
  { match: /clean/i, target: 'cleaning-companies' },
  { match: /(pest|fumigat|exterminat)/i, target: 'pest-control' },
  { match: /solar/i, target: 'solar-companies' },
  { match: /(hvac|air-condition|cooling)/i, target: 'hvac-companies' },
  { match: /roof/i, target: 'roofing-contractors' },
  { match: /(borehole|well-drill|hydrogeo)/i, target: 'borehole-drilling' },
  { match: /(cctv|surveillance|security)/i, target: 'cctv-security' },
  { match: /(mov|relocat|removal)/i, target: 'moving-companies' },
  { match: /(real-estate|realtor|property)/i, target: 'real-estate' },
  { match: /(dental|dentist|orthodont)/i, target: 'dental-clinics' },
  { match: /(school|college|academy)/i, target: 'private-schools' },
  { match: /(hotel|resort|lodge)/i, target: 'hotels' },
  { match: /(restaurant|cafe|bistro|dining)/i, target: 'restaurants' },
];

function resolveBusinessSlug(path: string): string | null {
  for (const { match, target } of BUSINESS_KEYWORD_MAP) {
    if (match.test(path)) {
      return target;
    }
  }
  return null;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── 1. 410 Gone for removed city pages ──────────────────────────────────
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 2) {
    const [maybeService, maybeCity] = segments;
    if (SERVICE_SLUGS.has(maybeService) && REMOVED_CITY_SLUGS.has(maybeCity)) {
      return new NextResponse('Gone — this page has been permanently removed.', {
        status: 410,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }
  } else if (segments.length === 3 && segments[0] === 'services') {
    const [, maybeService, maybeCity] = segments;
    if (SERVICE_SLUGS.has(maybeService) && REMOVED_CITY_SLUGS.has(maybeCity)) {
      return new NextResponse('Gone — this page has been permanently removed.', {
        status: 410,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }
  }

  // ── 2. Canonical 301 repairs for legacy broken slugs (BW-005) ──────────
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (LEGACY_301_MAP[normalizedPath]) {
    return NextResponse.redirect(new URL(LEGACY_301_MAP[normalizedPath], request.url), 301);
  }

  // ── 3. Business Landing Slug Normalisation (Explicit prefix preserved) ─
  const isAltBusinessPattern =
    pathname.includes('website-developer') ||
    pathname.includes('website-designer') ||
    pathname.includes('website-design-for') ||
    pathname.includes('-website-design-');

  if (isAltBusinessPattern) {
    const matched = resolveBusinessSlug(pathname);
    if (matched) {
      let regionPrefix = '';
      if (pathname.startsWith('/us/')) regionPrefix = '/us';
      else if (pathname.startsWith('/uk/')) regionPrefix = '/uk';
      return NextResponse.redirect(
        new URL(`${regionPrefix}/website-design/${matched}`, request.url),
        301
      );
    }
  }

  // IP-based 307 geo-redirects intentionally removed (BW-003) so crawlers
  // and visitors receive HTTP 200 on /, /us, and /uk cleanly.
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon\\.ico|images/|api/).*)',
  ],
};
