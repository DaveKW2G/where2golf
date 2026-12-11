"use client";

import { useState } from "react";


type Props = { profile?: Profile | null; id: number; name: string; town: string; region: string; holes: number; access: string; season: string; type?: string | null; price?: string | null; distance?: string | null };
type Tee = { tee: string; gender: string; routing: string; holes: number; distance: number; par: number; slope: number | null; rating: number | null };
type Fee = { category: string; band: string | null; holes: number | null; from: string | null; to: string | null; kind: string | null; months: string | null };
export type Profile = { artworkUrl: string | null; bookingUrl: string | null; tees: readonly Tee[]; amenities: readonly string[]; fees: readonly Fee[] };

const colors: Record<string,string> = {white:"#fff",yellow:"#f7cf35",red:"#c83c3c",black:"#242424",blue:"#3978b8",gold:"#bd963c",green:"#498a53",purple:"#8753a1"};
const label = (v: string) => v.replaceAll("_"," ").replace(/^./, c=>c.toUpperCase());
const missing = "N/A";
const tiles: Record<number, [number,number,number,number]> = {489:[4,25,303,473],490:[313,25,300,473],491:[619,25,300,473],492:[925,25,299,473],486:[1229,25,303,473],487:[4,512,303,491],474:[313,512,300,491],475:[619,512,300,491],485:[925,512,299,491],467:[1229,512,303,491]};
function Artwork({id,name,url}:{id:number;name:string;url?:string|null}) {
  const tile=tiles[id];
  if(tile && url) {
    const [x,y,w,h]=tile;
    return <div role="img" aria-label={name+" original illustrated course sticker"} className="mx-auto w-full max-w-[330px] self-start rounded-xl" style={{aspectRatio:w+"/"+h,backgroundImage:'url("'+url+'")',backgroundSize:(1536/w*100)+"% "+(1024/h*100)+"%",backgroundPosition:(x/(1536-w)*100)+"% "+(y/(1024-h)*100)+"%",backgroundRepeat:"no-repeat"}}/>;
  }
  return <div className="relative mx-auto w-full max-w-[330px] overflow-hidden rounded-xl border-4 border-[#cbbd91] bg-[#eee5ce]">
    <svg viewBox="0 0 300 420" role="img" aria-label="Decorative Algarve golf illustration, not a depiction of the actual course" className="block w-full">
      <rect width="300" height="420" fill="#eee5ce"/><rect x="12" y="12" width="276" height="396" rx="8" fill="#e1cf9d" stroke="#69806a" strokeWidth="2"/>
      <circle cx="224" cy="106" r="44" fill="#e5b35e"/>
      <path d="M13 180 Q78 96 155 167 T287 151 V310 H13Z" fill="#899b76"/>
      <path d="M13 219 Q98 142 175 214 T287 191 V330 H13Z" fill="#4d7952"/>
      <path d="M13 292 Q106 217 287 291 V365 H13Z" fill="#286047"/>
      <path d="M91 365 Q192 302 133 263 Q108 240 173 211 Q245 259 193 292 Q154 323 246 365Z" fill="#afbf75"/>
      <path d="M145 311 Q167 291 201 303 Q207 315 184 329 Q155 329 145 311Z" fill="#eedbad"/>
      <path d="M167 303 L167 241" stroke="#233d32" strokeWidth="3"/><path d="M167 241 L202 250 L167 263Z" fill="#be5440"/>
      <g transform="translate(29 30)"><rect width="55" height="34" fill="#c93634"/><rect width="22" height="34" fill="#217447"/><circle cx="22" cy="17" r="8" fill="#e4c04c"/></g>
      <text x="150" y="389" textAnchor="middle" fontSize="13" letterSpacing="3" fill="#234a38" fontWeight="bold">ALGARVE • PORTUGAL</text>
    </svg>
    <p className="px-3 pb-3 text-center text-xs text-stone-600">Decorative regional illustration</p>
  </div>;
}
export default function PortugalCourseProfile(p: Props) {
 const profile=p.profile;
 const tees=profile?.tees||[];
 const routes=[...new Set(tees.map(t=>t.routing))];
 const [routing,setRouting]=useState(routes[0]??"");
 const [gender,setGender]=useState("men");
 const [yards,setYards]=useState(false);
 const selected=tees.filter(t=>t.routing===routing&&t.gender===gender);
 const rows=selected.length?selected:tees.filter(t=>t.routing===routing&&t.gender==="unspecified");
 const cats=[486,487].includes(p.id)?["premium_season","high_season","low_season","twilight"]:p.id===467?["high_season","low_season","twilight"]:["high_season","mid_season","low_season","twilight"];
 if(profile?.fees.some(f=>f.category==="standard_visitor")||!profile) cats.push("standard_visitor");
 return <>
 <section className="grid gap-6 border-b border-slate-200 px-5 py-5 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:px-8 lg:py-7">
 <Artwork id={p.id} name={p.name} url={profile?.artworkUrl}/>
 <div className="min-w-0">
 <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">Portugal · Algarve</p>
 <h1 className="mt-2 text-3xl font-bold leading-tight text-slate-900 lg:text-4xl">{p.name}</h1>
 <p className="mt-2 text-sm text-slate-600">{p.town}, {p.region}{p.distance?" · "+p.distance:""}</p>
 <div className="mt-4 flex flex-wrap gap-2">{[p.type,p.holes+" holes",p.access,p.season].filter(Boolean).map(v=><span key={v} className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">{v}</span>)}</div>
 <h2 className="mt-6 text-xl font-semibold text-slate-900">Tees & ratings</h2>
 {tees.length>0?<><div className="my-3 flex flex-wrap gap-2">{["men","women"].map(g=><button type="button" key={g} aria-pressed={gender===g} onClick={()=>setGender(g)} className={"rounded-lg border px-3 py-2 text-sm "+(gender===g?"bg-emerald-800 text-white":"bg-white text-slate-700")}>{label(g)}</button>)}<button type="button" onClick={()=>setYards(!yards)} className="rounded-lg border px-3 py-2 text-sm">{yards?"Yards":"Metres"} ↔</button>{routes.length>1&&<select aria-label="Course routing" value={routing} onChange={e=>setRouting(e.target.value)} className="max-w-full rounded-lg border px-2 py-2 text-sm">{routes.map(r=><option key={r} value={r}>{r||"9-hole loop"}</option>)}</select>}</div>
 <div className="overflow-x-auto"><table className="w-full text-sm tabular-nums"><thead className="text-xs uppercase text-slate-500"><tr>{["Tee",yards?"yd":"m","Par","Slope","Rating"].map(t=><th key={t} className="border-b px-1 py-2 text-right first:text-left">{t}</th>)}</tr></thead><tbody>{rows.map((t,i)=><tr key={i} className="border-b text-slate-800"><td className="py-2"><span className="mr-2 inline-block h-3 w-3 rounded-full border border-slate-400" style={{background:colors[t.tee]||"#ddd"}}/>{label(t.tee)}</td><td className="text-right">{Math.round(t.distance*(yards?1.0936133:1)).toLocaleString("en-IE")}</td><td className="text-right">{t.par??missing}</td><td className="text-right">{t.slope??missing}</td><td className="text-right">{t.rating??missing}</td></tr>)}</tbody></table></div>{!rows.length&&<p className="mt-3 text-sm text-slate-500">N/A</p>}</>:<p className="mt-3 text-sm text-slate-500">N/A</p>}
 {profile?.bookingUrl&&<a href={profile.bookingUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-xl bg-emerald-800 px-5 py-3 text-sm font-bold text-white">Book tee time</a>}
 </div></section>
 <section className="border-b border-slate-200 px-5 py-5 lg:px-8 lg:py-7"><h2 className="text-xl font-semibold text-slate-900">Visitor green fees</h2>
 <div className="mt-4 grid grid-cols-2 divide-y divide-slate-100 lg:grid-cols-4 lg:divide-y-0">{cats.map(k=>{let fees=profile?.fees.filter(f=>f.category===k&&f.band)||[];if(p.id===467&&k==="low_season"){const current=profile?.fees.filter(f=>f.category==="off_season"&&f.band)||[];if(current.length)fees=[...current,...fees.filter(f=>f.holes===18)]}return <div key={k} className="px-3 py-3 lg:border-l lg:border-slate-200 first:border-l-0"><p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label(k)}</p>{fees.length?fees.map((f,i)=><div key={i} className="mt-2"><p className="text-lg font-bold text-emerald-800">{f.band}</p><p className="text-xs text-slate-600">{f.holes?f.holes+" holes · ":""}{f.kind==="official_historical_tariff"?"Historical 2025/26":f.kind==="legacy_official_booking_sample"?"Nov 2026 booking sample":f.to?"Valid through "+f.to:"Published tariff"}</p>{f.months&&<p className="text-xs text-slate-500">{f.months}</p>}</div>):<p className="mt-2 text-lg font-bold text-slate-700">{k==="standard_visitor"&&!profile?p.price||missing:missing}</p>}</div>})}</div>
 <p className="mt-4 text-xs text-slate-500">Indicative planning bands, not live quotes. Confirm prices with the course before booking.</p></section>
 <section className="border-b border-slate-200 px-5 py-5 lg:px-8 lg:py-7"><h2 className="text-xl font-semibold text-slate-900">Facilities</h2><div className="mt-3 flex flex-wrap gap-2">{profile?.amenities.length?profile.amenities.map(a=><span key={a} className="rounded-full bg-stone-100 px-3 py-2 text-sm text-slate-700">✓ {label(a)}</span>):<p className="text-sm text-slate-500">N/A</p>}</div></section>
 </>;
}
