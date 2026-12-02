import type { Metadata } from 'next';

export interface BuildPageMetaInput {
  path: string;
  title: string;
  description: string;
  robots?: Metadata['robots'];
  locale?: 'en_KE' | 'en_US' | 'en_GB';
  languages?: Record<string, string>;
  type?: 'website' | 'article';
  image?: string;
}

const BASE_URL = 'https://www.bitworkske.com';
const DEFAULT_OG_IMAGE = `${BASE_URL}/images/og/og-default.jpg`;

/**
 * Shared metadata builder ensuring every route explicitly declares its own
 * canonical URL instead of inheriting a global default from app/layout.tsx.
 */
export function buildPageMetadata({
  path,
  title,
  description,
  robots = { index: true, follow: true },
  locale = 'en_KE',
  languages,
  type = 'website',
  image = DEFAULT_OG_IMAGE,
}: BuildPageMetaInput): Metadata {
  const normalizedPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${BASE_URL}${normalizedPath}`;

  return {
    title,
    description,
    robots,
    alternates: {
      canonical: canonicalUrl,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      title,
      description,
      type,
      locale,
      url: canonicalUrl,
      siteName: 'BitWorks',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}
