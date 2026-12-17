// Canonical course IDs with golf-linked overnight accommodation on the same
// estate, directly adjoining the course, or offered by the golf resort itself.
// A package or bundled round is not required; ordinary nearby hotels don't qualify.
// Reuse this list for discovery.
const stayAndPlayIds = new Set([
  88, 89, 90, 91, 92, 93, 94, 99, 100, 103, 104, 109, 110, 112, 115, 116,
  125, 127, 150, 152, 153, 155, 156, 158, 162, 163, 170, 171, 174, 177,
  190, 191, 192, 204, 235, 250, 258, 262, 269, 276, 283, 284, 291, 292, 293,
  308, 326, 327, 329, 334, 335, 343, 370, 394, 397, 398, 425, 426, 435, 441,
]);

export function hasIrelandStayAndPlay(courseId: number): boolean {
  return stayAndPlayIds.has(courseId);
}
