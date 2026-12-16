import { CALENDLY_URL } from "@/lib/content"
import { CountUp, FadeUp, Hairline, RevealLines } from "@/components/fx/motion"
import { PrimaryButton, TextLink } from "@/components/fx/ui"
import { HeroImage } from "@/components/home/hero-image"

const STATS = [
  { value: "42", label: "Projects under management today" },
  { value: "120", label: "Hours a week back to client teams" },
  { value: "98%", label: "Of projects on time" },
  { value: "$7M+", label: "In spend avoided" },
]

export function Hero() {
  return (
    <section aria-label="Introduction" className="relative overflow-x-clip">
      <div aria-hidden="true" className="h-[72px]" />

      <div className="shell relative lg:flex lg:h-[clamp(520px,calc(100svh_-_222px),730px)] lg:items-center">
        <div className="pointer-events-none absolute inset-y-0 left-[56%] z-0 hidden w-[60%] items-center lg:flex">
          <HeroImage priority masked sizes="60vw" />
        </div>

        <div className="relative z-10 flex flex-col py-12 lg:py-0">
          <FadeUp>
            <p className="t-label">For in-house AV and IT teams at multi-site enterprises</p>
          </FadeUp>

          <RevealLines
            as="h1"
            className="t-hero mt-6 text-[clamp(34px,3.25cqw,96px)] leading-[1.08]"
            lineClassName="lg:w-max lg:whitespace-nowrap"
            lines={[
              "We run your AV and IT projects.",
              <span key="l2" className="text-primary">
                Build the system that tracks them.
              </span>,
              "And support every room after go-live.",
            ]}
          />

          <FadeUp delay={0.3} className="mt-8">
            <p className="text-[clamp(17px,1.15cqw,22px)] leading-[1.55] text-muted-foreground lg:max-w-[34cqw]">
              Standards, drawings, and project management, with every project, vendor, and budget in one place. One
              flat monthly fee.
            </p>
            <p className="t-label mt-6 text-muted-foreground">AV. Network. Cabling. Security.</p>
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
        <dl className="grid grid-cols-2 gap-x-4 gap-y-8 pt-8 pb-10 lg:grid-cols-4 lg:pb-0">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-2 border-border ${i % 2 === 1 ? "border-l pl-4" : ""} ${
                i > 0 ? "lg:border-l lg:pl-8" : ""
              }`}
            >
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
