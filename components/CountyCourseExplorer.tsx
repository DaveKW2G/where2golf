"use client";
import dynamic from 'next/dynamic'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import CourseCard from '@/components/CourseCard'
import Link from 'next/link'
import PortugalTravelMonth from '@/components/PortugalTravelMonth'
import { travelBandLabel, travelMonth, travelMonthLabel, travelMonths } from '@/lib/portugal-travel-month'
import { filterCourses, priceBands, distanceKm, type Course, type Filters } from '@/lib/course-explorer'
import { IrelandRateTypeFrom, irelandRateTypes, localCurrencyFrom, strictCap, matchingIrelandRates, formatIrelandRateBand, irelandRateBandMatch, irelandRateBandLabel } from '@/lib/ireland-rate-filter'
export type CountyCourse = Course
const CountyCourseMap = dynamic(() => import('@/components/CountyCourseMap'), { ssr: false, loading: () => <div className="rounded-3xl bg-white p-8">Loading map…</div> })
const empty: Filters = { price: '', courseType: '', holes: '', county: '', when: '', search: '', radius: '' }
type BaseLocation = { name: string; coordinates: [number, number] }
type Props = {
  courses: Course[]
  countyName: string
  source: string
  initialCenter: [number, number]
  showCounty?: boolean
  pricingFocus?: boolean
  hideCourseType?: boolean
  allowedPriceBands?: string[]
  townExample?: string
  initialOrigin?: [number,number]
  initialRadiusKm?: number
  originName?: string
  groups?: {key:string; name:string; counties:string[]; description:string}[]
  countryName?: string
  countryQuery?: string
  regionLabel?: string
  baseLocations?: BaseLocation[]
  pricingNotice?: string
  travelOptions?: string[]
  initialTravelMonth?: string
  initialQueryString?: string
  compactMobile?: boolean
}
export default function CountyCourseExplorer({ courses, countyName, source, initialCenter, showCounty = false, pricingFocus = false, townExample = "Limerick", hideCourseType = false, allowedPriceBands, initialOrigin, initialRadiusKm, originName = "", groups, countryName = 'Ireland', countryQuery = 'ireland', regionLabel = 'County', baseLocations = [], pricingNotice, travelOptions, initialTravelMonth = "", initialQueryString, compactMobile = false }: Props) {
  const isIrelandExplorer = countryQuery === 'ireland'
  const monthOptions = travelOptions ?? (isIrelandExplorer ? travelMonths() : undefined)
  const restorePortugalSearchOnMount = source === "portugal/algarve"
  const [initialMonthLoaded, setInitialMonthLoaded] = useState(!isIrelandExplorer && !restorePortugalSearchOnMount)
  const [initialQuery] = useState(() => {
    const params = new URLSearchParams(initialQueryString ?? (typeof window === 'undefined' ? '' : window.location.search))
    const queryFilters: Filters = {
      search: params.get('search') || '', price: params.get('price') || '',
      courseType: params.get('courseType') || '', holes: params.get('holes') || '',
      county: params.get('county') || '', ...(compactMobile ? { area: params.get('area') || '' } : {}), when: params.get('when') || '', radius: params.get('radius') || (initialOrigin && initialRadiusKm ? String(initialRadiusKm) : ''),
    }
    const lat = Number(params.get('lat'))
    const lng = Number(params.get('lng'))
    const queryOrigin: [number, number] | null = Number.isFinite(lat) && Number.isFinite(lng) && params.has('lat') && params.has('lng') ? [lat, lng] : null
    return {
      filters: { ...empty, ...queryFilters },
      origin: queryOrigin || initialOrigin || null,
      locationLabel: params.get('location') || originName,
      sort: params.get('sort') || (initialOrigin ? 'distance' : pricingFocus ? 'price' : 'name'),
      view: params.get('view') === 'map' ? 'map' as const : 'list' as const,
      visibleCount: Math.max(24, Number(params.get('count')) || 24),
    }
  })
  const [filters, setFilters] = useState<Filters>(initialQuery.filters)
  const [month, setMonth] = useState(initialTravelMonth)
  const inlineGreenFeeFilters = source === 'golf-green-fees-ireland'
  const isAffordableLinks = source === 'affordable-links-golf-ireland'
  const [rateType,setRateType] = useState(() => isIrelandExplorer ? IrelandRateTypeFrom(new URLSearchParams(initialQueryString ?? '').get('rateType')) : '')
  const [rateCurrency,setRateCurrency] = useState(() => localCurrencyFrom(new URLSearchParams(initialQueryString ?? '').get('rateCurrency')))
  const [rateCap,setRateCap] = useState(() => new URLSearchParams(initialQueryString ?? '').get('rateCap') || '')
  const restoreRates = (params:URLSearchParams) => {
    setRateType(IrelandRateTypeFrom(params.get('rateType')))
    setRateCurrency(localCurrencyFrom(params.get('rateCurrency')))
    setRateCap(params.get('rateCap') || '')
  }
  useEffect(() => {
    if (!isIrelandExplorer) return
    const params = new URLSearchParams(window.location.search)
    setMonth(travelMonth(params.get('travelMonth')) || initialTravelMonth)
    restoreRates(params)
    setInitialMonthLoaded(true)
  }, [initialTravelMonth, isIrelandExplorer])
  const [sort, setSort] = useState(initialQuery.sort)
  const [view, setView] = useState<'list' | 'map'>(initialQuery.view)
  const [origin, setOrigin] = useState<[number,number] | null>(initialQuery.origin)
  const [place, setPlace] = useState(initialQuery.locationLabel)
  const [locationLabel, setLocationLabel] = useState(initialQuery.locationLabel)
  const [locationError, setLocationError] = useState('')
  const [busy, setBusy] = useState(false)
  const [visibleCount, setVisibleCount] = useState(initialQuery.visibleCount)
  const [restoringFromHistory, setRestoringFromHistory] = useState(false)
  const [selectedBase, setSelectedBase] = useState(baseLocations.some(base => base.name === initialQuery.locationLabel) ? initialQuery.locationLabel : '')
  const sheetRef = useRef<HTMLDialogElement>(null)
  const filterTrigger = useRef<HTMLButtonElement>(null)
  const sheetId = useId()
  const [sheetOpen, setSheetOpen] = useState(false)
  const changeTravelMonth = (value: string) => { setMonth(value); setVisibleCount(24) }
  const courseCountLabel = (count: number) => `${count} ${count === 1 ? 'course' : 'courses'}`
  const plannerPath = isIrelandExplorer ? '/ireland/planner' : '/portugal/planner'
  const plannerHref = month ? `${plannerPath}?travelMonth=${encodeURIComponent(month)}` : plannerPath

  useEffect(() => {
    if (!sheetOpen) return
    const media = window.matchMedia('(min-width: 48rem)')
    function closeAtDesktop() { if (media.matches) sheetRef.current?.close() }
    media.addEventListener('change', closeAtDesktop)
    closeAtDesktop()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      media.removeEventListener('change', closeAtDesktop)
      document.body.style.overflow = previousOverflow
    }
  }, [sheetOpen])

  function showFilters() {
    const sheet = sheetRef.current
    if (!sheet || sheet.open) return
    sheet.showModal()
    setSheetOpen(true)
  }

  function closeFilters() { sheetRef.current?.close() }
  function restoreFilterFocus() {
    setSheetOpen(false)
    // The trigger is intentionally hidden if the viewport was resized to desktop.
    if (filterTrigger.current?.getClientRects().length) filterTrigger.current.focus({preventScroll: true})
  }

  function change(key: keyof Filters, value: string) { setFilters(current => ({...current, [key]: value})); setVisibleCount(24) }
  const rateResults = useMemo(() => {
    if (!isIrelandExplorer || (!rateType && !isAffordableLinks)) return null
    const cap = strictCap(rateCap);
    return new Map(courses.map(c => {
      const types = rateType ? [rateType] : irelandRateTypes.map(([key])=>key)
      const matched = types.flatMap(type=>matchingIrelandRates(c.id,type,month,cap,rateCurrency).map(r=>({...r,type})))
      return [c.id, matched.filter(r => (!filters.price || irelandRateBandMatch(r, filters.price.length,rateCurrency)) && (!isAffordableLinks||(!r.fallback&&!r.indicative&&r.high<=100)))]
    }))
  }, [courses,isIrelandExplorer,rateType,month,rateCap,rateCurrency,filters.price,isAffordableLinks])
  const filtered = useMemo(() => {
    if (!rateResults) return filterCourses(courses,filters,origin,sort,isIrelandExplorer ? "" : month)
    const result=filterCourses(courses.filter(c=>rateResults.get(c.id)?.length),{...filters,price:''},origin,sort==='price'?'name':sort)
    // Never rank sterling and euro prices as if they were interchangeable.
    if(sort==='price') result.sort((a,b)=>{
      const ra=rateResults.get(a.id)![0], rb=rateResults.get(b.id)![0]
      return ra.currency.localeCompare(rb.currency)||Math.min(...rateResults.get(a.id)!.map(r=>r.low))-Math.min(...rateResults.get(b.id)!.map(r=>r.low))
    })
    return result
  }, [courses,filters,origin,sort,month,isIrelandExplorer,rateResults])
  const returnParams = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) {
    const isDefaultRadius = key === 'radius' && initialRadiusKm && value === String(initialRadiusKm)
    if (value && !isDefaultRadius) returnParams.set(key, value)
  }
  if (month) returnParams.set('travelMonth', month)
  if (isIrelandExplorer && (rateType || isAffordableLinks)) {
    if (rateType) returnParams.set('rateType',rateType)
    if(rateCurrency==='£') returnParams.set('rateCurrency','GBP')
    if(strictCap(rateCap)!==null) returnParams.set('rateCap',rateCap)
  }
  const originMatchesDefault = origin && initialOrigin && origin[0] === initialOrigin[0] && origin[1] === initialOrigin[1]
  if (origin && !originMatchesDefault) { returnParams.set('lat', String(origin[0])); returnParams.set('lng', String(origin[1])) }
  if (locationLabel && locationLabel !== originName) returnParams.set('location', locationLabel)
  if (sort !== (initialOrigin ? 'distance' : pricingFocus ? 'price' : 'name')) returnParams.set('sort', sort)
  if (view === 'map') returnParams.set('view', 'map')
  if (visibleCount > 24) returnParams.set('count', String(visibleCount))
  const returnQuery = returnParams.toString()
  const returnPath = source === 'portugal/algarve' ? '/golf-courses-algarve' : `/${source}`
  const returnTo = `${returnPath}${returnQuery ? `?${returnQuery}` : ''}`

  useEffect(() => {
    if (!initialMonthLoaded) return
    if (restoringFromHistory) {
      setRestoringFromHistory(false)
      return
    }

    const nextUrl = `${window.location.pathname}${returnQuery ? `?${returnQuery}` : ''}`
    if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
      const currentHash = compactMobile ? window.location.hash : ''
      window.history.replaceState(window.history.state, '', nextUrl + currentHash)
    }
  }, [compactMobile, returnQuery, restoringFromHistory, initialMonthLoaded])

  useEffect(() => {
    function restoreFromUrl() {
      const params = new URLSearchParams(window.location.search)
      const lat = Number(params.get('lat'))
      const lng = Number(params.get('lng'))
      const queryOrigin: [number, number] | null = Number.isFinite(lat) && Number.isFinite(lng) && params.has('lat') && params.has('lng') ? [lat, lng] : null
      const restoredLocation = params.get('location') || originName
      const restoredRadius = params.get('radius') || (initialOrigin && initialRadiusKm ? String(initialRadiusKm) : '')

      setRestoringFromHistory(true)
      if (travelOptions || isIrelandExplorer) setMonth(travelMonth(params.get('travelMonth')))
      if(isIrelandExplorer) restoreRates(params)
      setFilters({
        ...empty,
        search: params.get('search') || '',
        price: params.get('price') || '',
        courseType: params.get('courseType') || '',
        holes: params.get('holes') || '',
        county: params.get('county') || '',
        ...(compactMobile ? { area: params.get('area') || '' } : {}),
        when: params.get('when') || '',
        radius: restoredRadius,
      })
      setOrigin(queryOrigin || initialOrigin || null)
      setPlace(restoredLocation)
      setLocationLabel(restoredLocation)
      setSelectedBase(baseLocations.some(base => base.name === restoredLocation) ? restoredLocation : '')
      setSort(params.get('sort') || (initialOrigin ? 'distance' : pricingFocus ? 'price' : 'name'))
      setView(params.get('view') === 'map' ? 'map' : 'list')
      setVisibleCount(Math.max(24, Number(params.get('count')) || 24))
      setLocationError('')
      setBusy(false)
    }

    // When the app restores a cached Algarve page, the browser URL can
    // already contain the filters even if the cached server props do not.
    if (restorePortugalSearchOnMount) {
      restoreFromUrl()
      setInitialMonthLoaded(true)
    }
    window.addEventListener('popstate', restoreFromUrl)
    return () => window.removeEventListener('popstate', restoreFromUrl)
    // These route-level defaults stay fixed for this mounted explorer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const counties = [...new Set(courses.map(c => c.region?.trim()).filter((x): x is string => Boolean(x)))].sort()
  const areas = [...new Set(courses.map(c => c.town?.trim()).filter((town): town is string => Boolean(town)))].sort()
  const types = [...new Set(courses.map(c => c.course_type?.trim()).filter((x): x is string => Boolean(x)))].sort()
  const availablePriceBands = allowedPriceBands ? priceBands.filter(b => allowedPriceBands.includes(b.value)) : priceBands
  const access = ['Everyday', 'Weekdays', 'Weekend', 'Limited Access', ...new Set(courses.map(c => c.independent_guest_days?.trim()).filter((x): x is string => Boolean(x) && !['Everyday','Weekdays','Weekend','Weekends','Limited','Limited Access'].includes(x!))) ]
  const holes = [...new Set(courses.map(c => c.holes).filter((x): x is number => x != null))].sort((a,b)=>a-b)
  const regionPlural = regionLabel.toLowerCase() === 'county' ? 'counties' : `${regionLabel.toLowerCase()}s`
  function clear() { setMonth(""); setRateType(""); setRateCurrency("€"); setRateCap(""); setFilters({...empty, radius: initialOrigin && initialRadiusKm ? String(initialRadiusKm) : ''}); setOrigin(initialOrigin || null); setPlace(''); setLocationLabel(originName); setSelectedBase(baseLocations.some(base => base.name === originName) ? originName : ''); setLocationError(''); setSort(initialOrigin ? 'distance' : pricingFocus ? 'price' : 'name'); setVisibleCount(24) }
  function located(point: [number,number], label: string, baseName = '') { setOrigin(point); setLocationLabel(label); setSelectedBase(baseName); setFilters(current => ({...current, radius: current.radius || '50'})); setSort('distance'); setLocationError(''); setVisibleCount(24); setBusy(false) }
  function chooseBase(name: string) {
    setSelectedBase(name)
    if (!name) {
      setOrigin(null)
      setLocationLabel('')
      setFilters(current => ({...current, radius: ''}))
      setSort(pricingFocus ? 'price' : 'name')
      setVisibleCount(24)
      return
    }
    const base = baseLocations.find(option => option.name === name)
    if (base) located(base.coordinates, base.name, base.name)
  }
  function nearMe() {
    if (!navigator.geolocation) { setLocationError('Your browser does not support location access. Enter a town instead.'); return }
    setBusy(true); setLocationError('')
    navigator.geolocation.getCurrentPosition(p => located([p.coords.latitude,p.coords.longitude], 'Your location'), () => {setBusy(false);setLocationError('Location access was unavailable. Enter a town instead.')}, {timeout:10000, maximumAge:300000})
  }
  async function findPlace() {
    if (!place.trim()) return
    setBusy(true); setLocationError('')
    try {
      const response = await fetch(`/api/geocode?country=${encodeURIComponent(countryName)}&place=${encodeURIComponent(place.trim())}`)
      const result = await response.json()
      if (!response.ok || !Number.isFinite(result.latitude) || !Number.isFinite(result.longitude)) throw Error('Location not found. Try another town or use your location.')
      located([result.latitude,result.longitude], place.trim())
    } catch (error) { setLocationError(error instanceof Error ? error.message : 'Unable to find this location.'); setBusy(false) }
  }
  const control = 'mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal text-slate-800 focus:outline-emerald-700'
  function select(label: string, key: keyof Filters, options: {value:string;label:string}[], mobile = false) {
    return <label className="text-sm font-semibold text-slate-700">{label}<select aria-label={label} className={mobile ? `${control} min-h-11 max-md:text-base` : control} value={filters[key] || ''} onChange={e=>change(key,e.target.value)}><option value="">{key === 'area' ? 'All areas' : key === 'when' ? 'Any visitor access' : key === 'county' ? `All ${regionPlural}` : key === 'price' ? 'All prices' : key === 'courseType' ? 'All course types' : 'Any number of holes'}</option>{options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}</select></label>
  }
  const optionNames = (names: string[]) => names.map(name => ({value:name,label:name}))
  const areaChoices = optionNames(areas)
  const priceChoices = availablePriceBands.map(b=>({value:b.value,label:`${b.value} · ${b.range}`}))
  const typeChoices = optionNames(types)
  const holesChoices = holes.map(x=>({value:String(x),label:`${x} holes`}))
  const accessChoices = access.map(x=>({value:x,label:x==='Weekend'?'Weekends':x==='Everyday'?'Every day':x}))
  const activeFilters = [rateType, strictCap(rateCap), filters.area, filters.price, filters.courseType, filters.holes, filters.county, filters.when, filters.radius, locationLabel, sort !== 'name' && sort, view === 'map' && view].filter(Boolean).length
  const filterUsageNote = 'Weekday and weekend filters include courses with everyday visitor access. Tee times remain subject to club availability and competitions.'

  function distanceOptions(mobile = false) {
    return <details open={mobile ? undefined : Boolean(initialOrigin) || baseLocations.length > 0} className="mt-4 border-t border-slate-100 pt-3"><summary className="cursor-pointer text-sm font-semibold text-emerald-800">{baseLocations.length > 0 ? 'Choose your base and filter by distance' : 'Filter by distance'}</summary><div className="mt-3 grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-3">{baseLocations.length > 0 && <label className="text-sm font-semibold">Where are you staying?<select aria-label="Where are you staying?" className={control} value={selectedBase} onChange={e=>chooseBase(e.target.value)}><option value="">Choose a base</option>{baseLocations.map(base=><option key={base.name} value={base.name}>{base.name}</option>)}</select></label>}<label className="text-sm font-semibold">Town or starting point<input className={control} value={place} onChange={e=>setPlace(e.target.value)} placeholder={`e.g. ${townExample}`} /></label><div className="flex gap-2"><button type="button" disabled={busy || !place.trim()} onClick={findPlace} className="rounded-xl bg-emerald-800 px-4 py-3 text-sm font-semibold text-white disabled:opacity-50">Find location</button><button type="button" disabled={busy} onClick={nearMe} className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold disabled:opacity-50">Near me</button></div><label className="text-sm font-semibold">Distance<select className={control} value={filters.radius} disabled={!origin} onChange={e=>change('radius',e.target.value)}><option value="">Any distance</option>{[...new Set([10,25,50,75,100,150,...(initialRadiusKm ? [initialRadiusKm] : [])])].sort((a,b)=>a-b).map(x=><option key={x} value={x}>Within {x} km</option>)}</select></label></div>{busy && <p role="status" className="mt-2 text-sm">Finding your location…</p>}{locationLabel && <p className="mt-2 text-sm text-slate-600">Distances from {locationLabel} are straight-line distances.</p>}{locationError && <p role="alert" className="mt-2 text-sm text-red-700">{locationError}</p>}</details>
  }

  function sortControl(mobile = false) {
    return <label className="text-sm font-semibold">Sort by<select className={mobile ? `${control} min-h-11 max-md:text-base` : control} value={sort} onChange={e=>{setSort(e.target.value);setVisibleCount(24)}}><option value="name">Course name</option><option value="price">Lowest price band first</option>{origin && <option value="distance">Nearest first</option>}</select></label>
  }

  function mapControl() {
    return <button type="button" aria-pressed={view==='map'} onClick={()=>setView(current=>current==='map'?'list':'map')} className={`rounded-full border px-5 py-2.5 text-sm font-semibold ${view==='map'?'bg-emerald-800 text-white':'border-emerald-800 text-emerald-800'}`}>{view==='map'?'Hide map':'Show map'}</button>
  }

  const rateTypeControl = (mobile = false) => <label className="text-sm font-semibold">Rate type<select className={mobile ? `${control} min-h-11 max-md:text-base` : control} value={rateType} onChange={event=>{const next=IrelandRateTypeFrom(event.target.value);setRateType(next);if(!next&&!isAffordableLinks)setRateCap('');setVisibleCount(24)}}>
      <option value="">{isAffordableLinks?'Any qualifying rate':'General price guide'}</option>{irelandRateTypes.map(([key,label])=><option value={key} key={key}>{label}</option>)}
  </select></label>
  const rateControls = (mobile = false) => isIrelandExplorer && (!inlineGreenFeeFilters || rateType) && <fieldset className="mb-3 grid gap-2 rounded-xl border border-emerald-100 bg-white p-3 sm:grid-cols-2">
    <legend className="px-1 text-sm font-bold text-emerald-950">{inlineGreenFeeFilters ? 'Price limits' : 'Green-fee filters'}</legend>
    {!inlineGreenFeeFilters && rateTypeControl(mobile)}
    {(rateType || isAffordableLinks) && <>
      <label className="text-sm font-semibold">Currency for price limits<select className={control} value={rateCurrency==='£'?'GBP':'EUR'} onChange={event=>{setRateCurrency(localCurrencyFrom(event.target.value));change('price','')}}><option value="EUR">EUR (€)</option><option value="GBP">GBP (£)</option></select></label>
      <label className="text-sm font-semibold">Maximum price (optional)<input className={control} type="number" inputMode="decimal" min="0.01" max="9999" step="0.01" value={rateCap} onChange={event=>{setRateCap(event.target.value);setVisibleCount(24)}} /></label>
      <p className="self-end text-xs leading-5 text-slate-600">Estimates and dated quotes aren’t used for a maximum price.</p>
    </>}
  </fieldset>
  const selectedFeeBand = (rateType || isAffordableLinks) && filters.price && (inlineGreenFeeFilters || isAffordableLinks)
    ? irelandRateBandLabel(filters.price.length, rateCurrency)
    : ''
  const rateCardProps = (id:number) => {
    const matches=rateResults?.get(id);
    const typeLabel = irelandRateTypes.find(([value]) => value === rateType)?.[1]
    return matches?.length ? {irelandSelectedRate:{
      label: typeLabel && month && (inlineGreenFeeFilters || isAffordableLinks) ? `${travelMonthLabel(month)} ${typeLabel.toLowerCase()}` : typeLabel ?? 'Qualifying rates',
      period: matches.some(r=>r.indicative) ? 'Indicative winter rate' : matches.every(r=>r.period && r.period===matches[0].period) ? matches[0].period : undefined,
      band:[...new Set(matches.map(r=>(selectedFeeBand || formatIrelandRateBand(r))+(rateType?'':(' '+(irelandRateTypes.find(([value])=>value===r.type)?.[1]??'').toLowerCase()))+(r.fallback?' (2026 rates)':'')))].join(' · ')
    }} : {};
  }
  const renderCards = (items: Course[]) => <div className="grid gap-4 lg:grid-cols-2">{items.map(c=><CourseCard key={c.id} {...rateCardProps(c.id)} id={c.id} country={c.country||countryName} course_name={c.course_name} town={c.town||''} region={c.region||''} holes={c.holes??undefined} independent_guest_days={c.independent_guest_days??undefined} season={c.season??undefined} price_range={c.price_range??undefined} course_type={c.course_type??undefined} course_image={c.course_image??undefined} portugalSummary={c.portugalSummary} portugalTravel={!isIrelandExplorer && month ? {month, price: c.portugalPrices?.[month]} : undefined} irelandTravelMonth={isIrelandExplorer && month ? month : undefined} latitude={c.latitude??undefined} longitude={c.longitude??undefined} max_handicap={c.max_handicap??undefined} distance={origin && Number.isFinite(distanceKm(c,origin)) ? distanceKm(c,origin) : undefined} searchParams={{country:countryQuery,source,returnTo}} />)}</div>
  return <div>
    {inlineGreenFeeFilters && monthOptions && <fieldset className="mb-3 grid grid-cols-2 gap-2 rounded-2xl bg-emerald-50 p-3 sm:grid-cols-3">
      <legend className="px-1 text-sm font-bold text-emerald-950">Compare green fees</legend>
      <label className="col-span-2 text-sm font-semibold text-slate-700 sm:col-span-1">Travel month
        <select className={`${control} min-h-11 max-md:text-base`} value={month} onChange={event => changeTravelMonth(event.target.value)}>
          <option value="">Any month</option>
          {[...new Set([...(month && !monthOptions.includes(month) ? [month] : []), ...monthOptions])].map(option => <option key={option} value={option}>{travelMonthLabel(option)}</option>)}
        </select>
      </label>
      {rateTypeControl(true)}
      {select('Price band','price', availablePriceBands.map(b=>({value:b.value,label:rateType ? irelandRateBandLabel(b.value.length,rateCurrency) : b.range})),true)}
      {month && <Link className="col-span-full hidden text-xs font-semibold text-emerald-950 underline md:block" href={plannerHref}>Use this month in the trip planner</Link>}
    </fieldset>}
    {compactMobile && <div className="mb-3 space-y-3 md:hidden">
      <Link href={plannerHref} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-900 px-4 text-sm font-semibold text-white no-underline hover:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800">
        Start planning <span aria-hidden="true">→</span>
      </Link>
      <label className="block">
        <span className="sr-only">Search for a course or town</span>
        <input type="search" value={filters.search} onChange={(event) => change('search', event.target.value)} placeholder="Search for a course or town" className="block min-h-11 w-full rounded-xl border border-emerald-900/15 bg-white px-3 text-base text-slate-900 placeholder:text-slate-600 focus:outline-emerald-700" />
      </label>
      <div className={`grid items-center gap-2 ${monthOptions && !inlineGreenFeeFilters ? 'grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,1fr)]' : 'grid-cols-2'}`}>
        <p role="status" aria-live="polite" aria-atomic="true" className="text-sm font-bold tabular-nums text-emerald-950">{courseCountLabel(filtered.length)}</p>
        {monthOptions && !inlineGreenFeeFilters && <PortugalTravelMonth compact months={monthOptions} value={month} onChange={changeTravelMonth} />}
        <button ref={filterTrigger} type="button" aria-haspopup="dialog" aria-controls={sheetId} aria-expanded={sheetOpen} onClick={showFilters} className="inline-flex min-h-11 items-center justify-center gap-1 rounded-xl border border-emerald-900/15 bg-white px-1.5 text-sm font-semibold text-emerald-950 focus-visible:outline-2 focus-visible:outline-emerald-700">
          Filters {activeFilters > 0 && <span className="rounded-full bg-emerald-100 px-1.5 text-xs" aria-label={`${activeFilters} active`}>{activeFilters}</span>}<span aria-hidden="true" className="ml-0.5">☰</span>
        </button>
      </div>
      <dialog ref={sheetRef} id={sheetId} aria-labelledby={`${sheetId}-title`} aria-describedby={`${sheetId}-description`} onClose={restoreFilterFocus} onClick={(event) => {if (event.target === event.currentTarget) closeFilters()}} className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[86dvh] w-full max-w-none overflow-hidden rounded-t-3xl bg-white text-slate-900 shadow-xl backdrop:bg-emerald-950/65 md:hidden">
        <div className="flex max-h-[86dvh] flex-col">
          <div className="shrink-0 px-5 pb-3 pt-3">
            <div aria-hidden="true" className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-emerald-900/15" />
            <div className="flex items-center justify-between gap-3">
              <h2 id={`${sheetId}-title`} className="text-xl font-bold text-emerald-950">Filters</h2>
              <button type="button" aria-label="Close filters" onClick={closeFilters} className="grid min-h-11 min-w-11 place-items-center rounded-xl text-2xl text-emerald-950 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-emerald-700">×</button>
            </div>
            <p id={`${sheetId}-description`} className="text-sm leading-5 text-slate-600">Adjust as much or as little as you need. The course list stays where you left it.</p>
          </div>
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-5 pb-4">
            <div className="grid gap-3">
              {(countryQuery !== 'ireland' || areaChoices.length > 1) && select('Area','area',areaChoices,true)}
              {rateControls(true)}
              {!inlineGreenFeeFilters && select('Price band','price',(rateType || isAffordableLinks) ? availablePriceBands.map(b=>({value:b.value,label:irelandRateBandLabel(b.value.length,rateCurrency)})) : priceChoices,true)}
              {!hideCourseType && select('Course type','courseType',typeChoices,true)}
              {select('Holes','holes',holesChoices,true)}
              {select('Visitor access','when',accessChoices,true)}
              {(filters.county || (countryQuery === 'ireland' && showCounty)) && select(regionLabel,'county',optionNames(counties),true)}
            </div>
            {distanceOptions(true)}
            <div className="grid gap-3 border-t border-slate-100 pt-3">
              {sortControl(true)}
              <div>{mapControl()}</div>
            </div>
            {pricingNotice && <p className="text-xs leading-5 text-slate-600"><strong>Price guide:</strong> {pricingNotice}</p>}
            <p className="text-xs leading-5 text-slate-600">{isIrelandExplorer ? "Select a rate type to filter with published prices instead of the general budget band." : "Price bands can vary by month and tee time."} {filterUsageNote}</p>
          </div>
          <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">Matching courses: {filtered.length}</p>
          <div className="grid shrink-0 grid-cols-[auto_1fr] gap-3 border-t border-emerald-900/10 px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
            <button type="button" onClick={() => {clear();setView('list')}} className="min-h-11 rounded-xl border border-emerald-900/15 px-4 text-sm font-semibold text-emerald-950">Clear all</button>
            <button type="button" onClick={closeFilters} className="min-h-11 rounded-xl bg-emerald-900 px-4 text-sm font-semibold text-white hover:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800">Show {courseCountLabel(filtered.length)}</button>
          </div>
        </div>
      </dialog>
    </div>}
    <div className={`mb-5 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70 lg:p-5 ${compactMobile ? 'hidden md:block' : ''}`}>
      {monthOptions && !inlineGreenFeeFilters && <div className="mb-4 grid items-end gap-3 rounded-2xl bg-emerald-50 p-4 sm:grid-cols-2">
        <PortugalTravelMonth months={monthOptions} value={month} onChange={changeTravelMonth} />
        <p className="text-xs leading-5 text-emerald-950">{isIrelandExplorer ? "Choose a rate type to filter by the published price for that rate. General price guide uses indicative budget bands." : "Compare visitor green-fee bands for your month. Rates can change within a month and by tee time."} {month && <Link className="font-semibold underline" href={plannerHref}>Use this month in the trip planner</Link>}</p>
      </div>}
      {rateControls()}
      {pricingFocus && !inlineGreenFeeFilters && <div className="mb-5"><h2 className="text-xl font-bold text-slate-900">Choose your visitor price band</h2><div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={()=>change('price','')} aria-pressed={!filters.price} className={`rounded-xl border px-4 py-3 text-sm font-semibold ${!filters.price?'bg-emerald-800 text-white':'border-slate-300'}`}>All prices</button>{availablePriceBands.map(b=><button key={b.value} type="button" onClick={()=>change('price',b.value)} aria-pressed={filters.price===b.value} className={`rounded-xl border px-4 py-3 text-left text-sm ${filters.price===b.value?'bg-emerald-800 text-white':'border-slate-300'}`}><strong className="block">{(rateType || isAffordableLinks) ? rateCurrency.repeat(b.value.length) : b.value}</strong><span className="mt-1 block text-xs">{(rateType || isAffordableLinks) ? irelandRateBandLabel(b.value.length,rateCurrency) : b.range}</span></button>)}</div></div>}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <label className="text-sm font-semibold text-slate-700">Search courses, towns or {regionPlural}<input className={control} value={filters.search} onChange={e=>change('search',e.target.value)} placeholder="Course name or location" /></label>
        {showCounty && select(regionLabel,'county',optionNames(counties))}
        {compactMobile && filters.area && select('Area','area',areaChoices)}
        {!pricingFocus && select('Price','price',(rateType || isAffordableLinks) ? availablePriceBands.map(b=>({value:b.value,label:irelandRateBandLabel(b.value.length,rateCurrency)})) : priceChoices)}
        {!hideCourseType && select('Course type','courseType',typeChoices)}
        {select('Holes','holes',holesChoices)}
        {select('When can you play?','when',accessChoices)}
      </div>
      {pricingNotice && <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950 ring-1 ring-amber-200"><strong>Price guide:</strong> {pricingNotice}</p>}
      <p className="mt-3 text-xs leading-5 text-slate-500">{filterUsageNote}</p>
      {distanceOptions()}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">{sortControl()}<div className="flex flex-wrap gap-2"><button type="button" onClick={clear} className="rounded-full border border-slate-300 px-4 py-2.5 text-sm font-semibold">Clear filters</button>{mapControl()}</div></div>
      {initialRadiusKm && <p className="mt-3 text-xs leading-5 text-slate-500">This guide covers courses within {initialRadiusKm} km of {originName}. Distance filters refine this guide; for other locations, use <a className="font-semibold text-emerald-800 underline" href={`/filters?country=${encodeURIComponent(countryName)}`}>{countryName} advanced search</a>.</p>}
      <p role="status" aria-live="polite" className="mt-4 text-sm text-slate-600">Showing <strong>{filtered.length}</strong> of {courses.length} golf courses in {countyName}.</p>
    </div>
    {filtered.length===0 ? <div className="rounded-3xl bg-white p-6 text-center">{(rateType || isAffordableLinks) ? 'No confirmed published rates match. Try a different month, rate type or price limit.' : 'No courses match these filters. Try clearing a filter.'}</div> : <>{view==='map' && <div className="mb-5"><CountyCourseMap courses={!isIrelandExplorer && month ? filtered.map(c => ({...c, price_range: c.portugalPrices?.[month] ? travelBandLabel(c.portugalPrices[month]) : null})) : rateResults ? filtered.map(c=>({...c,price_range:rateCardProps(c.id).irelandSelectedRate?.band??null})) : filtered} initialCenter={initialCenter}/></div>}{groups ? <div className="space-y-8">{groups.map(group => {
      const matches = filtered.filter(c=>group.counties.some(county=>county.toLowerCase()===c.region?.trim().toLowerCase()))
      if (!matches.length) return null
      return <section key={group.key} id={group.key} className="scroll-mt-24"><div className="mb-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70 lg:p-6"><p className="text-xs font-semibold text-emerald-700">{matches.length} links courses</p><h2 className="mt-1 text-xl font-bold text-slate-900">{group.name}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{group.description}</p>{group.key==='dublin-east' && <a href="/links-golf-near-dublin" className="mt-3 inline-block text-sm font-semibold text-emerald-800">Staying in Dublin? See Links Golf Near Dublin →</a>}</div>{renderCards(matches)}</section>
    })}{renderCards(filtered.filter(c=>!groups.some(g=>g.counties.some(county=>county.toLowerCase()===c.region?.trim().toLowerCase()))))}</div> : renderCards(filtered.slice(0,visibleCount))}{!groups && visibleCount<filtered.length && <button type="button" onClick={()=>setVisibleCount(n=>n+24)} className="mx-auto mt-5 block rounded-full bg-emerald-800 px-6 py-3 font-semibold text-white">Show more courses ({Math.min(24,filtered.length-visibleCount)})</button>}</>}
  </div>
}
