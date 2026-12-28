import { FadeUp, Hairline, RevealLines } from "@/components/fx/motion"

const LINES = [
  "We embed in your team.",
  "We find the problem worth solving.",
  "We build the fix.",
  "We run it with you.",
]

export function TheModel() {
  return (
    <section aria-labelledby="the-model-title" className="py-12 lg:py-20">
      <div className="shell grid-12 gap-y-8">
        <div className="col-span-12 lg:col-span-4">
          <p className="t-label">The model</p>
        </div>

        <div className="col-span-12 flex flex-col gap-10 lg:col-span-8">
          <div id="the-model-title">
            <RevealLines as="h2" className="t-section text-balance" lines={["How it works, in four lines."]} />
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
        </div>
      </div>
    </section>
  )
}
