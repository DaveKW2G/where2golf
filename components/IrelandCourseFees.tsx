import { irelandStoredFeeBand } from "@/lib/ireland-price-bands";
import IrelandDetailMonth from "./IrelandDetailMonth";
import { irelandMonthPrice, irelandVisitorClosure } from "@/lib/ireland-course-calendar";
import { travelMonths, travelMonthLabel } from "@/lib/portugal-travel-month";
import content from "@/lib/ireland-course-fees.json";
type Entry = {band:string, amount:string, label?:string, date?:string, conditions?:string, source:string, short?:boolean, closed?:boolean, fallback?:boolean};
type Data = { slots: Entry[][]; examples: Entry[]; extras: Entry[]; held?: boolean };
const band = (entry: Entry) => irelandStoredFeeBand(entry.amount, entry.band);
const rates = content as Record<string, Data>;
const labels = ["High season weekday", "High season weekend", "Low season weekday", "Low season weekend"];
export function hasIrelandCoursePricing(id:number) {
 const data = rates[String(id)];
 return Boolean(data && !data.held && (data.slots.some(rows=>rows.length) || data.extras.length || data.examples.length));
}
export default function IrelandCourseFees({id, month = ""}:{id:number;month?:string}){
const data = rates[String(id)];
if(!data)return null;
const selected=month ? irelandMonthPrice(id,month) : null;
const closure=month ? irelandVisitorClosure(id,month) : null;
const any=data.slots.some(list=>list.length>0);
return <section id="ireland-course-fees" className="mx-5 my-5 min-w-0 rounded-3xl bg-emerald-50 p-5 ring-1 ring-emerald-100 lg:col-span-2 lg:mx-8">
  <h2 className="text-xl font-bold text-emerald-950">Visitor green fees</h2>
  <div className="mt-3 max-w-xs"><IrelandDetailMonth id={id} months={travelMonths()} value={month}/></div>
  {selected && <div className="mt-4 rounded-xl bg-white p-3 ring-1 ring-emerald-200">
    <h3 className="font-bold text-emerald-950">{travelMonthLabel(month)} green fees</h3>
    <dl className="mt-2 grid grid-cols-2 gap-3 text-sm">{selected.prices.map(p=><div key={p.slot} className="min-w-0">
      <dt className="font-semibold capitalize">{p.slot}</dt>
      <dd>{p.band || (closure?.full?"Closed to visitors":p.closed?"Check closure dates":"Not confirmed")}</dd>
      {p.band && <dd className="text-xs text-slate-600">{p.basis==="dated"?"Dated booking examples":p.partial||p.closed?"Published for part of the month":"Published rate"}</dd>}
    </div>)}</dl>
    {(selected.limited || selected.dated) && <p className="mt-2 text-xs text-slate-600">Prices can vary within the month. See date details below and confirm your tee time with the club.</p>}
  </div>}
  {data.held ? <p className="mt-2 text-sm text-slate-700">Check the club directly for current visitor rates.</p> : <>
  {any && <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
    {labels.map((label,i)=><div key={label} className="min-w-0 rounded-xl bg-white p-3 ring-1 ring-emerald-200">
      <dt className="text-sm text-slate-700">{label}</dt>
      <dd className="mt-1 text-sm font-bold text-emerald-950">{[...new Set(data.slots[i].map(band))].join(" / ") || "Check with club"}</dd>
    </div>)}
  </dl>}
  {(!any && !data.examples.length && !data.extras.length) && <p className="mt-2 text-sm text-slate-700">Check the club directly for current visitor rates.</p>}
  {any && data.slots.flat().some(e=>e.fallback) && <p className="mt-2 text-xs text-slate-700">Includes labelled 2026 rates.</p>}
  {data.extras.some(e=>e.label==="Twilight" || e.label==="Golf Ireland") && <p className="mt-2 text-sm text-slate-700">{[...new Set(data.extras.map(e=>e.label).filter(x=>x==="Twilight"||x==="Golf Ireland"))].join(" and ")} rates below where published.</p>}
  {any && <p className="mt-2 text-xs text-slate-700">Winter layouts can vary. Check with the club for the number of holes open on your date.</p>}
  {(any || !!data.examples.length || !!data.extras.length) && <details className="mt-3 border-t border-emerald-200 pt-3">
    <summary className="cursor-pointer font-semibold text-emerald-800">See dates and club prices</summary>
    {any && <ul className="mt-3 space-y-2 text-sm text-slate-800">{data.slots.flatMap((entries,i)=>entries.map((e,j)=><li key={i+"-"+j}><strong>{labels[i]}: {band(e)}</strong>{e.fallback ? " · 2026 rates" : ""}{e.date ? " · "+e.date : ""}{e.conditions ? " · "+e.conditions : ""} <a className="underline" href={e.source} target="_blank" rel="noreferrer">Check club rates ↗</a></li>))}</ul>}
    {!!data.examples.length && <><h3 className="mt-4 font-semibold text-emerald-950">Dated booking examples</h3><p className="text-xs text-slate-600">These bands are based on specific booking dates, not season rates. Check exact prices with the club.</p><ul className="mt-2 space-y-2 text-sm">{data.examples.map((e,j)=><li key={j}><strong>{e.date}: {band(e)}</strong> {e.short ? "· Shorter round" : ""} <a className="underline" href={e.source} target="_blank" rel="noreferrer">Check tee-time prices ↗</a></li>)}</ul></>}
    {!!data.extras.length && <ul className="mt-4 space-y-2 text-sm">{data.extras.map((e,j)=><li key={j}><strong>{e.label}: {band(e)}</strong>{e.fallback ? " · 2026 rates" : ""}{e.conditions ? " · "+e.conditions : ""} <a className="underline" href={e.source} target="_blank" rel="noreferrer">Check club rates ↗</a></li>)}</ul>}
  </details>}
  </>}
</section>}
