import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: "/portfolio",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/new-construction",
        destination: "/services#residential",
        permanent: true,
      },
      {
        source: "/brokerage",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
