import fs from "node:fs"
import path from "node:path"
import { InView } from "@/components/austere/motion"

function imageExists(file: string) {
  return fs.existsSync(path.join(process.cwd(), "public", "images", file))
}

/**
 * Renders /images/<file> at a fixed aspect ratio. When the file is missing,
 * renders a dark frame with a thin amber border labeled with the filename.
 */
export function Frame({
  file,
  alt,
  ratio = "16 / 10",
  priority = false,
  className = "",
}: {
  file: string
  alt: string
  ratio?: string
  priority?: boolean
  className?: string
}) {
  const exists = imageExists(file)

  return (
    <InView threshold={0.15} className={`fade-up ${className}`}>
      <div
        className={`relative overflow-hidden rounded-xl ${
          exists ? "border border-white/10 bg-[#0A0A0A]" : "border border-[#F4A023]/40 bg-[#0A0A0A]"
        }`}
        style={{ aspectRatio: ratio }}
      >
        {exists ? (
          <img
            src={`/images/${file}`}
            alt={alt}
            className="absolute inset-0 h-full w-full object-cover"
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
          />
        ) : (
          <div role="img" aria-label={alt} className="absolute inset-0 flex items-center justify-center p-4">
            <span className="font-mono text-xs text-[#F4A023]/80">{file}</span>
          </div>
        )}
      </div>
    </InView>
  )
}
