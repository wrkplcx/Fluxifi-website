import { FadeUp, Hairline, RevealLines } from "@/components/fx/motion"

const LINES = [
  "You run AV, network, cabling, and security across all your locations.",
  "You have more projects than people.",
  "The architect, the GC, the MEP engineer, the integrator, and the landlord all need answers from you.",
  "So do facilities, security, real estate, and the executives who want it done by Monday.",
]

export function WhoItsFor() {
  return (
    <section aria-labelledby="who-its-for-title" className="py-12 lg:py-20">
      <div className="shell grid-12 gap-y-8">
        <div className="col-span-12 lg:col-span-4">
          <p className="t-label">{"Who it's for"}</p>
        </div>

        <div className="col-span-12 flex flex-col gap-10 lg:col-span-8">
          <div id="who-its-for-title">
            <RevealLines
              as="h2"
              className="t-section text-balance"
              lines={["Built for the team every project lands on."]}
            />
          </div>

          <ul className="flex flex-col">
            {LINES.map((line, i) => (
              <li key={line}>
                <FadeUp delay={i * 0.08}>
                  <Hairline />
                  <p className="t-body py-5 text-pretty text-foreground">{line}</p>
                </FadeUp>
              </li>
            ))}
          </ul>

          <FadeUp delay={LINES.length * 0.08}>
            <p className="t-body text-muted-foreground">{"If that's you, keep reading."}</p>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
