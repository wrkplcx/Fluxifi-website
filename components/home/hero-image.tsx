"use client"

import { useId, type CSSProperties } from "react"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { EASE } from "@/components/fx/motion"

const EDGE_MASK =
  "linear-gradient(to right, transparent 0%, #000 40%), linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%)"

const MASK_STYLE: CSSProperties = {
  maskImage: EDGE_MASK,
  WebkitMaskImage: EDGE_MASK,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
}

const ROOM = [
  "M0.0,86.6 L690.8,112.0",
  "M690.8,112.0 L1600.0,90.6",
  "M690.8,112.0 L711.6,658.0",
  "M0.0,835.9 L711.6,658.0",
  "M711.6,658.0 L1600.0,907.0",
]

const FURNITURE = [
  "M1219.7,656.7 L357.7,984.3 L173.7,747.5 L813.5,570.5 Z",
  "M173.7,747.5 L174.7,757.5 L358.7,994.3 L357.7,984.3",
  "M358.7,994.3 L1220.7,665.7 L1219.7,656.7",
]

const DEVICES = [
  "M1588.8,188.1 L1517.0,502.9 L802.6,456.2 L802.9,283.8 Z",
  "M1073.2,250.9 L1054.4,472.6",
  "M984.0,473.0 L1131.0,480.0 L1131.0,506.0 L984.0,496.0 Z",
  "M689.0,621.0 L776.0,635.0 L760.0,696.0 L748.0,702.0 L666.0,682.0 Z",
]

const FOV = ["M1057.5,488.8 L173.7,747.5", "M1057.5,488.8 L1219.7,656.7"]

const LABELS = [
  { line: "M900,330 L860,270 L820,270", cx: 900, cy: 330, x: 812, y: 276, text: "Display" },
  { line: "M1058,495 L1010,560 L970,560", cx: 1058, cy: 495, x: 962, y: 566, text: "Video bar" },
  { line: "M666,592 L728,647", cx: 728, cy: 647, x: 658, y: 598, text: "Touch panel" },
]

function draw(start: number, duration: number): CSSProperties {
  return { "--hero-t": `${start}s`, "--hero-d": `${duration}s` } as CSSProperties
}

export function HeroImage({
  sizes,
  priority = false,
  cover = false,
}: {
  sizes: string
  priority?: boolean
  cover?: boolean
}) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, "")
  const glowId = `hero-glow-${uid}`
  const fovMaskId = `hero-fov-${uid}`

  return (
    <motion.div
      className="flex h-full w-full items-center"
      initial={{ scale: 1 }}
      animate={reduce ? { scale: 1 } : { scale: 1.03 }}
      transition={reduce ? { duration: 0 } : { duration: 20, ease: EASE }}
    >
      <div
        className={cover ? "relative h-full w-full" : "relative aspect-[1600/1279] w-full"}
      >
        <Image
          src="/images/hero-room-photo.jpg"
          alt="Huddle room with two wall displays, a video bar below them, and a touch panel on the table, each outlined and labeled"
          fill
          priority={priority}
          sizes={sizes}
          style={cover ? MASK_STYLE : undefined}
          className={`hero-photo absolute inset-0 h-full w-full ${
            cover ? "object-cover object-[right_center]" : "object-fill"
          }`}
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 1600 1279"
          preserveAspectRatio={cover ? "xMaxYMid slice" : "xMidYMid meet"}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="hero-lines absolute inset-0 h-full w-full"
          style={cover ? MASK_STYLE : undefined}
        >
          <defs>
            <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <mask id={fovMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1279">
              {FOV.map((d) => (
                <path
                  key={d}
                  d={d}
                  pathLength={1}
                  stroke="#fff"
                  strokeWidth="6"
                  className="hero-draw"
                  style={draw(1.2, 0.5)}
                />
              ))}
            </mask>
          </defs>

          <g className="hero-fade-out">
            <g id="room" stroke="#77777A" strokeWidth="1.4">
              {ROOM.map((d) => (
                <path key={d} d={d} pathLength={1} className="hero-draw" style={draw(0, 0.7)} />
              ))}
            </g>
          </g>

          <g className="hero-fade-out">
            <g id="furniture" stroke="#E6E6E2" strokeWidth="1.6">
              {FURNITURE.map((d) => (
                <path key={d} d={d} pathLength={1} className="hero-draw" style={draw(0.4, 0.7)} />
              ))}
            </g>
          </g>

          <g className="hero-devices">
            <g id="devices" stroke="#F4A023" strokeWidth="2.2" filter={`url(#${glowId})`}>
              {DEVICES.map((d) => (
                <path key={d} d={d} pathLength={1} className="hero-draw" style={draw(0.8, 0.6)} />
              ))}
            </g>
          </g>

          <g className="hero-fade-out">
            <g id="fov" stroke="#F4A023" strokeWidth="1" strokeDasharray="6 8" opacity="0.55" mask={`url(#${fovMaskId})`}>
              {FOV.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          </g>
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 1600 1279"
          preserveAspectRatio={cover ? "xMaxYMid slice" : "xMidYMid meet"}
          fill="none"
          className="hero-lines absolute inset-0 h-full w-full"
        >
          <g id="labels" className="hero-labels font-sans" fontSize="19" fill="#E6E6E2" stroke="#E6E6E2" strokeWidth="1">
            {LABELS.map((l) => (
              <g key={l.text}>
                <path d={l.line} opacity="0.75" fill="none" />
                <circle cx={l.cx} cy={l.cy} r="3.5" stroke="none" />
                <text x={l.x} y={l.y} stroke="none" textAnchor={l.anchor ?? "end"}>
                  {l.text}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>
    </motion.div>
  )
}
