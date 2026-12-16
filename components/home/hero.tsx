import { CALENDLY_URL } from "@/lib/content"
import { CountUp, FadeIn, FadeUp, Hairline, RevealLines } from "@/components/fx/motion"
import { PrimaryButton, TextLink } from "@/components/fx/ui"
import { HeroImage } from "@/components/home/hero-image"

const STATS = [
  { value: "42", label: "Projects under management", count: true },
  { value: "2M sq ft", label: "Designed and delivered across 100+ projects", count: true },
  { value: "120 hours", label: "Handed back to each client team, every month", count: true },
  { value: "5 roles. 1 fee.", label: "Project manager, designer, drafter, developer, support team", count: false },
]

const LINE_STAGGER = 0.12

const KEY = [
  { label: "01 / The work", body: "Standards, drawings, and project management." },
  { label: "02 / The system", body: "Every project, vendor, budget, and device in one place." },
  { label: "03 / The support", body: "Any problem comes to us first. We chase the vendors." },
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
            stagger={LINE_STAGGER}
            lines={[
              "We run your AV and IT projects.",
              <span key="l2" className="text-primary">
                Build one system of record.
              </span>,
              "And support what we build.",
            ]}
          />

          <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 lg:w-[46cqw]">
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

          <FadeUp delay={0.36} className="mt-6">
            <p className="t-label text-muted-foreground">ONE FLAT MONTHLY FEE. AV. NETWORK. CABLING. SECURITY.</p>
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
              <dd className="font-mono text-[clamp(15px,4vw,30px)] lg:text-[clamp(22px,1.9cqw,44px)] leading-none tracking-tight whitespace-nowrap text-foreground">
                {stat.count ? <CountUp value={stat.value} duration={0.8} /> : <FadeIn>{stat.value}</FadeIn>}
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
