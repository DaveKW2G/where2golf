import { irelandVerifiedCalendarRows } from "./ireland-visitor-profiles";
import { doonbegClosures } from "./doonbeg-visitor";
import { irelandBandSpan, irelandSymbolBand } from "./ireland-price-bands";
import { irelandWinterRollovers } from "./ireland-winter-rollover";
import rows from "./ireland-course-calendar.json";
import { travelMonth } from "./portugal-travel-month";
type Slot = "weekday" | "weekend";
type Row = [Slot, "€" | "£", number, number, string, string, number, number, number, "p" | "d" | "c" | "i"];
const data=rows as unknown as Record<string,Row[]>;
function courseRows(id:number):Row[]{
 const listed=irelandVerifiedCalendarRows(id)??data[String(id)]??[];
 if(id!==99) return listed;
 return [...listed,...doonbegClosures.flatMap(([from,to])=>(["weekday","weekend"] as const).map((slot):Row=>[slot,"€",0,0,from,to,0,0,0,"c"]))];
}
function inSeason(month:number, first:number, last:number){
  return !first || !last || (first<=last ? month>=first && month<=last : month>=first || month<=last);
}
function range(row:Row){return [row[2], row[3] || row[2]];}
function valid(row:Row,month:string){
 return (!row[4]||row[4].slice(0,7)<=month)&&(!row[5]||row[5].slice(0,7)>=month)
  && (Boolean(row[4]||row[5]) || !row[6] || Number(month.slice(0,4))===row[6])
  && inSeason(Number(month.slice(5)),row[7],row[8]);
}
function formatBand(values:Row[]){
 const lows=values.map(row=>range(row)[0]), highs=values.map(row=>range(row)[1]);
 return irelandBandSpan(Math.min(...lows),Math.max(...highs),values[0][1]);
}
export function irelandApplicableWinterRollovers(id:number,month:string){
 if(!travelMonth(month) || irelandVisitorClosure(id,month)?.full)return [];
 const observed=courseRows(id).filter(row=>valid(row,month));
 return irelandWinterRollovers(id,month).filter(rate=>!observed.some(r=>r[0]===rate.day && r[2]>0 && (r[9]==="p"||r[9]==="d")));
}
export function irelandMonthPrice(id:number,month:string){
 if(!travelMonth(month))return null;
 const matches=courseRows(id).filter(row=>valid(row,month));
 for(const r of irelandApplicableWinterRollovers(id,month)){
   if(r.day!=="twilight")matches.push([r.day,r.currency,r.low,r.high,r.from,r.through,0,0,0,"i"]);
 }
 const rowsFor=(type:Slot,kind:Row[9])=>matches.filter(row=>row[0]===type&&row[9]===kind);
 const prices=(["weekday","weekend"] as const).map(slot=>{
  const rates=rowsFor(slot,"p"), quotes=rowsFor(slot,"d"), closed=rowsFor(slot,"c");
  const inferred=rowsFor(slot,"i");
  const source=rates.length?rates:quotes.length?quotes:inferred;
  return {slot,band:source.length?formatBand(source):null,basis:rates.length?"published":quotes.length?"dated":inferred.length?"indicative":null,
    partial:rates.length>0&&rates.every(r=>(r[4].slice(0,7)===month&&r[4].slice(8)!=="01")||(r[5].slice(0,7)===month&&Number(r[5].slice(8))<new Date(Date.UTC(+month.slice(0,4),+month.slice(5),0)).getUTCDate())),
    closed:closed.length>0,source};
 });
 const available=prices.flatMap(p=>p.source);
 const bands=[...new Set(available.flatMap(row=>range(row).map(n=>irelandSymbolBand(n,row[1]))))].sort((a,b)=>a.length-b.length);
 return {prices,band:bands.length?(bands[0]===bands.at(-1)?bands[0]:bands[0]+"–"+bands.at(-1)):null,
  dated:prices.some(p=>p.basis==="dated"),
  indicative:prices.some(p=>p.basis==="indicative"),
  limited:prices.some(p=>p.closed||p.partial),closed:!available.length&&prices.some(p=>p.closed)};
}

// Both day categories must explicitly carry the same closure. An end date may
// be unstated for a known redevelopment closure. A missing
// tee time, a single unavailable day or an unpublished rate is not a closure.
export function irelandVisitorClosure(id:number, month = "", today = new Date()){
 const rows = courseRows(id);
 const calendarDate = () => new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Dublin",year:"numeric",month:"2-digit",day:"2-digit"}).format(today);
 const first = travelMonth(month) ? month+"-01" : calendarDate();
 const last = travelMonth(month)
  ? month+"-"+new Date(Date.UTC(+month.slice(0,4),+month.slice(5),0)).getUTCDate()
  : first;
 const closure = rows.find(row=> row[9]==="c" && row[0]==="weekday" && row[4] &&
   row[4]<=last && (!row[5] || row[5]>=first) &&
   rows.some(other=>other[9]==="c"&&other[0]==="weekend"&&other[4]===row[4]&&other[5]===row[5]));
 if(!closure)return null;
 return {from:closure[4], through:closure[5], full:closure[4]<=first&&(!closure[5]||closure[5]>=last)};
}
export function irelandClosureDate(date:string){
 return new Intl.DateTimeFormat("en-IE",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(date+"T00:00:00Z"));
}
