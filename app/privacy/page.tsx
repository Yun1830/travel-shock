import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "隱私政策",
  description: "Travel Shock 測試站的工具輸入、分享網址、網站代管與聯盟連結資料說明。",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 leading-relaxed sm:px-8 sm:py-10">
      <Link href="/" className="inline-flex min-h-11 items-center text-sky-300">旅遊工具首頁</Link>
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">隱私政策</h1>
        <p className="text-sm text-slate-300">更新日期 <time dateTime="2026-12-03">2026-12-03</time> · 適用於 Travel Shock 測試站</p>
      </header>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">工具輸入與分享</h2>
        <p className="text-slate-300">東京地鐵與海外支付比較在瀏覽器內運算。測試站不要求建立帳戶，亦不要求輸入姓名、卡號或付款憑證。</p>
        <p className="text-slate-300">國旅結果網址包含目的地、日期、人數與調整後的費用，用來重新開啟同一份估算。網址可能出現在瀏覽器紀錄、代管服務的請求資料，以及你主動選擇的分享對象或應用程式中。</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">代管與分析</h2>
        <p className="text-slate-300">Cloudflare 代管測試站。提供網站與維護安全時，代管商可能處理 IP 位址、請求網址及其他連線資料。此版本未啟用 Travel Shock 的分析 Cookie、Google Analytics 或自建導購點擊紀錄。</p>
        <a href="https://www.cloudflare.com/privacypolicy/" className="text-sky-300 underline">Cloudflare 隱私政策</a>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">聯盟連結</h2>
        <p className="text-slate-300">前往 KKday 後，KKday 會依其政策處理資料，並可能以網址上的聯盟代碼和 Cookie 歸因流量或訂單。透過聯盟連結完成符合條件的交易時，Travel Shock 可能取得分潤。</p>
        <a href="https://www.kkday.com/static/zh-tw/about/privacy.html" className="text-sky-300 underline">KKday 隱私權保護政策</a>
      </section>
    </main>
  );
}
