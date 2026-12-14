import tees from "./ireland-course-tees.json";
type Tee = {name:string; gender?:string; par:number; rating:number; slope:number; yards?:number};
const courseTees = tees as Record<string,{par?:number;tees:Tee[]}>;
export function irelandCardSummary(id:number){
 const profile=courseTees[String(id)];
 if(!profile)return null;
 const tee=profile.tees.find(t=>t.gender==="men"&&/white/i.test(t.name))
   ??profile.tees.find(t=>t.gender==="men");
 return {par:profile.par,tee,tees:profile.tees};
}
export function irelandCardTone(type?:string|null){
 const courseType=type?.toLowerCase()??"";
 if(courseType.includes("links"))return "border-t-[#bb9c62]";
 if(courseType.includes("heath"))return "border-t-[#946f55]";
 return "border-t-[#426b4c]";
}
