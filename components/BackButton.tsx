"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { consumeCourseReturnTo } from "@/lib/course-navigation";

type BackButtonProps = {
  fallbackHref: string;
  courseId: number;
  className?: string;
  preferPortugalSearchReturn?: boolean;
  children: ReactNode;
};

function isPortugalSearchReturn(href: string) {
  try {
    const target = new URL(href, window.location.origin);
    if (target.origin !== window.location.origin || !target.search) return false;
    return target.pathname === "/golf-courses-algarve" ||
      (target.pathname === "/results" &&
        target.searchParams.get("country")?.trim().toLowerCase() === "portugal" &&
        target.searchParams.get("source") !== "planner" &&
        target.searchParams.get("planner") !== "true");
  } catch {
    return false;
  }
}

export default function BackButton({
  fallbackHref,
  courseId,
  className,
  preferPortugalSearchReturn = false,
  children,
}: BackButtonProps) {
  const router = useRouter();

  function handleClick() {
    const rememberedReturnTo = consumeCourseReturnTo(courseId);
    if (rememberedReturnTo) {
      // The unfiltered entry from the app router can be older than the
      // current filter snapshot. A history length is not a destination.
      if (preferPortugalSearchReturn && isPortugalSearchReturn(rememberedReturnTo)) {
        // Load the saved URL itself; the router can reuse a cached, unfiltered
        // server payload even when the requested search parameters are right.
        window.location.replace(rememberedReturnTo);
        return;
      }
      if (window.history.length > 1) {
        router.back();
      } else {
        router.replace(rememberedReturnTo);
      }
      return;
    }

    try {
      if (document.referrer && new URL(document.referrer).origin === window.location.origin) {
        router.back();
        return;
      }
    } catch {
      // Use the safe country-level destination for an invalid referrer.
    }

    router.replace(fallbackHref);
  }

  return (
    <button type="button" onClick={handleClick} className={className}>
      {children}
    </button>
  );
}
