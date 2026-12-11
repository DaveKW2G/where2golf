"use client";
import { useState } from "react";
import Link from "next/link";
import { cork2026Label, corkDayLabel, corkGuideHref, corkRateCard, corkSelectedBand, corkTariffs, corkTwilight } from "@/lib/cork-pilot";
import CorkPriceControls from "@/components/CorkPriceControls";

export default function CorkCourseFees({ id, guideBand, discount }: { id: number; guideBand?: string | null; discount?: string | null }) {
  const [day, setDay] = useState("");
  const [member, setMember] = useState(false);
  const tariff = corkTariffs[id];
  const card = corkRateCard(id, guideBand, discount);
  const twilight = corkTwilight(id);
  const selection = day ? corkSelectedBand(id, day, member, guideBand) : null;
  return <section className="rounded-2xl bg-emerald-50 p-4 sm:p-5" aria-labelledby="cork-green-fees">
    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
      <h2 id="cork-green-fees" className="text-xl font-bold text-emerald-950">Green fee bands</h2>
      <Link href={corkGuideHref} className="text-xs font-semibold text-emerald-800 underline">What do the price bands mean?</Link>
    </div>
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-emerald-900/10 bg-emerald-900/10">
      {card.cells.map(cell => <div key={cell.label} className="bg-white px-3 py-2 text-sm">
        <dt>{cell.label}</dt>
        <dd className="font-semibold text-emerald-900">{cell.band ?? "N/A"}{cell.isGuide && <sup aria-label="Guide band">†</sup>}</dd>
      </div>)}
    </dl>
    <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 rounded-xl border border-emerald-900/10 bg-white px-3 py-2 text-sm" aria-label="Twilight rate">
      <span><strong>Twilight</strong> <span className="text-xs text-slate-600">{twilight.href ? <a href={twilight.href} className="underline">{twilight.detail}</a> : twilight.detail}</span></span>
      {twilight.band && <strong className="text-emerald-900">{twilight.band}</strong>}
    </div>
    {card.archivedSummer ? <p className="mt-2 text-xs text-slate-500">2026 rates (summer guide).</p> : card.has2026 && <p className="mt-2 text-xs text-slate-500">{cork2026Label}</p>}
    {card.observedWinter && <p className="mt-2 text-xs text-slate-500">Winter booking rates checked in December 2026.</p>}
    {card.hasGuide && <p className="mt-2 text-xs text-slate-500">† Existing weekend guide band. Not a confirmed seasonal rate.</p>}
    {card.context && <p className="mt-2 text-xs text-slate-600">{card.context}</p>}
    <p className="mt-3 text-sm text-slate-800"><strong>Golf Ireland discount:</strong> {card.discount || "Not confirmed."}</p>
    <CorkPriceControls day={day} member={member} onDay={setDay} onMember={setMember} />
    {day && selection && <p role="status" className="rounded-lg bg-white p-3 text-sm text-slate-800">
      <strong>{corkDayLabel(day)}: {selection.band || selection.note}</strong>{selection.band && selection.note ? ` · ${selection.note}` : ""}</p>}
    {(tariff?.source || tariff?.booking) && <a href={tariff.source || tariff.booking} className="mt-3 inline-block text-xs font-semibold text-emerald-800 underline">Check the club’s rates</a>}
  </section>;
}
