import { NextResponse } from 'next/server';
import { SITEMAP_SEGMENTS } from '@/lib/sitemap-segments';

export const dynamic = 'force-static';

export async function GET() {
  const baseUrl = 'https://www.bitworkske.com';
  const lastmod = '2026-12-07T00:00:00Z';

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
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
