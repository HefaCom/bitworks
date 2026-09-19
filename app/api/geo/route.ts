import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const force = searchParams.get('force');
  if (force) {
    const res = NextResponse.json({ country: force.toUpperCase() });
    res.cookies.set('bitworks_country', force.toUpperCase(), {
      path: '/',
      maxAge: 31536000,
      sameSite: 'lax',
    });
    return res;
  }

  // 1. Detect country from standard edge / CDN headers or cookie
  let country =
    request.cookies.get('bitworks_country')?.value?.toUpperCase() ||
    request.headers.get('x-vercel-ip-country')?.toUpperCase() ||
    request.headers.get('cf-ipcountry')?.toUpperCase() ||
    request.headers.get('x-country-code')?.toUpperCase() ||
    request.headers.get('x-geo-country')?.toUpperCase() ||
    '';

  // 2. Fallback for local development or servers without edge CDN headers
  if (!country) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1200);
      const ipRes = await fetch('https://api.country.is', {
        signal: controller.signal,
        headers: { 'User-Agent': 'BitWorks-GeoRouter/1.0' },
      });
      clearTimeout(timeoutId);
      if (ipRes.ok) {
        const data = (await ipRes.json()) as { country?: string };
        if (data.country) {
          country = data.country.toUpperCase();
        }
      }
    } catch {
      // Fallback silently if offline or rate limited
    }
  }

  const res = NextResponse.json({ country: country || 'KE' });
  if (country) {
    res.cookies.set('bitworks_country', country, {
      path: '/',
      maxAge: 31536000,
      sameSite: 'lax',
    });
  }
  return res;
}

