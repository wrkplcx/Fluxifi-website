"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { ProofFrame } from "@/components/home/proof/proof-frame"

const TOTAL = 20
const STEP = 0.04
const BEFORE_FILLED = 4

const LABEL = "font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground md:text-[12px]"

function Squares({
  filled,
  fillClass,
  show,
  startDelay,
  instant,
}: {
  filled: number
  fillClass: string
  show: boolean
  startDelay: number
  instant: boolean
}) {
  return (
    <div className="flex gap-2" aria-hidden="true">
      {Array.from({ length: TOTAL }, (_, i) => {
        const isFilled = i < filled
        return (
          <div key={i} className="relative aspect-square max-w-5 flex-1 border border-[color:var(--dim)]">
            {isFilled ? (
              <motion.div
                className={`absolute -inset-px ${fillClass}`}
                initial={false}
                animate={{ opacity: show || instant ? 1 : 0 }}
                transition={{ duration: instant ? 0 : 0.2, delay: instant ? 0 : startDelay + i * STEP }}
              />
            ) : null}
          </div>
        )
      })}
    </div>
  )
}

export function CoverageFigure() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduce = !!useReducedMotion()
  const afterDelay = BEFORE_FILLED * STEP + 0.3

  const rows = [
    {
      label: "Before / consultant per project",
      filled: BEFORE_FILLED,
      fillClass: "bg-muted-foreground",
      note: "3 to 5 projects a year got drawings and documentation.",
      noteClass: "text-muted-foreground",
      delay: 0,
    },
    {
      label: "Now / one flat fee",
      filled: TOTAL,
      fillClass: "bg-primary",
      note: "All 15 to 20 projects a year.",
      noteClass: "text-foreground",
      delay: afterDelay,
    },
  ]

  return (
    <ProofFrame
      frameRef={ref}
      caption="FIG. 05 / PROJECT COVERAGE / CLIENT RESULT"
      label="Client result: before, with a consultant per project, 4 of every 20 projects got drawings and documentation. Now, under one flat fee, all 20 do. 80 offices, 400 rooms, 1 standard."
    >
      <div className="flex flex-1 flex-col">
        {rows.map((r, i) => (
          <div
            key={r.label}
            className={`flex flex-1 flex-col justify-center gap-4 px-6 py-8 md:flex-row md:items-center md:gap-8 ${i > 0 ? "border-t border-border" : ""}`}
          >
            <p className={`${LABEL} md:w-[34%] md:shrink-0`}>{r.label}</p>
            <div className="flex flex-1 flex-col gap-3">
              <Squares filled={r.filled} fillClass={r.fillClass} show={inView} startDelay={r.delay} instant={reduce} />
              <p className={`text-[14px] leading-relaxed ${r.noteClass}`}>{r.note}</p>
            </div>
          </div>
        ))}
      </div>

      <ul className="flex flex-wrap gap-x-10 gap-y-2 border-t border-border px-6 py-4 font-mono text-[12px] uppercase tracking-[0.08em] text-foreground">
        <li>80 offices</li>
        <li>400 rooms</li>
        <li>1 standard</li>
      </ul>
    </ProofFrame>
  )
}
