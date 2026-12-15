import { CALENDLY_URL } from "@/lib/content"
import { CountUp, FadeUp, Hairline, RevealLines } from "@/components/fx/motion"
import { PrimaryButton, TextLink } from "@/components/fx/ui"
import { HeroImage } from "@/components/home/hero-image"

const STATS = [
  { value: "120", label: "Hours a week back to client teams" },
  { value: "98%", label: "Of projects on time" },
  { value: "$7M+", label: "In spend avoided" },
]

const IMAGE_MASK = "linear-gradient(to right, transparent 0%, #000 25%)"

export function Hero() {
  return (
    <section aria-label="Introduction" className="relative overflow-x-clip">
      <div aria-hidden="true" className="h-[72px]" />

      <div className="shell relative lg:flex lg:h-[clamp(520px,calc(100svh_-_222px),730px)] lg:items-center">
        <div
          className="pointer-events-none absolute inset-y-0 left-[56%] z-0 hidden w-[60%] items-center lg:flex"
          style={{ maskImage: IMAGE_MASK, WebkitMaskImage: IMAGE_MASK }}
        >
          <HeroImage priority sizes="60vw" />
        </div>

        <div className="relative z-10 flex flex-col py-12 lg:py-0">
          <FadeUp>
            <p className="t-label">For enterprise AV, IT, and workplace teams</p>
          </FadeUp>

          <RevealLines
            as="h1"
            className="t-hero mt-6 text-[clamp(34px,3.8cqw,96px)] leading-[1.08]"
            lineClassName="lg:w-max lg:whitespace-nowrap"
            lines={[
              "We run your AV and IT projects.",
              <span key="l2" className="text-primary">
                Build the system behind them.
              </span>,
              "And support every room after.",
            ]}
          />

          <FadeUp delay={0.3} className="mt-8">
            <p className="text-[clamp(17px,1.15cqw,22px)] leading-[1.55] text-muted-foreground lg:max-w-[34cqw]">
              Standards, drawings, and project management. Projects, vendors, and budgets in one place. One call when a
              room has a problem. One flat monthly fee.
            </p>
          </FadeUp>

          <FadeUp delay={0.4} className="mt-10 flex flex-wrap items-center gap-8">
            <PrimaryButton href={CALENDLY_URL}>Book a 20-minute call</PrimaryButton>
            <TextLink href="#what-we-do" className="text-[15px] font-medium text-foreground">
              See what we do
            </TextLink>
          </FadeUp>
        </div>
      </div>

      <div className="pb-12 lg:hidden">
        <HeroImage sizes="100vw" />
      </div>

      <div className="shell relative z-10 lg:h-[150px]">
        <Hairline />
        <dl className="grid grid-cols-3 gap-4 pt-8 pb-10 lg:pb-0">
          {STATS.map((stat, i) => (
            <div key={stat.label} className={`flex flex-col gap-2 ${i > 0 ? "border-l border-border pl-4 lg:pl-8" : ""}`}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-mono text-[clamp(36px,2.6cqw,56px)] leading-none tracking-tight text-foreground">
                <CountUp value={stat.value} />
              </dd>
              <dd aria-hidden="true" className="t-label">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
