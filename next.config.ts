import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Disable turbopack to avoid cache corruption issues
  experimental: {
    turbo: undefined,
  },
  // Force rebuild v2
};

export default nextConfig;
