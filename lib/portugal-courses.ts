import { cache } from 'react'
import { createClient } from '@/lib/supabase/server'
import type { Course } from '@/lib/course-explorer'
import { getPortugalSearchSummaries } from '@/lib/portugal-search-data'
import { isPortugalCourseClosed, PORTUGAL_CLOSED_LABEL } from '@/lib/portugal-visitor-info'

export const getAlgarveCourses = cache(async () => {
  const supabase = await createClient()
  const courses: Course[] = []

  for (let offset = 0; ; offset += 300) {
    const { data, error } = await supabase
      .from('courses')
      .select('id, country, course_name, town, region, holes, independent_guest_days, season, price_range, course_image, handicap_required, max_handicap, latitude, longitude, course_type')
      .eq('country', 'Portugal')
      .eq('region', 'Algarve')
      .order('course_name', { ascending: true })
      .range(offset, offset + 299)

    if (error || !data) return { courses: [] as Course[], error: true }

    courses.push(...data.map(course => isPortugalCourseClosed(course.season)
      ? { ...course, independent_guest_days: PORTUGAL_CLOSED_LABEL, price_range: null }
      : course))

    if (data.length < 300) break
  }

  const summaries = await getPortugalSearchSummaries(courses)
  return { courses: courses.map(c => ({ ...c, portugalSummary: summaries[c.id] })), error: false }
})
