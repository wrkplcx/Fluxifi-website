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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/fluxifi-logo-nav.png"
            alt=""
            width={621}
            height={160}
            className="block h-[18px] w-auto md:h-5"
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
