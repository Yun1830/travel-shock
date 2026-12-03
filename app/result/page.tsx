"use client";

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Share2 } from 'lucide-react';
import { Suspense, useState } from 'react';
import { countWeekendNights, MAX_NIGHTS, MAX_TRAVELERS, parseTripDate, wholeNumber } from '../trip';

// --- 設定你的分潤 ID ---
const AFFILIATE_CONFIG = {
  KKDAY_MSCID: '23850' ,
};

// --- 出發地機票價格對照表 ---
const FLIGHT_PRICES: Record<string, Record<string, number>> = {
  japan: { taipei: 9000, taichung: 10500, tainan: 11000, kaohsiung: 10000 },
  korea: { taipei: 8500, taichung: 10000, tainan: 10500, kaohsiung: 9500 },
  thailand: { taipei: 9500, taichung: 11000, tainan: 11500, kaohsiung: 10500 },
  vietnam: { taipei: 8000, taichung: 9500, tainan: 10000, kaohsiung: 9000 },
  malaysia: { taipei: 7000, taichung: 8500, tainan: 9000, kaohsiung: 8000 }
};

// --- 資料庫 ---
const DATABASE = {
  kenting: {
    name: "屏東墾丁", pricePerNight: 8500, transport: 3000,
    abroadTarget: "日本沖繩", abroadPrice: 3500, region: 'japan',
    domesticSearch: "墾丁", abroadSearch: "Okinawa",
    roast: "同樣的錢，你要在墾丁大街吃盤子滷味，還是去沖繩吃和牛？"
  },
  jiaoxi: {
    name: "宜蘭礁溪", pricePerNight: 12000, transport: 1500,
    abroadTarget: "日本九州", abroadPrice: 4000, region: 'japan',
    domesticSearch: "宜蘭+溫泉", abroadSearch: "Kyushu",
    roast: "這溫泉房價比日本大分縣還貴，是洗完會長生不老嗎？"
  },
  sunmoonlake: {
    name: "日月潭", pricePerNight: 15000, transport: 2000,
    abroadTarget: "越南峴港", abroadPrice: 3000, region: 'vietnam',
    domesticSearch: "日月潭", abroadSearch: "Da+Nang",
    roast: "日月潭湖景第一排的錢,夠你在峴港五星級海景飯店住一週。"
  },
  alishan: {
    name: "阿里山", pricePerNight: 9500, transport: 2500,
    abroadTarget: "韓國釜山", abroadPrice: 2800, region: 'korea',
    domesticSearch: "阿里山", abroadSearch: "Busan",
    roast: "在山上吸冷空氣還要付一萬塊，不如去釜山吃海鮮塔。"
  },
  tainan: {
    name: "台南古都", pricePerNight: 6500, transport: 2700,
    abroadTarget: "泰國曼谷", abroadPrice: 2000, region: 'thailand',
    domesticSearch: "台南", abroadSearch: "Bangkok",
    roast: "台南排隊吃美食是體力活，去曼谷按摩吃泰菜才是真享受。"
  },
  penghu: {
    name: "澎湖花火節", pricePerNight: 8000, transport: 4000,
    abroadTarget: "日本宮古島", abroadPrice: 3000, region: 'japan',
    domesticSearch: "澎湖", abroadSearch: "Miyakojima",
    roast: "去澎湖三天兩夜的錢，去沖繩離島的海更藍，還不用跟人擠。"
  },
  hualien: {
    name: "花蓮太魯閣", pricePerNight: 9000, transport: 2000,
    abroadTarget: "泰國清邁", abroadPrice: 1500, region: 'thailand',
    domesticSearch: "花蓮", abroadSearch: "Chiang+Mai",
    roast: "花蓮連假塞車的時間，拿來飛清邁剛剛好，房價還只要五分之一。"
  },
  xinyi: {
    name: "台北信義區", pricePerNight: 14000, transport: 500,
    abroadTarget: "馬來西亞吉隆坡", abroadPrice: 2500, region: 'malaysia',
    domesticSearch: "台北+飯店", abroadSearch: "Kuala+Lumpur",
    roast: "在信義區住一晚 W Hotel 的錢，在吉隆坡可以住四晚還有找。"
  }
};


const DEPARTURES: Record<string, string> = {
  taipei: '台北', taichung: '台中', tainan: '台南', kaohsiung: '高雄',
};

const money = new Intl.NumberFormat('zh-TW', {
  style: 'currency', currency: 'TWD', maximumFractionDigits: 0,
});

function ResultContent() {
  const params = useSearchParams();
  const [shareStatus, setShareStatus] = useState('');
  const rawDest = params.get('dest') ?? '';
  const dest = Object.hasOwn(DATABASE, rawDest) ? rawDest as keyof typeof DATABASE : 'kenting';
  const rawDeparture = params.get('departure') ?? '';
  const departure = Object.hasOwn(DEPARTURES, rawDeparture) ? rawDeparture : 'taipei';
  // The old form sent the number of nights as "days".
  const nights = wholeNumber(params.get('nights') ?? params.get('days'), 3, 0, MAX_NIGHTS);
  const days = nights + 1;
  const adults = wholeNumber(params.get('adults'), 2, 1, MAX_TRAVELERS);
  const children = wholeNumber(params.get('children'), 0, 0, MAX_TRAVELERS);
  const travelers = adults + children;
  const date = parseTripDate(params.get('date'));
  const data = DATABASE[dest];
  const weekend = countWeekendNights(date, nights);
  const defaultRooms = Math.ceil(travelers / 2);

  const fields = [
    { key: 'domRooms', label: '國旅房間數', initial: defaultRooms, min: 1, max: travelers },
    { key: 'intlRooms', label: '出國房間數', initial: defaultRooms, min: 1, max: travelers },
    { key: 'domRoom', label: '國旅平日房價（每房每晚）', initial: data.pricePerNight },
    { key: 'intlRoom', label: '出國平日房價（每房每晚）', initial: data.abroadPrice },
    { key: 'domChild', label: '國旅兒童加床（每位兒童每晚）', initial: 0 },
    { key: 'intlChild', label: '出國兒童加床（每位兒童每晚）', initial: 0 },
    { key: 'domRide', label: '國旅往返交通（全團）', initial: data.transport * travelers },
    { key: 'intlRide', label: '出國往返機票（全團）', initial: Math.round(FLIGHT_PRICES[data.region][departure] * (adults + children * 0.8)) },
    { key: 'domLocal', label: '國旅當地交通（每人每日）', initial: 300 },
    { key: 'intlLocal', label: '出國當地交通（每人每日）', initial: 300 },
    { key: 'domMeal', label: '國旅餐飲（每人每日）', initial: 700 },
    { key: 'intlMeal', label: '出國餐飲（每人每日）', initial: 700 },
  ].map(field => ({
    ...field,
    value: wholeNumber(params.get(field.key), field.initial, field.min ?? 0, field.max ?? 10_000_000),
  }));
  const [domRooms, intlRooms, domRoom, intlRoom, domChild, intlChild, domRide, intlRide,
    domLocal, intlLocal, domMeal, intlMeal] = fields.map(field => field.value);
  const estimates = [
    {
      name: data.name, color: 'text-red-400',
      lodging: Math.round((domRoom * domRooms + domChild * children) * (nights + weekend * 0.5)),
      rooms: domRooms, ride: domRide, local: domLocal, meal: domMeal,
      keyword: data.domesticSearch,
    },
    {
      name: data.abroadTarget, color: 'text-blue-400',
      lodging: Math.round((intlRoom * intlRooms + intlChild * children) * (nights + weekend * 0.2)),
      rooms: intlRooms, ride: intlRide, local: intlLocal, meal: intlMeal,
      keyword: data.abroadSearch,
    },
  ].map(estimate => ({
    ...estimate,
    local: estimate.local * travelers * days,
    meal: estimate.meal * travelers * days,
    total: estimate.lodging + estimate.ride + (estimate.local + estimate.meal) * travelers * days,
  }));
  const [domestic, abroad] = estimates;
  const diff = abroad.total - domestic.total;
  const verdict = diff === 0 ? '兩種行程的預估費用相同'
    : `${diff < 0 ? '出國' : '國旅'}預估省 ${money.format(Math.abs(diff))}`;
  const itinerary = { dest, departure, nights, adults, children, date };
  const shareText = `【國旅警報】${date} 出發，${days} 天 ${nights} 晚、${travelers} 人。去${data.name}約 ${money.format(domestic.total)}，去${data.abroadTarget}約 ${money.format(abroad.total)}。${verdict}。`;

  async function handleShare() {
    setShareStatus('');
    const url = new URL(window.location.href);
    url.search = '';
    for (const [key, value] of Object.entries(itinerary)) url.searchParams.set(key, String(value));
    for (const field of fields) url.searchParams.set(field.key, String(field.value));
    if (navigator.share) {
      try {
        await navigator.share({ title: '國旅憤怒計算機', text: shareText, url: url.href });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(`${shareText}\n${url.href}`);
      setShareStatus('已複製估算與連結');
    } catch {
      setShareStatus('無法複製，請從網址列複製目前的連結。');
    }
  }

  return (
    <div className="w-full max-w-4xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">國旅與出國預算比較</h1>
        <p className="text-slate-300">{date} · {DEPARTURES[departure]}出發 · {days} 天 {nights} 晚 · {adults} 位成人、{children} 位兒童</p>
        <p className="text-sm text-slate-400">新台幣預算估算。這趟有 {weekend} 個週五至週日晚，這些晚上的國旅住宿加 50%，出國住宿加 20%。餐飲與當地交通的預設值兩邊相同。</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {estimates.map(estimate => (
          <section key={estimate.name} className="rounded-2xl border border-slate-700 bg-slate-900 p-4 sm:p-6">
            <h2 className={`mb-4 text-2xl font-bold ${estimate.color}`}>{estimate.name}</h2>
            <dl className="space-y-2 text-slate-300">
              {[
                [`住宿（${estimate.rooms} 房 × ${nights} 晚）`, estimate.lodging],
                ['往返交通', estimate.ride],
                ['當地交通', estimate.local],
                ['餐飲', estimate.meal],
                ['總計', estimate.total],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-wrap justify-between gap-x-3 last:border-t last:border-slate-700 last:pt-2 last:font-bold last:text-white">
                  <dt>{label}</dt><dd>{money.format(Number(value))}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <p className="text-xl font-bold text-yellow-300">{verdict}</p>
      <p className="text-sm italic text-slate-300">站長吐槽「{data.roast}」</p>
      <form key={params.toString()} action="/result" className="space-y-4 rounded-2xl border border-slate-700 p-4 sm:p-6">
        <h2 className="text-xl font-bold">調整費用（新台幣）</h2>
        <p className="text-sm text-slate-400">住宿請填平日單價。出國預設機票以兒童為成人票八折估算。若房價已含兒童住宿，加床費可填 0。</p>
        {Object.entries(itinerary).map(([key, value]) => <input key={key} type="hidden" name={key} value={value} />)}
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map(field => (
            <label key={field.key} className="min-w-0 text-sm text-slate-300">
              {field.label}
              <input name={field.key} type="number" inputMode="numeric" required step="1"
                min={field.min ?? 0} max={field.max ?? 10_000_000} defaultValue={field.value}
                className="mt-1 block min-h-11 w-full rounded-lg border border-slate-600 bg-slate-900 px-3 text-base text-white" />
            </label>
          ))}
        </div>
        <button className="min-h-11 rounded-lg bg-slate-700 px-4 font-bold">重新估算</button>
      </form>

      <div className="flex flex-wrap items-center gap-3">
        <button onClick={handleShare} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 font-bold text-black">
          <Share2 size={18} aria-hidden="true" /> 分享結果
        </button>
        <Link href="/tools/exchange" className="inline-flex min-h-11 items-center px-2 text-sky-300">比較海外刷卡與現金</Link>
        <p aria-live="polite" className="w-full text-sm text-slate-300">{shareStatus}</p>
        <p className="w-full text-sm text-slate-300">分享連結包含行程日期、人數與自訂費用。</p>
      </div>

      {process.env.NEXT_PUBLIC_TRAVEL_SHOCK_PREVIEW === "1" && <section className="space-y-3 rounded-2xl border border-slate-700 p-4 sm:p-6">
        <h2 className="text-xl font-bold">查看景點與行程</h2>
        <p className="text-sm text-slate-400">以下為 KKday 聯盟連結。透過連結完成符合條件的預訂，Travel Shock 可能獲得分潤。</p>
        <div className="flex flex-wrap gap-3">
          {estimates.map(estimate => (
            <a key={estimate.name}
              href={`https://www.kkday.com/zh-tw/product/productlist?${new URLSearchParams({ keyword: estimate.keyword.replaceAll('+', ' '), cid: AFFILIATE_CONFIG.KKDAY_MSCID })}`}
              target="_blank" rel="sponsored noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-lg border border-slate-600 px-4 text-sky-300">
              查 {estimate.name} 行程
            </a>
          ))}
        </div>
      </section>}
    </div>
  );
}

export default function ResultPage() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-slate-950 p-4 text-white sm:p-6">
      <div className="mb-4 w-full max-w-4xl">
        <Link href="/tools/trip-budget" className="inline-flex min-h-11 items-center gap-2 text-slate-300 hover:text-white">
          <ArrowLeft size={20} aria-hidden="true" /> 回國旅工具重新規劃
        </Link>
      </div>
      <Suspense fallback={<p>正在計算參考預算…</p>}>
        <ResultContent />
      </Suspense>
    </main>
  );
}
