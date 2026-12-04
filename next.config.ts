import type { NextConfig } from "next";
const production = process.env.TRAVEL_SHOCK_SEO === "production";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_TRAVEL_SHOCK_PREVIEW: production ? "0" : "1",
    NEXT_PUBLIC_KKDAY_TAINAN_LINK: production
      ? ""
      : process.env.NEXT_PUBLIC_KKDAY_TAINAN_LINK ??
        "https://www.kkday.com/zh-tw/product/21264?cid=23850&ud1=TripBudget&ud2=Domestic",
    NEXT_PUBLIC_KKDAY_JAPAN_ESIM_LINK: production
      ? ""
      : process.env.NEXT_PUBLIC_KKDAY_JAPAN_ESIM_LINK ??
        "https://www.kkday.com/zh-tw/product/574620?cid=23850&ud1=Exchange&ud2=JapanEsim",
  },
  ...(production ? { distDir: "out-production" } : {}),
};
export default nextConfig;
