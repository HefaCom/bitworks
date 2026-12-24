import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const CANONICAL_ORIGIN = 'https://www.bitworkske.com';

/**
 * Permanently pruned non-core foreign city slugs returning 410 Gone.
 * Keeps Googlebot from wasting crawl budget on removed doorway pages
 * without creating soft-404 redirects to unrelated pages.
 */
const REMOVED_FOREIGN_CITY_SLUGS = new Set([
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

/**
 * Active regional cities with dedicated /locations/[city] hub pages.
 * Legacy /{service}/{city} URLs 301 redirect to their matching city hub.
 */
const REGIONAL_LOCATION_HUB_CITIES = new Set([
  'nakuru',
  'eldoret',
  'kigali',
  'dar-es-salaam',
]);

/**
 * Nairobi Metropolitan Area satellite towns explicitly served by the Nairobi hub.
 * Legacy /{service}/{satellite} URLs 301 redirect to /{canonicalService}/nairobi.
 */
const NAIROBI_METRO_SATELLITE_CITIES = new Set([
  'thika',
  'ruiru',
]);

/**
 * Active programmatic city-service slugs served at /{service}/{city}.
 */
const ACTIVE_CITY_SLUGS = new Set([
  'nairobi',
  'mombasa',
  'kisumu',
  'kampala',
]);

/**
 * Legacy service slug aliases -> canonical service.id.
 * Ensures /{legacyAlias}/{city} 301 redirects cleanly to /{canonicalService}/{city}.
 */
const SERVICE_ALIAS_TO_CANONICAL: Record<string, string> = {
  'web-development': 'web-applications',
  'web-mobile-development': 'web-applications',
  'web-design': 'web-applications',
  'mobile-app': 'mobile-app-development',
  'mobile-apps': 'mobile-app-development',
  'mobile-development': 'mobile-app-development',
  'custom-software': 'custom-software-development',
  'ai-automation': 'data-analytics-ai',
  'ai-ml': 'data-analytics-ai',
  'seo-marketing': 'seo-optimization',
  'seo-digital-marketing': 'seo-optimization',
  'influencer-campaigns': 'influencer-campaign-systems',
  'data-cloud': 'cloud-infrastructure-devops',
  'staff-aug': 'staff-augmentation',
  'managed-it': 'managed-it-services',
  'core-enterprise': 'core-enterprise-systems',
  'mpesa-integration': 'mpesa-integration-kenya',
};

const ALL_KNOWN_SERVICE_SLUGS = new Set([
  'custom-software-development',
  'web-applications',
  'mobile-app-development',
  'api-backend-systems',
  'ecommerce-platforms',
  'data-analytics-ai',
  'influencer-campaign-systems',
  'automation-integration',
  'seo-optimization',
  'cloud-infrastructure-devops',
  'staff-augmentation',
  'transformation-strategy',
  'managed-it-services',
  'core-enterprise-systems',
  'mpesa-integration-kenya',
  'custom-software-development-kenya',
  'mobile-app-development-kenya',
  'website-development-kenya',
  ...Object.keys(SERVICE_ALIAS_TO_CANONICAL),
]);

/**
 * Legacy internal 404 aliases and duplicate root/cannibalized service routes
 * redirected cleanly (301) to canonical URLs.
 */
const LEGACY_301_MAP: Record<string, string> = {
  '/web-mobile-development': '/services/web-applications',
  '/mobile-development': '/services/mobile-app-development',
  '/seo-digital-marketing': '/services/seo-optimization',
  '/influencer-campaigns': '/services/influencer-campaign-systems',
  // Duplicate root service slugs -> canonical /services/* (P0-6)
  '/website-development-kenya': '/services/website-development-kenya',
  '/custom-software-development': '/services/custom-software-development',
  '/custom-software-development-kenya': '/services/custom-software-development',
  '/services/custom-software-development-kenya': '/services/custom-software-development',
  '/mpesa-integration-kenya': '/services/mpesa-integration-kenya',
  '/mobile-app-development-kenya': '/services/mobile-app-development-kenya',
  '/web-applications': '/services/web-applications',
  '/api-backend-systems': '/services/api-backend-systems',
  '/ecommerce-platforms': '/services/ecommerce-platforms',
  '/seo-optimization': '/services/seo-optimization',
  '/cloud-infrastructure-devops': '/services/cloud-infrastructure-devops',
  '/staff-augmentation': '/services/staff-augmentation',
  '/transformation-strategy': '/services/transformation-strategy',
  '/managed-it-services': '/services/managed-it-services',
  '/core-enterprise-systems': '/services/core-enterprise-systems',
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

function buildRedirectUrl(request: NextRequest, targetPath: string): URL {
  const host = (request.headers.get('host') || request.nextUrl.hostname).toLowerCase();
  const isProdHost = host === 'bitworkske.com' || host === 'www.bitworkske.com';
  const base = isProdHost ? CANONICAL_ORIGIN : request.url;
  return new URL(targetPath, base);
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const host = (request.headers.get('host') || request.nextUrl.hostname).toLowerCase();
  const isApexProd = host === 'bitworkske.com';
  const isWwwProd = host === 'www.bitworkske.com';
  const forwardedProto = (request.headers.get('x-forwarded-proto') || '').toLowerCase();
  const isPlainHttpProd =
    (isApexProd || isWwwProd) &&
    (forwardedProto === 'http' || request.nextUrl.protocol === 'http:');
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const segments = normalizedPath.split('/').filter(Boolean);

  // ── 1. Programmatic /{service}/{city} & /services/{service}/{city} handling ─
  const isRootServiceCity = segments.length === 2;
  const isPrefixedServiceCity = segments.length === 3 && segments[0] === 'services';

  if (isRootServiceCity || isPrefixedServiceCity) {
    const maybeService = isPrefixedServiceCity ? segments[1] : segments[0];
    const maybeCity = isPrefixedServiceCity ? segments[2] : segments[1];

    if (ALL_KNOWN_SERVICE_SLUGS.has(maybeService)) {
      const canonicalService = SERVICE_ALIAS_TO_CANONICAL[maybeService] || maybeService;

      // 1a. Permanently pruned foreign cities -> 410 Gone
      if (REMOVED_FOREIGN_CITY_SLUGS.has(maybeCity)) {
        return new NextResponse('Gone — this page has been permanently removed.', {
          status: 410,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      }

      // 1a-ii. Prevent cannibalizing -kenya/{city} combinations (e.g. /website-development-kenya/nairobi)
      if (maybeService === 'website-development-kenya') {
        return NextResponse.redirect(
          buildRedirectUrl(request, '/services/website-development-kenya'),
          301
        );
      }
      if (maybeService === 'custom-software-development-kenya') {
        return NextResponse.redirect(
          buildRedirectUrl(request, '/services/custom-software-development'),
          301
        );
      }

      // 1b. Regional Kenyan / EA hubs with live /locations/{city} pages -> 301
      if (REGIONAL_LOCATION_HUB_CITIES.has(maybeCity)) {
        return NextResponse.redirect(
          buildRedirectUrl(request, `/locations/${maybeCity}`),
          301
        );
      }

      // 1c. Nairobi Metro satellites (Thika, Ruiru) -> 301 to same service in Nairobi
      if (NAIROBI_METRO_SATELLITE_CITIES.has(maybeCity)) {
        return NextResponse.redirect(
          buildRedirectUrl(request, `/${canonicalService}/nairobi`),
          301
        );
      }

      // 1d. Legacy service alias (or /services/ prefix) on an active core city -> 301 to canonical /{service}/{city}
      if (
        ACTIVE_CITY_SLUGS.has(maybeCity) &&
        (canonicalService !== maybeService || isPrefixedServiceCity)
      ) {
        return NextResponse.redirect(
          buildRedirectUrl(request, `/${canonicalService}/${maybeCity}`),
          301
        );
      }
    }
  }

  // ── 2. Canonical 301 repairs for legacy broken slugs & duplicate root services ─
  if (LEGACY_301_MAP[normalizedPath]) {
    return NextResponse.redirect(
      buildRedirectUrl(request, LEGACY_301_MAP[normalizedPath]),
      301
    );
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
        buildRedirectUrl(request, `${regionPrefix}/website-design/${matched}`),
        301
      );
    }
  }

  // ── 4. Apex bitworkske.com & Plaintext HTTP -> HTTPS www.bitworkske.com (301) ─
  if (isApexProd || isPlainHttpProd) {
    return NextResponse.redirect(
      new URL(`${pathname}${search}`, CANONICAL_ORIGIN),
      301
    );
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
