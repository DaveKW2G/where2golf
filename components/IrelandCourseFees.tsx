import { irelandVerifiedFeeData, irelandVerifiedFeeSections, irelandVerifiedStandardTariff } from "@/lib/ireland-visitor-profiles";
import IrelandDetailMonth from "./IrelandDetailMonth";
import { irelandMonthPrice, irelandVisitorClosure } from "@/lib/ireland-course-calendar";
import { formatIrelandRateBand, matchingIrelandRates } from "@/lib/ireland-rate-filter";
import { irelandStoredFeeBand } from "@/lib/ireland-price-bands";
import { travelMonths, travelMonthLabel } from "@/lib/portugal-travel-month";
import content from "@/lib/ireland-course-fees.json";

type Entry = {band:string, amount:string, label?:string, date?:string, conditions?:string, source:string, short?:boolean, closed?:boolean, fallback?:boolean};
type Data = { slots: Entry[][]; examples: Entry[]; extras: Entry[]; held?: boolean };
const rates = content as Record<string, Data>;
const seasons = ["Main season", "Off-season"];
const band = (entry: Entry) => irelandStoredFeeBand(entry.amount, entry.band);
const displayBands = (entries: Entry[]) => [...new Set(entries.map(band))].join(" / ") || "Not confirmed";
const normalized = (date: string | undefined) => date?.trim().toLowerCase().replace(/\s+/g," ") ?? "";

const explicitWindow = (date: string) => /^\d{1,2} [a-z]+ \d{4} to \d{1,2} [a-z]+ \d{4}$/.test(date);

function twilightSeason(entry: Entry, slots: Entry[][]) {
  // A repeated exact range can establish the same named season. A standalone
  // date, undated deal or range used for both seasons cannot.
  const window = normalized(entry.date);
  if (!explicitWindow(window)) return -1;
  const [main,off] = [slots.slice(0,2).flat(), slots.slice(2,4).flat()].map(rows=>rows.some(row=>!row.closed && row.band!=="Closed" && normalized(row.date)===window));
  return main === off ? -1 : main ? 0 : 1;
}

const doonbegGuide = {
  "2027-04": { label:"April 2027 booking examples", dates:"14 and 17 April · checked 11 Dec 2026", weekday:"€€€€", weekend:"€€€€–€€€€€", twilight:"N/A" },
  "2027-07": { label:"July 2027 booking examples", dates:"14 and 17 July · checked 14 Dec 2026", weekday:"€€€€€", weekend:"€€€€€", twilight:"N/A" },
  "2027-09": { label:"September 2027 booking examples", dates:"8 and 11 September · checked 14 Dec 2026", weekday:"€€€€€", weekend:"€€€€€", twilight:"N/A" },
} as const;
const doonbegMain = { label:"Main season", dates:"Booking examples in April, July and September 2027; not a season tariff.", weekday:"€€€€–€€€€€", weekend:"€€€€–€€€€€", twilight:"N/A" };
export function hasIrelandCoursePricing(id:number) {
 const data: Data | undefined = irelandVerifiedFeeData(id)??rates[String(id)];
 return Boolean(data && !data.held && (data.slots.some(rows=>rows.length) || data.extras.length || data.examples.length));
}

export default function IrelandCourseFees({id, month = "", seasonNotes}:{id:number;month?:string;seasonNotes?: readonly string[]}){
 const data: Data | undefined = irelandVerifiedFeeData(id)??rates[String(id)];
 if(!data)return null;
 const selected = month ? irelandMonthPrice(id,month) : null;
 const closure = month ? irelandVisitorClosure(id,month) : null;
 const verifiedSeasons = irelandVerifiedFeeSections(id);
 const standard = irelandVerifiedStandardTariff(id);
 const any = data.slots.some(list=>list.length>0);
 const doonbegExamplesOnly = id===99 && !data.held && !data.slots.some(list=>list.some(entry=>entry.band!=="Closed" && !entry.closed)) && data.examples.length>0;
 const selectedDoonbegGuide = doonbegExamplesOnly ? doonbegGuide[month as keyof typeof doonbegGuide] : undefined;
 const shownDoonbegGuide = selectedDoonbegGuide ?? doonbegMain;
 const twilight = data.extras.filter(row=>row.label==="Twilight");
 const unassignedTwilight = verifiedSeasons ? [] : twilight.filter(row=>twilightSeason(row,data.slots)===-1);
 const selectedTwilight = selected && !closure?.full && !data.held
   ? [...new Set(matchingIrelandRates(id,"twilight",month).map(formatIrelandRateBand))].join(" / ")
   : "";
 const otherRates = data.extras.filter(row=>row.label!=="Twilight");
 return <section id="ireland-course-fees" className="mx-5 my-5 min-w-0 rounded-3xl bg-emerald-50 p-5 ring-1 ring-emerald-100 lg:col-span-2 lg:mx-8">
  <h2 className="text-xl font-bold text-emerald-950">Visitor green fees</h2>
  <div className="mt-3 max-w-xs"><IrelandDetailMonth id={id} months={travelMonths()} value={month}/></div>
  {selected && !selectedDoonbegGuide && !standard && <div className="mt-4 rounded-xl border border-emerald-100 bg-white p-3">
    <h3 className="font-bold text-emerald-950">{travelMonthLabel(month)} green fees</h3>
    <dl className="mt-2 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">{selected.prices.map(p=><div key={p.slot} className="min-w-0">
      <dt className="font-semibold capitalize">{p.slot}</dt>
      <dd>{p.band || (closure?.full?"Closed to visitors":p.closed?"Check closure dates":"Not confirmed")}</dd>
      {p.band && <dd className="text-xs text-slate-600">{p.basis==="dated"?"Dated booking examples":p.partial||p.closed?"Published for part of the month":"Published rate"}</dd>}
    </div>)}{selectedTwilight && <div><dt className="font-semibold">Twilight</dt><dd>{selectedTwilight}</dd><dd className="text-xs text-slate-600">Published rate</dd></div>}</dl>
    {(selected.limited || selected.dated) && <p className="mt-2 text-xs text-slate-600">Bands can vary within the month. See date details below and confirm your tee time with the club.</p>}
  </div>}
  {standard ? <section className="mt-4 rounded-xl border border-emerald-100 bg-white p-3">
    <h3 className="font-bold text-emerald-950">{standard.year} standard visitor rate</h3>
    <p className="mt-1 text-xs text-slate-600">{month ? `The club does not give a tariff for ${travelMonthLabel(month)}. Check the tee sheet for your date.` : "Published tariff; the club does not give season dates. Check the tee sheet for your date."}</p>
    <dl className="mt-2 divide-y divide-emerald-50">
      {(standard.weekday===standard.weekend ? [["Weekday and weekend",standard.weekday]] : [["Weekday",standard.weekday],["Weekend",standard.weekend]]).map(([label,band])=><div key={label} className="flex items-start justify-between gap-3 py-1.5 text-sm">
        <dt>{label}</dt><dd className="font-semibold text-emerald-950">{band}</dd>
      </div>)}
      <div className="flex items-start justify-between gap-3 py-1.5 text-sm"><dt>Twilight</dt><dd className="font-semibold text-emerald-950" title="No verified published twilight rate">N/A</dd></div>
    </dl>
  </section> : data.held ? <p className="mt-2 text-sm text-slate-700">Check the club directly for current visitor rates.</p> : doonbegExamplesOnly ? <div className="mt-3">
    <section className="rounded-xl border border-emerald-100 bg-white p-3">
      <h3 className="font-bold text-emerald-950">{shownDoonbegGuide.label}</h3>
      <p className="mt-1 text-xs text-slate-600">{shownDoonbegGuide.dates}{selectedDoonbegGuide ? ". These are dated examples, not a season tariff." : ""}</p>
      <dl className="mt-2 divide-y divide-emerald-50">
        {([["Weekday",shownDoonbegGuide.weekday],["Weekend",shownDoonbegGuide.weekend],["Twilight",shownDoonbegGuide.twilight]] as const).map(([label,guideBand])=><div key={label} className="flex items-start justify-between gap-3 py-1.5 text-sm">
          <dt className="text-slate-700">{label}</dt>
          <dd className="text-right font-semibold text-emerald-950" title={guideBand==="N/A" ? "No separately verified twilight rate" : undefined}>{guideBand}</dd>
        </div>)}
      </dl>
    </section>
    <p className="mt-2 text-sm"><strong className="text-emerald-950">Off-season:</strong> No 18-hole band verified.</p>
  </div> : <>
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      {seasons.map((name,i)=>{
        const verified = verifiedSeasons?.[i];
        if (verified) {
          return <section key={name} className="min-w-0 rounded-xl border border-emerald-100 bg-white p-3">
            <h3 className="font-bold text-emerald-950">{name}</h3>
            <p className="mt-1 text-xs text-slate-600">{verified.dateLabel}</p>
            {verified.coverageNote && <p className="mt-1 text-xs text-slate-600">{verified.coverageNote}</p>}
            <dl className="mt-2 divide-y divide-emerald-50">
              {verified.periods.map(row=><div key={row.label} className="flex items-start justify-between gap-3 py-1.5 text-sm">
                <dt className="text-slate-700">{row.label}</dt><dd className="text-right font-semibold text-emerald-950">
                  {row.weekday===row.weekend ? row.weekday ?? null : <><span className="block">Weekday {row.weekday??"N/A"}</span><span className="block">Weekend {row.weekend??"N/A"}</span></>}
                  {row.twilight&&<span className="block">Twilight {row.twilight}</span>}
                </dd>
              </div>)}
              {!verified.periods.some(p=>p.twilight) && <div className="flex items-start justify-between gap-3 py-1.5 text-sm"><dt className="text-slate-700">Twilight</dt><dd className="font-semibold text-emerald-950" title="No verified twilight rate for this season">N/A</dd></div>}
            </dl>
          </section>;
        }
        const rows: { label:string; entries:Entry[] }[] = [
          {label:"Weekday",entries:data.slots[i*2]},
          {label:"Weekend",entries:data.slots[i*2+1]},
        ];
        const confirmed = twilight.filter(e=>twilightSeason(e,data.slots)===i);
        rows.push({label:"Twilight",entries:confirmed});
        const tariffEntries = rows.flatMap(row=>row.entries);
        const firstWindow = normalized(tariffEntries[0]?.date);
        const commonWindow = explicitWindow(firstWindow) && tariffEntries.every(entry=>normalized(entry.date)===firstWindow && entry.band!=="Closed" && !entry.closed)
          ? tariffEntries[0].date : undefined;
        return <section key={name} className="min-w-0 rounded-xl border border-emerald-100 bg-white p-3">
          <h3 className="font-bold text-emerald-950">{name}</h3>
          {seasonNotes?.[i] && <p className="mt-1 text-xs text-slate-600">{seasonNotes[i]}</p>}
          {commonWindow ? <p className="mt-1 text-xs text-slate-600">{commonWindow}</p> : !seasonNotes?.[i] && (!tariffEntries.length || tariffEntries.every(entry=>!explicitWindow(normalized(entry.date)))) ? <p className="mt-1 text-xs text-slate-600">Tariff dates not confirmed</p> : null}
          <dl className="mt-2 divide-y divide-emerald-50">{rows.map(row=><div key={row.label} className="flex items-start justify-between gap-3 py-1.5 text-sm">
            <dt className="text-slate-700">{row.label}{!commonWindow && [...new Set(row.entries.flatMap(entry=>entry.date && explicitWindow(normalized(entry.date)) ? [entry.date] : []))].map(date=><span key={date} className="mt-0.5 block text-xs text-slate-600">{date}</span>)}</dt>
            <dd className="text-right font-semibold text-emerald-950" title={row.label==="Twilight" && !row.entries.length ? "No verified twilight rate for this season" : undefined}>{row.label==="Twilight" && !row.entries.length ? "N/A" : displayBands(row.entries)}{row.entries.some(entry=>entry.fallback) && <span className="block text-xs font-normal text-slate-600">{row.entries.every(entry=>entry.fallback) ? "2026 rates" : "Includes 2026 rates"}</span>}</dd>
          </div>)}</dl>
        </section>;
      })}
    </div>
    {unassignedTwilight.length>0 && <p className="mt-3 text-sm"><strong className="text-emerald-950">Twilight:</strong> {displayBands(unassignedTwilight)} <span className="text-slate-600">· Season not confirmed</span></p>}
    {otherRates.length>0 && <dl className="mt-3 space-y-1 text-sm">{[...new Set(otherRates.map(r=>r.label ?? "Other rate"))].map(label=><div key={label} className="flex flex-wrap gap-2"><dt className="font-bold text-emerald-950">{label}:</dt><dd>{displayBands(otherRates.filter(row=>(row.label??"Other rate")===label))}</dd></div>)}</dl>}
    {(!any && !data.examples.length && !data.extras.length) && <p className="mt-2 text-sm text-slate-700">Check the club directly for current visitor rates.</p>}
    {[...unassignedTwilight,...otherRates].some(e=>e.fallback) && <p className="mt-2 text-xs text-slate-700">Some additional rates use 2026 pricing.</p>}
    {any && <p className="mt-2 text-xs text-slate-700">Winter layouts can vary. Check with the club for the number of holes open on your date.</p>}
    {data.examples.length>0 && <div className="mt-3">
      <h3 className="text-sm font-bold text-emerald-950">Dated booking examples</h3>
      <p className="mt-1 text-xs text-slate-600">These bands apply to individual booking dates, not the season.</p>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">{data.examples.map((e,i)=><li className="flex flex-wrap justify-between gap-2 rounded-lg border border-emerald-100 bg-white px-3 py-2 text-sm" key={i}>
        <span>{e.date}{e.short ? " · Shorter round" : ""}</span><strong className="text-emerald-950">{band(e)}</strong>
      </li>)}</ul>
    </div>}
  </>}
 </section>;
}
