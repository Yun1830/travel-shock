import type { Metadata } from "next";
import { canonical } from "../../site-seo";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "國旅憤怒計算機",
  description: "比較台灣與海外行程的住宿、交通及餐飲預算，依同行人數和實際花費調整。",
  alternates: canonical("/tools/trip-budget"),
};

export default function TripBudgetLayout({ children }: { children: ReactNode }) {
  return children;
}
