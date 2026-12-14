import { portugalCourseDifficulty, type PortugalArtwork, type PortugalTee } from "./portugal-course-summary";

const doonbegRegistry = "https://ncrdb.usga.org/courseTeeInfo?CourseID=22801";
const doonbegRows = [
  ["blue", "men", 7026, 74.7, 131],
  ["gold", "men", 6427, 71.6, 126],
  ["white", "men", 5992, 69.4, 124],
  ["red", "women", 5273, 72.3, 123],
  ["green", "women", 4729, 68.8, 114],
] as const;
const tees: PortugalTee[] = doonbegRows.map(([tee, gender, yards, rating, slope]) => ({
  tee, gender, rating, slope, routing: "Championship links", holes: 18, par: 72, distance: yards * 0.9144,
}));
const artwork: PortugalArtwork = { url: "/course-art/ireland-doonbeg-v1.webp", width: 1536, height: 1024 };
const doonbeg = { artwork, source: doonbegRegistry, defaultTee: "gold", tees, par: 72, difficulty: portugalCourseDifficulty(tees[1]) };

export function irelandCourseCollection(id: number) {
  return id === 99 ? doonbeg : null;
}
