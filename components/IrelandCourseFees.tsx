import { irelandApplicableWinterRollovers } from "@/lib/ireland-course-calendar";
import { irelandVerifiedFeeData, irelandVerifiedFeeSections, irelandVerifiedStandardTariff } from "@/lib/ireland-visitor-profiles";
import { irelandStoredFeeBand } from "@/lib/ireland-price-bands";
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

const doonbegMain = { label:"Tee-sheet prices", dates:"April, July and September 2027 · selected dates", weekday:"€€€€–€€€€€", weekend:"€€€€–€€€€€" };
export function hasIrelandCoursePricing(id:number) {
 const data: Data | undefined = irelandVerifiedFeeData(id)??rates[String(id)];
 return Boolean(irelandVerifiedFeeSections(id)?.some(season=>season.displayStandard) ||
   (data && !data.held && (data.slots.some(rows=>rows.length) || data.extras.length || data.examples.length)));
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

const feeCard = "mx-5 my-5 min-w-0 rounded-3xl bg-emerald-50 p-5 text-slate-900 ring-1 ring-emerald-100 lg:col-span-2 lg:mx-8";

function storedPercentageDiscount(value:string|undefined) {
 // This field contains the course-specific discount, not general visitor notes.
 // Preserve "up to" and ranges; strip only the prose after the offer.
 return value?.trim().match(/^(?:(?:save\s+)?up to\s+|save\s+)?\d{1,2}(?:\.\d+)?\s*%(?:\s*[-–]\s*\d{1,2}(?:\.\d+)?\s*%)?(?:\s+off\b)?(?=$|[\s;.,])/i)?.[0] ?? "";
}

function GolfIrelandDiscount({rates,storedDiscount}:{rates:readonly {band:string;eligibility:string}[];storedDiscount?:string}) {
 const values = [...new Set(rates.map(({band})=>band))];
 return <section aria-label="Golf Ireland discount" className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 rounded-xl border border-emerald-100 bg-white p-3 text-sm text-emerald-950">
   <h3 className="font-bold">Golf Ireland discount</h3>
   <strong>{storedPercentageDiscount(storedDiscount) || values.join(" / ") || "N/A"}</strong>
 </section>;
}

const visitorDays = [
 {key:"weekday", label:"Weekday"},
 {key:"weekend", label:"Weekend"},
 {key:"twilight", label:"Twilight"},
] as const;
const rowClass = "grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-2 py-2 text-sm";
const seasonClass = "min-w-0 rounded-xl border border-emerald-100 bg-white p-3";
const bareLabel = /^(weekday and weekend(?: and twilight)?|weekday, weekend and twilight|weekday|weekend|twilight|standard visitor rate|published visitor rate|published visitor rates|published visitor band|published adult weekday and weekend)$/i;
const earlyBird = (label:string) => /^early[ -]bird\b/i.test(label);
const daySchedules:Record<string,string> = {
 "monday to thursday / friday to sunday":"Friday to Sunday is charged at the weekend rate.",
 "mon–thu / fri–sun":"Friday to Sunday is charged at the weekend rate.",
 "mon–thu and fri–sun":"Friday to Sunday is charged at the weekend rate.",
 "mon–thu and fri–sun / bank holidays":"Friday to Sunday and bank holidays are charged at the weekend rate.",
 "monday to friday and saturday":"The club publishes weekday rates for Monday to Friday and a weekend rate for Saturday. Check directly for Sunday.",
 "weekday (mon–fri) and weekend":"Weekday rates apply Monday to Friday.",
};
function moveDaySchedule(label:string) {
 const parts=label.split(" · ");
 const note=daySchedules[parts.at(-1)?.toLowerCase()??""];
 return {note,label:note?parts.slice(0,-1).join(" · "):label};
}
function verifiedQualifier(label:string) {
 return moveDaySchedule(label).label.split(" · ").filter(part=>!bareLabel.test(part)).join(" · ");
}
function seasonHasVisitorRows(season:NonNullable<ReturnType<typeof irelandVerifiedFeeSections>>[number]) {
 return season.periods.some(p=>!earlyBird(p.label)&&(p.weekday||p.weekend||p.twilight));
}
function moveCoverageNotes(note:string|undefined, emptyOffSeason:boolean) {
 const sentences=note?.match(/[^.!?]+(?:[.!?]+|$)/g)?.map(s=>s.trim()).filter(Boolean)??[];
 const moved=sentences.filter(s=>emptyOffSeason || /\bFriday\b.*\bweekend\b/i.test(s));
 return {notes:moved, card:sentences.filter(s=>!moved.includes(s)).join(" ")};
}
function MissingSeason({label}:{label?:string}) {
 return <p className="self-center text-xs text-slate-600">{label || "No separate season published"}</p>;
}
function VerifiedDayRows({season}:{season:NonNullable<ReturnType<typeof irelandVerifiedFeeSections>>[number]}) {
 return <dl data-visitor-rate-rows className="mt-2 divide-y divide-emerald-50">
   {visitorDays.map(({key,label})=>{
     const entries=season.periods.flatMap(period=>!earlyBird(period.label)&&period[key] ? [{band:period[key],qualifier:verifiedQualifier(period.label)}] : []);
     const unique=entries.filter((entry,i)=>entries.findIndex(other=>other.band===entry.band&&other.qualifier===entry.qualifier)===i);
     if(!unique.length) return <div key={key} className={rowClass}><dt className="text-slate-700">{label}</dt><dd className="text-right font-semibold text-emerald-950">N/A</dd></div>;
     return <div key={key} className={rowClass}><dt className="text-slate-700">{label}</dt>
       {unique.length<=1 ? <dd className="text-right font-semibold text-emerald-950">
         {unique[0].band}
         {unique[0]?.qualifier && <span className="block max-w-48 text-xs font-normal text-slate-600">{unique[0].qualifier}</span>}
       </dd> : <dd className="min-w-0 space-y-1 text-right">
         {unique.map(({band,qualifier})=><div key={band+":"+qualifier} className="min-w-0">
            <strong className="text-emerald-950">{band}</strong>
            {qualifier && <span className="block max-w-48 text-xs text-slate-600">{qualifier}</span>}
         </div>)}
       </dd>}
     </div>;
   })}
 </dl>;
}

export function irelandSupplementaryRateNotes(id:number) {
 const data:Data|undefined=irelandVerifiedFeeData(id)??rates[String(id)];
 if (!data || data.held) return {notes:[],examples:[]};
 const verified=irelandVerifiedFeeSections(id);
 const notes = new Set<string>();
 if(verified) {
   for(const [index,season] of verified.entries()) {
     const coverage=moveCoverageNotes(season.coverageNote,index===1&&!seasonHasVisitorRows(season));
     for(const note of coverage.notes) notes.add(note);
     for(const period of season.periods) {
       const {note}=moveDaySchedule(period.label);
       if(note && id!==147) notes.add(note);
       // Douglas already has the source-backed offer in its course Notes.
       if(earlyBird(period.label)&&id!==147) notes.add(period.label+": "+[period.weekday,period.weekend].filter(Boolean).join(" / ")+".");
     }
   }
 } else {
   const unassigned=data.extras.filter(row=>row.label==="Twilight"&&twilightSeason(row,data.slots)===-1&&!row.short);
   if(unassigned.length) notes.add("Twilight: "+displayBands(unassigned)+" · season not confirmed.");
   const other=data.extras.filter(row=>row.label!=="Twilight"&&row.label!=="Golf Ireland"&&!row.short);
   for(const label of new Set(other.map(row=>row.label??"Other rate"))) {
     notes.add(label+": "+displayBands(other.filter(row=>(row.label??"Other rate")===label))+".");
   }
   if([...unassigned,...other].some(row=>row.fallback)) notes.add("Some additional rates use 2026 pricing.");
 }
 // Do not discard the club-specific conditions just because the discount line is short.
 const memberRates = verified ? verified.flatMap(season=>season.golfIreland ? [season.golfIreland] : []) : legacyGolfIrelandDiscount(id,data);
 for (const {eligibility} of memberRates) {
   if (/driving licence/i.test(eligibility)) {
     const licence = /Irish or Northern Irish driving licence/i.test(eligibility) ? "an Irish or Northern Irish driving licence" : "an Irish driving licence";
     const membership = /iGolf Index/i.test(eligibility) ? "a current Golf Ireland/iGolf Index" : "proof of current Golf Ireland membership";
     notes.add("Golf Ireland rate: bring "+licence+" and "+membership+".");
   }
   if (/January to May only|rates for January to May only|March to October 2026|Summer 2026 rates/.test(eligibility)) {
     const period = eligibility.match(/January to May|March to October 2026|Summer 2026/i)?.[0];
     if (period) notes.add("Golf Ireland band: "+period+(period==="January to May" ? " 2026." : "."));
   }
 }
 const checkedExamples = verified?.some(season=>season.displayStandard) ? [] : data.examples;
 return {notes:[...notes],examples:checkedExamples.map(e=>({date:e.date,short:e.short,band:band(e)}))};
}

export default function IrelandCourseFees({id, month, seasonNotes, storedDiscount}:{id:number;month?:string;seasonNotes?: readonly string[];storedDiscount?:string}){
 const data: Data | undefined = irelandVerifiedFeeData(id)??rates[String(id)];
 const verifiedSeasons = irelandVerifiedFeeSections(id);
 const golfIreland = verifiedSeasons ? verifiedSeasons.flatMap(season=>season.golfIreland ? [season.golfIreland] : []) : legacyGolfIrelandDiscount(id,data);
 if(!data)return <section id="ireland-course-fees" className={feeCard}>
   <h2 className="text-xl font-bold text-emerald-950">Visitor green fees</h2>
   <p className="mt-2 text-sm text-slate-700">Check the club directly for current visitor rates.</p>
   <GolfIrelandDiscount rates={golfIreland} storedDiscount={storedDiscount}/>
 </section>;
 const standard = irelandVerifiedStandardTariff(id);
 const any = data.slots.some(list=>list.length>0);
 const hasDisplayRates = verifiedSeasons?.some(seasonHasVisitorRows);
 const doonbegExamplesOnly = id===99 && !data.held && !data.slots.some(list=>list.some(entry=>entry.band!=="Closed" && !entry.closed)) && data.examples.length>0;
 const twilight = data.extras.filter(row=>row.label==="Twilight");
 const usesDisplayStandard=verifiedSeasons?.some(season=>season.displayStandard);
 const carried = month ? irelandApplicableWinterRollovers(id,month) : [];
 const teeSheetPrices = usesDisplayStandard ? (rates[String(id)]?.examples??[]).filter(entry=>entry.date?.endsWith("2027")).sort((a,b)=>Date.parse(a.date!)-Date.parse(b.date!)) : [];
 return <section id="ireland-course-fees" className={feeCard}>
  <h2 className="text-xl font-bold text-emerald-950">Visitor green fees</h2>
  {carried.length>0 && !usesDisplayStandard && <p className="mt-1 text-xs text-slate-600">Indicative winter rate</p>}
  {standard ? <section className="mt-4 rounded-xl border border-emerald-100 bg-white p-3">
    <h3 className="font-bold text-emerald-950">Standard visitor rate</h3>
    <p className="mt-1 text-xs text-slate-600">{standard.year} rates</p>
    <dl data-visitor-rate-rows className="mt-2 divide-y divide-emerald-50">
      {(standard.weekday===standard.weekend ? [["Weekday and weekend",standard.weekday]] : [["Weekday",standard.weekday],["Weekend",standard.weekend]]).map(([label,band])=><div key={label} className="flex items-start justify-between gap-3 py-1.5 text-sm">
        <dt>{label}</dt><dd className="font-semibold text-emerald-950">{band}</dd>
      </div>)}
    </dl>
  </section> : data.held ? <p className="mt-2 text-sm text-slate-700">Check the club directly for current visitor rates.</p> : doonbegExamplesOnly ? <div className="mt-3">
    <section className="rounded-xl border border-emerald-100 bg-white p-3">
      <h3 className="font-bold text-emerald-950">{doonbegMain.label}</h3>
      <p className="mt-1 text-xs text-slate-600">{doonbegMain.dates}</p>
      <dl data-visitor-rate-rows className="mt-2 divide-y divide-emerald-50">
        {([["Weekday",doonbegMain.weekday],["Weekend",doonbegMain.weekend]] as const).map(([label,guideBand])=><div key={label} className="flex items-start justify-between gap-3 py-1.5 text-sm">
          <dt className="text-slate-700">{label}</dt>
          <dd className="text-right font-semibold text-emerald-950">{guideBand}</dd>
        </div>)}
      </dl>
    </section>
    <section className="mt-3 rounded-xl border border-emerald-100 bg-white p-3">
      <h3 className="font-bold text-emerald-950">Off-season</h3>
      {seasonNotes?.[1] && <p className="mt-1 text-xs text-slate-600">{seasonNotes[1]}</p>}
      <p className="mt-2 text-sm">No 18-hole band verified.</p>
    </section>
  </div> : <>
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      {seasons.map((name,i)=>{
        const verified = verifiedSeasons?.[i];
        if (verified) {
          const label=verified.dateLabel.trim();
          const hasRates=seasonHasVisitorRows(verified);
          const coverage=moveCoverageNotes(verified.coverageNote,i===1&&!hasRates);
          const carryThisSeason=i===1 && carried.length>0;
          if (verified.displayStandard?.expires && verified.displayStandard.expires < new Date().toISOString().slice(0,10) && !carryThisSeason) return null;
          if (verified.displayStandard) return <section key={name} className={seasonClass}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="font-bold text-emerald-950">{verified.displayStandard.seasonal ? name : "Standard visitor rate"}</h3>
              {!verified.displayStandard.seasonal && <strong className="text-sm text-emerald-950">{verified.displayStandard.band}</strong>}
            </div>
            <p className="mt-1 text-xs text-slate-600">{carryThisSeason ? "Indicative winter rate" : verified.displayStandard.label ?? `${verified.displayStandard.year} rates`}</p>
            {verified.displayStandard.seasonal && <dl data-visitor-rate-rows className="mt-2 divide-y divide-emerald-50">
              {["Weekday","Weekend"].map(label=><div key={label} className={rowClass}>
                <dt className="text-slate-800">{label}</dt><dd className="font-semibold text-emerald-950">{verified.displayStandard?.band}</dd>
              </div>)}
            </dl>}
            {!verified.displayStandard.seasonal && teeSheetPrices.length>0 && <div className="mt-3 border-t border-emerald-100 pt-2">
              <h4 className="text-sm font-bold text-emerald-950">Tee-sheet prices</h4>
              <dl className="mt-1 divide-y divide-emerald-50">{teeSheetPrices.map(entry=><div key={entry.date} className={rowClass}>
                <dt className="font-medium text-slate-800">{entry.date}{entry.short ? " · Shorter round" : ""}</dt><dd className="font-semibold text-emerald-950">{band(entry)}</dd>
              </div>)}</dl>
            </div>}
          </section>;
          if (!hasRates && usesDisplayStandard) return null;
          if(i===1 && !hasRates) return <MissingSeason key={name} label={label}/>;
          if(!hasRates && !coverage.card) return null;
          const allYear=i===0&&/^all year\b/i.test(label);
          return <section key={name} className={seasonClass}>
            <h3 className="font-bold text-emerald-950">{allYear?"All seasons":name}</h3>
            {(!allYear || label.includes("·")) && <p className="mt-1 text-xs text-slate-600">{allYear ? label.replace(/^All year\s*·\s*/i,"").replace(/^./, c=>c.toUpperCase()) : label}</p>}
            {coverage.card && <p className="mt-1 text-xs text-slate-600">{coverage.card}</p>}
            {hasRates && <VerifiedDayRows season={verified}/>}
            {id===147 && <a href="https://douglasgolf.ie/visitors/green-fees/" className="mt-2 inline-flex items-center text-sm font-semibold text-emerald-900 underline underline-offset-2">See club prices</a>}
          </section>;
        }
        const rows: { label:string; entries:Entry[] }[] = [
          {label:"Weekday",entries:data.slots[i*2]},
          {label:"Weekend",entries:data.slots[i*2+1]},
        ];
        const confirmed = twilight.filter(e=>twilightSeason(e,data.slots)===i);
        rows.push({label:"Twilight",entries:confirmed});
        const tariffEntries = rows.flatMap(row=>row.entries);
        if(!tariffEntries.length) return seasonNotes?.[i] ? <MissingSeason key={name} label={seasonNotes[i]}/> : null;
        const allHistorical = tariffEntries.length > 0 && tariffEntries.every(entry=>entry.fallback);
        const firstWindow = normalized(tariffEntries[0]?.date);
        const commonWindow = explicitWindow(firstWindow) && tariffEntries.every(entry=>normalized(entry.date)===firstWindow && entry.band!=="Closed" && !entry.closed)
          ? tariffEntries[0].date : undefined;
        return <section key={name} className="min-w-0 rounded-xl border border-emerald-100 bg-white p-3">
          <h3 className="font-bold text-emerald-950">{name}</h3>
          {seasonNotes?.[i] && <p className="mt-1 text-xs text-slate-600">{seasonNotes[i]}</p>}
          {commonWindow ? <p className="mt-1 text-xs text-slate-600">{commonWindow}</p> : !seasonNotes?.[i] && (!tariffEntries.length || tariffEntries.every(entry=>!explicitWindow(normalized(entry.date)))) ? <p className="mt-1 text-xs text-slate-600">Tariff dates not confirmed</p> : null}
          {allHistorical && <p className="mt-1 text-xs text-slate-600">2026 rates</p>}
          <dl data-visitor-rate-rows className="mt-2 divide-y divide-emerald-50">{rows.filter(row=>row.entries.length).map(row=><div key={row.label} className="flex items-start justify-between gap-3 py-1.5 text-sm">
            <dt className="text-slate-700">{row.label}{!commonWindow && [...new Set(row.entries.flatMap(entry=>entry.date && explicitWindow(normalized(entry.date)) ? [entry.date] : []))].map(date=><span key={date} className="mt-0.5 block text-xs text-slate-600">{date}</span>)}</dt>
            <dd className="text-right font-semibold text-emerald-950">{displayBands(row.entries)}{!allHistorical && row.entries.some(entry=>entry.fallback) && <span className="block text-xs font-normal text-slate-600">{row.entries.every(entry=>entry.fallback) ? "2026 rates" : "Includes 2026 rates"}</span>}</dd>
          </div>)}</dl>
        </section>;
      })}
    </div>
    {(!any && !hasDisplayRates && !usesDisplayStandard && !data.examples.length && !data.extras.length) && <p className="mt-2 text-sm text-slate-700">Check the club directly for current visitor rates.</p>}
    {any && id!==103 && !verifiedSeasons?.[0]?.dateLabel.match(/^All year.*18 holes/i) && <p className="mt-2 text-xs text-slate-700">Winter layouts can vary. Check with the club for the number of holes open on your date.</p>}
  </>}
  <GolfIrelandDiscount rates={golfIreland} storedDiscount={storedDiscount}/>
 </section>;
}
