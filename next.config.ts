import type { NextConfig } from "next";
const production = process.env.TRAVEL_SHOCK_SEO === "production";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_TRAVEL_SHOCK_PREVIEW: production ? "0" : "1" },
  ...(production ? { distDir: "out-production" } : {}),
};
export default nextConfig;
