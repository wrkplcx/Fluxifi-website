import type { ReactNode } from "react"
import { Hairline } from "@/components/fx/motion"

export function SectionLabel({
  number,
  name,
  tone = "dark",
}: {
  number: string
  name: string
  tone?: "dark" | "light"
}) {
  const light = tone === "light"
  return (
    <div className="flex flex-col gap-4">
      <Hairline className={light ? "bg-paper-line" : "bg-border"} />
      <p className={`t-label ${light ? "text-background/70" : ""}`}>
        <span className={light ? "text-background" : "text-primary"}>{number}</span>
        {" / "}
        {name}
      </p>
    </div>
  )
}

function ExternalOrInternal({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  const external = href.startsWith("http")
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  )
}

export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <ExternalOrInternal href={href} className="btn btn-primary">
      {children}
    </ExternalOrInternal>
  )
}

export function SecondaryButton({
  href,
  children,
  size = "md",
}: {
  href: string
  children: ReactNode
  size?: "sm" | "md"
}) {
  return (
    <ExternalOrInternal href={href} className={`btn btn-secondary ${size === "sm" ? "btn-sm" : ""}`}>
      {children}
    </ExternalOrInternal>
  )
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <ExternalOrInternal href={href} className={`link-draw ${className}`}>
      {children}
    </ExternalOrInternal>
  )
}
