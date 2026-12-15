import { Fragment } from "react"
import { FadeUp, RevealLines } from "@/components/fx/motion"
import { SectionLabel } from "@/components/fx/ui"
import { Figure } from "@/components/fx/figure"
import { PinnedServices, type Service } from "@/components/home/pinned-services"

const SERVICES: (Service & { file: string; alt: string })[] = [
  {
    number: "01",
    title: "We do the work.",
    body: "Standards, drawings, and project management for AV, network, cabling, and security.",
    file: "work-drawings-dark.png",
    alt: "AV construction drawing set with floor plans, elevations, and an equipment schedule",
  },
  {
    number: "02",
    title: "We build the system behind it.",
    body: "Projects, vendors, and budgets in one place, not in spreadsheets and email. Built on platforms you already own.",
    file: "system-overview.png",
    alt: "Project hub overview listing projects with stage, health, go-live date, and percent complete, plus overdue and upcoming tasks",
  },
  {
    number: "03",
    title: "We support it after go-live.",
    body: "Any room problem comes to us first, and we chase the vendors so your team doesn't have to.",
    file: "room-1.jpg",
    alt: "Finished conference room with dual wall displays, a video bar, and a touch panel on the table",
  },
]

const CLOSING = [
  ["We do the work,", " so we know what to build."],
  ["We build it,", " so the work gets faster."],
  ["We support it,", " so we live with the result."],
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
                Three things. <span className="text-primary">One flat fee.</span>
              </Fragment>,
            ]}
          />
        </div>
      </div>

      <PinnedServices
        items={items}
        images={SERVICES.map((s) => (
          <Figure key={s.file} file={s.file} alt={s.alt} fit sizes="(min-width: 1024px) 58vw, 100vw" />
        ))}
      />

      <ol className="shell flex flex-col gap-16 pt-16 lg:hidden">
        {SERVICES.map((s) => (
          <li key={s.number} className="flex flex-col gap-6">
            <FadeUp className="flex flex-col gap-3">
              <span className="font-mono text-sm text-primary">{s.number}</span>
              <h3 className="text-[28px] leading-tight font-medium tracking-[-0.02em]">{s.title}</h3>
              <p className="t-body text-muted-foreground">{s.body}</p>
            </FadeUp>
            <FadeUp>
              <Figure file={s.file} alt={s.alt} sizes="100vw" />
            </FadeUp>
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
