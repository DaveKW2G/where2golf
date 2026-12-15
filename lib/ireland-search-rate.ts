import { formatIrelandRateBand, irelandRateBandMatch, matchingIrelandRates, type IrelandRateType } from "./ireland-rate-filter";
import { irelandRateTypes } from "./ireland-rate-types";
import { irelandVisitorClosure } from "./ireland-course-calendar";

export function irelandSearchRate(id:number, rateType:IrelandRateType, month:string, price?:string, currency?:string){
  if (month && irelandVisitorClosure(id,month)?.full) return null;
  let rates = matchingIrelandRates(id,rateType,month).filter(rate=>!rate.fallback);
  if (price) {
    const band = /^€{1,5}$/.test(price) ? price.length : 0;
    rates = rates.filter(rate=>irelandRateBandMatch(rate,band,currency==="GBP"?"£":"€"));
  }
  rates.sort((a,b)=>a.low-b.low||a.high-b.high);
  if (!rates.length) return null;
  const label = irelandRateTypes.find(([value])=>value===rateType)?.[1] ?? "Visitor";
  const bands = [...new Set(rates.map(formatIrelandRateBand))];
  const periods = [...new Set(rates.flatMap(rate=>rate.period ? [rate.period] : []))];
  const indicative=rates.some(rate=>rate.indicative);
  return {label:label+" green fee"+(indicative?" (indicative)":""), band:bands.join(" · "),
    period:periods.length===1 && rates.every(rate=>rate.period) ? periods[0] : bands.length>1 ? "Dates and conditions vary" : undefined};
}
