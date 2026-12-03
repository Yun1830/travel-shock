"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { MapPin, Calendar, Users, Calculator, Plane, ArrowRight } from 'lucide-react';
import { MAX_NIGHTS, MAX_TRAVELERS, taipeiDate } from '../../trip';

export default function Home() {
  const router = useRouter();

  // 1. 設定狀態 (State)
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [days, setDays] = useState(3);
  const [destination, setDestination] = useState('kenting');
  const [departure, setDeparture] = useState('taipei'); // 出發地
  const [date, setDate] = useState('');

  const handleSearch = () => {
    // 2. 把所有參數傳送出去
    const query = new URLSearchParams({
      dest: destination, nights: String(days), adults: String(adults),
      children: String(children), date: date || taipeiDate(), departure,
    });
    router.push(`/result?${query}`);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4">
      <Link href="/" className="mb-4 inline-flex min-h-11 items-center text-sky-300">旅遊工具首頁</Link>

      {/* 標題區塊 */}
      <div className="text-center mb-8 max-w-2xl">
        <div className="inline-flex items-center justify-center p-2 bg-red-500/10 text-red-400 rounded-full text-sm font-medium mb-4 border border-red-500/20">
          <span className="flex items-center gap-1">
            <span className="relative flex h-2 w-2 mr-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            國旅警報系統
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
          國旅 <span className="text-red-500">憤怒</span> 計算機
        </h1>
        <p className="text-slate-400 text-lg">
          輸入你的國旅計畫，看看同樣的預算能在國外當多大的大爺。
        </p>
      </div>

      {/* 輸入卡片區塊 */}
      <div className="w-full max-w-md bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-2xl shadow-red-900/10">

        {/* 出發地選擇 */}
        <div className="mb-6">
          <label htmlFor="departure" className="text-sm font-medium text-slate-400 mb-2 flex items-center gap-2">
            <Plane size={16} /> 你的出發地
          </label>
          <select
            id="departure"
            value={departure}
            onChange={(e) => setDeparture(e.target.value)}
            className="min-h-11 w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-base text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            <option value="taipei">台北 (桃園機場)</option>
            <option value="taichung">台中 (清泉崗機場)</option>
            <option value="tainan">台南 (小港機場)</option>
            <option value="kaohsiung">高雄 (小港機場)</option>
          </select>
        </div>

        {/* 地點選擇 */}
        <div className="mb-6">
          <label htmlFor="destination" className="text-sm font-medium text-slate-400 mb-2 flex items-center gap-2">
            <MapPin size={16} /> 台灣目的地
          </label>
          <select
            id="destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="min-h-11 w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-base text-white focus:ring-2 focus:ring-red-500 focus:outline-none"
          >
            <option value="jiaoxi">宜蘭礁溪 (溫泉季)</option>
            <option value="kenting">屏東墾丁 (大街盤子價)</option>
            <option value="sunmoonlake">日月潭 (湖景第一排)</option>
            <option value="alishan">阿里山 (櫻花季)</option>
            <option value="tainan">台南 (古都連假)</option>
            <option value="penghu">澎湖 (花火節)</option>
            <option value="hualien">花蓮太魯閣</option>
            <option value="xinyi">台北信義區</option>
          </select>
        </div>

        {/* 日期與天數 */}
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 mb-6">
          <div>
            <label htmlFor="date" className="text-sm font-medium text-slate-400 mb-2 flex items-center gap-2">
              <Calendar size={16} /> 出發日期（預設今天）
            </label>
            <div className="relative">
              <input
                type="date"
                id="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full h-12 bg-slate-950 border border-slate-800 rounded-lg px-3 text-base text-white focus:ring-2 focus:ring-red-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-slate-400 mb-2">住宿晚數</span>
            <div className="flex items-center h-12 w-full bg-slate-950 rounded-lg border border-slate-800 overflow-hidden">
              <button aria-label="減少住宿晚數" disabled={days === 0} onClick={() => setDays(days - 1)} className="h-full min-w-11 hover:bg-slate-800 disabled:opacity-40">−</button>
              <output className="flex-1 text-center font-bold">{days + 1} 天 {days} 晚</output>
              <button aria-label="增加住宿晚數" disabled={days === MAX_NIGHTS} onClick={() => setDays(days + 1)} className="h-full min-w-11 hover:bg-slate-800 disabled:opacity-40">+</button>
            </div>
          </div>
        </div>

        {/* 人數設定 */}
        <div className="mb-8 space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-slate-400 flex items-center gap-2"><Users size={16} /> 成人</label>
            <div className="flex items-center gap-3">
              <button aria-label="減少成人" disabled={adults === 1} onClick={() => setAdults(adults - 1)} className="size-11 rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-40">−</button>
              <span className="w-4 text-center font-bold">{adults}</span>
              <button aria-label="增加成人" disabled={adults === MAX_TRAVELERS} onClick={() => setAdults(adults + 1)} className="size-11 rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-40">+</button>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <label className="text-sm font-medium text-slate-400">兒童 (12歲以下)</label>
              <span className="text-xs text-slate-500">影響佔床與機票計算</span>
            </div>
            <div className="flex items-center gap-3">
              <button aria-label="減少兒童" disabled={children === 0} onClick={() => setChildren(children - 1)} className="size-11 rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-40">−</button>
              <span className="w-4 text-center font-bold">{children}</span>
              <button aria-label="增加兒童" disabled={children === MAX_TRAVELERS} onClick={() => setChildren(children + 1)} className="size-11 rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-40">+</button>
            </div>
          </div>

          {/* 🔥 這裡就是你遺失的警告！只有當 children > 0 時會出現 */}
          {children > 0 && (
            <div className="mt-2 p-3 bg-red-900/20 border border-red-500/30 rounded-lg text-xs text-red-200 flex gap-2 animate-pulse">
               兒童票價及加床費依業者而異，可在結果頁調整。
            </div>
          )}
        </div>

        {/* 執行按鈕 */}
        <button onClick={handleSearch} className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] shadow-lg">
          <Calculator size={20} /> 開始比價 (受到傷害) <ArrowRight size={20} />
        </button>

      </div>
      <Link href="/tools/exchange" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-700 px-4 text-sky-300 hover:bg-slate-900">
        海外刷卡與現金比較器 <ArrowRight size={16} aria-hidden="true" />
      </Link>
      <div className="mt-8 text-slate-600 text-sm flex items-center gap-2"><Plane size={14} /><span>Powered by Travel Shock Engine v1.0</span></div>
    </main>
  );
}
