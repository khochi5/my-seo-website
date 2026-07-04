import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  // output: "standalone",  // REMOVE THIS LINE
  typescript: { ignoreBuildErrors: true },
  reactStrictMode: false,
};
export default nextConfig;
