import { CountUp, FadeUp, Hairline, RevealLines } from "@/components/fx/motion"
import { SectionLabel } from "@/components/fx/ui"
import { HubFigure } from "@/components/home/proof/hub-figure"
import { CoverageFigure } from "@/components/home/proof/coverage-figure"

const STATS = [
  { value: "120", label: "Hours a week back to client teams" },
  { value: "98%", label: "Projects delivered on time" },
  { value: "$7M+", label: "Client spend avoided" },
  { value: "30%", label: "Lower equipment cost" },
]

const CASES = [
  {
    label: "Case 01",
    title: "Global entertainment company.",
    body: "They needed one place to run every AV build. We didn't sell them software. We found a platform they already owned and built their project hub on it. No new vendor. No development budget. We untangled how they worked and went live in about six months.",
    result: "6 months to live. 0 new vendors.",
    Figure: HubFigure,
  },
  {
    label: "Case 02",
    title: "Global recruiting firm. 11,000 employees. 80 offices.",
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
            <p className="t-body text-muted-foreground">
              For enterprise teams in entertainment, technology, and professional services.
            </p>
          </FadeUp>
        </div>

        <div>
          <Hairline />
          <dl className="grid grid-cols-2 gap-y-12 py-12 lg:grid-cols-4 lg:py-16">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col gap-4 pr-4 ${i % 2 === 1 ? "border-l border-border pl-4 lg:pl-8" : ""} ${i === 2 ? "lg:border-l lg:pl-8" : ""}`}
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-mono text-[52px] leading-none tracking-[-0.04em] text-foreground md:text-[72px] xl:text-[96px]">
                  <CountUp value={stat.value} />
                </dd>
                <dd aria-hidden="true" className="t-label max-w-[24ch]">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
          <Hairline />
        </div>

        <div className="flex flex-col">
          {CASES.map((c, i) => (
            <article key={c.label} className="flex flex-col">
              {i > 0 ? <Hairline /> : null}
              <div className="grid-12 gap-y-8 py-12 lg:py-20">
                <FadeUp className="col-span-12 lg:col-span-7">
                  <c.Figure />
                </FadeUp>
                <FadeUp delay={0.1} className="col-span-12 flex flex-col gap-5 lg:col-span-5 lg:pl-8">
                  <p className="t-label">{c.label}</p>
                  <p className="font-mono text-[36px] leading-[1.1] tracking-[-0.03em] text-foreground text-balance md:text-[56px]">
                    {c.result}
                  </p>
                  <h3 className="text-[clamp(26px,2.4vw,36px)] leading-[1.15] font-medium tracking-[-0.02em] text-balance">
                    {c.title}
                  </h3>
                  <p className="t-body text-muted-foreground">{c.body}</p>
                </FadeUp>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
