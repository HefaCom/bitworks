import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // experimental: {
  //   optimizePackageImports: ['framer-motion', 'lucide-react'],
  // },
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
  async redirects() {
    return [
      // Web development canonical routing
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
      // Mobile app development canonical routing
      {
        source: '/mobile-app-development',
        destination: '/services/mobile-app-development',
        permanent: true,
      },
      {
        source: '/mobile-development',
        destination: '/services/mobile-app-development',
        permanent: true,
      },
      {
        source: '/mobile-apps',
        destination: '/services/mobile-app-development',
        permanent: true,
      },
      {
        source: '/services/mobile-apps',
        destination: '/services/mobile-app-development',
        permanent: true,
      },
      {
        source: '/services/web-mobile-development',
        destination: '/services/mobile-app-development',
        permanent: true,
      },
      {
        source: '/web-mobile-development',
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
      // SEO Optimization non-canonical root variant
      {
        source: '/seo-optimization',
        destination: '/services/seo-optimization',
        permanent: true,
      },
      {
        source: '/seo-digital-marketing',
        destination: '/services/seo-optimization',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

