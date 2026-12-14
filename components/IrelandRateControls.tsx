"use client";
import { useRouter } from "next/navigation";
import { irelandRateTypes } from "@/lib/ireland-rate-types";

export function IrelandRateSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <label className="block text-sm font-semibold text-slate-800">
    Green-fee rate
    <select value={value} onChange={event => onChange(event.target.value)} className="mt-1 block min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-normal">
      <option value="">All rates (budget guide)</option>
      {irelandRateTypes.map(([key,label]) => <option key={key} value={key}>{label}</option>)}
    </select>
  </label>;
}

export default function IrelandResultRates({ query }: { query: string }) {
  const router = useRouter();
  const params = new URLSearchParams(query);
  function update(key: string, value: string) {
    const next = new URLSearchParams(query);
    if (value) next.set(key, value); else next.delete(key);
    router.push(`/results?${next}`, { scroll: false });
  }
  const rate = params.get("rateType") || "";
  const currency = params.get("rateCurrency") === "GBP" ? "GBP" : "EUR";
  const sign = currency === "GBP" ? "£" : "€";
  return <section className="mb-5 rounded-2xl bg-emerald-50 p-4">
    <div className="grid gap-3 sm:grid-cols-3">
      <IrelandRateSelect value={rate} onChange={value => update("rateType",value)} />
      {rate && <>
        <label className="text-sm font-semibold">Currency for price filter
          <select value={currency} onChange={e=>update("rateCurrency",e.target.value)} className="mt-1 block min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-normal">
            <option value="EUR">Euro (€)</option><option value="GBP">Sterling (£)</option>
          </select>
        </label>
        <label className="text-sm font-semibold">Price band
          <select value={params.get("price") || ""} onChange={e=>update("price",e.target.value)} className="mt-1 block min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-normal">
            <option value="">Any price (both currencies)</option>
            {[`${sign}50 or less`,`Over ${sign}50 to ${sign}100`,`Over ${sign}100 to ${sign}200`,`Over ${sign}200 to ${sign}300`,`Over ${sign}300`].map((label,i)=><option key={i} value={"€".repeat(i+1)}>{label}</option>)}
          </select>
        </label>
      </>}
    </div>
    <p className="mt-2 text-xs text-slate-700">With a rate selected, only courses with a matching published green fee appear. Tee-time availability can change.</p>
  </section>;
}
