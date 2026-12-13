"use client";

import { travelMonthLabel } from "@/lib/portugal-travel-month";

export default function PortugalTravelMonth({ months, value, onChange, compact = false }: {
  months: string[];
  value: string;
  onChange: (month: string) => void;
  compact?: boolean;
}) {
  const options = value && !months.includes(value) ? [value, ...months] : months;
  return <label className="block text-sm font-semibold text-slate-800">
    {compact ? <span className="sr-only">Travel month</span> : "When are you going?"}
    <select className={compact
      ? "block min-h-11 w-full rounded-xl border border-emerald-900/15 bg-white px-2 text-base font-semibold text-emerald-950 focus:outline-emerald-700"
      : "mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal text-slate-900 focus:outline-emerald-700"} value={value} onChange={(event) => onChange(event.target.value)}>
      <option value="">{compact ? "Any month" : "Not sure yet"}</option>
      {options.map(month => <option key={month} value={month}>{travelMonthLabel(month)}</option>)}
    </select>
  </label>;
}
