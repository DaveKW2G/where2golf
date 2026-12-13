'use client'

import { useEffect, useRef, type ReactNode } from 'react'

export default function AlgarveGuideDisclosure({ children }: { children: ReactNode }) {
  const detailsRef = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 47.999rem)')
    function openPricingGuide() {
      if (mobile.matches && window.location.hash === '#pricing-guide' && detailsRef.current) {
        detailsRef.current.open = true
      }
    }

    openPricingGuide()
    window.addEventListener('hashchange', openPricingGuide)
    mobile.addEventListener('change', openPricingGuide)
    return () => {
      window.removeEventListener('hashchange', openPricingGuide)
      mobile.removeEventListener('change', openPricingGuide)
    }
  }, [])

  return (
    <details ref={detailsRef} className="group bg-emerald-800 px-5 pb-3 text-white md:hidden">
      <summary className="mx-auto flex min-h-8 max-w-[480px] cursor-pointer list-none items-center gap-2 rounded-sm text-sm font-semibold text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200 [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Read less</span>
        <span aria-hidden="true" className="group-open:hidden">+</span><span aria-hidden="true" className="hidden group-open:inline">−</span>
      </summary>
      <div className="mx-auto max-w-[480px] space-y-3 pb-3 pt-2 text-sm leading-6 text-emerald-50">
        <h2 className="text-base font-semibold text-white">Where to play golf in the Algarve</h2>
        {children}
      </div>
    </details>
  )
}
