"use client"

import { useState, type ReactNode } from "react"
import * as Dialog from "@radix-ui/react-dialog"

export function Lightbox({
  src,
  alt,
  width,
  height,
  fit,
  className,
  children,
}: {
  src: string
  alt: string
  width: number
  height: number
  fit: boolean
  className?: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={`Open full screen: ${alt}`}
          className={
            className ?? `block cursor-zoom-in text-left ${fit ? "flex h-full max-w-full items-center" : "w-full"}`
          }
        >
          {children}
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="lb-fade fixed inset-0 z-[100] bg-background" />
        <Dialog.Content
          data-lenis-prevent
          aria-describedby={undefined}
          onClick={() => setOpen(false)}
          className="lb-fade fixed inset-0 z-[101] flex cursor-zoom-out items-center justify-center p-6 focus:outline-none"
        >
          <Dialog.Title className="sr-only">{alt}</Dialog.Title>
          {/* eslint-disable-next-line @next/next/no-img-element -- natural-size view of an already loaded asset */}
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="block h-auto max-h-full w-auto max-w-full"
          />
          <Dialog.Close className="sr-only">Close</Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
