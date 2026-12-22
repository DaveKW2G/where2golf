export type PortugalTee = {
  tee: string
  gender: string
  routing: string
  holes: number | null
  par: number | null
  slope: number | null
  rating: number | null
  distance: number | null
}

export type PortugalArtwork = {
  url: string
  width: number
  height: number
  crop?: { x: number; y: number; width: number; height: number }
}

export type PortugalCourseSummary = {
  artwork: PortugalArtwork | null
  par: number | null
  difficulty: number | null
}

const legacyTiles: Record<number, [number, number]> = {
  489: [14, 34], 490: [323, 34], 491: [629, 34], 492: [935, 34], 486: [1239, 34],
  487: [14, 522], 474: [323, 522], 475: [629, 522], 485: [935, 522], 467: [1239, 522],
}
const batchIds = [
  445, 446, 447, 448, 449, 450, 451, 452, 453, 454, 455, 456, 457, 458, 459, 460,
  461, 462, 463, 464, 465, 466, 468, 469, 470, 471, 472, 473, 476, 477, 478, 479,
  480, 481, 482, 483, 484, 488, 493, 494,
]

export function portugalCourseArtwork(id: number, url?: string | null): PortugalArtwork | null {
  if (id === 492) return { url: '/course-art/laguna-v2.webp', width: 1152, height: 768 }
  if (!url) return null
  const i = batchIds.indexOf(id)
  if (i >= 0 && /^\/course-art\/portugal-batch-\d+\.png$/.test(url)) {
    return { url, width: 1536, height: 1024, crop: { x: (i % 2) * 768, y: (Math.floor(i / 2) % 2) * 512, width: 768, height: 512 } }
  }
  const tile = legacyTiles[id]
  if (tile && url === '/course-art/algarve-stickers.webp') {
    return { url, width: 1536, height: 1024, crop: { x: tile[0], y: tile[1] + 106, width: 280, height: 250 } }
  }
  return null
}

export function portugalCourseDifficulty(tee: PortugalTee | undefined) {
  if (!tee || !tee.holes || tee.slope == null || tee.rating == null || tee.par == null) return null
  const holes = tee.holes === 9 ? 9 : 18
  // Do not calculate a nine-hole difficulty from a published two-loop WHS rating/par.
  if (holes === 9 && (tee.rating >= 50 || tee.par >= 50)) return null
  const relative = (holes * tee.slope / 113 + tee.rating - tee.par - holes) * (18 / tee.holes)
  return relative < -4 ? 1 : relative < -1 ? 2 : relative < 2 ? 3 : relative < 5 ? 4 : 5
}

export function summarisePortugalCourse(id: number, profile: { artworkUrl: string | null; tees: readonly PortugalTee[] } | null, holes?: number | null): PortugalCourseSummary {
  const tees = (profile?.tees ?? []).filter(t => !holes || t.holes === holes)
  const routeTees = tees.filter(t => t.routing === tees[0]?.routing)
  const men = routeTees.filter(t => t.gender === 'men')
  const rows = men.length ? men : routeTees.filter(t => t.gender === 'unspecified')
  const active = rows.find(t => t.tee === 'yellow') ?? rows[0]
  return {
    artwork: portugalCourseArtwork(id, profile?.artworkUrl),
    par: active?.par ?? routeTees[0]?.par ?? null,
    difficulty: portugalCourseDifficulty(active),
  }
}
