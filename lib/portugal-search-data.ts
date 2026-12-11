import { createClient } from '@supabase/supabase-js'
import { unstable_cache } from 'next/cache'
import { summarisePortugalCourse, type PortugalTee } from './portugal-course-summary'

import { portugalTravelCalendar } from './portugal-travel-month'
import type { PortugalFee } from './portugal-visitor-info'

type Profile = { artworkUrl: string | null; tees: PortugalTee[]; fees?: PortugalFee[] }

// Only the same public RPC used by course detail, without a session or service key.
// Cache the small summary per course so filtering does not refetch the whole inventory.
const fetchSummary = unstable_cache(async (id: number, holes: number | null) => {
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
  const { data, error } = await supabase.rpc('get_portugal_course_profile_v11', { p_course_id: id })
    .abortSignal(AbortSignal.timeout(3500))
  if (error) throw new Error(error.message)
  const profile = data as Profile | null
  return { summary: summarisePortugalCourse(id, profile, holes), fees: profile?.fees ?? [] }
}, ['portugal-search-card-summary-v3'], { revalidate: 3600 })

type Course = { id: number; holes?: number | null };

async function getPortugalSearchData(courses: Course[], months: string[]) {
  const unique = [...new Map(courses.map(c => [c.id, c])).values()]
  const summaries: Record<number, ReturnType<typeof summarisePortugalCourse>> = {}
  const calendars: Record<number, ReturnType<typeof portugalTravelCalendar>> = {}
  for (let i = 0; i < unique.length; i += 12) {
    const group = unique.slice(i, i + 12)
    await Promise.all(group.map(async ({id,holes}) => {
      try {
        const { summary, fees } = await fetchSummary(id, holes ?? null)
        summaries[id] = summary
        if (months.length && fees.length) calendars[id] = portugalTravelCalendar(fees, holes, months)
      } catch {
        summaries[id] = summarisePortugalCourse(id, null)
      }
    }))
  }
  return { summaries, calendars }
}

export async function getPortugalSearchSummaries(courses: Course[]) {
  return (await getPortugalSearchData(courses, [])).summaries
}

export async function getPortugalSearchPrices<T extends Course>(courses: T[], months: string[]) {
  const { summaries, calendars } = await getPortugalSearchData(courses, months)
  return courses.map(course => ({ ...course, portugalSummary: summaries[course.id], portugalPrices: calendars[course.id] }))
}
