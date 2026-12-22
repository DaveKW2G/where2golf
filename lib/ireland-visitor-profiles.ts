import { irelandBandSpan, irelandSymbolBand } from "./ireland-price-bands";
import { verifiedVisitorProfiles } from "./ireland-visitor-profiles.data";
import type { PortugalArtwork } from "./portugal-course-summary";

type Currency = "£" | "€";
type Day = "weekday" | "weekend" | "twilight";
type DayRate = number | readonly [low:number, high:number];
type Window = readonly [from:string, through:string]; // ISO dates, inclusive, verified by the club.
type RatePeriod = {
  label:string;
  windows:readonly Window[];
  yearUnstated?:true; // A club-published season without a year does not enter the travel calendar.
  weekday?:DayRate;
  weekend?:DayRate;
  twilight?:DayRate; // Standing published tariff only, not a one-off cheaper tee time.
};
type Season = {
  dateLabel:string;
  coverageNote?:string;
  periods:readonly RatePeriod[];
  displayStandard?:{year:number;rate:DayRate;seasonal?:true;label?:string;expires?:string}; // Sourced general tariff; shown only, with no day or season inference.
  displayPeriods?:readonly Omit<RatePeriod,"windows"|"yearUnstated">[]; // Card-only when a sourced band covers both round lengths or a prior-year tariff.
  golfIreland?:{eligibility:string} & ({rate:DayRate;byEnquiry?:never;percentage?:never}|{rate?:never;byEnquiry:true;percentage?:never}|{rate?:never;byEnquiry?:never;percentage:string});
};
type StandardTariff = {year:number;weekday:DayRate;weekend:DayRate};
type VerifiedTariff = {source:string} & (
  | {seasons:readonly [main:Season, off:Season];standard?:never}
  | {standard:StandardTariff;seasons?:never}
);
type NamedTee = readonly [tee:string,gender:"men"|"women",yards:number|null,rating:number|null,slope:number|null,par:number];
type Jurisdiction = "ireland" | "northern-ireland";
export type IrelandVisitorProfile = {
  county:string;
  jurisdiction:Jurisdiction;
  routing:string;
  holes:9|18;
  artwork:PortugalArtwork & {alt:string;position:string};
  ratingsSource:string;
  ratingsSourceLabel:string;
  defaultTee:string;
  par:number;
  tees:readonly NamedTee[];
  access:string;
  visitorHeading:string;
  visitorAccess:string;
  visitorTerms?:string;
  overview:string;
  address:string;
  directionsPlaceId?:string; // Exact course place when the resort hotel is elsewhere.
  bookingUrl?:string;
  bookingLabel?:string;
  closures?:readonly Window[]; // Sourced closed dates only; the two bounds are inclusive.
  pendingReopening?:{from:string;notice:string}; // The course is unavailable for booking until the club confirms a reopening date.
  facilities:readonly string[];
  facilityNotes:Record<string,string>;
  pubRates?:VerifiedTariff;
};

export function irelandVerifiedVisitorProfile(id:number, region?:string|null) {
  const profile: IrelandVisitorProfile | undefined = verifiedVisitorProfiles[id];
  const county = region?.trim().toLowerCase().replace(/^(county\s+|co\.?\s+)/,"");
  return profile && (region===undefined || profile.county===county) ? profile : null;
}

const days = ["weekday","weekend"] as const;
const displayDate = new Intl.DateTimeFormat("en-GB",{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"});
const rateBounds = (rate:DayRate) => typeof rate==="number" ? [rate,rate] as const : rate;
const money = (currency:Currency,rate:DayRate) => {
  const [low,high] = rateBounds(rate);
  return low===high ? `${currency}${low}` : `${currency}${low}–${currency}${high}`;
};
const rateBand = (currency:Currency,rate:DayRate) => irelandBandSpan(...rateBounds(rate),currency);
function currencyOf(profile:IrelandVisitorProfile): Currency {
  return profile.jurisdiction==="northern-ireland" ? "£" : "€";
}
const span = ([from,to]:Window) => [from,to].map(ymd=>displayDate.format(new Date(ymd+"T12:00:00Z"))).join(" to ");

export function irelandVerifiedFeeData(id:number) {
  const profile=irelandVerifiedVisitorProfile(id);
  if (!profile?.pubRates) return null;
  const {source,seasons,standard}=profile.pubRates;
  const currency=currencyOf(profile);
  if (standard) {
    // Official annual tariff, but the club did not say which months are covered.
    // Each ordinary day type can be searched without a month. Never supply calendar/winter rows.
    return {slots:[...days.map(day=>[{
      date:undefined,amount:money(currency,standard[day]),band:rateBand(currency,standard[day]),
      source,fallback:false,label:undefined,
    }]),[],[]],examples:[],extras:[],held:false};
  }
  const rows=(period:RatePeriod,day:Day)=> {
    const rate=period[day];
    if (rate===undefined) return [];
    const windows=period.yearUnstated && period.windows.length===0 ? [undefined] : period.windows;
    return windows.map(window=>({
      date:window?span(window):undefined, amount:money(currency,rate),band:rateBand(currency,rate),source,
      fallback:false,label:day==="twilight" ? "Twilight" : undefined,
    }));
  };
  return {
    slots:seasons.flatMap(season=>days.map(day=>season.periods.flatMap(period=>rows(period,day)))),
    examples:[],
    extras:seasons.flatMap(season=>season.periods.flatMap(period=>rows(period,"twilight"))),
    held:false,
  };
}

type CalendarDay = typeof days[number];
export type VerifiedIrelandCalendarRow = [CalendarDay,Currency,number,number,string,string,number,number,number,"p"|"c"];
export function irelandVerifiedCalendarRows(id:number) {
  const profile=irelandVerifiedVisitorProfile(id);
  if (!profile) return null;
  const currency=currencyOf(profile);
  const closedRows=profile.closures?.flatMap(([from,to])=>days.map(
    (day):VerifiedIrelandCalendarRow=>[day,currency,0,0,from,to,0,0,0,"c"]))??[];
  // An opted-in profile never silently borrows previous legacy prices/availability.
  const publishedRows=profile.pubRates?.seasons?.flatMap(season=>season.periods.flatMap(period=>period.windows.flatMap(([from,to])=>
    days.flatMap(day=>{
      if (period[day]===undefined) return [];
      const [low,high]=rateBounds(period[day]!);
      const entry:VerifiedIrelandCalendarRow=[day,currency,low,high,from,to,Number(from.slice(0,4)),0,0,"p"];
      return [entry];
    })
  )))??[];
  const pendingClosure=profile.pendingReopening;
  const openEndedClosure=pendingClosure ? days.map(
    (day):VerifiedIrelandCalendarRow=>[day,currency,0,0,pendingClosure.from,"",0,0,0,"c"]) : [];
  return [...publishedRows,...closedRows,...openEndedClosure];
}

export function irelandVerifiedFeeSections(id:number) {
  const profile=irelandVerifiedVisitorProfile(id);
  if (!profile?.pubRates?.seasons) return null;
  const currency=currencyOf(profile);
  return profile.pubRates.seasons.map(season=>({
    dateLabel:season.dateLabel,
    coverageNote:season.coverageNote,
    displayStandard:season.displayStandard ? {year:season.displayStandard.year,seasonal:season.displayStandard.seasonal,label:season.displayStandard.label,expires:season.displayStandard.expires,band:rateBand(currency,season.displayStandard.rate)} : undefined,
    golfIreland:season.golfIreland ? {
      band:season.golfIreland.percentage ?? (season.golfIreland.byEnquiry ? "By enquiry" : rateBand(currency,season.golfIreland.rate!)),
      eligibility:season.golfIreland.eligibility,
    } : undefined,
    periods:(season.displayPeriods??season.periods).map(period=>{
      const weekday=period.weekday===undefined?null:rateBand(currency,period.weekday);
      const weekend=period.weekend===undefined?null:rateBand(currency,period.weekend);
      const twilight=period.twilight===undefined?null:rateBand(currency,period.twilight);
      return {label:period.label, weekday,weekend,twilight};
    }),
  }));
}

export function irelandVerifiedStandardTariff(id:number) {
  const profile=irelandVerifiedVisitorProfile(id);
  const standard=profile?.pubRates?.standard;
  if (!profile || !standard) return null;
  const currency=currencyOf(profile);
  return {year:standard.year,weekday:rateBand(currency,standard.weekday),weekend:rateBand(currency,standard.weekend)};
}

export function irelandVerifiedCompactBand(profile:IrelandVisitorProfile) {
  const standard=profile.pubRates?.standard;
  const values=standard ? days.flatMap(day=>rateBounds(standard[day])) :
    profile.pubRates?.seasons.flatMap(season=>season.periods.flatMap(period=>
      days.flatMap(day=>period[day]===undefined?[]:rateBounds(period[day]!)))) ?? [];
  if (!values.length) return null;
  const currency=currencyOf(profile);
  const lower=irelandSymbolBand(Math.min(...values),currency), upper=irelandSymbolBand(Math.max(...values),currency);
  return lower===upper ? lower : `${lower}–${upper}`;
}
