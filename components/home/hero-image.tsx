"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { EASE } from "@/components/fx/motion"

export function HeroImage({ sizes, priority = false }: { sizes: string; priority?: boolean }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className="flex h-full w-full items-center"
      initial={{ scale: 1 }}
      animate={reduce ? { scale: 1 } : { scale: 1.03 }}
      transition={reduce ? { duration: 0 } : { duration: 20, ease: EASE }}
    >
      <Image
        src="/images/hero-room-3d.png"
        alt="Isometric line drawing of a conference room with the display, video bar, table camera, ceiling microphones, ceiling speakers, and touch panel labeled"
        width={2600}
        height={1495}
        priority={priority}
        sizes={sizes}
        className="block h-auto max-h-full w-full object-contain object-left"
      />
    </motion.div>
  )
}
