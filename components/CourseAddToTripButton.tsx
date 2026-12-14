"use client";

import { useEffect, useMemo, useState } from "react";

type PlannerCourse = {
  id: number;
  course_name: string;
  town: string;
  region: string;
  holes?: number;
  independent_guest_days?: string;
  price_range?: string;
  course_type?: string;
  course_image?: string;
  distance?: number;
  latitude?: number;
  longitude?: number;
  max_handicap?: number;
};

type CourseAddToTripButtonProps = {
  course: PlannerCourse;
  country?: "Ireland" | "Portugal";
  travelMonth?: string;
  compact?: boolean;
};

export default function CourseAddToTripButton({
  course,
  country = "Ireland",
  travelMonth,
  compact = false,
}: CourseAddToTripButtonProps) {
  const isPortugal = country === "Portugal";
  const plannerCoursesKey = isPortugal
    ? "guestplaygolf_portugal_planner_courses"
    : "guestplaygolf_planner_courses";
  const plannerTripIdKey = isPortugal
    ? "guestplaygolf_portugal_trip_id"
    : "guestplaygolf_trip_id";
  const plannerHref = isPortugal ? "/portugal/planner" : `/ireland/planner${travelMonth ? `?travelMonth=${encodeURIComponent(travelMonth)}` : ""}`;
  const [activeTripId, setActiveTripId] = useState("");
  const [isAddedToPlanner, setIsAddedToPlanner] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  const cleanCourse = useMemo(
    () => ({
      ...course,
      course_name: course.course_name?.trim(),
      town: course.town?.trim(),
      region: course.region?.trim(),
      independent_guest_days: course.independent_guest_days?.trim(),
      price_range: course.price_range?.trim(),
      course_type: course.course_type?.trim(),
    }),
    [course],
  );

  useEffect(() => {
    const storedTripId = window.localStorage.getItem(plannerTripIdKey) || "";
    setActiveTripId(storedTripId);

    try {
      const existing = window.localStorage.getItem(plannerCoursesKey);
      const courses = existing ? (JSON.parse(existing) as PlannerCourse[]) : [];

      setIsAddedToPlanner(
        courses.some((existingCourse) => existingCourse.id === course.id),
      );
    } catch {
      setIsAddedToPlanner(false);
    }
  }, [course.id, plannerCoursesKey, plannerTripIdKey]);

  async function handleAddToTrip() {
    if (isSaving) return;

    if (!activeTripId) {
      window.location.href = plannerHref;
      return;
    }

    setIsSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/trips/add-course", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          trip_id: activeTripId,
          course: cleanCourse,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.details || data.error || "Could not add this course.");
        return;
      }

      const updatedCourses = Array.isArray(data.selected_courses)
        ? data.selected_courses
        : [cleanCourse];

      if (!isAddedToPlanner && typeof window !== "undefined") {
        const analyticsWindow = window as Window & {
          gtag?: (command: string, eventName: string, values: Record<string, unknown>) => void;
        };

        analyticsWindow.gtag?.("event", "course_added_to_trip", {
          country,
          trip_id: activeTripId,
          course_id: cleanCourse.id,
          course_name: cleanCourse.course_name,
          course_region: cleanCourse.region,
          course_type: cleanCourse.course_type,
          price_range: cleanCourse.price_range,
          selected_course_count: updatedCourses.length,
          add_source: "course_detail",
        });
      }

      window.localStorage.setItem(
        plannerCoursesKey,
        JSON.stringify(updatedCourses),
      );

      setIsAddedToPlanner(true);
      setMessage("Added to golf trip");
    } catch {
      setMessage("Could not add this course. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="rounded-3xl bg-emerald-50 p-4 ring-1 ring-emerald-100">
      {compact ? <details className="text-sm text-slate-600">
        <summary className="cursor-pointer font-semibold text-slate-900">Planning a golf trip?</summary>
        <p className="mt-2 leading-6">Add this course to an itinerary, then share it and vote with your group.</p>
      </details> : <>
      <h2 className="text-[17px] font-semibold text-slate-900">
        Planning a golf trip?
      </h2>

      <p className="mt-2 text-sm leading-6 text-slate-600">
        GuestPlayGolf is a free online golf trip planning platform. Add{" "}
        <strong className="font-semibold text-slate-800">
          {course.course_name}
        </strong>{" "}
        to your itinerary, compare nearby courses, share your trip and vote
        with your group.
      </p>

      <p className="mt-3 text-[13px] font-bold tracking-wide text-emerald-800">
        Plan. Share. Vote. Golf.
      </p>

      </>}
      <button
        type="button"
        onClick={handleAddToTrip}
        disabled={isSaving}
        className={`${compact ? "mt-2" : "mt-4"} w-full rounded-full px-5 py-3 text-sm font-semibold disabled:opacity-70 ${
          isAddedToPlanner
            ? "bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200"
            : "bg-emerald-800 text-white"
        }`}
      >
        {isSaving
          ? "Adding..."
          : isAddedToPlanner
            ? "Added to Golf Trip"
            : activeTripId
              ? "Add to Golf Trip"
              : "Start Free Planner"}
      </button>

      {message && (
        <p className="mt-2 text-center text-xs font-semibold text-emerald-800">
          {message}
        </p>
      )}
    </div>
  );
}
