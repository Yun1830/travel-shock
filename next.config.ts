import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  ...(process.env.TRAVEL_SHOCK_SEO === "production" ? { distDir: "out-production" } : {}),
};
export default nextConfig;
