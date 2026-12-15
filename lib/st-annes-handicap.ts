const ST_ANNES_ID = 119;
const PUBLISHED_LIMITS = "28 men / 36 women";

export function stAnnesHandicapLabel(courseId: number, stored: unknown) {
  return courseId === ST_ANNES_ID && stored === PUBLISHED_LIMITS
    ? PUBLISHED_LIMITS
    : null;
}

// The existing numeric filter does not ask which of the club's two limits applies.
// Show the course where either published limit can match; keep both limits visible.
export function handicapMaxForSearch(courseId: number, value: unknown) {
  if (stAnnesHandicapLabel(courseId, value)) return 36;
  return typeof value === "number" ? value : Number(value);
}
