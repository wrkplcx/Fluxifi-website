"use client"

import type { ReactNode } from "react"
import { Maximize2, X } from "lucide-react"
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import type { ImageSpec } from "@/components/home/frame"

export function Zoomable({
  image,
  children,
  className = "",
}: {
  image: ImageSpec
  children: ReactNode
  className?: string
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`Open larger: ${image.alt}`}
          className={`group relative block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${className}`}
        >
          {children}
          <span
            aria-hidden="true"
            className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <Maximize2 className="size-4" />
          </span>
        </button>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        data-lenis-prevent
        className="w-auto max-w-none gap-0 rounded-none border-0 bg-transparent p-0 shadow-none sm:max-w-none"
      >
        <DialogTitle className="sr-only">{image.alt}</DialogTitle>
        <img
          src={`/images/${image.file}`}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="block h-auto max-h-[88vh] w-auto max-w-[94vw] rounded-lg"
        />
        <DialogClose className="absolute -top-12 right-0 flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white">
          <X className="size-5" />
          <span className="sr-only">Close</span>
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}
