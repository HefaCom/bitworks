import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // experimental: {
  //   optimizePackageImports: ['framer-motion', 'lucide-react'],
  // },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async redirects() {
    return [
      // Web development non-canonical variants to canonical service URL
      {
        source: '/web-development',
        destination: '/services/web-mobile-development',
        permanent: true,
      },
      {
        source: '/services/web-development',
        destination: '/services/web-mobile-development',
        permanent: true,
      },
      // Mobile app development non-canonical variants
      {
        source: '/mobile-app-development',
        destination: '/services/web-mobile-development',
        permanent: true,
      },
      {
        source: '/services/mobile-app-development',
        destination: '/services/web-mobile-development',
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
};

export default nextConfig;

