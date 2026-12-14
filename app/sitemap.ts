import { courseAliasFilter } from "@/lib/course-aliases";
import type { MetadataRoute } from 'next'
import { createClient } from '@/lib/supabase/server'
import publicPages from './sitemap-pages.json'
import irelandFees from '@/lib/ireland-course-fees.json'

// Release date of the visitor-rate content, not the date the sitemap is read.
const irelandPricingRelease = new Date('2026-12-14T00:00:00Z')
const changedIrelandCourses = new Set(Object.entries(irelandFees).filter(([, fee]) =>
  !fee.held && (fee.examples.length || fee.extras.length || fee.slots.some(rows => rows.length))
).map(([id]) => id))
const changedIrelandGuides = new Set(['/ireland', '/golf-green-fees-ireland', '/links-golf-ireland', '/golf-near-dublin', '/golf-near-cork', '/golf-near-galway', '/golf-near-belfast', '/golf-near-adare-manor'])

// New course uploads appear on the next sitemap request.
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://guestplaygolf.com'
  const supabase = await createClient()
  const entries: MetadataRoute.Sitemap = publicPages.map((route) => ({
    url: route === '/' ? baseUrl : `${baseUrl}${route}`,
    ...(changedIrelandGuides.has(route) ? { lastModified: irelandPricingRelease } : {}),
    changeFrequency: 'weekly',
    priority: route === '/' ? 1 : ['/ireland', '/switzerland'].includes(route) ? 0.9 : 0.7,
  }))
  // Paginate below the database limit; fail rather than serve incomplete results.
  const pageSize = 300
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await supabase
      .from('courses')
      .select('id, updated_at')
      .not("id", "in", courseAliasFilter)
      .order('id', { ascending: true })
      .range(offset, offset + pageSize - 1)
    if (error || !data) throw new Error('Unable to load courses for sitemap')
    for (const course of data) {
      const old = course.updated_at ? new Date(course.updated_at) : undefined
      const modified = changedIrelandCourses.has(String(course.id)) && (!old || Number.isNaN(old.getTime()) || old < irelandPricingRelease) ? irelandPricingRelease : old
      entries.push({
        url: `${baseUrl}/courses/${encodeURIComponent(String(course.id))}`,
        ...(modified && !Number.isNaN(modified.getTime()) ? { lastModified: modified } : {}),
        changeFrequency: 'monthly',
        priority: 0.6,
      })
    }
    if (data.length < pageSize) break
  }
  return entries
}
