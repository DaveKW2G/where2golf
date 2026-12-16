'use client'

import { stAnnesHandicapLabel } from '@/lib/st-annes-handicap'
import { isPortugalCourseClosed, PORTUGAL_CLOSED_LABEL } from '@/lib/portugal-visitor-info'

import Link from 'next/link'
import { irelandVerifiedCompactBand, irelandVerifiedVisitorProfile } from '@/lib/ireland-visitor-profiles'
import { irelandCourseCollection } from '@/lib/ireland-course-collection'
import IrelandCourseArt, { hasIrelandCourseIllustration } from '@/components/IrelandCourseArt'
import { irelandClosureDate, irelandMonthPrice, irelandVisitorClosure } from '@/lib/ireland-course-calendar'
import { irelandCardSummary, irelandCardTone } from '@/lib/ireland-card-summary'
import PortugalSearchCardArt from '@/components/PortugalSearchCardArt'
import type { PortugalCourseSummary } from '@/lib/portugal-course-summary'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { travelBandLabel, travelMonthLabel, travelPriceNote, type TravelPrice } from '@/lib/portugal-travel-month'
import { rememberCourseReturnTo } from '@/lib/course-navigation'

interface CourseCardProps {
  id: number
  country?: string
  course_name: string
  town: string
  region: string
  holes?: number
  independent_guest_days?: string
  season?: string
  price_range?: string
  course_type?: string
  course_image?: string
  distance?: number
  latitude?: number
  longitude?: number
  max_handicap?: number
  userLat?: number | null
  userLng?: number | null
  searchParams?: Record<string, string | string[] | undefined>

  portugalSummary?: PortugalCourseSummary
  portugalTravel?: { month: string; price?: TravelPrice }

  portugalPlannerFooter?: ReactNode
  displayOnly?: boolean
  viewOnly?: boolean
  irelandTravelMonth?: string
  irelandSelectedRate?: {label: string; band: string; period?: string}
}

type PlannerCourse = {
  id: number
  course_name: string
  town: string
  region: string
  holes?: number
  independent_guest_days?: string
  price_range?: string
  course_type?: string
  course_image?: string
  distance?: number
  latitude?: number
  longitude?: number
  max_handicap?: number
}

const genericPlannerCoursesKey = 'guestplaygolf_planner_courses'
const genericPlannerTripIdKey = 'guestplaygolf_trip_id'
const switzerlandPlannerCoursesKey = 'guestplaygolf_switzerland_planner_courses'
const switzerlandPlannerTripIdKey = 'guestplaygolf_switzerland_trip_id'

function isLikelyOpenToday(guestPlay?: string): boolean {
  const today = new Date()
  const month = today.getMonth() + 1
  const day = today.getDay()

  if (month <= 2 || month === 12) return false

  const isWeekend = day === 0 || day === 6

  if (guestPlay === 'Everyday') return true
  if (isWeekend && guestPlay === 'Weekend') return true
  if (!isWeekend && guestPlay === 'Weekdays') return true

  return false
}

function getSingleParam(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0]
  return value
}

function getCountryFromParams(
  country?: string,
  searchParams?: Record<string, string | string[] | undefined>
) {
  const paramCountry = getSingleParam(searchParams?.country)

  if (country) return country.toLowerCase()
  if (paramCountry) return paramCountry.toLowerCase()

  return ''
}

function getPlannerStorageKeys(countryValue: string) {
  if (countryValue === 'switzerland') {
    return {
      coursesKey: switzerlandPlannerCoursesKey,
      tripIdKey: switzerlandPlannerTripIdKey,
    }
  }

  if (countryValue === 'portugal') {
    return {
      coursesKey: 'guestplaygolf_portugal_planner_courses',
      tripIdKey: 'guestplaygolf_portugal_trip_id',
    }
  }

  return {
    coursesKey: genericPlannerCoursesKey,
    tripIdKey: genericPlannerTripIdKey,
  }
}

function getPlannerBasePath(countryValue: string) {
  if (countryValue === 'switzerland') return '/switzerland/planner'
  if (countryValue === 'portugal') return '/portugal/planner'
  return '/ireland/planner'
}

function getPlannerHref(countryValue: string, tripId?: string | null, month?: string) {
  const basePath = getPlannerBasePath(countryValue)
  const params = new URLSearchParams()
  if (isValidTripId(tripId || null)) params.set('tripId', tripId!)
  if ((countryValue === 'portugal' || countryValue === 'ireland') && month) params.set('travelMonth', month)
  return `${basePath}${params.size ? `?${params}` : ''}`
}

function getAccessLabel(access?: string, useVisitorTerminology?: boolean) {
  if (!access) return null

  const cleanAccess = access.trim()

  if (cleanAccess === 'Limited Access' || cleanAccess === 'Limited') {
    return useVisitorTerminology ? 'Limited Visitor Access' : 'Limited Guest Access'
  }

  if (cleanAccess === 'Resort') {
    return 'Resort Access'
  }

  if (useVisitorTerminology) {
    if (cleanAccess === 'Everyday') return 'Visitors Everyday'
    if (cleanAccess === 'Weekdays') return 'Visitors Weekdays'
    if (cleanAccess === 'Weekend') return 'Visitors Weekend'

    if (cleanAccess.startsWith('Guests ')) {
      return cleanAccess.replace('Guests', 'Visitors')
    }

    return `Visitors ${cleanAccess}`
  }

  if (cleanAccess === 'Everyday') return 'Guests Everyday'
  if (cleanAccess === 'Weekdays') return 'Guests Weekdays'
  if (cleanAccess === 'Weekend') return 'Guests Weekend'

  if (cleanAccess.startsWith('Guests ')) {
    return cleanAccess
  }

  return `Guests ${cleanAccess}`
}

function shouldShowIrelandHandicap(maxHandicap?: number) {
  if (maxHandicap === undefined || maxHandicap === null) return false
  return maxHandicap > 0 && maxHandicap < 54
}

function isValidTripId(value: string | null) {
  return Boolean(value && value !== 'undefined' && value !== 'null')
}

export default function CourseCard({
  id,
  country,
  course_name,
  town,
  region,
  holes,
  independent_guest_days,
  season,
  price_range,
  course_type,
  course_image,
  distance,
  latitude,
  longitude,
  max_handicap,
  searchParams,
  portugalSummary,
  portugalTravel,
  portugalPlannerFooter,
  displayOnly = false,
  viewOnly = false,
  irelandTravelMonth,
  irelandSelectedRate,
}: CourseCardProps) {
  const stAnnesLimits = stAnnesHandicapLabel(id, max_handicap)
  const [isAddedToPlanner, setIsAddedToPlanner] = useState(false)
  const [isSavingToPlanner, setIsSavingToPlanner] = useState(false)
  const [plannerSaveError, setPlannerSaveError] = useState('')
  const [hasActiveTrip, setHasActiveTrip] = useState(false)
  const [storedTripIdState, setStoredTripIdState] = useState<string | null>(null)

  // Carry a return destination for people while keeping the course page's
  // canonical URL clean for search engines.
  const detailParams = new URLSearchParams()
  for (const [key, value] of Object.entries(searchParams || {})) {
    if (typeof value === 'string' && value.trim()) detailParams.set(key, value)
    else if (Array.isArray(value)) value.filter(Boolean).forEach(item => detailParams.append(key, item))
  }
  const monthHref = irelandTravelMonth ? `?travelMonth=${encodeURIComponent(irelandTravelMonth)}` : ""
  const href = `/courses/${id}${monthHref}`
  const handleCourseClick = () =>
    rememberCourseReturnTo(id, detailParams.get('returnTo') || undefined)

  const countryValue = getCountryFromParams(country, searchParams)
  const isIreland = countryValue === 'ireland'
  const isPortugal = countryValue === 'portugal'
  const portugalClosed = isPortugal && isPortugalCourseClosed(season)
  const isSwitzerland = countryValue === 'switzerland'
  const isPlannerCountry = isIreland || isSwitzerland || isPortugal
  const plannerStorageKeys = getPlannerStorageKeys(countryValue)
  const isPlannerMode = getSingleParam(searchParams?.planner) === 'true'
  const urlTripId = getSingleParam(searchParams?.tripId)
  const activeTripIdForLink = urlTripId || storedTripIdState
  const plannerHref = getPlannerHref(countryValue, activeTripIdForLink, portugalTravel?.month || irelandTravelMonth)

  const closure = isIreland ? irelandVisitorClosure(id, irelandTravelMonth) : null
  const verifiedVisitor = isIreland ? irelandVerifiedVisitorProfile(id,region??null) : null;
  const accessLabel = portugalClosed ? PORTUGAL_CLOSED_LABEL
    : closure ? (verifiedVisitor?.pendingReopening?.notice ? "Redevelopment closure" : (id===99 || verifiedVisitor) && !closure.full ? "Partial month closure" : "Closed through " + irelandClosureDate(closure.through))
    : isIreland && id === 103 ? "Seasonal visitor access"
    : getAccessLabel(independent_guest_days, isIreland || isPortugal)

  const plannerCourse: PlannerCourse = useMemo(
    () => ({
      id,
      course_name: course_name?.trim(),
      town: town?.trim(),
      region: region?.trim(),
      holes,
      independent_guest_days: independent_guest_days?.trim(),
      price_range: price_range?.trim(),
      course_type: course_type?.trim(),
      course_image,
      distance,
      latitude,
      longitude,
      max_handicap,
    }),
    [
      id,
      course_name,
      town,
      region,
      holes,
      independent_guest_days,
      price_range,
      course_type,
      course_image,
      distance,
      latitude,
      longitude,
      max_handicap,
    ]
  )

  useEffect(() => {
    try {
      const storedTripId = window.localStorage.getItem(plannerStorageKeys.tripIdKey)
      const activeTripId = urlTripId || storedTripId
      const existing = window.localStorage.getItem(plannerStorageKeys.coursesKey)
      const courses = existing ? (JSON.parse(existing) as PlannerCourse[]) : []

      setStoredTripIdState(storedTripId)
      setHasActiveTrip(isValidTripId(activeTripId))
      setIsAddedToPlanner(courses.some((course) => course.id === id))
    } catch {
      setStoredTripIdState(null)
      setHasActiveTrip(false)
      setIsAddedToPlanner(false)
    }
  }, [id, urlTripId])

  async function handleAddToPlanner() {
    if (isSavingToPlanner) return

    setPlannerSaveError('')
    setIsSavingToPlanner(true)

    try {
      const storedTripId = window.localStorage.getItem(plannerStorageKeys.tripIdKey)
      const activeTripId = urlTripId || storedTripId

      if (!isValidTripId(activeTripId)) {
        setPlannerSaveError('Start a trip first to save this course.')
        setIsAddedToPlanner(false)
        setHasActiveTrip(false)
        return
      }

      window.localStorage.setItem(plannerStorageKeys.tripIdKey, activeTripId!)
      setStoredTripIdState(activeTripId!)
      setHasActiveTrip(true)

      const response = await fetch('/api/trips/add-course', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          trip_id: activeTripId,
          course: plannerCourse,
        }),
      })

      const responseData = await response.json()

      if (!response.ok) {
        setPlannerSaveError(
          responseData.details ||
            responseData.error ||
            'Course was not synced to your trip.'
        )
        setIsAddedToPlanner(false)
        return
      }

      const syncedCourses = Array.isArray(responseData.selected_courses)
        ? responseData.selected_courses
        : []

      if (
        !isAddedToPlanner &&
        typeof window !== 'undefined'
      ) {
        const analyticsWindow = window as Window & {
          gtag?: (command: string, eventName: string, values: Record<string, unknown>) => void
        }

        analyticsWindow.gtag?.('event', 'course_added_to_trip', {
            country: countryValue,
            trip_id: activeTripId,
            course_id: plannerCourse.id,
            course_name: plannerCourse.course_name,
            course_region: plannerCourse.region,
            course_type: plannerCourse.course_type,
            price_range: plannerCourse.price_range,
            selected_course_count: syncedCourses.length,
            add_source: 'course_card',
          })
      }

      window.localStorage.setItem(plannerStorageKeys.coursesKey, JSON.stringify(syncedCourses))
      setIsAddedToPlanner(syncedCourses.some((course: PlannerCourse) => course.id === id))
      window.dispatchEvent(new Event('guestplaygolf-planner-courses-updated'))
    } catch {
      setPlannerSaveError('Could not add this course. Please try again.')
      setIsAddedToPlanner(false)
    } finally {
      setIsSavingToPlanner(false)
    }
  }

  if (isPortugal || isIreland) {
    const irelandInfo = isIreland ? irelandCardSummary(id) : null
    const collection = isIreland ? irelandCourseCollection(id, region) : null
    const travelPrice = portugalTravel?.price
    const irelandPrice = isIreland && irelandTravelMonth ? irelandMonthPrice(id, irelandTravelMonth) : null
    const displayedBand = irelandPrice ? irelandPrice.band : verifiedVisitor ? irelandVerifiedCompactBand(verifiedVisitor) : portugalTravel ? (travelPrice ? travelBandLabel(travelPrice) : null) : price_range
    const facts = [
      holes ? `${holes} holes` : null,
      (portugalSummary?.par ?? collection?.par ?? irelandInfo?.par) ? `Par ${portugalSummary?.par ?? collection?.par ?? irelandInfo?.par}` : null,
      course_type,
    ].filter(Boolean).join(" · ")
    const difficulty = portugalSummary?.difficulty ?? collection?.difficulty
    const action = "inline-flex min-h-11 items-center justify-center gap-1 rounded-lg px-2 py-2 text-center text-xs font-semibold no-underline sm:px-3"
    const secondary = `${action} border border-emerald-900/10 bg-[#f4f7f1] text-emerald-900 hover:bg-emerald-50`
    const primary = `${action} bg-emerald-900 text-white hover:bg-emerald-800`
    return (
      <article className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm ${isIreland && !collection ? `border-t-4 ${irelandCardTone(course_type)}` : ""}`}>
        <Link href={href} onClick={handleCourseClick} className="block grow no-underline">
          {isIreland && !collection ? <IrelandCourseArt id={id} type={course_type} /> : <PortugalSearchCardArt artwork={collection?.artwork ?? portugalSummary?.artwork} />}
          <div className="space-y-1 px-3 py-3 sm:px-4">
            {viewOnly && isIreland && !hasIrelandCourseIllustration(id) && <p className="text-[10px] text-slate-500">Illustrative image</p>}
            <h3 className="text-[17px] font-bold leading-tight tracking-tight text-slate-900">{course_name}</h3>
            <p className="text-sm text-slate-600">{[town, region].filter(Boolean).join(", ")}{distance != null && ` · ${distance.toFixed(1)} km`}</p>
            {facts && <p className="pt-1 text-[13px] font-semibold text-slate-700">{facts}</p>}
            <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
              {!portugalClosed && !closure?.full && !irelandSelectedRate && displayedBand && <span className="rounded-full bg-yellow-100 px-2.5 py-1 text-[11px] font-bold text-yellow-800">{displayedBand}</span>}
              {accessLabel && <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${portugalClosed || closure ? 'bg-amber-50 text-amber-900' : 'bg-emerald-100 text-emerald-800'}`}>{accessLabel}</span>}
              {difficulty != null && (
                <span title={collection ? `Indicative difficulty from the men’s ${collection.defaultTee} tees` : "Indicative difficulty from the default tees"} className="inline-flex items-center gap-1 rounded-md border border-emerald-900/10 bg-[#f5f8f2] px-1.5 py-0.5 text-[11px] font-semibold text-emerald-950">
                  <span aria-hidden="true" className="inline-flex gap-0.5">
                    {[1,2,3,4,5].map(level => <span key={level} className={`h-2 w-[3px] rounded-sm ${level <= difficulty ? 'bg-emerald-700' : 'bg-slate-300'}`} />)}
                  </span>
                  Difficulty {difficulty}/5
                </span>
              )}
              {irelandInfo?.tee && <span title={`Course slope from ${irelandInfo.tee.name} tees`} className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">Slope {irelandInfo.tee.slope}</span>}
              {(stAnnesLimits || shouldShowIrelandHandicap(max_handicap)) && <span className="rounded-full bg-blue-100 px-2.5 py-1 text-[11px] font-semibold text-blue-800">Max Handicap {stAnnesLimits ?? max_handicap}</span>}
              {!portugalClosed && !closure && getSingleParam(searchParams?.today) === 'true' && isLikelyOpenToday(independent_guest_days) && <span className="rounded-full bg-green-700 px-2.5 py-1 text-[11px] font-semibold text-white">Likely Open Today</span>}
            </div>
            {irelandSelectedRate && <p className="pt-1 text-sm font-semibold text-emerald-950">{irelandSelectedRate.label}: {irelandSelectedRate.band}{irelandSelectedRate.period ? <span className="block text-xs font-normal text-slate-600">{irelandSelectedRate.period}</span> : null}</p>}
            {isIreland && irelandTravelMonth && !irelandSelectedRate && <p className="text-xs text-slate-600">{travelMonthLabel(irelandTravelMonth)} · {closure?.full ? "closed to visitors" : closure ? verifiedVisitor?.pendingReopening?.notice ? "check closure dates" : "open for part of the month" : irelandPrice?.closed ? "check closure dates" : irelandPrice?.indicative ? "indicative winter rate" : irelandPrice?.dated ? "dated quotes" : irelandPrice?.band ? irelandPrice.limited ? "check dates" : "published rates" : "rates not confirmed"}</p>}
            {!portugalClosed && portugalTravel && (
              <p className="text-xs text-slate-500">{travelPrice
                ? [travelMonthLabel(portugalTravel.month), travelPriceNote[travelPrice.basis]].filter(Boolean).join(" · ")
                : `Price band unavailable for ${travelMonthLabel(portugalTravel.month)}`}</p>
            )}
          </div>
        </Link>
        {!displayOnly && <div className="border-t border-slate-100 px-3 py-2 sm:px-4">
          {viewOnly ? <Link href={href} onClick={handleCourseClick} className={`${secondary} w-full`}>View Course <span aria-hidden="true">↗</span></Link> : portugalPlannerFooter ?? <>
          {!portugalClosed && hasActiveTrip && !isPlannerMode && <p className="mb-2 rounded-lg bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">Active golf trip detected</p>}
          <div className="grid grid-cols-2 gap-2">
            {isPlannerMode && !portugalClosed ? (
              <Link href={plannerHref} className={secondary}>Back to Planner</Link>
            ) : (
              <Link href={href} onClick={handleCourseClick} className={secondary}>View Course <span aria-hidden="true">↗</span></Link>
            )}
            {!portugalClosed && !(closure?.full && irelandTravelMonth) && (isPlannerMode || hasActiveTrip ? (
              <button type="button" onClick={handleAddToPlanner} disabled={isSavingToPlanner} className={`${isAddedToPlanner ? secondary : primary} disabled:opacity-70`}>
                {isSavingToPlanner ? 'Adding...' : isAddedToPlanner ? 'Added to Trip' : 'Add to Trip'}
              </button>
            ) : <Link href={plannerHref} className={primary}><span aria-hidden="true">+</span> Plan Trip</Link>)}
          </div>
          {plannerSaveError && <p className="mt-2 text-center text-xs text-red-600">{plannerSaveError}</p>}
          </>}
        </div>}
      </article>
    )
  }

  const cardContent = (
    <>
      {course_image && (
        <div className="relative h-44 w-full overflow-hidden">
          <img
            src={course_image}
            alt={`${course_name} golf course`}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
      )}

      <div className="space-y-1.5 p-4">
        <h3 className="text-[17px] font-semibold text-slate-900">
          {course_name}
        </h3>

        <p className="text-[14px] text-slate-500">
          {town}, {region}
        </p>

        {distance !== undefined && distance !== null && (
          <p className="text-sm text-slate-600">
            📍 {distance.toFixed(1)} km
          </p>
        )}

        {!portugalClosed && !closure && getSingleParam(searchParams?.today) === 'true' &&
          isLikelyOpenToday(independent_guest_days) && (
            <div className="mt-2">
              <span className="rounded-full bg-green-600 px-3 py-1 text-[12px] font-semibold text-white">
                Likely Open Today
              </span>
            </div>
          )}

        <div className="mt-3 flex flex-wrap gap-2">
          {isIreland || isPortugal ? (
            <>
              {course_type && (
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[12px] font-semibold text-slate-700">
                  {course_type}
                </span>
              )}

              {!portugalClosed && price_range && (
                <span className="rounded-full bg-yellow-100 px-3 py-1 text-[12px] font-bold text-yellow-800">
                  {price_range}
                </span>
              )}

              {accessLabel && (
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-[12px] font-medium text-emerald-800">
                  {accessLabel}
                </span>
              )}

              {(stAnnesLimits || shouldShowIrelandHandicap(max_handicap)) && (
                <span className="rounded-full bg-blue-100 px-3 py-1 text-[12px] font-medium text-blue-800">
                  Max Handicap {stAnnesLimits ?? max_handicap}
                </span>
              )}
            </>
          ) : (
            <>
              {accessLabel && (
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-[12px] font-medium text-emerald-800">
                  {accessLabel}
                </span>
              )}

              {max_handicap !== undefined && max_handicap !== null && (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-[12px] font-medium text-amber-800">
                  Max Handicap {stAnnesLimits ?? max_handicap}
                </span>
              )}

              {holes && (
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[12px] font-medium text-slate-700">
                  {holes} Holes
                </span>
              )}
            </>
          )}
        </div>
      </div>
    </>
  )

  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <Link href={href} onClick={handleCourseClick} className="block no-underline">
        {cardContent}
      </Link>

      {portugalClosed ? null : isPlannerMode ? (
        <div className="border-t border-slate-100 p-4">
          <button
            type="button"
            onClick={handleAddToPlanner}
            disabled={isSavingToPlanner}
            className={`w-full rounded-full px-5 py-3 text-sm font-semibold disabled:opacity-75 ${
              isAddedToPlanner
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-emerald-800 text-white'
            }`}
          >
            {isSavingToPlanner
              ? 'Adding...'
              : isAddedToPlanner
              ? 'Added to Trip'
              : 'Add to Trip'}
          </button>

          <Link
            href={plannerHref}
            className="mt-2 block rounded-full border border-emerald-200 bg-white px-5 py-3 text-center text-sm font-semibold text-emerald-800 no-underline"
          >
            Back to Planner
          </Link>

          {plannerSaveError && (
            <p className="mt-2 text-center text-xs text-red-600">
              {plannerSaveError}
            </p>
          )}
        </div>
      ) : isPlannerCountry ? (
        <div className="border-t border-slate-100 p-4">
          {hasActiveTrip && (
            <div className="mb-3 rounded-2xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-100">
              Active golf trip detected
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <Link
              href={href}
              onClick={handleCourseClick}
              className="rounded-full border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 no-underline"
            >
              View Course
            </Link>

            {hasActiveTrip ? (
              <button
                type="button"
                onClick={handleAddToPlanner}
                disabled={isSavingToPlanner}
                className={`rounded-full px-4 py-3 text-sm font-semibold disabled:opacity-75 ${
                  isAddedToPlanner
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-emerald-800 text-white'
                }`}
              >
                {isSavingToPlanner
                  ? 'Adding...'
                  : isAddedToPlanner
                  ? 'Added'
                  : 'Add to Trip'}
              </button>
            ) : (
              <Link
                href={plannerHref}
                className="rounded-full bg-emerald-800 px-4 py-3 text-center text-sm font-semibold text-white no-underline"
              >
                Plan Trip
              </Link>
            )}
          </div>

          {plannerSaveError && (
            <p className="mt-2 text-center text-xs text-red-600">
              {plannerSaveError}
            </p>
          )}
        </div>
      ) : null}
    </div>
  )
}
