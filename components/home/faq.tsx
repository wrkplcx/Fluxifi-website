import { FadeUp, RevealLines } from "@/components/fx/motion"
import { SectionLabel } from "@/components/fx/ui"
import { FaqAccordion } from "@/components/home/faq-accordion"

const QUESTIONS = [
  {
    q: "What does it cost?",
    a: "Engagements start at $9k a month for a single workstream, such as design or process and automation. Most clients run more than one, and a full program is sized to your portfolio. It's always a flat monthly fee. Never hourly.",
  },
  { q: "Are you consultants?", a: "No. Consultants advise. We do the work, build the system, and support it." },
  { q: "Are you an integrator?", a: "No. We don't install and we don't sell equipment." },
  { q: "Do you replace our team?", a: "No. We make it faster." },
  { q: "What happens after go-live?", a: "We stay. Any room problem comes to us first, and we chase the vendors." },
  { q: "What platforms do you build on?", a: "Yours." },
  { q: "Who owns what you build?", a: "You do." },
]

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-pad">
      <div className="shell grid-12 gap-y-12">
        <div className="col-span-12 flex flex-col gap-12 lg:col-span-4 lg:gap-16">
          <SectionLabel number="06" name="FAQ" />
          <div id="faq-title">
            <RevealLines className="t-section" lines={["Questions."]} />
          </div>
        </div>
        <FadeUp className="col-span-12 lg:col-span-7 lg:col-start-6">
          <FaqAccordion items={QUESTIONS} />
        </FadeUp>
      </div>
    </section>
  )
}
