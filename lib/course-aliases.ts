// Confirmed duplicate records only. Separate courses at a shared venue are not aliases.
// Dingle: https://www.dinglelinks.com/contact/
// Lough Erne: https://www.lougherneresort.com/golf/the-courses/
const irelandCourseAliases = {
  245: 171, // Castle Hume
  246: 170, // Faldo
  259: 199, // Dingle Golf Links / Ceann Sibéal
} as const;

export const courseAliasRedirects = Object.entries(irelandCourseAliases).map(
  ([alias, canonicalId]) => ({
    source: `/courses/${alias}`,
    destination: `/courses/${canonicalId}`,
    permanent: true as const,
  }),
);

// A PostgREST IN-list, used with .not('id', 'in', ...) before limits and counts.
export const courseAliasFilter = `(${Object.keys(irelandCourseAliases).join(",")})`;

export function canonicalCourseId(courseId: number) {
  return irelandCourseAliases[courseId as keyof typeof irelandCourseAliases] ?? courseId;
}

export function courseIdForAliasSearch(query: string) {
  const name = query.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().trim().replace(/\s+/g, " ");
  return ["ceann", "ceann sibeal", "dingle golf links ceann sibeal"].includes(name) ? 199 : null;
}
