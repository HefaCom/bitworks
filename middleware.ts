import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Geo-routing middleware.
 *
 * Behaviour:
 *  1. Only runs on the root path `/`.
 *  2. Reads the visitor's country from Cloudflare's `CF-IPCountry` header
 *     (automatically injected by Cloudflare on every request — zero latency,
 *     no external API call needed).
 *  3. If country = US  → redirect to /us
 *     If country = GB  → redirect to /uk
 *     All other countries → no redirect (default page loads normally).
 *  4. A cookie `geoRegion` is set on first redirect so repeat visits to `/`
 *     don't redirect again (the user can navigate freely after).
 *  5. Users who visit /us or /uk directly are never redirected — the matcher
 *     only covers `/`.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── Only act on the root path ──────────────────────────────────────────────
  if (pathname !== '/') {
    return NextResponse.next();
  }

  // ── Skip if already geo-redirected this session ───────────────────────────
  const geoRegionCookie = request.cookies.get('geoRegion');
  if (geoRegionCookie) {
    return NextResponse.next();
  }

  // ── Detect country ────────────────────────────────────────────────────────
  // Primary: Cloudflare CF-IPCountry (available on Cloudflare Pages/Workers)
  // Fallback: x-vercel-ip-country (Vercel) or similar proxy headers
  const country =
    request.headers.get('CF-IPCountry') ||
    request.headers.get('x-vercel-ip-country') ||
    request.headers.get('x-country-code') ||
    null;

  // ── Route based on country ────────────────────────────────────────────────
  let redirectPath: string | null = null;
  let regionValue: string | null = null;

  if (country === 'US') {
    redirectPath = '/us';
    regionValue = 'us';
  } else if (country === 'GB') {
    redirectPath = '/uk';
    regionValue = 'uk';
  }

  if (!redirectPath || !regionValue) {
    // Not a US or UK visitor — serve the default page
    return NextResponse.next();
  }

  // ── Build redirect response ───────────────────────────────────────────────
  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = redirectPath;

  const response = NextResponse.redirect(redirectUrl, {
    status: 307, // Temporary redirect — preserves HTTP method
  });

  // Set a session-scoped cookie so the user isn't redirected on every visit
  // to `/`. Max-age of 3600 = 1 hour session window.
  response.cookies.set('geoRegion', regionValue, {
    path: '/',
    maxAge: 3600,
    sameSite: 'lax',
    httpOnly: false, // Intentionally readable by client for potential UX use
  });

  return response;
}

/**
 * Matcher: only run middleware on the root path.
 * Excludes /_next/*, /api/*, /images/*, static assets, and the geo pages
 * themselves to prevent redirect loops.
 */
export const config = {
  matcher: [
    /*
     * Match only `/` (the root).
     * Explicitly NOT matching:
     *   - /us, /uk (the geo pages themselves)
     *   - /_next/** (Next.js internal)
     *   - /api/** (API routes)
     *   - /images/**, /favicon.ico, etc (static assets)
     */
    '/',
  ],
};
