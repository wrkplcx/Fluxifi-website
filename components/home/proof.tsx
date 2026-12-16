import { FadeUp, Hairline, RevealLines } from "@/components/fx/motion"
import { SectionLabel } from "@/components/fx/ui"
import { HubFigure } from "@/components/home/proof/hub-figure"
import { CoverageFigure } from "@/components/home/proof/coverage-figure"

const EXPERIENCE = ["Workplace", "Luxury retail", "Venues", "Experiential", "Healthcare", "Defense"]

const CASES = [
  {
    label: "Case 01",
    client: "Global entertainment company",
    scale: "385 rooms. One project hub.",
    body: "We untangled how they worked and went live in about six months. Since launch:",
    result: "385 rooms closed. Every check on record.",
    Figure: HubFigure,
  },
  {
    label: "Case 02",
    client: "Global recruiting firm",
    scale: "11,000 employees. 80 offices.",
    body: "They used to hire a consultant for three to five projects a year. The rest got no documentation. Now we cover all 15 to 20, under one flat fee.",
    result: "Every project documented. Not 1 in 4.",
    Figure: CoverageFigure,
  },
]

export function Proof() {
  return (
    <section id="proof" aria-labelledby="proof-title" className="section-pad">
      <div className="shell flex flex-col gap-12 lg:gap-16">
        <SectionLabel number="03" name="Proof" />
        <div className="flex flex-col gap-6">
          <div id="proof-title">
            <RevealLines className="t-section" lines={["Selected work."]} />
          </div>
          <FadeUp>
            <p className="t-body text-muted-foreground">Real results from inside global enterprises.</p>
          </FadeUp>
        </div>

        <FadeUp className="flex flex-col gap-4">
          <p className="t-label text-muted-foreground">Experience</p>
          <div>
            <Hairline />
            <ul className="flex flex-col items-center gap-y-3 py-5 lg:flex-row lg:gap-x-4">
              {[EXPERIENCE.slice(0, 3), EXPERIENCE.slice(3)].map((group, g) => (
                <li key={g} className="flex gap-4">
                  {g > 0 ? (
                    <span aria-hidden="true" className="t-label hidden text-muted-foreground lg:inline">
                      /
                    </span>
                  ) : null}
                  <ul className="flex flex-wrap justify-center gap-x-4 gap-y-3">
                    {group.map((item, i) => (
                      <li key={item} className="t-label flex gap-4 whitespace-nowrap text-foreground">
                        {i > 0 ? (
                          <span aria-hidden="true" className="text-muted-foreground">
                            /
                          </span>
                        ) : null}
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <Hairline />
          </div>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 gap-y-20 lg:mt-24 lg:grid-cols-2 lg:gap-x-16">
          {CASES.map((c, i) => (
            <FadeUp
              key={c.label}
              delay={i * 0.1}
              className="grid gap-y-8 lg:row-span-3 lg:grid-rows-subgrid"
            >
              <article aria-label={`${c.label}: ${c.client}`} className="contents">
                <div className="flex flex-col gap-4">
                  <p className="t-label">{c.client}</p>
                  <p className="text-[clamp(26px,2.4vw,36px)] leading-[1.15] font-medium tracking-[-0.02em] text-muted-foreground text-balance">
                    {c.scale}
                  </p>
                </div>
                <Hairline />
                <div className="flex flex-col gap-8">
                  <div className="flex flex-col gap-5">
                    <p className="t-label">{c.label}</p>
                    <h3 className="font-mono text-[36px] leading-[1.1] tracking-[-0.03em] text-foreground text-balance md:text-[48px]">
                      {c.result}
                    </h3>
                    <p className="t-body text-muted-foreground">{c.body}</p>
                  </div>
                  <c.Figure />
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
