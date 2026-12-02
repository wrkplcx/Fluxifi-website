import { InView } from "@/components/austere/motion"
import { Zoomable } from "@/components/home/zoomable"

export type ImageSpec = {
  file: string
  alt: string
  width: number
  height: number
}

type Variant = "bare" | "screen" | "document"

const WRAPPER: Record<Variant, string> = {
  bare: "",
  screen: "overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0A]",
  document: "rounded-xl border border-white/10 bg-[#0A0A0A] p-4 md:p-6",
}

/**
 * Renders /images/<file> at its natural aspect ratio. `screen` adds a thin
 * border, `document` puts white sheets on a padded dark mat, `bare` blends
 * straight into the page.
 */
export function SiteImage({
  image,
  variant = "screen",
  zoom = false,
  priority = false,
  className = "",
  imgClassName = "",
}: {
  image: ImageSpec
  variant?: Variant
  zoom?: boolean
  priority?: boolean
  className?: string
  imgClassName?: string
}) {
  const img = (
    <img
      src={`/images/${image.file}`}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`block h-auto w-full ${variant === "document" ? "rounded-md" : ""} ${imgClassName}`}
    />
  )

  return (
    <InView threshold={0.15} className={`fade-up ${className}`}>
      <div className={WRAPPER[variant]}>{zoom ? <Zoomable image={image}>{img}</Zoomable> : img}</div>
    </InView>
  )
}
