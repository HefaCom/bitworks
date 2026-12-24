import { NextResponse } from 'next/server';
import { SITEMAP_SEGMENTS } from '@/lib/sitemap-segments';
import { renderSitemapIndexHtml, shouldServeHtmlSitemap } from '@/lib/sitemap-html';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const baseUrl = 'https://www.bitworkske.com';
  const lastmod = '2026-12-25T00:00:00Z';

  if (shouldServeHtmlSitemap(request)) {
    return new NextResponse(renderSitemapIndexHtml(lastmod), {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'private, no-store, max-age=0',
        Vary: 'Accept, User-Agent, Sec-Fetch-Dest',
      },
    });
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITEMAP_SEGMENTS.map(
  (seg) => `  <sitemap>
    <loc>${baseUrl}/sitemap/${seg}.xml</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>`
).join('\n')}
</sitemapindex>`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      Vary: 'Accept, User-Agent, Sec-Fetch-Dest',
    },
  });
}
