import { irelandVerifiedFeeData, irelandVerifiedCalendarRows } from "./ireland-visitor-profiles";
import { irelandBandLimits, irelandBandSpan } from "./ireland-price-bands";
import fees from "./ireland-course-fees.json";
import calendar from "./ireland-course-calendar.json";

import { irelandApplicableWinterRollovers, irelandClosureDate, irelandVisitorClosure } from "./ireland-course-calendar";
import { irelandRateTypes } from "./ireland-rate-types";

export { irelandRateTypes };
export type IrelandRateType = typeof irelandRateTypes[number][0];
export type LocalCurrency = "€" | "£";
type Fee = {amount: string; label?: string; date?: string; fallback?: boolean; short?: boolean};
type FeeCard = {slots: Fee[][]; extras: Fee[]; held?: boolean};
type Row = ["weekday" | "weekend", LocalCurrency, number, number, string, string, number, number, number, "p" | "d" | "c"];
type Price = {currency: LocalCurrency; low: number; high: number; fallback: boolean; indicative?: boolean; period?: string};
const data = fees as Record<string, FeeCard>;
const months = calendar as unknown as Record<string, Row[]>;
export function IrelandRateTypeFrom(value: string | null): IrelandRateType | "" {
 return irelandRateTypes.find(([key]) => key === value)?.[0] ?? "";
}
export function localCurrencyFrom(value: string | null): LocalCurrency {
 return value === "GBP" ? "£" : "€";
}
export function strictCap(value: string | null) {
 return value && /^\d{1,4}(?:\.\d{1,2})?$/.test(value) && Number(value) > 0 ? Number(value) : null;
}
function numericFee(fee: Fee): Price | null {
 const amount = fee.amount.match(/^([€£])(\d[\d,]*(?:\.\d{1,2})?)(?:[–-]\s*\1?(\d[\d,]*(?:\.\d{1,2})?))?$/);
 if (!amount) return null;
 const low=Number(amount[2].replace(/,/g,""));
 const high=Number((amount[3] ?? amount[2]).replace(/,/g,""));
 return low>0 && high>=low ? {currency: amount[1] as LocalCurrency,low,high,fallback: !!fee.fallback,period:fee.date || undefined} : null;
}
function inMonth(row: Row, month: string) {
 const year = +month.slice(0,4), m = +month.slice(5);
 const [, , , , start, end, rateYear, fromMonth, toMonth] = row;
 return (!start || start.slice(0,7) <= month) && (!end || end.slice(0,7) >= month) &&
  (Boolean(start || end) || (rateYear > 0 && rateYear === year)) &&
  (fromMonth && toMonth ? (fromMonth <= toMonth ? m >= fromMonth && m <= toMonth : m >= fromMonth || m <= toMonth) : Boolean(start || end));
}
const monthNames: Record<string,string> = {Jan:"01",Feb:"02",Mar:"03",Apr:"04",May:"05",Jun:"06",Jul:"07",Aug:"08",Sep:"09",Sept:"09",Oct:"10",Nov:"11",Dec:"12"};
function periodBoundary(date: string) {
 const m = date.match(/^\d{1,2} (\w+) (\d{4})$/);
 return m && monthNames[m[1]] ? `${m[2]}-${monthNames[m[1]]}` : null;
}
function periodForMonth(fee: Fee, month: string) {
 const parts=fee.date?.split(" to ");
 if (parts?.length!==2) return false; // A publication date alone is not a validity window.
 const start=periodBoundary(parts[0]),end=periodBoundary(parts[1]);
 return !!start && !!end && start<=month && end>=month;
}
export function publishedIrelandRates(id: number, type: IrelandRateType, month = ""): Price[] {
 if (month && !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return [];
 const card: FeeCard | undefined = irelandVerifiedFeeData(id)??data[String(id)];
 if (!card || card.held) return [];
 const verifiedCalendarRows = irelandVerifiedCalendarRows(id);
 const calendarRows = verifiedCalendarRows??months[String(id)]??[];
 if ((month || verifiedCalendarRows?.some(row=>row[9]==="c")) && irelandVisitorClosure(id,month)?.full) return [];
 // Match only the appropriate low-season entries against explicitly applicable
 // published calendar rows. Date observations and closures are not tariffs.
 const slots = type === "weekday" ? [0,2] : type === "weekend" ? [1,3] : [2,3];
 const rows = calendarRows.filter(r => r[9] === "p" && r[2]>0 && (!month || inMonth(r,month)) &&
  (type==="weekday" || type==="weekend" ? r[0]===type : type==="winter"));
 const rollovers:Price[] = month ? irelandApplicableWinterRollovers(id,month)
   .filter(r=>type==="winter"?r.day!=="twilight":r.day===type)
   .map(r=>({currency:r.currency,low:r.low,high:r.high,fallback:false,indicative:true})) : [];
 if (type !== "winter" && type !== "twilight" && month)
  return [...rows.map(r=>({currency:r[1],low:r[2],high:r[3]||r[2],fallback:false,period:r[4] && r[5] ? irelandClosureDate(r[4])+" to "+irelandClosureDate(r[5]) : undefined})),...rollovers];
 const entries=type==="twilight" ? card.extras.filter(x=>x.label==="Twilight") : slots.flatMap(i=>card.slots[i]);
 const published = entries.flatMap(entry=>{
  if (entry.short) return [];
  const amount=numericFee(entry);
  if (!amount) return [];
  if (!month || periodForMonth(entry,month)) return [amount];
  if(type==="winter" && !entry.date &&
    rows.some(r=>r[1]===amount.currency&&r[2]===amount.low&&(r[3]||r[2])===amount.high&&(r[7]>r[8]&&r[8]>0))) return [amount];
  return [];
 });
 return [...published,...(type==="twilight"&&published.length?[]:rollovers)];
}
export function matchingIrelandRates(id:number,type:IrelandRateType,month="", cap:number|null=null, currency:LocalCurrency="€"){
 const rates=publishedIrelandRates(id,type,month);
 return rates.filter(r=>(!r.fallback || Boolean(month && r.period)) && (cap===null || (!r.fallback&&!r.indicative&&r.currency===currency&&r.high<=cap)));
}
export function formatIrelandRateBand(rate:Price){
 return irelandBandSpan(rate.low,rate.high,rate.currency);
}
const limits=irelandBandLimits;
export function irelandRateBandMatch(rate:Price, band:number, currency:LocalCurrency){
 return band>0&&band<limits.length&&!rate.fallback&&rate.currency===currency&&rate.low>limits[band-1]&&rate.high<=limits[band];
}
export function irelandRateBandLabel(band:number,currency:LocalCurrency){
 const low=limits[band-1], high=limits[band];
 return band===1?`${currency}50 or less`:band===5?`Over ${currency}300`:`Over ${currency}${low} to ${currency}${high}`;
}
