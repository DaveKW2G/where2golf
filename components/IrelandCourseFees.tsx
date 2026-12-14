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

// IDs with a separately checked first-party club tariff in addition to the cached
// legacy entry. An undated amount is guidance, never a year-specific fee.
const checkedUndatedMemberTariffs = new Set([111,137,140,143,167,174,202,226,240,257,267,280,289,339,340,353,371,382,389]);

const checkedLegacyDiscounts:Readonly<Record<number,readonly {band:string;eligibility:string}[]>> = {
  88:[{band:"€€€",eligibility:"Club-published Golf Ireland offer. Book with golf reservations; confirm eligible dates."}],
  89:[{band:"€€",eligibility:"Club-published Golf Ireland offer. Book with golf reservations; confirm eligible dates."}],
  102:[{band:"€ / €€",eligibility:"2026 rates. Lower bands October to March; higher bands April to September. Confirm the price for your date."}],
  106:[
    {band:"€€€",eligibility:"May to September, 2027."},
    {band:"€€",eligibility:"April and October, 2027. Monday to Friday except Tuesday; check eligible tee times."},
  ],
  108:[{band:"€€€",eligibility:"2026 rates. Check eligible dates and the current band with the club."}],
  119:[{band:"€€",eligibility:"2026 rates. Weekdays and weekends or bank holidays, subject to tee-time availability."}],
  133:[{band:"€ / €€",eligibility:"2026 rates; the club lists different bands by weekday and season. Confirm the price for your date."}],
  144:[
    {band:"€€",eligibility:"April to September, Monday to Saturday."},
    {band:"€",eligibility:"March, October and November to February, Monday to Saturday. The club does not state the tariff year."},
  ],
  162:[{band:"€€",eligibility:"Published 2027 tariff. Bring a current Irish or Northern Irish driving licence and proof of Golf Ireland membership; check dates and times."}],
  220:[{band:"€ / €€",eligibility:"Published from 1 September 2026: weekdays / weekends and bank holidays. Confirm availability for your date."}],
  278:[{band:"€",eligibility:"2026 rates. Confirm eligible dates and the current band with the club."}],
  285:[{band:"€",eligibility:"2026 rates. Confirm eligible dates and the current band with the club."}],
  290:[{band:"By enquiry",eligibility:"The club offers Golf Ireland member packages by enquiry; no current standalone visitor band verified."}],
  310:[{band:"€ / €€",eligibility:"2026 rates for January to May only; those periods have ended. Check the current band with the club."}],
  316:[{band:"£",eligibility:"2026 rates for eligible Golf Ireland or Golfing Union cardholders. Confirm the current band with the club."}],
  351:[{band:"£",eligibility:"Summer 2026 rates for eligible cardholders; no current winter member band verified."}],
  385:[{band:"€ / €€",eligibility:"March to October 2026 rates. The club has not confirmed the discount band for 2027."}],
  417:[{band:"€",eligibility:"2026 rates for eligible Golfing Union cardholders. Confirm the current band with the club."}],
};

function legacyGolfIrelandDiscount(id:number, data:Data|undefined) {
 if(checkedLegacyDiscounts[id])return checkedLegacyDiscounts[id];
 if(!data || data.held)return [];
 const today=new Date().toISOString().slice(0,10);
 const dates=new Map<string,Set<string>>();
 for(const entry of data.extras) {
   if(entry.label!=="Golf Ireland" || entry.short || entry.closed || !/^https:\/\//.test(entry.source) ||
      /visitors\.brsgolf\.com|clubnet\.golfgraffix\.com|chronogolf\.com/i.test(entry.source))continue;
   const displayedBand=band(entry);
   if(!/^[€£]+(?:–[€£]+)?$/.test(displayedBand))continue;
   const when=entry.date?.trim()??"";
   const finish=explicitWindow(normalized(when)) ? Date.parse(when.split(/ to /i)[1]) : NaN;
   const dateLabel=Number.isFinite(finish) && new Date(finish).toISOString().slice(0,10)>=today
     ? when+(entry.fallback?" · 2026 rates":"")
     : !when && !entry.fallback && checkedUndatedMemberTariffs.has(id)
       ? id===143 || id===240 ? "Published 2027 tariff; check applicable dates." :
         "Published club tariff; the club does not state the tariff year."
       : null;
   if(!dateLabel)continue;
   if(!dates.has(dateLabel))dates.set(dateLabel,new Set());
   dates.get(dateLabel)!.add(displayedBand);
 }
 return [...dates].map(([label,bands])=>({band:[...bands].sort((a,b)=>a.length-b.length).join(" / "),
   eligibility:label.endsWith(".") ? label+" Confirm eligibility with the club." : label+". Confirm eligibility with the club."}));
}

const feeCard = "mx-5 my-5 min-w-0 rounded-3xl bg-emerald-50 p-5 ring-1 ring-emerald-100 lg:col-span-2 lg:mx-8";

function GolfIrelandDiscount({rates}:{rates:readonly {band:string;eligibility:string}[]}) {
 return <section aria-label="Golf Ireland discount" className="mt-4 rounded-xl border border-emerald-100 bg-white p-3">
   <h3 className="text-sm font-bold text-emerald-950">Golf Ireland discount</h3>
   {rates.length ? rates.map(({band,eligibility})=><div key={eligibility} className="mt-1 flex items-start justify-between gap-3 text-sm">
     <p className="text-slate-600">{eligibility}</p><strong className="shrink-0 text-emerald-950">{band}</strong>
   </div>) : <p className="mt-1 text-sm text-slate-600"><strong>N/A</strong> · No verified discount on file.</p>}
 </section>;
}

export default function IrelandCourseFees({id, month = "", seasonNotes}:{id:number;month?:string;seasonNotes?: readonly string[]}){
 const data: Data | undefined = irelandVerifiedFeeData(id)??rates[String(id)];
 const verifiedSeasons = irelandVerifiedFeeSections(id);
 const golfIreland = verifiedSeasons ? verifiedSeasons.flatMap(season=>season.golfIreland ? [season.golfIreland] : []) : legacyGolfIrelandDiscount(id,data);
 if(!data)return <section id="ireland-course-fees" className={feeCard}>
   <h2 className="text-xl font-bold text-emerald-950">Visitor green fees</h2>
   <p className="mt-2 text-sm text-slate-700">Check the club directly for current visitor rates.</p>
   <GolfIrelandDiscount rates={golfIreland}/>
 </section>;
 const selected = month ? irelandMonthPrice(id,month) : null;
 const closure = month ? irelandVisitorClosure(id,month) : null;
 const standard = irelandVerifiedStandardTariff(id);
 const oldPortstewartFees = id === 121;
 const any = data.slots.some(list=>list.length>0);
 const doonbegExamplesOnly = id===99 && !data.held && !data.slots.some(list=>list.some(entry=>entry.band!=="Closed" && !entry.closed)) && data.examples.length>0;
 const selectedDoonbegGuide = doonbegExamplesOnly ? doonbegGuide[month as keyof typeof doonbegGuide] : undefined;
 const shownDoonbegGuide = selectedDoonbegGuide ?? doonbegMain;
 const twilight = data.extras.filter(row=>row.label==="Twilight");
 const unassignedTwilight = verifiedSeasons ? [] : twilight.filter(row=>twilightSeason(row,data.slots)===-1);
 const selectedTwilight = selected && !closure?.full && !data.held
   ? [...new Set(matchingIrelandRates(id,"twilight",month).map(formatIrelandRateBand))].join(" / ")
   : "";
 const otherRates = data.extras.filter(row=>row.label!=="Twilight" && row.label!=="Golf Ireland");
 return <section id="ireland-course-fees" className={feeCard}>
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
    <h3 className="font-bold text-emerald-950">{standard.year} {oldPortstewartFees && !month ? "green fees" : "standard visitor rate"}</h3>
    {(!oldPortstewartFees || month) && <p className="mt-1 text-xs text-slate-600">{month ? `The club does not give a tariff for ${travelMonthLabel(month)}. Check the tee sheet for your date.` : "Published tariff; the club does not give season dates. Check the tee sheet for your date."}</p>}
    <dl className="mt-2 divide-y divide-emerald-50">
      {(!oldPortstewartFees && standard.weekday===standard.weekend ? [["Weekday and weekend",standard.weekday]] : [["Weekday",standard.weekday],["Weekend",standard.weekend]]).map(([label,band])=><div key={label} className="flex items-start justify-between gap-3 py-1.5 text-sm">
        <dt className={oldPortstewartFees ? "font-semibold text-slate-900" : undefined}>{label}</dt><dd className="font-semibold text-emerald-950">{band}</dd>
      </div>)}
      <div className="flex items-start justify-between gap-3 py-1.5 text-sm"><dt className={oldPortstewartFees ? "font-semibold text-slate-900" : undefined}>Twilight</dt><dd className="font-semibold text-emerald-950" title="No verified published twilight rate">N/A</dd></div>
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
  <GolfIrelandDiscount rates={golfIreland}/>
 </section>;
}
