import { createClient } from '@supabase/supabase-js'
import { unstable_cache } from 'next/cache'
import { summarisePortugalCourse, type PortugalTee } from './portugal-course-summary'

type Profile = { artworkUrl: string | null; tees: PortugalTee[] }

// Only the same public RPC used by course detail, without a session or service key.
// Cache the small summary per course so filtering does not refetch the whole inventory.
const fetchSummary = unstable_cache(async (id: number, holes: number | null) => {
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
  const { data, error } = await supabase.rpc('get_portugal_course_profile_v11', { p_course_id: id })
    .abortSignal(AbortSignal.timeout(3500))
  if (error) throw new Error(error.message)
  return summarisePortugalCourse(id, data as Profile | null, holes)
}, ['portugal-search-card-summary-v2'], { revalidate: 3600 })

export async function getPortugalSearchSummaries(courses: { id: number; holes?: number | null }[]) {
  const unique = [...new Map(courses.map(c => [c.id, c])).values()]
  const summaries: Record<number, ReturnType<typeof summarisePortugalCourse>> = {}
  for (let i = 0; i < unique.length; i += 12) {
    const group = unique.slice(i, i + 12)
    await Promise.all(group.map(async ({id,holes}) => {
      try {
        summaries[id] = await fetchSummary(id, holes ?? null)
      } catch {
        summaries[id] = summarisePortugalCourse(id, null)
      }
    }))
  }
  return summaries
}
