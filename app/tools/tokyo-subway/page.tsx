import type { Metadata } from "next";
import { canonical } from "../../site-seo";
import Link from "next/link";
import Calculator from "./calculator";
import { PASS_PRICES, VERIFIED_ON } from "./fares";

const officialTicket = "https://www.tokyometro.jp/en/ticket/travel/index.html";
const officialFareSearch = "https://www.tokyometro.jp/lang_en/transit/index.php";
const affiliateTicket = "https://www.kkday.com/zh-tw/product/5989-24-48-72-hr-tokyo-subway-ticket-japan?cid=23850";

export const metadata: Metadata = {
  title: "東京地鐵券回本計算器｜24、48、72 小時",
  description: "按實際搭乘時間與單程車資比較 Tokyo Subway Ticket 和單次購票。適用東京 Metro 與都營地下鐵。",
  alternates: canonical("/tools/tokyo-subway"),
};

export default function TokyoSubwayPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-8 sm:py-10">
      <Link href="/" className="inline-flex min-h-11 items-center text-sky-300">旅遊工具首頁</Link>
      <header className="space-y-3">
        <p className="text-sm font-semibold text-sky-300">交通票券 · 日本東京</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">東京地鐵券回本計算器</h1>
        <p className="max-w-2xl leading-relaxed text-slate-300">依你打算搭乘的時間與單程票價，比較逐次購票和一張 24、48 或 72 小時的 Tokyo Subway Ticket。</p>
      </header>
      <section aria-labelledby="official-prices" className="space-y-4 rounded-2xl border border-slate-700 p-4 sm:p-6">
        <h2 id="official-prices" className="text-xl font-bold">官方票價與適用路線</h2>
        <p className="text-sm text-slate-300">資料更新 <time dateTime={VERIFIED_ON}>{VERIFIED_ON}</time>。票價自 2026-03-14 生效，幣別為日圓。</p>
        <table className="w-full text-left">
          <thead><tr className="border-b border-slate-700 text-slate-300">
            <th scope="col" className="py-2">效期</th><th scope="col">成人</th><th scope="col">兒童</th>
          </tr></thead>
          <tbody>{PASS_PRICES.map(pass => (
            <tr key={pass.hours} className="border-b border-slate-800">
              <th scope="row" className="py-2 font-medium">{pass.hours} 小時</th>
              <td>¥{pass.adult.toLocaleString("ja-JP")}</td><td>¥{pass.child.toLocaleString("ja-JP")}</td>
            </tr>
          ))}</tbody>
        </table>
        <p className="text-slate-300">涵蓋東京 Metro 與都營地下鐵全線，從開始使用起連續計時。JR、私鐵、公車及直通列車超出兩家地下鐵範圍的路段都需另外付費。</p>
        <p className="text-slate-300">混合路線請拆開，只填適用地下鐵區間的車資。轉乘若能使用聯絡票，請用實際折扣後票價，避免重複計算。</p>
        <p className="text-slate-300">外國旅客在日本現場購票時，東京 Metro 要求出示可證明短期停留資格的護照正本。線上購買前請確認通路的兌換及啟用條件。</p>
        <div className="flex flex-wrap gap-x-5">
          <a href={officialTicket} className="inline-flex min-h-11 items-center text-sky-300 underline">Tokyo Metro 票券規則</a>
          <a href={officialFareSearch} className="inline-flex min-h-11 items-center text-sky-300 underline">官方車資與轉乘查詢</a>
          <a href="https://www.tokyometro.jp/tst/en/ticket-overseas-local.html" className="inline-flex min-h-11 items-center text-sky-300 underline">現場購票資格</a>
          <a href="https://www.tokyometro.jp/news/images_h/metroNews260130_g05.pdf" className="inline-flex min-h-11 items-center text-sky-300 underline">票價調整公告（PDF）</a>
        </div>
      </section>
      <Calculator />
      {process.env.NEXT_PUBLIC_TRAVEL_SHOCK_PREVIEW === "1" && <section aria-labelledby="purchase" className="space-y-3 rounded-2xl border border-slate-700 p-4 sm:p-6">
        <h2 id="purchase" className="text-xl font-bold">查看東京地鐵券</h2>
        <p className="text-slate-300">計算使用營運商公布的日圓票價。KKday 的結帳價格、兌換方式和使用期限以其商品頁為準。</p>
        <p className="text-sm text-slate-300">聯盟行銷揭露。透過下方連結完成符合條件的訂購，Travel Shock 可能獲得分潤。</p>
        <a href={affiliateTicket} target="_blank" rel="sponsored noopener noreferrer" className="inline-flex min-h-11 items-center rounded-lg bg-sky-300 px-4 font-semibold text-slate-950">
          在 KKday 查看東京地鐵券
        </a>
      </section>}
    </main>
  );
}
