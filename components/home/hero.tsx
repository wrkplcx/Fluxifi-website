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
    <section
      aria-label="Introduction"
      className="relative flex min-h-svh flex-col overflow-x-clip lg:h-svh lg:min-h-[720px]"
    >
      <div aria-hidden="true" className="h-[72px] shrink-0" />

      <div className="relative flex flex-1 flex-col justify-center py-12 lg:py-0">
        <div
          className="pointer-events-none absolute inset-y-0 left-[54vw] z-0 hidden w-[58vw] items-center overflow-hidden lg:flex"
          style={{ maskImage: IMAGE_MASK, WebkitMaskImage: IMAGE_MASK }}
        >
          <HeroImage priority sizes="58vw" />
        </div>

        <div className="shell relative z-10 flex w-full flex-col">
          <FadeUp>
            <p className="t-label">For enterprise AV, IT, and workplace teams</p>
          </FadeUp>

          <RevealLines
            as="h1"
            className="t-hero mt-6 text-[clamp(34px,3.9vw,64px)] leading-[1.08] lg:max-w-[58vw]"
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
            <p className="t-body text-muted-foreground">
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

      <div className="shell relative z-10 w-full shrink-0">
        <Hairline />
        <dl className="grid grid-cols-3 gap-4 pt-8 pb-10">
          {STATS.map((stat, i) => (
            <div key={stat.label} className={`flex flex-col gap-2 ${i > 0 ? "border-l border-border pl-4 lg:pl-8" : ""}`}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-mono text-[28px] leading-none tracking-tight text-foreground md:text-[40px]">
                <CountUp value={stat.value} />
              </dd>
              <dd aria-hidden="true" className="t-label text-[12px] leading-[1.5]">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
