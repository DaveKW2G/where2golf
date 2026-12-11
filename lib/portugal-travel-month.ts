import type { PortugalFee } from "./portugal-visitor-info";

export type TravelPrice = {
  bands: string[];
  basis: "tariff" | "direct" | "2026" | "partner" | "undated";
};
export type TravelPriceCalendar = Record<string, TravelPrice>;

const shortNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fullNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthTokens = new Map([...shortNames, ...fullNames, "Sept"].map((name, i) => [name.toLowerCase(), i === 24 ? 9 : i % 12 + 1]));
const standard = new Set(["standard_visitor", "high_season", "mid_season", "low_season", "premium_season", "off_season", "weekday", "weekend"]);

export function travelMonth(value: unknown): string {
  return typeof value === "string" && /^20\d{2}-(0[1-9]|1[0-2])$/.test(value) ? value : "";
}

export function travelMonthLabel(value: string) {
  return travelMonth(value) ? `${fullNames[Number(value.slice(5)) - 1]} ${value.slice(0, 4)}` : "";
}

export function travelMonths(start = new Date()): string[] {
  return Array.from({ length: 18 }, (_, i) =>
    new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + i, 1)).toISOString().slice(0, 7)
  );
}

export function travelBandLabel(price: TravelPrice) {
  return price.bands.length > 1 ? `${price.bands[0]}–${price.bands.at(-1)}` : price.bands[0];
}

export const travelPriceNote: Record<TravelPrice["basis"], string> = {
  tariff: "",
  direct: "Indicative",
  "2026": "Indicative 2026 pricing.",
  partner: "Indicative partner rate.",
  undated: "Club rate; tariff year not stated.",
};

type Endpoint = { month?: number; day?: number; year?: number };
function endpoint(raw: string): Endpoint | null {
  const match = raw.trim().match(/^(?:(\d{1,2})\s+)?([a-z]+)?(?:\s*(\d{1,2}))?(?:\s*(20\d{2}))?$/i);
  if (!match || (match[1] && match[3])) return null;
  const month = match[2] ? monthTokens.get(match[2].toLowerCase()) : undefined;
  const day = match[1] || match[3] ? Number(match[1] || match[3]) : undefined;
  if ((match[2] && !month) || (day != null && (day < 1 || day > 31)) || (!month && !day)) return null;
  return { month, day, year: match[4] ? Number(match[4]) : undefined };
}

const dayKey = (year: number, month: number, day: number) => year * 10000 + month * 100 + day;
const lastDay = (year: number, month: number) => new Date(Date.UTC(year, month, 0)).getUTCDate();
const dateKey = (value: string | null, fallback: number) =>
  value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? Number(value.replaceAll("-", "")) : fallback;

function seasonOverlaps(fee: PortugalFee, value: string) {
  const year = Number(value.slice(0, 4));
  const month = Number(value.slice(5));
  const from = Math.max(dayKey(year, month, 1), dateKey(fee.from, -Infinity));
  const to = Math.min(dayKey(year, month, lastDay(year, month)), dateKey(fee.to, Infinity));
  if (from > to) return false;
  if (!fee.months) {
    return fee.category === "standard_visitor" || fee.category === "weekday" || fee.category === "weekend";
  }

  return fee.months.split(/[,;]|\band\b/i).some(segment => {
    const parts = segment.trim().split(/\s*[-–—]\s*/);
    if (!parts.length || parts.length > 2) return false;
    const start = endpoint(parts[0]);
    const end = parts.length === 2 ? endpoint(parts[1]) : start;
    if (!start || !end) return false;
    const startMonth = start.month ?? end.month;
    const endMonth = end.month ?? start.month;
    if (!startMonth || !endMonth) return false;
    const wraps = endMonth < startMonth;
    return [year - 1, year].some(anchor => {
      const firstYear = start.year ?? (end.year != null ? end.year - Number(wraps) : anchor);
      const lastYear = end.year ?? firstYear + Number(wraps);
      const firstDay = start.day ?? 1;
      const finalDay = Math.min(end.day ?? 31, lastDay(lastYear, endMonth));
      const first = dayKey(firstYear, startMonth, firstDay);
      const last = dayKey(lastYear, endMonth, finalDay);
      return firstDay <= lastDay(firstYear, startMonth) && first <= last && first <= to && last >= from;
    });
  });
}

function collect(fees: PortugalFee[], basis: TravelPrice["basis"]): TravelPrice | undefined {
  const bands = [...new Set(fees.map(fee => fee.band!))].sort((a, b) => a.length - b.length);
  return bands.length ? { bands, basis } : undefined;
}

export function portugalTravelPrice(fees: readonly PortugalFee[], holes: number | null | undefined, value: string): TravelPrice | undefined {
  if (!travelMonth(value) || !holes) return;
  const eligible = fees.filter(f => standard.has(f.category) && /^€{1,5}$/.test(f.band || "") && f.holes === holes);
  const official = eligible.filter(f => f.kind === "official_tariff" || f.kind === "official_historical_tariff");
  const inSeason = (fee: PortugalFee) => seasonOverlaps(fee, value);
  const published = official.filter(f => Boolean(f.from || f.to) && inSeason(f));
  const preferred = (rows: PortugalFee[]) => {
    // When the club specifies seasonal windows, do not mix in a general headline rate.
    const windows = rows.filter(f => f.months);
    return windows.length ? windows : rows;
  };
  return collect(preferred(published), "tariff") ??
    collect(eligible.filter(f => f.kind === "direct_booking_sample" && f.from === f.to && f.from?.startsWith(value + "-")), "direct") ??
    collect(eligible.filter(f => f.kind === "legacy_official_booking_sample" && f.from === f.to && f.from?.startsWith(value + "-")), "direct") ??
    collect(preferred(official.filter(f => !f.from && !f.to && inSeason(f))), "undated") ??
    collect(eligible.filter(f => f.kind === "partner_reference" && f.months && inSeason(f)), "partner") ??
    (value.startsWith("2027-")
      ? collect(preferred(official.filter(f =>
        (f.from?.startsWith("2026-") || f.to?.startsWith("2026-")) &&
        seasonOverlaps(f, `2026-${value.slice(5)}`)
      )), "2026")
      : undefined);
}

export function portugalTravelCalendar(fees: readonly PortugalFee[], holes: number | null | undefined, months: string[]) {
  const calendar: TravelPriceCalendar = {};
  for (const month of months) {
    const price = portugalTravelPrice(fees, holes, month);
    if (price) calendar[month] = price;
  }
  return calendar;
}
