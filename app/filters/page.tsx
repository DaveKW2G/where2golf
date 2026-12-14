'use client'

import Link from 'next/link'
import { IrelandRateSelect } from '@/components/IrelandRateControls'
import PortugalTravelMonth from '@/components/PortugalTravelMonth'
import { travelMonth, travelMonths } from '@/lib/portugal-travel-month'
import { Suspense, useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

function getPlannerHref(countryParam: string | null, tripId: string, month: string) {
  const isSwitzerland = countryParam === 'Switzerland'
  const isPortugal = countryParam === 'Portugal'
  const basePath = isSwitzerland
    ? '/switzerland/planner'
    : isPortugal
      ? '/portugal/planner'
      : '/ireland/planner'

  const params = new URLSearchParams()
  if (tripId && tripId !== 'undefined' && tripId !== 'null') params.set('tripId', tripId)
  if ((isPortugal || countryParam === 'Ireland') && month) params.set('travelMonth', month)
  return `${basePath}${params.size ? `?${params}` : ''}`
}

function FiltersPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const countryParam = searchParams.get('country')
  const sourceParam = searchParams.get('source')
  const plannerParam = searchParams.get('planner')

  const isIreland = countryParam === 'Ireland'
  const isSwitzerland = countryParam === 'Switzerland'
  const isPortugal = countryParam === 'Portugal'
  const isPlannerMode = sourceParam === 'planner' || plannerParam === 'true'

  const [where, setWhere] = useState('')
  const [tripId, setTripId] = useState('')
  const [month, setMonth] = useState(travelMonth(searchParams.get('travelMonth')))
  const [rateType, setRateType] = useState(searchParams.get('rateType') || '')
  const [rateCurrency, setRateCurrency] = useState(searchParams.get('rateCurrency') === 'GBP' ? 'GBP' : 'EUR')
  const [radius, setRadius] = useState('')
  const [courseType, setCourseType] = useState('')
  const [guestPlay, setGuestPlay] = useState('')
  const [holes, setHoles] = useState('')
  const [handicap, setHandicap] = useState('')
  const [price, setPrice] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)

    const urlWhere = params.get('where')
    const urlTripId = params.get('tripId')

    if (urlWhere) setWhere(urlWhere)
    if (urlTripId) setTripId(urlTripId)
    setRadius(params.get('radius') || '')
    setCourseType(params.get('courseType') || '')
    setGuestPlay(params.get('guestPlay') || '')
    setHoles(params.get('holes') || '')
    setHandicap(params.get('handicap') || '')
    setPrice(params.get('price') || '')
  }, [])

  const backHref = useMemo(() => {
    if (isPlannerMode) {
      return getPlannerHref(countryParam, tripId, month)
    }

    if (isIreland) return '/ireland'
    if (isSwitzerland) return '/switzerland'
    if (isPortugal) return `/golf-courses-algarve${month ? `?travelMonth=${month}` : ''}`

    return '/'
  }, [countryParam, isIreland, isPlannerMode, isPortugal, isSwitzerland, tripId, month])

  function toggle(value: string, current: string, setter: (v: string) => void) {
    setter(current === value ? '' : value)
  }

  function handleSearch() {
    if (isSearching) return

    setIsSearching(true)

    const params = new URLSearchParams()

    if (countryParam) params.set('country', countryParam)
    if (sourceParam) params.set('source', sourceParam)
    if (plannerParam) params.set('planner', plannerParam)
    if (tripId) params.set('tripId', tripId)

    if (where) params.set('where', where)
    if (radius) params.set('radius', radius)
    if (courseType) params.set('courseType', courseType)
    if (guestPlay) params.set('guestPlay', guestPlay)
    if (holes) params.set('holes', holes)
    if (!isIreland && handicap) params.set('handicap', handicap)
    if (price) params.set('price', price)
    if ((isPortugal || isIreland) && month) params.set('travelMonth', month)
    if (isIreland && rateType) { params.set('rateType',rateType); params.set('rateCurrency',rateCurrency) }

    router.push(`/results?${params.toString()}`)
  }

  function handleClear() {
    setWhere('')
    setRadius('')
    setCourseType('')
    setGuestPlay('')
    setHoles('')
    setHandicap('')
    setPrice('')
    setMonth('')
    setRateType('')
    setRateCurrency('EUR')
  }

  function Chip({
    label,
    value,
    selected,
    onClick,
  }: {
    label: string
    value: string
    selected: boolean
    onClick: (v: string) => void
  }) {
    return (
      <button
        type="button"
        onClick={() => onClick(value)}
        className={`rounded-full border px-4 py-2.5 text-sm font-medium transition ${
          selected
            ? 'border-emerald-700 bg-emerald-700 text-white shadow-sm'
            : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
        }`}
      >
        {label}
      </button>
    )
  }

  const priceOptions = isIreland || isPortugal
    ? ['€', '€€', '€€€', '€€€€', '€€€€€']
    : ['€', '€€', '€€€', '€€€€']

  return (
    <main className="min-h-screen overflow-x-hidden bg-stone-100 text-slate-800">
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-800 px-5 pb-9 pt-6 text-white lg:pb-12 lg:pt-8">
        <div className="mx-auto max-w-[480px] lg:max-w-[1120px]">
          <div className="flex items-center justify-between">
            <Link href={backHref} className="text-white no-underline">
              ← Back
            </Link>

            <div className="text-[13px] font-semibold uppercase tracking-wide text-white/90">
              GuestPlayGolf
            </div>

            <button type="button" onClick={handleClear} className="text-sm text-white/80">
              Clear
            </button>
          </div>

          <div className="mt-6 lg:max-w-[800px]">
            <h1 className="text-[28px] font-bold leading-tight sm:text-[32px] lg:text-[42px] lg:leading-[1.08]">
              {isIreland
                ? 'Advanced Search Ireland'
                : isPortugal
                ? 'Advanced Search Portugal'
                : isSwitzerland
                ? 'Advanced Search Switzerland'
                : 'Advanced Filters'}
            </h1>

            <p className="mt-4 text-[15px] leading-6 text-emerald-50/90 lg:max-w-[740px] lg:text-[17px] lg:leading-7">
              {isIreland
                ? 'Refine your search to find Irish golf courses by location, course type, access and price.'
                : isPortugal
                ? 'Refine your search to find Portuguese golf courses by location, course type, visitor access and price.'
                : isSwitzerland
                ? 'Refine your search to find Swiss golf courses by location, guest access, handicap and price band.'
                : 'Refine your search to find where you can play as an independent guest.'}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[480px] px-4 py-6 pb-28 lg:max-w-[1120px] lg:px-5 lg:py-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70 lg:col-span-2 lg:p-6">
          <h2 className="mb-3 text-sm font-semibold text-slate-700">
            Play Near
          </h2>

          <input
            type="text"
            value={where}
            onChange={(e) => setWhere(e.target.value)}
            placeholder={isIreland
              ? 'Dublin, Cork, Galway, Belfast...'
              : isPortugal
                ? 'Vilamoura, Lagos, Faro, Tavira...'
                : 'Zurich, Geneva, Zug...'}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none"
          />

          <div className="mt-4">
            <h3 className="mb-3 text-sm font-semibold text-slate-700">
              Radius
            </h3>

            <div className="flex flex-wrap gap-2">
              {(isIreland || isPortugal ? ['25', '50', '75', '100'] : ['25', '50', '100']).map((option) => (
                <Chip
                  key={option}
                  label={`${option} km`}
                  value={option}
                  selected={radius === option}
                  onClick={(v) => toggle(v, radius, setRadius)}
                />
              ))}
            </div>
          </div>
        </section>

        {(isIreland || isPortugal) && (
          <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70 lg:p-6">
            <h2 className="mb-3 text-sm font-semibold text-slate-700">
              Course Type
            </h2>

            <div className="flex flex-wrap gap-2">
              {['Links', 'Parkland', 'Heathland'].map((option) => (
                <Chip
                  key={option}
                  label={option}
                  value={option}
                  selected={courseType === option}
                  onClick={(v) => toggle(v, courseType, setCourseType)}
                />
              ))}
            </div>
          </section>
        )}

        <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70 lg:p-6">
          <h2 className="mb-3 text-sm font-semibold text-slate-700">
            {isIreland || isPortugal ? 'Visitor Access' : 'Guest Access'}
          </h2>

          <div className="flex flex-wrap gap-2">
            {(isIreland || isPortugal
              ? ['Everyday', 'Weekdays', 'Weekend', 'Limited Access']
              : ['Everyday', 'Weekdays', 'Weekend']
            ).map((option) => (
              <Chip
                key={option}
                label={option}
                value={option}
                selected={guestPlay === option}
                onClick={(v) => toggle(v, guestPlay, setGuestPlay)}
              />
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70 lg:p-6">
          <h2 className="mb-3 text-sm font-semibold text-slate-700">
            Holes
          </h2>

          <div className="flex gap-2">
            {['18', '9'].map((option) => (
              <Chip
                key={option}
                label={`${option} holes`}
                value={option}
                selected={holes === option}
                onClick={(v) => toggle(v, holes, setHoles)}
              />
            ))}
          </div>
        </section>

        {!isIreland && (
          <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70 lg:p-6">
            <h2 className="mb-2 text-sm font-semibold text-slate-700">
              Your Handicap
            </h2>

            <p className="mb-3 text-[13px] leading-5 text-slate-500">
              Show courses that accept your handicap or higher. Enter N/A for
              courses that do not require a handicap.
            </p>

            <div className="flex flex-wrap gap-2">
              {['N/A', '18', '24', '28', '36', '45', '54'].map((option) => (
                <Chip
                  key={option}
                  label={option}
                  value={option}
                  selected={handicap === option}
                  onClick={(v) => toggle(v, handicap, setHandicap)}
                />
              ))}
            </div>
          </section>
        )}

        {(isPortugal || isIreland) && <section className="rounded-3xl bg-emerald-50 p-5 ring-1 ring-emerald-100">
          <PortugalTravelMonth months={travelMonths()} value={month} onChange={setMonth} />
          <p className="mt-2 text-xs text-emerald-950">Show green-fee bands for your travel month.</p>
        </section>}

        <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70 lg:p-6">
          <h2 className="mb-3 text-sm font-semibold text-slate-700">
            Price
          </h2>

          {isIreland && <div className="mb-3 grid gap-2 sm:grid-cols-2">
            <IrelandRateSelect value={rateType} onChange={setRateType} />
            {rateType && <label className="text-sm font-semibold">Currency for price filter<select value={rateCurrency} onChange={e=>setRateCurrency(e.target.value)} className="mt-1 block min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3"><option value="EUR">Euro (€)</option><option value="GBP">Sterling (£)</option></select></label>}
          </div>}
          <div className="flex flex-wrap gap-2">
            {priceOptions.map((option) => (
              <Chip
                key={option}
                label={isIreland && rateType && rateCurrency === 'GBP' ? '£'.repeat(option.length) : option}
                value={option}
                selected={price === option}
                onClick={(v) => toggle(v, price, setPrice)}
              />
            ))}
          </div>
        </section>
        </div>
      </section>

      <div className="fixed bottom-6 left-0 right-0 z-20 px-5 lg:static lg:px-5 lg:pb-8">
        <div className="mx-auto flex max-w-[480px] justify-center lg:max-w-[1120px] lg:justify-end">
          <button
            type="button"
            onClick={handleSearch}
            disabled={isSearching}
            className="w-full rounded-2xl bg-emerald-700 py-4 font-semibold text-white shadow-lg transition hover:bg-emerald-800 disabled:opacity-75 lg:max-w-[360px]"
          >
            {isSearching ? 'Finding courses...' : 'Show Courses'}
          </button>
        </div>
      </div>
    </main>
  )
}

export default function FiltersPage() {
  return (
    <Suspense fallback={null}>
      <FiltersPageContent />
    </Suspense>
  )
}
