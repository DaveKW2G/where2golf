"use client";
import { useRouter } from "next/navigation";
import PortugalTravelMonth from "./PortugalTravelMonth";
export default function IrelandDetailMonth({id,months,value}:{id:number;months:string[];value:string}){
 const router=useRouter();
 return <PortugalTravelMonth months={months} value={value} onChange={(month)=>router.replace(`/courses/${id}${month?`?travelMonth=${month}`:""}#ireland-course-fees`,{scroll:false})}/>;
}
