import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Set to false later; useful early to avoid blocking on type noise
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
