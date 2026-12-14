import { irelandVerifiedVisitorProfile } from "./ireland-visitor-profiles";
import { rosslareOldHandicapTables } from "./rosslare-old-visitor";
import { portugalCourseDifficulty, type PortugalArtwork, type PortugalTee } from "./portugal-course-summary";

type CollectionJurisdiction = "ireland" | "northern-ireland";

type TeeRow = readonly [tee: string, gender: string, yards: number | null, rating: number, slope: number];
const ratingRows = (rows: readonly TeeRow[], par: number): PortugalTee[] => rows.map(([tee, gender, yards, rating, slope]) => ({
  tee, gender, rating, slope, routing: "Championship links", holes: 18, par, distance: yards == null ? null : yards * 0.9144,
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
  ratingsSourceLabel?: string;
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
    artwork: { url: `/course-art/ireland-${slug}-${id === 112 ? "v2" : "v1"}.webp`, width: 1536, height: 1024 },
    source: `https://ncrdb.usga.org/courseTeeInfo?CourseID=${registryId}`,
    jurisdiction, par, defaultTee, tees,
    difficulty: portugalCourseDifficulty(tees.find(t => t.gender === "men" && t.tee === defaultTee)),
  }};
}

const rosslareOldTees = [
  ["blue","men",null,72.8,131,72],
  ["white","men",6549,72.0,127,72],
  ["green","men",6246,70.6,124,72],
  ["red","men",5659,67.1,115,68],
  ["green","women",6246,76.5,135,75],
  ["red","women",5659,73.0,126,73],
] as const;
const rosslareRatedTees = rosslareOldTees.map(([tee,gender,yards,rating,slope,par])=>({
  tee,gender,rating,slope,par,routing:"Old Course",holes:18,distance:yards==null ? null : yards*0.9144,
}));
pilots[201] = {county:"wexford",course:{
  artwork:{url:"/course-art/ireland-rosslare-old-v1.webp",width:1536,height:1024},source:rosslareOldHandicapTables,
  ratingsSourceLabel:"Club handicap tables.",jurisdiction:"ireland",par:72,defaultTee:"white",tees:rosslareRatedTees,
  difficulty:portugalCourseDifficulty(rosslareRatedTees.find(tee=>tee.gender==="men"&&tee.tee==="white")),
}};
export function irelandCourseCollection(id: number, region?: string | null) {
  const county = region?.trim().toLowerCase().replace(/^(county\s+|co\.?\s+)/, "");
  const verified=irelandVerifiedVisitorProfile(id,region??null);
  if (verified) {
    const tees=verified.tees.map(([tee,gender,yards,rating,slope,par])=>({
      tee,gender,rating,slope,par,routing:verified.routing,holes:verified.holes,distance:yards===null?null:yards*0.9144,
    }));
    return {
      artwork:verified.artwork,source:verified.ratingsSource,ratingsSourceLabel:verified.ratingsSourceLabel,
      jurisdiction:verified.jurisdiction,par:verified.par,defaultTee:verified.defaultTee,tees,
      difficulty:portugalCourseDifficulty(tees.find(tee=>tee.gender==="men"&&tee.tee===verified.defaultTee)),
    };
  }
  const pilot = pilots[id];
  return pilot?.county === county ? pilot?.course ?? null : null;
}
