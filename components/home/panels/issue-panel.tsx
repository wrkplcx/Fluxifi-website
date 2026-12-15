"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { EASE } from "@/components/fx/motion"
import { PanelFrame, usePanelActive } from "@/components/home/panels/panel-frame"

const EVENTS = [
  { time: "09:02", text: "Reported by the front desk" },
  { time: "09:06", text: "Picked up by Fluxifi" },
  { time: "09:14", text: "Traced to the HDMI extender at the credenza, port 2", key: true },
  { time: "09:20", text: "AV vendor dispatched" },
  { time: "11:35", text: "Extender replaced" },
  { time: "11:40", text: "Tested and closed" },
]

const KEY_INDEX = EVENTS.findIndex((e) => e.key)

export function IssuePanel() {
  const { ref, active } = usePanelActive()
  const reduce = useReducedMotion()
  const step = reduce ? 0 : 0.15
  const ringDelay = KEY_INDEX * step

  return (
    <PanelFrame
      frameRef={ref}
      caption="FIG. 03 / ROOM ISSUE, TRACED / SAMPLE DATA"
      label="Sample room issue 1042 in Boardroom 14A: a blank left display traced to the HDMI extender at the credenza, fixed and closed the same morning"
    >
      <div className="flex flex-wrap items-center justify-between gap-[1em] border-b border-border px-[1.5em] py-[1em]">
        <p className="flex flex-wrap gap-x-[1.6em] gap-y-[0.3em] font-mono text-[0.9em]">
          <span>ISSUE 1042</span>
          <span className="text-muted-foreground">Boardroom 14A</span>
          <span className="text-muted-foreground">Chicago HQ</span>
        </p>
        <span className="border border-foreground px-[0.7em] py-[0.25em] font-mono text-[0.8em] tracking-[0.08em]">
          RESOLVED
        </span>
      </div>

      <div className="px-[1.5em] pt-[1.4em] pb-[1em]">
        <p className="text-[2.1em] leading-tight font-medium tracking-[-0.02em]">No content on the left display.</p>
      </div>

      <div className="flex flex-1 flex-col gap-[1.2em] px-[1.5em] pb-[1em] lg:flex-row lg:gap-0">
        <ol className="order-2 flex flex-col justify-center lg:order-1 lg:flex-1 lg:pr-[1.5em]">
          {EVENTS.map((e, i) => (
            <motion.li
              key={e.time}
              className="grid grid-cols-[3.6em_1.4em_1fr] items-stretch"
              initial={false}
              animate={{ opacity: active ? 1 : 0, y: active || reduce ? 0 : 4 }}
              transition={{ duration: reduce ? 0 : 0.4, ease: EASE, delay: active ? i * step : 0 }}
            >
              <span className="py-[0.55em] font-mono text-[0.9em] text-muted-foreground lg:py-[0.9em]">{e.time}</span>
              <span className="relative flex items-center justify-center" aria-hidden="true">
                <span
                  className={`absolute w-px bg-border ${i === 0 ? "top-1/2" : "top-0"} ${i === EVENTS.length - 1 ? "bottom-1/2" : "bottom-0"}`}
                />
                <span
                  className={`relative size-[0.45em] rounded-full ${e.key ? "bg-primary" : "bg-muted-foreground"}`}
                />
              </span>
              <span className={`py-[0.55em] lg:py-[0.8em] ${e.key ? "text-primary" : ""}`}>{e.text}</span>
            </motion.li>
          ))}
        </ol>

        <div className="order-1 flex flex-col justify-center gap-[0.6em] border-border lg:order-2 lg:w-[42%] lg:border-l lg:pl-[1.5em]">
          <div className="relative">
            <Image
              src="/images/hero-room-3d.png"
              alt=""
              width={2600}
              height={1495}
              sizes="(min-width: 1024px) 24vw, 90vw"
              className="block h-auto w-full"
            />
            <motion.span
              aria-hidden="true"
              className={`absolute top-[37%] left-[27%] aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary ${active && !reduce ? "issue-ring" : ""}`}
              style={{ animationDelay: `${ringDelay}s` }}
              initial={false}
              animate={{ opacity: active ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.3, delay: active ? ringDelay : 0 }}
            />
          </div>
          <p className="font-mono text-[0.8em] tracking-[0.08em] text-muted-foreground">FAULT / EXTENDER, CREDENZA</p>
        </div>
      </div>

      <p className="border-t border-border px-[1.5em] py-[0.9em] font-mono text-[0.85em] tracking-[0.08em]">
        {"VENDOR CALLS MADE BY THE CLIENT'S TEAM: 0"}
      </p>
    </PanelFrame>
  )
}
