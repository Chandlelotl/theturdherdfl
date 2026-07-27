import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The design's hero/why-us photos are Unsplash-hosted. next/image proxies
    // and optimizes them, so they're still served from our own origin.
    // Swap for the client's own photography before launch.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
