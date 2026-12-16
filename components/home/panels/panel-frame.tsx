"use client"

import { createContext, useContext, useRef, type ReactNode } from "react"
import { useInView } from "framer-motion"

/** Set by the pinned stage; null when a panel renders outside it (mobile stack). */
export const PanelActiveContext = createContext<boolean | null>(null)

export function usePanelActive() {
  const ref = useRef<HTMLDivElement>(null)
  const pinned = useContext(PanelActiveContext)
  const inView = useInView(ref, { amount: 0.35 })
  return { ref, active: pinned ?? inView }
}

export function PanelFrame({
  caption,
  label,
  children,
  frameRef,
}: {
  caption: string
  label: string
  children: ReactNode
  frameRef: React.Ref<HTMLDivElement>
}) {
  return (
    <figure
      ref={frameRef}
      aria-label={label}
      className="w-full border border-border bg-background text-foreground [container-type:inline-size] lg:aspect-[16/10] lg:w-[min(100%,calc((100svh-12rem)*1.6))]"
    >
      <div className="flex h-full flex-col text-[length:12px] lg:text-[length:clamp(9px,1.3cqw,15px)]">
        <figcaption className="border-b border-border px-[1.5em] py-[0.9em] font-mono text-[0.85em] tracking-[0.08em] text-muted-foreground">
          {caption}
        </figcaption>
        {children}
      </div>
    </figure>
  )
}
