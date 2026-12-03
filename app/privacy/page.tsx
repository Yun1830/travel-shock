import type { Metadata } from "next";
import { canonical, productionSeo } from "../site-seo";
import Link from "next/link";
import { operator } from "../brand";

export const metadata: Metadata = {
  title: "隱私政策",
  description: "Travel Shock 的工具輸入、分享網址、網站代管、聯盟連結與隱私聯絡方式。",
  alternates: canonical("/privacy"),
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 leading-relaxed sm:px-8 sm:py-10">
      <Link href="/" className="inline-flex min-h-11 items-center text-sky-300">旅遊工具首頁</Link>
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">隱私政策</h1>
        <p className="text-sm text-slate-300">更新日期 <time dateTime="2026-12-04">2026-12-04</time> · 適用於 {productionSeo ? "Travel Shock" : "Travel Shock 測試站"}</p>
      </header>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">工具輸入與分享</h2>
        <p className="text-slate-300">東京地鐵與海外支付比較在瀏覽器內運算。旅遊工具不要求建立帳戶，亦不要求輸入姓名、卡號或付款憑證。</p>
        <p className="text-slate-300">國旅結果網址包含目的地、日期、人數與調整後的費用，用來重新開啟同一份估算。網址可能出現在瀏覽器紀錄、代管服務的請求資料，以及你主動選擇的分享對象或應用程式中。</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">代管與分析</h2>
        <p className="text-slate-300">Cloudflare 提供網站代管與安全服務，可能處理 IP 位址、請求網址及其他連線資料。此版本未啟用 Travel Shock 的分析 Cookie、Google Analytics 或自建導購點擊紀錄。</p>
        <a href="https://www.cloudflare.com/privacypolicy/" className="text-sky-300 underline">Cloudflare 隱私政策</a>
      </section>
      {!productionSeo && <section className="space-y-2">
        <h2 className="text-xl font-bold">聯盟連結</h2>
        <p className="text-slate-300">工具頁會在 KKday 導購連結旁標示聯盟關係。前往 KKday 後，KKday 會依其政策處理資料，並可能以網址上的聯盟代碼和 Cookie 歸因流量或訂單。透過聯盟連結完成符合條件的交易時，Travel Shock 可能取得分潤。購買、付款與退改依 KKday 的商品及交易條款辦理。</p>
        <a href="https://www.kkday.com/static/zh-tw/about/privacy.html" className="text-sky-300 underline">KKday 隱私權保護政策</a>
      </section>}
      <section className="space-y-2">
        <h2 className="text-xl font-bold">營運者與隱私聯絡</h2>
        <p className="text-slate-300">Travel Shock 由 {operator.byline} 以 {operator.studio} 品牌營運。網站問題及隱私相關請求可寄到 <a className="break-all text-sky-300 underline" href={`mailto:${operator.email}`}>{operator.email}</a>。</p>
        <p className="text-slate-300">來信用於回覆提問及處理資料相關請求。你可透過同一信箱提出查詢、閱覽、更正、停止利用或刪除請求。請只提供處理所需的資訊。</p>
        <p className="text-slate-300">正式政策的資料保留期間與生效日將於正式上線前確認。</p>
      </section>
    </main>
  );
}
