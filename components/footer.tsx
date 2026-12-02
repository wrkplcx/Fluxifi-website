import Link from "next/link"
import Image from "next/image"
import { CONTACT_EMAIL, LINKEDIN_URL, NAV_ITEMS } from "@/lib/content"
import { Container, PageGrid } from "@/components/austere/ui"

const linkClass =
  "link-draw text-sm text-[#8C8C8C] transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"

export function Footer() {
  return (
    <footer className="relative bg-black">
      <PageGrid />
      <Container className="relative">
        <div className="h-px w-full bg-[#2A2A2A]" aria-hidden="true" />
        <div className="flex flex-col gap-12 py-20 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-6">
            <Link
              href="/"
              className="inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Image
                src="/images/fluxifi-logo.png"
                alt="Fluxifi"
                width={200}
                height={54}
                className="h-10 w-auto brightness-0 invert"
              />
            </Link>
            <p className="max-w-[360px] text-lg font-bold tracking-[-0.02em] text-white">
              We do the work, so we know what to build.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-4">
            {NAV_ITEMS.map((item) => (
              <Link key={item.id} href={`/#${item.id}`} className={linkClass}>
                {item.label}
              </Link>
            ))}
            <Link href="/#contact" className={linkClass}>
              Contact
            </Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
              Email
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
              LinkedIn
            </a>
          </nav>
        </div>
        <div className="h-px w-full bg-[#1C1C1C]" aria-hidden="true" />
        <p className="py-8 text-sm text-[#8C8C8C]">
          {"\u00A9"} {new Date().getFullYear()} Fluxifi. Fort Lauderdale, Florida.
        </p>
      </Container>
    </footer>
  )
}
