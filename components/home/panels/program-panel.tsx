"use client"

import { motion, useReducedMotion } from "framer-motion"
import { EASE } from "@/components/fx/motion"
import { PanelFrame, usePanelActive } from "@/components/home/panels/panel-frame"

const PROJECTS = [
  { name: "Chicago HQ, floors 12 to 14", stage: "Build", golive: "Mar 02", pct: 64, vendors: 5, budget: "$840k" },
  { name: "Austin relocation", stage: "Build", golive: "Apr 20", pct: 38, vendors: 4, budget: "$520k" },
  { name: "Denver refresh", stage: "Design", golive: "Jun 08", pct: 15, vendors: 3, budget: "$310k" },
  { name: "Boston boardroom", stage: "Commissioning", golive: "Jan 26", pct: 92, vendors: 4, budget: "$260k" },
  { name: "Seattle refresh", stage: "Design", golive: "Jul 13", pct: 5, vendors: 2, budget: "$290k" },
  { name: "Atlanta training center", stage: "Live", golive: "Live", pct: 100, vendors: 3, budget: "$180k" },
]

const DUE = [
  { task: "Order AV hardware", project: "Chicago HQ", date: "Dec 18" },
  { task: "Above-ceiling inspection", project: "Austin relocation", date: "Dec 19" },
  { task: "Name rooms in the calendar system", project: "Boston boardroom", date: "Dec 19" },
]

const TH = "py-[0.7em] pr-[1em] text-left font-mono text-[0.8em] font-normal tracking-[0.08em] text-muted-foreground"
const TD = "py-[0.65em] pr-[1em] align-middle lg:py-[1.05em]"

export function ProgramPanel() {
  const { ref, active } = usePanelActive()
  const reduce = useReducedMotion()
  const step = reduce ? 0 : 0.06

  return (
    <PanelFrame
      frameRef={ref}
      caption="FIG. 02 / PROGRAM OVERVIEW / SAMPLE DATA"
      label="Sample program overview: six projects with stage, go-live date, percent complete, vendors, and budget, plus tasks due this week"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-[2em] gap-y-[0.5em] border-b border-border px-[1.5em] py-[1em]">
        <p className="flex flex-wrap items-baseline gap-x-[1.6em] gap-y-[0.3em]">
          <span className="font-medium">Program</span>
          <span className="font-mono text-[0.9em] text-muted-foreground">6 projects</span>
          <span className="font-mono text-[0.9em] text-muted-foreground">214 open tasks</span>
          <span className="font-mono text-[0.9em] text-primary">1 overdue</span>
        </p>
        <dl className="flex flex-wrap gap-x-[1.6em] gap-y-[0.3em] font-mono text-[0.85em]">
          {[
            ["BUDGET", "$2.40M"],
            ["COMMITTED", "$1.12M"],
            ["REMAINING", "$1.28M"],
          ].map(([k, v]) => (
            <div key={k} className="flex gap-[0.6em]">
              <dt className="tracking-[0.08em] text-muted-foreground">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-[1em] px-[1.5em] pt-[0.4em] pb-[1em]">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-border">
              <th className={TH}>PROJECT</th>
              <th className={TH}>STAGE</th>
              <th className={TH}>GO-LIVE</th>
              <th className={TH}>COMPLETE</th>
              <th className={`${TH} hidden lg:table-cell`}>VENDORS</th>
              <th className={`${TH} hidden pr-0 text-right lg:table-cell`}>BUDGET</th>
            </tr>
          </thead>
          <tbody>
            {PROJECTS.map((p, i) => (
              <motion.tr
                key={p.name}
                className="border-b border-border"
                initial={false}
                animate={{ opacity: active ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 0.4, ease: EASE, delay: active ? i * step : 0 }}
              >
                <td className={TD}>{p.name}</td>
                <td className={`${TD} text-muted-foreground`}>{p.stage}</td>
                <td className={`${TD} font-mono text-[0.9em]`}>{p.golive}</td>
                <td className={TD}>
                  <div className="flex items-center gap-[0.7em]">
                    <div className="relative h-px w-[5em] bg-border" aria-hidden="true">
                      <motion.div
                        className="absolute inset-y-0 left-0 w-full origin-left bg-primary"
                        initial={false}
                        animate={{ scaleX: active ? p.pct / 100 : 0 }}
                        transition={{ duration: reduce ? 0 : 0.9, ease: EASE, delay: active ? i * step + 0.15 : 0 }}
                      />
                    </div>
                    <span className="font-mono text-[0.9em]">{p.pct}%</span>
                  </div>
                </td>
                <td className={`${TD} hidden font-mono text-[0.9em] lg:table-cell`}>{p.vendors}</td>
                <td className={`${TD} hidden pr-0 text-right font-mono text-[0.9em] lg:table-cell`}>{p.budget}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>

        <div className="flex flex-col border-t border-border pt-[0.8em]">
          <p className="pb-[0.4em] font-mono text-[0.8em] tracking-[0.08em] text-muted-foreground">DUE THIS WEEK</p>
          <ul className="flex flex-col">
            {DUE.map((d) => (
              <li key={d.task} className="flex items-baseline gap-[1em] py-[0.35em]">
                <span className="flex-1">{d.task}</span>
                <span className="hidden flex-1 text-muted-foreground sm:block">{d.project}</span>
                <span className="font-mono text-[0.9em]">{d.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PanelFrame>
  )
}
