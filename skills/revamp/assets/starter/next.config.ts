import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  images: { qualities: [75, 88] },
};

export default nextConfig;
