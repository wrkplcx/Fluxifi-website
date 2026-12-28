import { AUDIT_CALENDLY_URL } from "@/lib/content"
import { FadeUp, Hairline, RevealLines } from "@/components/fx/motion"
import { PrimaryButton, SectionLabel } from "@/components/fx/ui"
import { StepsTrack } from "@/components/home/steps-track"

const TERMS = [
  "We jump in wherever you need us: design, projects, process and automation, support, or all of it.",
  "Sized to your portfolio, not to a rate card.",
  "You own everything we build.",
]

const STEPS = [
  {
    number: "01",
    title: "Find it. 30 days.",
    body: "We map how your team works, identify the real problem, and hand you a solution with a timeline.",
  },
  { number: "02", title: "Do the work.", body: "We take on standards, drawings, and project management right away." },
  {
    number: "03",
    title: "Build the system.",
    body: "We build and deploy it on tools you already own. Our last one went live in about six months.",
  },
  { number: "04", title: "Run it.", body: "We keep running your projects on it and adding to it every month." },
]

export function Offer() {
  return (
    <section id="offer" aria-labelledby="offer-title" className="section-pad">
      <div className="shell flex flex-col gap-12 lg:gap-16">
        <SectionLabel number="05" name="The offer" />
        <div id="offer-title" className="grid-12">
          <div className="col-span-12 lg:col-span-10">
            <RevealLines
              className="t-section text-balance"
              lines={["Flat monthly pricing.", "No hourly billing."]}
            />
          </div>
        </div>

        <ul className="flex flex-col">
          {TERMS.map((term, i) => (
            <li key={term}>
              <Hairline />
              <FadeUp delay={i * 0.06}>
                <p className="py-6 text-[22px] leading-snug tracking-tight lg:py-8 lg:text-[28px]">{term}</p>
              </FadeUp>
            </li>
          ))}
          <li aria-hidden="true">
            <Hairline />
          </li>
        </ul>

        <div id="how-it-works" className="flex scroll-mt-32 flex-col gap-10 pt-12 lg:pt-24">
          <h3 className="t-label">How it works</h3>
          <StepsTrack steps={STEPS} />
        </div>

        <FadeUp>
          <PrimaryButton href={AUDIT_CALENDLY_URL}>Book a 20-minute call</PrimaryButton>
        </FadeUp>
      </div>
    </section>
  )
}
