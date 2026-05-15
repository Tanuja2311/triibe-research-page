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
  async redirects() {
    return [
      {
        source: "/",
        destination: "/reports",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
