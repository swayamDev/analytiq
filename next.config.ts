import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Reject uploads larger than 6 MB before they reach the route handler
  experimental: {
    serverActions: {
      bodySizeLimit: "6mb",
    },
  },
};

export default nextConfig;
