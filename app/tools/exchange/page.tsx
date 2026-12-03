"use client";
import { useState } from "react";
import Link from "next/link";
export default function ExchangePage(){
 const [currency,setCurrency]=useState("JPY");
 const [values,setValues]=useState(["50000","0.215","0.213","1.5","3","500"]);
 const labels=["海外消費金額","現金匯率（每外幣單位折合台幣）","刷卡結算匯率（每外幣單位折合台幣）","海外手續費（%）","回饋率（%）","回饋上限（台幣，留空表示無上限）"];
 const nums=values.map(Number);
 const [amount,cashRate,cardRate,fee,reward,cap]=nums;
 const valid=values.slice(0,5).every(v=>v.trim()!=="")&&nums.every(v=>Number.isFinite(v)&&v>=0)&&cashRate>0&&cardRate>0&&reward<=100;
 const cash=amount*cashRate, base=amount*cardRate;
 const cashback=Math.min(base*reward/100,values[5].trim()===""?Infinity:cap);
 const card=base*(1+fee/100)-cashback;
 const fmt=(n:number)=>new Intl.NumberFormat("zh-TW",{style:"currency",currency:"TWD",maximumFractionDigits:2}).format(n);
 return <main className="mx-auto max-w-2xl p-5 py-12 space-y-6"><Link href="/" className="text-sky-300">← 國旅憤怒計算機</Link><p className="text-sky-300 text-sm">TRAVEL SHOCK · 測試版</p><h1 className="text-3xl font-bold">海外刷卡與現金比較器</h1><p className="text-slate-300">輸入實際匯率與信用卡條件，比較同一筆海外消費的台幣成本。</p><section className="rounded-2xl border border-slate-700 bg-slate-900 p-5 space-y-4"><label className="block">幣別<select className="block w-full rounded bg-slate-800 p-3" value={currency} onChange={e=>{setCurrency(e.target.value);setValues(v=>[v[0],"","",...v.slice(3)]);}}>{["JPY","KRW","USD","EUR","HKD","THB","SGD","AUD","MYR","VND"].map(c=><option key={c}>{c}</option>)}</select></label>{labels.map((label,i)=><label key={label} className="block text-sm">{label}<input type="number" min="0" step="any" inputMode="decimal" className="mt-1 block w-full rounded bg-slate-800 p-3 text-white" value={values[i]} onChange={e=>setValues(v=>v.map((x,j)=>i===j?e.target.value:x))}/></label>)}</section>{valid?<section aria-live="polite" className="rounded-2xl border border-slate-700 p-5 space-y-3"><p>現金成本：{fmt(cash)}</p><p>刷卡手續費：{fmt(base*fee/100)}</p><p>預估回饋：{fmt(cashback)}</p><p>刷卡淨成本：{fmt(card)}</p><p className="text-xl font-bold text-emerald-300">{Math.abs(cash-card)<0.005?"兩者成本相同":(cash>card?"刷卡":"現金")+"較省 "+fmt(Math.abs(cash-card))}</p></section>:<p role="alert">請輸入有效的非負數值、正匯率及 0–100% 回饋率。</p>}<p className="text-sm text-slate-400">預設匯率僅為示例，非即時報價。回饋以未含手續費的刷卡本金計算；不含額外換匯費、動態貨幣轉換或活動資格限制。測試版不含導購連結。</p></main>
}