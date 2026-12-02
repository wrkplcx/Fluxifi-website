import type { Metadata } from "next"
import type { CSSProperties, ReactNode } from "react"
import { InView, CountUp } from "@/components/austere/motion"
import { Container, GREY, Line, PageGrid, SectionRule } from "@/components/austere/ui"
import { SiteImage, type ImageSpec } from "@/components/home/frame"
import { Zoomable } from "@/components/home/zoomable"
import { FaqList } from "@/components/home/faq-list"
import { AUDIT_CALENDLY_URL, CALENDLY_URL, CONTACT_EMAIL } from "@/lib/content"

export const metadata: Metadata = {
  title: { absolute: "Fluxifi | Faster AV and IT Project Delivery for Enterprise Teams" },
  description:
    "Fluxifi embeds with enterprise AV and IT teams to run projects, produce drawings, and build automation on platforms you already own. One flat monthly fee.",
}

const H1 = "font-extrabold text-[clamp(40px,4.4vw,80px)] leading-[1.0] tracking-[-0.04em] text-balance"
const H2 = "font-bold text-[clamp(32px,3.6vw,60px)] leading-[1.04] tracking-[-0.03em] text-balance"
const H3 = "font-bold text-[clamp(22px,1.8vw,30px)] leading-[1.15] tracking-[-0.02em]"
const BODY = `text-lg md:text-xl leading-[1.55] ${GREY}`
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"

const PROBLEMS = [
  "Small projects get no drawings. The contractor guesses.",
  "Every site is built a little differently. Nobody wrote the standard down.",
  "The project tracker is a spreadsheet only one person understands.",
  "Status lives in email threads. Decisions live in someone's head.",
  "Leadership asks where things stand. It takes a day to answer.",
  "When someone leaves, the process leaves with them.",
]

const OBJECTIONS = [
  { quote: "\u201CThere's no other way.\u201D", answer: "There is. We've built it." },
  { quote: "\u201CThere's no budget.\u201D", answer: "You already own the platform. We build on it." },
  {
    quote: "\u201CNobody understands how we work.\u201D",
    answer: "We do. We've done this work for nearly two decades.",
  },
]

const WORK = [
  ["Project management.", "Every AV, network, cabling, and security project, from kickoff to go-live."],
  ["Drawings.", "Sets your contractors build from."],
  ["Documentation.", "Standards and as-builts for every room and site."],
]

const SYSTEM = [
  ["Project hub.", "One place to see every project and where it stands."],
  ["Automations.", "The manual steps, handled."],
  ["AI.", "Built into how your team already works."],
]

const IMG = {
  heroRoom: {
    file: "hero-room-3d.png",
    alt: "Isometric line drawing of a conference room with labeled AV equipment: display, video bar, table camera, ceiling speakers, ceiling microphones, and touch panel",
    width: 2400,
    height: 1350,
  },
  workDrawings: {
    file: "work-drawings.png",
    alt: "AV drawing set for a conference room with floor plans, wall elevations, credenza details, and a bill of materials with stage-gate sign-offs",
    width: 2400,
    height: 1698,
  },
  workStandards: {
    file: "work-standards.png",
    alt: "Room standard sheet with an equipment floor plan, a front wall elevation, and requirements for the electrical, low-voltage, general, and AV contractors",
    width: 1545,
    height: 1442,
  },
  systemOverview: {
    file: "system-overview.png",
    alt: "Project hub program view listing seven office projects with stage, health, go-live date, and percent complete, plus overdue and upcoming tasks",
    width: 1045,
    height: 1005,
  },
  systemSchedule: {
    file: "system-schedule.png",
    alt: "Project hub Gantt chart showing a site build schedule with tasks, milestones, and status colors",
    width: 1545,
    height: 1150,
  },
  proofHub: {
    file: "proof-hub.png",
    alt: "Project hub dashboard with weekly field metrics and a grid of installation photos from site",
    width: 2335,
    height: 1135,
  },
  room1: {
    file: "room-1.jpg",
    alt: "Finished conference room with a wood table, rust-colored chairs, dual wall displays, a video bar, and a table touch panel",
    width: 1500,
    height: 2000,
  },
  room2: {
    file: "room-2.jpg",
    alt: "Open lounge with a curved green sofa facing dual displays and a video bar on a patterned feature wall",
    width: 900,
    height: 1200,
  },
  room3: {
    file: "room-3.jpg",
    alt: "Lounge with a leather sofa and coffered wood ceiling facing dual displays and a video bar above a wood credenza",
    width: 900,
    height: 1200,
  },
} satisfies Record<string, ImageSpec>

const STATS = [
  { value: "120", label: "Hours a week back to client teams" },
  { value: "98%", label: "Projects delivered on time" },
  { value: "$7M+", label: "Client spend avoided" },
  { value: "30%", label: "Lower equipment cost" },
]

const OFFER = [
  "Not hourly. Not per project. Not per room.",
  "Projects, drawings, systems, and automation. All included.",
  "Everything we build lives in your environment. You own it.",
]

const STEPS = [
  {
    title: "Find it. 30 days.",
    body: "We map how your team works, identify the real problem, and hand you a solution with a timeline.",
  },
  { title: "Run it.", body: "We take on project management, drawings, and documentation right away." },
  {
    title: "Build it.",
    body: "We build and deploy your system on tools you already own. Our last one went live in about six months.",
  },
]

const FAQS = [
  { q: "Are you consultants?", a: "No. Consultants advise. We do the work and build the system." },
  { q: "Are you an integrator?", a: "No. We don't install and we don't sell equipment." },
  { q: "Do you replace our team?", a: "No. We make it faster." },
  { q: "What platforms do you build on?", a: "Yours. So far, Airtable and Google Cloud." },
  { q: "Who owns what you build?", a: "You do." },
]

function PrimaryButton({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center bg-[#F4A023] px-8 py-4 text-base font-medium text-black transition-colors duration-500 ease-out hover:bg-white ${focus}`}
    >
      {label}
    </a>
  )
}

function Section({
  id,
  index,
  label,
  children,
  className = "",
}: {
  id?: string
  index: number
  label: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} aria-labelledby={`${label}-heading`} className={`relative scroll-mt-20 pb-32 md:pb-40 ${className}`}>
      <Container>
        <SectionRule index={index} />
        {children}
      </Container>
    </section>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <InView as="ul" className="border-t border-[#2A2A2A]">
      {items.map((item, i) => (
        <li
          key={item}
          className="fade-up flex gap-5 border-b border-[#2A2A2A] py-6 text-lg leading-snug text-white md:text-xl"
          style={{ "--i": i } as CSSProperties}
        >
          <span aria-hidden="true" className="mt-[0.6em] h-px w-4 shrink-0 bg-[#F4A023]" />
          <span>{item}</span>
        </li>
      ))}
    </InView>
  )
}

function Pillar({
  title,
  items,
  images,
  variant,
}: {
  title: string
  items: string[][]
  images: ImageSpec[]
  variant: "screen" | "document"
}) {
  return (
    <div className="flex flex-col gap-10">
      <InView as="h3" className={H2}>
        <Line>{title}</Line>
      </InView>
      <InView as="ul" className="border-t border-[#2A2A2A]">
        {items.map(([lead, rest], i) => (
          <li
            key={lead}
            className="fade-up border-b border-[#2A2A2A] py-6 text-lg leading-snug md:text-xl"
            style={{ "--i": i } as CSSProperties}
          >
            <span className="font-bold text-white">{lead}</span> <span className={GREY}>{rest}</span>
          </li>
        ))}
      </InView>
      <div className="flex flex-col gap-6">
        {images.map((img) => (
          <SiteImage key={img.file} image={img} variant={variant} zoom />
        ))}
      </div>
    </div>
  )
}

function ProofImage({ image, zoom }: { image: ImageSpec; zoom: boolean }) {
  const img = (
    <img
      src={`/images/${image.file}`}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading="lazy"
      decoding="async"
      className="block h-auto w-full rounded-md lg:max-h-[412px] lg:w-auto lg:max-w-full"
    />
  )
  return zoom ? (
    <Zoomable image={image} className="lg:w-auto lg:max-w-full">
      {img}
    </Zoomable>
  ) : (
    img
  )
}

export default function Home() {
  return (
    <div className="relative bg-black text-white">
      <PageGrid />

      {/* 2. Hero */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden">
        <Container className="relative z-10 pt-36 pb-20 md:pt-44">
          <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-20">
            <div>
              <InView threshold={0}>
                <p className="text-sm font-medium text-[#F4A023]">
                  <Line>For enterprise AV, IT, and workplace teams</Line>
                </p>
                <h1 id="hero-heading" className={`mt-6 ${H1}`}>
                  <Line i={1}>We run your AV and IT projects.</Line>
                  <Line i={2}>And build the tools your team runs them on.</Line>
                </h1>
                <p className={`mt-8 max-w-[620px] ${BODY}`}>
                  <Line i={3}>
                    Project management, drawings, and documentation from people who have done this for nearly two
                    decades. Plus the project hub, automations, and AI to hold it all together, built on platforms you
                    already own. One flat monthly fee.
                  </Line>
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                  <Line i={4}>
                    <PrimaryButton label="Book a 20-minute call" href={CALENDLY_URL} />
                  </Line>
                  <Line i={5}>
                    <a href="#what-we-do" className={`link-draw text-base text-white ${focus}`}>
                      See what we do
                    </a>
                  </Line>
                </div>
              </InView>
            </div>

            <SiteImage
              image={IMG.heroRoom}
              variant="bare"
              priority
              className="lg:-mr-[12%] [--i:2]"
              imgClassName="[mask-image:radial-gradient(ellipse_72%_72%_at_center,#000_62%,transparent_100%)]"
            />
          </div>

          <InView as="ul" className="relative mt-24 grid border-y border-[#2A2A2A] md:grid-cols-3">
            {[
              ["120", "hours a week back to client teams."],
              ["98%", "of projects on time."],
              ["$7M+", "in spend avoided."],
            ].map(([num, rest], i) => (
              <li
                key={num}
                className={`fade-up py-7 text-lg md:px-8 md:first:pl-0 ${
                  i > 0 ? "border-t border-[#2A2A2A] md:border-t-0 md:border-l" : ""
                }`}
                style={{ "--i": i } as CSSProperties}
              >
                <span className="font-bold text-white">{num}</span> <span className={GREY}>{rest}</span>
              </li>
            ))}
          </InView>
        </Container>
      </section>

      {/* 3. Problem */}
      <Section index={1} label="problem">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <InView as="h2" id="problem-heading" className={H2}>
            <Line>Your team runs on spreadsheets, email, and memory.</Line>
          </InView>
          <Bullets items={PROBLEMS} />
        </div>

        <InView as="h3" className={`mt-32 ${H3}`}>
          <Line>{"And you've been told three things."}</Line>
        </InView>
        <InView className="mt-10 grid gap-6 md:grid-cols-3">
          {OBJECTIONS.map((o, i) => (
            <figure
              key={o.quote}
              className="fade-up flex flex-col justify-between gap-12 rounded-xl border border-[#2A2A2A] bg-[#0A0A0A] p-8 md:p-10"
              style={{ "--i": i } as CSSProperties}
            >
              <blockquote className="text-[clamp(22px,1.8vw,28px)] font-bold leading-tight tracking-[-0.02em] text-[#F4A023]">
                {o.quote}
              </blockquote>
              <figcaption className="text-lg leading-snug text-white md:text-xl">{o.answer}</figcaption>
            </figure>
          ))}
        </InView>
      </Section>

      {/* 4. What we do */}
      <Section id="what-we-do" index={2} label="what-we-do">
        <InView as="h2" id="what-we-do-heading" className={H1}>
          <Line>Two things. One flat fee.</Line>
        </InView>
        <div className="mt-20 grid gap-20 lg:grid-cols-2 lg:gap-16">
          <Pillar
            title="The work."
            items={WORK}
            variant="document"
            images={[IMG.workDrawings, IMG.workStandards]}
          />
          <Pillar
            title="The system."
            items={SYSTEM}
            variant="screen"
            images={[IMG.systemOverview, IMG.systemSchedule]}
          />
        </div>
        <InView className="relative mt-28 pt-12">
          <span aria-hidden="true" className="draw-x absolute top-0 left-0 h-px w-full bg-[#F4A023]" />
          <p className={`${H2} max-w-[1200px]`}>
            <Line>We do the work, so we know what to build.</Line>
            <Line i={1}>We build it, so the work gets faster.</Line>
          </p>
        </InView>
      </Section>

      {/* 5. Proof */}
      <Section id="proof" index={3} label="proof">
        <InView as="h2" id="proof-heading" className={H1}>
          <Line>What we built, and how fast.</Line>
        </InView>
        <div className="mt-20 grid gap-6 lg:grid-cols-2">
          {[
            {
              image: IMG.proofHub,
              zoom: true,
              title: "Global entertainment company.",
              body: "They needed one place to run every AV build. We didn't sell them software. We found a platform they already owned and built their project hub on it. No new vendor. No development budget. We untangled how they worked and went live in about six months.",
            },
            {
              image: IMG.room1,
              zoom: false,
              title: "Global recruiting firm. 11,000 employees. 80 offices.",
              body: "They used to hire a consultant for three to five projects a year. The rest got no documentation. Now we cover all 15 to 20, under one flat fee.",
            },
          ].map((card) => (
            <article
              key={card.image.file}
              className="flex flex-col overflow-hidden rounded-xl border border-[#2A2A2A] bg-[#0A0A0A]"
            >
              <InView threshold={0.15} className="fade-up p-3">
                <div className="flex items-center justify-center rounded-lg bg-[#141414] lg:h-[460px] lg:p-6">
                  <ProofImage image={card.image} zoom={card.zoom} />
                </div>
              </InView>
              <div className="flex flex-col gap-5 px-7 pt-5 pb-9 md:px-9">
                <h3 className={H3}>{card.title}</h3>
                <p className={BODY}>{card.body}</p>
              </div>
            </article>
          ))}
        </div>

        <InView as="dl" className="relative mt-24 grid sm:grid-cols-2 lg:grid-cols-4">
          <span aria-hidden="true" className="draw-x absolute top-0 left-0 h-px w-full bg-[#2A2A2A]" />
          <span aria-hidden="true" className="draw-x absolute bottom-0 left-0 h-px w-full bg-[#2A2A2A]" />
          {STATS.map((s, i) => (
            <div
              key={s.value}
              className={`flex flex-col-reverse py-12 sm:px-8 lg:first:pl-0 ${
                i > 0 ? "border-t border-[#2A2A2A] sm:border-t-0 sm:border-l" : ""
              } ${i === 2 ? "sm:border-t sm:border-l-0 lg:border-t-0 lg:border-l" : ""} ${
                i === 3 ? "sm:border-t lg:border-t-0" : ""
              }`}
            >
              <dt className={`mt-4 text-sm ${GREY}`}>{s.label}</dt>
              <dd className="text-[clamp(56px,4.8vw,96px)] font-extrabold leading-[0.9] tracking-[-0.045em] tabular-nums">
                <CountUp value={s.value} />
              </dd>
            </div>
          ))}
        </InView>
      </Section>

      {/* 6. How we work */}
      <Section id="how-it-works" index={4} label="how-it-works">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <InView as="h2" id="how-it-works-heading" className={H2}>
              <Line>We work inside your team.</Line>
              <Line i={1}>Not across the table from it.</Line>
            </InView>
            <InView className="mt-8">
              <p className={`max-w-[560px] ${BODY}`}>
                <Line>Consultants write a report and leave. We embed with your team, use your tools, and ship.</Line>
              </p>
              <p className="mt-12 text-[clamp(26px,2.4vw,40px)] font-bold leading-[1.1] tracking-[-0.025em] text-[#F4A023]">
                <Line i={1}>Think forward deployed engineers, for AV and IT.</Line>
              </p>
              <p className={`mt-10 max-w-[520px] text-sm leading-relaxed ${GREY}`}>
                <Line i={2}>
                  Nearly two decades inside integrators, manufacturers, and consultancies. $5M professional liability
                  coverage.
                </Line>
              </p>
            </InView>
          </div>
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <SiteImage image={IMG.room2} />
            <SiteImage image={IMG.room3} className="[--i:1]" />
          </div>
        </div>
      </Section>

      {/* 7. The offer */}
      <Section index={5} label="offer">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <InView as="h2" id="offer-heading" className={H2}>
            <Line>One flat fee.</Line>
            <Line i={1}>Everything your team needs.</Line>
          </InView>
          <Bullets items={OFFER} />
        </div>

        <InView as="h3" className={`mt-32 ${H3}`}>
          <Line>How it works</Line>
        </InView>
        <InView as="ol" className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="fade-up flex flex-col gap-8 rounded-xl border border-[#2A2A2A] bg-[#0A0A0A] p-8 md:p-10"
              style={{ "--i": i } as CSSProperties}
            >
              <span aria-hidden="true" className="text-6xl font-extrabold leading-none tracking-[-0.04em] text-[#F4A023]">
                {i + 1}
              </span>
              <div className="flex flex-col gap-4">
                <h4 className={H3}>
                  <span className="sr-only">{`${i + 1}. `}</span>
                  {step.title}
                </h4>
                <p className={`text-lg leading-relaxed ${GREY}`}>{step.body}</p>
              </div>
            </li>
          ))}
        </InView>
        <div className="mt-14">
          <PrimaryButton label="Book a 20-minute call" href={AUDIT_CALENDLY_URL} />
        </div>
      </Section>

      {/* 8. FAQ */}
      <Section id="faq" index={6} label="faq">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20">
          <InView as="h2" id="faq-heading" className={H2}>
            <Line>FAQ</Line>
          </InView>
          <FaqList items={FAQS} />
        </div>
      </Section>

      {/* 9. Close */}
      <section
        id="contact"
        aria-labelledby="close-heading"
        className="relative flex min-h-[90svh] scroll-mt-20 flex-col"
      >
        <Container>
          <SectionRule index={7} />
        </Container>
        <Container className="flex flex-1 items-center pb-32">
          <InView>
            <h2 id="close-heading" className={H1}>
              <Line>{"Your backlog isn't getting shorter."}</Line>
            </h2>
            <span aria-hidden="true" className="draw-x mt-8 block h-px w-full max-w-[720px] bg-[#F4A023]" />
            <p className={`mt-8 max-w-[560px] ${BODY}`}>
              <Line i={1}>{"20 minutes. Bring your biggest bottleneck. We'll show you how we'd clear it."}</Line>
            </p>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
              <PrimaryButton label="Book a call" href={CALENDLY_URL} />
              <a href={`mailto:${CONTACT_EMAIL}`} className={`link-draw text-base text-white ${focus}`}>
                {CONTACT_EMAIL}
              </a>
            </div>
          </InView>
        </Container>
      </section>
    </div>
  )
}
