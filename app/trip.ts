export const MAX_NIGHTS = 30;
export const MAX_TRAVELERS = 20;

export function wholeNumber(raw: string | null, fallback: number, min: number, max: number) {
  if (raw === null || !/^\d+$/.test(raw)) return fallback;
  const value = Number(raw);
  return value >= min && value <= max ? value : fallback;
}

export function taipeiDate() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Taipei" }).format(new Date());
}

export function parseTripDate(raw: string | null) {
  if (raw && /^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    const date = new Date(raw);
    if (Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === raw) return raw;
  }
  return taipeiDate();
}

export function countWeekendNights(start: string, nights: number) {
  const date = new Date(start);
  let weekendNights = 0;
  for (let night = 0; night < nights; night++) {
    const weekday = date.getUTCDay();
    if (weekday === 5 || weekday === 6 || weekday === 0) weekendNights++;
    date.setUTCDate(date.getUTCDate() + 1);
  }
  return weekendNights;
}
