import type { NextConfig } from "next";

const ONE_MONTH = 60 * 60 * 24 * 30;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
    // Every site photo goes through next/image: resized per screen, served
    // as AVIF/WebP, and the optimised file is cached for a month. Safe to
    // cache that long because nothing is ever overwritten in place:
    // uploads get a unique UUID filename (gallery/menu actions.ts), and a
    // swapped photo in public/images must get a new filename (see below).
    minimumCacheTTL: ONE_MONTH,
    formats: ["image/avif", "image/webp"],
    // Required since Next.js 16: the only quality the optimiser will serve.
    qualities: [75],
  },
  experimental: {
    serverActions: {
      // Admin photo uploads go through Server Actions (default cap is 1 MB).
      // Photos are downscaled in the browser first, so this is headroom for
      // the ones that can't be; Vercel itself rejects bodies over 4.5 MB.
      bodySizeLimit: "4mb",
    },
  },
  async headers() {
    return [
      {
        // The site's own photos. Filenames aren't fingerprinted, so when
        // swapping a photo give it a new filename or returning visitors keep
        // the old one until this expires.
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: `public, max-age=${ONE_MONTH}, s-maxage=${ONE_MONTH}`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
