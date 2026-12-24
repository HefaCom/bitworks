import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // Render generateMetadata() synchronously inside <head> for all browsers,
  // search crawlers, AI engines, and SEO inspectors (prevents streaming <title>/<meta> into <body>).
  htmlLimitedBots: /.*/,
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/sitemap.xml',
        destination: '/sitemap-index.xml',
      },
    ];
  },
  async redirects() {
    return [
      // Web development non-canonical variants to canonical service URL
      {
        source: '/web-development',
        destination: '/services/web-applications',
        permanent: true,
      },
      {
        source: '/services/web-development',
        destination: '/services/web-applications',
        permanent: true,
      },
      // Mobile app development non-canonical root variant -> canonical /services/mobile-app-development
      {
        source: '/mobile-app-development',
        destination: '/services/mobile-app-development',
        permanent: true,
      },
      // Data Analytics & AI non-canonical root variant
      {
        source: '/data-analytics-ai',
        destination: '/services/data-analytics-ai',
        permanent: true,
      },
      // Automation & Integration non-canonical root variant
      {
        source: '/automation-integration',
        destination: '/services/automation-integration',
        permanent: true,
      },
      // Influencer Campaign Systems non-canonical root variant
      {
        source: '/influencer-campaign-systems',
        destination: '/services/influencer-campaign-systems',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          ...(process.env.NODE_ENV === 'production'
            ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' }]
            : []),
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;

