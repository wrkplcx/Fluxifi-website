import { CALENDLY_URL } from "@/lib/content"
import { CountUp, FadeUp, Hairline, RevealLines } from "@/components/fx/motion"
import { PrimaryButton, TextLink } from "@/components/fx/ui"
import { HeroImage } from "@/components/home/hero-image"

const STATS = [
  { value: "120", label: "Hours a week back to client teams" },
  { value: "98%", label: "Of projects on time" },
  { value: "$7M+", label: "In spend avoided" },
]

export function Hero() {
  return (
    <section aria-label="Introduction" className="relative flex min-h-svh flex-col overflow-x-clip">
      <div className="relative flex flex-1 flex-col">
        <div className="shell relative flex flex-1 flex-col justify-end pt-32 pb-16 lg:pb-24">
          <div className="flex flex-col gap-8">
            <FadeUp className="relative z-10">
              <p className="t-label">For enterprise AV, IT, and workplace teams</p>
            </FadeUp>

            <div className="relative">
              <div
                className="pointer-events-none absolute top-1/2 z-0 hidden w-[62vw] -translate-y-1/2 lg:block"
                style={{ right: "calc((100% - 100vw) / 2 - 8vw)" }}
              >
                <HeroImage priority sizes="62vw" />
              </div>

              <div className="grid-12 relative z-10">
                <RevealLines
                  as="h1"
                  className="t-hero col-span-12 text-[clamp(34px,4.4vw,72px)] leading-[1.08] lg:col-span-10"
                  lineClassName="lg:w-max lg:whitespace-nowrap"
                  lines={[
                    "We run your AV and IT projects.",
                    <span key="l2" className="text-primary">
                      Build the system behind them.
                    </span>,
                    "And support every room after.",
                  ]}
                />
              </div>
            </div>

            <div className="relative z-10 flex flex-col gap-8">
              <FadeUp delay={0.3}>
                <p className="t-body text-muted-foreground">
                  Standards, drawings, and project management. Projects, vendors, and budgets in one place. One call
                  when a room has a problem. One flat monthly fee.
                </p>
              </FadeUp>
              <FadeUp delay={0.4} className="flex flex-wrap items-center gap-8">
                <PrimaryButton href={CALENDLY_URL}>Book a 20-minute call</PrimaryButton>
                <TextLink href="#what-we-do" className="text-[15px] font-medium text-foreground">
                  See what we do
                </TextLink>
              </FadeUp>
            </div>
          </div>
        </div>
      </div>

      <div className="pb-12 lg:hidden">
        <HeroImage sizes="100vw" />
      </div>

      <div className="shell relative">
        <Hairline />
        <dl className="grid grid-cols-3 gap-4 py-8 lg:py-10">
          {STATS.map((stat, i) => (
            <div key={stat.label} className={`flex flex-col gap-3 ${i > 0 ? "border-l border-border pl-4 lg:pl-8" : ""}`}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-mono text-[28px] leading-none tracking-tight text-foreground md:text-[44px]">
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
