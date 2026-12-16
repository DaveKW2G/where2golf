const VERIFIED_SPLIT_LIMITS: Readonly<Record<number, string>> = {
  119: "28 men / 36 women",
  236: "28 men / 36 women",
  238: "28 men / 36 women",
  103: "24 men / 36 women",
};

export function stAnnesHandicapLabel(courseId: number, stored: unknown) {
  const published = VERIFIED_SPLIT_LIMITS[courseId];
  return published && stored === published
    ? published
    : null;
}

// The existing numeric filter does not ask which of the club's two limits applies.
// Show the course where either published limit can match; keep both limits visible.
export function handicapMaxForSearch(courseId: number, value: unknown) {
  if (stAnnesHandicapLabel(courseId, value)) return 36;
  return typeof value === "number" ? value : Number(value);
}
