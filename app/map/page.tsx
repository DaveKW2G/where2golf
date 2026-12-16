import { handicapMaxForSearch } from '../../lib/st-annes-handicap'
import { irelandVisitorClosure } from "@/lib/ireland-course-calendar";
import { IrelandRateTypeFrom } from "@/lib/ireland-rate-filter";
import { irelandSearchRate } from "@/lib/ireland-search-rate";
import { courseDiscoveryFilter, courseIdForAliasSearch } from "@/lib/course-aliases";
import { getPortugalSearchPrices } from '@/lib/portugal-search-data'
import { travelMonth } from '@/lib/portugal-travel-month'
import { isPortugalCourseClosed } from '@/lib/portugal-visitor-info'
import { createClient } from '../../lib/supabase/server'
import CourseMapLoader from '../../components/CourseMapLoader'

function toRad(value: number) {
  return (value * Math.PI) / 180
}

function getDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const earthRadiusKm = 6371

  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2)

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return earthRadiusKm * c
}

async function geocodePlace(place: string, country: string) {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
        `${place}, ${country}`
      )}`,
      {
        headers: {
          'User-Agent': 'GuestPlayGolf/1.0',
        },
        cache: 'no-store',
      }
    )

    if (!response.ok) return null

    const data = await response.json()

    if (!data || data.length === 0) return null

    return {
      lat: Number(data[0].lat),
      lng: Number(data[0].lon),
    }
  } catch {
    return null
  }
}

function normaliseCountry(country?: string) {
  if (!country) return null
  return country.toLowerCase()
}

export default async function MapPage({
  searchParams,
}: {
  searchParams: Promise<any>
}) {
  const params = await searchParams
  const supabase = await createClient()

  const selectedCountry = normaliseCountry(params.country || params.source)
  const month = selectedCountry === 'portugal' ? travelMonth(params.travelMonth) : ''

  const irelandMonth = selectedCountry === 'ireland' ? travelMonth(params.travelMonth) : ''
  const rateType = selectedCountry === 'ireland' ? IrelandRateTypeFrom(typeof params.rateType === "string" ? params.rateType : null) : ''
  let userLat = params.lat ? Number(params.lat) : null
  let userLng = params.lng ? Number(params.lng) : null
  const radius = params.radius ? Number(params.radius) : null

  const countryName =
    selectedCountry === 'ireland'
      ? 'Ireland'
      : selectedCountry === 'portugal'
      ? 'Portugal'
      : selectedCountry === 'switzerland'
      ? 'Switzerland'
      : 'Switzerland'

  if ((userLat == null || userLng == null) && params.where) {
    const geocoded = await geocodePlace(params.where, countryName)
    if (geocoded) {
      userLat = geocoded.lat
      userLng = geocoded.lng
    }
  }

  const selectedHandicap =
    params.handicap && params.handicap !== 'N/A'
      ? Number(params.handicap)
      : null

  const countryTimeZone = selectedCountry === 'ireland'
    ? 'Europe/Dublin'
    : selectedCountry === 'portugal'
      ? 'Europe/Lisbon'
      : 'Europe/Zurich'

  const localWeekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    timeZone: countryTimeZone,
  }).format(new Date())

  const isWeekendToday = localWeekday === 'Sat' || localWeekday === 'Sun'

  let query = supabase.from('courses').select('*').not('id', 'in', courseDiscoveryFilter)

  if (selectedCountry) {
    query = query.ilike('country', selectedCountry)
  }

  if (params.search) {
    const aliasCourseId = courseIdForAliasSearch(params.search)
    query = aliasCourseId === null
      ? query.ilike('search_text', `%${params.search.toLowerCase()}%`)
      : query.eq('id', aliasCourseId)
  }

  if (params.today === 'true') {
    query = query.in(
      'independent_guest_days',
      isWeekendToday ? ['Weekend', 'Everyday'] : ['Weekdays', 'Everyday']
    )
  }

  if (params.region) query = query.eq('region', params.region)

  if (params.courseType) {
    query = query.ilike('course_type', params.courseType)
  }

  if (params.guestPlay === 'Weekend') {
    query = query.in('independent_guest_days', ['Weekend', 'Everyday'])
  } else if (params.guestPlay === 'Weekdays') {
    query = query.in('independent_guest_days', ['Weekdays', 'Everyday'])
  } else if (params.guestPlay === 'Everyday') {
    query = query.eq('independent_guest_days', 'Everyday')
  } else if (params.guestPlay === 'Limited Access') {
    query = query.in('independent_guest_days', ['Limited Access', 'Limited'])
  }

  if (params.holes) query = query.eq('holes', Number(params.holes))
  if (params.season) query = query.eq('season', params.season)

  if (params.handicap === 'N/A') {
    query = query.eq('handicap_required', false)
  }

  if (params.price && !month && !rateType) query = query.eq('price_range', params.price)

  const { data: courses } = await query

  let filteredCourses = courses || []
  if (params.today === 'true') filteredCourses = filteredCourses.filter(c=>c.country?.toLowerCase() !== 'ireland' || !irelandVisitorClosure(c.id))
  if (rateType) filteredCourses = filteredCourses.flatMap(c=>{
    const rate=irelandSearchRate(c.id,rateType,irelandMonth,params.price,params.rateCurrency)
    return rate ? [{...c, matchedRate: rate.label+": "+rate.band, travelMonth:irelandMonth}] : []
  })

  if (params.handicap === 'N/A') {
    filteredCourses = filteredCourses.filter(
      (course: any) => course.handicap_required === false
    )
  }

  if (selectedHandicap != null && !Number.isNaN(selectedHandicap)) {
    filteredCourses = filteredCourses.filter((course: any) => {
      if (course.handicap_required === false) {
        return true
      }

      const maxHandicap = handicapMaxForSearch(course.id, course.max_handicap)

      return !Number.isNaN(maxHandicap) && maxHandicap >= selectedHandicap
    })
  }

  if (filteredCourses.length > 0 && userLat != null && userLng != null) {
    filteredCourses = filteredCourses.map((course: any) => {
      let distance: number | undefined

      if (course.latitude != null && course.longitude != null) {
        distance = getDistanceKm(
          userLat,
          userLng,
          course.latitude,
          course.longitude
        )
      }

      return { ...course, distance }
    })

    if (radius && !Number.isNaN(radius)) {
      filteredCourses = filteredCourses.filter(
        (c: any) => c.distance != null && c.distance <= radius
      )
    }
  }

  if (month && params.price) {
    filteredCourses = (await getPortugalSearchPrices(filteredCourses, [month])).filter(course =>
      !isPortugalCourseClosed(course.season) && course.portugalPrices?.[month]?.bands.includes(params.price)
    )
  }

  return (
    <div className="h-screen w-full">
      <CourseMapLoader courses={filteredCourses} />
    </div>
  )
}
