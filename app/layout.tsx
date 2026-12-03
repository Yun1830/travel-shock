import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "國旅憤怒計算機 | Travel Shock Calculator",
  description: "比較國旅與出國的住宿、交通及餐飲預算，或計算海外刷卡和現金成本。",
  metadataBase: new URL('https://www.travel-shock.win'), // 這裡換成你真正的網址
  openGraph: {
    title: "國旅憤怒計算機 | 敢不敢算算看你虧了多少？",
    description: "輸入旅行天數與同行人數，比較國旅和出國的預估費用。",
    url: 'https://www.travel-shock.win',
    siteName: 'Travel Shock',
    locale: 'zh_TW',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "國旅憤怒計算機",
    description: "別再當盤子了，快來算算你的出國潛力。",
  },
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
              © 2026 國旅憤怒計算機 (Travel Shock). All rights reserved.
            </p>
            <p className="text-xs text-slate-400 max-w-2xl mx-auto">
              旅行預算與匯率為估算或手動輸入，實際費用請向業者確認。
              <br />
              結果網址含有行程日期、人數與自訂費用，分享連結會一併分享這些資料。前往 KKday 後，資料處理依其
              <a className="text-sky-300 underline" href="https://www.kkday.com/static/zh-tw/about/privacy.html">隱私權保護政策</a>。
            </p>
          </div>
        </footer>

      </body>
      
    </html>
  );
}
