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
        <p className="text-sm text-slate-300">{productionSeo ? "本政策自 Travel Shock 正式新版上線日起生效。" : "測試站適用此說明。正式政策自 Travel Shock 正式新版上線日起生效。"}</p>
      </header>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">工具輸入與分享</h2>
        <p className="text-slate-300">東京地鐵與海外支付比較在瀏覽器內運算。旅遊工具不要求建立帳戶，亦不要求輸入姓名、卡號或付款憑證。</p>
        <p className="text-slate-300">國旅結果網址包含目的地、日期、人數與調整後的費用，用來重新開啟同一份估算。網址可能出現在瀏覽器紀錄、代管服務的請求資料，以及你主動選擇的分享對象或應用程式中。</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">代管與分析</h2>
        <p className="text-slate-300">Cloudflare 提供網站代管與安全服務，可能為傳送網站內容、維持服務及防止濫用，處理 IP 位址、請求網址及連線資料。代管相關資料依服務提供者的政策及安全需求處理，可能在台灣或服務提供者所在的其他地區處理。Travel Shock 目前未啟用分析 Cookie、Google Analytics 或自建導購點擊紀錄。</p>
        <a href="https://www.cloudflare.com/privacypolicy/" className="text-sky-300 underline">Cloudflare 隱私政策</a>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">聯盟連結</h2>
        <p className="text-slate-300">如工具頁提供 KKday 聯盟連結，連結旁會標示聯盟關係。前往 KKday 後，KKday 可能使用聯盟代碼及 Cookie 記錄來源或歸因訂單。經由連結完成符合條件的交易，Travel Shock 可能取得分潤。付款、退改及交易資料由 KKday 依其商品條款與隱私政策處理。</p>
        <a href="https://www.kkday.com/static/zh-tw/about/privacy.html" className="text-sky-300 underline">KKday 隱私權保護政策</a>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-bold">營運者與隱私聯絡</h2>
        <p className="text-slate-300">Travel Shock 由 {operator.byline} 以 {operator.studio} 品牌營運。網站問題及隱私相關請求可寄到 <a className="break-all text-sky-300 underline" href={`mailto:${operator.email}`}>{operator.email}</a>。</p>
        <p className="text-slate-300">營運者以電子郵件使用你的寄件地址、來信內容及你主動提供的附件，以回覆提問、處理客服與隱私請求。郵件由營運者與提供郵件代管所需的服務商處理，處理地區可能包括台灣及郵件服務商營運所在地。</p>
        <p className="text-slate-300">客服信件原則上於結案後保留 180 天，期滿刪除。若因法令義務或尚未解決的爭議需要保留，限於相關義務或爭議處理所必要的期間。</p>
        <p className="text-slate-300">你可透過上述信箱請求查詢、閱覽、取得複製本、補充、更正、停止蒐集、處理或利用，或刪除資料。使用旅遊工具無須寄信。若來信未提供處理請求所需的資訊，可能無法回覆或完成處理。請只提供必要資訊。</p>
      </section>
    </main>
  );
}
