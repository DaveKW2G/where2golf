'use client'

import { useEffect, useRef, type ReactNode } from "react";

export default function IrelandGuideDisclosure({ id, children }: { id?: string; children: ReactNode }) {
  const panel = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function revealAnchor() {
      if (!panel.current || !window.location.hash) return;
      let target: HTMLElement | null;
      try {
        target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      } catch {
        return;
      }
      if (!target || !panel.current.contains(target)) return;
      panel.current.open = true;
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    }
    revealAnchor();
    window.addEventListener("hashchange", revealAnchor);
    return () => window.removeEventListener("hashchange", revealAnchor);
  }, []);

  return (
    <details id={id} ref={panel} className="group mb-3 scroll-mt-4 rounded-2xl bg-white ring-1 ring-emerald-900/10">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-2xl px-4 text-sm font-semibold text-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Read more about this guide</span>
        <span className="hidden group-open:inline">Hide guide</span>
        <span aria-hidden="true" className="ml-auto group-open:hidden">+</span>
        <span aria-hidden="true" className="ml-auto hidden group-open:inline">−</span>
      </summary>
      <div className="border-t border-emerald-900/10 p-3 sm:p-4">{children}</div>
    </details>
  );
}
