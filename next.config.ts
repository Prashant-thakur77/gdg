import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle in .next/standalone, used by the Dockerfile
  // for hosting on the college server (gdg.nith.ac.in). Vercel ignores it.
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.scdn.co",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "fyv51nxvng.ufs.sh",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/peakhacks",
        destination: "https://gdg.nith.ac.in/labyrinth/",
        permanent: false,
      },
      {
        source: "/peakhacks/:path*",
        destination: "https://gdg.nith.ac.in/labyrinth/:path*",
        permanent: false,
      },
      {
        source: "/peakhaks",
        destination: "https://gdg.nith.ac.in/labyrinth/",
        permanent: false,
      },
      {
        source: "/peakhaks/:path*",
        destination: "https://gdg.nith.ac.in/labyrinth/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;

