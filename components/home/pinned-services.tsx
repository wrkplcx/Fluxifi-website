"use client"

import { useRef, useState, type ReactNode } from "react"
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion"
import { EASE } from "@/components/fx/motion"
import { PanelActiveContext } from "@/components/home/panels/panel-frame"

export type Service = { number: string; title: string; body: string }

export function PinnedServices({ items, images }: { items: Service[]; images: ReactNode[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(items.length - 1, Math.max(0, Math.floor(v * items.length))))
  })

  const fade = reduce ? { duration: 0 } : { duration: 0.8, ease: EASE }

  return (
    <div ref={ref} className="relative hidden lg:block" style={{ height: `${(items.length + 1) * 100}svh` }}>
      <div className="sticky top-0 flex h-svh items-center pt-16">
        <div className="shell grid-12 items-center">
          <div className="relative col-span-5 py-4">
            <div aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-border">
              <motion.div className="h-full w-full origin-top bg-primary" style={{ scaleY: scrollYProgress }} />
            </div>
            <ol className="flex flex-col gap-14 pl-10">
              {items.map((item, i) => {
                const on = i === active
                return (
                  <li key={item.number} aria-current={on ? "step" : undefined} className="flex flex-col gap-3">
                    <span
                      className={`font-mono text-sm transition-colors duration-700 ${on ? "text-primary" : "text-dim"}`}
                    >
                      {item.number}
                    </span>
                    <h3
                      className={`text-[clamp(26px,2.4vw,36px)] leading-tight font-medium tracking-[-0.02em] transition-colors duration-700 ${on ? "text-foreground" : "text-dim"}`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`t-body whitespace-pre-line transition-colors duration-700 ${on ? "text-foreground" : "text-dim"}`}
                    >
                      {item.body}
                    </p>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="relative col-span-7 h-[calc(100svh-12rem)]">
            {images.map((image, i) => (
              <motion.div
                key={i}
                inert={i !== active}
                className="absolute inset-0 flex items-center justify-start"
                initial={false}
                animate={{ opacity: i === active ? 1 : 0 }}
                transition={fade}
              >
                <PanelActiveContext.Provider value={i === active}>{image}</PanelActiveContext.Provider>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
