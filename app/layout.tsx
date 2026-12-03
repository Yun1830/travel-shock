import type { Metadata } from "next";
import Link from "next/link";
import { operator } from "./brand";
import { productionOrigin, productionSeo } from "./site-seo";
import "./globals.css";

export const metadata: Metadata = {
  robots: { index: productionSeo, follow: productionSeo },
  title: { default: "Travel Shock", template: "%s | Travel Shock" },
  description: "免費比較旅遊交通票券、行程預算與海外支付成本。",
  metadataBase: new URL(productionSeo ? productionOrigin : "https://travel-shock-preview.johnny24342466.workers.dev"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body className="bg-slate-950 text-white antialiased flex flex-col min-h-screen">
        
        {/* 主要內容區 (會自動撐開高度) */}
        <div className="flex-grow">
          {children}
        </div>

        {/* 頁尾區 (免責聲明 + 版權) */}
        <footer className="w-full bg-slate-900 border-t border-slate-800 py-8 mt-auto">
          <div className="mx-auto max-w-6xl space-y-3 px-4 text-sm text-slate-300 sm:px-8">
            <p>Travel Shock · {operator.studio} · {operator.byline} 營運</p>
            <p>旅行預算與匯率為估算或手動輸入，實際費用請向業者確認。</p>
            <nav aria-label="網站資訊" className="flex flex-wrap gap-x-5 text-sky-300">
              <Link className="inline-flex min-h-11 items-center underline" href="/#about">品牌介紹</Link>
              <a className="inline-flex min-h-11 items-center underline" href={operator.blog}>跨界旅人3Y的生活實驗室</a>
              <Link className="inline-flex min-h-11 items-center underline" href="/privacy">隱私政策</Link>
              <a className="inline-flex min-h-11 max-w-full items-center break-all underline" href={`mailto:${operator.email}`}>{operator.email}</a>
            </nav>
          </div>
        </footer>

      </body>
      
    </html>
  );
}
