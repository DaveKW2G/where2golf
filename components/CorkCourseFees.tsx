"use client";
import { useState } from "react";
import Link from "next/link";
import { corkBand, corkBandDisplay, corkDayLabel, corkGuideHref, corkTariffs } from "@/lib/cork-pilot";
import CorkPriceControls from "@/components/CorkPriceControls";

export default function CorkCourseFees({ id, guideBand }: { id: number; guideBand?: string | null }) {
  const [day, setDay] = useState("");
  const [member, setMember] = useState(false);
  const tariff = corkTariffs[id];
  const selection = day ? corkBandDisplay(id, day, member) : null;
  return <section className="rounded-2xl bg-emerald-50 p-4 sm:p-5" aria-labelledby="cork-green-fees">
    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
      <h2 id="cork-green-fees" className="text-xl font-bold text-emerald-950">Green fee bands</h2>
      <Link href={corkGuideHref} className="text-xs font-semibold text-emerald-800 underline">What do the price bands mean?</Link>
    </div>
    {tariff?.shortWinterRound ? <>
      <div className="rounded-xl border border-emerald-900/10 bg-white">
        <div className="grid grid-cols-[1fr_auto] items-center gap-2 px-3 py-2 text-sm"><span>Shortened winter round · {tariff.shortWinterRound.holes} holes</span><strong className="text-emerald-900">{corkBand(tariff.shortWinterRound.amount)}</strong></div>
      </div>
      <p className="mt-2 text-xs text-slate-500">Seen on the booking site in {tariff.shortWinterRound.monthLabel}. Full 18-hole rates aren’t verified.</p>
      <a href={tariff.source} className="mt-3 inline-block text-xs font-semibold text-emerald-800 underline">Check your date on the club’s booking site</a>
    </> : tariff?.publishedBands ? <>
      <div className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-emerald-900/10 bg-white">
        {tariff.publishedBands.rows.map(rate => <div key={rate.label} className="grid grid-cols-[1fr_auto] items-center gap-2 px-3 py-2 text-sm"><span>{rate.label}</span><strong className="text-emerald-900">{corkBand(rate.amount)}</strong></div>)}
      </div>
      <p className="mt-2 text-xs text-slate-500">{tariff.publishedBands.note}</p>
      <a href={tariff.source} className="mt-3 inline-block text-xs font-semibold text-emerald-800 underline">{tariff.publishedBands.sourceLabel || "Club tariff"}</a>
    </> : tariff?.observed ? <>
      <div className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-emerald-900/10 bg-white">
        <div className="grid grid-cols-[1fr_auto] items-center gap-2 px-3 py-2 text-sm"><span>Standard visitor · 18 holes</span><strong className="text-emerald-900">{corkBand(tariff.observed.standard)}</strong></div>
        <div className="grid grid-cols-[1fr_auto] items-center gap-2 px-3 py-2 text-sm"><span>Selected late tee times · 18 holes</span><strong className="text-emerald-900">{corkBand(tariff.observed.late)}</strong></div>
      </div>
      <p className="mt-2 text-xs text-slate-500">Indicative Deerpark bands. April uses the standard band as an estimate; Fota hasn’t confirmed its April rate. Late prices vary by date and availability.</p>
      <a href={tariff.source} className="mt-3 inline-block text-xs font-semibold text-emerald-800 underline">Check your date on Fota’s booking site</a>
    </> : tariff?.rates.length ? <>
      <div className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-emerald-900/10 bg-white">
        {tariff.rates.map(rate => <div key={rate.label} className="grid grid-cols-[1fr_auto] items-center gap-2 px-3 py-2 text-sm"><span>{rate.label}</span><strong className="text-emerald-900">{corkBand(rate.amount)}</strong></div>)}
      </div>
      {tariff.rates.every(rate => rate.tier === "2026") && <p className="mt-2 text-xs text-slate-500">Indicative 2026 pricing.</p>}
      {tariff.rates.every(rate => rate.tier === "undated") && <p className="mt-2 text-xs text-slate-500">Club tariff year not stated.</p>}
      {tariff.closed && <p className="mt-2 text-xs text-slate-600">Winter closure: {corkDayLabel(tariff.closed[0])} to {corkDayLabel(tariff.closed[1])}.</p>}
      <CorkPriceControls day={day} member={member} onDay={setDay} onMember={setMember} />
      {day && selection && <p role="status" className="rounded-lg bg-white p-3 text-sm text-slate-800">
        <strong>{corkDayLabel(day)}: {selection.band || selection.note}</strong>{selection.band && selection.note ? ` · ${selection.note}` : ""}</p>}
      <a href={tariff.source} className="mt-3 inline-block text-xs font-semibold text-emerald-800 underline">Club tariff</a>
    </> : <p className="text-sm text-slate-700">{guideBand ? `Guide band: ${guideBand}. ` : ""}Date-specific bands aren’t verified yet. Check the club’s booking link for the current rate.</p>}
  </section>;
}
