"use client";

import { useState } from "react";
import Link from "next/link";
import AffiliateOffer, { verifiedPreviewOffer } from "../../affiliate-offer";

const japanEsim = verifiedPreviewOffer(process.env.NEXT_PUBLIC_KKDAY_JAPAN_ESIM_LINK, "574620");

const CURRENCIES = ["JPY", "KRW", "USD", "EUR", "HKD", "THB", "SGD", "AUD", "MYR", "VND"];
const FIELDS = [
  { key: "amount", label: "海外消費金額", initial: "50000" },
  { key: "cashRate", label: "現金匯率（每外幣單位折合台幣）", initial: "0.215" },
  { key: "cardRate", label: "刷卡結算匯率（每外幣單位折合台幣）", initial: "0.213" },
  { key: "fee", label: "海外手續費（%）", initial: "1.5" },
  { key: "reward", label: "回饋率（%）", initial: "3" },
  { key: "cap", label: "回饋上限（台幣，留空表示無上限）", initial: "500" },
];
const money = new Intl.NumberFormat("zh-TW", {
  style: "currency", currency: "TWD", maximumFractionDigits: 2,
});

export default function ExchangePage() {
  const [currency, setCurrency] = useState("JPY");
  const [values, setValues] = useState(() => FIELDS.map(field => field.initial));
  const numbers = values.map(Number);
  const [amount, cashRate, cardRate, fee, reward, cap] = numbers;
  const cash = amount * cashRate;
  const cardBase = amount * cardRate;
  const feeCost = cardBase * (fee / 100);
  const cashback = Math.min(cardBase * (reward / 100), values[5] === "" ? Infinity : cap);
  const card = cardBase + feeCost - cashback;
  const difference = Math.abs(cash - card);
  const valid = values.slice(0, 5).every(value => value !== "")
    && numbers.every(value => Number.isFinite(value) && value >= 0)
    && cashRate > 0 && cardRate > 0 && reward <= 100
    && [cash, card, feeCost, cashback, difference].every(Number.isFinite);

  return (
    <main className="mx-auto max-w-2xl space-y-5 px-4 py-6 sm:px-6 sm:py-10">
      <Link href="/" className="inline-flex min-h-11 items-center text-sky-300">旅遊工具首頁</Link>
      <h1 className="text-3xl font-bold">海外刷卡與現金比較器</h1>
      <p className="text-slate-300">輸入匯率與信用卡條件，比較同一筆海外消費的台幣成本。</p>
      <section aria-label="匯率與信用卡條件" className="space-y-4 rounded-2xl border border-slate-700 bg-slate-900 p-4 sm:p-5">
        <label className="block text-sm">
          幣別
          <select className="mt-1 block min-h-11 w-full rounded bg-slate-800 px-3 text-base" value={currency}
            onChange={event => {
              setCurrency(event.target.value);
              setValues(previous => [previous[0], "", "", ...previous.slice(3)]);
            }}>
            {CURRENCIES.map(code => <option key={code}>{code}</option>)}
          </select>
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          {FIELDS.map((field, index) => (
            <label key={field.key} className="min-w-0 text-sm">
              {field.label}
              <input type="number" min="0" max={field.key === "reward" ? 100 : undefined} step="any" inputMode="decimal"
                className="mt-1 block min-h-11 w-full rounded bg-slate-800 px-3 text-base text-white"
                value={values[index]}
                onChange={event => setValues(previous => previous.map((value, position) => position === index ? event.target.value : value))} />
            </label>
          ))}
        </div>
      </section>
      <section aria-live="polite" className="space-y-3 rounded-2xl border border-slate-700 p-4 sm:p-5">
        {valid ? (
          <>
            <dl className="space-y-2">
              {[
                { label: "現金成本", value: cash },
                { label: "刷卡手續費", value: feeCost },
                { label: "預估回饋", value: cashback },
                { label: "刷卡淨成本", value: card },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-wrap justify-between gap-x-3">
                  <dt>{label}</dt><dd className="min-w-0 break-all">{money.format(value)}</dd>
                </div>
              ))}
            </dl>
            <p className="break-words text-xl font-bold text-emerald-300">
              {difference < 0.005 ? "兩者成本相同" : `${cash > card ? "刷卡" : "現金"}較省 ${money.format(difference)}`}
            </p>
          </>
        ) : <p>請輸入有效的非負數值、正匯率及 0–100% 回饋率。</p>}
      </section>
      <p className="text-sm text-slate-400">預設匯率僅為示例，非即時報價。回饋以未含手續費的刷卡本金計算。請另外確認額外換匯費、動態貨幣轉換及活動資格。</p>
      {currency === "JPY" && japanEsim && <AffiliateOffer title="日本 eSIM" link={japanEsim}>
        出發前請確認手機支援 eSIM。方案與費用以商品頁為準，費用不會自動計入試算。
      </AffiliateOffer>}
    </main>
  );
}
