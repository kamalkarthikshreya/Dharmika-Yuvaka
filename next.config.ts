import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'anjanesutra.in',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // In Next.js 15+, turbopack config is top-level
  turbopack: {
    root: '.',
  },
};

export default nextConfig;
