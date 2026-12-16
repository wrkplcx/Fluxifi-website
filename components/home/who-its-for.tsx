import { FadeUp, Hairline, RevealLines } from "@/components/fx/motion"

const LINES = [
  "You run AV and IT across every office.",
  "You have more projects than people.",
  "Every integrator, architect, and landlord comes to you for answers.",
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
              lines={["Built for the team that owns every room and every build."]}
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
