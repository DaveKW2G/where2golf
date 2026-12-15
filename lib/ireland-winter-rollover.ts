import { irelandVerifiedVisitorProfile } from "./ireland-visitor-profiles";
import calendar from "./ireland-course-calendar.json";
import fees from "./ireland-course-fees.json";

export type WinterDay = "weekday" | "weekend" | "twilight";
type Currency = "€" | "£";
type Rates = number | readonly [number, number];
type Fee = {amount:string;date?:string;short?:boolean;closed?:boolean;source?:string};
type CalendarRow = ["weekday" | "weekend",Currency,number,number,string,string,number,number,number,"p"|"d"|"c"];
type WinterRate = {day:WinterDay;currency:Currency;low:number;high:number;from:string;through:string};
const legacyCalendar = calendar as unknown as Record<string,CalendarRow[]>;
const legacyFees = fees as Record<string,{slots:Fee[][];held?:boolean}>;
const weekdays = ["weekday","weekend"] as const;
const months = ["january","february","march","april","may","june","july","august","september","october","november","december"];
const normalizedMonths = months.map(m=>m.slice(0,3));
const monthPattern = months.map(m=>m.slice(0,3)+"(?:"+m.slice(3)+")?").join("|");
const winterWindowPattern = new RegExp(`^(?:(\\d{1,2})\\s+)?(${monthPattern})\\s*(?:to|–|—|-)\\s*(?:(\\d{1,2})\\s+)?(${monthPattern})\\b`,"i");
const reviewedWinterEnd: Readonly<Record<number,string>> = {193:"2027-03-31",194:"2027-03-31"};
const iso = (year:number,month:number,day:number) =>
  new Date(Date.UTC(year,month-1,day)).toISOString().slice(0,10);
const lastDay = (year:number,month:number) => new Date(Date.UTC(year,month,0)).getUTCDate();
const validDay = (year:number, month:number, day:number) => day>0 && day<=lastDay(year,month);
const inMonth = (from:string,through:string,month:string) => from.slice(0,7)<=month && month<=through.slice(0,7);
const bounds = (value:Rates) => typeof value==="number" ? [value,value] as const : value;
const pricePattern = /^([€£])(\d[\d,]*(?:\.\d{1,2})?)(?:[–-]\s*\1?(\d[\d,]*(?:\.\d{1,2})?))?$/;

function namedWindow(label:string, winterYear:number) {
  // A named recurring season may cross the calendar boundary. Labels with
  // separately expressed months or an older named year need review.
  const text=label.trim();
  const match=text.match(winterWindowPattern);
  if (!match || /\b(?:and|or|only|closed|shorter)\b/i.test(text.split("·")[0])) return null;
  const years=text.match(/\b20\d{2}\b/g)?.map(Number)??[];
  if (years.some(y=>y<winterYear || y>winterYear+1) || /\b20\d{2}\s*\/\s*\d{2}\b/.test(text)) return null;
  const fm=normalizedMonths.indexOf(match[2].slice(0,3).toLowerCase())+1;
  const tm=normalizedMonths.indexOf(match[4].slice(0,3).toLowerCase())+1;
  if (fm<9 || tm>4 || fm<=tm) return null;
  const start=Number(match[1]??1), end=Number(match[3]??lastDay(winterYear+1,tm));
  if(!validDay(winterYear,fm,start)||!validDay(winterYear+1,tm,end))return null;
  return {from:iso(winterYear,fm,start),through:iso(winterYear+1,tm,end)};
}

export function irelandWinterRollovers(id:number,month:string,now=new Date()):WinterRate[]{
  if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(month))return [];
  const winterYear=now.getUTCFullYear()-(now.getUTCMonth()<4?1:0);
  const targetYear=Number(month.slice(0,4)), targetMonth=Number(month.slice(5));
  // One current winter only: never cascade an assumption into another season.
  if(targetYear!==winterYear+1 || targetMonth>4)return [];
  const profile=irelandVerifiedVisitorProfile(id);
  if(profile){
    const seasons=profile.pubRates?.seasons;
    if(!seasons)return [];
    const [main,winter]=seasons;
    const currency:Currency=profile.jurisdiction==="northern-ireland"?"£":"€";
    const named=namedWindow(winter.dateLabel,winterYear);
    const reviewedEnd=reviewedWinterEnd[id];
    let span=reviewedEnd && winter.displayStandard?.year===winterYear?
      {from:iso(winterYear+1,1,1),through:reviewedEnd}:named;
    if(!span)return [];
    const mainStart=main.periods.flatMap(p=>p.windows.map(([start])=>start)).filter(d=>d.slice(0,4)===String(winterYear+1)).sort()[0];
    if(mainStart && mainStart<=span.through){
      const d=new Date(mainStart+"T00:00:00Z");
      d.setUTCDate(d.getUTCDate()-1);
      span={...span,through:d.toISOString().slice(0,10)};
    }
    if(!inMonth(span.from,span.through,month))return [];
    const windows=winter.periods.flatMap(p=>p.windows);
    // Do not infer around a club's explicitly bounded tariffs or closures.
    if(windows.length)return [];
    return ([...weekdays,"twilight"] as const).flatMap(day=>{
      if(day!=="twilight"&&reviewedEnd&&winter.displayStandard){
        const [low,high]=bounds(winter.displayStandard.rate);
        return [{day,currency,low,high,...span}];
      }
      const values=winter.periods.filter(p=>p.yearUnstated && !p.windows.length && !/shorter|\b(?:9|12|13|14)[ -]holes?\b|special|early bird|societ/i.test(p.label))
        .flatMap(p=>p[day]===undefined?[]:[bounds(p[day]!)]);
      if(!values.length || values.some(v=>v[0]!==values[0][0]||v[1]!==values[0][1]))return [];
      return [{day,currency,low:values[0][0],high:values[0][1],...span}];
    });
  }
  const card=legacyFees[String(id)], rows=legacyCalendar[String(id)]??[];
  if(!card||card.held)return [];
  return weekdays.flatMap((day,index)=>{
    const entries=card.slots[index+2]??[];
    return rows.flatMap(([slot,currency,low,rawHigh,first,last,year,fm,tm,kind])=>{
      const high=rawHigh||low;
      if(slot!==day||kind!=="p"||low<=0||first||last||(year!==0&&year!==winterYear)||fm<9||tm>4||fm<=tm||targetMonth>tm)return [];
      if(!entries.some(e=>{
        if(e.short||e.closed||e.date||!e.source)return false;
        const m=e.amount.match(pricePattern);
        return m?.[1]===currency&&Number(m[2].replace(/,/g,""))===low&&Number((m[3]??m[2]).replace(/,/g,""))===high;
      }))return [];
      const nextMain=rows.filter(r=>r[9]==="p"&&r[0]===day&&r[4].slice(0,4)===String(targetYear)&&Number(r[4].slice(5,7))>=3).map(r=>r[4]).sort()[0];
      const through=iso(targetYear,tm,lastDay(targetYear,tm));
      if(nextMain&&nextMain<=through){
        const prior=new Date(nextMain+"T00:00:00Z");
        prior.setUTCDate(prior.getUTCDate()-1);
        const end=prior.toISOString().slice(0,10);
        return inMonth(iso(targetYear,1,1),end,month)?[{day,currency,low,high,from:iso(targetYear,1,1),through:end}]:[];
      }
      return [{day,currency,low,high,from:iso(targetYear,1,1),through}];
    });
  });
}
