import { Fragment } from "react"
import { FadeUp, Hairline, RevealLines } from "@/components/fx/motion"
import { SectionLabel } from "@/components/fx/ui"
import { StruckQuote } from "@/components/home/struck-quote"

const LEDGER = [
  "Small projects get no drawings. The contractor guesses.",
  "Every site is built a little differently. Nobody wrote the standard down.",
  "The project tracker is a spreadsheet only one person understands.",
  "Status lives in email threads. Decisions live in someone's head.",
  "A room goes down. The integrator says it's the network. IT says it's the codec.",
  "Your team spends its week chasing vendors instead of doing its job.",
]

const MYTHS = [
  { quote: "There's no other way.", answer: "There is. We've built it." },
  { quote: "There's no budget.", answer: "You already own the platform. We build on it." },
  { quote: "Nobody understands how we work.", answer: "We do. We've done this work for nearly two decades." },
]

export function Problem() {
  return (
    <section id="problem" aria-labelledby="problem-title" className="section-pad lg:pt-16">
      <div className="shell flex flex-col gap-12 lg:gap-16">
        <SectionLabel number="01" name="The problem" />
        <div className="grid-12">
          <div id="problem-title" className="col-span-12 lg:col-span-10">
            <RevealLines
              className="t-section text-balance"
              lines={[
                "Your team runs on spreadsheets,",
                <Fragment key="l2">
                  email, and <span className="text-primary">memory.</span>
                </Fragment>,
              ]}
            />
          </div>
        </div>

        <ol className="flex flex-col">
          {LEDGER.map((line, i) => (
            <li key={line}>
              <Hairline />
              <FadeUp delay={i * 0.06} className="grid-12 items-baseline py-6 lg:py-8">
                <span className="t-label col-span-2 lg:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <p className="col-span-10 text-[22px] leading-snug tracking-tight text-pretty lg:col-span-11 lg:text-[28px]">
                  {line}
                </p>
              </FadeUp>
            </li>
          ))}
          <li aria-hidden="true">
            <Hairline />
          </li>
        </ol>

        <div className="flex flex-col gap-12 pt-12 lg:pt-24">
          <RevealLines
            as="h3"
            className="text-[clamp(28px,3vw,44px)] leading-[1.1] font-medium tracking-[-0.025em]"
            lines={["And you've been told three things."]}
          />
          <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-3">
            {MYTHS.map((myth, i) => (
              <StruckQuote key={myth.quote} quote={myth.quote} answer={myth.answer} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
