import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.triibe.org",
      },
    ],
  },
};

export default nextConfig;
