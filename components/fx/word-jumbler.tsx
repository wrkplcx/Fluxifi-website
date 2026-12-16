"use client"

import { useEffect, useRef, useState } from "react"
import { useInView, useReducedMotion } from "framer-motion"

const GLYPHS = "abcdefghijklmnopqrstuvwxyz"
const SCRAMBLE_MS = 700
const FRAME_MS = 45

type WordJumblerProps = {
  words: string[]
  interval?: number
  className?: string
}

export function WordJumbler({ words, interval = 2400, className = "" }: WordJumblerProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { amount: 0.5 })
  const reduce = useReducedMotion()
  const [text, setText] = useState(words[0])
  const indexRef = useRef(0)

  useEffect(() => {
    if (!inView) return
    let raf = 0

    const timer = window.setInterval(() => {
      const next = (indexRef.current + 1) % words.length
      indexRef.current = next
      const target = words[next]

      if (reduce) {
        setText(target)
        return
      }

      const start = performance.now()
      let lastFrame = 0
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / SCRAMBLE_MS)
        if (now - lastFrame >= FRAME_MS || progress === 1) {
          lastFrame = now
          const revealed = Math.floor(progress * target.length)
          let out = ""
          for (let i = 0; i < target.length; i++) {
            out += i < revealed ? target[i] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          }
          setText(out)
        }
        if (progress < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, interval)

    return () => {
      window.clearInterval(timer)
      cancelAnimationFrame(raf)
    }
  }, [inView, reduce, words, interval])

  return (
    <span ref={ref} className={`inline-grid justify-items-start ${className}`}>
      {words.map((word) => (
        <span key={word} aria-hidden="true" className="invisible col-start-1 row-start-1">
          {word}
        </span>
      ))}
      <span aria-hidden="true" className="col-start-1 row-start-1 whitespace-nowrap [contain:inline-size]">
        {text}
      </span>
      <span className="sr-only">{words.join(", ")}</span>
    </span>
  )
}
