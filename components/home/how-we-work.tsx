import { FadeUp, RevealLines } from "@/components/fx/motion"
import { SectionLabel } from "@/components/fx/ui"
import { Figure } from "@/components/fx/figure"
import { WordJumbler } from "@/components/fx/word-jumbler"

export function HowWeWork() {
  return (
    <section id="how-we-work" aria-labelledby="how-we-work-title" className="section-pad bg-paper text-background">
      <div className="shell flex flex-col gap-12 lg:gap-16">
        <SectionLabel number="04" name="How we work" tone="light" />
        <div id="how-we-work-title" className="grid-12">
          <div className="col-span-12 lg:col-span-10">
            <RevealLines
              className="t-section text-balance"
              lines={["We work inside your team.", "Not across the table from it."]}
            />
          </div>
        </div>

        <div className="grid-12 gap-y-16">
          <div className="col-span-12 flex flex-col gap-12 lg:col-span-6 lg:pr-8">
            <FadeUp>
              <p className="t-body text-background/75">
                Consultants write a report and leave. We embed with your team, use your tools, and ship{" "}
              <WordJumbler
                words={["systems", "rooms", "projects", "programs", "standards", "strategy"]}
                className="font-medium text-background"
              />
              </p>
            </FadeUp>
            <RevealLines
              as="p"
              className="t-section text-balance"
              lines={["Think forward deployed engineers,", "for AV and IT."]}
            />
            <FadeUp>
              <div className="h-px w-full bg-paper-line" aria-hidden="true" />
              <p className="t-label max-w-[60ch] pt-6 text-background/70">
                Nearly two decades inside integrators, manufacturers, and consultancies. $5M professional liability
                coverage.
              </p>
            </FadeUp>
          </div>
          <div className="col-span-12 grid grid-cols-3 gap-3 lg:col-span-6 lg:gap-4">
            <FadeUp>
              <Figure
                file="room-1.jpg"
                alt="Finished conference room with dual wall displays, a video bar, and a touch panel on the table"
                sizes="(min-width: 1024px) 17vw, 33vw"
              />
            </FadeUp>
            <FadeUp delay={0.1}>
              <Figure
                file="room-2.jpg"
                alt="Lounge with a curved sofa facing dual displays and a video bar on a patterned feature wall"
                sizes="(min-width: 1024px) 17vw, 33vw"
              />
            </FadeUp>
            <FadeUp delay={0.2}>
              <Figure
                file="room-3.jpg"
                alt="Lounge with a leather sofa facing dual displays and a video bar, with a touch panel on a side table"
                sizes="(min-width: 1024px) 17vw, 33vw"
              />
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  )
}
