import { CALENDLY_URL } from "@/lib/content"
import { CountUp, FadeIn, FadeUp, Hairline, RevealLines } from "@/components/fx/motion"
import { PrimaryButton, TextLink } from "@/components/fx/ui"
import { HeroImage } from "@/components/home/hero-image"

const COUNT_DURATION = 0.8

type Stat = {
  value: string | null
  suffixAfterCount?: string
  unit?: string
  srValue?: string
  label: string
}

const STATS: Stat[] = [
  { value: "$13M", suffixAfterCount: "+", label: "In projects under management, across 42 projects" },
  { value: "2M", unit: "sq ft", label: "Designed and delivered across 100+ projects" },
  {
    value: "120",
    unit: "hours",
    label: "Handed back to each client team, every week. That\u2019s three full-time people.",
  },
  {
    value: null,
    srValue: "5 roles to 1",
    label: "Roles for one fee: project manager, designer, drafter, developer, support team",
  },
]

const LINE_STAGGER = 0.12

const KEY = [
  { label: "The work", body: "Standards, drawings, and project management." },
  { label: "The system", body: "Every project, vendor, budget, and device in one place." },
  { label: "The support", body: "Any problem comes to us first. We chase the vendors." },
]

export function Hero() {
  return (
    <section aria-label="Introduction" className="relative overflow-x-clip lg:flex lg:h-[max(760px,100svh)] lg:flex-col">
      <div className="relative pt-[72px] lg:flex lg:min-h-0 lg:flex-1 lg:items-center">
        <div className="pointer-events-none absolute inset-y-0 right-0 left-1/2 z-0 hidden overflow-hidden lg:block">
          <HeroImage priority cover sizes="50vw" />
        </div>

        <div className="shell relative z-10 pt-8 pb-12 lg:py-0">
          <div className="flex flex-col lg:max-w-[min(46vw,calc(50vw_-_max(4vw,calc((100vw_-_1920px)/2))_-_32px))]">
          <FadeUp>
            <p className="t-label">For in-house AV and IT teams at multi-site enterprises</p>
          </FadeUp>

          <RevealLines
            as="h1"
            className="t-hero mt-6 text-[clamp(34px,3.25cqw,96px)] leading-[1.08]"
            lineClassName="lg:w-max lg:whitespace-nowrap"
            stagger={LINE_STAGGER}
            lines={[
              "We run your AV and IT projects.",
              <span key="l2" className="text-primary">
                Build one system of record.
              </span>,
              "And support what we build.",
            ]}
          />

          <div className="order-3 mx-[calc(50%-50vw)] mt-8 lg:hidden">
            <HeroImage priority sizes="100vw" />
          </div>

          <ul className="order-4 mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:order-none lg:mt-8 lg:gap-[clamp(16px,1.7vw,24px)]">
            {KEY.map((item, i) => (
              <li key={item.label}>
                <FadeUp delay={i * LINE_STAGGER} className="flex flex-col gap-3 border-t border-border pt-4">
                  <p className="t-label text-muted-foreground">{item.label}</p>
                  <p className="text-[clamp(17px,1.15cqw,22px)] leading-[1.55] text-pretty text-muted-foreground">
                    {item.body}
                  </p>
                </FadeUp>
              </li>
            ))}
          </ul>

          <FadeUp delay={0.4} className="order-2 mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 lg:order-none lg:gap-8">
            <PrimaryButton href={CALENDLY_URL}>Book a 20-minute call</PrimaryButton>
            <TextLink href="#what-we-do" className="text-[15px] font-medium text-foreground">
              See what we do
            </TextLink>
          </FadeUp>
          </div>
        </div>
      </div>

      <div className="relative z-10 bg-background lg:shrink-0">
        <div className="shell lg:h-[140px]">
          <Hairline />
          <dl className="grid grid-cols-2 gap-x-4 gap-y-8 pt-8 pb-10 lg:grid-cols-[1fr_1fr_1.3fr_1fr] lg:pb-0">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col gap-2 border-border ${i % 2 === 1 ? "border-l pl-4" : ""} ${
                  i > 0 ? "lg:border-l lg:pl-8" : ""
                }`}
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="flex items-baseline gap-2 font-mono text-[clamp(24px,7vw,30px)] leading-none tracking-tight whitespace-nowrap text-foreground lg:text-[clamp(28px,2.2cqw,48px)]">
                  {stat.value ? (
                    <>
                      <span className="inline-flex items-baseline">
                        <CountUp value={stat.value} duration={COUNT_DURATION} />
                        {stat.suffixAfterCount && (
                          <FadeIn delay={COUNT_DURATION}>{stat.suffixAfterCount}</FadeIn>
                        )}
                      </span>
                      {stat.unit && <span className="t-label">{stat.unit}</span>}
                    </>
                  ) : (
                    <FadeIn>
                      <span className="sr-only">{stat.srValue}</span>
                      <span aria-hidden="true">
                        5 <span className="text-primary">{"\u2192"}</span> 1
                      </span>
                    </FadeIn>
                  )}
                </dd>
                <dd aria-hidden="true" className="t-label">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
