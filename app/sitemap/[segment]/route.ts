import { NextResponse } from 'next/server';
import {
  SITEMAP_SEGMENTS,
  getSitemapSegmentUrls,
  type SitemapSegmentId,
} from '@/lib/sitemap-segments';
import { renderSubSitemapHtml, shouldServeHtmlSitemap } from '@/lib/sitemap-html';

export const dynamic = 'force-dynamic';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET(
  request: Request,
  context: { params: Promise<{ segment: string }> }
) {
  const { segment } = await context.params;
  const cleanId = segment.replace(/\.xml$/, '') as SitemapSegmentId;

  if (!SITEMAP_SEGMENTS.includes(cleanId)) {
    return new NextResponse('Sitemap segment not found', { status: 404 });
  }

  const entries = getSitemapSegmentUrls(cleanId);

  if (shouldServeHtmlSitemap(request)) {
    return new NextResponse(renderSubSitemapHtml(cleanId, entries), {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'private, no-store, max-age=0',
        Vary: 'Accept, User-Agent, Sec-Fetch-Dest',
      },
    });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map((entry) => {
    const loc = escapeXml(entry.url);
    const lastmod =
      entry.lastModified instanceof Date
        ? entry.lastModified.toISOString()
        : String(entry.lastModified || '2026-12-07T00:00:00Z');
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${escapeXml(lastmod)}</lastmod>
  </url>`;
  })
  .join('\n')}
</urlset>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      Vary: 'Accept, User-Agent, Sec-Fetch-Dest',
    },
  });
}
