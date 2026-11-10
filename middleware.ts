import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * List of removed city slugs that must return 410 Gone.
 * Duplicated here (rather than importing from data/cities.ts) because
 * middleware runs in the Edge Runtime and app/ imports aren't guaranteed.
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

/**
 * Service slugs that had city sub-pages.
 */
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
 * Matcher for business landing queries and slug normalisation
 */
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

  // ── 2. Business Landing Aliases & Slug Normalisation (No 404s) ─────────
  const isAltBusinessPattern =
    pathname.includes('website-developer') ||
    pathname.includes('website-designer') ||
    pathname.includes('website-design-for') ||
    pathname.includes('-website-design-');

  if (isAltBusinessPattern) {
    const matched = resolveBusinessSlug(pathname);
    if (matched) {
      let regionPrefix = '';
      if (pathname.startsWith('/us')) {
        regionPrefix = '/us';
      } else if (pathname.startsWith('/uk')) {
        regionPrefix = '/uk';
      } else {
        const country =
          request.cookies.get('bitworks_country')?.value?.toUpperCase() ||
          request.nextUrl.searchParams.get('geo')?.toUpperCase() ||
          request.headers.get('x-vercel-ip-country')?.toUpperCase() ||
          request.headers.get('cf-ipcountry')?.toUpperCase() ||
          '';
        if (country === 'US' || country === 'USA') regionPrefix = '/us';
        else if (country === 'GB' || country === 'UK') regionPrefix = '/uk';
      }
      return NextResponse.redirect(
        new URL(`${regionPrefix}/website-design/${matched}`, request.url),
        301
      );
    }
  }

  // ── 3. Force IP & Region-Based Routing ─────────────────────────────────
  // Skip if already in /us or /uk or admin/api routes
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
    return NextResponse.next();
  }

  // Detect country from cookies, test query, or edge headers
  const cookieCountry = request.cookies.get('bitworks_country')?.value?.toUpperCase();
  const testGeo = request.nextUrl.searchParams.get('geo')?.toUpperCase();
  const country =
    cookieCountry ||
    testGeo ||
    request.headers.get('x-vercel-ip-country')?.toUpperCase() ||
    request.headers.get('cf-ipcountry')?.toUpperCase() ||
    request.headers.get('x-country-code')?.toUpperCase() ||
    request.headers.get('x-geo-country')?.toUpperCase() ||
    '';

  if (country === 'US' || country === 'USA') {
    if (pathname === '/') {
      return NextResponse.redirect(new URL('/us', request.url), 307);
    }
    if (pathname === '/services' || pathname === '/services/influencer-campaign-systems' || pathname === '/influencer-campaign-systems') {
      return NextResponse.redirect(new URL('/us/services', request.url), 307);
    }
    if (
      pathname === '/services/web-mobile-development' ||
      pathname === '/services/web-development' ||
      pathname === '/web-mobile-development' ||
      pathname === '/web-development'
    ) {
      return NextResponse.redirect(new URL('/us/web-design', request.url), 307);
    }
    if (pathname === '/services/seo-optimization' || pathname === '/seo-optimization') {
      return NextResponse.redirect(new URL('/us/seo-marketing', request.url), 307);
    }
    if (
      pathname === '/services/automation-integration' ||
      pathname === '/services/data-analytics-ai' ||
      pathname === '/automation-integration' ||
      pathname === '/data-analytics-ai'
    ) {
      return NextResponse.redirect(new URL('/us/ai-automation', request.url), 307);
    }
    if (pathname === '/website-design') {
      return NextResponse.redirect(new URL('/us/website-design', request.url), 307);
    }
    if (pathname.startsWith('/website-design/')) {
      return NextResponse.redirect(new URL(`/us${pathname}`, request.url), 307);
    }
    if (pathname === '/industries') {
      return NextResponse.redirect(new URL('/us/industries', request.url), 307);
    }
    if (pathname.startsWith('/industries/')) {
      return NextResponse.redirect(new URL(`/us${pathname}`, request.url), 307);
    }
  }

  if (country === 'GB' || country === 'UK') {
    if (pathname === '/') {
      return NextResponse.redirect(new URL('/uk', request.url), 307);
    }
    if (pathname === '/services' || pathname === '/services/influencer-campaign-systems' || pathname === '/influencer-campaign-systems') {
      return NextResponse.redirect(new URL('/uk/services', request.url), 307);
    }
    if (
      pathname === '/services/web-mobile-development' ||
      pathname === '/services/web-development' ||
      pathname === '/web-mobile-development' ||
      pathname === '/web-development'
    ) {
      return NextResponse.redirect(new URL('/uk/web-design', request.url), 307);
    }
    if (pathname === '/services/seo-optimization' || pathname === '/seo-optimization') {
      return NextResponse.redirect(new URL('/uk/seo-marketing', request.url), 307);
    }
    if (
      pathname === '/services/automation-integration' ||
      pathname === '/services/data-analytics-ai' ||
      pathname === '/automation-integration' ||
      pathname === '/data-analytics-ai'
    ) {
      return NextResponse.redirect(new URL('/uk/ai-automation', request.url), 307);
    }
    if (pathname === '/website-design') {
      return NextResponse.redirect(new URL('/uk/website-design', request.url), 307);
    }
    if (pathname.startsWith('/website-design/')) {
      return NextResponse.redirect(new URL(`/uk${pathname}`, request.url), 307);
    }
    if (pathname === '/industries') {
      return NextResponse.redirect(new URL('/uk/industries', request.url), 307);
    }
    if (pathname.startsWith('/industries/')) {
      return NextResponse.redirect(new URL(`/uk${pathname}`, request.url), 307);
    }
  }

  return NextResponse.next();
}

/**
 * Matcher: run on all routes except static assets and API routes.
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     *   - _next/static (static files)
     *   - _next/image (image optimization files)
     *   - favicon.ico, images, etc.
     *   - api routes
     */
    '/((?!_next/static|_next/image|favicon\\.ico|images/|api/).*)',
  ],
};
