import { CALENDLY_URL, CONTACT_EMAIL } from "@/lib/content"
import { FadeUp, RevealLines } from "@/components/fx/motion"
import { PrimaryButton, TextLink } from "@/components/fx/ui"

export function Close() {
  return (
    <section
      id="contact"
      aria-labelledby="close-title"
      className="flex min-h-svh items-center justify-center py-24"
    >
      <div className="shell flex flex-col items-center gap-10 text-center">
        <div id="close-title">
          <RevealLines
            className="t-hero text-balance"
            lineClassName="text-center"
            lines={["Your backlog isn't", "getting shorter."]}
          />
        </div>
        <FadeUp delay={0.2}>
          <p className="t-body mx-auto text-muted-foreground">
            20 minutes. Bring your biggest bottleneck. {"We'll"} show you how {"we'd"} clear it.
          </p>
        </FadeUp>
        <FadeUp delay={0.3} className="flex flex-col items-center gap-8">
          <PrimaryButton href={CALENDLY_URL}>Book a call</PrimaryButton>
          <TextLink href={`mailto:${CONTACT_EMAIL}`} className="t-label hover:text-foreground">
            {CONTACT_EMAIL}
          </TextLink>
        </FadeUp>
      </div>
    </section>
  )
}
