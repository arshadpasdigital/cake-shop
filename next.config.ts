import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // Prefer AVIF where supported, with WebP as a broadly supported fallback.
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
