import { travelMonth, travelMonths } from "@/lib/portugal-travel-month";
import PlannerV2 from "@/components/PlannerV2";
import { getPlannerCourses } from "@/lib/planner-courses";
import { getPlannerMetadata } from "@/lib/planner-metadata";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ tripId?: string }> }) {
  return getPlannerMetadata("Ireland", (await searchParams).tripId);
}

export default async function IrelandPlannerPage({searchParams}: {searchParams: Promise<{travelMonth?:string}>}) {
  const { courses } = await getPlannerCourses("Ireland");
  return <PlannerV2 country="Ireland" courses={courses} initialTravelMonth={travelMonth((await searchParams).travelMonth)} travelOptions={travelMonths()} />;
}
