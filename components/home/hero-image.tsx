"use client"

import { useId, type CSSProperties } from "react"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { EASE } from "@/components/fx/motion"

const EDGE_MASK =
  "linear-gradient(to right, transparent 0%, #000 25%), linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%)"

const MASK_STYLE: CSSProperties = {
  maskImage: EDGE_MASK,
  WebkitMaskImage: EDGE_MASK,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
}

const ROOM = [
  "M0.0,98.0 L697.0,118.0",
  "M697.0,118.0 L1600.0,92.0",
  "M697.0,118.0 L712.0,660.0",
  "M0.0,832.0 L712.0,660.0",
  "M712.0,660.0 L1600.0,898.0",
]

const FURNITURE = [
  { d: "M178.0,745.0 L820.0,573.0 L1215.0,658.0 L345.0,972.0 Z" },
  { d: "M178.0,745.0 L180.0,757.0 L346.0,984.0 L345.0,972.0" },
  { d: "M346.0,984.0 L1216.0,669.0 L1215.0,658.0" },
  { d: "M528.0,912.0 L528.0,1042.0 L672.0,1100.0 L745.0,1082.0 L745.0,905.0", stroke: "#77777A" },
]

const DEVICES = [
  "M1585.0,193.0 L1513.0,502.0 L804.0,451.0 L810.0,283.0 Z",
  "M1074.0,252.3 L1062.0,469.6",
  "M983.0,472.0 L1128.0,480.0 L1128.0,505.0 L983.0,497.0 Z",
  "M689.0,621.0 L776.0,635.0 L760.0,696.0 L748.0,702.0 L666.0,682.0 Z",
]

const FOV = ["M1055,490 L178,745", "M1055,490 L1215,658"]

const LABELS = [
  { line: "M1300,300 L1180,150 L1140,150", cx: 1300, cy: 300, x: 1132, y: 156, text: "Display" },
  { line: "M1060,498 L1010,560 L970,560", cx: 1060, cy: 498, x: 962, y: 566, text: "Video bar" },
  { line: "M725,640 L560,520 L520,520", cx: 725, cy: 640, x: 512, y: 526, text: "Touch panel" },
]

function draw(start: number, duration: number): CSSProperties {
  return { "--hero-t": `${start}s`, "--hero-d": `${duration}s` } as CSSProperties
}

export function HeroImage({
  sizes,
  priority = false,
  masked = false,
}: {
  sizes: string
  priority?: boolean
  masked?: boolean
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
      <div className="relative aspect-[1600/1279] max-h-full w-full" style={masked ? MASK_STYLE : undefined}>
        <Image
          src="/images/hero-room-photo.jpg"
          alt="Huddle room with two wall displays, a video bar below them, and a touch panel on the table, each outlined and labeled"
          fill
          priority={priority}
          sizes={sizes}
          className="hero-photo object-contain object-left"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 1600 1279"
          preserveAspectRatio="xMinYMid meet"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="hero-lines absolute inset-0 h-full w-full"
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
              {FURNITURE.map((p) => (
                <path
                  key={p.d}
                  d={p.d}
                  stroke={p.stroke}
                  pathLength={1}
                  className="hero-draw"
                  style={draw(0.4, 0.7)}
                />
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

          <g id="labels" className="hero-labels font-sans" fontSize="19" fill="#E6E6E2" stroke="#E6E6E2" strokeWidth="1">
            {LABELS.map((l) => (
              <g key={l.text}>
                <path d={l.line} opacity="0.75" fill="none" />
                <circle cx={l.cx} cy={l.cy} r="3.5" stroke="none" />
                <text x={l.x} y={l.y} stroke="none" textAnchor="end">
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
