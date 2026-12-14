import { portugalCourseDifficulty, type PortugalArtwork, type PortugalTee } from "./portugal-course-summary";

type CollectionJurisdiction = "ireland" | "northern-ireland";

type TeeRow = readonly [tee: string, gender: string, yards: number, rating: number, slope: number];
const ratingRows = (rows: readonly TeeRow[], par: number): PortugalTee[] => rows.map(([tee, gender, yards, rating, slope]) => ({
  tee, gender, rating, slope, routing: "Championship links", holes: 18, par, distance: yards * 0.9144,
}));

const doonbegRows = [
  ["blue", "men", 7026, 74.7, 131],
  ["gold", "men", 6427, 71.6, 126],
  ["white", "men", 5992, 69.4, 124],
  ["red", "women", 5273, 72.3, 123],
  ["green", "women", 4729, 68.8, 114],
] as const;
const countyDownRows = [
  ["blue", "men", 7206, 75.9, 145],
  ["yellow", "men", 6651, 73.5, 134],
] as const;

export type IrelandCourseCollection = {
  artwork: PortugalArtwork;
  source: string;
  defaultTee: string;
  jurisdiction: CollectionJurisdiction;
  par: number;
  tees: PortugalTee[];
  difficulty: number | null;
};

const pilots: Record<number, { county: string; course: IrelandCourseCollection }> = {};
for (const [id, county, jurisdiction, slug, registryId, defaultTee, par, rows] of [
  [99, "clare", "ireland", "doonbeg", 22801, "gold", 72, doonbegRows],
  [112, "down", "northern-ireland", "rcd", 27132, "yellow", 71, countyDownRows],
] as const) {
  const tees = ratingRows(rows, par);
  pilots[id] = { county, course: {
    artwork: { url: `/course-art/ireland-${slug}-v1.webp`, width: 1536, height: 1024 },
    source: `https://ncrdb.usga.org/courseTeeInfo?CourseID=${registryId}`,
    jurisdiction, par, defaultTee, tees,
    difficulty: portugalCourseDifficulty(tees.find(t => t.gender === "men" && t.tee === defaultTee)),
  }};
}

export function irelandCourseCollection(id: number, region?: string | null) {
  const county = region?.trim().toLowerCase().replace(/^(county\s+|co\.?\s+)/, "");
  const pilot = pilots[id];
  return pilot?.county === county ? pilot?.course ?? null : null;
}
