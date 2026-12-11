"use client";
import Link from "next/link";
import { corkDate, corkGuideHref } from "@/lib/cork-pilot";
export default function CorkPriceControls({ day, member, onDay, onMember }: {
  day: string;
  member: boolean;
  onDay: (date: string) => void;
  onMember: (member: boolean) => void;
}) {
  const control = "mt-1 block w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal text-slate-900";
  return <div className="grid min-w-0 items-end gap-3 rounded-2xl bg-emerald-50 p-4 sm:grid-cols-2">
    <label className="min-w-0 text-sm font-semibold">When are you going?
      <input type="date" className={control} value={day} onChange={(e) => onDay(corkDate(e.target.value))} />
    </label>
    <label className="text-sm font-semibold">Golf Ireland member?
      <select className={control} value={member ? "member" : "visitor"} onChange={(e) => onMember(e.target.value === "member")}>
        <option value="visitor">Show visitor rates</option><option value="member">Show member rates where available</option>
      </select>
    </label>
    <p className="text-xs leading-5 text-emerald-950 sm:col-span-2">Date and membership pricing is available for selected Cork courses. Estimates are marked as indicative. Check the club for bank-holiday prices and availability. <Link className="font-semibold underline" href={corkGuideHref}>What do the price bands mean?</Link></p>
  </div>;
}
