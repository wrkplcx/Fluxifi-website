import { FadeUp, RevealLines } from "@/components/fx/motion"
import { SectionLabel } from "@/components/fx/ui"
import { RoomGallery } from "@/components/home/room-gallery"
import { WordJumbler } from "@/components/fx/word-jumbler"

export function HowWeWork() {
  return (
    <section id="how-we-work" aria-labelledby="how-we-work-title" className="section-pad bg-paper text-background">
      <div className="shell flex flex-col gap-12 lg:gap-16">
        <SectionLabel number="04" name="How we work" tone="light" />

        <div className="grid-12 gap-y-16">
          <div className="col-span-12 flex flex-col gap-12 lg:col-span-5 lg:pr-8">
            <div id="how-we-work-title">
              <RevealLines
                className="t-section text-balance"
                lines={["We work inside your team.", "Not across the table from it."]}
              />
              <RevealLines
                as="p"
                className="t-section text-balance"
                lines={["We are not consultants. We are builders."]}
              />
            </div>
            <FadeUp>
              <p className="t-body text-pretty text-background/75">
                Consultants write a report and leave. We embed with your team, use your tools, and ship{" "}
                <WordJumbler
                  words={["systems", "rooms", "projects", "programs", "standards"]}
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
  <div className="t-label flex flex-col pt-6 text-background/70">
  <p>Nearly two decades inside integrators, manufacturers, and consultancies.</p>
  <p>$5M professional liability. Full cyber coverage. Certificates on request.</p>
  <p>Insured and equipped for the hard problems.</p>
  </div>
            </FadeUp>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <RoomGallery />
          </div>
        </div>
      </div>
    </section>
  )
}
