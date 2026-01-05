import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@farmer/shared"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "aka-dolfood.moall.shop",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
