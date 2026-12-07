import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingIncludes: {
    "/projects/*": ["./content/projects/**/*"],
  },
};

export default nextConfig;
