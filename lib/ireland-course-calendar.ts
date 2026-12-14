import rows from "./ireland-course-calendar.json";
import { travelMonth } from "./portugal-travel-month";
type Slot = "weekday" | "weekend";
type Row = [Slot, "€" | "£", number, number, string, string, number, number, number, "p" | "d" | "c"];
const data=rows as unknown as Record<string,Row[]>;
function inSeason(month:number, first:number, last:number){
  return !first || !last || (first<=last ? month>=first && month<=last : month>=first || month<=last);
}
function range(row:Row){return [row[2], row[3] || row[2]];}
function valid(row:Row,month:string){
 return (!row[4]||row[4].slice(0,7)<=month)&&(!row[5]||row[5].slice(0,7)>=month)
  && (Boolean(row[4]||row[5]) || !row[6] || Number(month.slice(0,4))===row[6])
  && inSeason(Number(month.slice(5)),row[7],row[8]);
}
function format(values:Row[]){
 const lows=values.map(row=>range(row)[0]), highs=values.map(row=>range(row)[1]);
 const low=Math.min(...lows),high=Math.max(...highs),symbol=values[0][1];
 return symbol+low.toLocaleString("en-IE")+(low===high?"":"–"+symbol+high.toLocaleString("en-IE"));
}
const symbolBand=(n:number,symbol:string)=>symbol.repeat(n<=50?1:n<=100?2:n<=200?3:n<=300?4:5);
export function irelandMonthPrice(id:number,month:string){
 if(!travelMonth(month))return null;
 const matches=(data[String(id)]??[]).filter(row=>valid(row,month));
 const rowsFor=(type:Slot,kind:Row[9])=>matches.filter(row=>row[0]===type&&row[9]===kind);
 const prices=(["weekday","weekend"] as const).map(slot=>{
  const rates=rowsFor(slot,"p"), quotes=rowsFor(slot,"d"), closed=rowsFor(slot,"c");
  const source=rates.length?rates:quotes;
  return {slot,amount:source.length?format(source):null,basis:rates.length?"published":quotes.length?"dated":null,
    partial:rates.length>0&&rates.every(r=>(r[4].slice(0,7)===month&&r[4].slice(8)!=="01")||(r[5].slice(0,7)===month&&Number(r[5].slice(8))<new Date(Date.UTC(+month.slice(0,4),+month.slice(5),0)).getUTCDate())),
    closed:closed.length>0, observations:quotes.map(q=>({date:q[4],amount:format([q])})),source};
 });
 const available=prices.flatMap(p=>p.source);
 const bands=[...new Set(available.flatMap(row=>range(row).map(n=>symbolBand(n,row[1]))))].sort((a,b)=>a.length-b.length);
 return {prices,band:bands.length?(bands[0]===bands.at(-1)?bands[0]:bands[0]+"–"+bands.at(-1)):null,
  dated:prices.some(p=>p.basis==="dated"),
  limited:prices.some(p=>p.closed||p.partial),closed:!available.length&&prices.some(p=>p.closed)};
}
