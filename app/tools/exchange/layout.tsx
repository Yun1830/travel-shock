import type { Metadata } from "next";
import { canonical } from "../../site-seo";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "海外刷卡與現金比較器",
  description: "輸入海外消費、匯率、手續費和回饋上限，比較刷卡與現金的台幣成本。",
  alternates: canonical("/tools/exchange"),
};

export default function ExchangeLayout({ children }: { children: ReactNode }) {
  return children;
}
