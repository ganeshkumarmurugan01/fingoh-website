import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async rewrites() {
    return [
      { source: '/demo', destination: '/demo/index.html' },
    ];
  },
};

export default nextConfig;
