"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { CALENDLY_URL, NAV_ITEMS } from "@/lib/content"
import { SecondaryButton } from "@/components/fx/ui"

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const anchor = (id: string) => (pathname === "/" ? `#${id}` : `/#${id}`)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled ? "border-border bg-background" : "border-transparent bg-transparent"
      }`}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-8">
        <Link href="/" aria-label="Fluxifi home" className="flex items-center">
          <span
            aria-hidden="true"
            className="block h-[1em] w-[3.9em] bg-foreground text-[18px] md:text-[20px]"
            style={{
              maskImage: "url(/images/fluxifi-logo.png)",
              WebkitMaskImage: "url(/images/fluxifi-logo.png)",
              maskSize: "4.92em 2.77em",
              WebkitMaskSize: "4.92em 2.77em",
              maskPosition: "-0.48em -0.895em",
              WebkitMaskPosition: "-0.48em -0.895em",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
            }}
          />
        </Link>

        <div className="flex items-center gap-10">
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={anchor(item.id)}
                className="t-label link-draw transition-colors duration-300 hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <SecondaryButton href={CALENDLY_URL} size="sm">
            Book a call
          </SecondaryButton>
        </div>
      </div>
    </header>
  )
}
