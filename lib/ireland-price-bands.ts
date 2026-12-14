export type IrelandBandCurrency = "€" | "£";
export const irelandBandLimits = [0, 50, 100, 200, 300, Infinity] as const;

export function irelandSymbolBand(value: number, currency: IrelandBandCurrency) {
  return currency.repeat(irelandBandLimits.findIndex(limit => value <= limit));
}

export function irelandBandSpan(low: number, high: number, currency: IrelandBandCurrency) {
  const first = irelandSymbolBand(low, currency), last = irelandSymbolBand(high, currency);
  return first === last ? first : first + "–" + last;
}

export function irelandStoredFeeBand(amount: string, fallback: string) {
  const parsed = amount.match(/^([€£])(\d[\d,]*(?:\.\d{1,2})?)(?:[–-]\s*\1?(\d[\d,]*(?:\.\d{1,2})?))?$/);
  if (!parsed) return fallback;
  const low = Number(parsed[2].replace(/,/g, "")), high = Number((parsed[3] ?? parsed[2]).replace(/,/g, ""));
  return low > 0 && high >= low && Number.isFinite(high) ? irelandBandSpan(low, high, parsed[1] as IrelandBandCurrency) : fallback;
}
