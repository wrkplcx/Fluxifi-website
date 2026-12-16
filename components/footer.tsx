import { CONTACT_EMAIL, LINKEDIN_URL, NAV_ITEMS } from "@/lib/content"

const linkClass = "t-label link-draw transition-colors duration-300 hover:text-foreground"

export function Footer() {
  return (
    <footer className="bg-background">
      <div className="shell">
        <div className="h-px w-full bg-border" aria-hidden="true" />
        <div className="flex flex-col gap-10 py-16 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-lg font-medium tracking-tight text-foreground">
            We do the work. We build the system. We support it.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-4">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={`/#${item.id}`} className={linkClass}>
                {item.label}
              </a>
            ))}
            <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
              Email
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
              LinkedIn
            </a>
          </nav>
        </div>
        <p className="t-label pb-10">
          {"\u00A9"} {new Date().getFullYear()} Fluxifi. Fort Lauderdale, Florida.
        </p>
      </div>
    </footer>
  )
}
