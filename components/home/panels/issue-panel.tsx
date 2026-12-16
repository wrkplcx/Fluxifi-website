"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { EASE } from "@/components/fx/motion"
import { PanelFrame, usePanelActive } from "@/components/home/panels/panel-frame"

const CHECKS = [
  { name: "People in the room", finding: "Meeting was booked and started correctly", tag: "CLEARED" },
  { name: "AV hardware", finding: "Display, camera, and microphones all working", tag: "CLEARED" },
  { name: "Network", finding: "Room is online and reaching the internet", tag: "CLEARED" },
  {
    name: "Meeting platform (Teams)",
    finding: "Room account signed out after a password policy change",
    tag: "CAUSE",
    cause: true,
  },
  { name: "AV integrator", finding: "No site visit needed", tag: "NOT NEEDED" },
]

const EVENTS = [
  { time: "09:02", text: "Reported by service desk" },
  { time: "09:10", text: "Picked up by Fluxifi" },
  { time: "09:25", text: "Cause found", key: true },
  { time: "09:30", text: "Routed to Microsoft 365 admin" },
  { time: "10:20", text: "Tested with a live call and closed" },
]

const ROWS_START = 0.4
const ROW_STEP = 0.25
const ROUTED_AT = ROWS_START + (CHECKS.length - 1) * ROW_STEP + 0.4
const TIMELINE_AT = ROUTED_AT + 0.3
const TIMELINE_DURATION = 0.9

export function IssuePanel() {
  const { ref, active } = usePanelActive()
  const reduce = useReducedMotion()
  const [played, setPlayed] = useState(false)

  useEffect(() => {
    if (active) setPlayed(true)
  }, [active])

  const on = played || !!reduce
  const t = (delay: number) => ({ duration: reduce ? 0 : 0.4, ease: EASE, delay: reduce ? 0 : delay })

  return (
    <PanelFrame
      frameRef={ref}
      caption="FIG. 03 / ROOM ISSUE, TRIAGED / SAMPLE DATA"
      label="Sample room issue 1042 in Huddle room 6C: the room would not join calls. Five possible owners checked; the cause was the Teams room account signing out after a password policy change, routed to the Microsoft 365 admin team and closed the same morning"
    >
      <div className="flex flex-wrap items-center justify-between gap-[1em] border-b border-border px-[1.5em] py-[0.9em]">
        <p className="flex flex-wrap gap-x-[1.6em] gap-y-[0.3em] font-mono text-[0.9em]">
          <span>ISSUE 1042</span>
          <span className="text-muted-foreground">Huddle room 6C</span>
          <span className="text-muted-foreground">Chicago HQ</span>
        </p>
        <span className="border border-foreground px-[0.7em] py-[0.25em] font-mono text-[0.8em] tracking-[0.08em]">
          RESOLVED
        </span>
      </div>

      <div className="flex flex-col gap-[0.8em] px-[1.5em] pt-[1.1em] pb-[0.9em]">
        <p className="text-[1.9em] leading-tight font-medium tracking-[-0.02em] text-balance">
          {"Room won't join calls."}
        </p>
        <motion.div
          className="flex flex-col gap-[0.35em] border-l border-border pl-[0.9em]"
          initial={false}
          animate={{ opacity: on ? 1 : 0 }}
          transition={t(0)}
        >
          <span className="font-mono text-[0.75em] tracking-[0.08em] text-muted-foreground">SERVICE DESK NOTE</span>
          <p className="text-muted-foreground">
            {"\u201CRebooted the room twice. Still won't join. Not sure who owns this.\u201D"}
          </p>
        </motion.div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-[1.2em] px-[1.5em] pb-[0.9em] lg:flex-row lg:gap-0">
        <div className="flex flex-col lg:w-[60%] lg:pr-[1.5em]">
          <span className="pb-[0.5em] font-mono text-[0.75em] tracking-[0.08em] text-muted-foreground">
            FIVE PLACES IT COULD BE
          </span>
          <ul className="flex flex-col border-t border-border">
            {CHECKS.map((c, i) => {
              const delay = ROWS_START + i * ROW_STEP
              return (
                <motion.li
                  key={c.name}
                  className="flex items-center justify-between gap-[1em] border-b border-border py-[0.5em]"
                  initial={false}
                  animate={{ opacity: on ? 1 : 0.3 }}
                  transition={t(delay)}
                >
                  <div className="flex min-w-0 flex-col">
                    <span className={c.cause ? "text-primary" : ""}>{c.name}</span>
                    <span className={`text-[0.9em] ${c.cause ? "text-primary" : "text-muted-foreground"}`}>
                      {c.finding}
                    </span>
                  </div>
                  <motion.span
                    className={`shrink-0 font-mono text-[0.75em] tracking-[0.08em] ${c.cause ? "text-primary" : "text-muted-foreground"}`}
                    initial={false}
                    animate={{ opacity: on ? 1 : 0 }}
                    transition={t(delay)}
                  >
                    {c.tag}
                  </motion.span>
                </motion.li>
              )
            })}
          </ul>
          <motion.p
            className="flex flex-wrap items-baseline gap-x-[0.8em] pt-[0.7em]"
            initial={false}
            animate={{ opacity: on ? 1 : 0 }}
            transition={t(ROUTED_AT)}
          >
            <span className="font-mono text-[0.75em] tracking-[0.08em] text-muted-foreground">ROUTED TO</span>
            <span>Microsoft 365 admin team</span>
          </motion.p>
        </div>

        <div className="flex flex-col items-center justify-center gap-[0.6em] border-border lg:w-[40%] lg:border-l lg:pl-[1.5em]">
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG drawing, no optimization needed */}
          <img
            src="/images/room-huddle.svg"
            alt=""
            width={1721}
            height={1190}
            className="room-pulse block h-auto w-full max-w-[28em]"
          />
          <p className="font-mono text-[0.75em] tracking-[0.08em] text-muted-foreground">ROOM COMPUTER / SIGNED OUT</p>
        </div>
      </div>

      <div className="border-t border-border px-[1.5em] py-[0.9em]">
        <ol className="relative hidden grid-cols-5 lg:grid">
          <motion.span
            aria-hidden="true"
            className="absolute top-[calc(1.4em+0.2em)] right-[10%] left-[10%] h-px origin-left bg-border"
            initial={false}
            animate={{ scaleX: on ? 1 : 0 }}
            transition={{ duration: reduce ? 0 : TIMELINE_DURATION, ease: "linear", delay: reduce ? 0 : TIMELINE_AT }}
          />
          {EVENTS.map((e, i) => (
            <motion.li
              key={e.time}
              className="relative flex flex-col items-center gap-[0.5em] text-center"
              initial={false}
              animate={{ opacity: on ? 1 : 0 }}
              transition={t(TIMELINE_AT + (i / (EVENTS.length - 1)) * TIMELINE_DURATION)}
            >
              <span className="h-[1.2em] font-mono text-[0.8em] text-muted-foreground">{e.time}</span>
              <span
                aria-hidden="true"
                className={`size-[0.45em] rounded-full ${e.key ? "bg-primary" : "bg-muted-foreground"}`}
              />
              <span className={`text-[0.85em] leading-snug ${e.key ? "text-primary" : ""}`}>{e.text}</span>
            </motion.li>
          ))}
        </ol>

        <ol className="flex flex-col lg:hidden">
          {EVENTS.map((e, i) => (
            <motion.li
              key={e.time}
              className="grid grid-cols-[3.6em_1.4em_1fr] items-stretch"
              initial={false}
              animate={{ opacity: on ? 1 : 0 }}
              transition={t(TIMELINE_AT + i * 0.15)}
            >
              <span className="py-[0.5em] font-mono text-[0.9em] text-muted-foreground">{e.time}</span>
              <span className="relative flex items-center justify-center" aria-hidden="true">
                <span
                  className={`absolute w-px bg-border ${i === 0 ? "top-1/2" : "top-0"} ${i === EVENTS.length - 1 ? "bottom-1/2" : "bottom-0"}`}
                />
                <span className={`relative size-[0.45em] rounded-full ${e.key ? "bg-primary" : "bg-muted-foreground"}`} />
              </span>
              <span className={`py-[0.5em] ${e.key ? "text-primary" : ""}`}>{e.text}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </PanelFrame>
  )
}
