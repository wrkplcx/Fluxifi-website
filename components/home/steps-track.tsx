"use client"

import { useRef, useState } from "react"
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion"

type Step = { number: string; title: string; body: string }

export function StepsTrack({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "start 0.35"] })
  const fill = useTransform(scrollYProgress, (v) => (reduce ? 1 : v))
  const [progress, setProgress] = useState(0)

  useMotionValueEvent(scrollYProgress, "change", setProgress)

  const current = reduce ? 1 : progress

  return (
    <div ref={ref} className="flex flex-col">
      <div aria-hidden="true" className="relative h-px w-full bg-border">
        <motion.div className="absolute inset-0 origin-left bg-primary" style={{ scaleX: fill }} />
      </div>
      <ol className="grid grid-cols-1 gap-y-10 pt-10 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => {
          const lit = current > i / steps.length + 0.02 || current >= 1
          return (
            <li
              key={step.number}
              className={`flex flex-col gap-3 pr-8 transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${lit ? "opacity-100" : "opacity-30"}`}
            >
              <span className={`font-mono text-sm transition-colors duration-700 ${lit ? "text-primary" : "text-foreground"}`}>
                {step.number}
              </span>
              <h4 className="text-[22px] leading-tight font-medium tracking-[-0.02em]">{step.title}</h4>
              <p className="text-base leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
