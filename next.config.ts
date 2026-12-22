import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ninguna página del showcase debe indexarse (también va como meta robots).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
