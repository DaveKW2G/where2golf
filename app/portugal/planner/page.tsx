import PlannerV2 from "@/components/PlannerV2";
import { getPlannerCourses } from "@/lib/planner-courses";
import { getPortugalSearchPrices } from "@/lib/portugal-search-data";
import { travelMonth, travelMonths } from "@/lib/portugal-travel-month";
import { getPlannerMetadata } from "@/lib/planner-metadata";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ tripId?: string }> }) {
  return getPlannerMetadata("Portugal", (await searchParams).tripId);
}

export default async function PortugalPlannerPage({ searchParams }: { searchParams: Promise<{ travelMonth?: string }> }) {
  const { courses } = await getPlannerCourses("Portugal");
  const months = travelMonths();
  const month = travelMonth((await searchParams).travelMonth);
  return <PlannerV2 country="Portugal" courses={await getPortugalSearchPrices(courses, months)} travelOptions={months} initialTravelMonth={month} />;
}
