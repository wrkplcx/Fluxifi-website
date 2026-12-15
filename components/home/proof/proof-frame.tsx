import type { ReactNode } from "react"

export function ProofFrame({
  caption,
  label,
  children,
  frameRef,
}: {
  caption: string
  label: string
  children: ReactNode
  frameRef?: React.Ref<HTMLElement>
}) {
  return (
    <figure
      ref={frameRef}
      aria-label={label}
      className="flex w-full flex-col border border-border bg-background text-foreground md:aspect-[16/10]"
    >
      <figcaption className="border-b border-border px-6 py-3 font-mono text-[12px] tracking-[0.08em] text-muted-foreground">
        {caption}
      </figcaption>
      {children}
    </figure>
  )
}
