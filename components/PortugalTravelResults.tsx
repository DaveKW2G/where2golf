"use client";

import { useRouter } from "next/navigation";
import PortugalTravelMonth from "@/components/PortugalTravelMonth";

export default function PortugalTravelResults({ months, value, query }: {
  months: string[];
  value: string;
  query: string;
}) {
  const router = useRouter();
  return <div className="mb-5 grid items-end gap-3 rounded-2xl bg-emerald-50 p-4 sm:grid-cols-2">
    <PortugalTravelMonth months={months} value={value} onChange={(month) => {
      const params = new URLSearchParams(query);
      if (month) params.set("travelMonth", month); else params.delete("travelMonth");
      router.push(`/results?${params}`);
    }} />
    <p className="text-xs leading-5 text-emerald-950">Compare visitor green-fee bands for your month. Rates can change within a month and by tee time.</p>
  </div>;
}
