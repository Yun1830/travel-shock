import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "國旅與出國預算比較結果",
  description: "比較同一趟行程的住宿、交通和餐飲費用。",
  alternates: { canonical: "/tools/trip-budget" },
};

export default function ResultLayout({ children }: { children: ReactNode }) {
  return children;
}
