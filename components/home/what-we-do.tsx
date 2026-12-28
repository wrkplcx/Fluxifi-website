import { Fragment, type ReactNode } from "react"
import { FadeUp, RevealLines } from "@/components/fx/motion"
import { SectionLabel } from "@/components/fx/ui"
import { Figure } from "@/components/fx/figure"
import { PinnedServices, type Service } from "@/components/home/pinned-services"
import { ProgramPanel } from "@/components/home/panels/program-panel"
import { IssuePanel } from "@/components/home/panels/issue-panel"

const SERVICES: (Service & { visual: (pinned: boolean) => ReactNode })[] = [
  {
    number: "01",
    title: "We do the work.",
    body: "Standards, drawings, and project management for AV, network, cabling, and security.",
    visual: (pinned) => (
      <Figure
        file="work-drawings.png"
        alt="AV construction drawing set with floor plans, elevations, and an equipment schedule"
        fit={pinned}
        sizes={pinned ? "(min-width: 1024px) 58vw, 100vw" : "100vw"}
      />
    ),
  },
  {
    number: "02",
    title: "We build the system of record.",
    body: "Every project, vendor, budget, and device in one place, on platforms you already own.\nThen we build on it: automations, workflows, and AI that take the manual work off your team and move every project faster.",
    visual: () => <ProgramPanel />,
  },
  {
    number: "03",
    title: "We own the outcome.",
    body: "The rooms and the system. Any problem comes to us first, and we chase the vendors so your team doesn't have to.",
    visual: () => <IssuePanel />,
  },
]

const DETAIL_ROWS = [
  { label: "Scope", items: ["AV", "Network", "Structured cabling", "Security"] },
  {
    label: "Capabilities",
    items: [
      "Design",
      "Drafting",
      "Project management",
      "Process engineering",
      "Software development",
      "AI integration",
      "Support",
    ],
  },
]

const CLOSING = [
  ["We do the work,", " so we know what to build."],
  ["We build it,", " so the work gets faster."],
  ["We support it,", " so the work gets better."],
]

export function WhatWeDo() {
  const items = SERVICES.map(({ number, title, body }) => ({ number, title, body }))

  return (
    <section id="what-we-do" aria-labelledby="what-we-do-title" className="pt-24 lg:pt-40">
      <div className="shell flex flex-col gap-12 lg:gap-16">
        <SectionLabel number="02" name="What we do" />
        <div id="what-we-do-title">
          <RevealLines
            className="t-section text-balance"
            lines={[
              <Fragment key="l1">
                Three things. <span className="text-primary">One team.</span>
              </Fragment>,
            ]}
          />
        </div>
        <dl className="flex flex-col">
          {DETAIL_ROWS.map((row, i) => (
            <div
              key={row.label}
              className={`flex flex-wrap items-baseline justify-center gap-x-6 gap-y-2 border-b border-border py-4 lg:flex-nowrap lg:justify-start ${i === 0 ? "border-t" : ""}`}
            >
              <dt className="t-label text-muted-foreground">{row.label}</dt>
              <dd className="flex min-w-0 flex-wrap items-baseline justify-center gap-x-3 gap-y-2">
                {row.items.map((item, j) => (
                  <Fragment key={item}>
                    <span className="flex items-baseline gap-x-3 whitespace-nowrap">
                      <span className="t-label whitespace-nowrap text-foreground">{item}</span>
                      {j < row.items.length - 1 && (
                        <span aria-hidden="true" className="t-label text-muted-foreground">
                          /
                        </span>
                      )}
                    </span>
                  </Fragment>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <PinnedServices
        items={items}
        images={SERVICES.map((s) => (
          <Fragment key={s.number}>{s.visual(true)}</Fragment>
        ))}
      />

      <ol className="shell flex flex-col gap-16 pt-16 lg:hidden">
        {SERVICES.map((s) => (
          <li key={s.number} className="flex flex-col gap-6">
            <FadeUp className="flex flex-col gap-3">
              <span className="font-mono text-sm text-primary">{s.number}</span>
              <h3 className="text-[28px] leading-tight font-medium tracking-[-0.02em]">{s.title}</h3>
              <p className="t-body whitespace-pre-line text-muted-foreground">{s.body}</p>
            </FadeUp>
            <FadeUp>{s.visual(false)}</FadeUp>
          </li>
        ))}
      </ol>

      <div className="shell section-pad">
        <RevealLines
          as="p"
          className="t-section"
          lines={CLOSING.map(([first, second]) => (
            <Fragment key={first}>
              {first}
              <span className="text-muted-foreground">{second}</span>
            </Fragment>
          ))}
        />
      </div>
    </section>
  )
}
