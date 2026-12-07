import type { MetadataRoute } from 'next';
import {
  SITEMAP_SEGMENTS,
  getSitemapSegmentUrls,
  type SitemapSegmentId,
} from '@/lib/sitemap-segments';

export async function generateSitemaps() {
  return SITEMAP_SEGMENTS.map((id) => ({ id }));
}

export default async function sitemap({
  id,
}: {
  id: SitemapSegmentId;
}): Promise<MetadataRoute.Sitemap> {
  return getSitemapSegmentUrls(id);
}
