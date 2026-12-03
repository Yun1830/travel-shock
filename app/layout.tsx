import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: { default: "Travel Shock", template: "%s | Travel Shock" },
  description: "免費比較旅遊交通票券、行程預算與海外支付成本。",
  metadataBase: new URL("https://www.travel-shock.win"),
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
          <div className="container mx-auto px-4 text-center text-slate-500 text-sm space-y-2">
            <p>
              © 2026 Travel Shock
            </p>
            <p className="text-xs text-slate-400 max-w-2xl mx-auto">
              旅行預算與匯率為估算或手動輸入，實際費用請向業者確認。
            </p>
            <Link className="inline-flex min-h-11 items-center text-sky-300 underline" href="/privacy">隱私政策</Link>
          </div>
        </footer>

      </body>
      
    </html>
  );
}
