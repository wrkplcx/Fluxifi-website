"use client"

import { animate, motion, useInView, useReducedMotion } from "framer-motion"
import { useEffect, useRef, useState, type ReactNode } from "react"

export const EASE = [0.16, 1, 0.3, 1] as const

type HeadingTag = "h1" | "h2" | "h3" | "p"

export function RevealLines({
  lines,
  as: Tag = "h2",
  className = "",
  lineClassName = "",
  stagger = 0.08,
}: {
  lines: ReactNode[]
  as?: HeadingTag
  className?: string
  lineClassName?: string
  stagger?: number
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const reduce = useReducedMotion()
  const shown = inView || reduce

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className={`-mb-[0.14em] block overflow-hidden pb-[0.14em] ${lineClassName}`}>
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            animate={shown ? { y: "0%" } : { y: "110%" }}
            transition={reduce ? { duration: 0 } : { duration: 0.9, ease: EASE, delay: i * stagger }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function FadeUp({
  children,
  className = "",
  delay = 0,
  amount = 0.2,
}: {
  children: ReactNode
  className?: string
  delay?: number
  amount?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount })
  const reduce = useReducedMotion()
  const shown = inView || reduce

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={reduce ? { duration: 0 } : { duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

export function Hairline({ className = "bg-border" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0 })
  const reduce = useReducedMotion()
  const shown = inView || reduce

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={`h-px w-full origin-left ${className}`}
      initial={{ scaleX: 0 }}
      animate={shown ? { scaleX: 1 } : { scaleX: 0 }}
      transition={reduce ? { duration: 0 } : { duration: 0.9, ease: EASE }}
    />
  )
}

function splitValue(value: string) {
  const match = value.match(/^(\D*)(\d{1,3}(?:,\d{3})+|\d+(?:\.\d+)?)(.*)$/)
  if (!match) return null
  return {
    prefix: match[1],
    target: Number(match[2].replace(/,/g, "")),
    grouped: match[2].includes(","),
    suffix: match[3],
  }
}

  export function FadeIn({
  children,
  className = "",
  delay = 0,
  }: {
  children: ReactNode
  className?: string
  delay?: number
  }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()
  const shown = inView || reduce

  return (
  <motion.span
  ref={ref}
  className={`inline-block ${className}`}
  initial={{ opacity: 0 }}
  animate={{ opacity: shown ? 1 : 0 }}
  transition={reduce ? { duration: 0 } : { duration: 0.8, ease: EASE, delay }}
  >
  {children}
  </motion.span>
  )
  }

  export function CountUp({
  value,
  className = "",
  duration = 0.9,
  }: {
  value: string
  className?: string
  duration?: number
  }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()
  const parts = splitValue(value)
  const [current, setCurrent] = useState(0)
  
  useEffect(() => {
  if (!parts || !inView || reduce) return
  const controls = animate(0, parts.target, {
  duration,
      ease: EASE,
      onUpdate: (v) => setCurrent(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, parts?.target])

  if (!parts) return <span className={className}>{value}</span>

  const number = parts.grouped ? current.toLocaleString("en-US") : String(current)
  const display = reduce ? value : `${parts.prefix}${number}${parts.suffix}`

  return (
    <span ref={ref} className={`relative inline-block tabular-nums ${className}`}>
      <span aria-hidden="true" className="invisible">
        {value}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {display}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  )
}
