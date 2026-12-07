import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets other devices on the local network (e.g. a phone) load the dev server.
  // Dev-only; has no effect on production builds. Update if your LAN IP changes.
  allowedDevOrigins: ["192.168.1.12"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.iconicedge.org",
      },
    ],
  },
};

export default nextConfig;
