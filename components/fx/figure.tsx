import Image from "next/image"
import { getImageSize } from "@/lib/images"
import { Lightbox } from "@/components/fx/lightbox"

export function Figure({
  file,
  alt,
  sizes = "(min-width: 1024px) 58vw, 100vw",
  priority = false,
  bordered = true,
  zoom = true,
  fit = false,
}: {
  file: string
  alt: string
  sizes?: string
  priority?: boolean
  bordered?: boolean
  zoom?: boolean
  /** Contain the image inside a parent with a fixed height, keeping its aspect ratio. */
  fit?: boolean
}) {
  const size = getImageSize(file)

  if (!size) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex aspect-[16/10] w-full items-center justify-center border border-border bg-surface ${fit ? "max-h-full" : ""}`}
      >
        <span className="t-label">{file}</span>
      </div>
    )
  }

  const image = (
    <Image
      src={`/images/${file}`}
      alt={alt}
      width={size.width}
      height={size.height}
      sizes={sizes}
      priority={priority}
      className={`block ${fit ? "h-auto max-h-full w-auto max-w-full" : "h-auto w-full"} ${bordered ? "border border-border" : ""}`}
    />
  )

  if (!zoom) return image

  return (
    <Lightbox src={`/images/${file}`} alt={alt} width={size.width} height={size.height} fit={fit}>
      {image}
    </Lightbox>
  )
}
