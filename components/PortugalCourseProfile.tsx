"use client";

import { useState } from "react";
import { portugalCourseArtwork, portugalCourseDifficulty, type PortugalTee } from "@/lib/portugal-course-summary";
import { portugalFeeStatus, portugalHeadlineFees, portugal2026GuideFees, portugalBookingSampleDate, portugalDatedBookingSamples, usesPortugal2026FeeGuide, type PortugalFee } from "@/lib/portugal-visitor-info";


type Props = { profile?: Profile | null; closed: boolean; priceDate: string; id: number; name: string; town: string; region: string; holes: number; access: string; season: string; type?: string | null; price?: string | null; distance?: string | null };
type Tee = PortugalTee;
type Fee = PortugalFee;
export type Profile = { artworkUrl: string | null; bookingUrl: string | null; tees: readonly Tee[]; amenities: readonly string[]; fees: readonly Fee[] };

const colors: Record<string,string> = {white:"#fff",yellow:"#f7cf35",red:"#c83c3c",black:"#242424",blue:"#3978b8",gold:"#bd963c",green:"#498a53",purple:"#8753a1"};
const label = (v: string) => v.replaceAll("_"," ").replace(/^./, c=>c.toUpperCase());
const missing = "N/A";

const frames:Record<string,string>={"Parkland":"#174c35","Links":"#c3a86e","Heathland":"#805c45","Alpine":"#68869b","Links-style":"#9b9068","Heathland / Parkland":"#805c45","Parkland / Links":"#9b9068"};
const groups:Record<string,string[]>={Practice:["driving_range","putting_green","chipping_area","practice_bunker"],Clubhouse:["clubhouse","restaurant","bar","pro_shop"],Equipment:["buggy_hire","trolley_hire","club_hire","electric_trolley"],"Other services":["golf_lessons","locker_rooms","accommodation","golf_academy"]};
const icons:Record<string,string>={driving_range:"M5 19V5l12 4-12 4M3 19h8",putting_green:"M3 19q9-5 18 0M12 18V3l8 3-8 3",chipping_area:"M3 17q8-11 17 0M3 20h18",practice_bunker:"M3 14q9-7 18 0v5H3z",clubhouse:"M3 10l9-7 9 7M5 9v12h14V9M10 21v-7h4v7",restaurant:"M5 3v7m4-7v7M3 3v5q0 3 4 3v10M17 3q-4 4-4 10h4v8M17 3v10",bar:"M5 3h14l-7 10zM12 13v7m-5 0h10",pro_shop:"M4 8h16l-2 13H6zM9 8V5a3 3 0 0 1 6 0v3",buggy_hire:"M3 16V9h13l5 7v3H3zM6 9V5h10v4M16 9v7",trolley_hire:"M4 3h3l6 12 6 2M8 7l7-2 4 10-6 2",club_hire:"M7 9l2 12h8l2-12zM9 9L6 3H3m10 6V3h3m0 6 4-5h2"};
function Icon({name}:{name:string}){return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0 text-emerald-700"><path d={icons[name]||"M4 12l5 5L20 6"}/></svg>}
const descriptions=["Forgiving","Moderate","Balanced","Challenging","Very challenging"];
const feeLabels:Record<string,string>={high_season:"High season",mid_season:"Mid season",low_season:"Low season",premium_season:"Premium season",twilight:"Twilight",standard_visitor:"Standard visitor",weekday:"Weekday",weekend:"Weekend",off_season:"Off-season"};
export default function PortugalCourseProfile(p:Props){
 const profile=p.profile,tees=profile?.tees||[],routes=[...new Set(tees.map(t=>t.routing))];
 const [routing,setRouting]=useState(routes[0]??"");
 const [gender,setGender]=useState("men");
 const [yards,setYards]=useState(false);
 const [selectedTee,setSelectedTee]=useState("yellow");
 const routeTees=tees.filter(t=>t.routing===routing);
 const selected=routeTees.filter(t=>t.gender===gender);
 const rows=selected.length?selected:routeTees.filter(t=>t.gender==="unspecified");
 const active=rows.find(t=>t.tee===selectedTee)||rows[0];
 const par=active?.par??routeTees[0]?.par;
 const rating=portugalCourseDifficulty(active);
 const artwork=portugalCourseArtwork(p.id,profile?.artworkUrl);
 const hasArtwork=Boolean(artwork);
 const type=p.id===492?"Links-style":p.type||"N/A";
 const cats=["high_season","mid_season","low_season","twilight"];
 if(profile?.fees.some(f=>f.category==="premium_season"))cats.unshift("premium_season");
 for(const k of ["weekday","weekend","off_season","standard_visitor"])if(profile?.fees.some(f=>f.category===k&&f.band)||(!profile&&k==="standard_visitor"))cats.push(k);
 const show2026Guide=usesPortugal2026FeeGuide(profile?.fees??[]);
 const feeHoles=active?.holes??p.holes;
 const bookingSamples=portugalDatedBookingSamples(profile?.fees??[],feeHoles);
 const feeRows=cats.map(k=>{
   const all=profile?.fees.filter(f=>f.category===k&&f.band&&!portugalBookingSampleDate(f))||[];
   const current=portugalHeadlineFees(all,p.priceDate,feeHoles);
   const fees=current.length||!show2026Guide?current:portugal2026GuideFees(all,feeHoles);
   return {k,all,fees,bands:[...new Set(fees.map(f=>f.band))].join(" / ")||missing};
 });
 const tariffRows=feeRows.flatMap(({k,all})=>all.map(f=>({k,f})));
 const known=profile?.amenities??[];
 const listed=Object.values(groups).flat();
 const facilityGroups={...groups,"Other services":[...groups["Other services"],...known.filter(a=>!listed.includes(a))]};
 const toggle=(active:boolean)=>"rounded-md px-2.5 py-1.5 text-xs font-semibold "+(active?"bg-emerald-800 text-white":"text-slate-700");
 return <>
 <section className="grid gap-5 border-b border-slate-200 px-4 py-4 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] lg:px-7 lg:py-6">
 <div className="relative flex min-w-0 flex-col self-stretch">
 <header className="relative mb-2 px-1 text-emerald-950 lg:absolute lg:left-[21px] lg:right-[21px] lg:top-[21px] lg:z-10 lg:m-0 lg:p-0 lg:text-[#fff4d8] lg:drop-shadow">
   <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
     <span aria-label="Portugal" className="inline-flex h-4 w-6 shrink-0 overflow-hidden rounded-sm border border-white/60 lg:h-5 lg:w-7"><span className="w-2/5 bg-[#046a38]"/><span className="flex-1 bg-[#da291c]"/></span>
     Algarve collection · {p.town}
   </div>
   <h1 className="mt-1 break-words font-serif text-2xl font-bold leading-tight sm:text-3xl">{p.name}</h1>
 </header>
 <div className="-mx-3 flex flex-1 flex-col self-stretch rounded-xl bg-[#f4e8c5] p-1.5 shadow-sm lg:mx-0" style={{border:"3px solid "+(frames[type]||"#c8b783")}}>
 <div className="relative isolate aspect-[1.39] flex-1 overflow-hidden rounded-lg lg:aspect-auto lg:min-h-[280px] bg-[#557a53]">
 {artwork ? artwork.crop
   ? <svg viewBox={`${artwork.crop.x} ${artwork.crop.y} ${artwork.crop.width} ${artwork.crop.height}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={p.name+" original course illustration"} className="absolute inset-0 h-full w-full"><image href={artwork.url} width={artwork.width} height={artwork.height}/></svg>
   : <img src={artwork.url} alt={p.name+" original course illustration"} width={artwork.width} height={artwork.height} className="absolute inset-0 h-full w-full object-cover" />
 :<svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Decorative regional illustration"><rect width="400" height="260" fill="#bbcbb0"/><circle cx="320" cy="50" r="34" fill="#e5b35e"/><path d="M0 130Q100 30 200 130T400 110V260H0Z" fill="#72946a"/><path d="M0 180Q110 70 240 180T400 140V260H0Z" fill="#286047"/><path d="M100 260Q200 160 170 120Q275 165 230 220L280 260Z" fill="#acbd75"/><path d="M225 220v-64l32 10-32 10" stroke="#f4e8c5" fill="#c4573f"/></svg>}
 <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/75 lg:from-black/60"/>

 <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-1 rounded-md border border-white/30 bg-[#17382be8] px-2 py-2 text-[10px] font-semibold text-[#fff4d8] sm:text-xs">
 <span className="whitespace-nowrap">{active?.holes??p.holes} holes</span><span className="border-l border-white/30 pl-2 whitespace-nowrap">Par {par??missing}</span><span className="border-l border-white/30 pl-2">{type}</span><span className="border-l border-white/30 pl-2 whitespace-nowrap" title={rating?descriptions[rating-1]:"Not rated"}>Difficulty <strong>{rating?rating+"/5":missing}</strong></span></div></div>
 {!hasArtwork&&<p className="pt-1 text-center text-[10px] text-stone-600">Decorative regional illustration</p>}</div></div>
 <div className="min-w-0"><h2 className="text-xl font-semibold text-slate-900">Tees & ratings</h2><div className="mt-2 flex flex-wrap gap-2">{[...new Set([p.access,p.season,p.distance].filter(Boolean))].map(v=><span key={v} className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">{v}</span>)}</div>
 {tees.length>0?<><div className="my-3 flex flex-wrap gap-2"><div className="inline-flex rounded-lg bg-slate-100 p-1">{["men","women"].map(g=><button type="button" key={g} aria-pressed={gender===g} onClick={()=>setGender(g)} className={toggle(gender===g)}>{g==="men"?"Men’s ratings":"Women’s ratings"}</button>)}</div><div className="inline-flex rounded-lg bg-slate-100 p-1">{[false,true].map(y=><button type="button" key={String(y)} aria-pressed={yards===y} onClick={()=>setYards(y)} className={toggle(yards===y)}>{y?"Yards (yd)":"Metres (m)"}</button>)}</div>{routes.length>1&&<select aria-label="Course routing" value={routing} onChange={e=>setRouting(e.target.value)} className="max-w-full rounded-lg border px-2 py-2 text-sm">{routes.map(r=><option key={r} value={r}>{r||"9-hole loop"}</option>)}</select>}</div>
 <table className="w-full text-sm tabular-nums"><thead className="text-xs uppercase text-slate-500"><tr>{["Tee",yards?"Distance (yd)":"Distance (m)","Slope","Rating"].map(t=><th key={t} className="border-b px-1 py-2 text-right first:text-left">{t}</th>)}</tr></thead><tbody>{rows.map((t,i)=><tr key={i} className={"border-b text-slate-800 "+(active===t?"bg-emerald-50":"")}><td className="py-2"><button type="button" aria-pressed={active===t} onClick={()=>setSelectedTee(t.tee)} className="font-semibold"><span className="mr-2 inline-block h-3 w-3 rounded-full border border-slate-400" style={{background:colors[t.tee]||"#ddd"}}/>{label(t.tee)}</button></td><td className="text-right">{t.distance==null?missing:Math.round(t.distance*(yards?1.0936133:1)).toLocaleString("en-IE")}</td><td className="text-right">{t.slope??missing}</td><td className="text-right">{t.rating??missing}</td></tr>)}</tbody></table>
 <p className="mt-2 text-xs text-slate-500">{active?label(active.tee)+" tees · "+(active.gender==="unspecified"?"Unspecified":label(active.gender)+" ratings")+" · ":""}Select a tee to change the indicative GPG difficulty. Championship designation: N/A.</p>{!rows.length&&<p className="text-sm text-slate-500">N/A</p>}</>:<p className="mt-3 text-sm text-slate-500">N/A</p>}

 </div></section>
 <section className="border-b border-slate-200 px-4 py-4 lg:px-7"><h2 className="text-lg font-semibold text-slate-900">Green fees</h2>{p.closed ? <p className="mt-2 text-sm text-slate-600">No visitor green fees while the course is closed.</p> : <>
 <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:flex lg:gap-0">
 {feeRows.map(({k,bands,fees})=>{
   const dates=[...new Set(fees.map(f=>f.months).filter(Boolean))].join(" · ");
   const partner=fees.length>0&&fees.every(f=>f.kind==="partner_reference");
   return <div key={k} className="min-w-0 flex-1 rounded-lg bg-slate-50 p-3 lg:rounded-none lg:border-l lg:border-slate-200 lg:bg-transparent lg:px-4 lg:py-1 first:border-l-0">
   <span className="block text-sm font-semibold text-slate-800">{feeLabels[k]||label(k)}</span>
   <span className="mt-1 block min-h-[2.5rem] text-xs leading-relaxed text-slate-600">{dates||(bands===missing?"No current guidance":k==="twilight"?"Time varies":"Dates not published")}</span>
   <strong className="mt-1 block text-xl font-bold text-emerald-800">{bands}</strong>
   {partner&&<span className="block text-xs text-slate-600">Partner guidance</span>}
   {fees.some(f=>portugalFeeStatus(f,p.priceDate)==="Undated")&&<span className="block text-xs text-slate-600">Validity dates not published</span>}
   </div>;
 })}
 </div>
 {show2026Guide&&feeRows.some(row=>row.fees.length>0)&&<p className="mt-2 text-sm text-slate-600">Indicative 2026 pricing. Confirm the green fee for your dates with the course.</p>}
 {bookingSamples.length>0&&<div className="mt-3 rounded-lg border border-emerald-100 bg-emerald-50/60 p-3">
 <h3 className="text-sm font-semibold text-slate-800">Dated booking samples</h3>
 <ul className="mt-2 grid gap-2 sm:grid-cols-2">
 {bookingSamples.map((sample,i)=>{
   const dateLabel=new Intl.DateTimeFormat("en-IE",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(sample.date+"T00:00:00Z"));
   return <li key={sample.category+sample.date+i} className="flex items-start justify-between gap-2 rounded-md bg-white px-2.5 py-2 text-xs text-slate-700">
     <span><span className="block font-semibold">{feeLabels[sample.category]||label(sample.category)}</span><time dateTime={sample.date}>{dateLabel}</time> · {portugalFeeStatus(sample,p.priceDate)}{sample.holes?" · "+sample.holes+" holes":""}</span>
     <strong className="text-sm text-emerald-800">{sample.band}</strong>
   </li>;
 })}
 </ul>
 <p className="mt-2 text-xs text-slate-600">From the club’s booking system for these dates only. Not a season-wide price.</p>
 </div>}
 {tariffRows.length>0&&<details className="mt-2 text-xs text-slate-500">
 <summary className="cursor-pointer">Tariff dates and sources, including historical guidance</summary>
 <ul className="mt-2 space-y-1">
 {tariffRows.map(({k,f},i)=>{
   const status=portugalFeeStatus(f,p.priceDate);
   const source=f.kind==="partner_reference"?"Partner guidance":f.kind==="legacy_official_booking_sample"?"Booking sample":"Published tariff";
   return <li key={k+i}>{feeLabels[k]||label(k)}: {f.band}{f.holes?" · "+f.holes+" holes":""} · {status} · {source}{f.months?" · "+f.months:""}{f.from?" · From "+f.from:""}{f.to?" · Valid to "+f.to:""}</li>;
 })}
 </ul>
 <p className="mt-2">These are planning bands. Confirm the price for your travel dates before booking.</p>
 </details>}
 </>}</section>
 <section className="border-b border-slate-200 px-4 py-4 lg:px-7"><h2 className="text-xl font-semibold text-slate-900">Facilities</h2><div className="mt-3 grid grid-cols-2 gap-4 lg:grid-cols-4">{Object.entries(facilityGroups).map(([group,items])=><div key={group}><h3 className="text-sm font-bold text-emerald-900">{group}</h3>{items.filter(a=>known.includes(a)).length?items.filter(a=>known.includes(a)).map(a=><div key={a} className="mt-1.5 flex items-center gap-2 text-sm text-slate-700"><Icon name={a}/>{label(a)}</div>):<p className="mt-1 text-xs text-slate-500">N/A</p>}</div>)}</div></section>
 </>;
}
