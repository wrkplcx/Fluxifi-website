"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { EASE } from "@/components/fx/motion"

export function StruckQuote({ quote, answer, index }: { quote: string; answer: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduce = useReducedMotion()
  const shown = inView || reduce

  return (
    <div
      ref={ref}
      className={`flex flex-col gap-6 border-border lg:pr-8 ${index > 0 ? "border-t pt-12 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8" : ""}`}
    >
      <blockquote className="text-[clamp(26px,2.4vw,36px)] leading-[1.15] font-medium tracking-[-0.02em] text-muted-foreground">
        <motion.span
          className="strike"
          initial={{ backgroundSize: "0% 1px" }}
          animate={shown ? { backgroundSize: "100% 1px" } : { backgroundSize: "0% 1px" }}
          transition={reduce ? { duration: 0 } : { duration: 0.9, ease: EASE, delay: index * 0.12 }}
        >
          {"\u201C"}
          {quote}
          {"\u201D"}
        </motion.span>
      </blockquote>
      <motion.p
        className="t-body text-foreground"
        initial={{ opacity: 0, y: 16 }}
        animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={reduce ? { duration: 0 } : { duration: 0.8, ease: EASE, delay: 0.8 + index * 0.12 }}
      >
        {answer}
      </motion.p>
    </div>
  )
}
