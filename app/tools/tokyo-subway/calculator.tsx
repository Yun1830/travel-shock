"use client";

import { useState } from "react";
import { compareFares, type Passenger } from "./fares";

type Route = "metro" | "toei" | "transfer" | "other";
type RideInput = { id: number; route: Route; day: string; time: string; fare: string };

const options: { value: Route; label: string }[] = [
  { value: "metro", label: "東京 Metro" },
  { value: "toei", label: "都營地下鐵" },
  { value: "transfer", label: "Metro ↔ 都營（轉乘）" },
  { value: "other", label: "JR／私鐵／公車／其他區間" },
];
const fares = [
  { day: "1", time: "09:00", adult: "180", child: "90" },
  { day: "1", time: "13:00", adult: "210", child: "110" },
  { day: "2", time: "10:00", adult: "180", child: "90" },
];
const yen = (value: number) => `¥${value.toLocaleString("ja-JP")}`;
const field = "mt-1 block min-h-11 w-full min-w-0 rounded-lg border border-slate-600 bg-slate-950 px-2 text-base text-white";

function example(passenger: Passenger): RideInput[] {
  return fares.map((ride, id) => ({ id, route: "metro", day: ride.day, time: ride.time, fare: ride[passenger] }));
}

export default function Calculator() {
  const [passenger, setPassenger] = useState<Passenger>("adult");
  const [rides, setRides] = useState<RideInput[]>(() => example("adult"));
  const [nextId, setNextId] = useState(fares.length);
  const excluded = rides.filter(ride => ride.route === "other").length;
  const eligible = rides.filter(ride => ride.route !== "other");
  const valid = eligible.every(ride => /^\d+$/.test(ride.fare) && Number(ride.fare) <= 10000
    && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(ride.time));
  const result = valid && eligible.length ? compareFares(eligible.map(ride => {
    const [hour, minute] = ride.time.split(":").map(Number);
    return { minute: (Number(ride.day) - 1) * 1440 + hour * 60 + minute, fare: Number(ride.fare) };
  }), passenger) : null;
  const cheapest = result ? Math.min(result.singleTotal, ...result.passes.map(pass => pass.total)) : 0;
  const bestPasses = result?.passes.filter(pass => pass.total === cheapest).map(pass => `${pass.hours} 小時券`) ?? [];

  function updateRide(id: number, changes: Partial<RideInput>) {
    setRides(current => current.map(ride => ride.id === id ? { ...ride, ...changes } : ride));
  }

  return (
    <section aria-labelledby="planner" className="space-y-5 rounded-2xl border border-slate-700 bg-slate-900 p-4 sm:p-6">
      <h2 id="planner" className="text-2xl font-bold">輸入地鐵行程</h2>
      <p className="text-slate-300">每次付費乘車填一筆，以日本當地進站時間計算。預設三筆是示例，可直接改成你的行程。</p>
      <label className="block max-w-xs">
        旅客票種（每人）
        <select value={passenger} className={field} onChange={event => {
          setPassenger(event.target.value as Passenger);
          setRides(current => current.map(ride => ({ ...ride, fare: "" })));
        }}>
          <option value="adult">成人</option><option value="child">兒童</option>
        </select>
      </label>
      <p className="text-sm text-slate-300">單程票價請填該票種的實際日圓車資。Metro 與都營合買的轉乘券請填折扣後總價。切換票種會清空單程票價。</p>
      <div className="space-y-3">
        {rides.map((ride, index) => (
          <fieldset key={ride.id} className="min-w-0 rounded-xl border border-slate-700 px-3 pb-3">
            <legend className="px-2 font-semibold">第 {index + 1} 筆</legend>
            <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-[2fr_1fr_1fr_1fr]">
              <label className="col-span-2 min-w-0 text-sm sm:col-span-1">路線
                <select className={field} value={ride.route} onChange={event => updateRide(ride.id, { route: event.target.value as Route })}>
                  {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              </label>
              {ride.route !== "other" && <>
                <label className="min-w-0 text-sm">行程日
                  <select className={field} value={ride.day} onChange={event => updateRide(ride.id, { day: event.target.value })}>
                    {Array.from({ length: 14 }, (_, day) => <option key={day + 1} value={day + 1}>第 {day + 1} 天</option>)}
                  </select>
                </label>
                <label className="min-w-0 text-sm">進站時間
                  <input className={field} type="time" value={ride.time} onChange={event => updateRide(ride.id, { time: event.target.value })} />
                </label>
                <label className="col-span-2 min-w-0 text-sm sm:col-span-1">單程票價（日圓）
                  <input className={field} type="number" inputMode="numeric" min="0" max="10000" step="1"
                    value={ride.fare} onChange={event => updateRide(ride.id, { fare: event.target.value })} />
                </label>
              </>}
            </div>
            {ride.route === "other" && <p className="mt-2 text-sm text-slate-300">此區間需另外付費，已從所有方案排除。</p>}
            <button type="button" aria-label={`移除第 ${index + 1} 筆`} className="mt-1 min-h-11 text-sm text-sky-300 underline"
              onClick={() => setRides(current => current.filter(item => item.id !== ride.id))}>移除</button>
          </fieldset>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="button" disabled={rides.length >= 60} className="min-h-11 rounded-lg bg-sky-300 px-4 font-semibold text-slate-950 disabled:opacity-50"
          onClick={() => {
            const last = rides.at(-1);
            setRides(current => [...current, { id: nextId, route: "metro", day: last?.day ?? "1", time: last?.time ?? "09:00", fare: "" }]);
            setNextId(nextId + 1);
          }}>新增乘車</button>
        <button type="button" className="min-h-11 rounded-lg border border-slate-600 px-4 text-sky-200"
          onClick={() => { setRides(example(passenger)); setNextId(fares.length); }}>載入示例</button>
      </div>
      <section aria-labelledby="comparison" className="space-y-3 border-t border-slate-700 pt-5">
        <h2 id="comparison" className="text-2xl font-bold">費用比較</h2>
        {excluded > 0 && <p className="text-sm text-slate-300">已排除 {excluded} 筆不適用交通，請另計其費用。</p>}
        <p className="text-sm text-slate-300">假設在第一筆適用乘車進站時啟用一張券。從啟用到到期前的乘車計入票券，到期當下或之後按單次票價加回。</p>
        <p aria-live="polite" className="font-semibold text-sky-200">
          {result ? `最低費用 ${yen(cheapest)}（${[...(cheapest === result.singleTotal ? ["單次購票"] : []), ...bestPasses].join("、")}）`
            : valid ? "請新增至少一筆適用乘車。" : "請填寫有效的進站時間及 0 至 10,000 日圓的整數票價。"}
        </p>
        {result && <ul className="grid gap-3 sm:grid-cols-2">
          <li className="space-y-1 rounded-xl border border-slate-700 p-4">
            <h3 className="font-semibold">單次購票</h3>
            <p className="text-2xl font-bold">{yen(result.singleTotal)}</p>
            <p className="text-sm text-slate-300">{eligible.length} 筆適用乘車</p>
          </li>
          {result.passes.map(pass => (
            <li key={pass.hours} className="space-y-1 rounded-xl border border-slate-700 p-4">
              <h3 className="font-semibold">{pass.hours} 小時券</h3>
              <p className="text-2xl font-bold">{yen(pass.total)}</p>
              <p className="text-sm text-slate-300">票券 {yen(pass.price)} + 到期後車資 {yen(pass.outsideFare)}</p>
              <p className="text-sm text-slate-300">涵蓋 {pass.covered} 筆 · {pass.savings === 0 ? "與單買同價" : pass.savings > 0 ? `比單買省 ${yen(pass.savings)}` : `比單買多 ${yen(-pass.savings)}`}</p>
            </li>
          ))}
        </ul>}
      </section>
    </section>
  );
}
