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
};

export default nextConfig;

